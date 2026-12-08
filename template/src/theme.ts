// Minimal Short-Form style tokens. Values measured from 25 references (see rulebook.md).
import {Easing} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadInstrument} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadBodoni} from '@remotion/google-fonts/BodoniModa';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadOswald} from '@remotion/google-fonts/Oswald';

export const FONT = {
  sans: loadInter('normal', {weights: ['200', '300', '400', '600', '800'], subsets: ['latin']}).fontFamily, // filler / lead-in / UI
  serif: loadInstrument('normal', {subsets: ['latin']}).fontFamily, // soft hero (roman)
  serifItalic: loadInstrument('italic', {subsets: ['latin']}).fontFamily, // soft hero (italic script-like)
  didone: loadPlayfair('italic', {weights: ['700', '800', '900'], subsets: ['latin']}).fontFamily, // hook payoff: bold condensed italic serif caps
  bodoni: loadBodoni('normal', {weights: ['400', '500'], subsets: ['latin']}).fontFamily, // thin name titles / date stamp
  mono: loadMono('normal', {weights: ['300', '400', '500'], subsets: ['latin']}).fontFamily, // lower-third name, metadata
  condensed: loadOswald('normal', {weights: ['500', '600', '700'], subsets: ['latin']}).fontFamily, // punch caps
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const f = (s: number) => Math.round(s * FPS);

// palette (accent is set per video in edit.ts)
export const C = {
  white: '#FFFFFF',
  cream: '#F2E9DC',
  paper: '#F1F0EC', // white grain scene background
  paperInk: '#141414',
  paperGrey: '#8E8E8E',
  black: '#000000',
  ink: '#0E0E0E',
};

// motion tokens (frames @30fps)
// easing (RULEBOOK §10.1)
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1); // expo-out: slides, settles, slams, box extend
export const QUART_OUT = Easing.bezier(0.25, 1, 0.5, 1); // blur cuts, hero blur-in
export const CUBIC_OUT = Easing.bezier(0.33, 1, 0.68, 1); // words, box wipes, underlines, counters
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1); // connectors, whips, zoom moves
export const IN_CUBIC = Easing.bezier(0.32, 0, 0.67, 0); // blur-outs
export const BACK_OUT = Easing.bezier(0.34, 1.4, 0.64, 1); // pills / cards (~5% overshoot)
export const BACK_OUT_10 = Easing.bezier(0.34, 1.56, 0.64, 1); // icons / badges (~10%)
export const LINEAR = (x: number) => x;

// motion tokens in frames (RULEBOOK §10.2). Lead offsets = frames BEFORE the spoken onset.
export const M = {
  wordIn: 3, wordLead: 1, // lead word: opacity, y +12->0, blur 10->0
  heroIn: 4, heroLead: 3, // hero: blur 22->0, scale 1.05->1
  letterStagger: 1, letterIn: 4, // per-glyph wipe
  pop: 4, // pills (back-out 5%)
  iconPop: 5, // icons (back-out 10%)
  boxWipe: 6, // highlight box: starts t-6, finishes on t
  lowerIn: 8, // lower-third bar / box
  typeRate: 1, // typewriter chars per frame
  blurCutIn: 8, // incoming shot blur 30->0 + scale 1.03->1
  blurOut: 3,
  lineDraw: 8, // underline
  connector: 14, // bezier connectors
  chartDraw: 22, // line chart L->R (linear)
  counter: 32, // number roll
  settle: 8, // scene camera settle 1.15->1
  punch: 0, // A-roll jump punch-in is a 0f crop
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
