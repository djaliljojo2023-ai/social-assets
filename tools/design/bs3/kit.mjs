// Brothers School "new direction" kit (2026-12-17): real content, bold type, cream/navy/orange/sky, text wordmark.
import { page, A } from '../base.mjs';
export const C = { navy: '#0e1a3a', orange: '#f08a2c', sky: '#3d9be0', cream: '#fbf6ee', ink: '#111a33', mute: '#4a5570' };
export const WM = (onDark, s = 30) => `<div class="ltr g" style="display:inline-flex;border-radius:100px;overflow:hidden;font:700 ${s}px Readex;box-shadow:0 8px 22px rgba(0,0,0,.18)"><span style="background:${onDark ? '#fff' : C.navy};color:${onDark ? C.navy : '#fff'};padding:${s * .4}px ${s * .75}px ${s * .4}px ${s * .85}px">Brother's</span><span style="background:${C.orange};color:#fff;padding:${s * .4}px ${s * .85}px ${s * .4}px ${s * .65}px">School</span></div>`;
export const GRID = `background-color:#fff;background-image:linear-gradient(#e3ecf7 2px,transparent 2px),linear-gradient(90deg,#e3ecf7 2px,transparent 2px);background-size:54px 54px`;
export const PHONE = '0657190203', SITE = 'brothersschool.com';
export const P = (W, H, bg, body) => ({ w: W, h: H, html: page(W, H, `body{background:${bg}}`, body) });
export const footer = (y, dark, text = 'للتسجيل والاستفسار') => `<div class="f" style="position:absolute;bottom:${y}px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center">
<span style="background:${dark ? C.orange : C.navy};color:#fff;font:600 30px Readex;padding:16px 34px;border-radius:100px">${text} · <bdi>${PHONE}</bdi></span><span class="ltr" style="font:600 28px Readex;color:${dark ? 'rgba(255,255,255,.85)' : C.sky}">${SITE}</span></div>`;
export { A };
