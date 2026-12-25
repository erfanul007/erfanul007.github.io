import type { Chapter } from './chapter';

/** The answer leaves the rack and reaches the laptop, which wakes up. Shared with the laptop. */
export const WAY_HOME = {
  lid: [3.8, 4.55],
  wakes: [4.25, 4.5],
} as const;

const LEVEL = { turn: 0, shift: 0, level: 1, upright: { reach: 1.5, lift: 0.05 } };

/** The camera moves in on the cable, stays with the light through the wall, and moves out again at the desk. From close by the wall is never a tall slab that slides past. It has no text and no place on the map. */
export const wayHome: Chapter = {
  id: 'wayHome',
  length: 4.25,
  texts: [],
  camera: [
    { ...LEVEL, time: 0.42, target: [20, 4, 34], pitch: 0.16, reach: 25 },
    { ...LEVEL, time: 0.95, target: [46, -17, 28], pitch: 0.16, reach: 24 },
    { ...LEVEL, time: 1.55, target: [84, -12, 16], pitch: 0.13, reach: 18 },
    { ...LEVEL, time: 1.98, target: [109, 0, 8], pitch: 0.1, reach: 13 },
    { ...LEVEL, time: 2.42, target: [136, 1, 6], pitch: 0.1, reach: 13 },
    { ...LEVEL, time: 3.35, target: [192, 1, 6], pitch: 0.13, reach: 17.8 },
    { ...LEVEL, time: 3.85, target: [227, 3, 0], pitch: 0.18, reach: 23.5 },
  ],
  // To the wall, through it, and across the table.
  light: [[0.1, { cable: 0 }], [1.98, { cable: 0.505 }], [3.4, { cable: 0.81 }], [3.95, { cable: 1 }]],
  screen: (screen, _time, seconds) => screen.sending(seconds),
};
