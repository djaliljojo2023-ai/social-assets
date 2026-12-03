import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export type ReelProps = {
  brand: 'marouchka' | 'brothers';
  kicker: string;
  title: string;
  subtitle: string;
  cta: string;
  music?: string; // file inside studio/public, e.g. "music.wav"
};

export const reelSchemaDefaults: ReelProps = {
  brand: 'marouchka',
  kicker: 'دار ماروشكا للنشر',
  title: 'اقرأ أكثر… تعِش أكثر',
  subtitle: 'كتب جديدة كل أسبوع',
  cta: 'تابعونا',
};

const THEMES = {
  marouchka: {bg1: '#1b1430', bg2: '#4a2c6f', accent: '#f2b84b', ink: '#ffffff', logo: 'logo-m.png'},
  brothers: {bg1: '#0c2a43', bg2: '#13627a', accent: '#ffd166', ink: '#ffffff', logo: 'logo-bs.png'},
};

const fontCss = [400, 700, 800]
  .map((w) => `@font-face{font-family:'Cairo';font-weight:${w};src:url('${staticFile(`fonts/cairo-arabic-${w}-normal.woff2`)}') format('woff2');}
@font-face{font-family:'Cairo';font-weight:${w};src:url('${staticFile(`fonts/cairo-latin-${w}-normal.woff2`)}') format('woff2');unicode-range:U+0000-00FF;}`)
  .join('\n');

export const Reel: React.FC<ReelProps> = ({brand, kicker, title, subtitle, cta, music}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, height} = useVideoConfig();
  const t = THEMES[brand] ?? THEMES.marouchka;
  const pop = (d: number) => spring({frame: frame - d, fps, config: {damping: 14, mass: 0.7}});
  const glow = interpolate(frame, [0, durationInFrames], [0, 360]);
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});

  return (
    <AbsoluteFill style={{fontFamily: 'Cairo, sans-serif', direction: 'rtl', opacity: fadeOut,
      background: `linear-gradient(160deg, ${t.bg1}, ${t.bg2})`}}>
      <style>{fontCss}</style>
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', filter: 'blur(120px)',
        background: t.accent, opacity: 0.22, left: 90 + 120 * Math.cos((glow * Math.PI) / 180),
        top: height / 2 - 450 + 160 * Math.sin((glow * Math.PI) / 180)}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: 90, textAlign: 'center', color: t.ink}}>
        <Img src={staticFile(t.logo)} style={{width: 200, padding: 24, borderRadius: 40, background: '#fff', marginBottom: 50, transform: `scale(${pop(0)})`}} />
        <div style={{fontSize: 44, fontWeight: 700, color: t.accent, opacity: pop(8)}}>{kicker}</div>
        <div style={{fontSize: 110, fontWeight: 800, lineHeight: 1.25, margin: '30px 0',
          transform: `translateY(${(1 - pop(14)) * 80}px)`, opacity: pop(14)}}>{title}</div>
        <div style={{fontSize: 52, fontWeight: 400, opacity: pop(26)}}>{subtitle}</div>
        <div style={{marginTop: 70, padding: '22px 64px', borderRadius: 999, background: t.accent, color: t.bg1,
          fontSize: 48, fontWeight: 800, transform: `scale(${pop(40)})`}}>{cta}</div>
      </AbsoluteFill>
      {music ? <Audio src={staticFile(music)} /> : null}
    </AbsoluteFill>
  );
};
