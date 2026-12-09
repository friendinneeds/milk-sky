import {Easing, interpolate} from 'remotion';
import facts from './site-facts.json';

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const DURATION_FRAMES = 20 * FPS;

// Colours from the mirelo.ai CSS (--mirelo-*).
export const C = {
  stage: '#f9f9f5', // --mirelo-off-white
  ink: '#111111', // --mirelo-charcoal
  green: '#dbffbc', // --mirelo-green
  gray: '#dadad7', // --mirelo-gray
  white: '#ffffff',
  muted: '#5c5c58',
  hairline: '#e4e4df',
};

export const DISPLAY = 'ppRadioGrotesk, Geist, sans-serif';
export const SANS = 'Geist, sans-serif';

// Shot cut list in seconds (shot-plan.md).
export const CUTS = {s1: 0, s2: 2.8, s3: 5.7, s4: 8.6, s5: 11.5, s6: 14.4, s7: 16.8, end: 20};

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
