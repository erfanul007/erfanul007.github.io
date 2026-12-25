import type { Chapter } from './chapter';

/** The answer leaves the rack and reaches the laptop, shared with the laptop. */
export const WAY_HOME = {
  travels: [0.1, 2.5],
  lid: [2.35, 3.05],
  wakes: [2.75, 3.0],
} as const;
const [leaves, arrives] = WAY_HOME.travels;

const FAR = { reach: 1.5, lift: 0.05 };

/** The camera follows the light along the cable, from the rack through the wall to the desk. It has no text and no place on the map. */
export const wayHome: Chapter = {
  id: 'wayHome',
  length: 2.7,
  texts: [],
  camera: [
    { time: 0.5, target: [16, 6, 34], turn: 0, pitch: 0.16, reach: 25, shift: 0, level: 1, upright: { reach: 1.7, lift: 0.1 } },
    { time: 1, target: [54, -14, 26], turn: 0, pitch: 0.16, reach: 32, shift: 0, level: 1, upright: FAR },
    { time: 1.45, target: [106, -4, 12], turn: 0, pitch: 0.12, reach: 33, shift: 0, level: 1, upright: FAR },
    { time: 1.9, target: [160, 1, 8], turn: 0, pitch: 0.13, reach: 32, shift: 0, level: 1, upright: FAR },
    { time: 2.3, target: [214, 2, 5], turn: 0, pitch: 0.22, reach: 29, shift: 0, level: 1, upright: FAR },
  ],
  light: [[leaves, { cable: 0 }], [arrives, { cable: 1 }]],
  screen: (screen) => screen.announce('ANSWER', 'SENT'),
};
