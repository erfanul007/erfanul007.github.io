import type { Chapter } from './chapter';
import { SCREWS } from './experience';

/** The way back of the server, shared with the stage. */
export const CLOSING = { lid: [0.05, 1.1], tighten: 1.05, push: [1.5, 2.9], screenHome: [2.7, 3.6] } as const;
const { lid, tighten, push } = CLOSING;

/** Closes the server after its last stop. It has no text and no place on the map. */
export const closing: Chapter = {
  id: 'closing',
  length: 3.4,
  texts: [],
  camera: [
    [0.6, 0, 5, 0, -0.42, 0.66, 41, 0.08, 1.65, 0.1],
    [1.5, 0, 4, 4, -0.5, 0.4, 41, 0.08, 1.7, 0.1],
    [2.9, 0, 8, 14, -0.42, 0.18, 44, 0.1, 1.75, 0.1],
  ],
  light: [[0.4, [14, 9.4, 8]], [0.95, 'power']],
  jobs: [
    { time: [lid[0], lid[1]], holds: 'latch', says: ['CLOSING', 'THE LID'] },
    { time: [push[0], push[1]], holds: 'handle', says: ['PUSHING IN', 'THE SERVER'] },
  ],
  screen: (screen) => screen.nameplate(),
  pointers: (time) =>
    time > tighten - 0.05 && time < tighten + 0.4
      ? SCREWS.map((i) => ({ who: i, at: `screw${i}`, name: `Tightening screw ${i + 1}`, state: 'working', pressed: true }))
      : [],
};
