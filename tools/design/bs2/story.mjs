import { render, close, page } from '../base.mjs';
const C = { navy: '#0e1a3a', orange: '#f08a2c', sky: '#3d9be0' };
const WM = `<div style="display:inline-flex;border-radius:100px;overflow:hidden;font:700 34px Readex;box-shadow:0 8px 22px rgba(0,0,0,.18)" class="ltr"><span style="background:#fff;color:${C.navy};padding:14px 24px 14px 28px">Brother's</span><span style="background:${C.orange};color:#fff;padding:14px 28px 14px 22px">School</span></div>`;
const grid = `background-color:#fff;background-image:linear-gradient(#e3ecf7 2px,transparent 2px),linear-gradient(90deg,#e3ecf7 2px,transparent 2px);background-size:54px 54px`;
await render([{ w: 1080, h: 1920, out: 'out/bs2/B-challenge-story.jpg', html: page(1080, 1920, `body{background:${C.navy}}`, `
<div style="position:absolute;top:230px;right:64px">${WM}</div>
<div style="position:absolute;top:236px;left:64px;font:700 34px Readex;color:${C.orange}">رابعة متوسط · BEM</div>
<div style="position:absolute;top:380px;right:64px;left:64px;font:900 130px/1.15 Kufi;color:#fff">تحدّي<br><span style="color:${C.orange}">الأسبوع</span> ⚡</div>
<div style="position:absolute;top:780px;left:56px;right:56px;height:600px;border-radius:36px;${grid};box-shadow:0 30px 60px rgba(0,0,0,.35);transform:rotate(-1.2deg)">
<div style="position:absolute;top:48px;right:50px;font:500 38px Readex;color:#4a5570">حُلّ المعادلة:</div>
<div class="ltr" style="position:absolute;top:170px;left:0;right:0;text-align:center;font:700 124px Readex;color:${C.navy}">3x − 7 = x + 5</div>
<div style="position:absolute;bottom:56px;left:0;right:0;display:flex;justify-content:center;gap:30px">
${[['أ', '4'], ['ب', '6'], ['ج', '12']].map(([l, v]) => `<div style="display:flex;align-items:center;gap:14px;border:4px solid ${C.navy};border-radius:22px;padding:14px 32px;font:700 54px Readex;color:${C.navy}"><span style="color:${C.orange}">${l}</span><bdi>x = ${v}</bdi></div>`).join('')}</div></div>
<div style="position:absolute;top:1480px;right:64px;left:64px;font:600 50px/1.5 Readex;color:#fff">أرسل جوابك في رسالة 📩</div>
<div style="position:absolute;top:1580px;right:64px;font:300 36px Readex;color:rgba(255,255,255,.7)">الحلّ خطوة بخطوة غداً</div>`) }]);
await close();
