import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Modern editorial templates for Marouchka (2026-12). One composition plays a list of scenes;
// a still is the same composition rendered at a settled frame of one scene.
export const SITE = 'editionsmarouchka.com';
export const WA = '0697717050';
const C = {ink: '#0f1016', ink2: '#1b1d27', gold: '#d8b36a', paper: '#f7f2ea', wine: '#7a1328'};

export type Scene =
  | {type: 'hook'; dur?: number; cover?: string; kicker?: string; text: string; accent?: string}
  | {type: 'book'; dur?: number; cover: string; accent?: string; kicker?: string; title: string; author?: string; hook?: string; badge?: string; ltr?: boolean; photo?: boolean}
  | {type: 'quote'; dur?: number; text: string; by?: string; cover?: string; accent?: string}
  | {type: 'steps'; dur?: number; kicker?: string; title: string; steps: string[]; accent?: string}
  | {type: 'grid'; dur?: number; kicker?: string; title: string; sub?: string; covers: string[]; accent?: string}
  | {type: 'cta'; dur?: number; line1?: string; line2?: string; cover?: string; accent?: string; shop?: boolean};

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

const Brand: React.FC<{light?: boolean}> = ({light}) => {
  const {height} = useVideoConfig();
  return (
    <div style={{position: 'absolute', top: height > 1500 ? 70 : 48, right: 64, left: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'rtl'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('logo-m.png')} style={{width: 74, height: 74, borderRadius: 20, background: '#fff', padding: 8, objectFit: 'contain'}} />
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

const Words: React.FC<{text: string; size: number; delay?: number; color?: string; font?: React.CSSProperties}> = ({text, size, delay = 8, color = '#fff', font = H}) => {
  const f = useCurrentFrame();
  return (
    <div style={{...font, fontSize: size, lineHeight: 1.35, color, direction: 'rtl'}}>
      {text.split(' ').map((w, i) => {
        const o = interpolate(f, [delay + i * 3, delay + i * 3 + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <span key={i} style={{display: 'inline-block', opacity: o, transform: `translateY(${(1 - o) * 26}px)`, filter: `blur(${(1 - o) * 6}px)`, marginLeft: size * 0.22}}>{w}</span>;
      })}
    </div>
  );
};

// Spine side follows the book's language: Arabic books bind on the RIGHT, French/English on the LEFT.
const Cover3D: React.FC<{src: string; w: number; delay?: number; accent: string; ltr?: boolean}> = ({src, w, delay = 6, accent, ltr = false}) => {
  const f = useCurrentFrame(); const p = useIn(delay); const k = ltr ? 1 : -1;
  const ry = k * (interpolate(p, [0, 1], [-38, -12]) + Math.sin(f / 22) * 3);
  const rad = ltr ? '6px 14px 14px 6px' : '14px 6px 6px 14px';
  return (
    <div style={{perspective: 1800, width: w}}>
      <div style={{position: 'relative', transform: `rotateY(${ry}deg) rotateX(4deg) translateY(${(1 - p) * 120 + Math.sin(f / 18) * 6}px) scale(${0.85 + 0.15 * p})`, opacity: p, transformStyle: 'preserve-3d'}}>
        <Img src={src} style={{width: w, display: 'block', borderRadius: rad, boxShadow: `0 60px 90px -20px rgba(0,0,0,.65), 0 0 0 1px rgba(255,255,255,.08), ${k * -30}px 40px 120px -40px ${accent}`}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: rad, background: `linear-gradient(${ltr ? 100 : 260}deg, rgba(255,255,255,.28) 0%, rgba(255,255,255,0) 18%, rgba(0,0,0,0) 80%, rgba(0,0,0,.25) 100%)`}} />
        <div style={{position: 'absolute', top: 0, bottom: 0, [ltr ? 'left' : 'right']: 0, width: 16, background: `linear-gradient(${ltr ? 90 : 270}deg, rgba(0,0,0,.35), rgba(255,255,255,.12), rgba(0,0,0,0))`, borderRadius: ltr ? '6px 0 0 6px' : '0 6px 6px 0'}} />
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

const Bg: React.FC<{accent: string; cover?: string; light?: boolean}> = ({accent, cover, light}) => {
  const f = useCurrentFrame();
  if (light) return <AbsoluteFill style={{background: `radial-gradient(120% 80% at 80% 10%, #fff 0%, ${C.paper} 60%, #efe6d6 100%)`}} />;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {cover ? <Img src={cov(cover)} style={{position: 'absolute', inset: -80, width: 'calc(100% + 160px)', height: 'calc(100% + 160px)', objectFit: 'cover', filter: 'blur(70px) saturate(1.8) brightness(.8)', opacity: .7, transform: `scale(${1.1 + f / 2000})`}} /> : null}
      <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 35%, ${accent}55 0%, ${C.ink}cc 55%, ${C.ink} 100%)`}} />
    </AbsoluteFill>
  );
};

const HookS: React.FC<{s: Extract<Scene, {type: 'hook'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const line = useIn(18);
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} /><Brand />
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 90px', direction: 'rtl', textAlign: 'right'}}>
      <div><Kicker text={s.kicker} accent={a} /></div>
      <div style={{height: 36}} />
      <Words text={s.text} size={height > 1500 ? 104 : 86} />
      <div style={{marginTop: 46, height: 6, width: 220 * line, background: a, borderRadius: 3}} />
    </AbsoluteFill></AbsoluteFill>);
};

const BookS: React.FC<{s: Extract<Scene, {type: 'book'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500;
  const t = useIn(16), h = useIn(26), b = useIn(30);
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '220px 80px 140px' : '150px 70px 70px', display: 'flex', flexDirection: tall ? 'column' : 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: tall ? 70 : 56}}>
      <div style={{position: 'relative'}}>
        {s.photo ? <Photo src={cov(s.cover)} w={tall ? 760 : 500} accent={a} /> : <Cover3D src={cov(s.cover)} w={tall ? 560 : 470} accent={a} ltr={s.ltr} />}
        {s.badge ? <div style={{position: 'absolute', top: -20, right: -26, ...B, fontWeight: 600, fontSize: 28, background: a, color: C.ink, padding: '10px 26px', borderRadius: 999, transform: `scale(${b}) rotate(6deg)`}}>{s.badge}</div> : null}
      </div>
      <div style={{flex: tall ? undefined : 1, textAlign: tall ? 'center' : 'right', color: '#fff'}}>
        <Kicker text={s.kicker} accent={a} delay={12} />
        <div style={{...H, fontSize: tall ? 92 : 76, lineHeight: 1.2, marginTop: 26, opacity: t, transform: `translateY(${(1 - t) * 40}px)`}}>{s.title}</div>
        {s.author ? <div style={{...B, fontSize: tall ? 38 : 32, opacity: .8 * t, marginTop: 12}}>{s.author}</div> : null}
        {s.hook ? <div style={{...B, fontSize: tall ? 40 : 32, lineHeight: 1.6, marginTop: 30, opacity: h, color: '#f3eee6', borderRight: tall ? undefined : `5px solid ${a}`, paddingRight: tall ? 0 : 24}}>{s.hook}</div> : null}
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

const StepsS: React.FC<{s: Extract<Scene, {type: 'steps'}>}> = ({s}) => {
  const a = s.accent ?? C.gold; const {height} = useVideoConfig(); const tall = height > 1500; const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return (<AbsoluteFill><Bg accent={a} /><Brand />
    <AbsoluteFill style={{direction: 'rtl', padding: tall ? '240px 80px 120px' : '160px 70px 60px', justifyContent: 'center'}}>
      <div><Kicker text={s.kicker} accent={a} /></div>
      <div style={{height: 26}} />
      <Words text={s.title} size={tall ? 84 : 66} />
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: tall ? 26 : 20, marginTop: tall ? 60 : 40}}>
        {s.steps.map((st, i) => {
          const p = spring({frame: f - 20 - i * 5, fps, config: {damping: 15}});
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: tall ? '30px 28px' : '22px 24px', borderRadius: 28, background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.14)', backdropFilter: 'blur(10px)', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
            <div style={{...H, width: tall ? 74 : 60, height: tall ? 74 : 60, flex: 'none', borderRadius: 20, background: a, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: tall ? 40 : 32}}>{i + 1}</div>
            <div style={{...B, fontWeight: 600, fontSize: tall ? 36 : 30, color: '#fff', lineHeight: 1.3}}>{st}</div></div>;
        })}
      </div>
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
      {s.sub ? <div style={{...B, fontSize: tall ? 38 : 32, color: '#e9e4da', marginTop: 14, opacity: useIn(24)}}>{s.sub}</div> : null}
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
  const p = useIn(2), q = useIn(16), r = useIn(26);
  return (<AbsoluteFill><Bg accent={a} cover={s.cover} />
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl', textAlign: 'center', padding: 80, color: '#fff'}}>
      <Img src={staticFile('logo-m.png')} style={{width: tall ? 220 : 170, background: '#fff', borderRadius: 44, padding: 22, transform: `scale(${p})`}} />
      <div style={{...H, fontSize: tall ? 88 : 70, marginTop: 50, opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>{s.line1 ?? 'اطلبه الآن من متجرنا'}</div>
      {s.line2 ? <div style={{...B, fontSize: tall ? 40 : 34, marginTop: 14, opacity: .85 * q}}>{s.line2}</div> : null}
      <div style={{marginTop: tall ? 60 : 40, background: a, color: C.ink, ...B, fontWeight: 600, fontSize: tall ? 50 : 42, padding: tall ? '26px 60px' : '20px 48px', borderRadius: 999, transform: `scale(${r})`, boxShadow: `0 20px 60px -10px ${a}`}}>
        <Ltr>{SITE}{s.shop === false ? '' : '/shop'}</Ltr></div>
      <div style={{display: 'flex', gap: 20, marginTop: 34, opacity: r, ...B, fontSize: tall ? 32 : 28}}>
        <div style={{padding: '14px 30px', borderRadius: 999, border: '1px solid rgba(255,255,255,.3)'}}>واتساب <Ltr>{WA}</Ltr></div>
        <div style={{padding: '14px 30px', borderRadius: 999, border: '1px solid rgba(255,255,255,.3)'}}>الدفع عند الاستلام · 58 ولاية</div>
      </div>
    </AbsoluteFill></AbsoluteFill>);
};

const One: React.FC<{s: Scene}> = ({s}) =>
  s.type === 'hook' ? <HookS s={s} /> : s.type === 'book' ? <BookS s={s} /> : s.type === 'quote' ? <QuoteS s={s} /> :
  s.type === 'steps' ? <StepsS s={s} /> : s.type === 'grid' ? <GridS s={s} /> : <CtaS s={s} />;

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
      {progress ? <div style={{position: 'absolute', top: 30, left: 60, right: 60, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.18)'}}>
        <div style={{height: 6, borderRadius: 3, background: C.gold, width: `${(f / durationInFrames) * 100}%`}} /></div> : null}
      {music ? <Audio src={staticFile(music)} /> : null}
    </AbsoluteFill>
  );
};
