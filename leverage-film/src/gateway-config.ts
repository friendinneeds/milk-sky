import {CursorConfig} from './cursorPhysics';

// Card and button geometry for the gateway shot (fixed widths so the state swap never reflows).
export const CARD = {x: 140, y: 420, w: 1640, h: 470};
export const ROW2_Y = CARD.y + 330;
export const APPROVE = {x: CARD.x + CARD.w - 64 - 300, y: ROW2_Y - 22, w: 300, h: 104};
export const DENY = {x: APPROVE.x - 28 - 220, y: APPROVE.y, w: 220, h: 104};
export const CURSOR_CFG: CursorConfig = {
  from: [1000, 1000],
  to: [APPROVE.x + 168, APPROVE.y + 62],
  travelStart: 0.8,
  travelDur: 0.8,
  clickAt: 1.75,
  bow: -70,
  postDrift: [5, 3],
};
