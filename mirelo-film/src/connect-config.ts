import {CursorConfig} from './cursorPhysics';

// Button geometry (fixed width so the label swap never reflows).
export const BTN = {x: 140, y: 560, w: 1000, h: 200};
export const CURSOR_CFG: CursorConfig = {
  from: [1560, 1000],
  to: [BTN.x + 795, BTN.y + 118],
  travelStart: 0.2,
  travelDur: 0.8,
  clickAt: 1.15,
  bow: -80,
  postDrift: [5, 3],
};
