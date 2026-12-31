// Marouchka stills 2-7 Jan 2027. One idea per post, taken from the book's own blurb. Run from tools/design.
import { floor, doc, sig, book, front, noise, still, end } from '../w5/kit.mjs';
const OUT = process.env.OUT || '../../posts/2027-01-w6m/'; const F = 1350, ST = 1920; const R = {};
const shop = (ink, y = 54, t = 'اطلبه من المتجر') => `<div class="abs c" style="bottom:${y}px;font:500 28px Readex;color:${ink}">${t} · <bdi>editionsmarouchka.com/shop</bdi></div>`;
const t = (y, css, h, r = 64, l = 64) => `<div class="abs" style="top:${y}px;right:${r}px;left:${l}px;${css}">${h}</div>`;

// Sat feed: 90 days = 90 boxes, the first one already crossed (2 Jan -> 1 Apr)
R['m-0102-feed'] = { h: F, html: doc(1080, F, '#f6f2ea', `${noise(.1, .9)}${sig('#262b5c')}
${t(165, 'font:400 124px/1.15 Lalezar;color:#262b5c', '<bdi style="color:#ef4f4a">90</bdi> يومًا تبدأ اليوم')}
<div class="abs" style="left:64px;right:64px;top:352px;display:grid;grid-template-columns:repeat(15,1fr);gap:11px">${[...Array(90)].map((_, i) => `<div style="height:53px;border-radius:10px;border:4px solid ${i === 89 ? '#ef4f4a' : '#262b5c'};background:${i === 89 ? '#ef4f4a' : '#fff'};position:relative">${i ? '' : '<svg style="position:absolute;left:-12px;top:-18px" width="76" height="80" viewBox="0 0 76 80"><path d="M10 12Q40 40 66 70M66 8Q36 38 8 72" fill="none" stroke="#ef4f4a" stroke-width="11" stroke-linecap="round"/></svg>'}</div>`).join('')}</div>
<div class="abs" style="left:64px;right:64px;top:745px;display:flex;justify-content:space-between;font:600 32px Readex;color:#262b5c"><span>اليوم الأول: <bdi>2</bdi> جانفي</span><span style="color:#ef4f4a">اليوم <bdi>90</bdi>: <bdi>1</bdi> أفريل</span></div>
${floor(1118, '#e3dccd', '#f0eadd')}<div class="abs" style="left:110px;top:825px">${book('fz-90', 262, '', .35)}</div>
${t(850, 'font:700 47px/1.6 Messiri;color:#262b5c', 'كل شيء يبدأ منك أنت،<br>فغيّر تفكيرك تتغيّر حياتك.', 64, 440)}${t(1022, 'font:400 32px Readex;color:#262b5c', '«غيّر حياتك في <bdi>90</bdi> يومًا» · سارة مناني', 64, 440)}
${t(1172, 'font:600 34px/1.5 Readex;color:#262b5c', 'ما العادة التي ستبدأ بها؟', 64, 440)}${shop('#262b5c', 48)}`) };

// Sat story: this or that
const vs = [['قهوة', 'شاي'], ['كتاب ورقي', 'كتاب رقمي'], ['أقرأ ليلًا', 'أقرأ صباحًا'], ['رواية', 'خواطر'], ['نهاية سعيدة', 'نهاية مفتوحة']];
R['m-0102-story'] = { h: ST, html: doc(1080, ST, '#f58a3c', `<div class="abs" style="left:0;top:0;bottom:0;width:540px;background:#0f5e63"></div>${noise(.12, .8)}
<div class="abs" style="left:0;right:0;top:0;height:560px;background:#fff4e2"></div>${sig('#0b3538', 150)}
<div class="abs c" style="top:290px;font:400 150px/1.2 Lalezar;color:#0b3538">هذا أم ذاك؟</div>
${vs.map(([a, b], i) => `<div class="abs" style="left:0;right:0;top:${630 + i * 172}px;height:120px;display:flex;align-items:center;font:700 58px Messiri;text-align:center"><div style="flex:1;color:#3a1b05">${a}</div><div style="flex:1;color:#fff">${b}</div></div><div class="abs" style="left:490px;top:${640 + i * 172}px;width:100px;height:100px;border-radius:50%;background:#fff4e2;color:#0b3538;font:700 34px/100px Readex;text-align:center">أم</div>${i < 4 ? `<div class="abs" style="left:64px;right:64px;top:${776 + i * 172}px;height:3px;background:rgba(255,255,255,.28)"></div>` : ''}`).join('')}
<div class="abs c" style="top:1520px"><span style="background:#fff4e2;color:#0b3538;font:600 42px Readex;padding:22px 48px;border-radius:99px;display:inline-block">صوّر الشاشة، وضع دوائرك، وأشِر إلينا</span></div>`) };

// Sun feed: the photo whose face was never memorised
R['m-0103-feed'] = { h: F, html: doc(1080, F, '#0f2233', `<div class="abs" style="inset:0;background:radial-gradient(circle at 27% 28%,#2f506b,#0f2233 62%)"></div>${noise(.22, .7, 'overlay')}${sig('#f3e8d2')}
<div class="abs" style="left:92px;top:190px;width:410px;height:530px;background:linear-gradient(135deg,#8a5a32,#5b3719 50%,#7b4d29);box-shadow:-14px 26px 40px rgba(0,0,0,.55);padding:30px"><div style="width:350px;height:470px;background:#f4ead4;padding:22px;box-shadow:inset 0 4px 12px rgba(0,0,0,.45)"><svg width="306" height="426" viewBox="0 0 306 426" style="display:block"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#d9c199"/><stop offset="1" stop-color="#a98757"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="306" height="426" fill="url(#s)"/><rect y="330" width="306" height="96" fill="#8b6b42"/>
<path d="M96 400V300Q70 300 74 250Q76 178 130 170H158Q212 178 214 250V300H196V400H150V320H142V400Z" fill="#3b2a1c"/><rect x="130" y="140" width="30" height="40" fill="#caa87a"/><ellipse cx="145" cy="112" rx="42" ry="50" fill="#caa87a"/><path d="M101 108Q98 54 145 54T189 108Q180 82 145 82T101 108Z" fill="#2c1e13"/><ellipse cx="145" cy="118" rx="38" ry="38" fill="#f4e6c8" filter="url(#b)"/>
<path d="M226 400V340Q208 334 212 300Q216 272 238 270H250Q272 272 274 306V346H262V400H248V350H242V400Z" fill="#7a2f27"/><circle cx="244" cy="246" r="24" fill="#caa87a"/><path d="M220 246Q218 218 244 218T268 246Q258 232 244 232T220 246Z" fill="#2c1e13"/><path d="M212 262L222 306" stroke="#3b2a1c" stroke-width="16" stroke-linecap="round"/></svg></div></div>
<div class="abs" style="left:296px;top:150px;width:3px;height:42px;background:#d9c9a8"></div>
${t(205, 'font:700 170px/1.2 Messiri;color:#f3e8d2', 'أبي…', 64, 540)}${t(425, 'font:700 62px/1.5 Messiri;color:#f3e8d2', 'رحلتَ قبل أن<br>أحفظ ملامحك', 64, 520)}
${floor(1142, '#1b3850', '#0c1b29')}<div class="abs" style="left:150px;top:800px">${book('fz-abi', 282, '', .75)}</div>
${t(850, 'font:400 50px/1.7 Amiri;color:#dfe9f2', 'بعض الغياب… لا يُعوَّض.', 64, 470)}${t(985, 'font:500 34px/1.7 Readex;color:#a9c2d6', 'خواطر ونصوص<br>دعاء بوطبخ', 64, 470)}
${shop('rgba(243,232,210,.8)', 50)}`) };

// Sun story: word search (grid checked by code: every word really is there)
const N = 9, W = [['رواية', 0, 1, 'h'], ['كتاب', 7, 3, 'h'], ['قلم', 2, 0, 'v'], ['حبر', 4, 6, 'v'], ['قصة', 2, 4, 'h'], ['مكتبة', 1, 8, 'v']];
const g = [...Array(N)].map(() => Array(N).fill('')); for (const [w, r, c, d] of W) [...w].forEach((ch, i) => { const y = r + (d === 'v' ? i : 0), x = c + (d === 'h' ? i : 0); if (y >= N || x >= N || (g[y][x] && g[y][x] !== ch)) throw Error('clash ' + w); g[y][x] = ch; });
const fill = 'سعدجنفطضغشوزخثذظهل'; let k = 7; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!g[y][x]) g[y][x] = fill[(k = (k * 31 + 11) % 997) % fill.length];
R['m-0103-story'] = { h: ST, html: doc(1080, ST, '#fdf3d8', `${noise(.12, .8)}${sig('#3b1d4a', 150)}${t(300, 'font:400 118px/1.2 Lalezar;color:#3b1d4a', 'ابحث عن <bdi style="color:#d6336c">6</bdi> كلمات', 80, 80)}
<div class="abs" style="left:80px;right:80px;top:500px;background:#fff;border:8px solid #3b1d4a;border-radius:26px;padding:22px;display:grid;grid-template-columns:repeat(${N},1fr)">${g.flat().map(c => `<div style="height:94px;display:flex;align-items:center;justify-content:center;font:700 54px Readex;color:#3b1d4a">${c}</div>`).join('')}</div>
<div class="abs" style="left:80px;right:80px;top:1450px;display:flex;flex-wrap:wrap;justify-content:center;gap:16px">${W.map(([w]) => `<span style="background:#3b1d4a;color:#fdf3d8;font:600 40px Readex;padding:10px 32px;border-radius:99px">${w}</span>`).join('')}</div>`) };

// Mon feed: World Braille Day - "Read" embossed on white paper
const cell = (d) => `<div style="display:grid;grid-template-columns:repeat(2,78px);gap:34px 30px;direction:ltr">${[1, 4, 2, 5, 3, 6].map(n => d.includes(n) ? '<div style="width:78px;height:78px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0,#fbf8f1 34%,#d8d2c4 100%);box-shadow:10px 14px 20px rgba(90,78,55,.42),-5px -5px 10px #fff"></div>' : '<div style="width:78px;height:78px;display:flex;align-items:center;justify-content:center"><i style="width:16px;height:16px;border-radius:50%;background:#cfc6b2"></i></div>').join('')}</div>`;
R['m-0104-feed'] = { h: F, html: doc(1080, F, '#f3efe5', `${noise(.16, .6)}${sig('#2a2620')}
${t(190, 'font:700 74px/1.45 Messiri;color:#2a2620;text-align:center', 'هذه الكلمة<br>تُقرأ بالأصابع')}
<div class="abs ltr" style="left:0;right:0;top:500px;display:flex;justify-content:center;gap:62px">${[[[1], 'ا'], [[1, 2, 3, 4, 5], 'ق'], [[1, 2, 3, 5], 'ر'], [[3, 4], 'أ']].map(([d, l]) => `<div style="text-align:center">${cell(d)}<div style="margin-top:44px;font:700 76px/1.3 Messiri;color:#c2410c">${l}</div></div>`).join('')}</div>
${t(1015, 'font:500 34px/1.8 Readex;color:#5a5347;text-align:center', 'اقرأها من اليسار إلى اليمين، كما يُقرأ برايل')}
${t(1112, 'font:700 40px/1.6 Readex;color:#2a2620;text-align:center', '<bdi>4</bdi> جانفي · اليوم العالمي لبرايل')}${t(1185, 'font:400 32px/1.6 Readex;color:#5a5347;text-align:center', 'القراءة حقّ للجميع')}`) };

// Mon story: the knit killer - a red thread
R['m-0104-story'] = { h: ST, html: doc(1080, ST, '#0b0a0a', `<div class="abs" style="inset:0;background:radial-gradient(circle at 72% 30%,#33100f,#0b0a0a 60%)"></div>
<svg class="abs" style="left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><radialGradient id="y" cx=".36" cy=".3" r=".8"><stop stop-color="#ff4a45"/><stop offset=".6" stop-color="#d31320"/><stop offset="1" stop-color="#6d060d"/></radialGradient><clipPath id="c"><circle cx="760" cy="520" r="200"/></clipPath></defs>
<g stroke="#cfc6b8" stroke-width="16" stroke-linecap="round"><path d="M560 300L930 770"/><path d="M970 290L600 780"/></g><circle cx="560" cy="300" r="20" fill="#cfc6b8"/><circle cx="970" cy="290" r="20" fill="#cfc6b8"/>
<circle cx="760" cy="520" r="200" fill="url(#y)"/><g clip-path="url(#c)" fill="none" stroke="#7d0911" stroke-width="7" opacity=".75">${[...Array(9)].map((_, i) => `<path d="M${540 + i * 44} 300Q${700 + i * 40} 520 ${520 + i * 50} 740"/>`).join('')}${[...Array(6)].map((_, i) => `<path d="M540 ${400 + i * 44}Q760 ${330 + i * 50} 980 ${430 + i * 44}" stroke="#ff7a70" opacity=".6"/>`).join('')}</g>
<path d="M610 650C420 800 140 700 120 860S420 960 300 1080" fill="none" stroke="#e01b27" stroke-width="9" stroke-linecap="round"/></svg>${sig('#fff', 150)}
<div class="abs ltr" style="left:84px;right:84px;top:1010px;text-align:left;font:400 62px/1.4 Elite;color:#f3ece0"><span style="background:#0b0a0a;box-shadow:0 0 0 12px #0b0a0a">“It all started as a fun<br>activity, like a <b style="color:#ff3b3b;font-weight:400">hobby</b>…”</span></div>
<div class="abs" style="left:110px;top:1235px;transform:rotate(-5deg)">${front('fz-knit', 270)}</div>
<div class="abs" style="right:84px;top:1370px;width:540px;text-align:right"><div class="ltr" style="font:700 58px/1.25 Playfair;color:#fff;display:block">The Knit Killer</div><div style="font:400 38px/1.6 Readex;color:#d9cfc3;margin-top:14px"><bdi>Habet Samia</bdi><br>رواية بالإنجليزية</div></div>`) };

// Tue feed: a boarding pass to the land of the ancestors
const fld = (a, b, s = 40) => `<div><div style="font:400 25px Readex;color:#6b8a90">${a}</div><div style="font:700 ${s}px/1.35 Messiri;color:#17363d">${b}</div></div>`;
R['m-0105-feed'] = { h: F, html: doc(1080, F, '#9fd0d6', `<svg class="abs" style="left:0;top:560px" width="1080" height="560" viewBox="0 0 1080 560"><path d="M0 300L170 120L280 220L450 30L610 210L740 100L900 250L1080 90V560H0Z" fill="#6fb0b9"/><path d="M450 30L520 108L470 130L430 100L392 122ZM170 120L214 160L176 178L128 164ZM740 100L790 146L742 160L700 142Z" fill="#fff" opacity=".85"/><path d="M0 420L220 280L420 400L640 260L860 400L1080 290V560H0Z" fill="#4b8f99"/></svg>${noise(.1, .8)}${sig('#17363d')}
<div class="abs" style="left:64px;right:64px;top:180px;height:520px;background:#fffdf6;border-radius:30px;box-shadow:0 30px 50px -10px rgba(20,60,70,.45);overflow:hidden"><div style="background:#d2692e;color:#fff;font:700 34px Readex;padding:20px 40px;display:flex;justify-content:space-between"><span>بطاقة صعود</span><span>رحلة العودة إلى الجذور</span></div>
<div class="abs" style="right:40px;left:40px;top:112px;display:flex;justify-content:space-between;align-items:center">${fld('من', 'ما وراء البحر', 60)}<svg width="150" height="60" viewBox="0 0 150 60"><path d="M146 30H10M34 8L8 30L34 52" fill="none" stroke="#d2692e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>${fld('إلى', 'أرض الأجداد', 60)}</div>
<div class="abs" style="right:40px;left:40px;top:262px;border-top:4px dashed #cddcdf"></div>
<div class="abs" style="right:40px;left:40px;top:290px;display:flex;justify-content:space-between">${fld('المسافر', 'لونا تيزيري')}${fld('سبب الرحلة', 'البحث عن أخي')}${fld('الوصول', 'آزرا، جرجرة')}</div>
<div class="abs" style="right:40px;left:40px;bottom:30px;height:74px;display:flex;gap:6px;overflow:hidden">${[...Array(90)].map((_, i) => `<i style="flex:none;width:${3 + (i * 7) % 9}px;background:#17363d"></i>`).join('')}</div></div>
<div class="abs" style="left:44px;top:420px;width:40px;height:40px;border-radius:50%;background:#9fd0d6"></div><div class="abs" style="right:44px;top:420px;width:40px;height:40px;border-radius:50%;background:#9fd0d6"></div>
${floor(1112, '#d9b98a', '#ecd6b2')}<div class="abs" style="left:96px;top:770px">${book('fz-luna', 282, '', .4)}</div>
<div class="abs" style="right:64px;top:800px;width:570px;background:rgba(255,253,246,.94);border-radius:26px;padding:26px 34px;font:400 37px/1.75 Amiri;white-space:nowrap;color:#17363d">«…والأهمّ أنّي أخيرًا عرفتُ من أكون،<br>من هي لونا تيزيري!»</div>
${t(1152, 'font:700 42px/1.5 Messiri;color:#17363d', 'أنا لونا تيزيري · فاطمة معزوز', 64, 420)}${shop('#17363d', 48)}`) };

// Tue story: BAC philosophy
R['m-0105-story'] = { h: ST, html: doc(1080, ST, '#12805c', `${noise(.16, .7)}<div class="abs" style="left:-60px;top:200px;font:700 1150px/1 Messiri;color:#0d6b4c">؟</div>${sig('#fff', 150)}
${t(330, 'font:600 40px Readex;color:#ffe08a', 'سؤال فلسفة لهذه الليلة', 84, 84)}${t(410, 'font:700 122px/1.35 Messiri;color:#fff', 'هل الشكّ<br>طريقٌ إلى<br>اليقين؟', 84, 84)}
<div class="abs" style="right:84px;top:985px;background:#fff;color:#0d4f39;font:700 48px Readex;padding:22px 54px;border-radius:34px 6px 34px 34px">نعم، لأنّ…</div><div class="abs" style="right:430px;top:1100px;background:#ffe08a;color:#0d4f39;font:700 48px Readex;padding:22px 54px;border-radius:6px 34px 34px 34px">لا، لأنّ…</div>
${floor(1590, '#0b5a40', '#0d6b4c')}<div class="abs" style="left:100px;top:1262px">${book('fz-falsafa', 296, '', .55)}</div>
<div class="abs" style="right:84px;top:1275px;width:560px;color:#fff"><div style="font:700 50px/1.4 Messiri">الموجّه في الفلسفة <bdi>BAC</bdi></div><div style="font:400 30px/1.75 Readex;white-space:nowrap;margin-top:8px;color:#d9f2e6">جميع أسئلة البكالوريا من <bdi>2008</bdi> إلى <bdi>2022</bdi><br>تقني رياضي · تسيير واقتصاد<br>أ. شروف بسمة</div></div>`) };

// Wed feed: a flat line that starts to feel
R['m-0106-feed'] = { h: F, html: doc(1080, F, '#0d0e10', `<div class="abs" style="inset:0;background:linear-gradient(rgba(255,255,255,.045) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.045) 2px,transparent 2px);background-size:54px 54px"></div>${sig('#fff')}
${t(200, 'font:700 76px/1.5 Messiri;color:#fff', 'في عالمٍ يُدار بالعقل،<br>ماذا لو كانت نجاتك الوحيدة')}${t(425, 'font:700 150px/1.35 Messiri;color:#ff2f45', 'أن تشعر؟')}
<svg class="abs" style="left:0;top:578px" width="1080" height="280" viewBox="0 0 1080 280"><path d="M1080 150H700" stroke="#9aa1ab" stroke-width="7" fill="none"/><path d="M702 150H620L590 110L560 150H520L490 200L440 14L390 262L352 150H300L270 118L240 150H210L186 186L150 52L112 236L84 150H0" stroke="#ff2f45" stroke-width="9" fill="none" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px rgba(255,47,69,.8))"/></svg>
<div class="abs" style="right:64px;top:735px;font:500 32px Readex;color:#9aa1ab">العقل</div><div class="abs" style="left:560px;top:775px;font:500 32px Readex;color:#ff6b7b">القلب</div>
${floor(1118, '#24272c', '#101215')}<div class="abs" style="left:96px;top:830px">${book('fz-zill', 248, '', .8)}</div>
${t(880, 'font:700 74px/1.3 Messiri;color:#fff', 'ظلّ الحقيقة', 64, 420)}${t(985, 'font:400 36px Readex;color:#b9bec6', 'رواية · إيمان بوزمارن', 64, 420)}${shop('rgba(255,255,255,.7)', 52)}`) };

// Wed story: page 27, first line
R['m-0106-story'] = { h: ST, html: doc(1080, ST, '#f7c9b6', `${noise(.14, .8)}${sig('#4a1f2b', 150)}${t(300, 'font:400 112px/1.25 Lalezar;color:#4a1f2b', 'افتح أقرب كتاب<br>إليك الآن', 84, 84)}
<svg class="abs" style="left:60px;top:640px;filter:drop-shadow(0 34px 34px rgba(90,30,30,.35))" width="960" height="680" viewBox="0 0 960 680"><path d="M480 60C360 10 170 10 20 50V640C170 600 360 600 480 650C600 600 790 600 940 640V50C790 10 600 10 480 60Z" fill="#7a2e3d"/><path d="M480 50C360 0 180 0 40 36V612C180 580 360 580 480 630C600 580 780 580 920 612V36C780 0 600 0 480 50Z" fill="#fffaf0"/><path d="M480 50V630" stroke="#dccdb5" stroke-width="5"/><g stroke="#ddd0ba" stroke-width="11" stroke-linecap="round">${[...Array(6)].map((_, i) => `<path d="M${540} ${226 + i * 62}H${i === 5 ? 700 : 860}" /><path d="M100 ${130 + i * 72}H420"/>`).join('')}</g><rect x="520" y="110" width="360" height="66" rx="12" fill="#ffd23f"/><path d="M540 143H860" stroke="#4a1f2b" stroke-width="11" stroke-linecap="round"/></svg>
<div class="abs ltr" style="left:830px;top:1180px;font:700 40px Playfair;color:#4a1f2b">27</div>
${t(1370, 'font:700 62px/1.55 Messiri;color:#4a1f2b;text-align:center', 'ماذا يقول السطر الأول<br>في الصفحة <bdi style="color:#c2263f">27</bdi>؟', 84, 84)}${t(1590, 'font:500 42px Readex;color:#4a1f2b;text-align:center', 'أرسله لنا، مع اسم الكتاب')}`) };

// Thu feed: one single line that becomes a heart
R['m-0107-feed'] = { h: F, html: doc(1080, F, '#f8dbe4', `${noise(.12, .8)}${sig('#4b1230')}
<svg class="abs" style="left:0;top:150px" width="1080" height="640" viewBox="0 0 1080 640"><path d="M1080 330H840C770 330 760 300 720 330C640 400 600 470 540 560C440 440 250 340 290 190C320 80 480 70 540 200C600 70 760 80 790 190C810 270 770 320 700 390C640 450 600 480 560 500C420 560 300 430 180 430H0" fill="none" stroke="#c2185b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="abs c" style="top:375px;font:700 50px/1.45 Messiri;color:#4b1230">أقرب<br>من حبل الوريد</div>
${floor(1120, '#eebccd', '#f6d3df')}<div class="abs" style="left:100px;top:790px">${book('fz-warid', 276, '', .35)}</div>
${t(815, 'font:400 47px/1.75 Amiri;color:#4b1230', '«هل صادفتَ في زحمة أيامك<br>أن تصطدم بحلاوة<br>القرب إلى الله؟»', 64, 440)}${t(1080, 'font:600 36px Readex;color:#8e1f4c', 'شيماء جملي', 64, 440)}
${t(1190, 'font:500 34px Readex;color:#4b1230', 'أرسلها لمن يحتاجها الليلة', 64, 440)}${shop('#4b1230', 48)}`) };

// Thu story: reader's bingo
const B = ['نمتُ والكتاب<br>على وجهي', 'بكيتُ بسبب<br>شخصية', 'اشتريتُ كتابًا<br>من أجل غلافه', 'تفويتُ محطّتي<br>وأنا أقرأ', 'أكره من<br>يطوي الصفحة', 'أعدتُ قراءة<br>كتاب مرّتين', 'خبّأتُ كتابًا<br>جديدًا عن أهلي', 'قرأتُ النهاية<br>أوّلًا', 'أهديتُ كتابًا<br>ولم أقرأه']; B[3] = 'فاتتني محطّتي<br>وأنا أقرأ';
R['m-0107-story'] = { h: ST, html: doc(1080, ST, '#123c2f', `${noise(.2, .7)}${sig('#fff', 150)}${t(300, 'font:400 140px/1.2 Lalezar;color:#ffd166;text-align:center', 'بينغو القارئ')}${t(475, 'font:400 42px Readex;color:#e6f2ec;text-align:center', 'كم خانة تشبهك؟')}
<div class="abs" style="left:70px;right:70px;top:580px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${B.map((x, i) => `<div style="height:290px;border-radius:24px;background:${i % 2 ? '#ffd166' : '#fff8ea'};color:#123c2f;display:flex;align-items:center;justify-content:center;text-align:center;font:700 39px/1.45 Messiri">${x}</div>`).join('')}</div>
${t(1540, 'font:600 42px Readex;color:#fff;text-align:center', 'ثلاث خانات على خطّ واحد؟ أنت قارئ حقيقي')}`) };

const ids = process.argv.slice(2);
await Promise.all(Object.entries(R).filter(([k]) => !ids.length || ids.includes(k)).map(([k, v]) => still({ ...v, out: OUT + k + '.jpg' }))); await end();
