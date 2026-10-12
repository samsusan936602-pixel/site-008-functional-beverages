import os, urllib.request
request = urllib.request.Request('http://127.0.0.1:3208/api/payments/reconcile', data=b'{}', headers={'Authorization':'Bearer '+os.environ['PAYMENT_INTERNAL_KEY'], 'Content-Type':'application/json'}, method='POST')
try:
    with urllib.request.urlopen(request, timeout=900) as response:
        if response.status != 200:
            raise RuntimeError('Worker response was not successful')
except Exception:
    print('Payment reconciliation failed; the persistent queue will be retried.')
    raise SystemExit(1)
