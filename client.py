import json
import sys
import urllib.request
import urllib.error


host, method, path, token, *args = sys.argv[1:]
headers = {'Content-Type': 'application/json'}
if token != '-':
    headers['Authorization'] = 'Bearer ' + token
body = json.dumps({'label': args[0]}).encode() if args else None
url = f'http://{host}:8080{path}'
request = urllib.request.Request(
    url, data=body, headers=headers, method=method)
# Ignore any system HTTP proxy: communicate only inside the lab.
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
print(f'{method} {url} (identity: {token})')
try:
    with opener.open(request, timeout=3) as response:
        print('HTTP', response.status, response.read().decode())
except urllib.error.HTTPError as e:
    print('HTTP', e.code, e.read().decode())
except OSError as e:
    print('NETWORK ERROR:', e)
    sys.exit(2)
