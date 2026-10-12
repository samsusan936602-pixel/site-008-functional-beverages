const fieldMessages:Record<string,string>={
  E_WC_04:'Please complete the required card details.',
  E_WC_05:'Check your card number and try again.',
  E_WC_06:'Enter a valid expiration month (01–12).',
  E_WC_07:'Enter a valid expiration year.',
  E_WC_08:'This card has expired. Please use a current card.',
  E_WC_15:'Enter the 3- or 4-digit security code from your card.',
  E_WC_16:'Check the billing ZIP or postal code.',
  E_WC_17:'Check the cardholder name.'
};
export function tokenizationMessage(codes:string[]) {
  const messages=[...new Set(codes.map(code=>fieldMessages[code]).filter(Boolean))];
  if(messages.length)return messages.join(' ');
  return 'Secure payment is temporarily unavailable. No payment was submitted. Please refresh the page or contact support.';
}
export function submissionRejected(body:unknown):body is {paymentSubmitted:false;error?:string} {
  return Boolean(body&&typeof body==='object'&&(body as {paymentSubmitted?:unknown}).paymentSubmitted===false);
}
export const uncertainPaymentMessage='We could not confirm your payment result. Please do not pay again. We are checking the status; contact support with your order reference if it does not update.';
