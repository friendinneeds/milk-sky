import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {C, DISPLAY, FPS, ramp, copy} from './theme';
import {computeCursorState} from './cursorPhysics';
import {Icon} from './Icons';

import {BTN, CURSOR_CFG} from './connect-config';

const Pointer: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => (
  <svg width={64} height={80} viewBox="0 0 32 40" style={{position: 'absolute', left: x - 6, top: y - 4,
    transform: `scale(${scale})`, transformOrigin: '6px 4px', overflow: 'visible'}}>
    <path d="M3 2 L3 31 L10.5 24.5 L15.5 36 L20.5 33.8 L15.6 22.6 L25.5 22.6 Z" fill={C.ink} stroke={C.white}
      strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

export const Connect: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const s = computeCursorState(t, CURSOR_CFG);
  const ui = s.uiReaction; // starts 60 ms after the press
  const p = ramp(t, 0, 0.35);
  const bg = interpolateColors(ui, [0, 1], [C.ink, C.green]);
  const oldO = 1 - ramp(t, CURSOR_CFG.clickAt + 0.06, 0.1);
  const newO = ramp(t, CURSOR_CFG.clickAt + 0.1, 0.22);
  return (
    <AbsoluteFill style={{background: C.stage}}>
      <div style={{position: 'absolute', left: 140, top: 96, fontFamily: DISPLAY, fontWeight: 500, fontSize: 120,
        lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink}}>
        <div>{copy.no_key}.</div>
        <div>{copy.sign_in}.</div>
      </div>
      <div style={{position: 'absolute', left: BTN.x, top: BTN.y, width: BTN.w, height: BTN.h, borderRadius: 32,
        background: bg, transform: `translateY(${(1 - p) * 34}px) scale(${s.targetScale})`, opacity: ramp(t, 0, 0.08),
        transformOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
          opacity: oldO, fontFamily: DISPLAY, fontWeight: 500, fontSize: 92, letterSpacing: '-0.03em', color: C.stage}}>
          {copy.cta}
          <Icon name="arrow" size={64} color={C.stage} />
        </div>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
          opacity: newO, transform: `translateY(${(1 - newO) * 8}px)`, fontFamily: DISPLAY, fontWeight: 500, fontSize: 92,
          letterSpacing: '-0.03em', color: C.ink}}>
          <Icon name="check" size={64} color={C.ink} />
          Connected
        </div>
      </div>
      {s.rippleOpacity > 0 ? (
        <div style={{position: 'absolute', left: CURSOR_CFG.to[0] - 70 * s.rippleProgress, top: CURSOR_CFG.to[1] - 70 * s.rippleProgress,
          width: 140 * s.rippleProgress, height: 140 * s.rippleProgress, borderRadius: '50%',
          border: `3px solid ${C.ink}`, opacity: s.rippleOpacity * 0.5}} />
      ) : null}
      <Pointer x={s.x} y={s.y} scale={s.scale * (1 + 0.04 * s.hoverProgress)} />
    </AbsoluteFill>
  );
};
