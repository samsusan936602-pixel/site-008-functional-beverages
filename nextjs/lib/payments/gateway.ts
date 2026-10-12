type GatewayResponse = { messages?: {resultCode?: string;message?:{code?:string}[]}; transactionResponse?: {responseCode?: string; transId?: string}; transaction?: {transId?: string; refTransId?: string; transactionType?:string; transactionStatus?: string; responseCode?: number; authAmount?: number; settleAmount?: number; currencyCode?: string; order?: {invoiceNumber?: string}}; transactions?: {transId?: string; invoiceNumber?: string}[]; token?: string };
export async function gateway(operation: string, values: Record<string, unknown>): Promise<GatewayResponse> {
  const name = process.env.AUTHORIZENET_API_LOGIN_ID;
  const transactionKey = process.env.AUTHORIZENET_TRANSACTION_KEY;
  if (!name || !transactionKey) throw new Error('Payment configuration unavailable');
  const response = await fetch('https://api.authorize.net/xml/v1/request.api', {
    method:'POST', headers:{'Content-Type':'application/json'}, cache:'no-store', signal:AbortSignal.timeout(20_000),
    body:JSON.stringify({[operation]:{merchantAuthentication:{name,transactionKey},...values}})
  });
  if (!response.ok) throw new Error('Payment service unavailable');
  // Never log, persist or forward the raw gateway response; it can contain masked card data.
  const data = JSON.parse((await response.text()).replace(/^\uFEFF/, '')) as GatewayResponse;
  return data;
}
