// Arabic course notice for Sat 2 Jan 2027: paid -> go straight to El Rihab; not paid -> Brother's School first. node w6/b-arabic.mjs
import { doc, still, end } from '../w5/kit.mjs'; import { C, PHONE, SITE } from '../bs3/kit.mjs'; import { wm } from './b-stills.mjs';
const OUT = process.env.OUT || '../../posts/2027-01-w6b/arabic/', G = '#12834f', O = '#e2660c';
const t = (y, css, h) => `<div class="abs" style="right:64px;left:64px;top:${y}px;${css}">${h}</div>`;
const stop = (txt, sub, col) => `<div style="flex:1;background:#fff;border:5px solid ${col};border-radius:28px;height:140px;display:flex;flex-direction:column;justify-content:center;text-align:center;color:${C.navy}"><div style="font:700 42px/1.35 Readex">${txt}</div>${sub ? `<div style="font:600 32px/1.35 Readex;color:${col}">${sub}</div>` : ''}</div>`;
const arrow = (col) => `<svg width="62" height="50" viewBox="0 0 76 60" style="flex:none"><path d="M72 30H10M32 8L8 30L32 52" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const card = (y, col, head, body) => `<div class="abs" style="right:64px;left:64px;top:${y}px;border-radius:40px;background:${col};padding:20px 26px 26px"><div style="font:700 52px/1.35 Readex;color:#fff;margin:0 12px 12px">${head}</div><div style="display:flex;align-items:center;gap:16px;background:#fff;border-radius:28px;padding:18px">${body}</div></div>`;
const make = (h, d, wy, s) => ({ h, html: doc(1080, h, '#ffd23f', `${wm(wy, false, s)}
${t(d, `font:900 88px/1.3 Kufi;color:${C.navy}`, 'دورة العربية:<br>أين تذهب السبت؟')}
${t(d + 240, `font:700 44px Readex;color:${C.navy}`, 'يوم السبت <bdi>2</bdi> جانفي')}
${card(d + 325, G, 'دفعتَ ثمن الدورة؟', `<div style="flex:none;font:700 46px Readex;color:${C.navy};padding:0 18px">مباشرةً</div>${arrow(G)}${stop('مدرسة الرحاب', 'للدراسة', G)}`)}
${card(d + 665, O, 'لم تدفع بعد؟', `${stop('<bdi class="ltr" style="white-space:nowrap;font-size:38px">Brother’s School</bdi>', 'ادفع أوّلًا', O)}${arrow(O)}${stop('مدرسة الرحاب', 'للدراسة', O)}`)}
<div class="abs c" style="top:${d + 1012}px;font:700 44px Readex;color:${C.navy}"><span style="white-space:nowrap">Brother’s School</span> مفتوحة من السابعة صباحًا</div>
<div class="abs" style="top:${h > 1500 ? d + 1120 : h - 74}px;right:64px;left:64px;display:flex;justify-content:${h > 1500 ? 'center' : 'space-between'};gap:60px;font:600 32px Readex;color:${C.navy}"><span>للاستفسار: <bdi>${PHONE}</bdi></span><span class="ltr">${SITE}</span></div>`) });
await still({ ...make(1350, 130, 50, 30), out: OUT + 'b-0101-arabic-feed.jpg' }); await still({ ...make(1920, 390, 230, 34), out: OUT + 'b-0101-arabic-story.jpg' }); await end();
