// Week 25-31 Dec 2026 kit: every post is its own idea taken from the book's content (owner 2026-12-23: no repeats).
import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process';
import pwm from '/opt/node-tools/node_modules/playwright/index.js';
import { FONTS, A } from '../base.mjs';
export { A };
const FD = 'file://' + path.resolve('node_modules/@fontsource');
const x = (fam, dir, ws, subs) => ws.flatMap(w => subs.map(s => `@font-face{font-family:'${fam}';font-weight:${w};src:url('${FD}/${dir}/files/${dir}-${s}-${w}-normal.woff2') format('woff2');${s === 'latin' ? 'unicode-range:U+0000-00FF,U+2000-206F,U+2212;' : ''}}`)).join('\n');
const X = [x('Lalezar', 'lalezar', [400], ['arabic', 'latin']),
  x('Marhey', 'marhey', [400, 700], ['arabic', 'latin']), x('VT', 'vt323', [400], ['latin']), x('Elite', 'special-elite', [400], ['latin']), x('Playfair', 'playfair-display', [400, 700], ['latin'])].join('\n');
const CSS = `
@keyframes up{from{opacity:0;transform:translateY(56px)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}} @keyframes out{from{opacity:1}to{opacity:0}}
@keyframes pop{0%{opacity:0;transform:scale(.5)}65%{opacity:1;transform:scale(1.07)}100%{opacity:1;transform:none}}
@keyframes drop{0%{opacity:0;transform:translateY(-140px)}60%{opacity:1;transform:translateY(8px)}100%{opacity:1;transform:none}}
@keyframes zoom{from{transform:scale(1)}to{transform:scale(1.12)}}
@keyframes growx{from{transform:scaleX(0)}to{transform:scaleX(1)}} @keyframes growy{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes wipe{from{clip-path:inset(-20% 0 -20% 100%)}to{clip-path:inset(-20% -5% -20% -5%)}}
@keyframes wipel{from{clip-path:inset(-20% 100% -20% 0)}to{clip-path:inset(-20% -5% -20% -5%)}}
@keyframes ring{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.1);opacity:0}}
@keyframes shake{0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
`;
export const LOGO = A('../../studio/public/logo-m.png');
export const doc = (w, h, bg, body, css = '') => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${FONTS}\n${X}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:Readex,'Noto Color Emoji',sans-serif;text-rendering:geometricPrecision;-webkit-font-smoothing:antialiased;background:${bg}}
bdi,.ltr{unicode-bidi:isolate;direction:ltr}.abs{position:absolute}.c{left:0;right:0;text-align:center}
${CSS}${css}</style></head><body><div style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div></body></html>`;
// inline animation: name, delay, duration
export const an = (n, d, t = .8, e = 'cubic-bezier(.2,.8,.2,1)') => `animation:${n} ${t}s ${e} ${d}s both;`;
// a scene layer visible from t0 to t1
export const S = (t0, t1, html, bg = 'transparent') => `<div class="abs" style="inset:0;background:${bg};${t1 ? `animation:fade .4s linear ${t0}s both,out .35s linear ${t1 - .35}s forwards` : `animation:fade .4s linear ${t0}s both`}">${html}</div>`;
// Marouchka signature: small, changes ink with the background
export const sig = (ink, y = 56, s = 1) => `<div class="abs" style="top:${y}px;right:60px;left:60px;display:flex;justify-content:space-between;align-items:center;color:${ink}">
<div style="display:flex;align-items:center;gap:${16 * s}px"><img src="${LOGO}" style="width:${70 * s}px;background:#fff;border-radius:${14 * s}px;padding:${9 * s}px"><span style="font:700 ${30 * s}px Messiri">دار ماروشكا</span></div><span class="ltr" style="font:500 ${24 * s}px Readex;opacity:.8">editionsmarouchka.com</span></div>`;
// Approved mockup book standing on the floor. The base of the mockup is not horizontal: it runs from the page block's back
// corner (0,.913) to the near corner (.105,.996) and up to the right corner (1,.936). The shadow must follow those edges,
// otherwise the right side of the book looks like it floats (owner 2026-12-27). Light comes from the upper left.
const ratio = c => { const b = fs.readFileSync(`w5/mock/${c}.png`); return b.readUInt32BE(20) / b.readUInt32BE(16); };
export const book = (c, w, css = '', dark = .45) => { const h = ratio(c) * 100, P = a => a.map(([x, y]) => `${x},${(y * h).toFixed(2)}`).join(' '), k = w / 100, id = 'sh' + c + w;
  const g = (n, b) => `<filter id="${id}${n}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${b}"/></filter>`;
  return `<div style="position:relative;width:${w}px;${css}"><svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h * k}" viewBox="0 0 100 ${h}"><defs>${g('a', 3.2)}${g('b', 1.3)}${g('c', .45)}</defs>
<polygon points="${P([[4, .93], [11, 1.004], [103, .955], [122, .9], [92, .85]])}" fill="#000" opacity="${dark}" filter="url(#${id}a)"/><polygon points="${P([[-1, .905], [10.3, 1.007], [101.5, .95], [103, .925], [90, .9]])}" fill="#000" opacity="${Math.min(.9, dark + .15)}" filter="url(#${id}b)"/><polygon points="${P([[0, .905], [10.4, 1.0015], [100.2, .941], [90, .9]])}" fill="#000" opacity=".85" filter="url(#${id}c)"/></svg><img src="${A(`w5/mock/${c}.png`)}" style="position:relative;width:100%;display:block"></div>`; };
// ground plane for a book to stand on: from y to the bottom of the page
export const floor = (y, c1, c2) => `<div class="abs" style="left:0;right:0;top:${y}px;bottom:0;background:linear-gradient(180deg,${c1},${c2})"></div>`;
export const front = (c, w, css = '') => `<img src="${A(`../../studio/public/covers/${c}.jpg`)}" style="width:${w}px;display:block;border-radius:2px 5px 5px 2px;box-shadow:0 2px 4px rgba(0,0,0,.6),4px 10px 16px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.2);${css}">`;
// paper / grain textures
export const noise = (o = .12, f = .8, blend = 'multiply') => `<div class="abs" style="inset:0;opacity:${o};mix-blend-mode:${blend};pointer-events:none;background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='3'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 0'/></filter><rect width='400' height='400' filter='url(%23n)'/></svg>&quot;)"></div>`;
let bp, br; const open = async () => br = await (bp ||= pwm.chromium.launch());
let n = 0;
export async function still(it) {
  await open(); const ctx = await br.newContext({ viewport: { width: 1080, height: it.h } }); const p = await ctx.newPage();
  const f = path.resolve(`out/_w5s${process.pid}_${n++}.html`); fs.writeFileSync(f, it.html); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(120);
  await p.evaluate(() => document.getAnimations().forEach(a => a.finish()));
  await p.screenshot({ path: it.out, type: 'jpeg', quality: 93 }); await ctx.close(); fs.unlinkSync(f);
}
export async function film(it, out, times) {
  await open(); const ctx = await br.newContext({ viewport: { width: 1080, height: 1920 } }); const p = await ctx.newPage(); const fps = 30;
  const f = path.resolve(`out/_w5r${process.pid}_${n++}.html`); fs.writeFileSync(f, it.html); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { window.AN = document.getAnimations(); AN.forEach(a => a.pause()); });
  const at = t => p.evaluate(t => { AN.forEach(a => { a.currentTime = t * 1000; }); if (window.tick) window.tick(t); }, t);
  if (times) { for (const t of times) { await at(t); await p.screenshot({ path: `${out}_${String(t).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 80 }); } }
  else {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', out]);
    for (let i = 0; i < Math.round(it.dur * fps); i++) { await at(i / fps); const b = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise((r, j) => ff.on('close', c => c ? j(new Error('ffmpeg')) : r()));
  }
  await ctx.close(); fs.unlinkSync(f);
}
export const end = async () => { if (br) await br.close(); };
