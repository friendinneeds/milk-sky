import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, DISPLAY, MONO, TRACK, FPS, ramp, outCubic, inOutCubic, inOutSine, copy} from './theme';

// ending-logo-part-dock with the real Leverage mark (leverage.computer/brand/mark.svg) and the brand name in
// Leverage Press, laid out like the site header lockup (mark 24 px, gap 10 px, name 16 px, -0.02em), scaled 7.5x.
const BLOB = 'M9.10936 2.70508C13.5534 2.70517 17.1826 6.19529 17.4053 10.584L17.4267 11.4395C17.6493 15.8282 21.2785 19.3184 25.7226 19.3184C30.3101 19.3185 34.0293 23.0376 34.0293 27.625C34.0291 32.2123 30.31 35.9315 25.7226 35.9316H19.0127C17.9522 35.9317 16.8957 36.0638 15.8681 36.3262C6.51614 38.7138 -1.98053 30.2171 0.407207 20.8652C0.669517 19.8378 0.802715 18.7811 0.802715 17.7207V11.0117C0.80273 6.42419 4.52177 2.70508 9.10936 2.70508Z';
const DOT = 'M26.7363 1.2666C30.6854 1.2666 33.8875 4.46796 33.8877 8.41699C33.8877 12.3661 30.6855 15.5674 26.7363 15.5674C22.7873 15.5672 19.5859 12.366 19.5859 8.41699C19.586 4.46805 22.7874 1.26675 26.7363 1.2666Z';
const VB = {x: -2.5, y: 0, w: 39, h: 39};
const SCALE = 7.5;
const MARK = 24 * SCALE; // 180 px
const GAP = 10 * SCALE;
const NAME_PX = 16 * SCALE; // 120 px
const DOT_C = {x: 26.74, y: 8.42}; // centre of the round part, mark units
const MARK_TOP = 340;

let measured = 0;
const nameWidth = () => {
  if (typeof document === 'undefined') return 1100;
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = `500 ${NAME_PX}px "Leverage Press"`;
  const w = ctx.measureText(copy.brand).width - 0.02 * NAME_PX * copy.brand.length;
  if (document.fonts.check(ctx.font)) measured = w;
  return measured || w;
};

export const Ending: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const pop = ramp(t, 0, 0.5, outCubic);
  const popO = ramp(t, -0.05, 0.08, outCubic);
  const dock = ramp(t, 0.55, 0.5, inOutCubic);
  const rest = ramp(t, 0.86, 0.5, outCubic);
  const line = ramp(t, 1.36, 0.5, outCubic);
  const url = ramp(t, 1.46, 0.5, outCubic);
  const pull = 1.08 - 0.08 * ramp(t, 0, 1.0, inOutSine);

  const total = MARK + GAP + nameWidth();
  const left = Math.round((1920 - total) / 2);
  const u = MARK / VB.w; // px per mark unit
  const dotX = left + (DOT_C.x - VB.x) * u;
  const dotY = MARK_TOP + (DOT_C.y - VB.y) * u;
  // the round part starts at the centre of the stage, 3x its size, and docks to its exact place (integer px)
  const dx = Math.round((960 - dotX) * (1 - dock));
  const dy = Math.round((520 - dotY) * (1 - dock));
  const dotScale = (0.7 + 0.3 * pop) * (3 - 2 * dock);
  const blur = 4 * (1 - rest);

  return (
    <AbsoluteFill style={{background: C.paper}}>
      <AbsoluteFill style={{transform: `scale(${pull})`, transformOrigin: '50% 45%'}}>
        <div style={{position: 'absolute', left, top: MARK_TOP, display: 'flex', alignItems: 'center', gap: GAP, height: MARK,
          opacity: rest, filter: blur > 0.05 ? `blur(${blur}px)` : 'none', transform: `translateY(${(1 - rest) * 6}px)`}}>
          <svg width={MARK} height={MARK} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} style={{flex: 'none'}}>
            <path d={BLOB} fill={C.ink} />
          </svg>
          <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: NAME_PX, letterSpacing: '-0.02em', color: C.ink,
            whiteSpace: 'nowrap', lineHeight: 1}}>{copy.brand}</div>
        </div>
        <svg width={MARK} height={MARK} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} style={{position: 'absolute', left, top: MARK_TOP,
          overflow: 'visible', opacity: popO, transform: `translate(${dx}px, ${dy}px)`}}>
          <g transform={`translate(${DOT_C.x} ${DOT_C.y}) scale(${dotScale}) translate(${-DOT_C.x} ${-DOT_C.y})`}>
            <path d={DOT} fill={C.ink} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 630, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 88, letterSpacing: TRACK, color: C.ink, opacity: line, transform: `translateY(${(1 - line) * 6}px)`}}>
          {copy.closing}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 762, textAlign: 'center', fontFamily: MONO, fontSize: 52,
          color: C.dim, opacity: url, transform: `translateY(${(1 - url) * 6}px)`}}>
          {copy.url}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
