import { doneLine, type System } from '../dot-screen';
import { ease, mix, range } from '../math';
import { HELPERS, type Chapter, type Move, type Pointer } from './chapter';
import { check } from './check';
import { doneInSeries } from './series';

export const GROUPS = 8;

/** The moves of the network card, shared with the card itself. */
export const DENTAL = {
  lift: [0.05, 0.85],
  coolerOff: [0.85, 1.35],
  groups: { from: 1.3, every: 0.12, takes: 0.48 },
  coolerOn: [3.05, 3.4],
  back: [3.4, 4.15],
  clicks: 2.88,
} as const;
const { lift, coolerOff, groups, coolerOn, back, clicks } = DENTAL;

const SYSTEM: System = { place: 1, name: 'DENTAL PLATFORM', short: 'DENTAL' };
const TAKING_OUT: Move['says'] = [SYSTEM.name, 'TAKING OUT ITS PART'];
const PUTTING_BACK: Move['says'] = [doneLine(SYSTEM), 'PUTTING IT BACK'];

/** How far a group of users has moved to the new sign-in, 0 to 1. */
export const groupMoved = (i: number, time: number) => ease(doneInSeries(i, time, groups));

export const dental: Chapter = {
  id: 'dental',
  length: 4.15,
  texts: [[0.75, 3.05]],
  camera: [
    { time: 0.05, target: [1, 6, -8], turn: -0.12, pitch: 0.8, reach: 32, shift: 0.06, upright: { reach: 1.6, lift: 0.2 } },
    { time: 1, target: [1.6, 28.2, -27], turn: -0.72, pitch: 0.52, reach: 6.6, shift: 0.12, upright: { reach: 2, lift: 0.3 } },
    { time: 3.05, target: [1.6, 28, -27], turn: -0.34, pitch: 0.62, reach: 6.8, shift: 0.12, upright: { reach: 2, lift: 0.3 } },
    { time: 3.5, target: [1.6, 25, -25], turn: -0.25, pitch: 0.68, reach: 14, shift: 0.1, upright: { reach: 1.8, lift: 0.25 } },
    { time: 4.1, target: [0, 5, -4], turn: -0.05, pitch: 0.8, reach: 33, shift: 0.06, upright: { reach: 1.6, lift: 0.2 } },
  ],
  light: [[0.15, 'cardLight'], [3.85, 'cardLight'], [4.15, [6, 4, -14]]],
  moves: [
    { time: lift, holds: 'card', says: TAKING_OUT },
    { time: coolerOff, holds: 'cardCooler', says: TAKING_OUT },
    { time: coolerOn, holds: 'cardCooler', says: PUTTING_BACK },
    { time: back, holds: 'card', says: PUTTING_BACK },
  ],
  points: {
    'Access control': { spot: 'cardPorts', time: [1.2, 3] },
    'Legacy migration': { spot: 'cardEdge', time: [1.2, 3] },
  },
  screen(screen, time) {
    screen.system('WHO MAY COME IN?', SYSTEM);
    for (const x of [63, 66]) for (const y of [12, 32]) screen.fill(x, y, 1, 9);
    range(GROUPS).forEach((i) => {
      const moved = groupMoved(i, time);
      const [column, row] = [6 + (i % 4) * 13, 16 + (i >> 2) * 14];
      const x = mix(column, column + 68, moved);
      const y = mix(row, 24, Math.sin(moved * Math.PI));
      range(6).forEach((k) => screen.fill(x + (k % 3) * 3, y + Math.floor(k / 3) * 3, 2, 2, { hot: moved > 0.5 }));
    });
  },
  pointers: (time) => [...helpers(time), ...check('cardLight', time, clicks)],
};

/** Four helpers take turns, and each stays with its group until it has crossed. */
const helpers = (time: number): Pointer[] =>
  range(GROUPS)
    .filter((group) => groupMoved(group, time) > 0 && groupMoved(group, time) < 1)
    .slice(-HELPERS.length)
    .map((group) => ({ who: HELPERS[group % HELPERS.length], at: `group${group}`, name: `Moving group ${group + 1}`, state: 'working', task: { kind: 'guide', done: groupMoved(group, time) }, pressed: true }));
