"""Save one public Facebook post page (as any logged-out visitor sees it) and its photos to pm/.
Env URL. Logs print counts only; the workflow seals pm/ before hand-off."""
import html, json, os, re, urllib.request
os.makedirs('pm/img', exist_ok=True)
req = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'curl/8.5.0', 'Accept-Language': 'ar'}), timeout=60)
raw = req(os.environ['URL']).read().decode('utf-8', 'ignore')
open('pm/page.html', 'w').write(raw)
txt = html.unescape(raw).replace('\\/', '/').replace('\\u0025', '%').replace('\\u0026', '&')
urls = list(dict.fromkeys(re.findall(r'https://scontent[^"\'\s\\<>)]+', txt)))
idx = []
for n, u in enumerate(urls[:120]):
    try:
        b = req(u).read(); f = f'img/{n:03d}.jpg'; open('pm/' + f, 'wb').write(b); idx.append(dict(f=f, u=u, bytes=len(b)))
    except Exception as e:
        print('skip', type(e).__name__)
json.dump(idx, open('pm/index.json', 'w'), indent=0)
print('page bytes', len(raw), 'image urls', len(urls), 'saved', len(idx))
