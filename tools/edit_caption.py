"""Owner-approved: update the FB text of an already-published post from its queue caption. EDIT_ID = queue id."""
import json, os
import meta
qid = os.environ['EDIT_ID'].strip()
brand = 'brothers-school' if qid.startswith('b-') else 'marouchka'
item = [x for x in json.load(open(f'queue/{brand}.json')) if x['id'] == qid][0]
rec = json.load(open('queue/published.json'))[f'{qid}:facebook']
pg = meta.pages()[brand]
r = meta.call(rec['id'], {'message': item['caption']}, token=pg['token'], post=True)
print(qid, 'facebook edit', 'ok' if r.get('success') else r)
