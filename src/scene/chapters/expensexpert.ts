import type { Chapter, Span } from './chapter';
import { press } from './press';

/** The moves of the phone, shared with the phone itself. */
export const EXPENSEXPERT = {
  wakes: [0.2, 0.45],
  lift: [0.3, 0.8],
  presses: [0.95, 1.2, 1.45],
  back: [1.6, 2.05],
} as const;

const HOLD: Span = [0.85, 1.55];
const UPRIGHT = { reach: 1.45, lift: 0.3 };

export const expensexpert: Chapter = {
  id: 'expensexpert',
  length: 2.15,
  texts: [HOLD],
  camera: [
    { time: 0.75, target: [291, 6, 9], turn: 0.02, pitch: 0.5, reach: 12.5, shift: -0.1, upright: UPRIGHT },
    { time: 1.6, target: [291, 6, 9], turn: 0.1, pitch: 0.46, reach: 12.2, shift: -0.1, upright: UPRIGHT },
  ],
  light: [[0.35, 'phoneTop'], [1.65, 'phoneTop']],
  points: { 'How it is built': { spot: 'besidePhone', time: HOLD } },
  pointers: (time) => press('repayment', 'Settling up', time, EXPENSEXPERT.presses),
};
