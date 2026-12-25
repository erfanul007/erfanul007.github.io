import type { Chapter, Span } from './chapter';

const HOLD: Span = [0.65, 1.35];
const UPRIGHT = { reach: 1.5, lift: 0.3 };

/** The camera looks down from the trophy to the open notebook in front of it. */
export const education: Chapter = {
  id: 'education',
  length: 1.5,
  texts: [HOLD],
  camera: [
    { time: 0.7, target: [223, -1, 21], turn: 0.06, pitch: 0.95, reach: 15, shift: -0.1, upright: UPRIGHT },
    { time: HOLD[1], target: [223, -1, 21], turn: 0.03, pitch: 0.95, reach: 14.6, shift: -0.1, upright: UPRIGHT },
  ],
  light: [[0.6, 'notebookRing'], [HOLD[1], 'notebookRing']],
};
