import json,re,urllib.request,urllib.error,uuid,sqlite3
from concurrent.futures import ThreadPoolExecutor
base='https://vaylencommerce.com'
manifest=json.load(open('/tmp/vaylen-catalog-changes.json'))
def call(path,body=None):
 req=urllib.request.Request(base+path,data=None if body is None else json.dumps(body).encode(),headers={'Content-Type':'application/json','Origin':base,'User-Agent':'Vaylen-Catalog-Verification'})
 try:
  with urllib.request.urlopen(req,timeout=30) as r:return r.status,r.read().decode()
 except urllib.error.HTTPError as e:return e.code,e.read().decode()
status,raw=call('/api/products');catalog=json.loads(raw);removed={p['id'] for p in manifest['removed']}
assert status==200 and len(catalog)==manifest['after']
assert not any(p['id'] in removed for p in catalog)
assert not re.search(r'peptide|collagen|verisol|fortigel',raw,re.I)
for change in manifest['prices']:
 p=next(p for p in catalog if p['id']==change['id']);cents=round(change['newUSD']*100)
 assert p['price']==cents and all(v['price']==cents for v in p['variants'])
print('public_catalog',len(catalog),'removed',len(removed),'repriced',len(manifest['prices']))
def old_url(pid):return pid,call('/product/'+pid)[0]
with ThreadPoolExecutor(max_workers=4) as pool:results=list(pool.map(old_url,sorted(removed)))
assert all(status==404 for _,status in results),results
print('removed_product_urls_404',len(results))
for term in ['peptides','collagen','verisol','fortigel']:
 status,raw=call('/api/search?q='+term);assert status==200 and json.loads(raw)==[]
print('restricted_product_searches_empty',4)
status,sitemap=call('/sitemap.xml');assert status==200 and all('/product/'+pid+'</loc>' not in sitemap for pid in removed)
print('sitemap_clean',True)
a={'firstName':'Catalog','lastName':'Validation','street':'10808 S RIVER FRONT PKWY STE 333','city':'SOUTH JORDAN','state':'UT','zip':'84095','country':'US'}
p=next(p for p in catalog if p['id']==manifest['prices'][0]['id']);access=uuid.uuid4().hex+uuid.uuid4().hex
body={'email':'qa@vaylencommerce.com','billing':a,'shipping':a,'items':[{'productId':p['id'],'variantId':p['variants'][0]['id'],'quantity':1,'price':1}],'checkoutKey':str(uuid.uuid4()),'accessToken':access}
status,raw=call('/api/payments/session',body);order=json.loads(raw);assert status==200
try:
 expected=p['price']+(0 if p['price']>=7500 else 795)
 assert order['quote']['total']==expected and order['quote']['tax']==0
 print('authoritative_checkout_total_cents',order['quote']['total'])
 bad=dict(body);bad['checkoutKey']=str(uuid.uuid4());bad['items']=[{'productId':manifest['removed'][0]['id'],'variantId':manifest['removed'][0]['variants'][0],'quantity':1}]
 status,raw=call('/api/payments/session',bad);assert status==400 and 'no longer available' in raw
 print('delisted_product_checkout_rejected',status)
finally:
 db=sqlite3.connect('/var/lib/vaylencommerce/orders.sqlite');n=db.execute("DELETE FROM orders WHERE id=? AND state='created' AND transaction_id IS NULL",(order['id'],)).rowcount;db.commit();db.close();print('unsubmitted_QA_order_removed',n)
