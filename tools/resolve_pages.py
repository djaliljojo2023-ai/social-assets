"""Resolve Facebook page links (share links, vanity URLs) to page ids.

Prints only public page info (id, name, username). Input: env URLS, space-separated.
"""
import os, re, urllib.request
import meta

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36'}
tok = next(iter(meta.pages().values()))['token']
for u in os.environ.get('URLS', '').split():
    final, html = u, ''
    class NoRedir(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    for ua in ('curl/8.5.0', 'facebookexternalhit/1.1', UA['User-Agent']):
        try:
            op = urllib.request.build_opener(NoRedir)
            r = op.open(urllib.request.Request(u, headers={'User-Agent': ua, 'Accept-Language': 'en'}), timeout=30)
            html = r.read(400000).decode('utf-8', 'ignore')
            print(ua, 'status', r.status)
        except urllib.error.HTTPError as e:
            loc = e.headers.get('Location')
            print(ua, 'status', e.code, 'location', loc)
            if loc:
                final = loc
                break
        except Exception as e:
            print(ua, 'error', str(e)[:100])
        if html:
            mm = re.search(r'<link rel="canonical" href="([^"]+)"', html) or re.search(r'og:url" content="([^"]+)"', html)
            if mm:
                final = mm.group(1); break
    try:
        print('  graph url lookup', meta.call('', {'id': u}, token=tok))
    except Exception as e:
        print('  graph url lookup failed', str(e)[:160])
    final = final.split('?')[0] if 'profile.php' not in final else final
    print('link', u, '->', final)
    cands = re.findall(r'"(?:pageID|page_id|userID|profile_owner)":"?(\d{6,})', html)[:5]
    m = re.search(r'profile\.php\?id=(\d+)', final) or re.search(r'facebook\.com/([^/?#]+)/?$', final)
    if m:
        cands.insert(0, m.group(1))
    seen = set()
    for c in cands:
        if c in seen:
            continue
        seen.add(c)
        try:
            print('  ', c, '=>', meta.call(c, {'fields': 'id,name,username,link'}, token=tok))
        except Exception as e:
            print('  ', c, 'lookup failed', str(e)[:200])
