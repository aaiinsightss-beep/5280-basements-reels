// v3 captions: placed exactly as the user laid them out in the caption layout editor (layout.ts). The style rules below
// are a copy of the editor's elStyle / goldSpan, so the render matches what the user saw there.
// Motion (references/MOTION.md, "Text entrance"): every word rises ~0.45 em from below, out of an 8 px blur and a gold tint,
// on one exponential ease over 0.7 s (settled ~0.35 s), on its spoken word. Shapes (pill, bar) open on a damped spring.
// One element per text from first frame to last: no swaps, so tracking and glow never jump.
import React from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {f} from '../theme';
import {IT, wt} from './k';
import {LAYOUT, LEl, LGroup} from './layout';

export const AR: [number, number][] = [[0, 3.966667], [7.3, 8.966667], [18, 19.3], [24.4, 27.233333], [29.6, 31], [37.5, 41.633333], [46.433333, 51.4]];

const GL = LAYOUT.global;
const NAVY = '#233D48';
const hexA = (h: string, a: number) => {
  const n = parseInt(h.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};
const mix = (a: string, b: string) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round((v + y[i]) / 2).toString(16).padStart(2, '0')).join('');
};
const COL: Record<string, string> = {white: '#FFFFFF', navy: NAVY, cream: '#F6EBE2'};
const sh = GL.shadow as number;
const GOLD: React.CSSProperties = {
  backgroundImage: `linear-gradient(120deg,rgba(255,255,255,0) 12%,rgba(255,255,255,${GL.sheen}) 42%,rgba(255,255,255,${GL.sheen}) 58%,rgba(255,255,255,0) 88%),linear-gradient(180deg,${GL.goldTop} 0%,${GL.gold} 40%,${mix(GL.gold, GL.goldDeep)} 78%,${GL.goldDeep} 100%)`,
  WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent',
  padding: '0.22em 0.1em 0.32em', margin: '-0.22em -0.1em -0.32em', display: 'inline-block',
};
const GOLD_FILTER = `drop-shadow(0 3px 5px rgba(0,0,0,${0.55 * sh / 0.6})) drop-shadow(0 8px 26px rgba(0,0,0,${0.55 * sh / 0.6}))` +
  (GL.glow ? ` drop-shadow(0 0 14px ${hexA(GL.gold, 0.3 * GL.glow)}) drop-shadow(0 0 60px ${hexA(GL.gold, 0.16 * GL.glow)})` : '');
const WHITE_SHADOW = `0 2px 4px rgba(0,0,0,${sh}), 0 6px 26px rgba(0,0,0,${sh})` + (GL.glow ? `, 0 0 18px rgba(255,255,255,${0.12 * GL.glow})` : '');

// the measured AE rise: (1 - e^-6.5p) / (1 - e^-6.5) over 0.7 s
const RISE = 21;
export const rise = (fr: number, at: number) => {
  const p = Math.min(1, Math.max(0, (fr - at) / RISE));
  return (1 - Math.exp(-6.5 * p)) / (1 - Math.exp(-6.5));
};
const mixRgb = (a: string, b: string, p: number) => {
  const x = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16)), y = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16));
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * p)).join(',')})`;
};
// one word / phrase rising into place. `tint`: starts gold and settles into the element's own colour `to`
export const Rise: React.FC<{at: number; children: React.ReactNode; dir?: 'up' | 'left'; tint?: string; to?: string}> = ({at, children, dir = 'up', tint, to}) => {
  const fr = useCurrentFrame();
  if (fr < at) return <span style={{display: 'inline-block', opacity: 0}}>{children}</span>;
  const p = rise(fr, at);
  const d = 1 - p;
  return (
    <span
      style={{
        display: 'inline-block',
        opacity: Math.min(1, p * 2.2),
        transform: dir === 'left' ? `translateX(${d * 0.6}em)` : `translateY(${d * 0.45}em)`,
        filter: d > 0.01 ? `blur(${d * 8}px)` : undefined,
        color: tint && to && d > 0.02 ? mixRgb(tint, to, p) : undefined,
      }}
    >
      {children}
    </span>
  );
};

const El: React.FC<{e: LEl; g: LGroup}> = ({e, g}) => {
  const fr = useCurrentFrame();
  const S = f(g.s), E = f(g.e);
  // timing: anything due within 8 f of the caption start lands on the start (= the cut); nothing arrives later than
  // 24 f before the caption ends, so short trailing lines ("it is", "have to") get time to settle
  const when = (t: number) => Math.max(S, Math.min(t < S + 8 ? S : t, E - 24));
  const base: React.CSSProperties = {
    position: 'absolute', left: e.x, top: e.y, whiteSpace: 'nowrap', lineHeight: 1,
    transform: `translate(${e.anchor === 'center' ? '-50%' : e.anchor === 'right' ? '-100%' : '0'}, -50%)`,
    fontFamily: IT, fontWeight: e.weight, fontSize: e.size, letterSpacing: `${e.track}em`, fontStyle: e.italic ? 'italic' : 'normal',
    textTransform: e.case === 'upper' ? 'uppercase' : e.case === 'lower' ? 'lowercase' : 'none',
  };
  const own = e.color === 'gold' ? NAVY : COL[e.color] ?? e.color;
  const heroAt = when(wt(e.words[0]) - 3);
  const dir = g.anim === 'left' ? 'left' : 'up';

  if (e.box !== 'none') {
    // pill / bar: the shape opens from its edge on a damped spring (w 11, z 0.72), the text rises in while it opens
    const k = spring({frame: fr - (heroAt - 2), fps: 30, config: {stiffness: 121, damping: 15.8, mass: 1}});
    return (
      <div style={{...base, padding: e.box === 'pill' ? '0.1em 0.45em 0.14em' : '0.12em 0.36em 0.16em', color: own}}>
        <span style={{position: 'absolute', inset: 0, borderRadius: e.box === 'pill' ? 999 : '0.18em', background: `linear-gradient(180deg, ${GL.boxTop}, ${GL.box} 45%, ${GL.boxDeep})`, boxShadow: `0 ${0.1 * e.size}px ${0.4 * e.size}px rgba(0,0,0,${0.45 * sh / 0.6})`, transform: `scaleX(${Math.max(0, k)})`, transformOrigin: e.anchor === 'center' ? '50% 50%' : '0 50%', opacity: fr >= heroAt - 2 ? 1 : 0}} />
        <span style={{position: 'relative'}}>
          <Rise at={heroAt + 2}>{e.text}</Rise>
        </span>
      </div>
    );
  }
  if (e.color === 'gold') {
    return (
      <div style={{...base, filter: GOLD_FILTER}}>
        <Rise at={heroAt} dir={dir}>
          <span style={GOLD}>{e.text}</span>
        </Rise>
      </div>
    );
  }
  // plain text: word by word on the spoken words (one block if the text was edited to a different word count)
  const words = e.text.split(' ');
  const n = e.words[1] - e.words[0] + 1;
  const tint = e.role === 'hero' ? undefined : GL.gold;
  return (
    <div style={{...base, color: own, textShadow: own === NAVY ? undefined : WHITE_SHADOW}}>
      {words.length === n ? (
        words.map((w, i) => (
          <React.Fragment key={i}>
            {i ? ' ' : ''}
            <Rise at={when(wt(e.words[0] + i) - 2)} tint={tint} to={own}>{w}</Rise>
          </React.Fragment>
        ))
      ) : (
        <Rise at={when(wt(e.words[0]) - 2)} tint={tint} to={own}>{e.text}</Rise>
      )}
    </div>
  );
};

export const Caps: React.FC = () => {
  const fr = useCurrentFrame();
  const g = LAYOUT.captions.find((c) => fr >= f(c.s) && fr < f(c.e));
  if (!g) return null;
  return (
    <>
      {g.els.map((e) => (
        <El key={g.id + e.id} e={e} g={g} />
      ))}
    </>
  );
};
