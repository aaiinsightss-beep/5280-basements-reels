// TEMPLATE = the delivered 5280 Ad 2 overlay. For a new reel change only these per-reel values (SKILL.md step 6):
//   AROLL (A-roll spans + their eased zooms), BLUR_IN, FLASH, the Blocks burst, <Cards>, <Checklist>, <Follow at>,
//   Scrim's card spans, plus AR in v3/Caps.tsx, durationInFrames in Root.tsx, words.ts and v3/layout.ts.
// 5280 Basements Ad 2: cut + b-roll are baked into video.mp4. This layer adds A-roll zooms, blur re-entries,
// two Difference flashes, one Difference-block accent, captions, two checklist overlays and light film texture.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, getInputProps, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {f} from './theme';
import {E, ip, wt, cl} from './v3/k';
import {Blocks, Film, FlashDefs, flashSlope} from './v3/fx';
import {AR, Caps} from './v3/Caps';
import {Checklist} from './v3/Checklist';
import {Cards, CardsVariant} from './v3/Cards';
// card design option for 27.2–29.6 s (pass --props='{"cards":"grid"}' etc. to preview the others)
const CARDS = ((getInputProps() as any).cards ?? 'grid') as CardsVariant;

// A-roll shots in the export, with their slow eased zooms (every move 1.2–2 s, slow → fast → slow)
type Seg = {s: number; e: number; base: number; keys: {at: number; to: number; dur: number; ease?: (n: number) => number}[]};
const AROLL: Seg[] = [
  // v3 note 1: the opening zoom OUT (1.22 → 1.0) is fast and lands with the blur-in (16 f), then a slight push on "basement contractor"
  {s: 0, e: 3.97, base: 1.22, keys: [{at: 0, to: 1.0, dur: 16, ease: E.expo}, {at: wt(12) - 10, to: 1.06, dur: 40}]},
  {s: 7.3, e: 8.97, base: 1.11, keys: [{at: f(7.3), to: 1.0, dur: 42}]},
  {s: 18.0, e: 19.3, base: 1.0, keys: [{at: f(18.0), to: 1.1, dur: 38}]},
  {s: 24.4, e: 27.23, base: 1.12, keys: [{at: f(24.4), to: 1.0, dur: 45}, {at: f(25.95), to: 1.05, dur: 40}]},
  {s: 29.6, e: 31.0, base: 1.0, keys: [{at: f(29.6), to: 1.08, dur: 40}]},
  {s: 37.5, e: 41.63, base: 1.09, keys: [{at: f(37.5), to: 1.0, dur: 45}, {at: wt(146) - 10, to: 1.1, dur: 40}]},
  {s: 46.43, e: 51.4, base: 1.11, keys: [{at: f(46.43), to: 1.0, dur: 45}, {at: f(48.8), to: 1.06, dur: 60}]},
];
const zoomAt = (fr: number) => {
  const sg = AROLL.find((g) => fr >= f(g.s) && fr < f(g.e));
  if (!sg) return 1;
  let v = sg.base;
  for (const k of sg.keys) v = v + (k.to - v) * ip(fr, k.at, k.dur, k.ease ?? E.io);
  return v;
};
const BLUR_IN = [0, 24.4, 46.43].map(f); // A-roll re-entries out of blur (every 3rd–4th)
const FLASH = [f(3.966667) - 3, f(18.0) - 3]; // hook → first b-roll; "that's not how we do things"

export const Main: React.FC = () => {
  const fr = useCurrentFrame();
  const z = zoomAt(fr);
  const zPrev = zoomAt(fr - 1);
  const mb = Math.min(3, Math.abs(z - zPrev) * 250); // motion blur follows the zoom speed
  const bi = BLUR_IN.find((t) => fr >= t && fr < t + 10);
  const bk = bi === undefined ? 0 : interpolate(fr, [bi, bi + 10], [1, 0], {...cl, easing: E.quart});
  const blur = (Math.abs(z - zPrev) > 0.02 ? 0 : mb) + bk * 26; // no blur spike on the cut itself
  const slope = flashSlope(fr, FLASH);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {slope !== null && <FlashDefs slope={slope} />}
      <AbsoluteFill style={{filter: slope !== null ? 'url(#dflash)' : undefined}}>
        <AbsoluteFill style={{transform: `scale(${z * (1 + 0.04 * bk)})`, transformOrigin: '50% 32%', filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
          <OffthreadVideo src={staticFile('video.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </AbsoluteFill>
        {/* low shade so captions read on bright rooms */}
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 48%, rgba(0,0,0,.30) 72%, rgba(0,0,0,.42) 100%)'}} />
        <Blocks bursts={[{at: wt(96) - 5, seed: 'dead', n: 2, area: [60, 1080, 1020, 1500]}]} />
        <Scrim />
        <Caps />
        <Cards variant={CARDS} s={27.233333} e={29.6} label="The entire project" items={[{t: 'Design', i: 104, icon: 'design'}, {t: 'Rough-ins', i: 105, icon: 'rough'}, {t: 'Drywall', i: 107, icon: 'drywall'}, {t: 'Paint', i: 108, icon: 'paint'}]} />
        <Checklist s={41.633333} e={46.433333} label="If you're looking to" labelWord={155} items={[{t: 'Finish your basement', i: 159}, {t: 'Remodel your home', i: 162}, {t: 'Repair damage', i: 166}]} />
        <Follow at={f(46.433333)} />
        <Film id="tx" o={0.14} vig={0.28} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// soft dark pool behind the dead-centre captions on bright b-roll (v2 notes 8–9: text not visible)
const Scrim: React.FC = () => {
  const fr = useCurrentFrame();
  const t = fr / 30;
  const inCard = (t >= 27.233333 && t < 29.6) || (t >= 41.633333 && t < 46.433333);
  if (AR.some(([a, b]) => t >= a && t < b) || inCard) return null;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 20% at 50% 50%, rgba(0,0,0,.38) 0%, rgba(0,0,0,.2) 55%, rgba(0,0,0,0) 100%)'}} />;
};

// the user's Instagram follow overlay (4.2 s, ProRes 4444) from the "follow us" cut to the end; its last frame holds.
// Moved down 480 px so it sits under the chest captions instead of on them.
const OV_FR = 115; // the file fades itself out at frames 115–122; we hold frame 114 ("Following") instead
const Follow: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  if (fr < at) return null;
  return (
    <AbsoluteFill style={{transform: 'translateY(480px)'}}>
      {fr < at + OV_FR ? (
        <Sequence from={at} durationInFrames={OV_FR} layout="none">
          <OffthreadVideo src={staticFile('follow.mov')} transparent muted style={{width: '100%', height: '100%'}} />
        </Sequence>
      ) : (
        <Img src={staticFile('follow_last.png')} style={{width: '100%', height: '100%'}} />
      )}
    </AbsoluteFill>
  );
};
