import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, CUTS, DISPLAY, MONO, TRACK, FPS, ramp, easeOut, backOut, copy} from './theme';
import {Floor, projectCell, FLOOR_BOX} from './Floor';
import {Headline, Square} from './Parts';
import {Icon} from './Icons';

const INK: [number, number, number] = [42, 36, 28];
const NIGHT_INK: [number, number, number] = [231, 231, 227];
const FLOOR_W = 2600;
const FLOOR_LEFT = -(FLOOR_W - 1920) / 2;
const FLOOR_TOP = 1080 - (FLOOR_BOX.h * FLOOR_W) / FLOOR_BOX.w + 6;

const useT = () => useCurrentFrame() / FPS;

// Shot 1: the hero line over the floor of machines, alive at frame 0.
export const Opening: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <div style={{position: 'absolute', left: FLOOR_LEFT, top: FLOOR_TOP}}>
        <Floor t={CUTS.s1 + t} ink={INK} width={FLOOR_W} />
      </div>
      <Headline lines={['The fastest startups', 'run on Leverage.']} t={t} at={-0.15} size={136} top={150} />
    </AbsoluteFill>
  );
};

// Shot 2: one square on the floor lights and lifts into the agent's own machine.
const PICK = (() => {
  // the machine cell nearest to a point right of centre, near the front of the floor
  let best = {c: 0, r: 0, d: 1e9};
  for (let c = 40; c < 90; c++) for (let r = 38; r < 50; r++) {
    if (c % 9 === 8 || r % 6 === 5) continue;
    const p = projectCell(c, r);
    const d = Math.hypot(p.x - 1000, p.y - 300);
    if (d < best.d) best = {c, r, d};
  }
  return best;
})();
const CARD2 = {x: 760, y: 392, w: 1020, h: 560};

export const Machine: React.FC = () => {
  const t = useT();
  const k = FLOOR_W / FLOOR_BOX.w;
  const sq = projectCell(PICK.c, PICK.r);
  const sx = FLOOR_LEFT + sq.x * k, sy = FLOOR_TOP + sq.y * k;
  const lit = ramp(t, 0.1, 0.25);
  const pop = ramp(t, 0.5, 0.5, backOut);
  const popO = ramp(t, 0.5, 0.15);
  // the card grows out of the lit square: its origin is the square's place on screen
  const ox = sx - CARD2.x, oy = sy - CARD2.y;
  const floorO = 1 - 0.55 * ramp(t, 0.5, 0.4);
  const rows = copy.machine_parts.map((name, i) => ({name, p: ramp(t, 0.95 + i * 0.2, 0.4)}));
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <div style={{position: 'absolute', left: FLOOR_LEFT, top: FLOOR_TOP, opacity: floorO}}>
        <Floor t={CUTS.s2 + t} ink={INK} width={FLOOR_W} highlight={{c: PICK.c, r: PICK.r, heat: lit}} />
      </div>
      <Headline lines={['Every agent gets', 'its own machine.']} t={t} />
      <div style={{position: 'absolute', left: CARD2.x, top: CARD2.y, width: CARD2.w, height: CARD2.h, background: C.paper,
        border: `2px solid ${C.rule}`, borderRadius: 16, opacity: popO, transformOrigin: `${ox}px ${oy}px`,
        transform: `scale(${0.03 + 0.97 * pop})`, boxSizing: 'border-box', padding: '52px 64px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
          <Square size={40} color={C.signal} />
          <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 76, letterSpacing: TRACK, color: C.ink}}>
            {copy.machine_name} machine
          </div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 44, color: C.dim, marginTop: 14, marginLeft: 68}}>{copy.machine_spec}</div>
        <div style={{height: 2, background: C.rule, margin: '36px 0 20px'}} />
        {rows.map(({name, p}) => (
          <div key={name} style={{display: 'flex', alignItems: 'center', gap: 28, height: 84, opacity: p,
            transform: `translateY(${(1 - p) * 16}px)`}}>
            <Square size={22} color={C.ink} style={{marginLeft: 9, marginRight: 9}} />
            <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 58, letterSpacing: '-0.02em', color: C.ink}}>{name}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Shot 3: three harnesses, each on its own small floor of machines with work moving through it.
const MiniFloor: React.FC<{u: number; seed: number}> = ({u, seed}) => {
  const COLS = 8, ROWS = 3, STEP = 50, SIZE = 34;
  const cells = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    // a route runs along each row, left to right at 10 machines a second, rows offset by the seed
    const start = 0.2 + ((r * 3 + seed) % 5) * 0.22;
    const tk = start + c * 0.1;
    const heat = u >= tk ? Math.max(0, 1 - 0.9 * (u - tk)) : 0;
    const lit = heat > 0.05;
    cells.push(
      <div key={`${r}-${c}`} style={{position: 'absolute', left: c * STEP, top: r * STEP, width: SIZE, height: SIZE,
        background: lit ? `rgba(226,88,26,${(0.25 + 0.75 * heat).toFixed(3)})` : 'rgba(42,36,28,0.12)'}} />,
    );
  }
  return <div style={{position: 'relative', width: COLS * STEP - (STEP - SIZE), height: ROWS * STEP - (STEP - SIZE)}}>{cells}</div>;
};

export const Harnesses: React.FC = () => {
  const t = useT();
  const W3 = 520, GAP = 40;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Headline lines={['Claude Code, Codex and', 'Grok Build, side by side.']} t={t} size={112} />
      {copy.harnesses.map((name, i) => {
        const at = 0.4 + i * 0.12;
        const p = ramp(t, at, 0.5, backOut);
        const o = ramp(t, at, 0.15);
        return (
          <div key={name} style={{position: 'absolute', left: 140 + i * (W3 + GAP), top: 440, width: W3, height: 420,
            background: C.paper, border: `2px solid ${C.rule}`, borderRadius: 16, boxSizing: 'border-box', padding: '48px 56px',
            opacity: o, transform: `translateY(${(1 - p) * 40}px) scale(${0.92 + 0.08 * p})`, transformOrigin: '50% 60%'}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 68, letterSpacing: TRACK, color: C.ink, whiteSpace: 'nowrap'}}>{name}</div>
            <div style={{marginTop: 60}}><MiniFloor u={t - 1.0 - i * 0.15} seed={i * 2} /></div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 140, top: 912, fontFamily: MONO, fontSize: 44, color: C.dim,
        opacity: ramp(t, 1.0, 0.4), transform: `translateY(${(1 - ramp(t, 1.0, 0.4)) * 12}px)`}}>{copy.harness_note}</div>
    </AbsoluteFill>
  );
};

// Shot 5: the knowledge folders, set like the site's numbered platform list.
export const Git: React.FC = () => {
  const t = useT();
  const commit = ramp(t, 1.7, 0.4);
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Headline lines={['Every file, skill and', 'decision lives in Git.']} t={t} size={112} />
      <div style={{position: 'absolute', left: 140, top: 430, width: 1640}}>
        {copy.git_rows.map(([name, file], i) => {
          const p = ramp(t, 0.45 + i * 0.2, 0.45);
          return (
            <div key={name} style={{display: 'flex', alignItems: 'center', height: 128, borderTop: `2px solid ${C.rule}`,
              opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
              <div style={{fontFamily: MONO, fontSize: 40, color: C.faint, width: 104}}>0{i + 1}</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 68, letterSpacing: '-0.02em', color: C.ink}}>{name}</div>
              <div style={{flex: 1, margin: '14px 36px 0', borderBottom: `3px dotted ${C.rule}`}} />
              <div style={{fontFamily: MONO, fontSize: 52, color: C.dim}}>{file}</div>
            </div>
          );
        })}
        <div style={{height: 2, background: C.rule, opacity: ramp(t, 0.85, 0.45)}} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 878, display: 'flex', alignItems: 'center', gap: 28,
        opacity: commit, transform: `translateY(${(1 - commit) * 14}px)`}}>
        <Square size={30} color={C.signal} />
        <div style={{fontFamily: MONO, fontSize: 48, color: C.ink}}>{copy.git_note}</div>
      </div>
    </AbsoluteFill>
  );
};

// Shot 6: the site's dark theme; the floor sleeps and a few machines keep working in orange.
export const Sleep: React.FC = () => {
  const t = useT();
  const card = ramp(t, 0.45, 0.5, backOut);
  const cardO = ramp(t, 0.45, 0.15);
  const price = ramp(t, 1.3, 0.45);
  return (
    <AbsoluteFill style={{background: C.night}}>
      <div style={{position: 'absolute', left: FLOOR_LEFT, top: FLOOR_TOP}}>
        <Floor t={CUTS.s6 + t} ink={NIGHT_INK} width={FLOOR_W} dim={0.55} />
      </div>
      <Headline lines={['It keeps working', 'while you sleep.']} t={t} color={C.nightInk} />
      <div style={{position: 'absolute', left: 140, top: 410, width: 820, height: 220, background: C.nightWash,
        border: `2px solid ${C.nightRule}`, borderRadius: 16, boxSizing: 'border-box', padding: '40px 52px', opacity: cardO,
        transform: `translateY(${(1 - card) * 30}px) scale(${0.94 + 0.06 * card})`, transformOrigin: '30% 50%'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Icon name="clock" size={48} color={C.nightDim} />
          <div style={{fontFamily: MONO, fontSize: 44, color: C.nightDim}}>{copy.automation_time}</div>
        </div>
        <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 60, letterSpacing: '-0.02em', color: C.nightInk, marginTop: 22,
          whiteSpace: 'nowrap'}}>{copy.automation_task}</div>
      </div>
      <div style={{position: 'absolute', left: 1060, top: 428, opacity: price, transform: `translateY(${(1 - price) * 16}px)`}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 76, letterSpacing: TRACK, color: C.nightInk, whiteSpace: 'nowrap'}}>
          {copy.price}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 18}}>
          <Square size={24} color={C.signal} />
          <div style={{fontFamily: MONO, fontSize: 44, color: C.nightDim}}>{copy.price_note}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
