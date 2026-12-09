import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, DISPLAY, MONO, FPS, ramp, copy} from './theme';
import {computeCursorState} from './cursorPhysics';
import {Headline} from './Parts';
import {Icon} from './Icons';
import {CARD, ROW2_Y, APPROVE, DENY, CURSOR_CFG} from './gateway-config';

const Pointer: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => (
  <svg width={64} height={80} viewBox="0 0 32 40" style={{position: 'absolute', left: x - 6, top: y - 4,
    transform: `scale(${scale})`, transformOrigin: '6px 4px', overflow: 'visible'}}>
    <path d="M3 2 L3 31 L10.5 24.5 L15.5 36 L20.5 33.8 L15.6 22.6 L25.5 22.6 Z" fill={C.ink} stroke={C.paper}
      strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const btn: React.CSSProperties = {position: 'absolute', borderRadius: 12, display: 'flex', alignItems: 'center',
  justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 44, boxSizing: 'border-box'};

// Shot 4: every tool call goes through one gateway; a read runs, a send waits, a person presses Approve.
export const Gateway: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const s = computeCursorState(t, CURSOR_CFG);
  const ui = s.uiReaction; // starts 60 ms after the press
  const card = ramp(t, 0.1, 0.45);
  const runs = ramp(t, 0.4, 0.35);
  const wait = ramp(t, 0.7, 0.35);
  const cursorO = ramp(t, 0.75, 0.15) * (1 - ramp(t, CURSOR_CFG.clickAt + 0.45, 0.3));
  const swapOut = 1 - ramp(t, CURSOR_CFG.clickAt + 0.06, 0.12);
  const swapIn = ramp(t, CURSOR_CFG.clickAt + 0.1, 0.25);
  const row1Y = CARD.y + 170;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Headline lines={['A person approves', 'what matters.']} t={t} />
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, background: C.paper,
        border: `2px solid ${C.rule}`, borderRadius: 16, opacity: card, transform: `translateY(${(1 - card) * 30}px)`}}>
        <div style={{position: 'absolute', left: 64, top: 48, display: 'flex', alignItems: 'center', gap: 18}}>
          <Icon name="lock" size={48} color={C.dim} />
          <div style={{fontFamily: MONO, fontSize: 42, color: C.dim}}>{copy.gateway_label}</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 136, height: 2, background: C.rule}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 290, height: 2, background: C.rule}} />
      </div>
      {/* row 1: a read runs on its own */}
      <div style={{position: 'absolute', left: CARD.x + 64, top: row1Y, fontFamily: MONO, fontSize: 48, color: C.ink, opacity: card}}>
        {copy.tool_read}
      </div>
      <div style={{position: 'absolute', right: 1920 - (CARD.x + CARD.w - 64), top: row1Y - 2, display: 'flex', alignItems: 'center',
        gap: 16, opacity: runs, transform: `translateY(${(1 - runs) * 10}px)`}}>
        <Icon name="check" size={48} color={C.ok} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 48, color: C.ok}}>{copy.state_runs}</div>
      </div>
      {/* row 2: a send waits for a person */}
      <div style={{position: 'absolute', left: CARD.x + 64, top: ROW2_Y - 18, opacity: card}}>
        <div style={{fontFamily: MONO, fontSize: 48, color: C.ink}}>{copy.tool_send}</div>
        <div style={{fontFamily: MONO, fontSize: 42, color: C.signal, marginTop: 14, opacity: wait * swapOut}}>{copy.state_wait}</div>
      </div>
      <div style={{opacity: wait * swapOut}}>
        <div style={{...btn, left: DENY.x, top: DENY.y, width: DENY.w, height: DENY.h, border: `2px solid ${C.rule}`, color: C.ink}}>
          {copy.deny}
        </div>
        <div style={{...btn, left: APPROVE.x, top: APPROVE.y, width: APPROVE.w, height: APPROVE.h, background: C.ink, color: C.paper,
          transform: `scale(${s.targetScale})`}}>
          {copy.approve}
        </div>
      </div>
      <div style={{position: 'absolute', right: 1920 - (CARD.x + CARD.w - 64), top: ROW2_Y - 2, display: 'flex', alignItems: 'center',
        gap: 16, opacity: swapIn * (ui > 0 ? 1 : 0), transform: `translateY(${(1 - swapIn) * 8}px)`}}>
        <Icon name="check" size={48} color={C.ok} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 48, color: C.ok}}>{copy.state_ok}</div>
      </div>
      {s.rippleOpacity > 0 ? (
        <div style={{position: 'absolute', left: CURSOR_CFG.to[0] - 70 * s.rippleProgress, top: CURSOR_CFG.to[1] - 70 * s.rippleProgress,
          width: 140 * s.rippleProgress, height: 140 * s.rippleProgress, borderRadius: '50%',
          border: `3px solid ${C.ink}`, opacity: s.rippleOpacity * 0.5}} />
      ) : null}
      <div style={{opacity: cursorO}}>
        <Pointer x={s.x} y={s.y} scale={s.scale * (1 + 0.04 * s.hoverProgress)} />
      </div>
    </AbsoluteFill>
  );
};
