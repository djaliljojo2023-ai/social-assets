"""Read-only: dump Marouchka FB page posts + IG media to posts.json (uploaded as a workflow artifact).
Prints only counts, never tokens."""
import json
from meta import pages, call

p = pages()['marouchka']
t = p['token']
fb, url, params = [], f"{p['id']}/posts", {'fields': 'id,message,full_picture,created_time,permalink_url', 'limit': 100}
while url and len(fb) < 1500:
    if params is not None:
        r = call(url, params, token=t)
    else:
        import urllib.request
        with urllib.request.urlopen(url, timeout=120) as resp:
            r = json.load(resp)
    fb += r.get('data', [])
    url = (r.get('paging') or {}).get('next'); params = None
ig, url, params = [], f"{p['ig']}/media", {'fields': 'id,caption,media_url,media_type,timestamp,permalink', 'limit': 100}
while url and len(ig) < 1500:
    if params is not None:
        r = call(url, params, token=t)
    else:
        import urllib.request
        with urllib.request.urlopen(url, timeout=120) as resp:
            r = json.load(resp)
    ig += r.get('data', [])
    url = (r.get('paging') or {}).get('next'); params = None
json.dump({'fb': fb, 'ig': ig}, open('posts.json', 'w'), ensure_ascii=False)
print('fb posts', len(fb), 'ig media', len(ig))
