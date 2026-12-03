import sys, glob, os
from PIL import Image, ImageFilter
import numpy as np
src, dst = sys.argv[1], sys.argv[2]
for f in glob.glob(src + '/*'):
    im = Image.open(f).convert('RGB'); a = np.asarray(im).astype(int)
    h, w, _ = a.shape
    # background = mean of border strip
    border = np.concatenate([a[:15].reshape(-1,3), a[-15:].reshape(-1,3), a[:, :15].reshape(-1,3), a[:, -15:].reshape(-1,3)])
    bg = np.median(border, axis=0)
    diff = np.abs(a - bg).sum(axis=2) > 60
    rows = np.where(diff.mean(axis=1) > 0.35)[0]; cols = np.where(diff.mean(axis=0) > 0.35)[0]
    ok = len(rows) > h*0.4 and len(cols) > w*0.3
    if ok:
        t, b, l, r = rows[0], rows[-1], cols[0], cols[-1]
        pad = 4
        box = (l+pad, t+pad, r-pad, b-pad)
        c = im.crop(box); ratio = c.size[1]/c.size[0]
        ok = 1.1 < ratio < 1.8
    name = os.path.splitext(os.path.basename(f))[0]
    (c if ok else im).save(f'{dst}/{name}.png')
    print(name, 'crop' if ok else 'FULL', c.size if ok else im.size)
