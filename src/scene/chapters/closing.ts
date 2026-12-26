import type { Chapter } from './chapter';

/** The way back of the server, shared with the stage. The screws turn in while the lid comes down. */
export const CLOSING = {
  lid: [0.05, 0.95],
  tighten: { from: 0.55, every: 0.05, takes: 0.3 },
  push: [0.95, 2.1],
} as const;
const { lid, push } = CLOSING;

/** Closes the server after the last stop inside it. It has no text and no place on the map. */
export const closing: Chapter = {
  id: 'closing',
  length: 2.1,
  texts: [],
  camera: [
    { time: 0.5, target: [0, 5, 0], turn: -0.42, pitch: 0.66, reach: 41, shift: 0.08, upright: { reach: 1.65, lift: 0.1 } },
    { time: 1.05, target: [0, 4, 4], turn: -0.5, pitch: 0.4, reach: 41, shift: 0.08, upright: { reach: 1.7, lift: 0.1 } },
    { time: 2.1, target: [0, 8, 14], turn: -0.42, pitch: 0.18, reach: 44, shift: 0.1, upright: { reach: 1.75, lift: 0.1 } },
  ],
  light: [[0.35, [14, 9.4, 8]], [0.85, 'power']],
  moves: [
    { time: lid, holds: 'latch', says: ['CLOSING', 'THE LID'] },
    { time: push, holds: 'handle', says: ['PUSHING IN', 'THE SERVER'] },
  ],
};
