import { render, close, page, A } from '../base.mjs';
const C = { navy: '#0e1a3a', orange: '#f08a2c', sky: '#3d9be0', cream: '#fbf6ee', ink: '#111a33' };
const WM = (dark) => `<div style="display:inline-flex;align-items:center;gap:0;border-radius:100px;overflow:hidden;font:700 30px Readex;box-shadow:0 8px 22px rgba(0,0,0,.18)" class="ltr"><span style="background:${dark ? '#fff' : C.navy};color:${dark ? C.navy : '#fff'};padding:12px 22px 12px 26px">Brother's</span><span style="background:${C.orange};color:#fff;padding:12px 26px 12px 20px">School</span></div>`;
const out = [];
const D = 'out/bs2/';
// A: real photo story
out.push({ w: 1080, h: 1350, out: D + 'A-photo.jpg', html: page(1080, 1350, `body{background:${C.cream}}`, `
<div style="position:absolute;inset:0 0 470px 0;background:url('${A('../../posts/2026-12-trip/all-wm/t38.jpg')}') 55% 0%/auto 118%"></div>
<div style="position:absolute;left:0;right:0;top:700px;height:180px;background:linear-gradient(transparent,rgba(14,26,58,.0))"></div>
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:812px;right:64px;background:${C.orange};color:#fff;font:600 28px Readex;padding:10px 26px;border-radius:12px;transform:rotate(-2deg)">رحلة 11 ديسمبر 🌲</div>
<div style="position:absolute;top:900px;right:64px;left:64px">
<div style="font:900 86px/1.25 Kufi;color:${C.navy}">نتعلّم معاً…<br><span style="color:${C.orange}">ونكبر معاً</span></div>
<div style="font:400 33px/1.6 Readex;color:#4a5570;margin-top:18px">في مدرسة الإخوة، التلميذ ليس رقماً في قسم؛ هو فرد من عائلة.</div></div>
<div style="position:absolute;bottom:0;left:0;right:0;height:14px;background:linear-gradient(90deg,${C.orange} 50%,${C.sky} 50%)"></div>`) });
// B: weekly challenge
const grid = `background-color:#fff;background-image:linear-gradient(#e3ecf7 2px,transparent 2px),linear-gradient(90deg,#e3ecf7 2px,transparent 2px);background-size:54px 54px`;
out.push({ w: 1080, h: 1350, out: D + 'B-challenge.jpg', html: page(1080, 1350, `body{background:${C.navy}}`, `
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:60px;left:60px;font:700 30px Readex;color:${C.orange}">رابعة متوسط · BEM</div>
<div style="position:absolute;top:170px;right:64px;left:64px;font:900 104px/1.15 Kufi;color:#fff">تحدّي<br><span style="color:${C.orange}">الأسبوع</span> ⚡</div>
<div style="position:absolute;top:480px;left:56px;right:56px;height:560px;border-radius:34px;${grid};box-shadow:0 30px 60px rgba(0,0,0,.35);transform:rotate(-1.2deg)">
<div style="position:absolute;top:44px;right:48px;font:500 34px Readex;color:#4a5570">حُلّ المعادلة:</div>
<div class="ltr" style="position:absolute;top:150px;left:0;right:0;text-align:center;font:700 120px Readex;color:${C.navy}">3x − 7 = x + 5</div>
<div style="position:absolute;bottom:50px;left:0;right:0;display:flex;justify-content:center;gap:34px">
${[['أ', '4'], ['ب', '6'], ['ج', '12']].map(([l, v]) => `<div style="display:flex;align-items:center;gap:14px;border:4px solid ${C.navy};border-radius:22px;padding:12px 34px;font:700 52px Readex;color:${C.navy}"><span style="color:${C.orange}">${l}</span><bdi>x = ${v}</bdi></div>`).join('')}</div></div>
<div style="position:absolute;bottom:200px;right:64px;left:64px;font:600 44px/1.5 Readex;color:#fff">اكتب جوابك في التعليقات 👇</div>
<div style="position:absolute;bottom:140px;right:64px;font:300 32px Readex;color:rgba(255,255,255,.7)">الحلّ خطوة بخطوة في الستوري غداً</div>`) });
// C: holiday revision plan (saveable)
const days = [['أسبوع 1', [['الأحد', 'رياضيات'], ['الإثنين', 'عربية'], ['الثلاثاء', 'فيزياء'], ['الأربعاء', 'فرنسية'], ['الخميس', 'إنجليزية'], ['الجمعة', 'راحة 🌿'], ['السبت', 'علوم']]], ['أسبوع 2', [['الأحد', 'نقاط الضعف'], ['الإثنين', 'تمارين مختلطة'], ['الثلاثاء', 'امتحان تجريبي'], ['الأربعاء', 'تصحيح'], ['الخميس', 'حفظ وتلخيص'], ['الجمعة', 'راحة 🌿'], ['السبت', 'استعداد 🎒']]]];
out.push({ w: 1080, h: 1350, out: D + 'C-plan.jpg', html: page(1080, 1350, `body{background:${C.cream}}`, `
<div style="position:absolute;top:56px;right:56px">${WM(false)}</div>
<div style="position:absolute;top:60px;left:60px;background:${C.sky};color:#fff;font:600 26px Readex;padding:10px 24px;border-radius:100px">احفظ المنشور 📌</div>
<div style="position:absolute;top:170px;right:64px;left:64px;font:900 78px/1.25 Kufi;color:${C.navy}">العطلة الشتوية<br><span style="color:${C.orange}">بلا ضياع وقت</span></div>
<div style="position:absolute;top:385px;right:64px;font:400 31px Readex;color:#4a5570">ساعة إلى ساعتين يومياً تكفي. هذه خطة جاهزة:</div>
<div style="position:absolute;top:470px;right:56px;left:56px;display:flex;gap:26px">
${days.map(([w, ds], k) => `<div style="flex:1;background:#fff;border-radius:28px;padding:26px 26px 18px;box-shadow:0 16px 40px rgba(14,26,58,.1)">
<div style="font:800 34px Kufi;color:${k ? C.orange : C.sky};margin-bottom:12px">${w}</div>
${ds.map(([d, s], i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:24px 0;border-top:${i ? '2px dashed #e7e2d8' : 'none'}"><span style="font:600 29px Readex;color:${C.navy}">${s}</span><span style="font:400 24px Readex;color:#8a8f9c">${d}</span></div>`).join('')}</div>`).join('')}</div>
<div style="position:absolute;bottom:58px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center"><span style="font:500 28px Readex;color:${C.navy}">شارِكها مع وليّ أمر يحتاجها 💙</span><span class="ltr" style="font:600 28px Readex;color:${C.sky}">brothersschool.com</span></div>`) });
// (A-C rendered above)
// D: real new groups (from school DB, Dec 2026)
const G = [['ثالثة ثانوي', 'الإنجليزية · الشعب الأدبية', 'الأستاذة يوسفي'], ['ثالثة ثانوي', 'الفرنسية · الشعب العلمية', 'الأستاذة زغدار'], ['أولى ثانوي', 'الإنجليزية · الشعب العلمية', 'الأستاذة شيباني'], ['ثانية وثالثة ثانوي', 'اللغة العربية', 'الأستاذة بركاني'], ['لغات · كبار', 'الفرنسية العامة', 'الأستاذة حمايزية'], ['لغات', 'الألمانية', 'الأستاذة هاجر']];
out.length = 0;
out.push({ w: 1080, h: 1350, out: D + 'D-groups.jpg', html: page(1080, 1350, `body{background:${C.cream}}`, `
<div style="position:absolute;top:0;left:0;right:0;height:420px;background:${C.navy}"></div>
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:62px;left:60px;background:${C.orange};color:#fff;font:600 26px Readex;padding:10px 24px;border-radius:100px">التسجيل مفتوح</div>
<div style="position:absolute;top:170px;right:64px;left:64px;font:900 88px/1.2 Kufi;color:#fff">أفواج <span style="color:${C.orange}">جديدة</span><br><span style="font-size:52px;font-weight:700;color:rgba(255,255,255,.85)">انطلقت مؤخراً</span></div>
<div style="position:absolute;top:460px;right:56px;left:56px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
${G.map(([l, s, t], i) => `<div style="background:#fff;border-radius:26px;padding:28px 30px;box-shadow:0 14px 34px rgba(14,26,58,.09);border-top:8px solid ${i % 2 ? C.sky : C.orange}">
<div style="font:500 24px Readex;color:#8a8f9c">${l}</div><div style="font:800 36px/1.35 Kufi;color:${C.navy};margin:6px 0 10px">${s}</div><div style="font:500 27px Readex;color:${i % 2 ? C.sky : C.orange}">${t}</div></div>`).join('')}</div>
<div style="position:absolute;bottom:56px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center"><span style="background:${C.navy};color:#fff;font:600 30px Readex;padding:16px 34px;border-radius:100px">احجز مكانك · <bdi>0657190203</bdi></span><span class="ltr" style="font:600 28px Readex;color:${C.sky}">brothersschool.com</span></div>`) });
await render(out); await close();
