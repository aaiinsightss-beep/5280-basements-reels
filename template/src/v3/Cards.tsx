// "We handle the entire project from design, rough-ins, drywall, paint" (27.23–29.6, only 2.4 s on screen).
// v5 note: too short for drawn icons. Three options for the user to pick from; all share the same motion:
// static icons, each item lands on a soft spring (no blur) in an even rhythm so all four have rested ~0.9 s before the cut,
// and the item being said goes gold (+4 % grow), letting go on the next item.
import React from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {f} from '../theme';
import {GOLD, IT, LEADGLOW, wt} from './k';
import {Rise} from './Caps';
import {ICONS} from './Checklist';

export type CardsVariant = 'grid' | 'grid-bw' | 'chips' | 'row';
type Item = {t: string; i: number; icon: string};
const NAVY = '#233D48', BRAND = '232,195,139';
const GOLDBG = 'linear-gradient(180deg,#F8E2BC,#E8C38B 45%,#D2A468)';
const GLASS = 'linear-gradient(165deg, rgba(44,52,56,.88), rgba(12,14,16,.93))';
const SOFT = {stiffness: 140, damping: 17, mass: 1};
const SNAP = {stiffness: 160, damping: 20, mass: 1};
const sp = (fr: number, at: number, c = SOFT) => (fr < at ? 0 : spring({frame: fr - at, fps: 30, config: c}));
const cl01 = (v: number) => Math.min(1, Math.max(0, v));

const Icon: React.FC<{k: string; color: string; size: number; w?: number}> = ({k, color, size, w = 1.7}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {ICONS[k].map((d, n) => <path key={n} d={d} />)}
  </svg>
);
const Heading: React.FC<{text: string; S: number; size?: number}> = ({text, S, size = 38}) => (
  <div style={{fontFamily: IT, fontSize: size, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff', textShadow: LEADGLOW, whiteSpace: 'nowrap'}}>
    <Rise at={S}>{text}</Rise>
  </div>
);

export const Cards: React.FC<{s: number; e: number; label: string; items: Item[]; variant: CardsVariant}> = ({s, e, label, items, variant}) => {
  const fr = useCurrentFrame();
  const S = f(s), End = f(e);
  if (fr < S || fr >= End) return null;
  // even rhythm: first lands 3 f after the cut, the last is in ~0.9 s before the cut
  const step = Math.min(9, Math.floor((End - 30 - (S + 3)) / (items.length - 1)));
  const B = items.map((_, k) => S + 3 + k * step);
  const on = items.map((it, k) => Math.max(B[k] + 4, wt(it.i) - 3));
  const act = (k: number) => sp(fr, on[k], SNAP) - (k < items.length - 1 ? sp(fr, on[k + 1], SNAP) : 0);
  const land = (k: number) => sp(fr, B[k]);

  if (variant === 'grid') {
    // 2 × 2 big glass cards, icon over the word inside each card (the reference picture, larger and calmer)
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
        <Heading text={label} S={S} />
        <div style={{display: 'grid', gridTemplateColumns: '400px 400px', gap: 26}}>
          {items.map((it, k) => {
            const l = land(k), a = act(k), g = a > 0.5;
            return (
              <div key={k} style={{height: 290, borderRadius: 40, background: GLASS, border: `2px solid rgba(${a > 0.01 ? BRAND : '255,255,255'},${0.16 + 0.64 * a})`, boxShadow: `0 30px 70px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.1), 0 0 ${44 * a}px rgba(${BRAND},${0.35 * a})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: cl01(l * 1.8), transform: `translateY(${(1 - l) * 40}px) scale(${(0.9 + 0.1 * l) * (1 + 0.04 * a)})`}}>
                <Icon k={it.icon} color={g ? '#E8C38B' : '#fff'} size={104} />
                <div style={{fontFamily: IT, fontSize: 56, fontWeight: 600, letterSpacing: '-0.035em', color: '#fff', whiteSpace: 'nowrap', lineHeight: 1}}>{g ? <span style={GOLD}>{it.t}</span> : it.t}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  if (variant === 'grid-bw') {
    // the grid in black & white: neutral black glass, white text, white icons with a soft glow; the spoken card lights up white
    const GLOW = (k: number) => `drop-shadow(0 0 ${8 + 6 * k}px rgba(255,255,255,${0.45 + 0.3 * k})) drop-shadow(0 0 ${26 + 14 * k}px rgba(255,255,255,${0.2 + 0.2 * k}))`;
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
        <Heading text={label} S={S} />
        <div style={{display: 'grid', gridTemplateColumns: '400px 400px', gap: 26}}>
          {items.map((it, k) => {
            const l = land(k), a = act(k);
            return (
              <div key={k} style={{height: 290, borderRadius: 40, background: `linear-gradient(165deg, rgba(${34 + 14 * a},${34 + 14 * a},${34 + 14 * a},.9), rgba(6,6,6,.94))`, border: `2px solid rgba(255,255,255,${0.14 + 0.66 * a})`, boxShadow: `0 30px 70px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.1), 0 0 ${40 * a}px rgba(255,255,255,${0.28 * a})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: cl01(l * 1.8), transform: `translateY(${(1 - l) * 40}px) scale(${(0.9 + 0.1 * l) * (1 + 0.04 * a)})`}}>
                <div style={{filter: GLOW(a), display: 'flex'}}><Icon k={it.icon} color="#fff" size={104} /></div>
                <div style={{fontFamily: IT, fontSize: 56, fontWeight: 600, letterSpacing: '-0.035em', color: `rgba(255,255,255,${0.82 + 0.18 * a})`, whiteSpace: 'nowrap', lineHeight: 1, textShadow: `0 0 ${18 * a}px rgba(255,255,255,${0.35 * a})`}}>{it.t}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  if (variant === 'chips') {
    // four stacked white pills with a gold icon disc, the spoken one fills gold
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
        <div style={{marginBottom: 12}}><Heading text={label} S={S} /></div>
        {items.map((it, k) => {
          const l = land(k), a = act(k);
          return (
            <div key={k} style={{width: 600, height: 118, borderRadius: 999, background: a > 0.5 ? GOLDBG : '#fff', boxShadow: '0 20px 50px rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 18px', opacity: cl01(l * 1.8), transform: `translateX(${(1 - l) * -60}px) scale(${1 + 0.04 * a})`}}>
              <div style={{width: 84, height: 84, borderRadius: '50%', flex: 'none', background: a > 0.5 ? NAVY : GOLDBG, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon k={it.icon} color={a > 0.5 ? '#E8C38B' : NAVY} size={48} w={2} />
              </div>
              <div style={{fontFamily: IT, fontSize: 60, fontWeight: 700, letterSpacing: '-0.035em', color: NAVY, whiteSpace: 'nowrap', lineHeight: 1}}>{it.t}</div>
            </div>
          );
        })}
      </div>
    );
  }
  // row: the current design, bigger, static icons, label under each card as plain bold text
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40}}>
      <Heading text={label} S={S} />
      <div style={{display: 'flex', gap: 22}}>
        {items.map((it, k) => {
          const l = land(k), a = act(k), g = a > 0.5;
          return (
            <div key={k} style={{width: 236, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: cl01(l * 1.8), transform: `translateY(${(1 - l) * 40}px) scale(${(0.9 + 0.1 * l) * (1 + 0.04 * a)})`}}>
              <div style={{width: 236, height: 236, borderRadius: 38, background: GLASS, border: `2px solid rgba(${a > 0.01 ? BRAND : '255,255,255'},${0.16 + 0.64 * a})`, boxShadow: `0 30px 70px rgba(0,0,0,.5), 0 0 ${44 * a}px rgba(${BRAND},${0.35 * a})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon k={it.icon} color={g ? '#E8C38B' : '#fff'} size={116} />
              </div>
              <div style={{fontFamily: IT, fontSize: 44, fontWeight: 700, letterSpacing: '-0.035em', color: '#fff', textShadow: LEADGLOW, whiteSpace: 'nowrap', lineHeight: 1}}>{g ? <span style={GOLD}>{it.t}</span> : it.t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
