"""Read-only audit: every comment of the last N days on both pages (FB posts, FB reels/videos, FB ads posts,
IG media incl. nested replies), with whether the page answered and whether it is in done.json.
Output sealed for Claude only (inbox/audit.enc). Logs counts only."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from datetime import timedelta
import meta
from inbox import walk, ts, h, seal, NOW

DAYS = int(os.environ.get('INBOX_DAYS', '30'))
since = NOW - timedelta(days=DAYS)
done = set(json.load(open('inbox/done.json'))) if os.path.exists('inbox/done.json') else set()
out = []


def safe(f, *a):
    try:
        return f(*a)
    except Exception as e:
        print('error', a[0] if a else '', str(e)[:150])
        return []


def fb_edge(key, pid, t, edge, fields, src):
    seen = 0
    for post in safe(walk, f'{pid}/{edge}', {'fields': fields, 'limit': 50}, t, 150):
        when = post.get('created_time') or post.get('updated_time')
        if when and ts(when) < since - timedelta(days=60):
            break
        seen += 1
        cs = safe(walk, f"{post['id']}/comments", {'fields': 'id,message,from,created_time,parent{id},comments.limit(50){from}', 'filter': 'stream', 'limit': 100}, t, 1000)
        for c in cs:
            if c.get('from', {}).get('id') == pid or ts(c['created_time']) < since:
                continue
            out.append(dict(src=src, brand=key, post_id=post['id'], id=c['id'], nested=bool(c.get('parent')),
                            answered=any(x.get('from', {}).get('id') == pid for x in c.get('comments', {}).get('data', [])),
                            done=h(c['id']) in done, at=c['created_time'], author=c.get('from', {}).get('name'),
                            text=c.get('message', ''), post=(post.get('message') or post.get('description') or '')[:200]))
    print(key, src, 'objects', seen)


def main():
    for key, pg in meta.pages().items():
        if key not in meta.BRANDS:
            continue
        t, pid, ig = pg['token'], pg['id'], pg.get('ig')
        fb_edge(key, pid, t, 'posts', 'id,message,created_time', 'fb_post')
        fb_edge(key, pid, t, 'video_reels', 'id,description,updated_time,created_time', 'fb_reel')
        fb_edge(key, pid, t, 'videos', 'id,description,updated_time,created_time', 'fb_video')
        fb_edge(key, pid, t, 'ads_posts', 'id,message,created_time', 'fb_ad')
        if ig:
            me = meta.call(ig, {'fields': 'username'}, token=t).get('username')
            n = 0
            for m in safe(walk, f'{ig}/media', {'fields': 'id,caption,timestamp,media_product_type', 'limit': 50}, t, 150):
                if ts(m['timestamp']) < since - timedelta(days=60):
                    break
                n += 1
                for c in safe(walk, f"{m['id']}/comments", {'fields': 'id,text,username,timestamp,replies{id,text,username,timestamp}', 'limit': 50}, t, 1000):
                    reps = c.get('replies', {}).get('data', [])
                    if c.get('username') != me and ts(c['timestamp']) >= since:
                        out.append(dict(src='ig_' + (m.get('media_product_type') or 'media').lower(), brand=key, post_id=m['id'], id=c['id'], nested=False,
                                        answered=any(x.get('username') == me for x in reps), done=h(c['id']) in done, at=c['timestamp'],
                                        author=c.get('username'), text=c.get('text', ''), post=(m.get('caption') or '')[:200]))
                    for x in reps:
                        if x.get('username') != me and ts(x['timestamp']) >= since:
                            out.append(dict(src='ig_reply', brand=key, post_id=m['id'], id=x['id'], nested=True, answered=None,
                                            done=h(x['id']) in done, at=x['timestamp'], author=x.get('username'), text=x.get('text', ''),
                                            post=(m.get('caption') or '')[:200]))
            print(key, 'ig media', n)
            try:
                tags = walk(f'{ig}/tags', {'fields': 'id,caption,timestamp,username', 'limit': 50}, t, 50)
                print(key, 'ig tags', len(tags))
            except Exception as e:
                print('tags error', str(e)[:120])
    blob = json.dumps({'at': NOW.isoformat(), 'items': out}, ensure_ascii=False).encode()
    open('inbox/audit.enc', 'wb').write(seal(blob))
    print('audit total', len(out))


main()
