import { range } from '../math';
import type { SpotName } from '../stage';
import type { Chapter } from './chapter';
import { screwdrivers } from './screwdrivers';

/** The moves of the open server, shared with the stage that places the parts. */
export const EXPERIENCE = {
  pull: [0.05, 1.45],
  unscrew: { helpers: [1.05, 1.8], from: 1.3, every: 0.08, takes: 0.35 },
  lid: [1.75, 2.85],
  apart: [2.7, 3.45],
  labels: [3.3, 4.35],
  together: [4.4, 5.05],
} as const;
const { pull, unscrew, lid } = EXPERIENCE;

export const experience: Chapter = {
  id: 'experience',
  length: 5,
  texts: [[1.05, 2.6]],
  camera: [
    { time: 0.7, target: [0, 6, 18], turn: -0.52, pitch: 0.3, reach: 43, shift: 0.1, upright: { reach: 1.7, lift: 0.1 } },
    { time: 1.5, target: [0, 3, 2], turn: -0.58, pitch: 0.5, reach: 39, shift: 0.1, upright: { reach: 1.7, lift: 0.1 } },
    { time: 2.5, target: [0, 5, 0], turn: -0.45, pitch: 0.66, reach: 41, shift: 0.08, upright: { reach: 1.65, lift: 0.1 } },
    { time: 3.35, target: [0, 5, 2], turn: -0.24, pitch: 0.87, reach: 43, shift: -0.03, upright: { reach: 1.62, lift: 0.02 } },
    { time: 4.4, target: [0, 5, 2], turn: -0.18, pitch: 0.88, reach: 43, shift: -0.03, upright: { reach: 1.62, lift: 0.02 } },
  ],
  light: [[0, 'port'], [0.6, 'power'], [2, 'power'], [2.9, [14, 9.4, 8]], [4.7, [4, 5, -10]]],
  moves: [
    { time: pull, holds: 'handle', says: ['PULLING OUT', 'THE SERVER'] },
    { time: lid, holds: 'latch', says: ['LIFTING OFF', 'THE LID'] },
  ],
  screen(screen, _time, seconds) {
    screen.say('MY WORK IN 5 SYSTEMS', 5, { hot: true });
    range(5).forEach((i) => {
      const x = 6 + i * 24;
      screen.fill(x, 24, 18, 14, { level: 0.35 });
      screen.say(`${i + 1}`, 28, { x: x + 7 });
      if (i < 4) screen.dotted(31, x + 19, x + 25, 2);
    });
    screen.fill(8 + ((seconds * 26) % 112), 30, 3, 3, { hot: true });
    screen.say('FOLLOW THE LIGHT', 55, { level: 0.75 });
  },
  pointers: (time) => screwdrivers('Undoing', time, unscrew),
};

/** The four systems inside the server. The label is a link to the stop, and stands at a side, at a share of the window's height. */
export const LABELS: { stop: string; spot: SpotName; name: string; when: string; side: 'left' | 'right'; height: number }[] = [
  { stop: 'dental', spot: 'card', name: 'Dental platform', when: 'Enosis, 2022 to 2024', side: 'left', height: 0.16 },
  { stop: 'bid', spot: 'processor', name: 'Bid platform', when: 'InfinitiBit, 2024 to 2025', side: 'left', height: 0.58 },
  { stop: 'assistant', spot: 'graphicsCard', name: 'AI assistant', when: 'InfinitiBit, 2025 to 2026', side: 'right', height: 0.62 },
  { stop: 'invoices', spot: 'drives', name: 'Invoice checks', when: 'InfinitiBit, 2026', side: 'right', height: 0.85 },
];
