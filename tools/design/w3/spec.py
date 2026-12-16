# Marouchka 11-17 Dec 2026: newest 2026 releases (real shop photos from shop/new-covers -> studio/public/covers/n*.jpg)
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
STEPS = ['قراءة المخطوطة', 'تدقيق لغوي وإخراج فني', 'تصميم غلاف احترافي', 'ردمك وإيداع قانوني', 'طباعة عالية الجودة', 'توزيع ومتجر إلكتروني']
SHOP = ['ادخل إلى editionsmarouchka.com/shop', 'اختر كتابك', 'أدخل عنوانك', 'ادفع عند الاستلام']
CTA = dict(type='cta', dur=3.6)
def B(t, **k): return bk(t[0], t[1], t[2], author=t[3], **k)
def grid(kicker, title, sub, L, a): return dict(type='grid', kicker=kicker, title=title, sub=sub, covers=[b[0] for b in L], accent=a)

ITEMS = {
 # Fri 11: newest novels
 'm-1211-feed': dict(kind='carousel', scenes=[grid('جديد ماروشكا 2026', 'روايات وصلت حديثاً', 'خمس روايات جديدة بأقلام جزائرية', NOV1, GOLD)]
    + [B(b, accent=GOLD) for b in NOV1] + [dict(CTA, accent=GOLD, line1='أيّها ستقرأ أولاً؟', line2='اطلبها الآن من متجرنا')]),
 'm-1211-story': dict(kind='still', comp='MStory', scene=B(NOV1[0], hook='أحدث إصداراتنا', accent=GOLD)),
 'm-1211-reel': dict(kind='reel', music=('mystery', 11), scenes=[dict(type='hook', cover='n55.jpg', accent=GOLD, kicker='جديد 2026', text='خمس روايات جديدة… أيّها تختار؟', dur=3.2)]
    + [B(b, accent=GOLD, dur=2.8) for b in NOV1] + [dict(CTA, cover='n55.jpg', accent=GOLD, line2='التوصيل لكل الولايات')]),
 # Sat 12: khawater
 'm-1212-feed': dict(kind='carousel', scenes=[grid('خواطر ونصوص', 'كلمات تشبهك', 'ستة إصدارات جديدة من الخواطر والنصوص', KHW, PLUM)]
    + [B(b, accent=PLUM) for b in KHW] + [dict(CTA, accent=PLUM, line1='أيّ عنوان لمس قلبك؟', line2='اطلبه الآن من متجرنا')]),
 'm-1212-story': dict(kind='still', comp='MStory', scene=dict(type='quote', text='اقرأ كي تعيش أكثر من حياة، وتسافر دون أن تغادر مكانك.', by='دار ماروشكا', accent=PLUM)),
 'm-1212-reel': dict(kind='reel', music=('warm', 12), scenes=[dict(type='hook', cover='n50.jpg', accent=PLUM, kicker='خواطر ونصوص', text='بعض الكتب تقرؤك قبل أن تقرأها', dur=3.2)]
    + [B(b, accent=PLUM, dur=2.6) for b in KHW] + [dict(CTA, cover='n50.jpg', accent=PLUM, line2='التوصيل لكل الولايات')]),
 # Sun 13: French / English
 'm-1213-feed': dict(kind='carousel', scenes=[grid('بالفرنسية والإنجليزية', 'نقرأ بأكثر من لغة', 'إصدارات 2026 بالفرنسية والإنجليزية', FOR, TEAL)]
    + [B(b, accent=TEAL) for b in FOR] + [dict(CTA, accent=TEAL, line1='هل تقرأ بالفرنسية أو الإنجليزية؟', line2='اطلبها الآن من متجرنا')]),
 'm-1213-story': dict(kind='still', comp='MStory', scene=B(FOR[2], hook='Revived out of ash', accent=TEAL)),
 'm-1213-reel': dict(kind='reel', music=('inspire', 13), scenes=[dict(type='hook', cover='n01.jpg', accent=TEAL, kicker='فرنسية · إنجليزية', text='إصدارات بالفرنسية والإنجليزية', dur=3.2)]
    + [B(b, accent=TEAL, dur=3.0) for b in FOR] + [dict(CTA, cover='n01.jpg', accent=TEAL, line2='التوصيل لكل الولايات')]),
 # Mon 14: more novels
 'm-1214-feed': dict(kind='carousel', scenes=[grid('روايات 2026', 'رفّ الروايات الجديد', 'ست روايات جديدة تنتظرك', NOV2, WINE)]
    + [B(b, accent=WINE) for b in NOV2] + [dict(CTA, accent=WINE, line1='أيّها تضيف إلى مكتبتك؟', line2='اطلبها الآن من متجرنا')]),
 'm-1214-story': dict(kind='still', comp='MStory', scene=B(NOV2[0], hook='رواية جديدة', accent=WINE)),
 'm-1214-reel': dict(kind='reel', music=('mystery', 14), scenes=[dict(type='hook', cover='n29.jpg', accent=WINE, kicker='روايات 2026', text='ست روايات… ست حكايات جديدة', dur=3.2)]
    + [B(b, accent=WINE, dur=2.6) for b in NOV2] + [dict(CTA, cover='n29.jpg', accent=WINE, line2='التوصيل لكل الولايات')]),
 # Tue 15: authors
 'm-1215-feed': dict(kind='still', comp='MFeed', scene=dict(type='steps', kicker='للمؤلفين', title='كتابك القادم يبدأ برسالة', steps=STEPS, accent=GOLD, foot='أرسل مخطوطتك على واتساب')),
 'm-1215-story': dict(kind='still', comp='MStory', scene=dict(type='hook', cover='nb42.jpg', book=True, accent=GOLD, kicker='للمؤلفين', text='مخطوطتك تستحق أن تصل إلى القرّاء', foot='أرسل مخطوطتك على واتساب')),
 'm-1215-reel': dict(kind='reel', music=('inspire', 15), scenes=[dict(type='hook', cover='nb42.jpg', accent=GOLD, kicker='للمؤلفين', text='من المخطوطة… إلى رفوف القرّاء', dur=3.2),
    dict(type='grid', kicker='أحدث كتب مؤلفينا', title='هذه كانت مخطوطات', covers=['n32.jpg', 'n29.jpg', 'n26.jpg', 'n15.jpg', 'n11.jpg'], accent=GOLD, dur=3.6),
    dict(type='steps', kicker='نرافقك خطوة بخطوة', title='من الفكرة إلى الكتاب', steps=STEPS, accent=GOLD, dur=4.6),
    dict(CTA, shop=False, accent=GOLD, line1='الخطوة الأولى: رسالة واحدة', line2='راسلنا على واتساب أو عبر موقعنا')]),
 # Wed 16: academic / business / poetry
 'm-1216-feed': dict(kind='carousel', scenes=[grid('فكر · أعمال · شعر', 'لكل قارئ كتابه', 'إصدارات 2026 متنوعة', MIX, BLUE)]
    + [B(b, accent=BLUE) for b in MIX] + [dict(CTA, accent=BLUE, line1='اختر كتابك', line2='اطلبه الآن من متجرنا')]),
 'm-1216-story': dict(kind='still', comp='MStory', scene=B(MIX[1], hook='دليلك إلى عالم الأعمال', accent=BLUE)),
 'm-1216-reel': dict(kind='reel', music=('bright', 16), scenes=[dict(type='hook', cover='n12.jpg', accent=BLUE, kicker='إصدارات متنوعة', text='فكر، أعمال، وشعر… في رفّ واحد', dur=3.2)]
    + [B(b, accent=BLUE, dur=3.2) for b in MIX] + [dict(CTA, cover='n12.jpg', accent=BLUE, line2='التوصيل لكل الولايات')]),
 # Thu 17: new store
 'm-1217-feed': dict(kind='still', comp='MFeed', scene=dict(type='steps', kicker='متجرنا الجديد', title='اطلب كتابك في 4 خطوات', steps=SHOP, accent=GOLD, foot='أو اطلبه على واتساب')),
 'm-1217-story': dict(kind='still', comp='MStory', scene=dict(type='steps', kicker='متجرنا الجديد', title='اطلب كتابك في 4 خطوات', steps=SHOP, accent=GOLD, foot='أو اطلبه على واتساب')),
 'm-1217-reel': dict(kind='reel', music=('bright', 17), scenes=[dict(type='hook', cover='n55.jpg', accent=GOLD, kicker='متجرنا الجديد', text='كل كتب ماروشكا في مكان واحد', dur=3.2),
    dict(type='grid', kicker='editionsmarouchka.com', title='تصفّح الجديد', covers=['n55.jpg', 'n01.jpg', 'n50.jpg', 'n29.jpg', 'n12.jpg'], accent=GOLD, dur=3.6),
    dict(type='steps', kicker='سهل وسريع', title='اطلب كتابك في 4 خطوات', steps=SHOP, accent=GOLD, dur=4.4),
    dict(CTA, accent=GOLD, line1='متجرنا الجديد', line2='التوصيل لكل الولايات')]),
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
