import { page } from './base.mjs';
import { A } from './base.mjs';
export const B = { navy: '#0f1b3d', green: '#f08a2c', mint: '#e6f2fc', yellow: '#f08a2c', blue: '#3d9be0', bg: '#f7fafd', ink: '#13203f', muted: '#5d6b7a' };
const LOGO = A('logo-bs.png'), ICON = A('logo-bs-icon.png');
const brand = (dark = false) => `<div style="display:flex;align-items:center;gap:18px">
<div style="width:96px;height:96px;border-radius:26px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(15,27,61,.18)"><img src="${ICON}" style="width:78px"></div>
<div style="line-height:1.2"><div class="ltr" style="font:700 32px Readex;color:${dark ? '#fff' : B.navy};text-align:right">Brother's School</div><div style="font:400 23px Readex;color:${dark ? 'rgba(255,255,255,.75)' : B.muted}">مدرسة الإخوة · أم البواقي</div></div></div>`;
const blobs = (H) => `<div style="position:absolute;width:620px;height:620px;border-radius:50%;background:${B.mint};top:-220px;left:-200px"></div>
<div style="position:absolute;width:380px;height:380px;border-radius:50%;background:#fde9d6;bottom:${H > 1400 ? 120 : -120}px;right:-140px"></div>
<svg style="position:absolute;top:120px;left:90px;opacity:.5" width="180" height="120"><g fill="${B.blue}">${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i % 6) * 30 + 10}" cy="${Math.floor(i / 6) * 30 + 10}" r="4"/>`).join('')}</g></svg>`;
const foot = (H) => `<div style="position:absolute;bottom:${H > 1400 ? 250 : 56}px;left:72px;right:72px;display:flex;justify-content:space-between;align-items:center;font:500 27px Readex;color:${B.navy}">
<span style="background:${B.navy};color:#fff;padding:16px 34px;border-radius:100px">📞 <bdi>0657190203</bdi></span><span class="ltr" style="color:${B.blue}">brothersschool.com</span></div>`;
const css = `body{background:${B.bg};color:${B.ink}}
.tag{display:inline-block;background:${B.yellow};color:#fff;font:600 26px Readex;padding:10px 26px;border-radius:100px}
.h{font:800 80px Kufi;line-height:1.3;color:${B.navy}}
.h em{font-style:normal;color:${B.green}}
.sub{font:300 32px Readex;color:${B.muted};line-height:1.6}`;

// Service / feature card with icon list
export function feature({ tag, title, sub, items, story = false }) {
  const W = 1080, H = story ? 1920 : 1350, t = story ? 300 : 120;
  return { w: W, h: H, html: page(W, H, css + `
.list{display:flex;flex-direction:column;gap:20px}
.it{display:flex;align-items:center;gap:26px;background:#fff;border-radius:26px;padding:24px 30px;box-shadow:0 10px 30px rgba(14,42,71,.08)}
.ic{flex:none;width:76px;height:76px;border-radius:22px;background:${B.mint};display:flex;align-items:center;justify-content:center;font-size:40px}
.it b{display:block;font:600 33px Readex;color:${B.navy}}
.it span{font:300 25px Readex;color:${B.muted}}
${story ? '.h{font-size:96px}.sub{font-size:38px}.it{padding:26px 34px}.it b{font-size:42px}.it span{font-size:30px}.ic{width:96px;height:96px;font-size:52px}.list{gap:28px}' : ''}`, `${blobs(H)}
<div style="position:absolute;top:${t - 60}px;right:72px">${brand()}</div>
<div style="position:absolute;top:${story ? 400 : t + 80}px;right:72px;left:72px"><span class="tag">${tag}</span>
<div class="h" style="margin-top:24px">${title}</div><div class="sub" style="margin-top:12px">${sub}</div>
<div class="list" style="margin-top:44px">${items.map(([ic, b, s]) => `<div class="it"><div class="ic">${ic}</div><div><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div></div>`).join('')}</div></div>
${foot(H)}`) };
}

// Big statement card (navy)
export function statement({ tag, title, sub, emoji, story = false }) {
  const W = 1080, H = story ? 1920 : 1350;
  return { w: W, h: H, html: page(W, H, css + `body{background:${B.navy}}`, `
<div style="position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(61,155,224,.55),transparent 65%);top:-250px;left:-300px"></div>
<div style="position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(240,138,44,.3),transparent 65%);bottom:-150px;right:-150px"></div>
<div style="position:absolute;top:${story ? 220 : 70}px;right:72px">${brand(true)}</div>
<div style="position:absolute;top:50%;transform:translateY(-55%);right:80px;left:80px">
<div data-emoji style="font-size:${story ? 170 : 120}px;margin-bottom:20px;display:inline-block">${emoji}</div>
<span class="tag">${tag}</span>
<div class="h" style="color:#fff;margin-top:26px;font-size:${story ? 104 : 84}px">${title}</div>
<div class="sub" style="color:rgba(255,255,255,.8);margin-top:20px;font-size:${story ? 40 : 32}px">${sub}</div></div>
<div style="position:absolute;bottom:${story ? 260 : 64}px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;font:500 28px Readex;color:#fff">
<span style="background:${B.yellow};color:#fff;padding:16px 36px;border-radius:100px;font-weight:600">سجّلوا الآن · <bdi>0657190203</bdi></span><span class="ltr" style="opacity:.85">brothersschool.com</span></div>`) };
}

// Carousel: cover / tip / end
export function tipCover({ tag, title, sub, emoji, n }) {
  const W = 1080, H = 1350;
  return { w: W, h: H, html: page(W, H, css, `${blobs(H)}
<div style="position:absolute;top:60px;right:72px">${brand()}</div>
<div style="position:absolute;top:300px;right:80px;left:80px"><div style="font-size:130px">${emoji}</div><span class="tag" style="margin-top:20px">${tag}</span>
<div class="h" style="margin-top:26px;font-size:92px">${title}</div><div class="sub" style="margin-top:16px">${sub}</div></div>
<div style="position:absolute;bottom:70px;left:80px;font:600 28px Readex;color:${B.green}">${n} نصائح · اسحب ←</div>`) };
}
export function tip({ i, n, emoji, title, body }) {
  const W = 1080, H = 1350;
  return { w: W, h: H, html: page(W, H, css, `
<div style="position:absolute;top:0;right:0;width:100%;height:14px;background:linear-gradient(90deg,${B.blue},${B.green})"></div>
<div style="position:absolute;top:80px;right:80px;font:800 220px Kufi;color:#dcebf8;line-height:1">${i}</div>
<div style="position:absolute;top:110px;left:80px;font-size:120px">${emoji}</div>
<div style="position:absolute;top:56%;transform:translateY(-50%);right:80px;left:80px"><div class="h" style="font-size:80px">${title}</div>
<div style="margin-top:40px;background:#fff;border-radius:28px;padding:36px 40px;box-shadow:0 12px 34px rgba(14,42,71,.08);border-right:10px solid ${B.green}"><div class="sub" style="font-size:38px;color:${B.ink};line-height:1.75">${body}</div></div></div>
<div style="position:absolute;bottom:-60px;left:-40px;font-size:340px;opacity:.07;transform:rotate(-12deg)">${emoji}</div>
<div style="position:absolute;bottom:60px;left:80px;right:80px;display:flex;justify-content:space-between;font:500 24px Readex;color:${B.muted}"><span>${i} / ${n}</span><span class="ltr">brothersschool.com</span></div>`) };
}
