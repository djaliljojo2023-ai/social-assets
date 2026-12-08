import { page, A } from './base.mjs';
export const C = { ink: '#14161f', cream: '#f5efe6', paper: '#fbf7f1', gold: '#c9a25b', wine: '#7a1328', wine2: '#4a0b18', muted: '#8a8073' };
const LOGO = A('logo-m.png');
const cov = s => A(`covers/${s}.png`);
const grain = `<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.08;mix-blend-mode:overlay;pointer-events:none" xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
const logoW = (w, extra = '') => `<img src="${LOGO}" style="width:${w}px;filter:invert(1);${extra}">`;
const logoD = (w, extra = '') => `<img src="${LOGO}" style="width:${w}px;${extra}">`;

const darkCss = (W, H) => `
.bg{position:absolute;inset:-80px;background-size:cover;background-position:center;filter:blur(70px) saturate(1.25) brightness(.55);transform:scale(1.15)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,16,.35) 0%,rgba(10,10,16,.15) 35%,rgba(10,10,16,.85) 72%,rgba(10,10,16,.96) 100%)}
.top{position:absolute;top:56px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center;color:#fff}
.pill{font:500 26px Readex;padding:10px 24px;border:1.5px solid rgba(255,255,255,.55);border-radius:100px;letter-spacing:.5px;backdrop-filter:blur(8px);background:rgba(255,255,255,.08)}
.cover{position:absolute;left:50%;transform:translateX(-50%) perspective(1600px) rotateY(8deg);border-radius:14px 6px 6px 14px;box-shadow:0 50px 90px rgba(0,0,0,.65),0 12px 24px rgba(0,0,0,.45),inset -4px 0 6px rgba(255,255,255,.25)}
.spine{position:absolute;inset:0;border-radius:14px 6px 6px 14px;background:linear-gradient(270deg,rgba(255,255,255,.0) 0%,rgba(255,255,255,0) 92%,rgba(0,0,0,.25) 96%,rgba(255,255,255,.18) 98%,rgba(0,0,0,.2) 100%)}
.info{position:absolute;left:72px;right:72px;color:#fff;text-align:center}
.kick{font:500 26px Readex;color:${C.gold};letter-spacing:2px;margin-bottom:10px}
.title{font:700 84px Messiri;line-height:1.15;text-shadow:0 4px 30px rgba(0,0,0,.5)}
.hook{font:300 32px Readex;line-height:1.6;opacity:.92;margin:18px auto 0;max-width:860px}
.cta{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:34px;font:500 27px Readex}
.btn{background:${C.gold};color:${C.ink};padding:16px 38px;border-radius:100px;font:600 29px Readex}
.site{opacity:.85}
`;

// Feed (1080x1350) or story (1080x1920) book spotlight
export function book({ slug, title, kicker, hook, badge = 'جديد', story = false }) {
  const W = 1080, H = story ? 1920 : 1350;
  const cw = story ? 580 : 430, ctop = story ? 300 : 140;
  const itop = story ? 1260 : 880;
  return { w: W, h: H, html: page(W, H, darkCss(W, H), `
<div class="bg" style="background-image:url('${cov(slug)}')"></div><div class="shade"></div>${grain}
<div class="top" style="${story ? 'top:150px' : ''}">${logoW(story ? 190 : 170)}<span class="pill">${badge}</span></div>
<div class="cover" style="top:${ctop}px;width:${cw}px"><img src="${cov(slug)}" style="width:100%;display:block;border-radius:14px 6px 6px 14px"><div class="spine"></div></div>
<div class="info" style="top:${itop}px">
  <div class="kick">${kicker}</div>
  <div class="title" style="${title.length > 14 ? 'font-size:68px' : ''}">${title}</div>
  <div class="hook">${hook}</div>
  <div class="cta"><span class="btn">اطلبه الآن</span><span class="site ltr">marouchkashop.com</span></div>
</div>`) };
}

// Carousel cover (cream editorial) with fanned covers
export function carCover({ kicker, title, sub, slugs }) {
  const W = 1080, H = 1350;
  const n = slugs.length, mid = (n - 1) / 2;
  const fan = slugs.map((s, i) => {
    const d = i - mid, rot = d * 7, x = d * 150, y = Math.abs(d) * 26;
    return `<img src="${cov(s)}" style="position:absolute;left:50%;top:${640 + y}px;width:300px;transform:translateX(-50%) translateX(${x}px) rotate(${rot}deg);border-radius:6px;box-shadow:0 30px 50px rgba(40,20,10,.35);z-index:${10 - Math.abs(Math.round(d))}">`;
  }).join('');
  return { w: W, h: H, html: page(W, H, `
body{background:${C.paper}}
.k{position:absolute;top:150px;width:100%;text-align:center;font:500 30px Readex;color:${C.wine};letter-spacing:3px}
.t{position:absolute;top:205px;left:80px;right:80px;text-align:center;font:700 92px Messiri;line-height:1.15;color:${C.ink}}
.s{position:absolute;top:470px;width:100%;text-align:center;font:300 32px Readex;color:${C.muted}}
.sw{position:absolute;bottom:60px;left:70px;font:500 26px Readex;color:${C.wine};display:flex;gap:12px;align-items:center}
.lg{position:absolute;top:56px;right:70px}
.ln{position:absolute;top:56px;left:70px;font:400 24px Readex;color:${C.muted}}
`, `${grain}<div class="lg">${logoD(150)}</div><div class="ln">${n} كتب</div>
<div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div>${fan}
<div class="sw">اسحب للتعرّف عليها <span style="font-size:34px">←</span></div>`) };
}

// Carousel item slide
export function carItem({ i, n, slug, title, genre, hook }) {
  const W = 1080, H = 1350;
  return { w: W, h: H, html: page(W, H, `
body{background:${C.paper}}
.num{position:absolute;top:70px;right:80px;font:700 150px Messiri;color:${C.gold};opacity:.35;line-height:1}
.cv{position:absolute;top:150px;left:50%;transform:translateX(-50%);width:440px;border-radius:6px 12px 12px 6px;box-shadow:0 40px 70px rgba(40,20,10,.35)}
.g{position:absolute;top:880px;width:100%;text-align:center;font:500 26px Readex;color:${C.wine};letter-spacing:2px}
.t{position:absolute;top:925px;left:80px;right:80px;text-align:center;font:700 66px Messiri;color:${C.ink};line-height:1.2}
.h{position:absolute;top:1030px;left:110px;right:110px;text-align:center;font:300 29px Readex;line-height:1.65;color:#4b453d}
.ft{position:absolute;bottom:52px;left:80px;right:80px;display:flex;justify-content:space-between;font:400 23px Readex;color:${C.muted}}
`, `${grain}<div class="num">${String(i).padStart(2, '0')}</div><img class="cv" src="${cov(slug)}">
<div class="g">${genre}</div><div class="t">${title}</div><div class="h">${hook}</div>
<div class="ft"><span>${i} / ${n}</span><span class="ltr">marouchkashop.com</span></div>`) };
}

// Carousel last slide / CTA
export function carEnd({ line1, line2 }) {
  const W = 1080, H = 1350;
  return { w: W, h: H, html: page(W, H, `
body{background:radial-gradient(circle at 50% 30%,${C.wine} 0%,${C.wine2} 70%)}
.c{position:absolute;top:50%;left:80px;right:80px;transform:translateY(-50%);text-align:center;color:#fff}
.l1{font:700 78px Messiri;line-height:1.2}
.l2{font:300 32px Readex;opacity:.9;margin-top:26px;line-height:1.6}
.row{margin-top:60px;display:flex;flex-direction:column;gap:20px;align-items:center;font:500 32px Readex}
.b{background:${C.gold};color:${C.ink};padding:18px 46px;border-radius:100px;font-weight:600}
`, `${grain}<div class="c">${logoW(260)}<div class="l1" style="margin-top:60px">${line1}</div><div class="l2">${line2}</div>
<div class="row"><span class="b">اطلب الآن · الدفع عند الاستلام</span><span class="ltr">marouchkashop.com</span><span>واتساب <bdi>0697717050</bdi></span></div></div>`) };
}

// Quote card
export function quote({ text, by, story = false }) {
  const W = 1080, H = story ? 1920 : 1350;
  return { w: W, h: H, html: page(W, H, `
body{background:${C.ink}}
.glow{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${C.wine} 0%,transparent 65%);top:${story ? 300 : 120}px;left:-260px;opacity:.75}
.glow2{position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,#2b3a67 0%,transparent 65%);bottom:-200px;right:-200px;opacity:.7}
.q{position:absolute;top:${story ? 520 : 300}px;right:100px;font:700 260px Amiri;color:${C.gold};line-height:.6;opacity:.9}
.t{position:absolute;top:${story ? 700 : 430}px;left:100px;right:100px;font:700 70px Amiri;line-height:1.55;color:#f8f1e7}
.by{position:absolute;top:auto;bottom:${story ? 520 : 230}px;right:100px;font:400 32px Readex;color:${C.gold};display:flex;align-items:center;gap:18px}
.by:before{content:'';width:60px;height:2px;background:${C.gold}}
.lg{position:absolute;bottom:${story ? 260 : 70}px;left:50%;transform:translateX(-50%)}
`, `<div class="glow"></div><div class="glow2"></div>${grain}<div class="q">“</div><div class="t">${text}</div><div class="by">${by}</div><div class="lg">${logoW(170, 'opacity:.9')}</div>`) };
}

// Authors / services card
export function authors({ kicker, title, steps, story = false }) {
  const W = 1080, H = story ? 1920 : 1350;
  const top = story ? 330 : 140;
  return { w: W, h: H, html: page(W, H, `
body{background:linear-gradient(160deg,#1b1f2e 0%,${C.ink} 55%,#2a0d16 100%)}
.ring{position:absolute;width:760px;height:760px;border:2px solid rgba(201,162,91,.25);border-radius:50%;top:-260px;left:-260px}
.ring2{position:absolute;width:520px;height:520px;border:2px solid rgba(201,162,91,.18);border-radius:50%;bottom:-180px;right:-160px}
.k{position:absolute;top:${top + 120}px;right:90px;font:500 28px Readex;color:${C.gold};letter-spacing:2px}
.t{position:absolute;top:${top + 170}px;right:90px;left:90px;font:700 82px Messiri;line-height:1.2;color:#fff}
.st{position:absolute;top:${top + 470}px;right:90px;left:90px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
.s{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:26px 28px;color:#fff;font:400 29px Readex;line-height:1.4;display:flex;gap:18px;align-items:center}
.s b{flex:none;width:52px;height:52px;border-radius:50%;background:${C.gold};color:${C.ink};font:700 26px Readex;display:flex;align-items:center;justify-content:center}
.ft{position:absolute;bottom:${story ? 300 : 70}px;left:90px;right:90px;display:flex;justify-content:space-between;align-items:center;color:#fff;font:500 28px Readex}
.b{background:${C.gold};color:${C.ink};padding:16px 36px;border-radius:100px;font-weight:600}
.lg{position:absolute;top:${top - 40}px;right:90px}
`, `<div class="ring"></div><div class="ring2"></div>${grain}<div class="lg">${logoW(170)}</div>
<div class="k">${kicker}</div><div class="t">${title}</div>
<div class="st">${steps.map((s, i) => `<div class="s"><b>${i + 1}</b><span>${s}</span></div>`).join('')}</div>
<div class="ft"><span class="b">راسلنا على واتساب <bdi>0697717050</bdi></span><span class="ltr" style="opacity:.8">editionsmarouchka.com</span></div>`) };
}

// Reel/story text scene over blurred cover
export function reelText({ slug, small, big, foot = '', size = 96 }) {
  const W = 1080, H = 1920;
  return { w: W, h: H, html: page(W, H, darkCss(W, H) + `
.shade2{position:absolute;inset:0;background:rgba(10,10,16,.55)}
.c{position:absolute;top:50%;left:90px;right:90px;transform:translateY(-50%);text-align:center;color:#fff}
.s{font:500 34px Readex;color:${C.gold};letter-spacing:2px;margin-bottom:30px}
.b{font:700 ${size}px Messiri;line-height:1.3;text-shadow:0 6px 40px rgba(0,0,0,.6)}
.f{font:300 34px Readex;opacity:.9;margin-top:34px;line-height:1.6}`, `
<div class="bg" style="background-image:url('${cov(slug)}')"></div><div class="shade2"></div>${grain}
<div style="position:absolute;top:150px;left:0;right:0;text-align:center">${logoW(180, 'opacity:.9')}</div>
<div class="c"><div class="s">${small}</div><div class="b">${big}</div>${foot ? `<div class="f">${foot}</div>` : ''}</div>`) };
}
export function reelEnd({ line1, line2 }) {
  const W = 1080, H = 1920;
  const e = carEnd({ line1, line2 });
  return { w: W, h: H, html: e.html.replaceAll('1350px', '1920px') };
}
