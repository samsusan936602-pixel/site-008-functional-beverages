import { address, quote, CheckoutError, paymentState, messages } from './core';
import { products } from '../data/products';
import { siteConfig } from '../../config/site';
import { gateway } from './gateway';
import { db, getOrder, createOrder, authorizedOrder, claimOrder, updateOrder, recordEvent, type Snapshot, type Order } from './store';

export function publicOrder(order: Order) {
  if (order.state === 'created' && order.expires < Date.now()) { updateOrder(order.id, 'expired'); order = getOrder(order.id)!; }
  const snapshot=JSON.parse(order.snapshot) as Snapshot;
  const message=order.state==='verifying'&&order.response_code===1?'Payment approved. Your order confirmation is being verified.':messages[order.state];
  return { details:{email:snapshot.email,billing:snapshot.billing,shipping:snapshot.shipping},id:order.id, reference:order.invoice, expiresAt:order.expires, state:order.state, message, confirmed:['captured','settled'].includes(order.state), quote:snapshot.quote };
}
export function session(input: Record<string, unknown>) {
  if (typeof input.email !== 'string' || input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new CheckoutError('Enter a valid email address.');
  if (typeof input.checkoutKey !== 'string' || !/^[a-f\d-]{36}$/i.test(input.checkoutKey) || typeof input.accessToken !== 'string' || !/^[a-f\d]{64}$/i.test(input.accessToken)) throw new CheckoutError('Start checkout again to create a secure session.');
  const snapshot:Snapshot = { email:input.email.trim(), billing:address(input.billing,false), shipping:address(input.shipping,true), quote:quote(input.items,products,siteConfig.shipping) };
  return publicOrder(createOrder(snapshot,input.checkoutKey,input.accessToken));
}
const money = (cents:number) => (cents/100).toFixed(2);
const gatewayAddress = (value: Snapshot['billing']) => ({ firstName:value.firstName,lastName:value.lastName,address:value.street,city:value.city,state:value.state,zip:value.zip,country:value.country });
export async function submit(id: string, access: string, opaque: unknown) {
  const order = authorizedOrder(id,access);
  if (order.state !== 'created') return publicOrder(order);
  if (order.expires <= Date.now()) {updateOrder(id,'expired');return publicOrder(getOrder(id)!);}
  const data = JSON.parse(order.snapshot) as Snapshot;
  try {
    const current=quote(data.quote.lines.map(line=>({productId:line.productId,variantId:line.variantId,quantity:line.quantity})),products,siteConfig.shipping);
    if(current.total!==data.quote.total||current.subtotal!==data.quote.subtotal||current.shipping!==data.quote.shipping||current.tax!==data.quote.tax||current.lines.some((line,index)=>line.price!==data.quote.lines[index]?.price))throw new CheckoutError('Product prices have changed. Please start checkout again to review the current total.');
  }catch(error){
    if(error instanceof CheckoutError)updateOrder(id,'expired');
    throw error;
  }
  if (process.env.PAYMENTS_ENABLED !== 'true') throw new CheckoutError('Online payments are temporarily unavailable. Please contact support.');
  const nonce = opaque as {dataDescriptor?:unknown;dataValue?:unknown};
  if (!nonce || nonce.dataDescriptor !== 'COMMON.ACCEPT.INAPP.PAYMENT' || typeof nonce.dataValue !== 'string' || nonce.dataValue.length < 20 || nonce.dataValue.length > 8192) throw new CheckoutError('Your payment details could not be verified. Please enter them again.');
  if (!claimOrder(id)) return publicOrder(getOrder(id)!);
  try {
    const result = await gateway('createTransactionRequest', { refId:order.invoice, transactionRequest:{
      transactionType:'authCaptureTransaction', amount:money(data.quote.total), payment:{opaqueData:{dataDescriptor:nonce.dataDescriptor,dataValue:nonce.dataValue}},
      order:{invoiceNumber:order.invoice,description:'Vaylen Commerce order'},
      lineItems:{lineItem:data.quote.lines.map((line,index)=>({itemId:String(index+1),name:line.name.slice(0,31),quantity:line.quantity,unitPrice:money(line.price),taxable:false}))},
      tax:{amount:'0.00',name:'Tax'}, shipping:{amount:money(data.quote.shipping),name:'Standard shipping'},
      customer:{type:'individual',email:data.email}, billTo:gatewayAddress(data.billing), shipTo:gatewayAddress(data.shipping),
      transactionSettings:{setting:[{settingName:'duplicateWindow',settingValue:'900'},{settingName:'emailCustomer',settingValue:'false'}]}
    }});
    const response = result.transactionResponse;
    const code = Number(response?.responseCode);
    const transactionId = response?.transId && /^[1-9]\d*$/.test(response.transId) ? response.transId : undefined;
    const definitelyRejected=!response&&result.messages?.resultCode==='Error'&&result.messages.message?.some(message=>['E00003','E00007'].includes(message.code??''));
    if(definitelyRejected){updateOrder(id,'service_unavailable');recordEvent('payment.request_rejected',getOrder(id)!);return publicOrder(getOrder(id)!);}
    // A timeout or ambiguous response is never retried automatically: it may have charged.
    updateOrder(id,code===2?'declined':code===3?'failed':code===4?'held':'verifying',transactionId,Number.isFinite(code)?code:undefined);
    recordEvent('payment.response',getOrder(id)!);
    if (transactionId && (code===1 || code===4)) await reconcileTransaction(transactionId);
  } catch { updateOrder(id,'verifying'); }
  return publicOrder(getOrder(id)!);
}
export async function reconcileTransaction(transactionId: string, eventType='transaction.verified') {
  const result = await gateway('getTransactionDetailsRequest',{transId:transactionId});
  if (result.messages?.resultCode !== 'Ok' || !result.transaction) throw new Error('Transaction not yet available');
  const transaction=result.transaction;
  if (transaction.transId !== transactionId) throw new Error('Transaction mismatch');
  const invoice=transaction.order?.invoiceNumber;
  let order=db().prepare('SELECT * FROM orders WHERE transaction_id=?').get(transaction.refTransId || transactionId) as Order|undefined;
  if (!order && invoice) order=db().prepare('SELECT * FROM orders WHERE invoice=?').get(invoice) as Order|undefined;
  if (!order) return; // Other stores using the merchant account are outside this site's scope.
  if (invoice && invoice !== order.invoice) throw new Error('Invoice mismatch');
  if (transaction.currencyCode && transaction.currencyCode !== 'USD') throw new Error('Currency mismatch');
  const snapshot=JSON.parse(order.snapshot) as Snapshot;
  const state=paymentState(transaction.transactionStatus??'',Number(transaction.responseCode));
  const cents=Math.round(Number(transaction.authAmount ?? transaction.settleAmount)*100);
  if (!Number.isSafeInteger(cents)) throw new Error('Amount unavailable');
  const refund=db().prepare('SELECT * FROM refunds WHERE transaction_id=?').get(transactionId) as {status:string}|undefined;
  if (state==='refunded'||(transaction.refTransId&&(transaction.transactionType==='refundTransaction'||refund))) {
    if (!transaction.refTransId || order.transaction_id!==transaction.refTransId || cents<0 || cents>snapshot.quote.total) throw new Error('Refund mismatch');
    const refundStatus=state==='voided'?'voided':transaction.transactionStatus==='refundSettledSuccessfully'?'settled':'pending';
    // Late pending observations cannot resurrect a voided refund or downgrade settlement.
    if(!refund||refund.status==='pending'||refund.status===refundStatus)db().prepare('INSERT INTO refunds VALUES (?,?,?,?) ON CONFLICT(transaction_id) DO UPDATE SET status=excluded.status').run(transactionId,order.id,cents,refundStatus);
    const refunded=db().prepare("SELECT COALESCE(SUM(CASE WHEN status!='voided' THEN cents ELSE 0 END),0) AS active,COALESCE(SUM(CASE WHEN status='settled' THEN cents ELSE 0 END),0) AS settled FROM refunds WHERE order_id=?").get(order.id) as {active:number;settled:number};
    if(refunded.active===0){
      const original=await gateway('getTransactionDetailsRequest',{transId:order.transaction_id});const t=original.transaction;
      if(original.messages?.resultCode!=='Ok'||t?.transId!==order.transaction_id||Math.round(Number(t.authAmount??t.settleAmount)*100)!==snapshot.quote.total)throw new Error('Original payment not verified');
      // Restore only after all refund records are still voided; no stale read can erase another refund.
      db().prepare("UPDATE orders SET state=?,checked=? WHERE id=? AND NOT EXISTS (SELECT 1 FROM refunds WHERE order_id=? AND status!='voided')").run(paymentState(t.transactionStatus??'',Number(t.responseCode)),Date.now(),order.id,order.id);
    }else updateOrder(order.id,refunded.settled>=snapshot.quote.total?'refunded':refunded.active>=snapshot.quote.total?'refund_pending':refunded.active===refunded.settled?'partially_refunded':'partial_refund_pending');
  } else {
    if (cents!==snapshot.quote.total || (order.transaction_id && order.transaction_id!==transactionId)) throw new Error('Transaction amount or identifier mismatch');
    // Do not let older capture notifications erase a refund already recorded.
    updateOrder(order.id,state,transactionId,Number(transaction.responseCode));
  }
  const updated=getOrder(order.id)!;
  recordEvent(eventType,updated,transaction.refTransId?cents:undefined);
  if (['captured','settled'].includes(updated.state)) {
    // A delayed first verification may already be settled. Queue one fulfillment
    // notice for either success state, including compatibility with older captured notices.
    db().prepare("INSERT OR IGNORE INTO notices (id,order_id,state) SELECT ?,?,? WHERE NOT EXISTS (SELECT 1 FROM notices WHERE order_id=? AND state IN ('captured','settled'))").run(`${order.id}:payment-confirmed`,order.id,updated.state,order.id);
  } else if (['settlement_failed','held','voided','refunded','partially_refunded','refund_pending','partial_refund_pending','declined'].includes(updated.state)) db().prepare('INSERT OR IGNORE INTO notices (id,order_id,state) VALUES (?,?,?)').run(`${order.id}:${updated.state}`,order.id,updated.state);
}
export async function reconcileAll() {
  const events=db().prepare('SELECT * FROM events WHERE processed=0 AND attempts<100 ORDER BY received LIMIT 20').all() as {id:string;transaction_id:string;event_type:string}[];
  let completed=0;
  for (const event of events) {
    try { await reconcileTransaction(event.transaction_id,event.event_type);db().prepare('UPDATE events SET processed=1 WHERE id=?').run(event.id);completed++; }
    catch { db().prepare('UPDATE events SET attempts=attempts+1 WHERE id=?').run(event.id); }
  }
  const pending=db().prepare("SELECT * FROM orders WHERE state IN ('submitting','verifying','held','authorized','captured','settlement_failed') AND checked<? ORDER BY checked LIMIT 10").all(Date.now()-60_000) as Order[];
  for (const order of pending) {
    db().prepare('UPDATE orders SET checked=? WHERE id=?').run(Date.now(),order.id);
    try {
      if (order.transaction_id) await reconcileTransaction(order.transaction_id);
      else {
        const result=await gateway('getUnsettledTransactionListRequest',{sorting:{orderBy:'submitTimeUTC',orderDescending:true},paging:{limit:1000,offset:1}});
        const match=result.transactions?.filter(t=>t.invoiceNumber===order.invoice);
        if (match?.length===1 && match[0].transId) await reconcileTransaction(match[0].transId);
      }
    } catch { /* Durable pending state stays for the next worker pass. */ }
  }
  const pendingRefunds=db().prepare("SELECT transaction_id FROM refunds WHERE status='pending' LIMIT 10").all() as {transaction_id:string}[];
  for(const refund of pendingRefunds){try{await reconcileTransaction(refund.transaction_id);}catch{/* Retry later. */}}
  if (process.env.BREVO_API_KEY && process.env.ORDER_NOTIFICATION_EMAIL) {
    const notices=db().prepare('SELECT * FROM notices WHERE sent=0 LIMIT 10').all() as {id:string;order_id:string;state:string}[];
    for (const notice of notices) {
      const order=getOrder(notice.order_id)!;
      const data=JSON.parse(order.snapshot) as Snapshot;
      try {
        const response=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':process.env.BREVO_API_KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(10_000),body:JSON.stringify({sender:{name:'Vaylen Commerce Orders',email:siteConfig.email},to:[{email:process.env.ORDER_NOTIFICATION_EMAIL}],subject:`Order ${order.invoice}: ${notice.state}`,textContent:`Reference: ${order.invoice}\nStatus: ${notice.state}\nAmount: USD ${money(data.quote.total)}\nCustomer: ${data.email}\nShip to: ${data.shipping.firstName} ${data.shipping.lastName}\n${data.shipping.street}, ${data.shipping.city}, ${data.shipping.state} ${data.shipping.zip}\nItems:\n${data.quote.lines.map(l=>`${l.name} x ${l.quantity}`).join('\n')}`})});
        if(response.ok) db().prepare('UPDATE notices SET sent=1 WHERE id=?').run(notice.id);
      } catch { /* Email failures never affect the order's payment state. */ }
    }
  }
  return completed;
}



