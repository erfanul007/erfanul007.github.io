import type { Chapter, Span } from './chapter';

/** When the text and its button stand still. */
const HOLD: Span = [0.82, 1.62];
const UPRIGHT = { reach: 1.5, lift: 0.3 };

/** The badge and the trophy it hangs on. The light goes from one to the other, newest award first. */
export const awards: Chapter = {
  id: 'awards',
  length: 1.77,
  texts: [HOLD],
  camera: [
    { time: 0.14, target: [262, 10, -6], turn: 0.08, pitch: 0.3, reach: 25, shift: -0.05, upright: UPRIGHT },
    { time: 0.88, target: [232, 14, -20], turn: 0.02, pitch: 0.13, reach: 20, shift: -0.1, upright: UPRIGHT },
    { time: HOLD[1], target: [232, 14, -20], turn: -0.02, pitch: 0.13, reach: 19.6, shift: -0.1, upright: UPRIGHT },
  ],
  light: [[0.8, 'badgeClip'], [1.2, 'badgeClip'], [1.45, 'trophyRim'], [HOLD[1], 'trophyRim']],
  points: { 'Verdict rules': { spot: 'belowBadge', time: HOLD } },
};
