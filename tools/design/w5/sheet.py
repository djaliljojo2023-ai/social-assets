import sys
from PIL import Image
o,h,*f=sys.argv[1:]; h=int(h); im=[Image.open(x).convert('RGB') for x in f]; im=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in im]
s=Image.new('RGB',(sum(i.width+12 for i in im),h),'white'); x=0
for i in im: s.paste(i,(x,0)); x+=i.width+12
s.save(o,quality=88)
