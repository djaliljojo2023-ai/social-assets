"""Shop product image (2026-12-17): the approved mockup book (mockbook.py, no baked shadow) standing on the
shop's light grey studio floor. Light comes from the right in the template photo, so a soft floor shadow
falls to the LEFT along the ground, plus a thin contact shadow under the base. Square JPG.
Usage: python3 tools/design/mock/shopmock.py <front.jpg> <out.jpg> [white]
"""
import sys, os, numpy as np, cv2
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mockbook

def shop(front, out, paper='cream', S=1000, ltr=False):
    """ltr=True (French/English books): the spine goes on the LEFT, so the page block shows on the right.
    Done by mirroring: the cover is flipped, mocked as usual, and the finished image flipped back, so the cover
    reads correctly while the book, its light and its shadow are mirrored."""
    tmp = out + '.book.png'
    if ltr:
        ff = out + '.front.png'; Image.open(front).convert('RGB').transpose(Image.FLIP_LEFT_RIGHT).save(ff); front = ff
    mockbook.make(front, tmp, paper, shadow=False)
    if ltr: os.remove(ff)
    m = Image.open(tmp); os.remove(tmp)
    k = S * 0.78 / m.height; m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    w, h = m.size; x0 = (S - w) // 2 + 14; y0 = round(S * 0.105)
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32) / S
    v = 249 - 10 * np.hypot(xx - 0.55, yy - 0.35)
    bg = np.dstack([v, v, v - 1]).astype(np.float32)
    A = np.asarray(m.getchannel('A')).astype(np.float32) / 255
    A[A < 0.1] = 0
    # defringe: semi-transparent edge pixels still carry the template photo's grey background; recolour them
    # from the neighbouring solid book pixels so no grey specks show on the light floor
    rgb = np.asarray(m.convert('RGB')).astype(np.float32); wt = (A >= 0.98).astype(np.float32)
    acc = rgb * wt[..., None]; ww = wt.copy()
    for _ in range(4):              # grow solid colours outwards a few px (normalised box filter)
        a2 = cv2.blur(acc, (3, 3)); w2 = cv2.blur(ww, (3, 3)); new = (ww == 0) & (w2 > 0)
        acc[new] = a2[new] / w2[new, None]; ww[new] = 1
    rgb = np.where((A < 0.98)[..., None] & (ww > 0)[..., None], acc, rgb).clip(0, 255).astype(np.uint8)
    m = Image.fromarray(np.dstack([rgb, (A * 255).astype(np.uint8)]), 'RGBA')
    base = np.zeros((S, S), np.float32)          # 1px line along the book's real bottom contour
    pts = [(x, np.nonzero(A[:, x] > 0.5)[0][-1]) for x in range(w) if (A[:, x] > 0.5).any()]
    # keep only the true footprint: the lower convex envelope of the bottom contour (drops the little
    # step on the page block's left edge, which is above the floor and would leave grey specks)
    hull = []
    for q in pts:
        while len(hull) >= 2 and (hull[-1][0] - hull[-2][0]) * (q[1] - hull[-2][1]) - (hull[-1][1] - hull[-2][1]) * (q[0] - hull[-2][0]) > 0:
            hull.pop()
        hull.append(q)
    while len(hull) > 2 and abs(hull[1][1] - hull[0][1]) > 4 * max(1, hull[1][0] - hull[0][0]):
        hull.pop(0)                 # steep end = vertical side edge, not floor contact
    while len(hull) > 2 and abs(hull[-1][1] - hull[-2][1]) > 4 * max(1, hull[-1][0] - hull[-2][0]):
        hull.pop()
    x_lo, x_hi = hull[0][0], hull[-1][0]
    pts = [q for q in pts if x_lo <= q[0] <= x_hi]
    hx = np.array([p[0] for p in hull], np.float32); hy = np.array([p[1] for p in hull], np.float32)
    for x, yb in pts:
        if yb >= np.interp(x, hx, hy) - 2: base[y0 + yb, x0 + x] = 1
    # ground footprint of the book: back-left corner (top of the page-block diagonal), front-left corner
    # (lowest point), front-right corner, and the hidden back-right corner (parallelogram). Shadows are built
    # from this whole footprint so the back of the book sits on the floor too, not only its front edges.
    BL = np.float32(hull[0]); FL = np.float32(max(hull, key=lambda q: q[1])); FR = np.float32(hull[-1])
    BR = BL + (FR - FL); off = np.float32([x0, y0])
    foot = np.zeros((S, S), np.float32)
    cv2.fillPoly(foot, [np.round(np.stack([BL, FL, FR, BR]) + off).astype(np.int32)], 1.0, cv2.LINE_AA)
    # floor shadow: the footprint dragged back-left along the ground (light from the right), fading with distance
    cast = np.zeros((S, S), np.float32); L = int(h * 0.30)
    for d in range(0, L, 3):
        t = d / L; mv = np.float32([[1, 0, -d], [0, 1, -0.10 * d]])
        cast += cv2.warpAffine(foot, mv, (S, S)) * (1 - t) ** 1.6
    cast = cv2.GaussianBlur(cast, (0, 0), 16); cast *= 0.30 / max(cast.max(), 1e-6)
    ao = cv2.GaussianBlur(foot, (0, 0), 6); ao *= 0.50 / max(ao.max(), 1e-6)       # occlusion right round the footprint
    contact = cv2.GaussianBlur(base, (0, 0), 1.2); contact *= 0.55 / max(contact.max(), 1e-6)
    sh = np.clip(cast + ao + contact, 0, .7)
    bg = bg * (1 - sh[..., None]) + np.float32([40, 36, 32]) * sh[..., None]
    out_img = Image.fromarray(bg.clip(0, 255).astype(np.uint8)).convert('RGBA')
    out_img.alpha_composite(m, (x0, y0))
    out_img = out_img.convert('RGB')
    if ltr: out_img = out_img.transpose(Image.FLIP_LEFT_RIGHT)
    out_img.save(out, quality=95, subsampling=0)   # 4:4:4 avoids grey blocks along the sharp cover edge

if __name__ == '__main__':
    shop(sys.argv[1], sys.argv[2], 'white' if len(sys.argv) > 3 and sys.argv[3] == 'white' else 'cream')
