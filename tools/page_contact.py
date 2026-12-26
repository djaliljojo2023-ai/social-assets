"""Show the public contact details of the Marouchka page and Instagram profile (public fields only).
With NEW_EMAIL set, replace the page's public email with it, then read it back."""
import json, os
import meta

pg = meta.pages()['marouchka']
new = os.environ.get('NEW_EMAIL', '').strip()


def show(label):
    f = meta.call(pg['id'], {'fields': 'name,emails,website,about,bio,description'}, token=pg['token'])
    f.pop('id', None)
    print(label, json.dumps(f, ensure_ascii=False))
    return f


show('facebook:')
ig = meta.call(pg['ig'], {'fields': 'username,biography,website'}, token=pg['token'])
ig.pop('id', None)
print('instagram:', json.dumps(ig, ensure_ascii=False))
if new:
    print('update:', meta.call(pg['id'], {'emails': json.dumps([new])}, token=pg['token'], post=True))
    show('facebook after:')
