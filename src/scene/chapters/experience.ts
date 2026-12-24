import { clamp, range } from '../math';
import type { SpotName } from '../stage';
import type { Chapter, Pointer } from './chapter';

/** The moves of the open server, shared with the stage that places the parts. */
export const EXPERIENCE = {
  pull: [0.05, 1.45],
  unscrew: 1.3,
  lid: [1.75, 2.85],
  apart: [2.7, 3.45],
  labels: [3.3, 4.35],
  together: [4.4, 5.05],
} as const;
const { pull, unscrew, lid, labels } = EXPERIENCE;

export const experience: Chapter = {
  id: 'experience',
  length: 5,
  texts: [[1.05, 2.6]],
  camera: [
    [0.7, 0, 6, 18, -0.52, 0.3, 43, 0.1, 1.7, 0.1],
    [1.5, 0, 3, 2, -0.58, 0.5, 39, 0.1, 1.7, 0.1],
    [2.5, 0, 5, 0, -0.45, 0.66, 41, 0.08, 1.65, 0.1],
    [3.35, 0, 5, 2, -0.24, 0.87, 43, -0.03, 1.62, 0.02],
    [4.4, 0, 5, 2, -0.18, 0.88, 43, -0.03, 1.62, 0.02],
  ],
  light: [[0, 'port'], [0.6, 'power'], [2, 'power'], [2.9, [14, 9.4, 8]], [4.7, [4, 5, -10]]],
  jobs: [
    { time: [pull[0], pull[1]], holds: 'handle', says: ['PULLING OUT', 'THE SERVER'] },
    { time: [lid[0], lid[1]], holds: 'latch', says: ['LIFTING OFF', 'THE LID'] },
  ],
  screen(screen, _time, seconds) {
    screen.say('FOLLOW THE LIGHT', 3, { hot: true });
    range(5).forEach((i) => {
      const x = 6 + i * 24;
      screen.fill(x, 17, 18, 14, { level: 0.35 });
      screen.say(`${i + 1}`, 21, { x: x + 7 });
      if (i < 4) screen.dotted(24, x + 19, x + 25, 2);
    });
    screen.fill(8 + ((seconds * 26) % 112), 23, 3, 3, { hot: true });
    screen.career(47);
    screen.say('2022 TO 2026', 55, { level: 0.75 });
  },
  pointers: (time) =>
    time > unscrew - 0.25 && time < unscrew + 0.5 ? screwdrivers('Undoing', (i) => (time - unscrew - i * 0.08) / 0.35) : [],
};
const SCREWS = [0, 1, 2, 3] as const;

/** Four helpers, each at one screw of the lid. */
export const screwdrivers = (verb: string, progress: (i: number) => number): Pointer[] =>
  SCREWS.map((i) => {
    const done = clamp(progress(i));
    return { who: i, at: `screw${i}`, name: `${verb} screw ${i + 1}`, state: 'working', task: { kind: 'screw', done }, pressed: done > 0 && done < 1 };
  });

export const LABEL_SPAN = labels;

/** The four systems inside the server. The label is a link to the stop, and stands at a side, at a share of the window's height. */
export const LABELS: { stop: string; spot: SpotName; name: string; when: string; side: 'left' | 'right'; height: number }[] = [
  { stop: 'dental', spot: 'card', name: 'Dental platform', when: 'Enosis, 2022 to 2024', side: 'left', height: 0.16 },
  { stop: 'bid', spot: 'processor', name: 'Bid platform', when: 'InfinitiBit, 2024 to 2025', side: 'left', height: 0.58 },
  { stop: 'assistant', spot: 'graphicsCard', name: 'AI assistant', when: 'InfinitiBit, 2025 to 2026', side: 'right', height: 0.62 },
  { stop: 'invoices', spot: 'drives', name: 'Invoice checks', when: 'InfinitiBit, 2026', side: 'right', height: 0.85 },
];
