import { createHmac, timingSafeEqual } from 'node:crypto';

export class CheckoutError extends Error {}
export type Address = { firstName: string; lastName: string; street: string; city: string; state: string; zip: string; country: string };
export type Line = { productId: string; variantId: string; name: string; quantity: number; price: number };
export type Quote = { lines: Line[]; subtotal: number; shipping: number; tax: number; total: number };
type Catalog = { id: string; title: string; variants: { id: string; title: string; price: number; available: boolean }[] }[];
export const US_STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
export const BILLING_COUNTRIES = 'US CA GB AU NZ DE FR IT ES NL IE BE AT CH DK SE NO FI PT PL CZ GR JP SG HK CN IN MX BR ZA AE IL KR TW'.split(' ');
export function address(input: unknown, shipping: boolean): Address {
  if (!input || typeof input !== 'object') throw new CheckoutError('Please complete your address.');
  const source = input as Record<string, unknown>;
  const result = {} as Address;
  for (const key of ['firstName','lastName','street','city','state','zip','country'] as const) {
    if (typeof source[key] !== 'string' || !source[key].trim() || source[key].trim().length > (key === 'street' ? 60 : key === 'zip' ? 20 : 50)) throw new CheckoutError(`Please enter a valid ${shipping ? 'shipping' : 'billing'} ${key === 'zip' ? 'postal code' : key}.`);
    result[key] = source[key].trim();
  }
  result.country = result.country.toUpperCase();
  result.state = result.state.toUpperCase();
  if (shipping && result.country !== 'US') throw new CheckoutError('Shipping must be a separate United States address.');
  if (!BILLING_COUNTRIES.includes(result.country)) throw new CheckoutError('Please select a supported billing country.');
  if (result.country === 'US') {
    if (!US_STATES.includes(result.state)) throw new CheckoutError('Use a valid two-letter US state abbreviation.');
    if (!/^\d{5}(-\d{4})?$/.test(result.zip) || /^00000/.test(result.zip)) throw new CheckoutError('Enter a valid US ZIP code.');
  }
  return result;
}
export function quote(input: unknown, catalog: Catalog, shippingRules = { freeThreshold: 75, standardRate: 7.95 }): Quote {
  if (!Array.isArray(input) || !input.length || input.length > 30) throw new CheckoutError('Your cart must contain 1–30 product options.');
  const unique = new Map<string, Line>();
  for (const item of input) {
    if (!item || typeof item.productId !== 'string' || typeof item.variantId !== 'string' || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) throw new CheckoutError('Please check the quantities in your cart.');
    const product = catalog.find(p => p.id === item.productId);
    const variant = product?.variants.find(v => v.id === item.variantId);
    if (!product || !variant || !variant.available || !Number.isSafeInteger(variant.price) || variant.price <= 0) throw new CheckoutError('A product option is no longer available. Please update your cart.');
    const key = `${product.id}:${variant.id}`;
    const quantity = (unique.get(key)?.quantity ?? 0) + item.quantity;
    if (quantity > 20) throw new CheckoutError('The maximum quantity per product option is 20.');
    unique.set(key, { productId: product.id, variantId: variant.id, name: product.title, quantity, price: variant.price });
  }
  const lines = [...unique.values()];
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const shipping = subtotal >= Math.round(shippingRules.freeThreshold * 100) ? 0 : Math.round(shippingRules.standardRate * 100);
  const total = subtotal + shipping;
  if (!Number.isSafeInteger(total) || total > 9999999) throw new CheckoutError('Please contact support for this order size.');
  return { lines, subtotal, shipping, tax: 0, total };
}
export function validSignature(raw: Buffer, signature: string, key: string) {
  if (!/^[a-f\d]{128}$/i.test(key) || !/^sha512=[a-f\d]{128}$/i.test(signature)) return false;
  // Verified against the merchant's real webhook: use the literal key text,
  // not hex-decoded bytes. Preserve its case; only the transmitted digest is case-insensitive.
  const digest = createHmac('sha512', Buffer.from(key, 'utf8')).update(raw).digest();
  return timingSafeEqual(digest,Buffer.from(signature.slice(7),'hex'));
}
export type PaymentState = 'created'|'submitting'|'verifying'|'authorized'|'captured'|'settled'|'settlement_failed'|'service_unavailable'|'held'|'declined'|'failed'|'voided'|'refunded'|'partially_refunded'|'refund_pending'|'partial_refund_pending'|'expired';
export function transitionAllowed(from:PaymentState,to:PaymentState) {
  if(from===to)return true;
  if(from==='voided')return false;
  const refunds=['refunded','partially_refunded','refund_pending','partial_refund_pending'];
  if(refunds.includes(from))return refunds.includes(to);
  if(from==='settled')return refunds.includes(to);
  if(from==='captured')return ['settled','settlement_failed','voided',...refunds].includes(to);
  if(from==='settlement_failed')return ['settled','voided',...refunds].includes(to);
  if(['failed','declined','expired','service_unavailable'].includes(from))return false;
  if(from==='held'&&to==='verifying')return false;
  if(from==='authorized'&&['submitting','verifying'].includes(to))return false;
  return true;
}
export function paymentState(status: string, responseCode: number): PaymentState {
  if(status==='settlementError')return 'settlement_failed';
  if (['voided','expired'].includes(status)) return status as PaymentState;
  if (['refundPendingSettlement','refundSettledSuccessfully'].includes(status)) return 'refunded';
  if (responseCode === 4 || ['underReview','FDSPendingReview','FDSAuthorizedPendingReview'].includes(status)) return 'held';
  if (responseCode === 2 || status === 'declined') return 'declined';
  if (responseCode === 3 || ['failedReview','generalError','settlementError'].includes(status)) return 'failed';
  if (responseCode === 1 && status === 'settledSuccessfully') return 'settled';
  if (responseCode === 1 && status === 'capturedPendingSettlement') return 'captured';
  if (responseCode === 1 && status === 'authorizedPendingCapture') return 'authorized';
  return 'verifying';
}
export const messages: Record<PaymentState, string> = {
  created: 'Your secure payment session is ready.', submitting: 'Your payment is being processed. Please do not submit another payment.',
  verifying: 'Payment received for verification. Please do not submit another payment.',
  authorized: 'Your payment is authorized. Your order confirmation is being verified.',
  captured: 'Payment approved. Your order is confirmed.', settled: 'Payment approved. Your order is confirmed.',
  held: 'Your payment is being reviewed. Please do not submit another payment.',
  declined: 'Your bank did not approve the payment. Try another card or contact your bank.',
  failed: 'We could not process the payment. Check your card details and try again.',
  voided: 'This payment has been voided.', refunded: 'A refund has been recorded for this order.',
  partially_refunded: 'A partial refund has been recorded for this order.', expired: 'This payment session has expired. Start checkout again.'
  ,refund_pending:'Your refund is pending settlement. Funds availability depends on your bank.',partial_refund_pending:'A partial refund is pending settlement. Funds availability depends on your bank.'
  ,settlement_failed:'Your payment requires support review. Do not submit another payment. Please contact us with your order reference.'
  ,service_unavailable:'Payment could not be submitted because the payment service is temporarily unavailable. Please contact support before trying again.'
};
