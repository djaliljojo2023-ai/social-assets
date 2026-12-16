"""Read-only: download the Brothers School page's own photos and videos (FB uploaded + IG) for design use.
Output goes to an Actions artifact (short retention), never committed to the public repo. Logs print counts only."""
import json, os, sys, urllib.request
from meta import pages, call
brand = sys.argv[1] if len(sys.argv) > 1 else 'brothers-school'
p = pages()[brand]; t = p['token']
os.makedirs('pm/img', exist_ok=True); os.makedirs('pm/vid', exist_ok=True)
idx = []
def dl(u, f):
    try: urllib.request.urlretrieve(u, f); return True
    except Exception as e: print('fail', str(e)[:60]); return False
def pagesof(path, params, maxn):
    out, r = [], call(path, params, token=t)
    while True:
        out += r.get('data', [])
        nxt = (r.get('paging') or {}).get('next')
        if not nxt or len(out) >= maxn: return out[:maxn]
        with urllib.request.urlopen(nxt, timeout=120) as h: r = json.load(h)
ph = pagesof(f"{p['id']}/photos", {'type': 'uploaded', 'fields': 'images,created_time,name', 'limit': 100}, 400)
for x in ph:
    im = max(x.get('images', []), key=lambda i: i.get('width', 0), default=None)
    if im and dl(im['source'], f"pm/img/fb_{x['id']}.jpg"):
        idx.append(dict(f=f"img/fb_{x['id']}.jpg", t=x.get('created_time'), text=(x.get('name') or '')[:200], w=im.get('width'), h=im.get('height')))
vs = pagesof(f"{p['id']}/videos", {'fields': 'source,created_time,description,length,picture', 'limit': 50}, 60)
for x in vs:
    if x.get('source') and dl(x['source'], f"pm/vid/fb_{x['id']}.mp4"):
        idx.append(dict(f=f"vid/fb_{x['id']}.mp4", t=x.get('created_time'), text=(x.get('description') or '')[:200], len=x.get('length')))
if p.get('ig'):
    ig = pagesof(f"{p['ig']}/media", {'fields': 'id,media_type,media_url,timestamp,caption,children{media_type,media_url}', 'limit': 50}, 200)
    for x in ig:
        kids = (x.get('children') or {}).get('data') or [x]
        for n, k in enumerate(kids):
            ext = 'mp4' if k.get('media_type') == 'VIDEO' else 'jpg'
            f = f"{'vid' if ext == 'mp4' else 'img'}/ig_{x['id']}_{n}.{ext}"
            if k.get('media_url') and dl(k['media_url'], 'pm/' + f):
                idx.append(dict(f=f, t=x.get('timestamp'), text=(x.get('caption') or '')[:200]))
json.dump(idx, open('pm/index.json', 'w'), ensure_ascii=False, indent=0)
print('photos', sum(1 for i in idx if i['f'].startswith('img')), 'videos', sum(1 for i in idx if i['f'].startswith('vid')))
