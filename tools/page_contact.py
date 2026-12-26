"""Show the public contact details of the Marouchka page and Instagram profile (public fields only).
With NEW_EMAIL or NEW_WEBSITE set, replace that field on the page, then read it back."""
import json, os
import meta

pg = meta.pages()['marouchka']
email = os.environ.get('NEW_EMAIL', '').strip()
website = os.environ.get('NEW_WEBSITE', '').strip()
change = {}
if email:
    change['emails'] = json.dumps([email])
if website:
    change['website'] = website


def show(label):
    f = meta.call(pg['id'], {'fields': 'name,emails,website,about,bio,description'}, token=pg['token'])
    f.pop('id', None)
    print(label, json.dumps(f, ensure_ascii=False))
    return f


show('facebook:')
ig = meta.call(pg['ig'], {'fields': 'username,biography,website'}, token=pg['token'])
ig.pop('id', None)
print('instagram:', json.dumps(ig, ensure_ascii=False))
if change:
    print('update:', meta.call(pg['id'], change, token=pg['token'], post=True))
    show('facebook after:')
