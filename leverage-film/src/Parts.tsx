import React from 'react';
import {C, DISPLAY, TRACK, ramp, easeOut} from './theme';

// A heading set whole (one block), left-aligned, in Leverage Press: opacity plus a short rise, never word by word.
export const Headline: React.FC<{lines: string[]; t: number; at?: number; size?: number; top?: number; color?: string}> = (
  {lines, t, at = 0, size = 120, top = 100, color = C.ink}) => {
  const p = ramp(t, at, 0.5, easeOut);
  return (
    <div style={{position: 'absolute', left: 140, top, fontFamily: DISPLAY, fontWeight: 500, fontSize: size, lineHeight: 1.06,
      letterSpacing: TRACK, color, opacity: p, transform: `translateY(${(1 - p) * 28}px)`, whiteSpace: 'nowrap'}}>
      {lines.map((l) => <div key={l}>{l}</div>)}
    </div>
  );
};

// One machine square, the floor's own unit.
export const Square: React.FC<{size: number; color: string; style?: React.CSSProperties}> = ({size, color, style}) => (
  <div style={{width: size, height: size, background: color, flex: 'none', ...style}} />
);
