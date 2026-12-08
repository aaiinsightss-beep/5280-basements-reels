// v3 kit: reference-style type (tight grotesk + serif), smooth eased camera, velocity motion blur, film texture.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/InterTight';
import {FONT, f} from '../theme';
import {WORDS} from '../words';

export const IT = loadFont('normal', {weights: ['300', '400', '500', '600', '700', '800'], subsets: ['latin']}).fontFamily;
export const SERIF = FONT.serif;
export const SERIF_I = FONT.serifItalic;
export const MONO = FONT.mono;
export const C = {gold: '#E8C38B', navy: '#233D48', leather: '#8E4A2B', hot: '#B9562A', cream: '#F6EBE2', ground: '#15110E', ink: '#3A1C10'};
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const E = {
  expo: Easing.bezier(0.16, 1, 0.3, 1), // fast start, long slow landing
  quart: Easing.bezier(0.25, 1, 0.5, 1),
  cubic: Easing.bezier(0.33, 1, 0.68, 1),
  io: Easing.bezier(0.65, 0, 0.35, 1), // slow - fast - slow
  sine: Easing.inOut(Easing.sin),
  back: Easing.bezier(0.34, 1.4, 0.64, 1),
};
export const ip = (fr: number, a: number, d: number, ease: (n: number) => number = E.expo) => interpolate(fr, [a, a + d], [0, 1], {...cl, easing: ease});
export const wt = (i: number) => f(WORDS[i].s); // frame of a spoken word
export const low = (w: string) => (/^(I|I'm|Denver|Metro)[,.?]?$/.test(w) ? w : w.toLowerCase()).replace(/[,.]$/, '');
export const say = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => ({t: low(WORDS[a + k].w), at: wt(a + k)}));

export const GOLD: React.CSSProperties = {
  // CC Light Sweep (user recipe: −30°, sharp, wide, static, Add) as a wide white band over the gold fill, then the gold depth gradient
  backgroundImage:
    'linear-gradient(120deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0) 12%,rgba(255,255,255,.30) 42%,rgba(255,255,255,.30) 58%,rgba(255,255,255,0) 88%,rgba(255,255,255,0) 100%),' +
    'linear-gradient(180deg,#F8E2BC 0%,#E8C38B 40%,#D9AE70 78%,#C29256 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  // background-clip:text only paints inside the element's box; tight line-heights made that box shorter than the glyphs,
  // slicing round bottoms (e, o, m) and descenders (y). Invisible padding, cancelled by negative margin, keeps every glyph whole.
  padding: '0.22em 0.1em 0.32em',
  margin: '-0.22em -0.1em -0.32em',
};
// Deep Glow on keywords (user recipe: radius 200, exposure 0.04): a faint wide halo in the gold, plus a small dark contact shadow for legibility
export const GLOWF = 'drop-shadow(0 3px 5px rgba(0,0,0,.55)) drop-shadow(0 8px 26px rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(232,195,139,.30)) drop-shadow(0 0 60px rgba(232,195,139,.16))';
// Deep Glow on other text on dark (user recipe: exposure 0.02, radius 200–300): a barely visible white halo
// v2: soft premium shadow under every white line (user note: text not visible on bright b-roll)
export const LEADGLOW = '0 2px 4px rgba(0,0,0,.6), 0 6px 26px rgba(0,0,0,.6), 0 0 18px rgba(255,255,255,.12), 0 0 50px rgba(255,255,255,.06)';
export const SOFT = '0 2px 4px rgba(0,0,0,.6), 0 6px 26px rgba(0,0,0,.6)';

// v2: captions sit on cuts. Inside a caption, nothing appears before its (cut-snapped) start, and anything due
// within 8 frames after the start appears exactly on it, so the first words land on the cut frame.
export const FloorCtx = createContext<number | null>(null);
export const useSnap = () => {
  const fl = useContext(FloorCtx);
  return (at: number) => (fl === null ? at : at < fl + 8 ? fl : at);
};

// one word / phrase: slides in (up by default; dir 'down' or 'left'), never scales
export const In: React.FC<{at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties; y?: number; b?: number; dir?: 'up' | 'down' | 'left'}> = ({at: at0, dur = 14, children, style, y = 0.5, b = 8, dir = 'up'}) => {
  const fr = useCurrentFrame();
  const at = useSnap()(at0);
  const p = ip(fr, at, dur, E.expo);
  const d = 1 - p;
  const tr = dir === 'left' ? `translateX(${d * 1.1}em)` : `translateY(${d * (dir === 'down' ? -y : y)}em)`;
  return <span style={{display: 'inline-block', opacity: ip(fr, at, 4, E.cubic), transform: tr, filter: p < 0.98 ? `blur(${d * b}px)` : undefined, whiteSpace: 'pre', wordSpacing: '0.1em', ...style}}>{children}</span>;
};
// words that follow the voice
export const Say: React.FC<{a: number; b: number; lead?: number; style?: React.CSSProperties}> = ({a, b, lead = 1, style}) => (
  <span style={style}>
    {say(a, b).map((w, i) => (
      <In key={i} at={w.at - lead}>
        {(i ? ' ' : '') + w.t}
      </In>
    ))}
  </span>
);

// film texture: animated grain + vignette
export const Tex: React.FC<{o?: number; vig?: number; id?: string}> = ({o = 0.22, vig = 0.55, id = 'g3'}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', opacity: o, mixBlendMode: 'overlay'}}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={fr % 9} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter={`url(#${id})`} />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,${vig}) 100%)`}} />
    </AbsoluteFill>
  );
};

// full-screen scene. Enters with one of several transitions (about 1 s, expo: fast start, long slow landing),
// drifts with a slow sine zoom, and can leave with its own exit move. It stays on screen under the next scene's entry.
type Tin = 'zoom' | 'up' | 'down' | 'left' | 'right' | 'iris' | 'spin' | 'flash';
type Tout = 'zoom' | 'up' | 'down' | 'left' | 'right';
const IN_DUR = 32;
const OUT_DUR = 13;
const EASE_IN = Easing.bezier(0.5, 0, 0.9, 0.4);
export const Scene: React.FC<{s: number; e: number; bg?: string; z?: [number, number]; tin?: Tin; tout?: Tout; hold?: number; children: React.ReactNode}> = ({s, e, bg = '#000', z = [1, 1.06], tin = 'zoom', tout, hold = 34, children}) => {
  const fr = useCurrentFrame();
  const a = f(s);
  const b = f(e);
  const X = tout ? OUT_DUR : hold;
  if (fr < a || fr >= b + X) return null;
  const p = ip(fr, a, IN_DUR, E.expo);
  const vel = p - ip(fr - 1, a, IN_DUR, E.expo);
  const drift = interpolate(fr, [a, b + X], z, {...cl, easing: E.sine});
  let tr = '';
  let blur = 0;
  let clip: string | undefined;
  let flash = 0;
  if (tin === 'zoom') {
    tr = `scale(${1 + 0.34 * (1 - p)})`;
    blur = (1 - p) * 36;
  } else if (tin === 'spin') {
    tr = `rotate(${(1 - p) * -16}deg) scale(${1 + 0.55 * (1 - p)})`;
    blur = (1 - p) * 30;
  } else if (tin === 'iris') {
    clip = `circle(${p * 128}% at 50% 62%)`;
    tr = `scale(${1 + 0.14 * (1 - p)})`;
  } else if (tin === 'flash') {
    tr = `scale(${1 + 0.22 * (1 - p)})`;
    blur = (1 - p) * 22;
    flash = 1 - ip(fr, a, 9, E.cubic);
  } else {
    const d = tin === 'up' ? [0, 1] : tin === 'down' ? [0, -1] : tin === 'left' ? [1, 0] : [-1, 0];
    tr = `translate(${d[0] * (1 - p) * 1080}px, ${d[1] * (1 - p) * 1920}px)`;
    blur = Math.min(44, vel * (d[0] ? 1080 : 1920) * 0.4);
  }
  let op = 1;
  if (tout && fr >= b) {
    const q = ip(fr, b, OUT_DUR, EASE_IN);
    const qv = q - ip(fr - 1, b, OUT_DUR, EASE_IN);
    if (tout === 'zoom') {
      tr = `scale(${1 + 1.1 * q})`;
      blur = q * 34;
      op = 1 - q * q;
    } else {
      const d = tout === 'up' ? [0, -1] : tout === 'down' ? [0, 1] : tout === 'left' ? [-1, 0] : [1, 0];
      tr = `translate(${d[0] * q * 1080}px, ${d[1] * q * 1920}px)`;
      blur = Math.min(44, qv * (d[0] ? 1080 : 1920) * 0.4);
    }
  }
  return (
    <>
      <AbsoluteFill style={{background: bg, overflow: 'hidden', transform: tr, opacity: op, clipPath: clip, filter: blur > 0.4 ? `blur(${blur}px)` : undefined}}>
        <AbsoluteFill style={{transform: `scale(${drift})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
      {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.85}} />}
    </>
  );
};

// object that flies in; blur follows its speed (motion blur), expo-out so it starts fast and lands slow
export const Fly: React.FC<{at: number; from: [number, number]; dur?: number; rot?: number; rot0?: number; sc0?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, from, dur = 36, rot = 0, rot0 = 0, sc0 = 0.82, children, style}) => {
  const fr = useCurrentFrame();
  if (fr < at) return null;
  const pos = (t: number) => {
    const p = ip(t, at, dur, E.expo);
    return [(1 - p) * from[0], (1 - p) * from[1], p];
  };
  const [x, y, p] = pos(fr);
  const [x0, y0] = pos(fr - 1);
  const v = Math.hypot(x - x0, y - y0);
  const live = Math.sin((fr - at) / 19) * 4;
  return <div style={{position: 'absolute', transform: `translate(${x}px, ${y + live}px) rotate(${rot0 + (rot - rot0) * p}deg) scale(${sc0 + (1 - sc0) * p})`, filter: v > 1.5 ? `blur(${Math.min(46, v * 0.5)}px)` : undefined, ...style}}>{children}</div>;
};

// eased scale move with blur from its speed (for smooth zoom in / out on an object)
export const zoomMove = (fr: number, keys: {at: number; to: number; dur: number}[], base = 1) => {
  const val = (t: number) => {
    let v = base;
    for (const k of keys) v = v + (k.to - v) * ip(t, k.at, k.dur, E.io);
    return v;
  };
  const s = val(fr);
  return {s, blur: Math.min(22, Math.abs(s - val(fr - 1)) * 520)};
};

export const Photo: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties; pos?: string; filter?: string; zoom?: number}> = ({src, w, h, style, pos = '50% 50%', filter, zoom = 1}) => (
  <div style={{width: w, height: h, overflow: 'hidden', ...style}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter, transform: `scale(${zoom})`}} />
  </div>
);

// pixel-art sprite from a string map
export const Px: React.FC<{map: string[]; pal: Record<string, string>; u?: number; style?: React.CSSProperties}> = ({map, pal, u = 10, style}) => (
  <div style={{position: 'relative', width: map[0].length * u, height: map.length * u, ...style}}>
    {map.flatMap((row, y) => row.split('').map((ch, x) => (pal[ch] ? <div key={x + '_' + y} style={{position: 'absolute', left: x * u, top: y * u, width: u + 0.5, height: u + 0.5, background: pal[ch]}} /> : null)))}
  </div>
);

// caps lines, one keyword in a pill; lines share a left edge (reference: "ON THE [VERGE OF] LOSING THE PLOT")
export type Seg = {t: string; i: number; pill?: boolean; sm?: boolean; dim?: boolean};
export const PillLines: React.FC<{lines: Seg[][]; size?: number; weight?: number; pillBg?: string; pillFg?: string; color?: string}> = ({lines, size = 56, weight = 500, pillBg = C.cream, pillFg = C.hot, color = C.cream}) => {
  const fr = useCurrentFrame();
  const snap = useSnap();
  return (
    <div style={{display: 'inline-block', textAlign: 'left', fontFamily: IT, fontWeight: weight, fontSize: size, letterSpacing: '-0.04em', lineHeight: 1.2, color, textTransform: 'uppercase', textShadow: SOFT}}>
      {lines.map((ln, n) => (
        <div key={n} style={{whiteSpace: 'nowrap', fontSize: ln[0].sm ? '0.72em' : undefined, marginBottom: ln[0].sm ? '-0.1em' : undefined}}>
          {ln.map((g, j) => {
            const at = snap(wt(g.i) - 1);
            if (!g.pill) return <In key={j} at={at} dir={n % 2 ? 'left' : 'up'} style={{color: g.dim ? 'rgba(255,255,255,.6)' : undefined, marginRight: j < ln.length - 1 ? '0.22em' : 0}}>{g.t}</In>;
            const p = ip(fr, snap(at - 6), 18, E.expo);
            return (
              <span key={j} style={{display: 'inline-block', position: 'relative', padding: '0 0.5em', marginRight: j < ln.length - 1 ? '0.26em' : 0, textShadow: 'none'}}>
                <span style={{position: 'absolute', inset: '0.07em 0', borderRadius: 999, background: pillBg, transform: `scaleX(${p})`, transformOrigin: '0 50%', boxShadow: '0 6px 24px rgba(0,0,0,.35)'}} />
                <In at={at - 1} style={{position: 'relative', color: pillFg}}>{g.t}</In>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
