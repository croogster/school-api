import urllib.request

try:
    resp = urllib.request.urlopen('http://localhost:8000/api/teachers/')
    print('STATUS', resp.status)
    print('BODY', resp.read(200))
except Exception as e:
    print('ERROR', repr(e))
