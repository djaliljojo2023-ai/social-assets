"""Meta paid ads for the brand pages, driven by ads/*.json. Prints no tokens.

ADS_CMD=discover : list ad accounts and the Brothers School page's recent videos/reels.
"""
import json, os, sys
import meta

CMD = os.environ.get('ADS_CMD', 'discover')
if os.environ.get('ADS_V'):
    meta.V = os.environ['ADS_V']; meta.G = f'https://graph.facebook.com/{meta.V}/'


def discover():
    accs = meta.call('me/adaccounts', {'fields': 'id,name,account_status,currency,timezone_name,disable_reason,amount_spent,funding_source_details{type,display_string}', 'limit': 50})
    print('== ad accounts ==')
    for a in accs.get('data', []):
        fs = (a.get('funding_source_details') or {})
        print(f"- {a['id']} | {a.get('name')} | status {a.get('account_status')} | {a.get('currency')} | {a.get('timezone_name')} | spent {a.get('amount_spent')} | payment: {'yes' if fs else 'NONE'} type {fs.get('type')}")
    ps = meta.pages()
    for key in ('brothers-school',):
        p = ps.get(key)
        if not p:
            continue
        print(f'\n== {key} videos ==')
        v = meta.call(f"{p['id']}/videos", {'fields': 'id,title,description,created_time,length,permalink_url', 'limit': 15}, token=p['token'])
        for x in v.get('data', []):
            print(f"- {x['id']} | {x.get('created_time','')[:10]} | {x.get('length')}s | {x.get('permalink_url')} | {(x.get('title') or '')[:60]} | {(x.get('description') or '')[:160].replace(chr(10),' ')}")
        print(f'\n== {key} recent posts ==')
        f = meta.call(f"{p['id']}/posts", {'fields': 'id,created_time,message,permalink_url', 'limit': 10}, token=p['token'])
        for x in f.get('data', []):
            print(f"- {x['id']} | {x.get('created_time','')[:10]} | {x.get('permalink_url')} | {(x.get('message') or '')[:140].replace(chr(10),' ')}")
    try:
        s = meta.call('1796769685786206', {'fields': 'id,message,permalink_url,from'})
        print('\n== shared link object ==', json.dumps(s, ensure_ascii=False)[:600])
    except Exception as e:
        print('\nshared link object not readable:', str(e)[:200])


def look():
    p = meta.pages()['brothers-school']
    for vid in ('1869509034090908', '1123722914046423', '4188131374662558'):
        x = meta.call(vid, {'fields': 'id,description,picture,thumbnails{uri,is_preferred},source'}, token=p['token'])
        th = [t['uri'] for t in (x.get('thumbnails') or {}).get('data', [])]
        print('VID', vid, '|', (x.get('description') or '')[:300].replace(chr(10), ' '))
        print('THUMB', vid, (th[len(th)//2] if th else x.get('picture')))
        print('SRC', vid, x.get('source'))
    for pid in ('111630094989388_1157020033786698', '111630094989388_1157019493786752'):
        x = meta.call(pid, {'fields': 'id,message,full_picture,attachments{type,description,media}'}, token=p['token'])
        print('POST', pid, '|', (x.get('message') or '')[:300].replace(chr(10), ' '))
        print('PIC', pid, x.get('full_picture'))


ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STATE = os.path.join(ROOT, 'ads', 'state.json')
MSG_LINK = 'https://fb.com/messenger_doc/'
CTA = {'type': 'MESSAGE_PAGE', 'value': {'app_destination': 'MESSENGER'}}


def post(path, params):
    return meta.call(path, {k: (json.dumps(v, ensure_ascii=False) if isinstance(v, (dict, list)) else v) for k, v in params.items()}, post=True)


def image_hash(acc, rel):
    import base64
    with open(os.path.join(ROOT, rel), 'rb') as f:
        r = post(f'{acc}/adimages', {'bytes': base64.b64encode(f.read()).decode()})
    return list(r['images'].values())[0]['hash']


def create():
    """Create every campaign in ads/campaigns.json, all PAUSED. Idempotent via ads/state.json."""
    cfg = json.load(open(os.path.join(ROOT, 'ads', 'campaigns.json')))
    st = json.load(open(STATE)) if os.path.exists(STATE) else {}
    acc = os.environ.get('ADS_ACCOUNT') or cfg['account']
    pg = meta.pages()[cfg['page']]
    try:
        _create(cfg, st, acc, pg)
    finally:
        json.dump(st, open(STATE, 'w'), indent=1)
        print(json.dumps(st))


def _create(cfg, st, acc, pg):
    for c in cfg['campaigns']:
        cs = st.setdefault(c['key'], {})
        if 'campaign' not in cs:
            cs['campaign'] = post(f'{acc}/campaigns', {
                'name': c['name'], 'objective': 'OUTCOME_ENGAGEMENT', 'status': 'PAUSED',
                'special_ad_categories': [], 'daily_budget': int(c['daily_budget_eur'] * 100),
                'bid_strategy': 'LOWEST_COST_WITHOUT_CAP'})['id']
            print('campaign', c['key'], cs['campaign'])
        for a in c['adsets']:
            k = 'adset:' + a['key']
            if k not in cs:
                t = dict(a['targeting'], targeting_automation={'advantage_audience': 0},
                         publisher_platforms=['facebook', 'messenger'] + (['instagram'] if pg.get('ig') else []))
                cs[k] = post(f'{acc}/adsets', {
                    'name': a['name'], 'campaign_id': cs['campaign'], 'status': 'PAUSED',
                    'optimization_goal': 'CONVERSATIONS', 'billing_event': 'IMPRESSIONS', 'destination_type': 'MESSENGER',
                    'promoted_object': {'page_id': pg['id']}, 'start_time': c['start'], 'end_time': c['end'], 'targeting': t})['id']
                print('adset', k, cs[k])
            for ad in c['ads']:
                ka = f"ad:{a['key']}:{ad['key']}"
                if ka in cs:
                    continue
                spec = {'page_id': pg['id']}
                if pg.get('ig'):
                    spec['instagram_user_id'] = pg['ig']
                if ad.get('video_id'):
                    spec['video_data'] = {'video_id': ad['video_id'], 'image_hash': image_hash(acc, ad['thumb']),
                                          'message': ad['message'], 'title': ad['headline'],
                                          'call_to_action': dict(CTA, value=dict(CTA['value'], link=MSG_LINK))}
                else:
                    spec['link_data'] = {'image_hash': image_hash(acc, ad['image']), 'message': ad['message'],
                                         'name': ad['headline'], 'link': MSG_LINK, 'call_to_action': CTA}
                cr = post(f'{acc}/adcreatives', {'name': f"{c['key']}-{ad['key']}", 'object_story_spec': spec})['id']
                cs[ka] = post(f'{acc}/ads', {'name': f"{a['name']} - {ad['key']}", 'adset_id': cs[k],
                                             'creative': {'creative_id': cr}, 'status': 'PAUSED'})['id']
                print('ad', ka, cs[ka])
        json.dump(st, open(STATE, 'w'), indent=1)
    json.dump(st, open(STATE, 'w'), indent=1)


def status():
    st = json.load(open(STATE)) if os.path.exists(STATE) else {}
    for key, cs in st.items():
        for k, oid in cs.items():
            x = meta.call(oid, {'fields': 'name,effective_status,status' + (',issues_info' if k.startswith('ad') else '')})
            print(key, k, oid, x.get('effective_status'), json.dumps(x.get('issues_info', ''), ensure_ascii=False)[:300])


def probe():
    acc = json.load(open(os.path.join(ROOT, 'ads', 'campaigns.json')))['account']
    pg = meta.pages()['brothers-school']
    st = json.load(open(STATE)) if os.path.exists(STATE) else {}
    camp = st.get('bem-math', {}).get('campaign')
    geo = {'countries': ['DZ']}
    tries = [
        ('engagement-post', camp, {'optimization_goal': 'POST_ENGAGEMENT', 'billing_event': 'IMPRESSIONS', 'targeting': {'geo_locations': geo, 'age_min': 25}}),
        ('messenger-adult', camp, {'optimization_goal': 'CONVERSATIONS', 'billing_event': 'IMPRESSIONS', 'destination_type': 'MESSENGER', 'promoted_object': {'page_id': pg['id']}, 'targeting': {'geo_locations': geo, 'age_min': 25}}),
    ]
    for name, c, extra in tries:
        try:
            r = post(f'{acc}/adsets', dict({'name': 'probe ' + name, 'campaign_id': c, 'status': 'PAUSED'}, **extra))
            print('OK', name, r)
            meta.call(r['id'], post=True, params={'status': 'DELETED'})
        except Exception as e:
            print('FAIL', name, str(e)[:400])
    for path, params in [('me', {'fields': 'id,name'}), (acc, {'fields': 'name,account_status,disable_reason,user_tasks,business{id,name},is_personal,capabilities'})]:
        try:
            print(path, json.dumps(meta.call(path, params), ensure_ascii=False)[:600])
        except Exception as e:
            print('FAIL', path, str(e)[:300])
    try:
        dbg = meta.call('debug_token', {'input_token': meta.USER_TOKEN}).get('data', {})
        print('app', dbg.get('application'), dbg.get('app_id'), 'granular', json.dumps(dbg.get('granular_scopes', []))[:600])
        app = meta.call(dbg.get('app_id'), {'fields': 'name'})
        print(app)
    except Exception as e:
        print('FAIL dbg', str(e)[:300])


if CMD == 'probe':
    probe()
elif CMD == 'create':
    create()
elif CMD == 'status':
    status()
elif CMD == 'discover':
    discover()
elif CMD == 'look':
    look()
else:
    sys.exit(f'unknown ADS_CMD {CMD}')
