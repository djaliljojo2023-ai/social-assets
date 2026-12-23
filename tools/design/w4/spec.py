# Marouchka 18-24 Dec 2026 (winter holiday 17 Dec - 3 Jan): newest 2026 releases (real shop photos from shop/new-covers -> studio/public/covers/n*.jpg)
def bk(c, title, kicker, hook=None, author=None, badge='جديد 2026', dur=4.2, accent=None):
    return dict(type='book', cover=c, photo=True, accent=accent, title=title, kicker=kicker, hook=hook, author=author, badge=badge, dur=dur)
GOLD, WINE, TEAL, PLUM, RED, BLUE = '#d8b26a', '#c0504d', '#5fb3b3', '#b07aa1', '#d9534f', '#6aa5d8'
NOV1 = [('n55.jpg', 'ويجا في المنزل المهجور', 'رواية', 'رواند شطاب'), ('n48.jpg', 'نجوت بك وخسرتك', 'رواية', 'وسام حجاج'),
        ('n35.jpg', 'شعلة', 'رواية', 'منال حضري'), ('n32.jpg', 'حين همس باسمي', 'رواية', 'شيماء مسعودي'), ('n31.jpg', 'تيفاست', 'رواية', 'ملاك عبد الحي')]
NOV2 = [('n29.jpg', 'بنت القصبة', 'رواية', 'حمزة عبد الرحمان بن عامر'), ('n27.jpg', 'الوجوم', 'رواية', 'هنية سالمكور'),
        ('nc30.jpg', 'العودة', 'رواية', 'خير الدين فليتس'), ('nc02.jpg', 'الداتورة', 'رواية', 'آية بن نوار'),
        ('n15.jpg', 'الأوتاد: حلم بالشمال', 'رواية', 'أمين بايو'), ('n14.jpg', 'إيلانثا: لم نخلق لنحب', 'رواية', 'سلسبيل مزياني')]
KHW = [('n50.jpg', 'همهمات أمام مرآة عابسة', 'خواطر', 'هاجر وسواس'), ('n34.jpg', 'ذاكرة تشبهني', 'خواطر', 'آية العياشي'),
       ('n28.jpg', 'بعض منك بين السطور', 'خواطر', 'ملك غفران شلاهبية'), ('n11.jpg', 'أنثى استثنائية', 'خواطر', 'إكرام زواقة'),
       ('nb42.jpg', 'كما خلقنا لنكون', 'نصوص', 'إكرام جغلال'), ('n26.jpg', 'الندبة', 'نصوص', 'وجدان')]
FOR = [('n01.jpg', "Ce qu'il reste de nous", 'رواية بالفرنسية', 'إكرام زيباني'), ('nb02.jpg', 'Deuil Ineffable', 'رواية بالفرنسية', 'أمال عقون'),
       ('nc39.jpg', 'Revived out of ash', 'رواية بالإنجليزية', 'Razika Bennila'), ('nb05.jpg', 'Résumé de français', 'ملخّص للبكالوريا', 'أمال عقون')]
MIX = [('n22.jpg', 'الفردانية في فلسفة جيل ليبوفتسكي', 'كتاب أكاديمي', 'عائشة مذكور'), ('n12.jpg', 'إدارة الأعمال للمبتدئين', 'تنمية بشرية', 'زاهية أنس'),
       ('n36.jpg', 'صراع الصمت', 'ديوان شعري', 'سامية حمزاوي')]
# 2026-12-23 owner: «تعيد في نفس المنشورات» -> books never featured before (shop flat fronts, fz-*)
FRESH = [('fz-3ahd.jpg', 'عهد', 'رواية', 'ردينة بوخاري'), ('fz-saa.jpg', 'ساعة قبل الموت', 'رواية', 'لينا حريشة'),
         ('fz-banafsaj.jpg', 'بنفسج الروح', 'خواطر ونصوص', 'خديجة سندس حمادوش'), ('fz-ountha.jpg', 'أنثى ثرية', 'تنمية ذاتية', 'ل.إ'),
         ('fz-youssoufi.jpg', 'قلب يوسفي', 'رواية', 'منية بومرزاق'), ('fz-ramad.jpg', 'من الرماد ولدت الأخصائية', 'تنمية ذاتية', 'خولة بوحديد')]
STEPS = ['قراءة المخطوطة', 'تدقيق لغوي وإخراج فني', 'تصميم غلاف احترافي', 'ردمك وإيداع قانوني', 'طباعة عالية الجودة', 'توزيع ومتجر إلكتروني']
SHOP = ['ادخل إلى editionsmarouchka.com/shop', 'اختر كتابك', 'أدخل عنوانك', 'ادفع عند الاستلام']
CTA = dict(type='cta', dur=3.6)
def B(t, **k): return bk(t[0], t[1], t[2], author=t[3], **k)
def grid(kicker, title, sub, L, a): return dict(type='grid', kicker=kicker, title=title, sub=sub, covers=[b[0] for b in L], accent=a)

SOON = [('ns-eyes.jpg', 'عينين الذيب', 'كتاب جديد', 'عماد زيان'), ('ns-room17.jpg', 'الغرفة 17', 'رواية', 'أميرة عليلات'),
        ('ns-eva.jpg', 'إيفا والأرواح الجريحة', 'رواية', 'فيروز بوشيبة')]
WINTER = [NOV1[1], NOV1[3], NOV2[0], NOV2[5], NOV1[2], NOV2[1]]
DARK = [NOV1[0], NOV2[3], NOV2[4], NOV1[4], NOV2[2]]
ITEMS = {
 # Fri 18: coming soon (newest: staff #قريبا posts 14-15 Dec)
 'm-1218-feed': dict(kind='carousel', scenes=[grid('قريباً من ماروشكا', 'ثلاثة إصدارات في الطريق', 'أحدث ما سيصدر عن دار ماروشكا', SOON, RED)]
    + [B(b, accent=RED, badge='قريباً') for b in SOON] + [dict(CTA, shop=False, accent=RED, line1='أيّها تنتظر أكثر؟', line2='تابعونا ليصلكم موعد الصدور')]),
 'm-1218-story': dict(kind='still', comp='MStory', scene=B(SOON[0], hook='من يفهم اللعبة لا يُخدع', accent=RED, badge='قريباً')),
 'm-1218-reel': dict(kind='reel', music=('mystery', 18), scenes=[dict(type='hook', cover='ns-room17.jpg', accent=RED, kicker='قريباً', text='ثلاثة إصدارات جديدة في الطريق… أيّها تنتظر؟', dur=3.4)]
    + [B(b, accent=RED, dur=3.0, badge='قريباً') for b in SOON] + [dict(CTA, shop=False, cover='ns-room17.jpg', accent=RED, line1='قريباً من ماروشكا', line2='تابعونا ليصلكم موعد الصدور')]),
 # Sat 19: Room 17 spotlight + winter holiday
 'm-1219-feed': dict(kind='still', comp='MFeed', scene=B(SOON[1], hook='ماذا لو استيقظت في مكان لا تعرف كيف وصلت إليه؟', accent=RED, badge='قريباً')),
 'm-1219-story': dict(kind='still', comp='MStory', scene=dict(type='quote', text='عطلة الشتاء بدأت… والكتاب أدفأ رفيق لها.', by='دار ماروشكا', accent=GOLD)),
 'm-1219-reel': dict(kind='reel', music=('warm', 19), scenes=[dict(type='hook', cover='n29.jpg', accent=GOLD, kicker='عطلة الشتاء', text='أسبوعان من العطلة… كم كتاباً ستقرأ؟', dur=3.4)]
    + [B(b, accent=GOLD, dur=2.6) for b in WINTER] + [dict(CTA, cover='n29.jpg', accent=GOLD, line1='اختر كتاب عطلتك', line2='التوصيل لكل الولايات')]),
 # Sun 20: Eva spotlight
 'm-1220-feed': dict(kind='still', comp='MFeed', scene=B(SOON[2], hook='من قال إن ألم الجرح يستمر إلى الأبد؟', accent=GOLD, badge='قريباً')),
 'm-1220-story': dict(kind='still', comp='MStory', scene=B(SOON[2], hook='قريباً من ماروشكا', accent=GOLD, badge='قريباً')),
 'm-1220-reel': dict(kind='reel', music=('warm', 20), scenes=[dict(type='hook', cover='n50.jpg', accent=PLUM, kicker='خواطر ونصوص', text='كلمات تدفئ ليالي الشتاء', dur=3.4)]
    + [B(b, accent=PLUM, dur=2.6) for b in KHW] + [dict(CTA, cover='n50.jpg', accent=PLUM, line2='التوصيل لكل الولايات')]),
 # Mon 21: winter reading list
 'm-1221-feed': dict(kind='carousel', scenes=[grid('عطلة الشتاء', 'قائمة قراءة لعطلتك', 'ست روايات من إصدارات 2026', WINTER, GOLD)]
    + [B(b, accent=GOLD) for b in WINTER] + [dict(CTA, accent=GOLD, line1='أيّها تبدأ به عطلتك؟', line2='اطلبه الآن من متجرنا')]),
 'm-1221-story': dict(kind='still', comp='MStory', scene=B(WINTER[0], hook='رواية لليالي الشتاء', accent=GOLD)),
 'm-1221-reel': dict(kind='reel', music=('mystery', 21), scenes=[dict(type='hook', cover='n55.jpg', accent=WINE, kicker='تشويق وغموض', text='روايات لا تُترك قبل الصفحة الأخيرة', dur=3.4)]
    + [B(b, accent=WINE, dur=2.6) for b in DARK] + [dict(CTA, cover='n55.jpg', accent=WINE, line2='التوصيل لكل الولايات')]),
 # Tue 22: authors
 'm-1222-feed': dict(kind='still', comp='MFeed', scene=dict(type='steps', kicker='للمؤلفين', title='العطلة فرصتك لإنهاء مخطوطتك', steps=STEPS, accent=GOLD, foot='أرسل مخطوطتك على واتساب')),
 'm-1222-story': dict(kind='still', comp='MStory', scene=dict(type='hook', cover='n32.jpg', book=True, accent=GOLD, kicker='للمؤلفين', text='مخطوطتك تستحق أن تصل إلى القرّاء', foot='أرسل مخطوطتك على واتساب')),
 'm-1222-reel': dict(kind='reel', music=('inspire', 22), scenes=[dict(type='hook', cover='n32.jpg', accent=GOLD, kicker='للمؤلفين', text='من المخطوطة… إلى رفوف القرّاء', dur=3.2),
    dict(type='grid', kicker='أحدث كتب مؤلفينا', title='هذه كانت مخطوطات', covers=['n48.jpg', 'n35.jpg', 'n27.jpg', 'n14.jpg', 'n34.jpg'], accent=GOLD, dur=3.6),
    dict(type='steps', kicker='نرافقك خطوة بخطوة', title='من الفكرة إلى الكتاب', steps=STEPS, accent=GOLD, dur=4.6),
    dict(CTA, shop=False, accent=GOLD, line1='الخطوة الأولى: رسالة واحدة', line2='راسلنا على واتساب أو عبر موقعنا')]),
 # Wed 23: other languages + thought
 'm-1223-feed': dict(kind='carousel', scenes=[grid('بالفرنسية والإنجليزية', 'نقرأ بأكثر من لغة', 'إصدارات 2026 بالفرنسية والإنجليزية', FOR, TEAL)]
    + [B(b, accent=TEAL) for b in FOR] + [dict(CTA, accent=TEAL, line1='هل تقرأ بالفرنسية أو الإنجليزية؟', line2='اطلبها الآن من متجرنا')]),
 'm-1223-story': dict(kind='still', comp='MStory', scene=B(FRESH[0], badge='من إصداراتنا', hook='حكاية حبّ ترك أثره في القلب', accent=WINE)),
 'm-1223-reel': dict(kind='reel', music=('bright', 23), scenes=[dict(type='hook', cover='n12.jpg', accent=BLUE, kicker='إصدارات متنوعة', text='فكر، أعمال، وشعر… في رفّ واحد', dur=3.2)]
    + [B(b, accent=BLUE, dur=3.0) for b in MIX] + [dict(CTA, cover='n12.jpg', accent=BLUE, line2='التوصيل لكل الولايات')]),
 # Thu 24: gift a book
 'm-1224-feed': dict(kind='still', comp='MFeed', scene=B(FRESH[1], badge='من إصداراتنا', hook='رحلة حافلة بالمخاطر… وشظايا تحمل أسرارًا', accent=GOLD)),
 'm-1224-story': dict(kind='still', comp='MStory', scene=dict(type='quote', text='أجمل هدية: عالمٌ كامل بين دفّتي كتاب.', by='دار ماروشكا', accent=WINE)),
 'm-1224-reel': dict(kind='reel', music=('bright', 24), scenes=[dict(type='hook', cover='fz-banafsaj.jpg', accent=WINE, kicker='هدية العطلة', text='ابحث عن هدية تبقى؟ أهدِ كتاباً', dur=3.2),
    dict(type='quote', text='بعض الكتب تجرحك لتوقظك، وبعضها تضمّد جراحك كمرهمٍ خفي', by='خديجة سندس حمادوش · بنفسج الروح', accent=WINE, dur=4.4)]
    + [B(b, accent=WINE, dur=2.8, badge='من إصداراتنا') for b in FRESH[2:]] + [dict(CTA, accent=WINE, line1='اختر هديتك من متجرنا', line2='التوصيل لكل الولايات')]),
}
# 2026-12-12 owner: no more photo cards. Flat FRONT covers (tools/design/w3/fronts.py -> covers/f*.jpg)
# become real 3D books; multi-book layouts are neat shelves. Spine RIGHT for Arabic, LEFT for Latin books.
LTR = {'n01.jpg', 'nb02.jpg', 'nc39.jpg', 'nb05.jpg'}
F = lambda c: 'f' + c[1:] if c and c.startswith('n') and c.endswith('.jpg') else c
for v in ITEMS.values():
    for s in ([v['scene']] if 'scene' in v else v['scenes']):
        if s.get('type') == 'book': s['photo'] = False; s['ltr'] = s['cover'] in LTR
        if s.get('type') == 'grid': s['type'] = 'shelf'; s['ltr'] = [c in LTR for c in s['covers']]
        if 'cover' in s: s['cover'] = F(s['cover'])
        if 'covers' in s: s['covers'] = [F(c) for c in s['covers']]
# 2026-12-13 design review: every book keeps its cover's real proportions (no crop of title/author names).
from PIL import Image as _I
_R = lambda c: round(_I.open(f'studio/public/covers/{c}').size[1] / _I.open(f'studio/public/covers/{c}').size[0], 3)
for v in ITEMS.values():
    for s in ([v['scene']] if 'scene' in v else v['scenes']):
        if s.get('cover') and s.get('type') in ('book', 'hook'): s['ratio'] = _R(s['cover']); s.setdefault('ltr', s['cover'][1:] in {c[1:] for c in LTR})
        if s.get('type') == 'shelf': s['ratios'] = [_R(c) for c in s['covers']]
for v in ITEMS.values():
    for s in ([v['scene']] if 'scene' in v else v['scenes']):
        for k in [k for k, x in s.items() if x is None]: del s[k]
# 2026-12-16 owner-approved mockup model: the owner's photographed book with each FRONT cover swapped in
# (tools/design/mock/mockbook.py), on the walnut shelf. Arabic books only; academic books get white pages.
import os as _os, sys as _sys
_R = _os.path.abspath(_os.path.join(_os.path.dirname(__file__), '../../..'))
_sys.path.insert(0, _os.path.join(_R, 'tools/design/mock'))
WHITE = {'f22.jpg', 'f12.jpg', 'fb05.jpg'}
def _mock(c):
    out = _os.path.join(_R, 'studio/public/mock', c.replace('.jpg', '.png'))
    if not _os.path.exists(out):
        import mockbook; _os.makedirs(_os.path.dirname(out), exist_ok=True)
        mockbook.make(_os.path.join(_R, 'studio/public/covers', c), out, 'white' if c in WHITE else 'cream')
    return _os.path.basename(out)
for v in ITEMS.values():
    for s in ([v['scene']] if 'scene' in v else v['scenes']):
        if s.get('type') == 'book' and not s.get('ltr') and s['cover'].startswith('f'): s['mock'] = _mock(s['cover'])
# coming-soon books are not in the shop yet: no "available now" footer on their shelf
ITEMS['m-1218-feed']['scenes'][0]['foot'] = ''
# 2026-12-19 owner: «الصور جميعها داكنة، نوّع قليلاً بين الداكن والفاتح» -> about half the posts use the light paper look.
LIGHT = ['m-1220-feed', 'm-1220-reel', 'm-1221-feed', 'm-1222-feed', 'm-1222-reel', 'm-1223-story', 'm-1223-reel', 'm-1224-feed']
for _id in LIGHT:
    v = ITEMS[_id]
    for s in ([v['scene']] if 'scene' in v else v['scenes']): s['light'] = True
