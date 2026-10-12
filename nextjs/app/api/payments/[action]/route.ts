import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { CheckoutError, validSignature } from '@/lib/payments/core';
import { authorizedOrder, db, limit } from '@/lib/payments/store';
import { publicOrder, session, submit, reconcileAll } from '@/lib/payments/service';

export const runtime='nodejs';
export const dynamic='force-dynamic';
type Context={params:Promise<{action:string}>};
const reply=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const access=(request:NextRequest)=>request.headers.get('authorization')?.replace(/^Bearer /,'')??'';
const configured=()=>Boolean(process.env.AUTHORIZENET_API_LOGIN_ID&&process.env.AUTHORIZENET_TRANSACTION_KEY&&process.env.AUTHORIZENET_PUBLIC_CLIENT_KEY&&process.env.AUTHORIZENET_WEBHOOK_SIGNATURE_KEY);
export async function GET(request:NextRequest,context:Context) {
  const {action}=await context.params;
  try {
    if(action==='config') return reply({configured:configured(),enabled:configured()&&process.env.PAYMENTS_ENABLED==='true',apiLoginID:process.env.AUTHORIZENET_API_LOGIN_ID,clientKey:process.env.AUTHORIZENET_PUBLIC_CLIENT_KEY});
    if(action==='status') {
      const id=request.nextUrl.searchParams.get('id')??'';
      limit(`status:${id}`,90,60_000);
      return reply(publicOrder(authorizedOrder(id,access(request))));
    }
    return reply({error:'Not found'},404);
  }catch{return reply({error:'This order session is not available.'},404);}
}
async function rawBody(request:NextRequest,max:number) {
  const reader=request.body?.getReader();
  if(!reader) return Buffer.alloc(0);
  const chunks:Uint8Array[]=[];let length=0;
  while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>max){await reader.cancel();throw new CheckoutError('The request is too large.');}chunks.push(value);}
  return Buffer.concat(chunks);
}
function cardFields(value:unknown):boolean {
  return Boolean(value&&typeof value==='object'&&Object.entries(value).some(([key,child])=>/^(cardnumber|pan|cvv|cvc|cardcode|creditcard|bankaccount)$/i.test(key)||cardFields(child)));
}
export async function POST(request:NextRequest,context:Context) {
  const {action}=await context.params;
  if(!['session','submit','webhook','reconcile'].includes(action)) return reply({error:'Not found'},404);
  try {
    if(action==='reconcile') {
      const expected=process.env.PAYMENT_INTERNAL_KEY??'';const supplied=access(request);
      if(!expected||expected.length!==supplied.length||!timingSafeEqual(Buffer.from(expected),Buffer.from(supplied)))return reply({error:'Unauthorized'},401);
      return reply({processed:await reconcileAll()});
    }
    const raw=await rawBody(request,action==='webhook'?64_000:24_000);
    if(action==='webhook') {
      if(!validSignature(raw,request.headers.get('x-anet-signature')??'',process.env.AUTHORIZENET_WEBHOOK_SIGNATURE_KEY??''))return reply({error:'Invalid signature'},401);
      const event=JSON.parse(raw.toString('utf8'));
      const allowed=['net.authorize.payment.authcapture.created','net.authorize.payment.void.created','net.authorize.payment.refund.created','net.authorize.payment.fraud.held','net.authorize.payment.fraud.approved','net.authorize.payment.fraud.declined'];
      if(allowed.includes(event.eventType)&&typeof event.notificationId==='string'&&event.notificationId.length<=100&&/^[1-9]\d{0,24}$/.test(String(event.payload?.id))) {
        db().prepare('INSERT OR IGNORE INTO events (id,event_type,transaction_id,received) VALUES (?,?,?,?)').run(event.notificationId,event.eventType,String(event.payload.id),Date.now());
      }
      return reply({received:true}); // Durable queue; worker confirms through transaction-details API.
    }
    const origin=process.env.NEXT_PUBLIC_SITE_URL??'https://vaylencommerce.com';
    if(request.headers.get('origin')!==origin||!request.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Please use the checkout page.'},403);
    if(!configured())return reply({error:'Online payments are temporarily unavailable. No payment was submitted.',paymentSubmitted:false},503);
    const input=JSON.parse(raw.toString('utf8'));
    if(!input||typeof input!=='object'||Array.isArray(input)||cardFields(input))return reply({error:'Invalid payment request.'},400);
    const ip=request.headers.get('x-real-ip')??'unknown';
    limit(`${action}:${ip}`,action==='submit'?10:30,10*60_000);
    if(action==='session')return reply(session(input));
    const allowed=['id','opaqueData'];
    if(Object.keys(input).some(k=>!allowed.includes(k))||typeof input.id!=='string')throw new CheckoutError('Invalid payment request.');
    return reply(await submit(input.id,access(request),input.opaqueData));
  }catch(error){
    if(error instanceof CheckoutError)return reply({error:error.message,paymentSubmitted:false},400);
    if(error instanceof SyntaxError)return reply({error:'Invalid request.'},400);
    // Do not log request bodies, tokens, raw responses or upstream exceptions.
    return reply({error:'We could not complete this request. Please check your order status before trying again.'},503);
  }
}
