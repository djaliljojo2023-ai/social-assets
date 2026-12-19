# Usage (from repo root): python3 tools/design/w2/build.py [ids...]  -> posts/2026-12-w3m/
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__)); from spec import ITEMS
OUT = os.environ.get('OUT', 'posts/2026-12-w4m'); os.makedirs(OUT, exist_ok=True)
B = os.environ.get('BROWSER', '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell')
def rx(args):
    r = subprocess.run(['npx', 'remotion', *args, f'--browser-executable={B}', '--log=error'], cwd='studio', capture_output=True, text=True)
    if r.returncode: print(r.stdout[-800:], r.stderr[-800:]); raise SystemExit(1)
def still(comp, scene, dst):
    tmp = f'out/{os.path.basename(dst)}.png'
    rx(['still', 'remotion/index.ts', comp, tmp, '--frame=95', '--props=' + json.dumps({'scenes': [dict(scene, dur=4.0)]}, ensure_ascii=False)])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'studio/' + tmp, '-q:v', '2', dst], check=True)
for id_, it in ITEMS.items():
    if len(sys.argv) > 1 and id_ not in sys.argv[1:]: continue
    print('build', id_, flush=True)
    if it['kind'] == 'still': still(it['comp'], it['scene'], f'{OUT}/{id_}.jpg')
    elif it['kind'] == 'carousel':
        for i, s in enumerate(it['scenes']): still('MFeed', s, f'{OUT}/{id_}-{i}.jpg')
    else:
        props = {'scenes': it['scenes'], 'progress': True}
        secs = sum(s.get('dur', 3.2) for s in it['scenes'])
        style, seed = it['music']
        subprocess.run(['python3', 'tools/design/music.py', style, str(int(secs) + 1), f'studio/public/{id_}.m4a', str(seed)], check=True, capture_output=True)
        props['music'] = f'{id_}.m4a'
        rx(['render', 'remotion/index.ts', 'MStory', f'out/{id_}.mp4', '--codec=h264', '--crf=20', '--props=' + json.dumps(props, ensure_ascii=False)])
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'studio/out/{id_}.mp4', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', f'{OUT}/{id_}.mp4'], check=True)
print('done')
