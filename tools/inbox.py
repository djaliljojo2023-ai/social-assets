"""Comment + DM inbox for both pages, answered by Claude 3x/day.

  python3 tools/inbox.py fetch   -> writes inbox/inbox.enc (new comments + DMs, encrypted)
  python3 tools/inbox.py reply   -> reads inbox/replies.enc, posts replies, logs hashed ids in inbox/done.json
Encryption: openssl aes-256-cbc -pbkdf2 with secret INBOX_KEY (repo is public: logs show counts only).
"""
import hashlib, json, os, subprocess, sys, time
from datetime import datetime, timedelta, timezone
import meta

KEY = os.environ.get('INBOX_KEY', '')
DAYS = int(os.environ.get('INBOX_DAYS', '7'))
NOW = datetime.now(timezone.utc)
DONE = 'inbox/done.json'


def crypt(data, decrypt=False):
    args = ['openssl', 'enc', '-aes-256-cbc', '-pbkdf2', '-iter', '200000', '-salt', '-pass', 'env:INBOX_KEY', '-base64', '-A']
    if decrypt:
        args.insert(2, '-d')
    return subprocess.run(args, input=data, capture_output=True, check=True).stdout


def ts(s):
    return datetime.strptime(s[:19], '%Y-%m-%dT%H:%M:%S').replace(tzinfo=timezone.utc)


def h(x):
    return hashlib.sha256(x.encode()).hexdigest()[:16]


def walk(path, params, token, limit=200):
    import urllib.request
    r = meta.call(path, params, token=token)
    out = r.get('data', [])
    nxt = r.get('paging', {}).get('next')
    while nxt and len(out) < limit:
        with urllib.request.urlopen(nxt, timeout=120) as f:
            r = json.load(f)
        out += r.get('data', [])
        nxt = r.get('paging', {}).get('next')
    return out[:limit]


def fetch_brand(key, pg, done):
    t, pid, ig = pg['token'], pg['id'], pg.get('ig')
    items = []
    since = NOW - timedelta(days=DAYS)
    # Facebook comments
    for post in walk(f'{pid}/posts', {'fields': 'id,message,created_time', 'limit': 25}, t, 25):
        if ts(post['created_time']) < since - timedelta(days=21):
            break
        for c in walk(f"{post['id']}/comments", {'fields': 'id,message,from,created_time,comments.limit(50){from,message}', 'filter': 'toplevel', 'limit': 100}, t):
            if c.get('from', {}).get('id') == pid or h(c['id']) in done or ts(c['created_time']) < since:
                continue
            if any(x.get('from', {}).get('id') == pid for x in c.get('comments', {}).get('data', [])):
                continue
            items.append(dict(type='fb_comment', brand=key, id=c['id'], text=c.get('message', ''), author=c.get('from', {}).get('name'),
                              at=c['created_time'], post=(post.get('message') or '')[:300]))
    # Instagram comments
    if ig:
        me = meta.call(ig, {'fields': 'username'}, token=t).get('username')
        for m in walk(f'{ig}/media', {'fields': 'id,caption,timestamp,permalink', 'limit': 25}, t, 25):
            if ts(m['timestamp']) < since - timedelta(days=21):
                break
            for c in walk(f"{m['id']}/comments", {'fields': 'id,text,username,timestamp,replies{username}', 'limit': 50}, t):
                if c.get('username') == me or h(c['id']) in done or ts(c['timestamp']) < since:
                    continue
                if any(x.get('username') == me for x in c.get('replies', {}).get('data', [])):
                    continue
                items.append(dict(type='ig_comment', brand=key, id=c['id'], text=c.get('text', ''), author=c.get('username'),
                                  at=c['timestamp'], post=(m.get('caption') or '')[:300], link=m.get('permalink')))
    # Direct messages (Messenger + Instagram), only threads whose last message is from the customer (< 24h: Meta's reply window)
    for platform in ('messenger', 'instagram'):
        if platform == 'instagram' and not ig:
            continue
        try:
            convs = walk(f'{pid}/conversations', {'platform': platform, 'fields': 'id,updated_time,participants,messages.limit(6){id,message,from,created_time}', 'limit': 25}, t, 25)
        except Exception as e:
            print(f'{key} {platform} conversations error: {str(e)[:160]}')
            continue
        for cv in convs:
            msgs = cv.get('messages', {}).get('data', [])
            if not msgs:
                continue
            last = msgs[0]
            own = {pid, ig}
            if last.get('from', {}).get('id') in own or h(last['id']) in done:
                continue
            if NOW - ts(last['created_time']) > timedelta(hours=24):
                continue
            who = last.get('from', {})
            items.append(dict(type='fb_dm' if platform == 'messenger' else 'ig_dm', brand=key, id=last['id'], to=who.get('id'),
                              author=who.get('name') or who.get('username'), at=last['created_time'],
                              text=last.get('message', ''),
                              history=[dict(me=m.get('from', {}).get('id') in own, text=m.get('message', '')) for m in reversed(msgs)]))
    return items


def fetch():
    done = set(json.load(open(DONE))) if os.path.exists(DONE) else set()
    ps = meta.pages()
    allitems = []
    for key in meta.BRANDS:
        if key not in ps:
            continue
        try:
            it = fetch_brand(key, ps[key], done)
        except Exception as e:
            print(key, 'error:', str(e)[:200])
            continue
        allitems += it
        counts = {}
        for x in it:
            counts[x['type']] = counts.get(x['type'], 0) + 1
        print(key, counts or 'nothing new')
    blob = json.dumps({'fetched': NOW.isoformat(timespec='seconds'), 'items': allitems}, ensure_ascii=False).encode()
    open('inbox/inbox.enc', 'wb').write(crypt(blob))
    print('total', len(allitems))


def reply():
    if not os.path.exists('inbox/replies.enc'):
        print('no replies file'); return
    reps = json.loads(crypt(open('inbox/replies.enc', 'rb').read(), decrypt=True))
    done = json.load(open(DONE)) if os.path.exists(DONE) else []
    ps = meta.pages()
    ok = fail = 0
    for r in reps:
        pg = ps.get(r['brand'])
        try:
            if r.get('skip'):
                pass
            elif r['type'] == 'fb_comment':
                meta.call(f"{r['id']}/comments", {'message': r['message']}, token=pg['token'], post=True)
            elif r['type'] == 'ig_comment':
                meta.call(f"{r['id']}/replies", {'message': r['message']}, token=pg['token'], post=True)
            elif r['type'] in ('fb_dm', 'ig_dm'):
                meta.call(f"{pg['id']}/messages", {'recipient': json.dumps({'id': r['to']}), 'messaging_type': 'RESPONSE',
                                                    'message': json.dumps({'text': r['message']}, ensure_ascii=False)}, token=pg['token'], post=True)
            done.append(h(r['id'])); ok += 1
            time.sleep(2)
        except Exception as e:
            fail += 1
            print(r['brand'], r['type'], 'failed:', str(e)[:220].replace(r.get('message', '#'), '…'))
    json.dump(done[-5000:], open(DONE, 'w'))
    os.remove('inbox/replies.enc')
    print('sent', ok, 'failed', fail)


if __name__ == '__main__':
    if not KEY:
        sys.exit('INBOX_KEY secret is not set.')
    {'fetch': fetch, 'reply': reply}[sys.argv[1]]()
