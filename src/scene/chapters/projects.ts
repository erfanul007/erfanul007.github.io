import type { Chapter } from './chapter';

/** The terminal on the laptop writes the answer, one line after the other. Shared with the laptop. */
export const PROJECTS = { writes: { from: 0.25, every: 0.06, takes: 0.06 } } as const;

/** Every shot of the laptop is the same for an upright window. */
export const LAPTOP_UPRIGHT = { reach: 2.35, lift: 0.3 };

export const projects: Chapter = {
  id: 'projects',
  length: 1.35,
  texts: [[0.6, 1.1]],
  camera: [
    { time: 0.1, target: [260, 6, -7], turn: 0.24, pitch: 0.24, reach: 21, shift: -0.05, upright: { reach: 1.9, lift: 0.2 } },
    { time: 0.6, target: [262, 8, -10], turn: 0.22, pitch: 0.17, reach: 15.5, shift: -0.1, upright: LAPTOP_UPRIGHT },
  ],
};
