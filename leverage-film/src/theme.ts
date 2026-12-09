import {Easing, interpolate} from 'remotion';
import facts from './site-facts.json';

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const DURATION_FRAMES = 20 * FPS;

// Colours from the leverage.computer CSS (:root and the dark theme).
export const C = {
  paper: '#f3eee4', // --bg
  ink: '#2a241c', // --fg
  dim: '#7a7064', // --dim
  faint: '#a39a8c', // --faint
  ok: '#2f7a3e', // --ok
  signal: '#e2581a', // floor SIGNAL [226, 88, 26]
  rule: '#dbd6cc', // --rule: fg 12% over bg
  wash: '#ebe6dc', // --wash: fg 4% over bg
  night: '#0b0c0e', // dark theme --bg
  nightInk: '#e7e7e3', // dark theme --fg
  nightDim: '#8f8f94', // dark theme --dim
  nightRule: '#252627', // dark fg 12% over dark bg
  nightWash: '#141517', // dark fg 4% over dark bg
};

export const DISPLAY = '"Leverage Press", sans-serif';
export const MONO = '"JetBrains Mono", monospace';
export const TRACK = '-0.035em'; // site h1 letter-spacing

// Shot cut list in seconds (shot-plan.md).
export const CUTS = {s1: 0, s2: 2.8, s3: 5.6, s4: 8.4, s5: 11.2, s6: 14.0, s7: 16.8, end: 20};

// The three curves of the agent team film (originals/agent-team-panels.md).
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.5, 0, 0.75, 0);
export const backOut = Easing.out(Easing.back(1.5));
export const outCubic = Easing.out(Easing.cubic);
export const inOutCubic = Easing.inOut(Easing.cubic);
export const inOutSine = Easing.inOut(Easing.sin);

export const ramp = (t: number, start: number, dur: number, easing = easeOut) =>
  interpolate(t, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

export const copy = facts.film_copy;
