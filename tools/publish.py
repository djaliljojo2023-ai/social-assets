"""Publish APPROVED due posts from queue/<brand>.json to Facebook and Instagram.

Runs from .github/workflows/publish.yml (cron + manual). A post is published only when
"approved": true, its time "at" has come (and is less than CATCHUP_HOURS old), and it is
not already in queue/published.json. Post fields:
  id, brand (marouchka | brothers-school), at (ISO time with offset), approved,
  kind (image | video | carousel | story | text), media (URL, or list for carousel),
  caption, networks (default ["facebook", "instagram"]), optional fb_caption (Facebook-only text)
  and ig_user_tags (Instagram usernames tagged on the first carousel image).
Media must be public URLs (raw.githubusercontent.com of this public repo).
Env: DRY_RUN=1 prints only. ONLY_ID=<id> publishes that one approved post now (ignores time).
"""
import glob, json, os
from datetime import datetime, timedelta, timezone
import meta

DRY = os.environ.get('DRY_RUN') == '1'
ONLY = os.environ.get('ONLY_ID', '').strip()
CATCHUP = timedelta(hours=float(os.environ.get('CATCHUP_HOURS', '3')))
DONE = 'queue/published.json'


def main():
    items = []
    for f in sorted(glob.glob('queue/*.json')):
        if f != DONE:
            items += json.load(open(f))
    now = datetime.now(timezone.utc)
    due = [it for it in items if it.get('approved') is True and (
        it['id'] == ONLY if ONLY else now - CATCHUP <= datetime.fromisoformat(it['at']) <= now)]
    if not due:
        print('nothing due')
        return
    done = json.load(open(DONE)) if os.path.exists(DONE) else {}
    ps = meta.pages()
    for it in due:
        page = ps.get(it['brand'])
        for net in it.get('networks', ['facebook', 'instagram']):
            key = f"{it['id']}:{net}"
            if key in done:
                continue
            print(('DRY ' if DRY else '') + 'publish', key, it['kind'], it['media'])
            if DRY:
                continue
            if not page:
                print('  failed: page not found for brand', it['brand'])
                continue
            try:
                if net == 'facebook':
                    pid = meta.fb_publish(page, it['kind'], it['media'], it.get('fb_caption', it.get('caption', '')))
                else:
                    pid = meta.ig_publish(page, it['kind'], it['media'], it.get('caption', ''), it.get('ig_user_tags'))
                done[key] = {'id': pid,
                             'at': datetime.now(timezone.utc).isoformat(timespec='seconds')}
                print('  ok', done[key]['id'])
            except Exception as e:
                print('  failed:', e)
            json.dump(done, open(DONE, 'w'), indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()
