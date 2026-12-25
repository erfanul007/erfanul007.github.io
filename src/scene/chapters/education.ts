import type { Chapter, Span } from './chapter';

const HOLD: Span = [0.45, 1.15];
const UPRIGHT = { reach: 1.6, lift: 0.3 };

/** The camera steps back until the whole trophy is in the window. */
export const education: Chapter = {
  id: 'education',
  length: 1.35,
  texts: [HOLD],
  camera: [
    { time: 0.6, target: [235, 14.5, -20], turn: 0.08, pitch: 0.15, reach: 21.5, shift: -0.1, upright: UPRIGHT },
    { time: HOLD[1], target: [235, 14.5, -20], turn: 0.04, pitch: 0.16, reach: 21, shift: -0.1, upright: UPRIGHT },
  ],
  light: [[0.48, 'trophyRim'], [HOLD[1], 'trophyRim']],
};
