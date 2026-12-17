"""Owner-approved book mockup (2026-12-16): the owner's own photographed mockup (template-cut.png,
cut from template-src.jpg) with its front cover replaced by another book's FRONT cover, pixel-mapped
onto the same face through a perspective transform. Page block, top edge, paper and light stay the
template's own. Arabic books only (page block on the left). Literary = cream pages (template);
academic = white pages (paper='white' desaturates/brightens the page block only).
Usage: python3 tools/design/mock/mockbook.py <front.jpg> <out.png> [white]
"""
import sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__))
OFF = (11, 2)                       # cutout offset inside template-src.jpg
# front-cover face corners in template-src.jpg coordinates: TL, TR, BR, BL
QUAD = np.float32([[92, 79.5], [913.5, 28], [899.5, 1206.5], [100.5, 1286]])  # right/bottom pushed past the cutout so no template cover edge survives
TRUE_RATIO = 1.538
PAD = 40                            # px of shadow margin added left and below the book                  # template book is 13x20 cm

def make(front, out, paper='cream', shadow=True):
    src = np.asarray(Image.open(os.path.join(D, 'template-src.jpg')).convert('RGB')).astype(np.float32)
    cut = Image.open(os.path.join(D, 'template-cut.png'))
    H, W = src.shape[:2]
    alpha = np.zeros((H, W), np.float32)
    ca = np.asarray(cut).astype(np.float32)
    alpha[OFF[1]:OFF[1] + ca.shape[0], OFF[0]:OFF[0] + ca.shape[1]] = ca[..., 3] / 255
    base = src.copy(); base[OFF[1]:OFF[1] + ca.shape[0], OFF[0]:OFF[0] + ca.shape[1]] = ca[..., :3]
    cov = Image.open(front).convert('RGB'); cw, ch = cov.size; r = ch / cw
    quad = QUAD.copy()
    sy = r / TRUE_RATIO             # keep the cover's true aspect: stretch the whole book vertically instead
    if abs(sy - 1) > 0.005:
        nh = int(round(H * sy))
        base = cv2.resize(base, (W, nh), interpolation=cv2.INTER_CUBIC)
        alpha = cv2.resize(alpha, (W, nh), interpolation=cv2.INTER_LINEAR)
        quad[:, 1] *= nh / H; H = nh
    # paper colour for academic books: neutral white page block (everything outside the cover face)
    S = 4
    m = Image.new('L', (W * S, H * S), 0); ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in quad], fill=255)
    face = np.asarray(m.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
    if paper == 'white':
        g = base.mean(2, keepdims=True)
        white = np.clip(g * 1.08 + 8, 0, 255).repeat(3, 2)
        base = base * face[..., None] + white * (1 - face[..., None])
    # warp the new cover (supersampled source) onto the face
    big = np.asarray(cov.resize((cw * 2, ch * 2), Image.LANCZOS)).astype(np.float32)
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [cw * 2, 0], [cw * 2, ch * 2], [0, ch * 2]]), quad)
    warped = cv2.warpPerspective(big, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    # light from the template: soft hinge crease on the left of the face + very gentle falloff to the right
    u = np.zeros((H, W), np.float32)
    Minv = np.linalg.inv(M); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    pts = np.stack([xx, yy, np.ones_like(xx)], -1) @ Minv.T; u = pts[..., 0] / pts[..., 2] / (cw * 2)
    shade = 1 - 0.22 * np.clip(1 - u / 0.025, 0, 1) - 0.04 * np.clip(u, 0, 1)
    warped = np.clip(warped * shade[..., None], 0, 255)
    rgb = warped * face[..., None] + base * (1 - face[..., None])
    a = alpha
    img = Image.fromarray(np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    img = img.crop(img.getchannel('A').getbbox())
    if not shadow:                  # bare book (shop images build their own floor shadow)
        img.save(out); return img.size
    # contact + ambient shadow where the book touches the surface (light from the right -> falls left)
    bw, bh = img.size; P = PAD
    A = np.asarray(img.getchannel('A')).astype(np.float32) / 255
    sh = np.zeros((bh + P, bw + P), np.float32)
    for x in range(bw):
        ys = np.nonzero(A[:, x] > 0.5)[0]
        if len(ys): yb = ys[-1]; sh[yb - 2:yb + 3, x + P] = 1.0
    contact = cv2.GaussianBlur(sh, (0, 0), 2.2)
    amb = cv2.GaussianBlur(np.roll(sh, -int(P * 0.35), axis=1) * 1.0, (0, 0), 9)
    amb = cv2.GaussianBlur(cv2.dilate(np.roll(sh, -int(P * 0.35), axis=1), np.ones((9, 9), np.uint8)), (0, 0), 10)
    shadow = np.clip(contact * 1.1 + amb * 0.55, 0, 0.95)
    canvas = Image.new('RGBA', (bw + P, bh + P), (0, 0, 0, 0))
    canvas.putalpha(Image.fromarray((shadow * 255).astype(np.uint8)))
    sc = Image.new('RGBA', canvas.size, (14, 9, 5, 0)); sc.putalpha(canvas.getchannel('A'))
    sc.alpha_composite(img, (P, 0)); sc.save(out)
    return sc.size

if __name__ == '__main__':
    print(make(sys.argv[1], sys.argv[2], 'white' if len(sys.argv) > 3 and sys.argv[3] == 'white' else 'cream'))
