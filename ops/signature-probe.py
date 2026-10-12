import os,json,hmac,hashlib,urllib.request,urllib.error
from http.server import HTTPServer,BaseHTTPRequestHandler
class Probe(BaseHTTPRequestHandler):
 def do_POST(self):
  raw=self.rfile.read(min(int(self.headers.get('Content-Length','0')),64000));key=os.environ['AUTHORIZENET_WEBHOOK_SIGNATURE_KEY'];sig=self.headers.get('X-ANET-Signature','');given=sig.split('=',1)[-1].lower()
  matches={name:hmac.compare_digest(hmac.new(secret,raw,hashlib.sha512).hexdigest(),given) for name,secret in [('hex',bytes.fromhex(key)),('literal',key.encode()),('upper',key.upper().encode()),('lower',key.lower().encode())]}
  print(json.dumps({'signaturePresent':bool(sig),'signatureLength':len(sig),'sha512Prefix':sig.lower().startswith('sha512='),'bodyBytes':len(raw),'keyLength':len(key),'matches':matches}),flush=True)
  req=urllib.request.Request('http://127.0.0.1:3208/api/payments/webhook',data=raw,headers={'Content-Type':'application/json','X-ANET-Signature':sig},method='POST')
  try:
   with urllib.request.urlopen(req) as r:status=r.status;body=r.read()
  except urllib.error.HTTPError as e:status=e.code;body=e.read()
  self.send_response(status);self.end_headers();self.wfile.write(body)
 def log_message(self,*args):pass
HTTPServer(('127.0.0.1',13209),Probe).serve_forever()
