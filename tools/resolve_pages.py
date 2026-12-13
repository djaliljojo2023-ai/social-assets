"""Resolve Facebook page links (share links, vanity URLs) to page ids.

Prints only public page info (id, name, username). Input: env URLS, space-separated.
"""
import os, re, urllib.request
import meta

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36'}
tok = next(iter(meta.pages().values()))['token']
for u in os.environ.get('URLS', '').split():
    final = u
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30) as r:
            final = r.geturl()
            html = r.read(400000).decode('utf-8', 'ignore')
    except Exception as e:
        html = ''
        print(u, 'fetch failed', str(e)[:120])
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
