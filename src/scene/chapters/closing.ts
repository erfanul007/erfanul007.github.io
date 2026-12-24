import type { Chapter } from './chapter';
import { screwdrivers } from './screwdrivers';

/** The way back of the server, shared with the stage. */
export const CLOSING = {
  lid: [0.05, 1.1],
  tighten: { helpers: [0.85, 1.65], from: 1.05, every: 0.08, takes: 0.3 },
  push: [1.5, 2.9],
  screenHome: [2.7, 3.6],
} as const;
const { lid, tighten, push } = CLOSING;

/** Closes the server after its last stop. It has no text and no place on the map. */
export const closing: Chapter = {
  id: 'closing',
  length: 3.4,
  texts: [],
  camera: [
    { time: 0.6, target: [0, 5, 0], turn: -0.42, pitch: 0.66, reach: 41, shift: 0.08, upright: { reach: 1.65, lift: 0.1 } },
    { time: 1.5, target: [0, 4, 4], turn: -0.5, pitch: 0.4, reach: 41, shift: 0.08, upright: { reach: 1.7, lift: 0.1 } },
    { time: 2.9, target: [0, 8, 14], turn: -0.42, pitch: 0.18, reach: 44, shift: 0.1, upright: { reach: 1.75, lift: 0.1 } },
  ],
  light: [[0.4, [14, 9.4, 8]], [0.95, 'power']],
  moves: [
    { time: lid, holds: 'latch', says: ['CLOSING', 'THE LID'] },
    { time: push, holds: 'handle', says: ['PUSHING IN', 'THE SERVER'] },
  ],
  screen: (screen) => screen.nameplate(),
  pointers: (time) => screwdrivers('Tightening', time, tighten),
};
