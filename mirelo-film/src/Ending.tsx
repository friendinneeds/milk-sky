import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS, FPS, ramp, outCubic, inOutCubic, inOutSine, copy} from './theme';
import logo from './logo-data.json';

// ending-logo-part-dock with the real Mirelo lockup (dark theme, white on charcoal).
// The tallest bar of the mark arrives alone, docks into its place, then the rest of the lockup appears whole.
const LW = 1014.1875;
const LH = 256;
const DISPLAY_W = 960;
const k = DISPLAY_W / LW;
const LEFT = Math.round((1920 - DISPLAY_W) / 2);
const TOP = 300;
const SYM_SCALE = 2; // symbol viewBox 103x128 drawn at 206x256
// Tallest bar bbox in symbol units: x 84.3..102.7, y 3.9..128 -> centre in lockup units
const BAR_C = {x: 93.5 * SYM_SCALE, y: 66 * SYM_SCALE};

export const Ending: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const pop = ramp(t, 0, 0.5, outCubic);
  const popO = ramp(t, 0, 0.12, outCubic);
  const dock = ramp(t, 0.55, 0.5, inOutCubic);
  const rest = ramp(t, 1.05, 0.5, outCubic);
  const line = ramp(t, 1.55, 0.5, outCubic);
  const url = ramp(t, 1.65, 0.5, outCubic);
  const pull = 1.08 - 0.08 * ramp(t, 0, 1.0, inOutSine);

  // Bar starts at the centre of the stage and docks to its exact place (integer screen px).
  const finalX = LEFT + BAR_C.x * k;
  const finalY = TOP + BAR_C.y * k;
  const dx = Math.round((960 - finalX) * (1 - dock));
  const dy = Math.round((470 - finalY) * (1 - dock));
  // arrives 1.6x its lockup size so it holds the stage alone, settles to 1.0 as it docks
  const barScale = (0.7 + 0.3 * pop) * (1.6 - 0.6 * dock);
  const blur = 4 * (1 - rest);

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <AbsoluteFill style={{transform: `scale(${pull})`, transformOrigin: '50% 45%'}}>
        <svg width={DISPLAY_W} height={LH * k} viewBox={`0 0 ${LW} ${LH}`} style={{position: 'absolute', left: LEFT, top: TOP, overflow: 'visible'}}>
          <g style={{opacity: rest, filter: blur > 0.05 ? `blur(${blur / k}px)` : 'none'}} transform={`translate(0 ${(1 - rest) * 6 / k})`}>
            <g transform={`scale(${SYM_SCALE})`}>
              {logo.symbol.bars.slice(1).map((d, i) => <path key={i} d={d} fill={C.white} />)}
            </g>
            <svg x={logo.wordmark.place[0]} y={logo.wordmark.place[1]} width={logo.wordmark.place[2]} height={logo.wordmark.place[3]}
              viewBox={logo.wordmark.viewBox} overflow="visible">
              <path d={logo.wordmark.d} fill={C.white} />
            </svg>
          </g>
          <g transform={`translate(${dx / k} ${dy / k}) translate(${BAR_C.x} ${BAR_C.y}) scale(${barScale}) translate(${-BAR_C.x} ${-BAR_C.y})`}
            opacity={popO}>
            <g transform={`scale(${SYM_SCALE})`}>
              <path d={logo.symbol.bars[0]} fill={C.white} />
            </g>
          </g>
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 92, letterSpacing: '-0.03em', color: C.stage, opacity: line, transform: `translateY(${(1 - line) * 6}px)`}}>
          {copy.closing}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 772, textAlign: 'center', fontFamily: SANS, fontWeight: 450,
          fontSize: 56, letterSpacing: '-0.01em', color: C.gray, opacity: url, transform: `translateY(${(1 - url) * 6}px)`}}>
          {copy.url}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
