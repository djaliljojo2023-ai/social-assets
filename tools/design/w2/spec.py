# Marouchka 7-10 Dec 2026, redesigned (modern Remotion templates, new shop editionsmarouchka.com)
import json
A = json.load(open('studio/remotion/accents.json'))
def bk(slug, title, kicker, hook=None, author=None, badge=None, dur=4.2):
    return dict(type='book', cover=slug, accent=A.get(slug), title=title, kicker=kicker, hook=hook, author=author, badge=badge, dur=dur)
NEW2 = [('lisanona-l3arabi', 'ما جهلنا من لساننا العربي', 'لغة', 'مصطلحات فصحى نادرة لأشياء نستعملها كل يوم.', 'عبد الباقي بعطوش'),
        ('9alb-youssoufi', 'قلب يوسفي', 'خواطر', 'في كل بيت دافئ بطل عظيم… بطل له قلب يوسفي.', 'منية بومرزاق'),
        ('banafsadj-elroh', 'بنفسج الروح', 'خواطر', 'الكتاب ليس جماداً، بل روح تعبر إليك.', 'خديجة سندس حمادوش'),
        ('minasifr-ilaal3adala', 'من الصفر إلى العدالة', 'رواية', 'ليان لم تولد قوية… بدأت من نقطة خالية إلا من الخذلان.', 'نشوى حنكة'),
        ('ounthatharya', 'أنثى ثرية', 'تنمية ذاتية', 'ثراء الفكر والروح والثقة بالنفس قبل المال والمظاهر.', None)]
ANA = [('anarchy1', 'جريمة الغرفة المغلقة', 'أنارشي · الجزء 1', 'جثة أستاذ في غرفة مغلقة… وقاتل لم يترك أي أثر.'),
       ('anarchy2', 'لغز ديفالي', 'أنارشي · الجزء 2', 'حفلة فخمة، وغائب وحيد يُعثر عليه مقتولاً في الليلة نفسها.'),
       ('anarchy3', 'سفاح العاصمة', 'أنارشي · الجزء 3', 'خمس جرائم بشعة في لندن تعلن حالة الطوارئ.'),
       ('malikateldouma', 'ملكة الدمى', 'أدب الرعب', 'منزل عتيق في غابة معزولة، ودمية ليست كأي لعبة.')]
STEPS = ['قراءة المخطوطة', 'تدقيق لغوي وإخراج فني', 'تصميم غلاف احترافي', 'ردمك وإيداع قانوني', 'طباعة عالية الجودة', 'توزيع ومتجر إلكتروني']
CTA = dict(type='cta', dur=3.6)

# kind: still (comp, scene) | carousel ([scenes]) | reel (scenes, music)
ITEMS = {
 'm-1207-story': dict(kind='still', comp='MStory', scene=dict(type='quote', text='الكتاب هو الجليس الذي لا يُطريك، والصديق الذي لا يُغريك، والرفيق الذي لا يملّك.', by='الجاحظ')),
 'm-1207-reel': dict(kind='reel', music=('inspire', 7), scenes=[
    dict(type='hook', cover='mina-ramad-oulidate-alakhissaiya', accent=A['mina-ramad-oulidate-alakhissaiya'], kicker='تنمية ذاتية', text='أقسى التجارب قد تكون الباب الأول نحو معرفة الذات', dur=3.4),
    bk('mina-ramad-oulidate-alakhissaiya', 'من الرماد ولدت الأخصائية', 'جديد الدار', 'دليل لرحلة الشفاء والنمو الذاتي.', 'خولة بوحديد', dur=4.4),
    dict(type='quote', text='يد تمتد للقارئ ليجد هو أيضاً طريقه من الظل إلى النور.', by='من الرماد ولدت الأخصائية', dur=3.8),
    dict(CTA, cover='mina-ramad-oulidate-alakhissaiya', accent=A['mina-ramad-oulidate-alakhissaiya'], line2='التوصيل لكل الولايات')]),
 'm-1208-feed': dict(kind='carousel', scenes=[dict(type='grid', kicker='إصدارات 2026', title='كتب جديدة تستحق مكاناً في مكتبتك', sub='لغة، خواطر، رواية وتنمية ذاتية', covers=[b[0] for b in NEW2])]
    + [bk(b[0], b[1], b[2], b[3], b[4]) for b in NEW2] + [dict(CTA, line1='أيّها يناسبك؟', line2='اطلبه الآن من متجرنا الجديد')]),
 'm-1208-story': dict(kind='still', comp='MStory', scene=bk('minasifr-ilaal3adala', 'من الصفر إلى العدالة', 'رواية', 'من الرماد تولد البدايات.', 'نشوى حنكة')),
 'm-1208-reel': dict(kind='reel', music=('warm', 8), scenes=[
    dict(type='hook', cover='lisanona-l3arabi', accent=A['lisanona-l3arabi'], kicker='هل تعرف؟', text='لكل شيء تستعمله يومياً اسم فصيح نادر', dur=3.4),
    bk('lisanona-l3arabi', 'ما جهلنا من لساننا العربي', 'لغة', 'كنوز منسية من لغتنا العربية.', 'عبد الباقي بعطوش', dur=4.4),
    dict(type='quote', text='مصطلحات فصحى نادرة لأشياء نستخدمها في حياتنا اليومية.', by='عبد الباقي بعطوش', dur=3.8),
    dict(CTA, cover='lisanona-l3arabi', accent=A['lisanona-l3arabi'], line2='التوصيل لكل الولايات')]),
 'm-1209-feed': dict(kind='still', comp='MFeed', scene=dict(type='steps', kicker='للمؤلفين', title='حلمك أن ترى كتابك الأول بين يدي القرّاء؟', steps=STEPS)),
 'm-1209-story': dict(kind='still', comp='MStory', scene=dict(type='steps', kicker='للمؤلفين', title='انشر كتابك الأول معنا', steps=STEPS)),
 'm-1209-reel': dict(kind='reel', music=('inspire', 9), scenes=[
    dict(type='hook', cover='mina-ramad-oulidate-alakhissaiya', kicker='للمؤلفين', text='عندك مخطوطة تنتظر في الدرج؟', dur=3.2),
    dict(type='steps', kicker='من المخطوطة إلى القارئ', title='نرافق كتابك خطوة بخطوة', steps=STEPS, dur=4.6),
    dict(CTA, shop=False, line1='الخطوة الأولى: رسالة واحدة', line2='راسلنا على واتساب أو عبر موقعنا')]),
 'm-1210-feed': dict(kind='carousel', scenes=[dict(type='grid', kicker='لعشّاق الغموض', title='هل تجرؤ على قراءتها ليلاً؟', sub='سلسلة أنارشي البوليسية و«ملكة الدمى»', covers=[b[0] for b in ANA], accent='#c0392b')]
    + [bk(b[0], b[1], b[2], b[3]) for b in ANA] + [dict(CTA, cover='anarchy1', line1='من هو القاتل؟ 🔍', line2='ابدأ السلسلة من الجزء الأول')]),
 'm-1210-story': dict(kind='still', comp='MStory', scene=bk('malikateldouma', 'ملكة الدمى', 'أدب الرعب', 'دمية ليست كأي لعبة…')),
 'm-1210-reel': dict(kind='reel', music=('mystery', 10), scenes=[
    dict(type='hook', cover='anarchy1', accent='#c0392b', kicker='سلسلة أنارشي البوليسية', text='ثلاث جرائم… هل تكشف القاتل قبل المحقق؟', dur=3.4)]
    + [bk(b[0], b[1], b[2], b[3], dur=3.4) for b in ANA[:3]] + [dict(CTA, cover='anarchy1', accent='#c0392b', line1='السلسلة كاملة متوفرة', line2='ابدأ من الجزء الأول')]),
}
for v in ITEMS.values():
    for s in ([v['scene']] if 'scene' in v else v['scenes']):
        for k in [k for k, x in s.items() if x is None]: del s[k]
