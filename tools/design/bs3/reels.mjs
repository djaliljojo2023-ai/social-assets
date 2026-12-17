import fs from 'fs'; import { execFileSync } from 'child_process';
import { clip, done } from '../anim.mjs';
import { render, close, page } from '../base.mjs';
import { C, WM } from './kit.mjs';
const OUT = '../../posts/2026-12-w4b/';
const reels = JSON.parse(fs.readFileSync('bs3/reels.json'));
const only = process.argv.slice(2);
const VID = '/mnt/project-files/social-media/private/bs-page-media/class-video-2026-11-23-21.mp4';
async function classClip(f, dur) {
  // real class footage (centre band only; the old burned-in captions are covered by our own bands)
  const ov = 'bs3/ov.png', ovj = 'bs3/ov.jpg';
  await render([{ w: 1080, h: 1920, out: ovj, html: page(1080, 1920, 'body{background:#ff00ff}', `
<div style="position:absolute;top:0;left:0;right:0;height:470px;background:${C.navy}"></div>
<div style="position:absolute;bottom:0;left:0;right:0;height:520px;background:${C.navy}"></div>
<div style="position:absolute;top:200px;right:60px">${WM(true, 38)}</div>
<div style="position:absolute;top:310px;right:64px;font:900 76px Kufi;color:#fff">من داخل <span style="color:${C.orange}">أقسامنا</span> 🎥</div>
<div style="position:absolute;bottom:330px;right:64px;left:64px;font:600 48px/1.5 Readex;color:#fff">حصص حقيقية… وأساتذة قريبون من تلاميذهم</div>`) }]); await close();
  execFileSync('python3', ['-c', `
from PIL import Image
im=Image.open('${ovj}').convert('RGBA'); px=im.load()
for y in range(im.height):
  for x in range(im.width):
    r,g,b,a=px[x,y]
    if r>200 and g<70 and b>200: px[x,y]=(0,0,0,0)
im.save('${ov}')`]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '3', '-t', String(dur), '-i', VID, '-i', ov, '-filter_complex',
    '[0:v]crop=540:390:0:330,scale=1080:780,pad=1080:1920:0:545:color=0x0e1a3a,fps=30,format=yuv420p[v];[v][1:v]overlay=0:0,format=yuv420p', '-an', '-c:v', 'libx264', '-crf', '18', f]);
}
for (const [k, r] of reels.entries()) {
  if (only.length && !only.includes(r.id)) continue;
  const dur = r.scenes.length > 4 ? 2.9 : 3.4;
  const files = [];
  for (const [i, h] of r.scenes.entries()) {
    const f = `bs3/${r.id}-c${i}.mp4`; await clip(h, f, dur); files.push(f);
    if (r.video && i === 0) { const v = `bs3/${r.id}-vid.mp4`; await classClip(v, dur + 2); files.push(v); }
  }
  const lens = files.map(f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
  const T = 0.5, n = files.length, total = lens.reduce((a, b) => a + b, 0) - T * (n - 1);
  execFileSync('python3', ['music.py', r.music, String(total + 0.2), `bs3/${r.id}-music.m4a`, String(k + 31)]);
  const inputs = files.flatMap(f => ['-i', f]);
  const fl = []; let prev = '0:v', off = 0;
  const tr = ['fade', 'smoothleft', 'fadeblack', 'smoothup', 'circleopen'];
  for (let i = 1; i < n; i++) { off += lens[i - 1] - T; fl.push(`[${prev}][${i}:v]xfade=transition=${tr[(i - 1) % tr.length]}:duration=${T}:offset=${off.toFixed(2)}[x${i}]`); prev = `x${i}`; }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-i', `bs3/${r.id}-music.m4a`, '-filter_complex', fl.join(';'), '-map', `[${prev}]`, '-map', `${n}:a`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', `${OUT}${r.id}.mp4`]);
  files.forEach(f => fs.unlinkSync(f));
  console.log('done', r.id, total.toFixed(1) + 's');
}
await done();
