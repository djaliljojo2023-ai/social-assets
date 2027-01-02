"""Comment + DM inbox for both pages, answered by Claude 3x/day.

  python3 tools/inbox.py fetch   -> writes inbox/inbox.enc (new comments + DMs, encrypted)
  python3 tools/inbox.py reply   -> reads inbox/replies.enc, posts replies, logs hashed ids in inbox/done.json
Repo is public, so the inbox is sealed with inbox/inbox-public.pem (only Claude holds the private key) and
replies use a key derived from META_USER_TOKEN. No extra secret is needed. Logs show counts only.
"""
import hashlib, json, os, subprocess, sys, time, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
import meta

DAYS = int(os.environ.get('INBOX_DAYS', '7'))
NOW = datetime.now(timezone.utc)
DONE = 'inbox/done.json'


TOKEN = os.environ.get('META_USER_TOKEN', '')
AUTO_GREETING = 'مرحبا بك'  # the page's own instant reply, not a human answer
REPLY_KEY = hashlib.sha256((TOKEN + ':inbox-replies').encode()).hexdigest()


def seal(data):
    """Encrypt for Claude only: random AES key, wrapped with the RSA public key in inbox/inbox-public.pem."""
    key = os.urandom(32).hex()
    body = subprocess.run(['openssl', 'enc', '-aes-256-cbc', '-pbkdf2', '-iter', '100000', '-salt', '-pass', 'env:K', '-base64', '-A'],
                          input=data, capture_output=True, check=True, env=dict(os.environ, K=key)).stdout
    wrapped = subprocess.run(['openssl', 'pkeyutl', '-encrypt', '-pubin', '-inkey', 'inbox/inbox-public.pem',
                              '-pkeyopt', 'rsa_padding_mode:oaep', '-pkeyopt', 'rsa_oaep_md:sha256'],
                             input=key.encode(), capture_output=True, check=True).stdout
    import base64
    return json.dumps({'k': base64.b64encode(wrapped).decode(), 'd': body.decode()}).encode()


def open_replies(data):
    """Replies are encrypted by Claude with a key derived from META_USER_TOKEN (delivered inside the sealed inbox)."""
    return subprocess.run(['openssl', 'enc', '-d', '-aes-256-cbc', '-pbkdf2', '-iter', '100000', '-salt', '-pass', 'env:K', '-base64', '-A'],
                          input=data, capture_output=True, check=True, env=dict(os.environ, K=REPLY_KEY)).stdout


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
    for post in walk(f'{pid}/posts', {'fields': 'id,message,created_time', 'limit': 50}, t, 150):
        if ts(post['created_time']) < since - timedelta(days=60):
            break
        for c in walk(f"{post['id']}/comments", {'fields': 'id,message,from,created_time,comments.limit(50){id,from,message,created_time}', 'filter': 'toplevel', 'limit': 100}, t):
            subs = sorted(c.get('comments', {}).get('data', []), key=lambda x: x.get('created_time', ''))
            mine = [x for x in subs if x.get('from', {}).get('id') == pid]
            if mine:
                # Replies that people wrote after the page's last answer in this thread (answered on the top-level comment).
                for x in subs:
                    if x.get('from', {}).get('id') != pid and x['created_time'] > mine[-1]['created_time'] \
                            and h(x['id']) not in done and ts(x['created_time']) >= since:
                        items.append(dict(type='fb_comment', brand=key, id=x['id'], target=c['id'], nested=True,
                                          text=x.get('message', ''), author=x.get('from', {}).get('name'), at=x['created_time'],
                                          parent=c.get('message', ''), post=(post.get('message') or '')[:300]))
            if c.get('from', {}).get('id') == pid or h(c['id']) in done or ts(c['created_time']) < since:
                continue
            if mine:
                continue
            items.append(dict(type='fb_comment', brand=key, id=c['id'], text=c.get('message', ''), author=c.get('from', {}).get('name'),
                              at=c['created_time'], post=(post.get('message') or '')[:300]))
    # Instagram comments
    if ig:
        me = meta.call(ig, {'fields': 'username'}, token=t).get('username')
        for m in walk(f'{ig}/media', {'fields': 'id,caption,timestamp,permalink', 'limit': 50}, t, 150):
            if ts(m['timestamp']) < since - timedelta(days=60):
                break
            for c in walk(f"{m['id']}/comments", {'fields': 'id,text,username,timestamp,replies{id,username,text,timestamp}', 'limit': 50}, t):
                subs = sorted(c.get('replies', {}).get('data', []), key=lambda x: x.get('timestamp', ''))
                mine = [x for x in subs if x.get('username') == me]
                if mine:
                    # Instagram only takes replies on top-level comments: answer in the same thread (target = parent).
                    for x in subs:
                        if x.get('username') != me and x['timestamp'] > mine[-1]['timestamp'] \
                                and h(x['id']) not in done and ts(x['timestamp']) >= since:
                            items.append(dict(type='ig_comment', brand=key, id=x['id'], target=c['id'], nested=True,
                                              text=x.get('text', ''), author=x.get('username'), at=x['timestamp'],
                                              parent=c.get('text', ''), post=(m.get('caption') or '')[:300], link=m.get('permalink')))
                if c.get('username') == me or h(c['id']) in done or ts(c['timestamp']) < since:
                    continue
                if mine:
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
            own = {pid, ig}
            # newest customer message; page messages after it count only if they are not the automatic greeting
            ci = next((k for k, m in enumerate(msgs) if m.get('from', {}).get('id') not in own), None)
            if ci is None:
                continue
            if any(not (m.get('message') or '').startswith(AUTO_GREETING) for m in msgs[:ci]):
                continue
            last = msgs[ci]
            if h(last['id']) in done:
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
    blob = json.dumps({'fetched': NOW.isoformat(timespec='seconds'), 'reply_key': REPLY_KEY, 'items': allitems}, ensure_ascii=False).encode()
    open('inbox/inbox.enc', 'wb').write(seal(blob))
    print('total', len(allitems))


def reply():
    if not os.path.exists('inbox/replies.enc'):
        print('no replies file'); return
    reps = json.loads(open_replies(open('inbox/replies.enc', 'rb').read()))
    done = json.load(open(DONE)) if os.path.exists(DONE) else []
    ps = meta.pages()
    ok = fail = liked = 0
    for r in reps:
        pg = ps.get(r['brand'])
        try:
            if r.get('skip'):
                pass
            elif r['type'] == 'fb_comment':
                meta.call(f"{r.get('target') or r['id']}/comments", {'message': r['message']}, token=pg['token'], post=True)
            elif r['type'] == 'ig_comment':
                meta.call(f"{r.get('target') or r['id']}/replies", {'message': r['message']}, token=pg['token'], post=True)
            elif r['type'] in ('fb_dm', 'ig_dm'):
                body = {'recipient': json.dumps({'id': r['to']}), 'messaging_type': 'RESPONSE',
                        'message': json.dumps({'text': r['message']}, ensure_ascii=False)}
                try:
                    meta.call(f"{pg['id']}/messages", body, token=pg['token'], post=True)
                except Exception as e1:
                    if r['type'] != 'ig_dm':
                        raise
                    print(r['brand'], 'ig_dm via page failed:', str(e1)[:160].replace(r['message'], '…'), '-> trying IG endpoint')
                    meta.call(f"{pg['ig']}/messages", body, token=pg['token'], post=True)
            done.append(h(r['id'])); ok += 1
            time.sleep(2)
        except Exception as e:
            fail += 1
            print(r['brand'], r['type'], 'failed:', str(e)[:220].replace(r.get('message', '#'), '…'))
            continue
        # Like the comment as the page (Facebook only: the Instagram API cannot like comments).
        if r.get('like') and r['type'] == 'fb_comment':
            try:
                meta.call(f"{r['id']}/likes", {}, token=pg['token'], post=True)
                liked += 1
            except Exception as e:
                print(r['brand'], 'like failed:', str(e)[:200])
    json.dump(done[-5000:], open(DONE, 'w'))
    os.remove('inbox/replies.enc')
    print('sent', ok, 'failed', fail, 'liked', liked)


def subscribe():
    """Subscribe the two brand pages to this app's messaging (other pages: undo). Logs brand keys only."""
    for key, pg in meta.pages().items():
        mine = key in meta.BRANDS
        try:
            if mine:
                r = meta.call(f"{pg['id']}/subscribed_apps", {'subscribed_fields': 'messages,messaging_postbacks,feed'}, token=pg['token'], post=True)
                print(key, 'subscribed:', r.get('success'))
            else:
                req = urllib.request.Request(meta.G + f"{pg['id']}/subscribed_apps?" + urllib.parse.urlencode({'access_token': pg['token']}), method='DELETE')
                with urllib.request.urlopen(req, timeout=60) as x:
                    json.load(x)
                print('other page: unsubscribed')
        except Exception as e:
            print(key if mine else 'other page', 'failed:', str(e)[:200].replace(pg.get('name', '#'), '…'))


if __name__ == '__main__':
    if not TOKEN:
        sys.exit('META_USER_TOKEN secret is not set.')
    {'fetch': fetch, 'reply': reply, 'subscribe': subscribe}[sys.argv[1]]()
