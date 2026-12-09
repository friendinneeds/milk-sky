import React, {useLayoutEffect, useRef} from 'react';

// The floor of machines from the leverage.computer hero, made deterministic for video.
// Same rules as the site script: 22 px step, machines in blocks of 8 x 5 with aisles, heat decays 0.27 per second,
// work routes move 15 cells per second, hot machines and their routes light in the SIGNAL orange.
// Drawn at the site's own size (1440 px wide page, 400 px floor) and scaled up as a whole.
const STEP = 22;
const PAGE_W = 1440;
const FLOOR_H = 400;
const CW = 2304; // canvas 160vw
const CH = 1100;
const COLS = Math.ceil(CW / STEP);
const ROWS = Math.ceil(CH / STEP);
const SIGNAL = [226, 88, 26];
const DECAY = 0.27;

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const isMachine = (c: number, r: number) => {
  if (c % 9 === 8 || r % 6 === 5) return false;
  return hash(Math.floor(c / 9) + 3, Math.floor(r / 6) + 7) > 0.34;
};
const mulberry = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Ev = {t: number; v: number; sig: boolean};
const cells = Array.from({length: COLS * ROWS}, (_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS);
  return {c, r, m: isMachine(c, r), hot: hash(c + 11, r + 5) > 0.93, ev: [] as Ev[]};
});
// About 150 wakes a second over the film, as the site's floor at this size.
(() => {
  const rnd = mulberry(20261209);
  const per = Math.max(1, Math.round(cells.length / 1100));
  for (let step = -150; step < 30 * 22; step++) {
    const t0 = step / 30;
    for (let n = 0; n < per; n++) {
      const cell = cells[(rnd() * cells.length) | 0];
      const a = rnd(), b = rnd(), d = rnd(), len = 6 + ((rnd() * 22) | 0);
      if (!cell.m) continue;
      cell.ev.push({t: t0, v: 1, sig: false});
      if (a < 0.5) {
        const across = b < 0.6, dir = d < 0.5 ? 1 : -1;
        const dc = across ? dir : 0, dr = across ? 0 : dir;
        for (let k = 1; k <= len; k++) {
          const cc = cell.c + dc * k, rr = cell.r + dr * k;
          if (cc < 0 || rr < 0 || cc >= COLS || rr >= ROWS) break;
          const target = cells[rr * COLS + cc];
          const tk = t0 + k / 15;
          if (k === len) { if (target.m) target.ev.push({t: tk, v: 1, sig: cell.hot}); }
          else target.ev.push({t: tk, v: target.m ? 0.75 : 0.9, sig: cell.hot});
        }
      }
    }
  }
})();

export type FloorProps = {
  t: number; // seconds of film time (the floor keeps running across shots)
  ink: [number, number, number];
  width: number; // on-screen width; the floor is scaled from the site's 1440 px page
  dim?: number; // 0..1 multiplies ink alpha (night)
  highlight?: {c: number; r: number; heat: number};
};

// Screen position of a cell centre inside the floor box (before the outer scale), for things that rise off the floor.
export const projectCell = (c: number, r: number) => {
  const theta = (64 * Math.PI) / 180, d = 900;
  const ox = PAGE_W / 2, oy = FLOOR_H + 32; // transform-origin 50% 100% of the canvas (bottom -8%)
  const X = c * STEP + STEP / 2 - CW / 2; // relative to the canvas centre line, which sits at ox
  const Y = r * STEP + STEP / 2 - CH;
  const s = d / (d - Y * Math.sin(theta));
  return {x: ox + X * s, y: oy + Y * Math.cos(theta) * s, s};
};
export const FLOOR_BOX = {w: PAGE_W, h: FLOOR_H};

export const Floor: React.FC<FloorProps> = ({t, ink, width, dim = 1, highlight}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const k = width / PAGE_W;
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return;
    const dpr = 2;
    const ctx = cv.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, CW, CH);
    const rgba = (col: number[], a: number) => `rgba(${col[0]},${col[1]},${col[2]},${a.toFixed(3)})`;
    for (const cell of cells) {
      let heat = 0, sig = false;
      for (const e of cell.ev) {
        if (e.t > t) continue;
        const h = e.v - DECAY * (t - e.t);
        if (h > heat) { heat = h; sig = e.sig; }
      }
      let forced = false;
      if (highlight && cell.c === highlight.c && cell.r === highlight.r && highlight.heat > heat) {
        heat = highlight.heat; forced = true;
      }
      const x = cell.c * STEP, y = cell.r * STEP;
      let size: number;
      if (cell.m) {
        const lit = (cell.hot || sig || forced) && heat > 0.05;
        ctx.fillStyle = lit ? rgba(SIGNAL, 0.25 + 0.75 * heat) : rgba(ink, (0.09 + 0.6 * heat) * dim);
        size = 14 + 3 * heat;
      } else {
        ctx.fillStyle = rgba(ink, (0.05 + 0.5 * heat) * dim);
        size = 2 + 4 * heat;
      }
      ctx.fillRect(x + (STEP - size) / 2, y + (STEP - size) / 2, size, size);
    }
  }, [t, ink, dim, highlight?.heat, highlight?.c, highlight?.r]);
  const mask = 'linear-gradient(transparent, #000 55%, #000 86%, transparent), linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)';
  return (
    <div style={{width, height: FLOOR_H * k, position: 'relative'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: FLOOR_H, overflow: 'hidden',
        transform: `scale(${k})`, transformOrigin: '0 0', WebkitMaskImage: mask, maskImage: mask,
        WebkitMaskComposite: 'source-in', maskComposite: 'intersect'} as React.CSSProperties}>
        <canvas ref={ref} width={CW * 2} height={CH * 2} style={{position: 'absolute', left: -432, bottom: -32,
          width: CW, height: CH, transformOrigin: '50% 100%', transform: 'perspective(900px) rotateX(64deg)'}} />
      </div>
    </div>
  );
};
