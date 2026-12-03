"""Check the Meta token and list the pages it can manage. Prints no tokens."""
import os, sys
from datetime import datetime, timezone
import meta

if not meta.USER_TOKEN:
    sys.exit('META_USER_TOKEN secret is not set.')
dbg = meta.call('debug_token', {'input_token': meta.USER_TOKEN}).get('data', {})
exp = dbg.get('expires_at') or dbg.get('data_access_expires_at')
print('token valid:', dbg.get('is_valid'), '| type:', dbg.get('type'), '| app:', dbg.get('application'))
print('expires:', datetime.fromtimestamp(exp, timezone.utc).isoformat() if exp else 'never')
print('scopes:', ', '.join(dbg.get('scopes', [])))
me = meta.call('me', {'fields': 'id,name'})
print('user:', me.get('name'))
ps = meta.pages()
print(f'\n{len(ps)} page(s):')
for key, p in ps.items():
    print(f"- [{key}] {p['name']} | page id {p['id']} | instagram: "
          f"{('@' + str(p['ig_username']) + ' (' + p['ig'] + ')') if p['ig'] else 'NOT LINKED'} | tasks: {','.join(p.get('tasks', []))}")
missing = [b for b in meta.BRANDS if b not in ps]
print('\nmissing brands:', missing or 'none')
