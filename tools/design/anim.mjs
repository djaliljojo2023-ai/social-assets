// Render an HTML scene into an animated MP4 clip (frame-accurate, CSS animations driven manually)
import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process';
import pwm from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pwm;
const ANIM_CSS = `
@keyframes rin{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes rfade{from{opacity:0}to{opacity:1}}
@keyframes rzoom{from{transform:scale(1.0)}to{transform:scale(1.12)}}
@keyframes rcover{from{opacity:0;transform:translateX(-50%) translateY(80px) scale(.9) perspective(1600px) rotateY(-25deg)}to{opacity:1;transform:translateX(-50%) perspective(1600px) rotateY(-8deg)}}
@keyframes rfloat{0%,100%{translate:0 0}50%{translate:0 -14px}}
@keyframes rpop{0%{opacity:0;transform:scale(.6)}70%{opacity:1;transform:scale(1.06)}100%{transform:scale(1)}}
`;
const STAGGER = `(() => {
  const sel = ['.top','.lg','.k','.kick','.pill','.title','.t','.h','.b','.s','.sub','.hook','.f','.l1','.l2','.row','.cta','.ft','.it','.st .s','.tag','.q','.by','.num','.g'];
  const seen = new Set(); let i = 0;
  const all = Array.from(document.querySelectorAll(sel.join(','))).filter(e => { for (const s of seen) if (s.contains(e)) return false; return true; });
  all.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  for (const e of all) { seen.add(e); e.style.animation = 'rin .9s cubic-bezier(.2,.8,.2,1) both'; e.style.animationDelay = (0.25 + i * 0.16) + 's'; i++; }
  document.querySelectorAll('.bg').forEach(e => { e.style.animation = 'rzoom var(--dur) linear both'; });
  document.querySelectorAll('.cover').forEach(e => { e.style.animation = 'rcover 1.2s cubic-bezier(.2,.8,.2,1) both, rfloat 4s ease-in-out 1.2s infinite'; });
  document.querySelectorAll('.cv,.car-cv').forEach(e => { e.style.animation = 'rpop 1s cubic-bezier(.2,.8,.2,1) both'; });
  document.querySelectorAll('[data-emoji]').forEach(e => { e.style.animation = 'rpop .9s cubic-bezier(.2,.8,.2,1) .15s both, rfloat 3s ease-in-out 1s infinite'; });
})()`;
let browser;
export async function clip(html, out, dur = 3.5, fps = 30) {
  browser = browser || await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const f = path.resolve(out + '.html');
  fs.writeFileSync(f, html.replace('</style>', ANIM_CSS + `:root{--dur:${dur}s}</style>`));
  await p.goto('file://' + f, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(STAGGER);
  await p.evaluate(() => document.getAnimations().forEach(a => a.pause()));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(fps), out]);
  const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) {
    const t = i * 1000 / fps;
    await p.evaluate(t => document.getAnimations().forEach(a => { a.currentTime = t; }), t);
    const buf = await p.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c ? rej(new Error('ffmpeg ' + c)) : res()));
  fs.unlinkSync(f);
  await ctx.close();
}
export async function done() { if (browser) await browser.close(); browser = null; }
