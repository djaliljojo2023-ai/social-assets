import { floor, doc, sig, book, front, noise, still, end, A } from './kit.mjs';
const OUT = process.env.OUT || '../../posts/2026-12-w5m/'; const F = 1350, ST = 1920; const R = {};
const pill = (t, bg, c, s = 30, css = '') => `<span style="display:inline-block;background:${bg};color:${c};font:600 ${s}px Readex;padding:${s * .36}px ${s}px;border-radius:99px;${css}">${t}</span>`;
const shop = (ink, y = 54, t = 'اطلبه من المتجر') => `<div class="abs c" style="bottom:${y}px;font:500 28px Readex;color:${ink}">${t} · <bdi>editionsmarouchka.com/shop</bdi></div>`;

// Fri feed: al-Mihrab, coming soon. The cover's arch becomes the doorway of the whole poster.
R['m-1225-feed'] = { h: F, html: doc(1080, F, '#efe3cf', `${noise(.16, .7)}
${sig('#2b2118')}
<svg class="abs" style="inset:0" width="1080" height="1350"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d3b44"/><stop offset="1" stop-color="#071d22"/></linearGradient></defs>
<path d="M150 1350V640C150 420 380 330 540 190C700 330 930 420 930 640V1350Z" fill="url(#g)"/>
<path d="M176 1350V650C176 446 396 358 540 232C684 358 904 446 904 650V1350" fill="none" stroke="#5cc3c9" stroke-width="4"/><path d="M196 1350V656C196 462 410 376 540 262C670 376 884 462 884 656V1350" fill="none" stroke="#c89a4b" stroke-width="2"/></svg>
<div class="abs" style="left:240px;right:240px;top:420px;height:700px;background:radial-gradient(closest-side,rgba(240,196,120,.42),transparent)"></div>
<div class="abs c" style="top:356px;">${pill('قريبًا', '#c89a4b', '#1b1409', 30)}</div>
<div class="abs" style="left:362px;top:440px">${book('fs-mihrab', 356, '', .7)}</div>
<div class="abs c" style="top:1010px;font:700 112px/1.2 Messiri;color:#f6ead2">المحراب</div>
<div class="abs c" style="top:1175px;font:500 34px Readex;color:#9fd6d8">رواية · محمد عز الدين قرادشي</div>
<div class="abs c" style="top:1258px;font:400 32px Amiri;color:#e8d9ba">هي الحياة… وهي المحراب.</div>`) };

// Fri story: "die empty" – words poured out of a glass until it is empty
R['m-1225-story'] = { h: ST, html: doc(1080, ST, '#f3f6e9', `${noise(.1, .9)}${sig('#22361a', 150)}
<div class="abs" style="top:330px;right:80px;left:80px;font:700 150px/1.2 Messiri;color:#2f6b1f">مُت<br>فارغًا!</div>
<div class="abs" style="top:745px;right:84px;width:900px;font:400 44px/1.6 Readex;color:#22361a">فارغًا من كل الخير الذي بداخلك:<br><b style="font-weight:600">سلّمه قبل أن ترحل.</b></div>
${[['فكرة؟', 'نفّذها'], ['عِلم؟', 'بلّغه'], ['هدف؟', 'حقّقه'], ['حبّ؟', 'انشره']].map(([a, b], i) => `<div class="abs" style="right:84px;width:470px;top:${960 + i * 128}px;border-top:3px solid rgba(47,107,31,.28);padding-top:22px;display:flex;justify-content:space-between;font:600 50px Readex;color:#22361a"><span style="opacity:${.95}">${a}</span><span style="color:#5a9a1f">${b}</span></div>`).join('')}
<div class="abs" style="left:70px;top:985px">${book('fz-lillah', 380, '', .35)}</div>
<div class="abs" style="top:1590px;right:84px;left:84px;font:500 36px Readex;color:#22361a">من كتاب «عشها لله تحلو الحياة» · مردوب محمد</div>`) };

// Sat feed: forgotten-word quiz, drawn as a measuring ruler
const tick = [...Array(41)].map((_, i) => `<rect x="${60 + i * 24}" y="0" width="${i % 5 ? 3 : 5}" height="${i % 5 ? 34 : 62}" fill="#16324a"/>`).join('');
R['m-1226-feed'] = { h: F, html: doc(1080, F, '#ffd23f', `${noise(.1, .9)}${sig('#16324a')}
<div class="abs" style="top:190px;right:64px">${pill('كلمة نسيناها', '#16324a', '#ffd23f', 32)}</div>
<div class="abs" style="top:290px;right:64px;left:64px;font:400 92px/1.28 Lalezar;color:#16324a">ما اسم المسافة بين طرف الإبهام وطرف السبّابة؟</div>
<svg class="abs" style="left:0;top:690px" width="1080" height="190"><rect x="36" y="0" width="1010" height="150" rx="10" fill="#fff3c4"/>${tick}</svg>
<div class="abs" style="top:648px;left:204px;width:360px;height:26px;border:6px solid #e4572e;border-bottom:none"></div><div class="abs" style="top:560px;left:204px;width:360px;text-align:center;font:400 84px Lalezar;color:#e4572e">؟</div>
<div class="abs" style="top:896px;right:64px;left:64px;display:flex;gap:24px">${[['أ', 'الشِّبر'], ['ب', 'الفِتر'], ['ج', 'الباع']].map(([l, t]) => `<div style="flex:1;background:#16324a;color:#fff;border-radius:22px;padding:22px 0 26px;text-align:center;font:400 62px Lalezar"><span style="color:#ffd23f;font-size:44px">${l}</span><br>${t}</div>`).join('')}</div>
<div class="abs c" style="top:1176px;font:600 40px Readex;color:#16324a">اكتب جوابك في التعليقات</div><div class="abs c" style="top:1245px;font:400 30px Readex;color:#16324a">والحلّ في الستوري الليلة على الثامنة</div>`) };

// Sat story: the answer, three lengths to scale
const bar = (y, w, t, d, c) => `<div class="abs" style="right:80px;top:${y}px;width:${w}px;height:96px;background:${c};border-radius:12px"></div><div class="abs" style="right:80px;top:${y - 84}px;font:400 66px Lalezar;color:#16324a">${t}</div><div class="abs" style="right:80px;top:${y + 110}px;font:400 34px Readex;color:#16324a">${d}</div>`;
R['m-1226-story'] = { h: ST, html: doc(1080, ST, '#ffd23f', `${noise(.1, .9)}${sig('#16324a', 150)}
<div class="abs" style="top:290px;right:80px;font:400 64px Lalezar;color:#16324a">الجواب:</div><div class="abs" style="top:340px;right:80px;font:400 230px/1.15 Lalezar;color:#e4572e">الفِتر</div>
${bar(740, 270, 'الفِتر', 'بين طرف الإبهام وطرف السبّابة', '#e4572e')}${bar(1020, 380, 'الشِّبر', 'بين طرف الإبهام وطرف الخنصر', '#16324a')}
<div class="abs" style="right:80px;left:0;top:1300px;height:96px;background:linear-gradient(270deg,#16324a 60%,rgba(22,50,74,.0));border-radius:0 12px 12px 0"></div><div class="abs" style="right:80px;top:1216px;font:400 66px Lalezar;color:#16324a">الباع</div><div class="abs" style="right:80px;top:1410px;font:400 34px Readex;color:#16324a">بين الكفّين والذراعان مبسوطتان</div>
<div class="abs" style="left:80px;top:640px">${book('fz-lisan', 330, '', .35)}</div>
<div class="abs" style="top:1520px;right:80px;left:80px;font:600 38px/1.6 Readex;color:#16324a">كلمات أخرى نادرة في كتاب<br>«ما جهلنا من لساننا العربي» · أ. عبد الباقي بعطوش</div>`) };

// Sun feed: Nazak, a visitor's identity card
R['m-1227-feed'] = { h: F, html: doc(1080, F, '#1a0b08', `<div class="abs" style="left:-160px;right:-160px;top:-560px;height:1080px;border-radius:50%;background:radial-gradient(circle at 60% 78%,#ff9a5a,#c33d1c 45%,#5a150b 78%);box-shadow:0 0 160px rgba(255,110,50,.55)"></div>
${[...Array(60)].map((_, i) => `<div class="abs" style="left:${(i * 197) % 1080}px;top:${560 + (i * 331) % 790}px;width:${2 + i % 3}px;height:${2 + i % 3}px;border-radius:9px;background:#fff;opacity:${.25 + (i % 5) * .13}"></div>`).join('')}${noise(.3, .8, 'overlay')}${sig('#fff')}
<div class="abs" style="top:170px;right:64px;left:64px;font:400 104px/1.15 Marhey;font-weight:700;color:#fff;text-shadow:0 6px 30px rgba(90,20,10,.6)">زائرٌ جديد<br>بينكم</div>
<div class="abs" style="top:500px;left:64px;right:64px;height:640px;background:#f5efe3;border-radius:34px;transform:rotate(-2deg);box-shadow:0 40px 80px rgba(0,0,0,.6);overflow:hidden"><div style="background:#c33d1c;color:#fff;padding:22px 40px;display:flex;justify-content:space-between;font:700 34px Readex"><span>بطاقة تعريف</span><span class="ltr" style="font-family:VT;font-size:42px;letter-spacing:4px">VISITOR</span></div>
<div class="abs" style="left:46px;top:126px">${book('fz-baynakom', 310, '', .3)}</div>
<div class="abs" style="right:44px;top:126px;width:540px;font:400 32px/1.35 Readex;color:#2a1712">${[['الاسم', 'نزك'], ['الصفة', 'زائر فضائي… وروحٌ تائهة'], ['سبب الزيارة', 'البحث عن معنى جديد للوجود'], ['محلّ الانتماء', 'ليس مجرّد مكان']].map(([a, b]) => `<div style="border-bottom:2px dashed #cdbfa8;padding:0 0 15px;margin-bottom:15px"><span style="color:#a3563f;font-size:25px">${a}</span><br><b style="font-weight:600;font-size:35px">${b}</b></div>`).join('')}</div></div>
<div class="abs c" style="top:1186px;font:600 38px Readex;color:#fff">«أنا بينكم» · إشراق بوداود</div>${shop('rgba(255,255,255,.8)', 50)}`) };

// Sun story: fill in the blank
R['m-1227-story'] = { h: ST, html: doc(1080, ST, '#f7f3ea', `<div class="abs" style="inset:0;background:repeating-linear-gradient(180deg,transparent 0 108px,#c9d6e6 108px 111px);background-position:0 40px"></div><div class="abs" style="right:150px;top:0;bottom:0;width:4px;background:#e59a9a"></div>${noise(.12, .9)}${sig('#1c2b4a', 150)}
<div class="abs" style="top:420px;right:190px;font:400 60px Readex;color:#7a8398">أكمل الجملة:</div>
<div class="abs" style="top:530px;right:190px;left:80px;font:400 190px/1.25 Lalezar;color:#1c2b4a">أقرأ<br>لأنّني</div>
<div class="abs" style="top:1090px;right:190px;left:90px;height:0;border-bottom:10px dotted #c0392b"></div><div class="abs" style="top:1200px;right:190px;left:90px;height:0;border-bottom:10px dotted #c0392b"></div>
<svg class="abs" style="left:70px;top:880px;transform:rotate(-38deg)" width="330" height="60"><rect x="50" y="8" width="230" height="44" fill="#f2b32c"/><rect x="50" y="8" width="230" height="14" fill="#ffd169"/><path d="M50 8L0 30L50 52Z" fill="#f3d9b1"/><path d="M16 23L0 30L16 37Z" fill="#222"/><rect x="280" y="8" width="22" height="44" fill="#b8bfca"/><rect x="302" y="8" width="26" height="44" rx="8" fill="#e58a8a"/></svg>
<div class="abs" style="top:1370px;right:190px;left:80px;font:600 46px/1.6 Readex;color:#1c2b4a">أرسل لنا تكملتك في رسالة،<br>أو شارك الستوري مع صديق قارئ</div>`) };

// Mon feed: 20 doses = a blister pack of 20 pills
R['m-1228-feed'] = { h: F, html: doc(1080, F, '#e9eef0', `${noise(.08, .9)}${sig('#141414')}
<div class="abs" style="top:176px;right:64px;font:400 150px/1 Lalezar;color:#d3171e"><bdi>20</bdi> جرعة</div><div class="abs" style="top:330px;right:64px;font:400 84px/1.1 Lalezar;color:#141414">لترميم الذات</div>
<div class="abs" style="left:64px;top:480px;width:560px;height:690px;border-radius:36px;background:linear-gradient(135deg,#dfe5e8,#b9c3c8 45%,#eef2f3);box-shadow:0 34px 60px -14px rgba(20,30,40,.45),inset 0 0 0 3px #fff;display:grid;grid-template-columns:repeat(4,1fr);gap:20px 18px;padding:34px 30px;transform:rotate(-3deg)">${[...Array(20)].map((_, i) => i === 6 ? `<div style="width:62px;margin:auto;height:100%;border-radius:60px;background:#8d989e;box-shadow:inset 0 8px 14px rgba(0,0,0,.5)"></div>` : `<div style="width:62px;margin:auto;height:100%;border-radius:60px;background:linear-gradient(180deg,#d3171e 50%,#fff 50%);box-shadow:inset 0 -8px 14px rgba(0,0,0,.18),inset 10px 0 12px rgba(255,255,255,.45),0 5px 10px rgba(0,0,0,.25)"></div>`).join('')}</div>
<div class="abs" style="right:44px;top:852px;width:390px;height:92px;background:linear-gradient(180deg,#d3dade,#f6f8f9);clip-path:polygon(5% 0,95% 0,100% 100%,0 100%)"></div><div class="abs" style="right:70px;top:480px;clip-path:polygon(-14px -50px,-14px 372px,-34px 464px,356px 464px,336px 372px,336px -50px)">${book('fz-20', 330, '', .4)}</div>
<div class="abs" style="right:44px;top:944px;width:390px;background:#fff;border-radius:0 0 14px 14px;padding:22px 30px 26px;font:500 27px/1.7 Readex;color:#141414;box-shadow:0 14px 30px rgba(20,30,40,.14)"><b style="color:#d3171e;font-weight:700">من الكتاب</b><br>شخصيتك مسؤوليتك، فاصنعها قوية شامخة.</div>
<div class="abs c" style="top:1210px;font:600 34px Readex;color:#141414">جغلال إكرام</div>${shop('#4b5358', 50)}`) };

// Mon story: 23:09 – the title is the clock
R['m-1228-story'] = { h: ST, html: doc(1080, ST, '#06090f', `<div class="abs" style="left:-100px;right:-100px;top:420px;height:760px;background:radial-gradient(closest-side,rgba(80,170,255,.20),transparent)"></div>${sig('#dfe9f5', 150)}
<div class="abs c ltr" style="top:480px;font:400 520px/1 VT;color:#9fd2ff;text-shadow:0 0 50px rgba(90,170,255,.75);letter-spacing:-14px">23:09</div>
<div class="abs c" style="top:1010px;font:400 64px/1.6 Amiri;color:#eaf2fb">على الإنسان أن يكون حنونًا<br>على نفسه كل يوم.</div>
${floor(1562, '#1b2738', '#0a0f18')}<div class="abs" style="left:110px;top:1290px">${book('fz-2309', 250, '', .8)}</div>
<div class="abs" style="right:110px;top:1325px;width:560px;font:400 38px/1.6 Readex;color:#bcd0e6"><b style="font:700 56px Messiri;color:#fff"><bdi>23:09</bdi></b><br>أزرو مهى<br>68 خاطرة في ثلاثة فصول</div>`) };

// Tue feed: Good evening, humans… I am Gaza
R['m-1229-feed'] = { h: F, html: doc(1080, F, '#f4f0e6', `${noise(.2, .6)}
<svg class="abs" style="left:0;top:0" width="1080" height="1350"><path d="M0 0L420 675L0 1350Z" fill="#b3202a"/><rect x="0" y="0" width="1080" height="0"/></svg><div class="abs" style="left:0;top:0;width:1080px;height:26px;background:#141414"></div>${floor(1066, '#1a6236', '#1f7440')}${noise(.18, .5)}
<div class="abs" style="top:64px;right:60px;display:flex;align-items:center;gap:16px;color:#141414"><img src="${A('../../studio/public/logo-m.png')}" style="width:70px;background:#fff;border-radius:14px;padding:9px"><span style="font:700 30px Messiri">دار ماروشكا</span></div>
<div class="abs" style="top:210px;right:60px;font:700 104px/1.3 Messiri;color:#141414;text-align:right">مساء الخير<br>يا بشر…<br><span style="color:#b3202a;font-size:164px;line-height:1.25">أنا غزّة</span></div>
<div class="abs" style="top:775px;right:60px;width:580px;font:400 37px/1.75 Amiri;color:#2a2a2a">أنا طفلة أحبّت الحياة… وأوجعتها ضرباتها.<br>أنا امرأة، رأت تناقضات الزمان…<br>فسمت بمبادئها.<br>أنا قلب عشق وطنه.</div>
<div class="abs" style="left:64px;top:650px">${book('fz-ghaza', 350, '', .5)}</div>
<div class="abs" style="bottom:92px;right:60px;font:600 36px Readex;color:#fff">ديوان شعر · قادم فاطمة</div>`) };

// Tue story: BAC advice as a marked exam paper
R['m-1229-story'] = { h: ST, html: doc(1080, ST, '#2f7fc4', `${noise(.12, .8)}${sig('#fff', 150)}
<div class="abs" style="top:310px;left:70px;right:70px;height:1000px;background:#fff;transform:rotate(-2deg);box-shadow:0 40px 70px rgba(10,30,60,.45);background-image:repeating-linear-gradient(180deg,transparent 0 74px,#dce8f5 74px 77px)">
<div class="abs" style="top:40px;right:50px;font:600 36px Readex;color:#333">المادة: كل المواد<br>الشعبة: كل الشعب</div>
<div class="abs" style="top:34px;left:50px;width:200px;height:200px;border:9px solid #e0222b;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 64px Messiri;color:#e0222b;transform:rotate(-10deg)"><bdi>؟/20</bdi></div>
<div class="abs" style="top:270px;right:50px;font:700 78px/1.4 Messiri;color:#16324a">ماذا لو سألتَ<br>من عاش البكالوريا<br><span style="color:#e0222b">3 مرّات؟</span></div>
<div class="abs" style="top:690px;right:50px;width:480px;font:700 44px/1.7 Marhey;color:#e0222b;transform:rotate(-2deg)">خلاصة تجربته، ونصائح متفوقين، في كتاب واحد.</div></div>
${floor(1338, '#1f5c94', '#2a72b3')}<div class="abs" style="left:110px;top:930px">${book('fz-bac', 350, '', .5)}</div>
<div class="abs c" style="top:1480px;font:700 58px Messiri;color:#fff">نصائح البكالوريا</div><div class="abs c" style="top:1570px;font:400 38px Readex;color:#e2f0ff">حكيم سحنين</div>`) };

// Wed feed: Echoes of deceit – a typed interrogation record
R['m-1230-feed'] = { h: F, html: doc(1080, F, '#17120f', `<div class="abs" style="left:120px;top:-240px;width:900px;height:900px;background:radial-gradient(closest-side,rgba(255,210,130,.35),transparent)"></div>${sig('#f3e6cf')}
<div class="abs" style="top:190px;left:80px;width:800px;height:900px;background:#efe2c4;transform:rotate(1.6deg);box-shadow:0 40px 80px rgba(0,0,0,.7)">${noise(.25, .5)}
<div class="abs ltr" style="top:46px;left:54px;right:54px;font:400 34px/1.55 Elite;color:#2a1d12;text-align:left"><div style="border-bottom:3px solid #2a1d12;padding-bottom:12px;margin-bottom:26px;display:flex;justify-content:space-between"><span>INTERVIEW RECORD</span><span>p. 1</span></div>
<b style="color:#7d1a1a">OFFICER:</b> When did you last see your ex-wife and daughter?<br><br><b style="color:#7d1a1a">RAMINE:</b> A long time ago. She wouldn’t let me in when I went home.<br><br><b style="color:#7d1a1a">OFFICER:</b> Why was that?<br><br><b style="color:#7d1a1a">RAMINE:</b> <span style="background:#1a120b;color:#1a120b">xxxxxxxxxxxxxxxxx</span><br><span style="background:#1a120b;color:#1a120b">xxxxxxxxxx</span></div>
<div class="abs ltr" style="left:60px;bottom:52px;border:8px solid #b3202a;color:#b3202a;font:400 62px Elite;padding:10px 26px 0;transform:rotate(-9deg);opacity:.85">LIAR?</div></div>
<div class="abs" style="right:70px;top:720px;transform:rotate(-4deg)">${front('fz-echoes', 300)}</div>
<div class="abs c" style="top:1190px;font:700 44px Playfair;color:#f3e6cf"><bdi>Echoes of Deceit · Marie Myriam</bdi></div>${shop('rgba(243,230,207,.75)', 50, 'رواية بالإنجليزية')}`) };

// Wed story: winter writes on the fogged window
R['m-1230-story'] = { h: ST, html: doc(1080, ST, '#5f7486', `<div class="abs" style="inset:0;background:radial-gradient(circle at 30% 70%,#e9b36b 0,rgba(233,179,107,0) 26%),radial-gradient(circle at 78% 62%,#f0c98a 0,rgba(240,201,138,0) 18%),linear-gradient(180deg,#3d5266,#7f94a3 60%,#4b5d6b);filter:blur(16px)"></div><div class="abs" style="inset:0;background:rgba(214,226,234,.36)"></div>${noise(.16, .9, 'overlay')}
${[...Array(70)].map((_, i) => { const w = 5 + (i * 7) % 13; return `<div class="abs" style="left:${(i * 173) % 1080}px;top:${(i * 389) % 1920}px;width:${w}px;height:${w * (i % 6 ? 1.2 : 9)}px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.6));box-shadow:0 2px 3px rgba(20,40,60,.35)"></div>`; }).join('')}
<div class="abs" style="left:0;right:0;top:0;bottom:0;border:44px solid #2b2019;box-shadow:inset 0 0 40px rgba(0,0,0,.6)"></div><div class="abs" style="left:0;right:0;top:1180px;height:34px;background:#2b2019"></div>${sig('#fff', 150)}
<div class="abs c" style="top:400px;font:700 220px/1.3 Marhey;color:rgba(38,58,76,.86);text-shadow:0 0 10px rgba(255,255,255,.75),0 3px 2px rgba(255,255,255,.4)">الشتاء<br>يكتب</div>
${floor(1590, '#6b4a33', '#3a271b')}<div class="abs" style="left:110px;top:1250px">${book('fz-chita', 290, '', .6)}</div>
<div class="abs" style="right:110px;top:1310px;width:500px;font:600 44px/1.6 Readex;color:#fff;text-shadow:0 2px 14px rgba(20,35,50,.8)">وأنت، ماذا تكتب<br>على زجاج نافذتك؟<br><span style="font:400 33px Readex">كتاب جامع بإشراف براهيم فريد</span></div>`) };

// Thu feed: 2027 reading tracker to save
const M = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']; const col = ['#c0392b', '#e08e2b', '#2f7f6d', '#2d5d8a', '#7a3b69', '#b5651d'];
R['m-1231-feed'] = { h: F, html: doc(1080, F, '#fbf6ea', `${noise(.1, .9)}${sig('#231a12')}
<div class="abs" style="top:176px;right:64px;font:400 112px/1.1 Lalezar;color:#231a12">قراءاتي في <bdi style="color:#c0392b">2027</bdi></div><div class="abs" style="top:316px;right:64px;font:400 34px Readex;color:#6a5c4c">كتاب واحد كل شهر. احفظ الصورة واكتب عناوينك.</div>
<div class="abs" style="top:410px;left:64px;right:64px;display:grid;grid-template-columns:repeat(4,1fr);gap:28px 26px">${M.map((m, i) => `<div style="height:238px;border-radius:5px 12px 12px 5px;background:#fff;border:4px solid ${col[i % 6]};border-right-width:24px;border-radius:12px 5px 5px 12px;padding:16px 16px;box-shadow:0 14px 22px -12px rgba(60,40,20,.4)"><div style="font:700 34px Messiri;color:${col[i % 6]}">${m}</div>${[0, 1, 2].map(k => `<div style="border-bottom:3px dotted #cbbfae;height:${k ? 44 : 50}px"></div>`).join('')}</div>`).join('')}</div>
<div class="abs c" style="bottom:54px;font:600 34px Readex;color:#231a12">بأيّ كتاب تبدأ جانفي؟ اكتبه لنا في التعليقات</div>`) };

// Thu story: how many books in 2026
R['m-1231-story'] = { h: ST, html: doc(1080, ST, '#7a1328', `${noise(.25, .7)}${sig('#fff', 150)}
<div class="abs" style="top:330px;right:84px;left:84px;font:400 132px/1.2 Lalezar;color:#ffe9c7">كم كتابًا قرأتَ<br>في <bdi>2026</bdi>؟</div>
${[['1–3', 'بداية جميلة', 3], ['4–9', 'قارئ وفيّ', 6], ['10–20', 'دودة كتب', 10], ['+20', 'نحتاج نصائحك!', 14]].map(([n, t, k], i) => `<div class="abs" style="top:${740 + i * 195}px;right:84px;left:84px;display:flex;align-items:flex-end;border-bottom:9px solid #4a0a17;height:150px"><div style="width:420px;align-self:center;color:#fff"><b class="ltr" style="font:700 60px Readex;color:#ffc861"><bdi>${n}</bdi></b><br><span style="font:400 36px Readex">${t}</span></div><div style="flex:1;display:flex;align-items:flex-end;gap:5px">${[...Array(k)].map((_, j) => `<div style="width:${26 + (j * 5) % 10}px;height:${92 + (j * 23) % 48}px;background:${['#ffc861', '#f3efe6', '#e4572e', '#3aa6a0', '#e8a0a8'][(j + i) % 5]};border-radius:3px;border-top:10px solid rgba(0,0,0,.18)"></div>`).join('')}</div></div>`).join('')}
<div class="abs c" style="top:1570px;font:600 44px Readex;color:#fff">أرسل لنا رقمك في رسالة</div>`) };

const ids = process.argv.slice(2);
await Promise.all(Object.entries(R).filter(([k]) => !ids.length || ids.includes(k)).map(([k, v]) => still({ ...v, out: OUT + k + '.jpg' })));
await end();
