// Premium finish helpers (user's After Effects recording, 2026-12-04):
// Difference flash (6 f: dark -> negative -> dark), Difference blocks (2-3 shapes for a few frames),
// real motion-blur trails (sub-frame copies), heavier film texture.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';

/* ── Difference flash: Adjustment layer in Difference mode with exposure keyed 0 -> 7 -> 0 over 6 frames ── */
export const flashSlope = (fr: number, starts: number[]) => {
  for (const s of starts) {
    const k = fr - s;
    if (k >= 0 && k < 6) return Math.pow(2, 7 * Math.sin((Math.PI * k) / 5));
  }
  return null;
};
export const FlashDefs: React.FC<{slope: number}> = ({slope}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="dflash" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
      <feComponentTransfer in="SourceGraphic" result="b">
        <feFuncR type="linear" slope={slope} />
        <feFuncG type="linear" slope={slope} />
        <feFuncB type="linear" slope={slope} />
      </feComponentTransfer>
      <feBlend mode="difference" in="b" in2="SourceGraphic" />
    </filter>
  </svg>
);

/* ── Difference blocks: plain rectangles in Difference mode, each alive only a few frames ── */
export type Burst = {at: number; seed: string; n?: number; area?: [number, number, number, number]; big?: boolean; color?: string};
export const Blocks: React.FC<{bursts: Burst[]}> = ({bursts}) => {
  const fr = useCurrentFrame();
  const out: React.ReactNode[] = [];
  bursts.forEach((b, bi) => {
    if (fr < b.at - 1 || fr > b.at + 10) return;
    const [x0, y0, x1, y1] = b.area ?? [50, 930, 1030, 1560];
    const n = b.n ?? 3;
    for (let i = 0; i < n; i++) {
      const r = (k: string) => random(b.seed + i + k);
      const start = b.at + Math.floor(r('t') * 4);
      const dur = 3 + Math.floor(r('d') * 3);
      if (fr < start || fr >= start + dur) continue;
      const w = b.big ? 300 + r('w') * 480 : 120 + r('w') * 260;
      const h = b.big ? 220 + r('h') * 420 : 44 + r('h') * 110;
      const x = x0 + r('x') * Math.max(1, x1 - x0 - w);
      const y = y0 + r('y') * Math.max(1, y1 - y0 - h);
      out.push(<div key={bi + '_' + i} style={{position: 'absolute', left: x, top: y, width: w, height: h, background: b.color ?? '#E8F0D4', mixBlendMode: 'difference'}} />);
    }
  });
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{out}</AbsoluteFill>;
};

/* ── Motion-blur trail: the element is drawn at several sub-frame times; equal weights give a true smear along its path ── */
export type Pose = {x: number; y: number; r?: number; s?: number; o?: number};
export const Trail: React.FC<{pose: (t: number) => Pose; n?: number; shutter?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({pose, n = 7, shutter = 0.9, children, style}) => {
  const fr = useCurrentFrame();
  const a = pose(fr);
  const b = pose(fr - shutter);
  const moving = Math.hypot(a.x - b.x, a.y - b.y) + Math.abs((a.r ?? 0) - (b.r ?? 0)) * 6 + Math.abs((a.s ?? 1) - (b.s ?? 1)) * 600 > 2.5;
  const k = moving ? n : 1;
  return (
    <>
      {Array.from({length: k}, (_, i) => {
        const p = pose(fr - (i * shutter) / k);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translate(${p.x}px, ${p.y}px) rotate(${p.r ?? 0}deg) scale(${p.s ?? 1})`, transformOrigin: '0 0', opacity: (p.o ?? 1) / (i + 1), ...style}}>
            {children}
          </div>
        );
      })}
    </>
  );
};

/* ── Film texture: two grain sizes + vignette. Visible on light and dark scenes alike ── */
export const Film: React.FC<{o?: number; vig?: number; id: string; light?: boolean}> = ({o = 0.3, vig = 0.5, id, light}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', opacity: o, mixBlendMode: light ? 'multiply' : 'overlay'}}>
        <filter id={id + 'a'} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed={(fr * 7) % 101} />
          <feColorMatrix type="matrix" values={light ? '0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0.9 0.9 0.9 0 -0.95' : '0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0'} />
        </filter>
        <rect width="1080" height="1920" filter={`url(#${id}a)`} />
      </svg>
      <svg width="1080" height="1920" style={{position: 'absolute', opacity: o * 0.55, mixBlendMode: light ? 'multiply' : 'soft-light'}}>
        <filter id={id + 'b'} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="3" seed={(fr * 3) % 53} />
          <feColorMatrix type="matrix" values={light ? '0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.35  0.8 0.8 0.8 0 -0.9' : '0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0'} />
        </filter>
        <rect width="1080" height="1920" filter={`url(#${id}b)`} />
      </svg>
      {vig > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,${vig}) 100%)`}} />}
    </AbsoluteFill>
  );
};
