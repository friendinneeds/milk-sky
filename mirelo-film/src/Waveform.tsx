import React from 'react';
import {ramp, easeOut} from './theme';

// The Mirelo mark is four bars with slanted ends. Every waveform in the film is drawn with that bar.
export const barPath = (x: number, cy: number, w: number, h: number) => {
  const s = Math.min(w * 0.55, h * 0.22);
  const top = cy - h / 2;
  const bot = cy + h / 2;
  return `M${x} ${top + s}L${x + w} ${top}L${x + w} ${bot}L${x} ${bot - s}Z`;
};

const hash = (i: number, seed: number) => {
  const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export type Shape = 'burst' | 'music' | 'speech' | 'bed' | 'speech2';

// Deterministic envelopes (0..1) for each kind of sound.
export const envelope = (shape: Shape, n: number, seed: number): number[] =>
  Array.from({length: n}, (_, i) => {
    const u = i / (n - 1);
    const r = hash(i, seed);
    switch (shape) {
      case 'burst': {
        // glass: silence, sharp hit, long glittering decay
        if (u < 0.12) return 0.05 + 0.04 * r;
        const d = Math.exp(-(u - 0.12) * 4.2);
        return Math.max(0.05, d * (0.7 + 0.3 * r));
      }
      case 'music': {
        const beat = Math.pow(Math.max(0, Math.cos(u * Math.PI * 16)), 6);
        return 0.32 + 0.22 * Math.sin(u * Math.PI * 2.2) ** 2 + 0.36 * beat + 0.08 * r;
      }
      case 'bed':
        return 0.28 + 0.18 * Math.sin(u * Math.PI * 3) ** 2 + 0.16 * r;
      case 'speech':
      case 'speech2': {
        const words = shape === 'speech' ? 5.3 : 6.1;
        const gate = Math.sin(u * Math.PI * words + seed) > -0.25 ? 1 : 0;
        return gate ? 0.3 + 0.62 * r : 0.05 + 0.03 * r;
      }
    }
  });

export const Waveform: React.FC<{
  t: number; // seconds local to the shot
  start: number; // when the bars start growing
  width: number;
  height: number;
  shape: Shape;
  seed?: number;
  color: string;
  bars?: number;
}> = ({t, start, width, height, shape, seed = 1, color, bars = 48}) => {
  const gap = width / bars;
  const bw = Math.round(gap * 0.58);
  const env = envelope(shape, bars, seed);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{display: 'block', overflow: 'visible'}}>
      {env.map((e, i) => {
        // bars grow left to right, 12 ms apart, 0.35 s each
        const p = ramp(t, start + i * 0.012, 0.35, easeOut);
        const h = Math.max(0.001, e * height * p);
        return (
          <path key={i} d={barPath(Math.round(i * gap), height / 2, bw, h)} fill={color} stroke={color}
            strokeWidth={3} strokeLinejoin="round" opacity={p > 0 ? 1 : 0} />
        );
      })}
    </svg>
  );
};
