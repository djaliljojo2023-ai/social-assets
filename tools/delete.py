"""Delete already-published posts (owner-approved only). Input: DELETE_IDS = comma list of queue ids (id or id:facebook / id:instagram)."""
import json, os, urllib.parse, urllib.request
import meta

ids = [x.strip() for x in os.environ.get('DELETE_IDS', '').split(',') if x.strip()]
pub = json.load(open('queue/published.json'))
ps = meta.pages()


def delete(obj, token):
    req = urllib.request.Request(meta.G + obj + '?' + urllib.parse.urlencode({'access_token': token}), method='DELETE')
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read().decode()[:100]
    except urllib.error.HTTPError as e:
        return f'ERROR {e.code} {e.read().decode()[:200]}'


for qid in ids:
    if '/' in qid:  # "brand/object-id" deletes one exact copy, e.g. a duplicate that published.json does not list
        brand, obj = qid.split('/', 1)
        print(brand, obj, delete(obj, ps[brand]['token'])); continue
    qid, _, only = qid.partition(':')  # "id:facebook" deletes one network only
    for net in ((only,) if only else ('facebook', 'instagram')):
        rec = pub.get(f'{qid}:{net}')
        if not rec:
            print(qid, net, 'not published'); continue
        brand = 'brothers-school' if qid.startswith('b-') else 'marouchka'
        print(qid, net, delete(rec['id'], ps[brand]['token']))
