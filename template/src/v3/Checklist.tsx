// v4 list moments over the b-roll: the v2 DESIGN (user: "the design was better in the previous version") with new motion
// from references/MOTION.md: settled things land on a soft spring with NO blur (landS: opacity, ~24 px rise, scale 0.94),
// nothing is shown before its word, the item being said is highlighted (grows ~4.5 % + gold) and lets go on the next item,
// text rises word by word, and everything has rested before the cut. No dimming and no backdrop blur on the b-roll.
import React from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {f} from '../theme';
import {E, GOLD, IT, LEADGLOW, ip, wt} from './k';
import {Rise} from './Caps';

const NAVY = '#233D48';
const BRAND = '232,195,139';
const GOLDBG = 'linear-gradient(180deg,#F8E2BC,#E8C38B 45%,#D2A468)';
const GLASS = 'linear-gradient(165deg, rgba(44,52,56,.86), rgba(12,14,16,.92))'; // v2 look, opaque enough to read without blurring the b-roll
const SOFT = {stiffness: 90, damping: 15, mass: 1}; // landS: soft, ~6 % overshoot, settled ~0.45 s
const SNAP = {stiffness: 121, damping: 15.8, mass: 1}; // hovers, pills
const sp = (fr: number, at: number, config = SOFT) => spring({frame: fr - at, fps: 30, config});
const cl01 = (v: number) => Math.min(1, Math.max(0, v));
const hoverK = (fr: number, on: number, off: number) => sp(fr, on, SNAP) - (fr >= off ? sp(fr, off, SNAP) : 0);

export const ICONS: Record<string, string[]> = {
  design: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z', 'M15 5l3 3'],
  rough: ['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'],
  drywall: ['M3 4h18v16H3z', 'M3 9.3h18', 'M3 14.6h18', 'M9 4v5.3', 'M15 4v5.3', 'M6 9.3v5.3', 'M12 9.3v5.3', 'M18 9.3v5.3', 'M9 14.6V20', 'M15 14.6V20'],
  paint: ['M4 3h13a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M18 5.5h2.5v5H11v3', 'M10 13.5h2a.5.5 0 0 1 .5.5v6.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V14a.5.5 0 0 1 .5-.5z'],
};
const Icon: React.FC<{k: string; draw: number; color: string; size: number}> = ({k, draw, color, size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" style={{overflow: 'visible'}}>
    {ICONS[k].map((d, n) => (
      <path key={n} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl01(draw * 1.25 - n * 0.06)} />
    ))}
  </svg>
);
const Words: React.FC<{text: string; first: number; S: number; min?: number; gold?: boolean}> = ({text, first, S, min = 0, gold}) => (
  <>
    {text.split(' ').map((w, i) => (
      <React.Fragment key={i}>
        {i ? ' ' : ''}
        <Rise at={Math.max(S, min, wt(first + i) - 2)}>{gold ? <span style={GOLD}>{w}</span> : w}</Rise>
      </React.Fragment>
    ))}
  </>
);

// cards land in an even rhythm (one every ~0.37 s) so the last has rested >= 1.1 s before the cut; the spoken one goes gold
export const IconCards: React.FC<{s: number; e: number; label: string; labelWord: number; items: {t: string; i: number; icon: string}[]}> = ({s, e, label, labelWord, items}) => {
  const fr = useCurrentFrame();
  const S = f(s), End = f(e);
  if (fr < S || fr >= End) return null;
  const step = Math.min(12, Math.floor((End - 34 - (S + 4)) / (items.length - 1)));
  const B = items.map((_, k) => S + 4 + k * step);
  const on = items.map((it, k) => Math.max(B[k] + 6, wt(it.i) - 3));
  const W = 224, G = 20;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: IT}}>
      <div style={{fontSize: 34, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff', textShadow: LEADGLOW, marginBottom: 34, whiteSpace: 'nowrap'}}>
        <Words text={label} first={labelWord} S={S} />
      </div>
      <div style={{display: 'flex', gap: G}}>
        {items.map((it, k) => {
          const k1 = fr >= B[k] ? sp(fr, B[k]) : 0;
          const act = hoverK(fr, on[k], k < items.length - 1 ? on[k + 1] : 1e9);
          const pill = fr >= B[k] + 8 ? sp(fr, B[k] + 8, SNAP) : 0;
          const float = Math.sin((fr - B[k]) / 24 + k) * 2.5 * cl01(k1);
          const gold = act > 0.5;
          return (
            <div key={k} style={{width: W, opacity: cl01(k1 * 1.8), transform: `translateY(${(1 - k1) * 36 + float}px) scale(${(0.92 + 0.08 * k1) * (1 + 0.045 * act)})`}}>
              <div style={{position: 'relative', height: 214, borderRadius: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', background: GLASS, border: `2px solid rgba(${act > 0.01 ? BRAND : '255,255,255'},${0.18 + 0.62 * act})`, boxShadow: `0 30px 70px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.12), 0 0 ${40 * act}px rgba(${BRAND},${0.35 * act})`}}>
                <Icon k={it.icon} draw={ip(fr, B[k] + 6, 18, E.io)} size={112} color={gold ? '#E8C38B' : '#fff'} />
              </div>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 18}}>
                <div style={{position: 'relative', padding: '6px 22px 8px', fontSize: 36, fontWeight: 600, letterSpacing: '-0.03em', whiteSpace: 'nowrap', color: NAVY}}>
                  <span style={{position: 'absolute', inset: 0, borderRadius: 999, background: gold ? GOLDBG : '#F4F1EC', transform: `scaleX(${Math.max(0, pill)})`, boxShadow: '0 8px 24px rgba(0,0,0,.4)'}} />
                  <span style={{position: 'relative'}}><Rise at={B[k] + 10}>{it.t}</Rise></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// one frosted card that grows a row at a time: each row lands on its spoken item, its box fills and ticks,
// its words rise in; a gold highlight springs to the row being said
const ROW = 104, GAPR = 14, BOX = 58;
export const Checklist: React.FC<{s: number; e: number; label: string; labelWord: number; items: {t: string; i: number}[]}> = ({s, e, label, labelWord, items}) => {
  const fr = useCurrentFrame();
  const S = f(s), Ee = f(e);
  if (fr < S || fr >= Ee) return null;
  const B = items.map((it) => wt(it.i) - 6);
  const card = sp(fr, S);
  const grown = B.map((b) => (fr >= b ? sp(fr, b) : 0));
  const rowsH = grown.reduce((a, g, k) => a + g * (ROW + (k ? GAPR : 0)), 0);
  const finalH = 44 + 58 + items.length * ROW + (items.length - 1) * GAPR + 50;
  const top = 960 - finalH / 2;
  const cur = B.filter((b) => fr >= b).length - 1;
  const hlY = B.reduce((a, b, k) => (k === 0 ? 0 : a + (fr >= b ? sp(fr, b, SNAP) : 0) * (ROW + GAPR)), 0);
  const lineTo = hlY;
  return (
    <div style={{position: 'absolute', left: 540 - 430, top, width: 860, opacity: cl01(card * 1.8), transform: `translateY(${(1 - card) * 28}px) scale(${0.94 + 0.06 * card})`, transformOrigin: '50% 0'}}>
      <div style={{padding: '44px 50px 50px', borderRadius: 36, background: GLASS, border: '1.5px solid rgba(255,255,255,.14)', boxShadow: '0 40px 90px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.08)', fontFamily: IT}}>
        <div style={{fontSize: 30, fontWeight: 500, letterSpacing: '0.18em', color: 'rgba(255,255,255,.72)', textTransform: 'uppercase', whiteSpace: 'nowrap', height: 30, marginBottom: 28}}>
          <Words text={label} first={labelWord} S={S} />
        </div>
        <div style={{position: 'relative', height: rowsH}}>
          {cur >= 0 && <div style={{position: 'absolute', left: -18, right: -18, top: hlY, height: ROW, borderRadius: 22, background: `linear-gradient(90deg, rgba(${BRAND},.16), rgba(${BRAND},.04))`, border: `1px solid rgba(${BRAND},.28)`, opacity: cl01(grown[0] * 1.5)}} />}
          {cur >= 1 && <div style={{position: 'absolute', left: BOX / 2 - 1, top: ROW / 2, width: 2, height: lineTo, background: '#E8C38B', boxShadow: `0 0 12px rgba(${BRAND},.5)`}} />}
          {items.map((it, k) => {
            if (fr < B[k]) return null;
            const g = grown[k];
            const fill = sp(fr, B[k] + 4, SNAP);
            const tick = ip(fr, B[k] + 8, 12, E.io);
            const act = hoverK(fr, B[k], k < items.length - 1 ? B[k + 1] : 1e9);
            const y = k * (ROW + GAPR);
            return (
              <div key={k} style={{position: 'absolute', left: 0, top: y, height: ROW, display: 'flex', alignItems: 'center', opacity: cl01(g * 1.8), transform: `translateY(${(1 - g) * 24}px)`}}>
                <div style={{position: 'relative', width: BOX, height: BOX, borderRadius: 17, flex: 'none', background: '#141A1D', border: `2px solid rgba(${BRAND},${0.3 + 0.6 * cl01(fill)})`, overflow: 'hidden', boxShadow: `0 0 ${24 * cl01(fill)}px rgba(${BRAND},${0.3 * cl01(fill)})`}}>
                  <div style={{position: 'absolute', inset: 0, background: GOLDBG, transform: `scale(${Math.max(0, fill)})`, borderRadius: 14}} />
                  <svg width={BOX} height={BOX} viewBox="0 0 54 54" style={{position: 'absolute', left: -2, top: -2}}>
                    <path d="M15 28 L24 37 L40 18" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tick} />
                  </svg>
                </div>
                <div style={{position: 'relative', marginLeft: 32, fontSize: 60, fontWeight: 500, letterSpacing: '-0.04em', whiteSpace: 'nowrap', lineHeight: 1}}>
                  <span style={{color: '#fff', textShadow: LEADGLOW, opacity: 1 - act}}>
                    <Words text={it.t} first={it.i} S={S} min={B[k] + 2} />
                  </span>
                  <span style={{position: 'absolute', left: 0, top: 0, opacity: act, filter: `drop-shadow(0 0 14px rgba(${BRAND},.3))`}}>
                    <Words text={it.t} first={it.i} S={S} min={B[k] + 2} gold />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
