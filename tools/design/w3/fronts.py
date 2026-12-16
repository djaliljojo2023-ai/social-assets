# Flatten the FRONT cover out of each shop mockup.
# corners.json holds rough TL,TR,BR,BL (image scaled to longest side 720); each edge is then snapped
# to the strongest nearby image edge (least-squares line fit) and the 4 lines are intersected.
# Output: studio/public/covers/f<name>.jpg
import json, sys, cv2, numpy as np
C = json.load(open('tools/design/w3/corners.json'))

def snap(gray, a, b, inward, rad):
    """Refine edge a->b: for samples along it, find max gradient along the normal within +-rad px."""
    a, b = np.float32(a), np.float32(b); d = b - a; L = np.linalg.norm(d); t = d / L; nrm = np.float32([-t[1], t[0]])
    if np.dot(nrm, inward) < 0: nrm = -nrm
    pts = []
    for u in np.linspace(0.1, 0.9, 40):
        p = a + d * u; prof = []
        for k in range(-rad, rad + 1):
            q = p + nrm * k; x, y = int(round(q[0])), int(round(q[1]))
            prof.append(float(gray[y, x]) if 0 <= x < gray.shape[1] and 0 <= y < gray.shape[0] else 0.0)
        g = np.abs(np.diff(np.array(prof))); k = int(np.argmax(g)) - rad + 0.5
        if g.max() > 12: pts.append(p + nrm * k)
    if len(pts) < 12: return a, b
    pts = np.float32(pts); vx, vy, x0, y0 = cv2.fitLine(pts, cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
    pa = np.float32([x0, y0]) + np.float32([vx, vy]) * np.dot(a - [x0, y0], [vx, vy])
    pb = np.float32([x0, y0]) + np.float32([vx, vy]) * np.dot(b - [x0, y0], [vx, vy])
    return pa, pb

def cross(l1, l2):
    (x1, y1), (x2, y2) = l1; (x3, y3), (x4, y4) = l2
    D = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    return np.float32([((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / D,
                       ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / D])

for n, q in C.items():
    if len(sys.argv) > 1 and n not in sys.argv[1:]: continue
    im = cv2.imread(f'shop/new-covers/{n}.jpg'); s = max(im.shape[:2]) / 720
    gray = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (3, 3), 0)
    p = np.float32(q) * s; c = p.mean(0); rad = int(10 * s)
    E = [snap(gray, p[i], p[(i + 1) % 4], c - (p[i] + p[(i + 1) % 4]) / 2, rad) for i in range(4)]
    P = np.float32([cross(E[3], E[0]), cross(E[0], E[1]), cross(E[1], E[2]), cross(E[2], E[3])])
    P = p  # hand corners only (snapping proved unreliable)
    w = (np.linalg.norm(P[1] - P[0]) + np.linalg.norm(P[2] - P[3])) / 2
    h = (np.linalg.norm(P[3] - P[0]) + np.linalg.norm(P[2] - P[1])) / 2
    H = 1200; W = int(round(H * w / h))
    M = cv2.getPerspectiveTransform(P, np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
    out = cv2.warpPerspective(im, M, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    m = int(H * {'b42': 0.006, 'b05': 0.008, 'c39': 0.04, '22': 0.003}.get(n, 0.025)); out = out[m:H - m, m:W - m]
    cv2.imwrite(f'studio/public/covers/f{n}.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 93])
    print(n, 'snapped' if P is not p else 'hand', round(W / H, 3))
