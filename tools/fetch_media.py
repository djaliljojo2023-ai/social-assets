"""Read-only: download all images (incl. album/carousel children) of given FB/IG posts of the Marouchka page."""
import json, os, urllib.request
from meta import pages, call
p = pages()['marouchka']; t = p['token']
os.makedirs('data/media', exist_ok=True)
idx = {}
def dl(url, name):
    try:
        urllib.request.urlretrieve(url, f'data/media/{name}.jpg'); return True
    except Exception as e:
        print('fail', name, str(e)[:80]); return False
for line in open('tools/media-ids.txt'):
    line = line.strip()
    if not line: continue
    kind, pid = line.split(':', 1)
    urls = []
    try:
        if kind == 'fb':
            r = call(pid, {'fields': 'attachments{media,subattachments.limit(40){media}}'}, token=t)
            for a in (r.get('attachments') or {}).get('data', []):
                subs = (a.get('subattachments') or {}).get('data', [])
                for s in (subs or [a]):
                    img = ((s.get('media') or {}).get('image') or {}).get('src')
                    if img: urls.append(img)
        else:
            r = call(pid, {'fields': 'media_type,media_url,thumbnail_url,children{media_type,media_url,thumbnail_url}'}, token=t)
            kids = (r.get('children') or {}).get('data', []) or [r]
            for k in kids:
                u = k.get('media_url') if k.get('media_type') != 'VIDEO' else k.get('thumbnail_url')
                if u: urls.append(u)
    except Exception as e:
        print('err', line, str(e)[:100]); continue
    for n, u in enumerate(urls):
        name = f"{kind}_{pid.split('_')[-1]}_{n}"
        if dl(u, name): idx[name] = line
json.dump(idx, open('data/media/index.json', 'w'))
print('images', len(idx))
