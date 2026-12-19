import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Modern editorial templates for Marouchka (2026-12). One composition plays a list of scenes;
// a still is the same composition rendered at a settled frame of one scene.
export const SITE = 'editionsmarouchka.com';
export const WA = '0697717050';
const C = {ink: '#0f1016', ink2: '#1b1d27', gold: '#d8b36a', paper: '#f7f2ea', wine: '#7a1328'};

export type Scene = {light?: boolean} & (
  | {type: 'hook'; dur?: number; cover?: string; kicker?: string; text: string; accent?: string; book?: boolean; ratio?: number; ltr?: boolean; foot?: string}
  | {type: 'book'; dur?: number; cover: string; accent?: string; kicker?: string; title: string; author?: string; hook?: string; badge?: string; ltr?: boolean; photo?: boolean; ratio?: number; mock?: string}
  | {type: 'quote'; dur?: number; text: string; by?: string; cover?: string; accent?: string}
  | {type: 'steps'; dur?: number; kicker?: string; title: string; steps: string[]; accent?: string; foot?: string}
  | {type: 'grid'; dur?: number; kicker?: string; title: string; sub?: string; covers: string[]; accent?: string}
  | {type: 'shelf'; dur?: number; kicker?: string; title: string; sub?: string; covers: string[]; ltr?: boolean[]; ratios?: number[]; accent?: string; foot?: string}
  | {type: 'cta'; dur?: number; line1?: string; line2?: string; cover?: string; accent?: string; shop?: boolean});

// 2026-12-19 owner: alternate dark and light designs. A scene with light:true uses the cream paper look.
const LightCtx = React.createContext(false);
const useLight = () => React.useContext(LightCtx);
const fg = (l: boolean) => l ? C.ink : '#fff';
const sub = (l: boolean) => l ? '#4a4338' : '#e9e4da';
const bord = (l: boolean, o = .3) => l ? `1px solid rgba(15,16,22,${o * .8})` : `1px solid rgba(255,255,255,${o})`;
const deep = (l: boolean, a: string) => l ? `color-mix(in srgb, ${a} 62%, #1a1410)` : a;

export type ModernProps = {scenes: Scene[]; music?: string; progress?: boolean; page?: string};
export const modernDefaults: ModernProps = {scenes: [{type: 'cta'}], progress: false};
export const T = 14; // crossfade frames
export const sceneLen = (s: Scene, fps = 30) => Math.round((s.dur ?? 3.2) * fps);
export const totalLen = (p: ModernProps, fps = 30) =>
  p.scenes.reduce((a, s) => a + sceneLen(s, fps), 0) - T * Math.max(0, p.scenes.length - 1) + 10;

const face = (fam: string, file: string, w: number, style = 'normal', range = '') =>
  `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url('${staticFile('fonts/' + file)}') format('woff2');${range}}`;
const FONTS = [
  face('Messiri', 'el-messiri-arabic-700-normal.woff2', 700),
  face('Readex', 'readex-pro-arabic-400-normal.woff2', 400), face('Readex', 'readex-pro-arabic-600-normal.woff2', 600),
  face('Readex', 'readex-pro-latin-400-normal.woff2', 400, 'normal', 'unicode-range:U+0000-00FF;'),
  face('Readex', 'readex-pro-latin-600-normal.woff2', 600, 'normal', 'unicode-range:U+0000-00FF;'),
  face('Amiri', 'amiri-arabic-400-normal.woff2', 400),
].join('\n');
const H = {fontFamily: 'Messiri, Readex, sans-serif', fontWeight: 700} as const;
const B = {fontFamily: 'Readex, sans-serif'} as const;
const cov = (s?: string) => staticFile(`covers/${s && s.includes('.') ? s : s + '.png'}`);
const Ltr: React.FC<{children: React.ReactNode}> = ({children}) => <span dir="ltr" style={{unicodeBidi: 'isolate'}}>{children}</span>;

const useIn = (delay = 0) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 16, mass: 0.8}});
};

const Grain: React.FC = () => (
  <AbsoluteFill style={{opacity: 0.08, mixBlendMode: 'overlay', backgroundImage:
    'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27><filter id=%27n%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/></svg>")'}} />
);

const Brand: React.FC<{light?: boolean}> = ({light: lp}) => {
  const {height} = useVideoConfig(); const light = lp || useLight();
  return (
    <div style={{position: 'absolute', top: height > 1500 ? 70 : 48, right: 64, left: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'rtl'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{background: '#fff', borderRadius: 18, padding: '10px 12px', display: 'flex', alignItems: 'center'}}><Img src={staticFile('logo-m.png')} style={{width: 66, height: 'auto', display: 'block'}} /></div>
        <div style={{...H, fontSize: 30, color: light ? C.ink : '#fff', lineHeight: 1.1}}>دار ماروشكا<div style={{...B, fontSize: 19, fontWeight: 400, opacity: .7}}>للطباعة والنشر والتوزيع</div></div>
      </div>
      <div style={{...B, fontSize: 22, fontWeight: 600, color: light ? C.ink : '#fff', opacity: .75}}><Ltr>{SITE}</Ltr></div>
    </div>
  );
};

const Kicker: React.FC<{text?: string; accent: string; delay?: number}> = ({text, accent, delay = 4}) => {
  const p = useIn(delay); if (!text) return null;
  return <div style={{...B, fontWeight: 600, fontSize: 30, color: C.ink, background: accent, padding: '10px 30px', borderRadius: 999, display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>{text}</div>;
};

const Words: React.FC<{text: string; size: number; delay?: number; color?: string; font?: React.CSSProperties}> = ({text, size, delay = 8, color, font = H}) => {
  const f = useCurrentFrame(); const l = useLight(); color = color ?? fg(l);
  return (
    <div style={{...font, fontSize: size, lineHeight: 1.35, color, direction: 'rtl', textWrap: 'balance'} as React.CSSProperties}>
      {text.split(' ').map((w, i) => {
        const o = interpolate(f, [delay + i * 3, delay + i * 3 + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <span key={i} style={{display: 'inline-block', opacity: o, transform: `translateY(${(1 - o) * 26}px)`, filter: `blur(${(1 - o) * 6}px)`, marginLeft: size * 0.22}}>{w}</span>;
      })}
    </div>
  );
};

// Spine side follows the book's language: Arabic books bind on the RIGHT, French/English on the LEFT.
// Single book, same look as the approved shelf: eye level at the base, key light upper-left,
// soft wall shadow to the right, thin contact shadow, standing on a short walnut plank.
const Cover3D: React.FC<{src: string; w: number; delay?: number; accent: string; ltr?: boolean; ratio?: number}> = ({src, w, delay = 6, ltr = false, ratio = 1.48}) => {
  const p = useIn(delay); const h = Math.round(w * ratio); const T = 30;
  const turn = interpolate(p, [0, 1], [40, 18]);
  return (
    <div style={{position: 'relative', width: w, height: h + T, opacity: Math.min(1, p * 1.4)}}>
      <div style={{position: 'absolute', left: '-9%', right: '-9%', bottom: 0, height: T, borderRadius: 2,
        background: 'linear-gradient(180deg, #a07a58 0, #6e4c33 3px, #5a3c27 45%, #3d281a 100%)', boxShadow: '0 34px 40px -16px rgba(0,0,0,.9), 0 8px 10px -6px rgba(0,0,0,.7)'}} />
      <div style={{position: 'absolute', left: '-9%', right: '-9%', bottom: T - 1, height: 1, background: 'rgba(255,230,200,.35)'}} />
      <div style={{position: 'absolute', left: 0, bottom: T, width: w, height: h, transform: `translateY(${(1 - p) * -120}px)`}}>
        <div style={{position: 'absolute', left: '13%', width: '100%', bottom: 0, height: '94%', background: 'rgba(0,0,0,.55)', filter: 'blur(22px)', borderRadius: 8}} />
        <div style={{position: 'relative', width: w, height: h, perspective: 1900, perspectiveOrigin: '50% 100%'}}>
          <Book3D src={src} w={w} h={h} ltr={ltr} turn={turn} />
        </div>
        <div style={{position: 'absolute', left: '-3%', right: '-6%', bottom: -3, height: 10, background: 'radial-gradient(closest-side, rgba(0,0,0,.9), rgba(0,0,0,0))', filter: 'blur(2px)'}} />
      </div>
    </div>
  );
};

// 2026-12-16 owner-approved mockup: the owner's photographed book with the cover swapped in
// (tools/design/mock/mockbook.py -> public/mock/<cover>.png), standing on the usual walnut shelf.
// Light comes from the right in that photo, so the soft cast shadow falls to the left on the wall.
const MockShelf: React.FC<{src: string; w: number; delay?: number}> = ({src, w, delay = 6}) => {
  // mock PNG = 901px-wide book + 40px shadow margin on the left and bottom (tools/design/mock/mockbook.py)
  const p = useIn(delay); const T = 30; const TOP = Math.round(w * 0.16); const k = w / 901; const pad = 40 * k;
  const base = T + TOP * 0.18; // the book's nearest corner stands just behind the plank's front edge
  return (
    <div style={{position: 'relative', width: w, opacity: Math.min(1, p * 1.4)}}>
      <div style={{position: 'absolute', left: '-12%', right: '-12%', bottom: 0, height: T + TOP}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: T, height: TOP, background: 'linear-gradient(180deg, #3b2719 0%, #5a3e29 50%, #7a573b 100%)', clipPath: 'polygon(3.5% 0, 96.5% 0, 100% 100%, 0 100%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: T, borderRadius: 2,
          background: 'linear-gradient(180deg, #a07a58 0, #6e4c33 3px, #5a3c27 45%, #3d281a 100%)', boxShadow: '0 34px 40px -16px rgba(0,0,0,.9), 0 8px 10px -6px rgba(0,0,0,.7)'}} />
      </div>
      <div style={{position: 'relative', marginBottom: base - pad, transform: `translateY(${(1 - p) * -100}px)`}}>
        <div style={{position: 'absolute', left: '-10%', width: '90%', top: '8%', bottom: '6%', background: 'rgba(0,0,0,.5)', filter: 'blur(28px)', borderRadius: 10}} />
        <Img src={src} style={{position: 'relative', display: 'block', width: w + pad, height: 'auto', marginLeft: -pad}} />
      </div>
    </div>
  );
};

// Real product photo (shop mockup, already shows the book): framed card, no synthetic spine.
const Photo: React.FC<{src: string; w: number; accent: string; delay?: number}> = ({src, w, accent, delay = 6}) => {
  const f = useCurrentFrame(); const p = useIn(delay);
  return <Img src={src} style={{width: w, height: w, objectFit: 'cover', display: 'block', borderRadius: 36, opacity: p,
    transform: `translateY(${(1 - p) * 120 + Math.sin(f / 18) * 6}px) scale(${0.88 + 0.12 * p}) rotate(${(1 - p) * -4}deg)`,
    boxShadow: `0 60px 100px -25px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.12), 0 0 120px -30px ${accent}`}} />;
};

const Bg: React.FC<{accent: string; cover?: string; light?: boolean}> = ({accent, cover, light: lp}) => {
  const f = useCurrentFrame(); const light = lp || useLight();
  if (light) return (<AbsoluteFill style={{background: `radial-gradient(120% 80% at 80% 10%, #fff 0%, ${C.paper} 60%, #efe6d6 100%)`}}>
    {cover ? <Img src={cov(cover)} style={{position: 'absolute', inset: -80, width: 'calc(100% + 160px)', height: 'calc(100% + 160px)', objectFit: 'cover', filter: 'blur(90px) saturate(1.3)', opacity: .16, transform: `scale(${1.1 + f / 2000})`}} /> : null}
    <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 35%, ${accent}22 0%, rgba(247,242,234,0) 70%)`}} />
  </AbsoluteFill>);
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {cover ? <Img src={cov(cover)} style={{position: 'absolute', inset: -80, width: 'calc(100% + 160px)', height: 'calc(100% + 160px)', objectFit: 'cover', filter: 'blur(70px) saturate(1.8) brightness(.8)', opacity: .7, transform: `scale(${1.1 + f / 2000})`}} /> : null}
      <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 35%, ${accent}55 0%, ${C.ink}cc 55%, ${C.ink} 100%)`}} />
    </AbsoluteFill>
  );
};

const HookS: React.FC<{s: Extract<Scene, {type: 'hook'}>}> = ({s}) => {
  const l = useLight(); const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500; const line = useIn(18); const ft = useIn(34);
  const book = s.book && s.cover;
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} /><Brand />
    <AbsoluteFill style={{justifyContent: 'center', padding: book ? (tall ? '230px 90px 150px' : '160px 80px 70px') : '0 90px', direction: 'rtl', textAlign: book ? 'center' : 'right', alignItems: book ? 'center' : undefined}}>
      {book ? <div style={{marginBottom: tall ? 70 : 40}}><Cover3D src={cov(s.cover)} w={tall ? 440 : 300} accent={a} ltr={s.ltr} ratio={s.ratio} /></div> : null}
      <div><Kicker text={s.kicker} accent={a} /></div>
      <div style={{height: book ? 24 : 36}} />
      <div style={{textWrap: 'balance'} as React.CSSProperties}><Words text={s.text} size={book ? (tall ? 84 : 66) : (tall ? 104 : 86)} /></div>
      {book ? null : <div style={{marginTop: 46, height: 6, width: 220 * line, background: a, borderRadius: 3}} />}
      {s.foot ? <div style={{marginTop: tall ? 50 : 30, ...B, fontSize: tall ? 32 : 28, color: fg(l), opacity: .9 * ft, padding: '14px 34px', borderRadius: 999, border: bord(l)}}>{s.foot} <Ltr>{WA}</Ltr></div> : null}
    </AbsoluteFill></AbsoluteFill>);
};


// Real 3D book built from a FLAT front cover: front face + spine face (+ page block) in CSS 3D.
// Arabic books bind on the RIGHT, so the book turns to show its right side; French/English show the left.
export const Book3D: React.FC<{src: string; w: number; h: number; ltr?: boolean; turn?: number; depth?: number; gloss?: boolean}> = ({src, w, h, ltr = false, turn = 26, depth, gloss = true}) => {
  const d = depth ?? Math.round(w * 0.065); const side = ltr ? 'left' : 'right';
  const ry = ltr ? turn : -turn;
  return (
    <div style={{width: w, height: h, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg)`}}>
      {/* spine: continues the cover image round the binding edge */}
      <div style={{position: 'absolute', top: 0, [side]: 0, width: d, height: h, transformOrigin: `${side} center`, transform: `rotateY(${ltr ? 90 : -90}deg)`,
        backgroundImage: `url(${src})`, backgroundSize: `auto ${h}px`, backgroundPosition: `${side} center`, filter: 'brightness(.72) saturate(1.1)'}}>
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${ltr ? 270 : 90}deg, rgba(0,0,0,.45), rgba(255,255,255,.10) 45%, rgba(0,0,0,.35))`}} />
      </div>
      {/* page block on the open edge, seen only at steep angles */}
      <div style={{position: 'absolute', top: 3, [ltr ? 'right' : 'left']: 0, width: d - 2, height: h - 6, transformOrigin: `${ltr ? 'right' : 'left'} center`, transform: `rotateY(${ltr ? -90 : 90}deg)`,
        background: 'repeating-linear-gradient(90deg,#f4efe4 0 2px,#ded6c6 2px 3px)'}} />
      {/* front */}
      <Img src={src} style={{position: 'absolute', inset: 0, width: w, height: h, objectFit: 'cover', borderRadius: ltr ? '1px 4px 4px 1px' : '4px 1px 1px 4px'}} />
      {/* hinge crease + light */}
      <div style={{position: 'absolute', inset: 0, borderRadius: ltr ? '1px 4px 4px 1px' : '4px 1px 1px 4px', background: `linear-gradient(${ltr ? 90 : 270}deg, rgba(0,0,0,.38) 0, rgba(255,255,255,.22) 1.6%, rgba(0,0,0,.12) 3.4%, rgba(0,0,0,0) 6%)`}} />
      {gloss ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(135deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.18) 100%)`}} /> : null}
    </div>
  );
};

// One or two neat rows of 3D books standing on glass shelves.
// Eye level sits at the shelf: book bases stay level on the plank. One key light from the upper left:
// soft cast shadow on the wall to the right of each book, tight contact shadow at the base, plank shadow below.
const Shelf: React.FC<{covers: string[]; ltr?: boolean[]; ratios?: number[]; width: number; accent: string; startDelay?: number}> = ({covers, ltr = [], ratios = [], width, accent, startDelay = 14}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const plank = useIn(startDelay - 8);
  const n = covers.length; const one = n <= 3; const cut = Math.ceil(n / 2);
  const rows = one ? [covers.map((_, i) => i)] : [[...Array(cut).keys()], [...Array(n - cut).keys()].map(i => i + cut)];
  const perRow = Math.max(...rows.map(r => r.length));
  const gap = 40; const bw = Math.min(n <= 2 ? 300 : n === 3 ? 245 : 205, (width - 60 - gap * (perRow - 1)) / perRow); const bh = Math.round(bw * 1.48);
  const dir = ltr.length && ltr.every(Boolean) ? 'ltr' : 'rtl'; const T = 26; // plank thickness
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: one ? 0 : 70, alignItems: 'center'}}>
      {rows.map((r, ri) => (
        <div key={ri} style={{position: 'relative', width: Math.min(width, perRow * (bw + gap) + 140), paddingBottom: T}}>
          <div style={{position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap, direction: dir}}>
            {r.map(i => {
              const p = spring({frame: f - startDelay - i * 4, fps, config: {damping: 16, mass: .9}});
              const o = Math.min(1, p * 1.5); const bh = Math.round(bw * (ratios[i] ?? 1.48));
              return (
                <div key={i} style={{position: 'relative', width: bw, height: bh, transform: `translateY(${(1 - p) * -110}px)`, opacity: o}}>
                  {/* cast shadow on the wall (light from upper left) */}
                  <div style={{position: 'absolute', left: '14%', width: '100%', bottom: 0, height: '94%', background: 'rgba(0,0,0,.55)', filter: 'blur(16px)', borderRadius: 6, opacity: p}} />
                  <div style={{position: 'relative', width: bw, height: bh, perspective: 1600, perspectiveOrigin: '50% 100%'}}>
                    <div style={{transformStyle: 'preserve-3d', transformOrigin: '50% 100%'}}>
                      <Book3D src={cov(covers[i])} w={bw} h={bh} ltr={ltr[i]} turn={16} />
                    </div>
                  </div>
                  {/* contact shadow: thin, dark, hugging the base */}
                  <div style={{position: 'absolute', left: '-3%', right: '-6%', bottom: -3, height: 8, background: 'radial-gradient(closest-side, rgba(0,0,0,.9), rgba(0,0,0,0))', filter: 'blur(1.5px)', opacity: p}} />
                </div>
              );
            })}
          </div>
          {/* plank front edge, seen at eye level */}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: T, opacity: plank, borderRadius: 2,
            background: 'linear-gradient(180deg, #a07a58 0, #6e4c33 3px, #5a3c27 45%, #3d281a 100%)',
            boxShadow: '0 30px 34px -14px rgba(0,0,0,.9), 0 8px 10px -6px rgba(0,0,0,.7)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: T - 1, height: 1, background: 'rgba(255,230,200,.35)', opacity: plank}} />
        </div>
      ))}
    </div>
  );
};

const ShelfS: React.FC<{s: Extract<Scene, {type: 'shelf'}>}> = ({s}) => {
  const l = useLight(); const a = s.accent ?? C.gold; const {height, width} = useVideoConfig(); const tall = height > 1500; const foot = useIn(30);
  return (<AbsoluteFill><Bg accent={a} cover={s.covers[0]} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '250px 70px 120px' : '160px 60px 60px', alignItems: 'center', textAlign: 'center'}}>
      <Kicker text={s.kicker} accent={a} />
      <div style={{height: 18}} />
      <Words text={s.title} size={tall ? 86 : 70} />
      {s.sub ? <div style={{...B, fontSize: tall ? 38 : 32, color: sub(l), marginTop: 10, opacity: useIn(24)}}>{s.sub}</div> : null}
      <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Shelf covers={s.covers} ltr={s.ltr} ratios={s.ratios} width={width - 160} accent={a} />
      </div>
      {s.foot !== '' ? <div style={{...B, fontSize: tall ? 32 : 27, color: fg(l), opacity: .85 * foot, padding: '12px 34px', borderRadius: 999, border: bord(l, .28)}}>
        {s.foot ?? 'متوفرة الآن على'} <Ltr>{SITE}/shop</Ltr></div> : null}
    </AbsoluteFill></AbsoluteFill>);
};

const BookS: React.FC<{s: Extract<Scene, {type: 'book'}>}> = ({s}) => {
  const l = useLight(); const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500;
  const t = useIn(16), h = useIn(26), b = useIn(14);
  // Centred stack (book, then labels, title, author). The "new" badge sits beside the kicker,
  // never on the cover, so it cannot hide the cover's own title or author name.
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '230px 80px 150px' : '160px 80px 70px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: tall ? 64 : 44}}>
      <div style={{position: 'relative'}}>
        {s.mock ? <MockShelf src={staticFile('mock/' + s.mock)} w={tall ? 560 : 380} /> : s.photo ? <Photo src={cov(s.cover)} w={tall ? 760 : 500} accent={a} /> : <Cover3D src={cov(s.cover)} w={tall ? 540 : 360} accent={a} ltr={s.ltr} ratio={s.ratio} />}
      </div>
      <div style={{textAlign: 'center', color: fg(l), maxWidth: tall ? 900 : 900}}>
        <div style={{display: 'flex', gap: 14, justifyContent: 'center', alignItems: 'center'}}>
          <Kicker text={s.kicker} accent={a} delay={12} />
          {s.badge ? <div style={{...B, fontWeight: 600, fontSize: 28, color: deep(l, a), border: `2px solid ${deep(l, a)}`, padding: '8px 26px', borderRadius: 999, opacity: b}}>{s.badge}</div> : null}
        </div>
        <div style={{...H, fontSize: tall ? 92 : 70, lineHeight: 1.2, marginTop: tall ? 26 : 20, opacity: t, transform: `translateY(${(1 - t) * 40}px)`, textWrap: 'balance'} as React.CSSProperties}>{s.title}</div>
        {s.author ? <div style={{...B, fontSize: tall ? 38 : 32, opacity: .8 * t, marginTop: 10}}>{s.author}</div> : null}
        {s.hook ? <div style={{...B, fontSize: tall ? 40 : 32, lineHeight: 1.6, marginTop: tall ? 26 : 16, opacity: h, color: deep(l, a)}}>{s.hook}</div> : null}
      </div>
    </AbsoluteFill></AbsoluteFill>);
};

const QuoteS: React.FC<{s: Extract<Scene, {type: 'quote'}>}> = ({s}) => {
  const a = s.accent ?? C.wine; const {height} = useVideoConfig(); const p = useIn(4), q = useIn(30);
  return (<AbsoluteFill><Bg accent={a} light /><Brand light />
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 100px', direction: 'rtl', textAlign: 'center'}}>
      <div style={{fontFamily: 'Amiri, serif', fontSize: 260, lineHeight: .6, color: C.gold, opacity: p, transform: `scale(${p})`}}>”</div>
      <Words text={s.text} size={height > 1500 ? 78 : 64} color={C.ink} font={{fontFamily: 'Amiri, serif', fontWeight: 400}} delay={10} />
      {s.by ? <div style={{marginTop: 50, ...B, fontWeight: 600, fontSize: 36, color: a, opacity: q}}>— {s.by}</div> : null}
    </AbsoluteFill></AbsoluteFill>);
};

const StepText: React.FC<{text: string}> = ({text}) => {
  const k = text.indexOf(SITE);
  if (k < 0) return <>{text}</>;
  return <>{text.slice(0, k).trim()}<div dir="ltr" style={{fontSize: '.82em', opacity: .85, textAlign: 'right'}}>{text.slice(k)}</div></>;
};

const StepsS: React.FC<{s: Extract<Scene, {type: 'steps'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500; const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const cols = s.steps.length <= 4 ? 1 : 2; const foot = useIn(40); const l = useLight();
  return (<AbsoluteFill><Bg accent={a} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '240px 80px 140px' : '170px 70px 70px', justifyContent: 'center'}}>
      <div><Kicker text={s.kicker} accent={a} /></div>
      <div style={{height: 26}} />
      <div style={{textWrap: 'balance'} as React.CSSProperties}><Words text={s.title} size={tall ? 84 : 66} /></div>
      <div style={{display: 'grid', gridTemplateColumns: cols === 1 ? '1fr' : '1fr 1fr', gap: tall ? 26 : 20, marginTop: tall ? 60 : 40}}>
        {s.steps.map((st, i) => {
          const p = spring({frame: f - 20 - i * 5, fps, config: {damping: 15}});
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: tall ? '30px 30px' : (cols === 1 ? '22px 28px' : '22px 24px'), borderRadius: 28, background: l ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.07)', border: bord(l, .14), boxShadow: l ? '0 14px 30px -18px rgba(60,40,20,.35)' : undefined, backdropFilter: 'blur(10px)', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
            <div style={{...H, width: tall ? 74 : 60, height: tall ? 74 : 60, flex: 'none', borderRadius: 20, background: a, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: tall ? 40 : 32}}>{i + 1}</div>
            <div style={{...B, fontWeight: 600, fontSize: tall ? 40 : (cols === 1 ? 34 : 30), color: fg(l), lineHeight: 1.3}}><StepText text={st} /></div></div>;
        })}
      </div>
      {s.foot ? <div style={{marginTop: tall ? 56 : 40, alignSelf: 'center', ...B, fontSize: tall ? 32 : 28, color: fg(l), opacity: .9 * foot, padding: '14px 34px', borderRadius: 999, border: bord(l)}}>{s.foot} <Ltr>{WA}</Ltr></div> : null}
    </AbsoluteFill></AbsoluteFill>);
};

const GridS: React.FC<{s: Extract<Scene, {type: 'grid'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height, fps} = useVideoConfig(); const tall = height > 1500; const f = useCurrentFrame();
  const n = s.covers.length; const sq = s.covers[0].includes('.'); const w = sq ? (tall ? 400 : 330) : (tall ? 330 : 270); const ht = sq ? w : w * 1.5;
  return (<AbsoluteFill><Bg accent={a} cover={s.covers[0]} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '230px 80px 120px' : '150px 70px 50px', alignItems: 'center', textAlign: 'center'}}>
      <Kicker text={s.kicker} accent={a} />
      <div style={{height: 20}} />
      <Words text={s.title} size={tall ? 86 : 68} />
      {s.sub ? <div style={{...B, fontSize: tall ? 38 : 32, color: sub(useLight()), marginTop: 14, opacity: useIn(24)}}>{s.sub}</div> : null}
      <div style={{position: 'relative', height: ht + 60 + (sq ? 60 : 0), width: '100%', marginTop: tall ? 90 : 36}}>
        {s.covers.map((c, i) => {
          const p = spring({frame: f - 16 - i * 4, fps, config: {damping: 14}});
          const off = i - (n - 1) / 2; const rot = off * 9 * p; const x = off * (w * 0.58) * p;
          return <Img key={i} src={cov(c)} style={{position: 'absolute', left: '50%', top: Math.abs(off) * 26, width: w, height: sq ? w : undefined, objectFit: 'cover', marginLeft: -w / 2, transform: `translateX(${x}px) rotate(${rot}deg) translateY(${(1 - p) * 200}px)`, zIndex: 10 - Math.abs(Math.round(off * 2)), borderRadius: sq ? 26 : 10, boxShadow: '0 40px 70px -20px rgba(0,0,0,.7)', opacity: p}} />;
        })}
      </div>
    </AbsoluteFill></AbsoluteFill>);
};

const CtaS: React.FC<{s: Extract<Scene, {type: 'cta'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500;
  const p = useIn(2), q = useIn(16), r = useIn(26); const l = useLight();
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} />
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl', textAlign: 'center', padding: 80, color: fg(l)}}>
      <div style={{background: '#fff', borderRadius: tall ? 40 : 34, padding: tall ? '30px 38px' : '24px 30px', transform: `scale(${p})`, boxShadow: l ? '0 18px 50px -18px rgba(60,40,20,.35)' : '0 18px 50px -18px rgba(0,0,0,.6)'}}>
        <Img src={staticFile('logo-m.png')} style={{width: tall ? 230 : 180, height: 'auto', display: 'block', objectFit: 'contain'}} /></div>
      <div style={{...H, fontSize: tall ? 88 : 70, marginTop: 50, opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>{s.line1 ?? 'اطلبه الآن من متجرنا'}</div>
      {s.line2 ? <div style={{...B, fontSize: tall ? 40 : 34, marginTop: 14, opacity: .85 * q}}>{s.line2}</div> : null}
      <div style={{marginTop: tall ? 60 : 40, background: a, color: C.ink, ...B, fontWeight: 600, fontSize: tall ? 50 : 42, padding: tall ? '26px 60px' : '20px 48px', borderRadius: 999, transform: `scale(${r})`, boxShadow: `0 20px 60px -10px ${a}`}}>
        <Ltr>{SITE}{s.shop === false ? '' : '/shop'}</Ltr></div>
      <div style={{display: 'flex', gap: 20, marginTop: 34, opacity: r, ...B, fontSize: tall ? 32 : 28}}>
        <div style={{padding: '14px 30px', borderRadius: 999, border: bord(l)}}>واتساب <Ltr>{WA}</Ltr></div>
        <div style={{padding: '14px 30px', borderRadius: 999, border: bord(l)}}>الدفع عند الاستلام · 58 ولاية</div>
      </div>
    </AbsoluteFill></AbsoluteFill>);
};

const One: React.FC<{s: Scene}> = ({s}) => <LightCtx.Provider value={!!s.light}><OneIn s={s} /></LightCtx.Provider>;
const OneIn: React.FC<{s: Scene}> = ({s}) =>
  s.type === 'hook' ? <HookS s={s} /> : s.type === 'book' ? <BookS s={s} /> : s.type === 'quote' ? <QuoteS s={s} /> :
  s.type === 'steps' ? <StepsS s={s} /> : s.type === 'grid' ? <GridS s={s} /> : s.type === 'shelf' ? <ShelfS s={s} /> : <CtaS s={s} />;

const Fade: React.FC<{len: number; first: boolean; last: boolean; children: React.ReactNode}> = ({len, first, last, children}) => {
  const f = useCurrentFrame();
  const i = first ? 1 : interpolate(f, [0, T], [0, 1], {extrapolateRight: 'clamp'});
  const o = last ? 1 : interpolate(f, [len - T, len], [1, 0], {extrapolateLeft: 'clamp'});
  return <AbsoluteFill style={{opacity: Math.min(i, o), transform: `scale(${1.04 - 0.04 * i})`}}>{children}</AbsoluteFill>;
};

export const Modern: React.FC<ModernProps> = ({scenes, music, progress}) => {
  const f = useCurrentFrame(); const {fps, durationInFrames} = useVideoConfig();
  let at = 0;
  const seqs = scenes.map((s, i) => {
    const len = sceneLen(s, fps); const from = at; at += len - T;
    return <Sequence key={i} from={from} durationInFrames={len}><Fade len={len} first={i === 0} last={i === scenes.length - 1}><One s={s} /></Fade></Sequence>;
  });
  const end = interpolate(f, [durationInFrames - 10, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.ink, opacity: scenes.length > 1 ? end : 1}}>
      <style>{FONTS}</style>
      {seqs}
      <Grain />
      {progress ? <div style={{position: 'absolute', top: 30, left: 60, right: 60, height: 6, borderRadius: 3, background: 'rgba(128,128,128,.28)'}}>
        <div style={{height: 6, borderRadius: 3, background: C.gold, width: `${(f / durationInFrames) * 100}%`}} /></div> : null}
      {music ? <Audio src={staticFile(music)} /> : null}
    </AbsoluteFill>
  );
};
