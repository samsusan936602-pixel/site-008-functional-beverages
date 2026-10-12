"use client";
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart';
import { formatUSD } from '@/lib/format';
import { PaymentMarks } from '@/components/PaymentMarks';
import {tokenizationMessage,submissionRejected,uncertainPaymentMessage} from '@/lib/payment-feedback';
type Address={firstName:string;lastName:string;street:string;city:string;state:string;zip:string;country:string};
type Payment={details?:{email:string;billing:Address;shipping:Address};id:string;reference:string;expiresAt:number;state:string;message:string;confirmed:boolean;quote:{subtotal:number;shipping:number;tax:number;total:number;lines:{productId:string;variantId:string;name:string;quantity:number;price:number}[]}};
type Session={id:string;accessToken:string;checkoutKey:string;expiresAt:number;cartCleared?:boolean;submissionUncertain?:boolean};
type Config={configured:boolean;enabled:boolean;apiLoginID:string;clientKey:string};
type TokenResponse={opaqueData?:{dataDescriptor:string;dataValue:string};messages?:{resultCode:string;message?:{code?:string}[]}};
declare global {interface Window {Accept?:{dispatchData:(value:unknown,callback:(response:TokenResponse)=>void)=>void}}}
const empty:Address={firstName:'',lastName:'',street:'',city:'',state:'',zip:'',country:'US'};
const states='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const countries:Record<string,string>={US:'United States',CA:'Canada',GB:'United Kingdom',AU:'Australia',NZ:'New Zealand',DE:'Germany',FR:'France',IT:'Italy',ES:'Spain',NL:'Netherlands',IE:'Ireland',BE:'Belgium',AT:'Austria',CH:'Switzerland',DK:'Denmark',SE:'Sweden',NO:'Norway',FI:'Finland',PT:'Portugal',PL:'Poland',CZ:'Czechia',GR:'Greece',JP:'Japan',SG:'Singapore',HK:'Hong Kong',CN:'China',IN:'India',MX:'Mexico',BR:'Brazil',ZA:'South Africa',AE:'United Arab Emirates',IL:'Israel',KR:'South Korea',TW:'Taiwan'};
const resettable=['created','expired','failed','declined','captured','settled','voided','refunded','partially_refunded'];
const storageKey='vaylen-payment-session';
function AddressFields({value,onChange,shipping}:{value:Address;onChange:(value:Address)=>void;shipping?:boolean}) {
  const field=(key:keyof Address)=>({value:value[key],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>onChange({...value,[key]:e.target.value})});
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {(['firstName','lastName','street','city'] as const).map(key=><label key={key} className={`text-sm font-medium ${key==='street'?'sm:col-span-2':''}`}>{({firstName:'First name',lastName:'Last name',street:'Street address',city:'City'})[key]}<input {...field(key)} required maxLength={key==='street'?60:50} className="input-brand w-full mt-1"/></label>)}
    <label className="text-sm font-medium">Country<select {...field('country')} disabled={shipping} className="input-brand w-full mt-1">{Object.entries(countries).map(([code,name])=><option key={code} value={code}>{name}</option>)}</select></label>
    <label className="text-sm font-medium">{value.country==='US'?'State':'State / Province'}{value.country==='US'?<select {...field('state')} required className="input-brand w-full mt-1"><option value="">Select state</option>{states.map(state=><option key={state}>{state}</option>)}</select>:<input {...field('state')} required maxLength={50} className="input-brand w-full mt-1"/>}</label>
    <label className="text-sm font-medium">{value.country==='US'?'ZIP code':'Postal code'}<input {...field('zip')} required maxLength={20} pattern={value.country==='US'?'[0-9]{5}(-[0-9]{4})?':undefined} className="input-brand w-full mt-1"/></label>
  </div>;
}
export default function SecureCheckout({nonce}:{nonce?:string}) {
  const {items,clear}=useCartStore();
  const [config,setConfig]=useState<Config|null>(null);const [sdk,setSdk]=useState(false);
  const [billing,setBilling]=useState<Address>(empty);const [shipping,setShipping]=useState<Address>(empty);
  const [same,setSame]=useState(true);const [email,setEmail]=useState('');const [step,setStep]=useState(1);
  const [payment,setPayment]=useState<Payment|null>(null);const [session,setSession]=useState<Session|null>(null);
  const [busy,setBusy]=useState(false);const [ready,setReady]=useState(false);const [error,setError]=useState('');const [modal,setModal]=useState(false);const [expired,setExpired]=useState(false);
  const uncertain=useRef(false);const [feedbackOverride,setFeedbackOverride]=useState<string|null>(null);
  const lock=useRef(false);const card=useRef<HTMLInputElement>(null);const month=useRef<HTMLInputElement>(null);const year=useRef<HTMLInputElement>(null);const cvv=useRef<HTMLInputElement>(null);const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    let stopped=false;
    fetch('/api/payments/config',{cache:'no-store'}).then(r=>r.json()).then(data=>{if(!stopped)setConfig(data);}).catch(()=>{if(!stopped)setError('Secure payment could not load. Please refresh the page.');});
    try{const value=sessionStorage.getItem(storageKey);if(value){const saved=JSON.parse(value) as Session;if(saved.id&&saved.accessToken){uncertain.current=Boolean(saved.submissionUncertain);setSession(saved);setStep(4);}}}catch{setError('Allow browser session storage to continue checkout.');}
    setReady(true);return()=>{stopped=true;};
  },[]);
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[step]);
  useEffect(()=>{if(modal&&!dialog.current?.open)dialog.current?.showModal();if(!modal&&dialog.current?.open)dialog.current.close();},[modal]);
  useEffect(()=>{
    if(!session)return;let stopped=false;
    const refresh=async()=>{try{const response=await fetch(`/api/payments/status?id=${encodeURIComponent(session.id)}`,{headers:{Authorization:`Bearer ${session.accessToken}`},cache:'no-store'});if(!response.ok)throw new Error();const data:Payment=await response.json();if(!stopped){const checked=uncertain.current&&data.state==='created'?{...data,state:'verifying',message:uncertainPaymentMessage}:data;setPayment(checked);setError(current=>current==='We could not refresh your order status. Do not submit another payment; check again shortly.'||(data.state!=='created'&&current===uncertainPaymentMessage)?'':current);if(data.state!=='created'&&data.state!=='submitting')setFeedbackOverride(null);if(data.details){setEmail(data.details.email);setBilling(data.details.billing);setShipping(data.details.shipping);setSame(false);}setExpired(data.state==='expired'||(data.state==='created'&&Date.now()>data.expiresAt));}}catch{if(!stopped)setError('We could not refresh your order status. Do not submit another payment; check again shortly.');}};
    void refresh();const timer=setInterval(()=>void refresh(),5000);return()=>{stopped=true;clearInterval(timer);};
  },[session]);
  useEffect(()=>{if(payment?.confirmed&&session&&!session.cartCleared){const saved={...session,cartCleared:true};sessionStorage.setItem(storageKey,JSON.stringify(saved));setSession(saved);const matches=items.length===payment.quote.lines.length&&items.every(item=>payment.quote.lines.some(line=>line.productId===item.productId&&item.id===line.productId+'-'+line.variantId&&line.quantity===item.quantity&&line.price===item.price));if(matches)clear();}},[payment,session,items,clear]);
  async function createSession(event:React.FormEvent) {
    event.preventDefault();if(lock.current)return;setError('');setBusy(true);lock.current=true;
    try{
      const accessToken=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');const checkoutKey=crypto.randomUUID();
      const request={email,billing,shipping:same&&billing.country==='US'?billing:{...shipping,country:'US'},items:items.map(item=>({productId:item.productId,variantId:item.id.slice(item.productId.length+1),quantity:item.quantity})),checkoutKey,accessToken};
      const response=await fetch('/api/payments/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)});const data=await response.json();if(!response.ok)throw new Error(data.error||'Please check your checkout details.');
      const saved={id:data.id,accessToken,checkoutKey,expiresAt:data.expiresAt};sessionStorage.setItem(storageKey,JSON.stringify(saved));setPayment(data);setSession(saved);setExpired(false);setStep(3);
    }catch(e){setError(e instanceof Error?e.message:'We could not prepare checkout. Please try again.');}finally{setBusy(false);lock.current=false;}
  }
  function restart(){if(payment&&!resettable.includes(payment.state))return;sessionStorage.removeItem(storageKey);setSession(null);setPayment(null);setExpired(false);setError('');setStep(1);setModal(false);setFeedbackOverride(null);uncertain.current=false;}
  async function pay(event:React.FormEvent) {
    event.preventDefault();if(lock.current||uncertain.current||!session||!payment||payment.state!=='created')return;
    if(Date.now()>session.expiresAt){setExpired(true);setFeedbackOverride('This payment session has expired. Start checkout again.');setModal(true);return;}
    if(!config?.enabled||!window.Accept||!sdk){setFeedbackOverride('Online payments are temporarily unavailable. No payment was submitted. Please contact support.');setModal(true);return;}
    lock.current=true;setBusy(true);setError('');setFeedbackOverride(null);let submitted=false;
    const markSubmission=(value:boolean)=>{const saved={...session,submissionUncertain:value};sessionStorage.setItem(storageKey,JSON.stringify(saved));uncertain.current=value;setSession(saved);};
    try {
      const response=await new Promise<TokenResponse>((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Your card details could not be verified because the connection timed out. No payment was submitted. Please try again.')),30_000);window.Accept!.dispatchData({authData:{apiLoginID:config.apiLoginID,clientKey:config.clientKey},cardData:{cardNumber:card.current!.value.replace(/\s/g,''),month:month.current!.value,year:year.current!.value,cardCode:cvv.current!.value}},result=>{clearTimeout(timeout);resolve(result);});});
      [card,month,year,cvv].forEach(ref=>{if(ref.current)ref.current.value='';});
      if(response.messages?.resultCode!=='Ok'||!response.opaqueData)throw new Error(tokenizationMessage(response.messages?.message?.map(m=>m.code??'')??[]));
      markSubmission(true);submitted=true;setPayment({...payment,state:'submitting',message:'Your payment is being processed. Please do not submit another payment.'});setModal(true);
      const result=await fetch('/api/payments/submit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.accessToken},body:JSON.stringify({id:session.id,opaqueData:response.opaqueData})});
      const data=result.status===429?{paymentSubmitted:false,error:'Too many payment attempts. No payment was submitted. Please wait before trying again.'}:await result.json();
      if(!result.ok){
        if(submissionRejected(data)){markSubmission(false);submitted=false;setPayment(payment);const message=data.error??'Payment was not submitted. Please try again.';setError(message);setFeedbackOverride(message);setModal(true);return;}
        throw new Error(uncertainPaymentMessage);
      }
      markSubmission(false);setFeedbackOverride(null);setPayment(data);
    }catch(e){const message=submitted?uncertainPaymentMessage:e instanceof Error?e.message:'We could not verify your card details. No payment was submitted.';setError(message);setFeedbackOverride(message);setModal(true);if(submitted)setPayment({...payment,state:'verifying',message});}
    finally{[card,month,year,cvv].forEach(ref=>{if(ref.current)ref.current.value='';});setBusy(false);lock.current=false;}
  }
  if(!ready)return <div className="max-w-5xl mx-auto p-8" role="status">Loading checkout…</div>;
  if(!items.length&&!session)return <div className="max-w-2xl mx-auto px-4 py-20"><h1 className="text-3xl mb-6">Your cart is empty</h1><Link href="/shop" className="btn-primary">Browse products</Link></div>;
  return <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
    <Script nonce={nonce} src="https://js.authorize.net/v1/Accept.js" strategy="afterInteractive" onReady={()=>setSdk(true)} onError={()=>setError('Secure payment could not load. Please refresh or contact support.')}/>
    <h1 className="text-3xl text-[var(--navy)] mb-8">Checkout</h1>
    <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-2xl">{['Contact & billing','Shipping','Review','Secure payment'].map((label,index)=><li key={label} className={`text-sm ${step===index+1?'font-bold text-[var(--accent)]':'text-[var(--text-secondary)]'}`}>{index+1}. {label}</li>)}</ol>
    {error&&<p role="alert" className="mb-5 p-4 border border-red-300 text-red-800 rounded">{error}</p>}
    <div className="grid lg:grid-cols-2 gap-10"><section>
      {step===1&&<form onSubmit={event=>{event.preventDefault();setError('');if(billing.country!=='US')setSame(false);setStep(2);}} className="space-y-5"><h2 className="text-xl">Contact & billing address</h2><label className="block text-sm font-medium">Email<input value={email} onChange={e=>setEmail(e.target.value)} required type="email" maxLength={254} autoComplete="email" className="input-brand w-full mt-1"/></label><AddressFields value={billing} onChange={setBilling}/><button className="btn-primary w-full">Continue to Shipping</button></form>}
      {step===2&&<form onSubmit={createSession} className="space-y-5"><h2 className="text-xl">United States shipping address</h2>{billing.country==='US'?<label className="flex items-center gap-2"><input type="checkbox" checked={same} onChange={e=>setSame(e.target.checked)}/>Same as billing address</label>:<p className="text-sm">Enter a separate United States shipping address for your international billing address.</p>}{(!same||billing.country!=='US')&&<AddressFields value={shipping} onChange={setShipping} shipping/>}<div className="flex gap-3"><button type="button" className="btn-ghost" onClick={()=>setStep(1)}>Back</button><button disabled={busy} className="btn-primary flex-1">{busy?'Preparing…':'Review order'}</button></div></form>}
      {step===3&&payment&&<div className="space-y-5"><h2 className="text-xl">Review your order</h2><p className="text-sm">{email}</p><address className="not-italic text-sm">{(same?billing:shipping).firstName} {(same?billing:shipping).lastName}<br/>{(same?billing:shipping).street}<br/>{(same?billing:shipping).city}, {(same?billing:shipping).state} {(same?billing:shipping).zip}<br/>United States</address><p className="text-sm">Reference: {payment.reference}</p><div className="flex gap-3"><button className="btn-ghost" onClick={restart}>Edit details</button><button className="btn-primary flex-1" onClick={()=>setStep(4)}>Continue to payment</button></div></div>}
      {step===4&&<div className="space-y-5"><h2 className="text-xl">Secure payment</h2><p className="text-sm">Your payment details are encrypted and processed securely.</p><PaymentMarks/>
        {payment&&payment.state!=='created'?<div className="border rounded p-5 space-y-3" role="status"><p>{payment.message}</p><p className="text-sm">Order reference: {payment.reference}</p><button className="btn-ghost" onClick={()=>setModal(true)}>View payment status</button>{resettable.includes(payment.state)&&<button className="btn-primary" onClick={restart}>Start checkout again</button>}</div>:expired?<div role="alert"><p>This payment session expired. Start checkout again to create a new session.</p><button className="btn-primary mt-4" onClick={restart}>Start checkout again</button></div>:
        <form onSubmit={pay} className="space-y-4"><fieldset disabled={busy||!config?.enabled||!sdk||!payment} className="space-y-4 disabled:opacity-60"><label className="block text-sm font-medium">Card number<input ref={card} required inputMode="numeric" autoComplete="cc-number" pattern="[0-9 ]{13,23}" maxLength={23} className="input-brand w-full mt-1"/></label><div className="grid grid-cols-3 gap-3"><label className="text-sm">Month<input ref={month} required inputMode="numeric" autoComplete="cc-exp-month" pattern="(0?[1-9]|1[0-2])" maxLength={2} placeholder="MM" className="input-brand w-full mt-1"/></label><label className="text-sm">Year<input ref={year} required inputMode="numeric" autoComplete="cc-exp-year" pattern="[0-9]{4}" maxLength={4} placeholder="YYYY" className="input-brand w-full mt-1"/></label><label className="text-sm">Security code<input ref={cvv} required type="password" inputMode="numeric" autoComplete="cc-csc" pattern="[0-9]{3,4}" maxLength={4} className="input-brand w-full mt-1"/></label></div><button className="btn-primary w-full">{busy?'Processing…':payment?`Pay ${formatUSD(payment.quote.total)}`:'Loading payment details…'}</button></fieldset>{!config?.enabled&&<p role="status" className="text-sm">Online payments are temporarily unavailable. Please contact support.</p>}<button type="button" disabled={busy} className="btn-ghost" onClick={()=>setStep(3)}>Back to review</button></form>}
      </div>}
    </section><aside className="border border-[var(--border)] rounded-xl p-6 h-fit space-y-4"><h2 className="text-xl">Order summary</h2>{(payment?.quote.lines??items.map(i=>({name:i.title,quantity:i.quantity,price:i.price}))).map((line,index)=><div key={index} className="flex gap-4 justify-between text-sm"><span>{line.name} × {line.quantity}</span><span className="shrink-0">{formatUSD(line.price*line.quantity)}</span></div>)}{payment?<><div className="flex justify-between text-sm border-t pt-4"><span>Shipping</span><span>{formatUSD(payment.quote.shipping)}</span></div><div className="flex justify-between text-sm"><span>Tax</span><span>$0.00</span></div><div className="flex justify-between font-bold"><span>Total USD</span><span>{formatUSD(payment.quote.total)}</span></div></>:<p className="text-sm">Your total is confirmed when you review your order. Tax: $0.00.</p>}</aside></div>
    <dialog ref={dialog} onCancel={()=>setModal(false)} onClose={()=>setModal(false)} className="m-auto max-w-md w-[calc(100%-2rem)] rounded-xl p-6 bg-white text-[var(--text)] backdrop:bg-black/50"><h2 className="text-xl mb-4">Payment status</h2><p role="status">{feedbackOverride??payment?.message??'Checking your payment status.'}</p>{payment&&<p className="text-sm my-4">Order reference: {payment.reference}</p>}<button className="btn-primary mt-4" onClick={()=>setModal(false)}>Close</button>{payment&&['submitting','verifying','held','authorized'].includes(payment.state)&&<p className="text-sm mt-4">This page updates automatically. Please do not submit another payment.</p>}</dialog>
  </div>;
}


