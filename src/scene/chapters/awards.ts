import type { Chapter, Span } from './chapter';

const HOLD: Span = [0.82, 1.52];
const UPRIGHT = { reach: 1.6, lift: 0.3 };

/** The badge, close up. The trophy it hangs on stays in the dark. */
export const awards: Chapter = {
  id: 'awards',
  length: 1.67,
  texts: [HOLD],
  camera: [
    { time: 0.14, target: [262, 10, -6], turn: 0.08, pitch: 0.3, reach: 25, shift: -0.05, upright: UPRIGHT },
    { time: 0.88, target: [230, 10.5, -22], turn: -0.1, pitch: 0.1, reach: 12.6, shift: -0.1, upright: UPRIGHT },
    { time: HOLD[1], target: [230.4, 10.5, -22], turn: -0.13, pitch: 0.1, reach: 12.3, shift: -0.1, upright: UPRIGHT },
  ],
  light: [[0.8, 'badgeClip'], [HOLD[1], 'badgeClip']],
  points: { 'Verdict rules': { spot: 'belowBadge', time: HOLD } },
};
