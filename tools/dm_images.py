"""Collect images the Marouchka page sent in Messenger/Instagram DMs (book covers sent to authors).
Output is sealed for Claude only (inbox/dm-images.enc); the repo is public, logs show counts only."""
import io, json, os, sys, urllib.request, zipfile
from PIL import Image
import meta
from inbox import seal, walk

pg = meta.pages()['marouchka']
t, pid, ig = pg['token'], pg['id'], pg.get('ig')
own = {pid, ig}
MSG = 'messages.limit(100){id,message,from,created_time,attachments{image_data{url},mime_type,name,file_url}}'
zbuf = io.BytesIO(); z = zipfile.ZipFile(zbuf, 'w', zipfile.ZIP_STORED)
index, n, errs = [], 0, 0
for platform in ('messenger', 'instagram'):
    try:
        convs = walk(f'{pid}/conversations', {'platform': platform, 'fields': 'id,updated_time,participants', 'limit': 50}, t, 400)
    except Exception as e:
        print(platform, 'conversations error', str(e)[:120]); continue
    print(platform, 'conversations', len(convs))
    for ci, cv in enumerate(convs):
        try:
            msgs = walk(f"{cv['id']}/messages", {'fields': 'id,message,from,created_time,attachments{image_data{url},mime_type,name,file_url}', 'limit': 100}, t, 300)
        except Exception:
            errs += 1; continue
        msgs = list(reversed(msgs))
        for k, m in enumerate(msgs):
            mine = m.get('from', {}).get('id') in own
            for a in m.get('attachments', {}).get('data', []):
                url = (a.get('image_data') or {}).get('url') or (a.get('file_url') if (a.get('mime_type') or '').startswith('image') else None)
                if not url:
                    continue
                try:
                    with urllib.request.urlopen(url, timeout=60) as f:
                        im = Image.open(io.BytesIO(f.read())).convert('RGB')
                    im.thumbnail((900, 900))
                    b = io.BytesIO(); im.save(b, 'JPEG', quality=82)
                except Exception:
                    errs += 1; continue
                name = f'{n:04d}.jpg'; z.writestr(name, b.getvalue()); n += 1
                ctx = [dict(me=x.get('from', {}).get('id') in own, text=(x.get('message') or '')[:300])
                       for x in msgs[max(0, k - 4):k + 4] if x.get('message')]
                who = [x.get('name') or x.get('username') for x in cv.get('participants', {}).get('data', []) if x.get('id') not in own]
                index.append(dict(file=name, platform=platform, conv=ci, who=who, from_page=mine, at=m.get('created_time'),
                                  text=(m.get('message') or '')[:300], context=ctx, size=im.size))
z.writestr('index.json', json.dumps(index, ensure_ascii=False))
z.close()
open('inbox/dm-images.enc', 'wb').write(seal(zbuf.getvalue()))
print('images', n, 'from page', sum(x['from_page'] for x in index), 'errors', errs)
