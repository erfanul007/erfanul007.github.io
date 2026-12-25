import type { Chapter } from './chapter';
import { press } from './press';
import { LAPTOP_UPRIGHT } from './projects';

/** When the orange pointer clicks the tab, shared with the laptop. */
export const REONSIGHT = { clicks: 0.2 } as const;

export const reonsight: Chapter = {
  id: 'reonsight',
  length: 1.35,
  texts: [[0.5, 1.15]],
  camera: [{ time: 1.15, target: [262, 8, -10], turn: 0.06, pitch: 0.15, reach: 15, shift: -0.1, upright: LAPTOP_UPRIGHT }],
  light: [[1.1, { cable: 1 }]],
  points: { 'Open risks': { spot: 'laptopDeck', time: [0.5, 1.15] } },
  pointers: (time) => press('reonsightTab', 'Erfanul', time, [0.02, REONSIGHT.clicks, 0.42]),
};
