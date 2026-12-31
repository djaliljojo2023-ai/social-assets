"""Shared Meta Graph API helpers for both pages (Marouchka, Brothers School).

Secret: META_USER_TOKEN, a long-lived user token from the "Claude Publisher" app.
Page tokens and Instagram account ids are looked up from it on every run
(GET /me/accounts), so no page token is ever stored or printed.
Legacy fallback: META_PAGE_TOKEN + META_PAGE_ID (single page).
"""
import json, os, time, urllib.parse, urllib.request

V = 'v21.0'
G = f'https://graph.facebook.com/{V}/'
USER_TOKEN = os.environ.get('META_USER_TOKEN', '').strip()

# brand key -> words that identify the page by name (lower-case)
BRANDS = {
    'marouchka': ['marouchka', 'ماروشكا', 'maroushka'],
    'brothers-school': ['brothers', 'برذرز', 'brother'],
}


def call(path, params=None, token=None, post=False, url=None, headers=None):
    params = dict(params or {}, access_token=token or USER_TOKEN)
    data = urllib.parse.urlencode(params)
    u = url or G + path
    req = urllib.request.Request(u if post else u + '?' + data, data=data.encode() if post else None,
                                 method='POST' if post else 'GET', headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        msg = e.read().decode()[:500]
        raise RuntimeError(f'{e.code} {path or u}: {msg}')


def brand_of(name):
    n = (name or '').lower()
    for key, words in BRANDS.items():
        if any(w in n for w in words):
            return key
    return None


def pages():
    """Return {brand_key_or_page_name: {id, name, token, ig, ig_username}}."""
    out = {}
    if not USER_TOKEN:
        legacy_t, legacy_p = os.environ.get('META_PAGE_TOKEN'), os.environ.get('META_PAGE_ID')
        if legacy_t and legacy_p:
            info = call(legacy_p, {'fields': 'name,instagram_business_account{id,username}'}, token=legacy_t)
            igb = info.get('instagram_business_account') or {}
            out[brand_of(info.get('name')) or info.get('name')] = dict(
                id=legacy_p, name=info.get('name'), token=legacy_t, ig=igb.get('id'), ig_username=igb.get('username'))
        return out
    res = call('me/accounts', {'fields': 'id,name,access_token,tasks,instagram_business_account{id,username}', 'limit': 100})
    for p in res.get('data', []):
        igb = p.get('instagram_business_account') or {}
        out[brand_of(p.get('name')) or p.get('name')] = dict(
            id=p['id'], name=p.get('name'), token=p.get('access_token'), tasks=p.get('tasks', []),
            ig=igb.get('id'), ig_username=igb.get('username'))
    return out


def ig_wait(cid, token):
    for _ in range(60):
        st = call(cid, {'fields': 'status_code'}, token=token).get('status_code')
        if st == 'FINISHED':
            return
        if st in ('ERROR', 'EXPIRED'):
            raise RuntimeError(f'instagram container {cid} {st}')
        time.sleep(10)
    raise RuntimeError(f'instagram container {cid} not ready')


def ig_publish(page, kind, media, caption, user_tags=None):
    t, ig = page['token'], page['ig']
    if not ig:
        raise RuntimeError('page has no linked Instagram professional account')
    if kind == 'carousel':
        kids = []
        for i, m in enumerate(media):
            p = {'is_carousel_item': 'true'}
            p.update({'media_type': 'VIDEO', 'video_url': m} if m.endswith('.mp4') else {'image_url': m})
            if i == 0 and user_tags and not m.endswith('.mp4'):
                p['user_tags'] = json.dumps([{'username': u, 'x': round(0.3 + 0.4 * j / max(1, len(user_tags) - 1), 2), 'y': 0.92}
                                             for j, u in enumerate(user_tags)])
            kids.append(call(f'{ig}/media', p, token=t, post=True)['id'])
        for k in kids:
            ig_wait(k, t)
        cid = call(f'{ig}/media', {'media_type': 'CAROUSEL', 'children': ','.join(kids), 'caption': caption}, token=t, post=True)['id']
    else:
        p = {'caption': caption} if kind != 'story' else {}
        if kind == 'video':
            p.update(media_type='REELS', video_url=media, share_to_feed='true', thumb_offset='2000')  # cover = 2 s frame, frame 0 is still empty
        elif kind == 'story':
            p.update(media_type='STORIES', **({'video_url': media} if media.endswith('.mp4') else {'image_url': media}))
        else:
            p['image_url'] = media
        cid = call(f'{ig}/media', p, token=t, post=True)['id']
    ig_wait(cid, t)
    for attempt in range(6):
        try:
            return call(f'{ig}/media_publish', {'creation_id': cid}, token=t, post=True)['id']
        except RuntimeError as e:
            if '9007' not in str(e) or attempt == 5:
                raise
            time.sleep(10)  # container not ready yet


def fb_photo(pid, params, token):
    """Upload a photo. Facebook sometimes fails to fetch a good image (subcode 2069019);
    nothing is created then, so only that error is retried."""
    for attempt in range(4):
        try:
            return call(f'{pid}/photos', params, token=token, post=True)['id']
        except RuntimeError as e:
            if '2069019' not in str(e) or attempt == 3:
                raise
            print('  image not fetched, retrying')
            time.sleep(15)


def fb_publish(page, kind, media, caption):
    t, pid = page['token'], page['id']
    if kind == 'text':
        return call(f'{pid}/feed', {'message': caption}, token=t, post=True)['id']
    if kind == 'image':
        return fb_photo(pid, {'url': media, 'message': caption}, t)
    if kind == 'album':
        try:
            aid = call(f'{pid}/albums', {'name': caption.split('\n')[0][:60], 'message': caption}, token=t, post=True)['id']
        except RuntimeError as e:
            print('  album create failed, falling back to multi-photo post:', str(e)[:160])
            aid = None
        if aid:
            for m in media:
                call(f'{aid}/photos', {'url': m}, token=t, post=True)
            return aid
        kind = 'carousel'
    if kind == 'carousel':
        ids = [fb_photo(pid, {'url': m, 'published': 'false'}, t) for m in media]
        p = {'message': caption}
        for i, x in enumerate(ids):
            p[f'attached_media[{i}]'] = json.dumps({'media_fbid': x})
        return call(f'{pid}/feed', p, token=t, post=True)['id']
    if kind == 'story':
        if media.endswith('.mp4'):
            raise RuntimeError('video stories on Facebook are not supported by this tool yet')
        ph = fb_photo(pid, {'url': media, 'published': 'false'}, t)
        return call(f'{pid}/photo_stories', {'photo_id': ph}, token=t, post=True).get('post_id', ph)
    # video -> reel: start, upload by URL, finish
    vid = call(f'{pid}/video_reels', {'upload_phase': 'start'}, token=t, post=True)['video_id']
    call(None, {}, token=t, post=True, url=f'https://rupload.facebook.com/video-upload/{V}/{vid}',
         headers={'Authorization': f'OAuth {t}', 'file_url': media})
    call(f'{pid}/video_reels', {'upload_phase': 'finish', 'video_id': vid, 'video_state': 'PUBLISHED',
                                'description': caption}, token=t, post=True)
    return vid
