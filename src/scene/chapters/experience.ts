import { SYSTEMS } from '../dot-screen';
import { range } from '../math';
import type { SpotName } from '../stage';
import { HELPERS, type Chapter, type Pointer } from './chapter';
import { doneInSeries } from './series';

/** The moves of the open server, shared with the stage. */
export const EXPERIENCE = {
  pull: [0.05, 1.3],
  unscrew: { helpers: [0.9, 1.6], from: 1.1, every: 0.08, takes: 0.35 },
  lid: [1.5, 2.55],
  apart: [2.3, 3],
  labels: [2.85, 3.9],
  together: [3.92, 4.5],
} as const;
const { pull, unscrew, lid } = EXPERIENCE;

export const experience: Chapter = {
  id: 'experience',
  length: 4.45,
  // A jump lands between the pull and the lid, while the lead holds nothing.
  texts: [[0.85, 2.23]],
  camera: [
    { time: 0.7, target: [0, 6, 18], turn: -0.52, pitch: 0.3, reach: 43, shift: 0.1, upright: { reach: 1.7, lift: 0.1 } },
    { time: 1.35, target: [0, 3, 2], turn: -0.58, pitch: 0.5, reach: 39, shift: 0.1, upright: { reach: 1.7, lift: 0.1 } },
    { time: 2.2, target: [0, 5, 0], turn: -0.45, pitch: 0.66, reach: 41, shift: 0.08, upright: { reach: 1.65, lift: 0.1 } },
    { time: 2.95, target: [0, 5, 2], turn: -0.24, pitch: 0.87, reach: 43, shift: -0.03, upright: { reach: 1.62, lift: 0.02 } },
    { time: 3.92, target: [0, 5, 2], turn: -0.18, pitch: 0.88, reach: 43, shift: -0.03, upright: { reach: 1.62, lift: 0.02 } },
  ],
  light: [[0, 'port'], [0.6, 'power'], [1.75, 'power'], [2.6, [14, 9.4, 8]], [4.2, [4, 5, -10]]],
  moves: [
    { time: pull, holds: 'handle', says: ['PULLING OUT', 'THE SERVER'] },
    { time: lid, holds: 'latch', says: ['LIFTING OFF', 'THE LID'] },
  ],
  screen(screen, _time, seconds) {
    screen.say('SELECTED WORK', 5, { hot: true });
    range(SYSTEMS).forEach((i) => {
      const x = 6 + i * 32;
      screen.fill(x, 24, 20, 14, { level: 0.35 });
      screen.say(`${i + 1}`, 28, { x: x + 8 });
      if (i < SYSTEMS - 1) screen.dotted(31, x + 21, x + 32, 2);
    });
    screen.travellingLight(30, seconds);
    screen.say('FOLLOW THE LIGHT', 55, { level: 0.75 });
  },
  pointers: screwdrivers,
};

/** The four screws of the lid turn one after another, while a helper stands at each. */
function screwdrivers(time: number): Pointer[] {
  const [come, go] = unscrew.helpers;
  if (time <= come || time >= go) return [];
  return HELPERS.map((i) => {
    const done = doneInSeries(i, time, unscrew);
    return { who: i, at: `screw${i}`, name: `Undoing screw ${i + 1}`, state: 'working', task: { kind: 'screw', done }, pressed: done > 0 && done < 1 };
  });
}

/** The systems inside the server. The label is a link to the stop, and stands at a side, at a share of the window's height. A test compares the names with the content file. */
export const LABELS: { stop: string; spot: SpotName; name: string; when: string; side: 'left' | 'right'; height: number }[] = [
  { stop: 'dental', spot: 'card', name: 'Dental platform', when: 'Enosis, Jan 2022 to Mar 2024', side: 'left', height: 0.16 },
  { stop: 'bid', spot: 'processor', name: 'Bid platform', when: 'InfinitiBit, Nov 2024 to Nov 2025', side: 'left', height: 0.58 },
  { stop: 'assistant', spot: 'graphicsCard', name: 'AI assistant', when: 'InfinitiBit, Nov 2025 to Mar 2026', side: 'right', height: 0.62 },
  { stop: 'invoices', spot: 'drives', name: 'Invoice checks', when: 'InfinitiBit, Aug to Oct 2026', side: 'right', height: 0.85 },
];
