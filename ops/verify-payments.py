import json, urllib.request, urllib.error, hmac, hashlib, uuid, sqlite3, os
base='https://vaylencommerce.com'
env={}
for line in open('/etc/vaylencommerce.env'):
    if '=' in line:
        k,v=line.strip().split('=',1);env[k]=v

def request(path, body=None, headers=None):
    raw=None if body is None else json.dumps(body,separators=(',',':')).encode()
    req=urllib.request.Request(base+path,data=raw,headers={'Content-Type':'application/json','Origin':base,**(headers or {})})
    try:
        with urllib.request.urlopen(req,timeout=35) as r: return r.status,json.loads(r.read())
    except urllib.error.HTTPError as e:
        try: data=json.loads(e.read())
        except Exception: data={}
        return e.code,data

for p in ['/api/health','/api/stripe/webhook']:
    print(p,request(p)[0])
product=request('/api/products?limit=1')[1][0]
a={'firstName':'Checkout','lastName':'Validation','street':'10808 S RIVER FRONT PKWY STE 333','city':'SOUTH JORDAN','state':'UT','zip':'84095','country':'US'}
body={'email':'qa@vaylencommerce.com','billing':a,'shipping':a,'items':[{'productId':product['id'],'variantId':product['variants'][0]['id'],'quantity':1,'price':1}],'checkoutKey':str(uuid.uuid4()),'accessToken':uuid.uuid4().hex+uuid.uuid4().hex}
status,order=request('/api/payments/session',body)
print('checkout_session',status,'server_total',order.get('quote',{}).get('total'),'tax',order.get('quote',{}).get('tax'))
assert status==200
print('status_with_token',request('/api/payments/status?id='+order['id'],headers={'Authorization':'Bearer '+body['accessToken']})[0])
print('status_without_token',request('/api/payments/status?id='+order['id'])[0])
bad={**body,'checkoutKey':str(uuid.uuid4()),'billing':{**a,'state':'Utah'}}
status,error=request('/api/payments/session',bad);print('bad_state',status,error.get('error'));assert status==400
raw=json.dumps({'eventType':'vaylen.diagnostic','notificationId':str(uuid.uuid4())},separators=(',',':')).encode()
sig='sha512='+hmac.new(env['AUTHORIZENET_WEBHOOK_SIGNATURE_KEY'].encode('utf8'),raw,hashlib.sha512).hexdigest()
print('valid_signature',request('/api/payments/webhook',json.loads(raw),{'X-ANET-Signature':sig})[0])
print('invalid_signature',request('/api/payments/webhook',json.loads(raw),{'X-ANET-Signature':'sha512='+'0'*128})[0])
# Remove only this unsubmitted diagnostic order, never a payment or business order.
db=sqlite3.connect(os.path.join(os.path.dirname(env['PAYMENT_EVENT_LOG_PATH']),'orders.sqlite'))
removed=db.execute("DELETE FROM orders WHERE id=? AND transaction_id IS NULL AND state='created'",(order['id'],)).rowcount;db.commit();db.close()
print('unsubmitted_diagnostic_order_removed',removed)

