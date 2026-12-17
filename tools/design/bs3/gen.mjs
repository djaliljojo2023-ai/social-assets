import fs from 'fs';
import { render, close } from '../base.mjs';
import { C, WM, GRID, P, footer, A, PHONE, SITE } from './kit.mjs';
const OUT = '../../posts/2026-12-w4b/'; fs.mkdirSync(OUT, { recursive: true });
const R = [];
const F = (id, o) => R.push({ ...o, out: OUT + id + '.jpg' });
const H = (t, c = C.navy, s = 86) => `<div class="h" style="font:900 ${s}px/1.22 Kufi;color:${c}">${t}</div>`;
const O = (t) => `<span style="color:${C.orange}">${t}</span>`;
const tag = (t, bg = C.orange) => `<span class="tag" style="display:inline-block;background:${bg};color:#fff;font:600 27px Readex;padding:10px 26px;border-radius:100px">${t}</span>`;

// ---------- challenge (feed + story) ----------
function challenge({ level, q, eq, opts, story }) {
  const W = 1080, Hh = story ? 1920 : 1350, top = story ? 230 : 56, k = story ? 1.1 : 1;
  return P(W, Hh, C.navy, `
<div style="position:absolute;top:${top}px;right:56px">${WM(true, story ? 34 : 30)}</div>
<div class="k" style="position:absolute;top:${top + 6}px;left:60px;font:700 ${32 * k}px Readex;color:${C.orange}">${level}</div>
<div style="position:absolute;top:${story ? 380 : 170}px;right:64px;left:64px">${H(`تحدّي<br>${O('الأسبوع')} ⚡`, '#fff', story ? 130 : 104)}</div>
<div class="it" style="position:absolute;top:${story ? 780 : 480}px;left:56px;right:56px;height:${story ? 600 : 560}px;border-radius:34px;${GRID};box-shadow:0 30px 60px rgba(0,0,0,.35);transform:rotate(-1.2deg)">
<div style="position:absolute;top:44px;right:48px;font:500 ${36 * k}px Readex;color:${C.mute}">${q}</div>
<div class="ltr" style="position:absolute;top:${story ? 170 : 150}px;left:0;right:0;text-align:center;font:700 ${eq.length > 16 ? 92 : 118}px Readex;color:${C.navy}">${eq}</div>
<div style="position:absolute;bottom:52px;left:0;right:0;display:flex;justify-content:center;gap:30px">
${opts.map(([l, v]) => `<div style="display:flex;align-items:center;gap:14px;border:4px solid ${C.navy};border-radius:22px;padding:12px 30px;font:700 52px Readex;color:${C.navy}"><span style="color:${C.orange}">${l}</span><bdi>${v}</bdi></div>`).join('')}</div></div>
<div class="sub" style="position:absolute;${story ? 'top:1480px' : 'bottom:200px'};right:64px;left:64px;font:600 ${story ? 50 : 44}px/1.5 Readex;color:#fff">${story ? 'أرسل جوابك في رسالة 📩' : 'اكتب جوابك في التعليقات 👇'}</div>
<div class="sub" style="position:absolute;${story ? 'top:1580px' : 'bottom:140px'};right:64px;font:300 ${story ? 36 : 32}px Readex;color:rgba(255,255,255,.7)">الحلّ خطوة بخطوة في الستوري غداً</div>`);
}
// ---------- solution story ----------
function solution({ level, eq, steps, ans }) {
  return P(1080, 1920, C.cream, `
<div style="position:absolute;top:230px;right:56px">${WM(false, 34)}</div>
<div class="k" style="position:absolute;top:236px;left:64px;font:700 34px Readex;color:${C.orange}">${level}</div>
<div style="position:absolute;top:380px;right:64px;left:64px">${H(`حلّ ${O('التحدّي')} ✅`, C.navy, 112)}</div>
<div class="ltr sub" style="position:absolute;top:620px;left:0;right:0;text-align:center;font:700 76px Readex;color:${C.mute}">${eq}</div>
<div style="position:absolute;top:760px;left:64px;right:64px;border-radius:34px;${GRID};box-shadow:0 20px 50px rgba(14,26,58,.12);padding:40px 50px">
${steps.map(([t, e], i) => `<div class="it" style="display:flex;align-items:center;justify-content:space-between;padding:26px 0;border-top:${i ? '3px dashed #dfe6f0' : 'none'}"><span style="font:500 34px Readex;color:${C.mute}">${t}</span><span class="ltr" style="font:700 62px Readex;color:${i === steps.length - 1 ? C.orange : C.navy}">${e}</span></div>`).join('')}</div>
<div class="sub" style="position:absolute;top:1470px;right:64px;left:64px;font:700 56px Readex;color:${C.navy}">${ans}</div>
<div class="sub" style="position:absolute;top:1570px;right:64px;font:400 36px Readex;color:${C.mute}">تحدٍّ جديد الأسبوع القادم ⚡</div>`);
}
// ---------- holiday plan (feed) ----------
const DAYS = (a) => a.map((s, i) => [['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][i], s]);
const W1 = DAYS(['رياضيات', 'عربية', 'فيزياء', 'فرنسية', 'إنجليزية', 'راحة 🌿', 'علوم']);
const W2 = DAYS(['نقاط الضعف', 'تمارين مختلطة', 'امتحان تجريبي', 'تصحيح', 'حفظ وتلخيص', 'راحة 🌿', 'استعداد 🎒']);
const weekCard = (w, ds, col, big) => `<div class="it" style="flex:1;background:#fff;border-radius:28px;padding:26px 26px 18px;box-shadow:0 16px 40px rgba(14,26,58,.1)">
<div style="font:800 ${big ? 40 : 34}px Kufi;color:${col};margin-bottom:12px">${w}</div>
${ds.map(([d, s], i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:${big ? 30 : 24}px 0;border-top:${i ? '2px dashed #e7e2d8' : 'none'}"><span style="font:600 ${big ? 33 : 29}px Readex;color:${C.navy}">${s}</span><span style="font:400 ${big ? 27 : 24}px Readex;color:#8a8f9c">${d}</span></div>`).join('')}</div>`;
F('b-1218-feed', P(1080, 1350, C.cream, `
<div style="position:absolute;top:56px;right:56px">${WM(false)}</div>
<div style="position:absolute;top:60px;left:60px">${tag('احفظ المنشور 📌', C.sky)}</div>
<div style="position:absolute;top:170px;right:64px;left:64px">${H(`العطلة الشتوية<br>${O('بلا ضياع وقت')}`, C.navy, 78)}</div>
<div class="sub" style="position:absolute;top:385px;right:64px;font:400 31px Readex;color:${C.mute}">ساعة إلى ساعتين يومياً تكفي. هذه خطة جاهزة:</div>
<div style="position:absolute;top:470px;right:56px;left:56px;display:flex;gap:26px">${weekCard('أسبوع 1', W1, C.sky)}${weekCard('أسبوع 2', W2, C.orange)}</div>
<div class="f" style="position:absolute;bottom:58px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center"><span style="font:500 28px Readex;color:${C.navy}">شارِكها مع وليّ أمر يحتاجها 💙</span><span class="ltr" style="font:600 28px Readex;color:${C.sky}">${SITE}</span></div>`));
// ---------- photo feed ----------
const TRIP = A('../../posts/2026-12-trip/all-wm/t38.jpg');
F('b-1219-feed', P(1080, 1350, C.cream, `
<div style="position:absolute;inset:0 0 470px 0;background:url('${TRIP}') 55% 0%/auto 118%"></div>
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:812px;right:64px;background:${C.orange};color:#fff;font:600 28px Readex;padding:10px 26px;border-radius:12px;transform:rotate(-2deg)">من رحلتنا 🌲</div>
<div style="position:absolute;top:900px;right:64px;left:64px">${H(`نتعلّم معاً…<br>${O('ونكبر معاً')}`, C.navy, 86)}
<div class="sub" style="font:400 33px/1.6 Readex;color:${C.mute};margin-top:18px">عطلة شتوية سعيدة لكل تلاميذنا وأوليائهم ❄️</div></div>
<div style="position:absolute;bottom:0;left:0;right:0;height:14px;background:linear-gradient(90deg,${C.orange} 50%,${C.sky} 50%)"></div>`));
// ---------- languages ----------
const LANGS = [['🇬🇧', 'الإنجليزية', 'للصغار والكبار · من المستوى A1'], ['🇫🇷', 'الفرنسية', 'للصغار والكبار'], ['🇪🇸', 'الإسبانية', 'دروس عامة ودعم البكالوريا'], ['🇩🇪', 'الألمانية', 'دروس عامة ودعم البكالوريا'], ['🇮🇹', 'الإيطالية', 'دروس عامة ودعم البكالوريا']];
const langRow = ([f, n, s], i, big) => `<div class="it" style="display:flex;align-items:center;gap:28px;background:#fff;border-radius:26px;padding:${big ? 26 : 16}px 30px;box-shadow:0 12px 30px rgba(14,26,58,.08);border-right:10px solid ${i % 2 ? C.sky : C.orange}">
<div style="font-size:${big ? 70 : 58}px;line-height:1">${f}</div><div><div style="font:800 ${big ? 46 : 40}px Kufi;color:${C.navy}">${n}</div><div style="font:400 ${big ? 29 : 26}px Readex;color:${C.mute}">${s}</div></div></div>`;
F('b-1220-feed', P(1080, 1350, C.cream, `
<div style="position:absolute;top:0;left:0;right:0;height:390px;background:${C.navy}"></div>
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:170px;right:64px;left:64px">${H(`${O('خمس لغات')}<br>تحت سقف واحد`, '#fff', 84)}</div>
<div style="position:absolute;top:420px;right:56px;left:56px;display:flex;flex-direction:column;gap:14px">${LANGS.map((l, i) => langRow(l, i)).join('')}</div>
${footer(52, false, 'احجز مكانك')}`));
// ---------- challenge 2 ----------
const CH2 = { level: 'ثالثة ثانوي · BAC', q: 'عند أيّ قيمة لـ x تبلغ الدالة قيمتها الصغرى؟', eq: 'f(x) = x² − 6x + 5', opts: [['أ', 'x = 3'], ['ب', 'x = 5'], ['ج', 'x = −3']] };
F('b-1221-feed', challenge(CH2));
// ---------- BAC team ----------
const BAC = ['الرياضيات', 'الفيزياء', 'العلوم الطبيعية', 'الفلسفة', 'اللغة العربية', 'الفرنسية', 'الإنجليزية', 'التاريخ والجغرافيا', 'التربية الإسلامية', 'المحاسبة', 'الهندسة المدنية', 'الهندسة الكهربائية', 'الألمانية', 'الإسبانية', 'الإيطالية'];
const chips = (L, big) => L.map((s, i) => `<span class="it" style="display:inline-block;margin:0 0 ${big ? 18 : 14}px ${big ? 14 : 12}px;padding:${big ? 16 : 13}px ${big ? 30 : 26}px;border-radius:100px;font:600 ${big ? 34 : 30}px Readex;background:${i % 3 === 0 ? C.orange : i % 3 === 1 ? '#fff' : C.sky};color:${i % 3 === 1 ? C.navy : '#fff'}">${s}</span>`).join('');
F('b-1222-feed', P(1080, 1350, C.navy, `
<div style="position:absolute;top:56px;right:56px">${WM(true)}</div>
<div style="position:absolute;top:62px;left:60px">${tag('ثالثة ثانوي')}</div>
<div style="position:absolute;top:170px;right:64px;left:64px">${H(`فريق<br>${O('بكالوريا 2027')}`, '#fff', 96)}
<div class="sub" style="font:400 32px/1.6 Readex;color:rgba(255,255,255,.8);margin-top:14px">أساتذة متخصّصون في كل مواد الشعب:</div></div>
<div style="position:absolute;top:560px;right:56px;left:56px">${chips(BAC)}</div>
${footer(56, true)}`));
// ---------- BEM ----------
const BEM = [['📐', 'الرياضيات'], ['⚗️', 'الفيزياء'], ['🌿', 'العلوم الطبيعية'], ['📖', 'اللغة العربية'], ['🇫🇷', 'الفرنسية'], ['🇬🇧', 'الإنجليزية']];
F('b-1223-feed', P(1080, 1350, C.cream, `
<div style="position:absolute;top:56px;right:56px">${WM(false)}</div>
<div style="position:absolute;top:62px;left:60px">${tag('رابعة متوسط', C.sky)}</div>
<div style="position:absolute;top:170px;right:64px;left:64px">${H(`الطريق إلى<br>${O('شهادة BEM')}`, C.navy, 92)}
<div class="sub" style="font:400 32px/1.6 Readex;color:${C.mute};margin-top:10px">أفواج دعم في مواد الامتحان الأساسية:</div></div>
<div style="position:absolute;top:560px;right:56px;left:56px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px">
${BEM.map(([e, s], i) => `<div class="it" style="background:#fff;border-radius:26px;padding:30px 18px;text-align:center;box-shadow:0 12px 30px rgba(14,26,58,.08);border-bottom:8px solid ${i % 2 ? C.sky : C.orange}"><div style="font-size:60px">${e}</div><div style="font:700 32px Readex;color:${C.navy};margin-top:8px">${s}</div></div>`).join('')}</div>
<div class="sub" style="position:absolute;top:1010px;right:64px;left:64px;font:500 30px Readex;color:${C.navy}">📲 متابعة حضور ابنكم ورصيده عبر بوت تيليغرام</div>
${footer(56, false)}`));
// ---------- parents FAQ ----------
const FAQ = [['متى تفتحون؟', 'كل أيام الأسبوع، من 08:00 إلى 20:00'], ['كيف أسجّل ابني؟', 'إلكترونياً على brothersschool.com في 3 خطوات'], ['كيف أتابع ابني؟', 'بوابة الولي وبوت تيليغرام: «توقيت» و«رصيدي»'], ['ما المستويات؟', 'ابتدائي (1–5)، متوسط، ثانوي، ولغات']];
F('b-1224-feed', P(1080, 1350, C.cream, `
<div style="position:absolute;top:56px;right:56px">${WM(false)}</div>
<div style="position:absolute;top:170px;right:64px;left:64px">${H(`أسئلة ${O('الأولياء')}`, C.navy, 92)}<div class="sub" style="font:400 32px Readex;color:${C.mute};margin-top:6px">أجوبة سريعة لأكثر ما يُسأل عنه</div></div>
<div style="position:absolute;top:400px;right:56px;left:56px;display:flex;flex-direction:column;gap:20px">
${FAQ.map(([q, a], i) => `<div class="it" style="background:#fff;border-radius:26px;padding:26px 32px;box-shadow:0 12px 30px rgba(14,26,58,.08)"><div style="font:800 36px Kufi;color:${i % 2 ? C.sky : C.orange}">${q}</div><div style="font:500 31px/1.5 Readex;color:${C.navy};margin-top:6px">${a}</div></div>`).join('')}</div>
${footer(52, false, 'سؤال آخر؟')}`));
// ---------- stories ----------
F('b-1218-story', solution({ level: 'رابعة متوسط · BEM', eq: '3x − 7 = x + 5', steps: [['ننقل x إلى اليسار', '2x − 7 = 5'], ['نضيف 7 للطرفين', '2x = 12'], ['نقسم على 2', 'x = 6']], ans: 'الجواب الصحيح: (ب) <bdi>x = 6</bdi> 🎉' }));
F('b-1219-story', P(1080, 1920, C.navy, `
<div style="position:absolute;inset:0 0 820px 0;background:url('${A('../../posts/2026-12-trip/all-wm/t38.jpg')}') 50% 0%/auto 112%"></div>
<div style="position:absolute;top:230px;right:56px">${WM(true, 34)}</div>
<div style="position:absolute;top:1160px;right:64px;left:64px">${H(`عطلة شتوية<br>${O('سعيدة')} ❄️`, '#fff', 116)}
<div class="sub" style="font:400 40px/1.6 Readex;color:rgba(255,255,255,.85);margin-top:20px">لكل تلاميذنا وأوليائهم. ارتاحوا جيداً… ونلتقي بنشاط أكبر 💙🧡</div></div>`));
const G = [['ثالثة ثانوي', 'الإنجليزية · الشعب الأدبية'], ['ثالثة ثانوي', 'الفرنسية · الشعب العلمية'], ['أولى ثانوي', 'الإنجليزية · الشعب العلمية'], ['ثانية وثالثة ثانوي', 'اللغة العربية'], ['لغات · كبار', 'الفرنسية العامة'], ['لغات', 'الألمانية']];
F('b-1220-story', P(1080, 1920, C.cream, `
<div style="position:absolute;top:0;left:0;right:0;height:640px;background:${C.navy}"></div>
<div style="position:absolute;top:230px;right:56px">${WM(true, 34)}</div>
<div style="position:absolute;top:370px;right:64px;left:64px">${H(`أفواج ${O('جديدة')}`, '#fff', 120)}</div>
<div style="position:absolute;top:690px;right:56px;left:56px;display:flex;flex-direction:column;gap:20px">
${G.map(([l, s], i) => `<div class="it" style="display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:24px;padding:26px 32px;box-shadow:0 12px 30px rgba(14,26,58,.08);border-right:10px solid ${i % 2 ? C.sky : C.orange}"><span style="font:800 38px Kufi;color:${C.navy}">${s}</span><span style="font:500 27px Readex;color:#8a8f9c">${l}</span></div>`).join('')}</div>
<div class="sub" style="position:absolute;top:1560px;right:64px;left:64px;font:600 44px Readex;color:${C.navy}">احجز مكانك: <bdi>${PHONE}</bdi></div>`));
F('b-1221-story', challenge({ ...CH2, story: true }));
F('b-1222-story', solution({ level: 'ثالثة ثانوي · BAC', eq: 'f(x) = x² − 6x + 5', steps: [['نشتق الدالة', "f'(x) = 2x − 6"], ['نحلّ المعادلة', "f'(x) = 0"], ['إذن', 'x = 3']], ans: 'الجواب الصحيح: (أ) <bdi>x = 3</bdi> 🎉' }));
F('b-1223-story', P(1080, 1920, C.navy, `
<div style="position:absolute;top:230px;right:56px">${WM(true, 34)}</div>
<div style="position:absolute;top:380px;right:64px;left:64px">${H(`كم بقي في<br>${O('رصيدك')}؟ 🤔`, '#fff', 118)}</div>
<div style="position:absolute;top:800px;left:90px;right:90px;background:#fff;border-radius:40px;padding:40px;box-shadow:0 30px 60px rgba(0,0,0,.35)">
<div class="it" style="display:flex;justify-content:flex-start"><span style="background:${C.sky};color:#fff;font:600 40px Readex;padding:18px 34px;border-radius:30px 30px 30px 6px">رصيدي</span></div>
<div class="it" style="display:flex;justify-content:flex-end;margin-top:26px"><span style="background:#eef2f7;color:${C.navy};font:500 34px/1.5 Readex;padding:20px 30px;border-radius:30px 30px 6px 30px">رصيد ابنكم في كل مادة يظهر هنا مباشرة ✅</span></div>
<div class="it" style="display:flex;justify-content:flex-start;margin-top:26px"><span style="background:${C.sky};color:#fff;font:600 40px Readex;padding:18px 34px;border-radius:30px 30px 30px 6px">توقيت</span></div>
<div class="it" style="display:flex;justify-content:flex-end;margin-top:26px"><span style="background:#eef2f7;color:${C.navy};font:500 34px/1.5 Readex;padding:20px 30px;border-radius:30px 30px 6px 30px">مواعيد الحصص القادمة 🗓️</span></div></div>
<div class="sub" style="position:absolute;top:1520px;right:64px;left:64px;font:600 44px/1.5 Readex;color:#fff">بوت مدرسة الإخوة على تيليغرام</div>
<div class="sub ltr" style="position:absolute;top:1610px;right:64px;font:500 40px Readex;color:${C.orange}">@BrothersSchool04Bot</div>`));
F('b-1224-story', P(1080, 1920, C.cream, `
<div style="position:absolute;top:230px;right:56px">${WM(false, 34)}</div>
<div style="position:absolute;top:380px;right:64px;left:64px">${H(`${O('خمس لغات')}<br>تحت سقف واحد`, C.navy, 116)}</div>
<div style="position:absolute;top:680px;right:56px;left:56px;display:flex;flex-direction:column;gap:20px">${LANGS.map((l, i) => langRow(l, i, true)).join('')}</div>
<div class="sub" style="position:absolute;top:1680px;right:64px;left:64px;font:600 44px Readex;color:${C.navy}">احجز مكانك: <bdi>${PHONE}</bdi></div>`));
// ---------- reel scenes (1080x1920 HTML) ----------
const RS = (bg, body) => P(1080, 1920, bg, body).html;
const cta = (line) => RS(C.navy, `<div style="position:absolute;top:260px;left:0;right:0;text-align:center">${WM(true, 44)}</div>
<div style="position:absolute;top:640px;right:70px;left:70px;text-align:center">${H(line, '#fff', 100)}</div>
<div class="sub" style="position:absolute;top:1150px;left:0;right:0;text-align:center;font:700 72px Readex;color:${C.orange}"><bdi>${PHONE}</bdi></div>
<div class="sub ltr" style="position:absolute;top:1270px;left:0;right:0;text-align:center;font:500 44px Readex;color:rgba(255,255,255,.85)">${SITE}</div>
<div class="sub" style="position:absolute;top:1360px;left:0;right:0;text-align:center;font:400 38px Readex;color:rgba(255,255,255,.7)">كل أيام الأسبوع · 08:00 – 20:00</div>`);
const hook = (k, t, bg = C.navy, col = '#fff') => RS(bg, `<div style="position:absolute;top:260px;right:60px">${WM(bg === C.navy, 38)}</div>
<div style="position:absolute;top:700px;right:70px;left:70px"><div class="k" style="font:700 44px Readex;color:${C.orange};margin-bottom:24px">${k}</div>${H(t, col, 124)}</div>`);
const REELS = [
 { id: 'b-1218-reel', music: 'bright', caption: 'plan', scenes: [hook('العطلة الشتوية ❄️', `أسبوعان…<br>${O('كيف تستغلّهما؟')}`),
   RS(C.cream, `<div style="position:absolute;top:300px;right:64px;left:64px">${H(`الأسبوع ${O('الأول')}`, C.navy, 104)}<div class="sub" style="font:400 40px Readex;color:${C.mute};margin-top:10px">مادة واحدة كل يوم</div></div><div style="position:absolute;top:640px;right:80px;left:80px;display:flex">${weekCard('أسبوع 1', W1, C.sky, true)}</div>`),
   RS(C.cream, `<div style="position:absolute;top:300px;right:64px;left:64px">${H(`الأسبوع ${O('الثاني')}`, C.navy, 104)}<div class="sub" style="font:400 40px Readex;color:${C.mute};margin-top:10px">تمارين وامتحان تجريبي</div></div><div style="position:absolute;top:640px;right:80px;left:80px;display:flex">${weekCard('أسبوع 2', W2, C.orange, true)}</div>`),
   hook('السرّ', `ساعة إلى ساعتين<br>${O('يومياً تكفي')}`, C.cream, C.navy), cta(`عطلة مفيدة<br>${O('ومريحة')} 💙`)] },
 { id: 'b-1220-reel', music: 'inspire', caption: 'class', video: true, scenes: [hook('من داخل أقسامنا', `هنا يبدأ<br>${O('التفوّق')}`),
   RS(C.cream, `<div style="position:absolute;top:300px;right:64px;left:64px">${H(`${O('خمس لغات')}<br>تحت سقف واحد`, C.navy, 110)}</div><div style="position:absolute;top:720px;right:56px;left:56px;display:flex;flex-direction:column;gap:22px">${LANGS.map((l, i) => langRow(l, i, true)).join('')}</div>`),
   cta(`احجز مكانك<br>${O('في فوجك')}`)] },
 { id: 'b-1222-reel', music: 'inspire', caption: 'bac', scenes: [hook('ثالثة ثانوي', `${O('بكالوريا 2027')}<br>تبدأ من الآن`),
   RS(C.navy, `<div style="position:absolute;top:300px;right:64px;left:64px">${H(`أساتذة في<br>${O('كل المواد')}`, '#fff', 110)}</div><div style="position:absolute;top:700px;right:56px;left:56px">${chips(BAC, true)}</div>`),
   RS(C.cream, `<div style="position:absolute;top:300px;right:64px;left:64px">${H(`وأنت في البيت…<br>${O('تابع كل شيء')}`, C.navy, 104)}</div>
   <div style="position:absolute;top:760px;right:64px;left:64px;display:flex;flex-direction:column;gap:26px">${[['📲', 'بوت تيليغرام', '«توقيت» و«رصيدي»'], ['👨‍👩‍👧', 'بوابة الولي', 'الحضور والنتائج'], ['📝', 'تسجيل إلكتروني', 'في 3 خطوات']].map(([e, a, b], i) => langRow([e, a, b], i, true)).join('')}</div>`),
   cta(`سجّل في<br>${O('فوجك الآن')}`)] },
 { id: 'b-1224-reel', music: 'bright', caption: 'faq', scenes: [hook('أسئلة الأولياء', `4 أسئلة…<br>${O('4 أجوبة')}`),
   ...FAQ.map(([q, a], i) => RS(i % 2 ? C.navy : C.cream, `<div style="position:absolute;top:620px;right:70px;left:70px"><div class="k" style="font:800 64px Kufi;color:${i % 2 ? C.orange : C.sky}">${q}</div><div class="sub" style="font:600 66px/1.45 Readex;color:${i % 2 ? '#fff' : C.navy};margin-top:30px">${a}</div></div><div style="position:absolute;top:260px;right:60px">${WM(i % 2 === 1, 38)}</div>`)),
   cta(`سؤال آخر؟<br>${O('اتصلوا بنا')}`)] },
];
fs.writeFileSync('bs3/reels.json', JSON.stringify(REELS));
await render(R); await close();
console.log('stills', R.length);
