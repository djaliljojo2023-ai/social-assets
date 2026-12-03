# Design engine (Marouchka + Brothers School)

Run in a scratch dir: copy these files, `npm i` (installs @fontsource Arabic fonts), symlink
`covers` -> ../../shop/covers-flat, then `node week1.mjs` (renders images to w1/ + posts.json/reels.json)
and `python3 reel.py out.mp4 <sec-per-scene> scene1.jpg scene2.jpg ...` for reels (ffmpeg).
base.mjs: Playwright renderer (import path of playwright may need adjusting).
mk.mjs: Marouchka templates (book, carousel, quote, authors, reel scenes). bs.mjs: Brothers School templates.
