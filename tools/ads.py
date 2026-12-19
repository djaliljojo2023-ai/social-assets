"""Meta paid ads for the brand pages, driven by ads/*.json. Prints no tokens.

ADS_CMD=discover : list ad accounts and the Brothers School page's recent videos/reels.
"""
import json, os, sys
import meta

CMD = os.environ.get('ADS_CMD', 'discover')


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


if CMD == 'discover':
    discover()
else:
    sys.exit(f'unknown ADS_CMD {CMD}')
