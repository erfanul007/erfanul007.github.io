import { clamp, ease, mix, range } from '../math';
import type { Chapter, Job, Pointer } from './chapter';
import { check } from './check';

const GROUPS = 8;
const HELPERS = 4;

/** The moves of the network card, shared with the stage. */
export const DENTAL = {
  lift: [0.05, 0.85],
  coolerOff: [0.85, 1.35],
  groups: { from: 1.3, every: 0.12, takes: 0.48 },
  coolerOn: [3.05, 3.4],
  back: [3.4, 4.15],
  checked: 2.88,
} as const;
const { lift, coolerOff, groups, coolerOn, back, checked } = DENTAL;

const TAKING_OUT: Job['says'] = ['1 OF 5 - DENTAL', 'TAKING OUT ITS PART'];
const PUTTING_BACK: Job['says'] = ['1 OF 5 - DONE', 'PUTTING IT BACK'];

/** How far a group of users has moved to the new sign-in, 0 to 1. */
export const groupMoved = (i: number, time: number) => ease(clamp((time - groups.from - i * groups.every) / groups.takes));

export const dental: Chapter = {
  id: 'dental',
  length: 4.15,
  texts: [[0.75, 3.05]],
  camera: [
    [0.05, 1, 6, -8, -0.12, 0.8, 32, 0.06, 1.6, 0.2],
    [1, 1.6, 28.2, -27, -0.72, 0.52, 6.6, 0.12, 2, 0.3],
    [3.05, 1.6, 28, -27, -0.34, 0.62, 6.8, 0.12, 2, 0.3],
    [3.5, 1.6, 25, -25, -0.25, 0.68, 14, 0.1, 1.8, 0.25],
    [4.1, 0, 5, -4, -0.05, 0.8, 33, 0.06, 1.6, 0.2],
  ],
  light: [[0.15, 'cardLight'], [3.85, 'cardLight'], [4.15, [6, 4, -14]]],
  jobs: [
    { time: [lift[0], lift[1]], holds: 'card', says: TAKING_OUT },
    { time: [coolerOff[0], coolerOff[1]], holds: 'cardCooler', says: TAKING_OUT },
    { time: [coolerOn[0], coolerOn[1]], holds: 'cardCooler', says: PUTTING_BACK },
    { time: [back[0], back[1]], holds: 'card', says: PUTTING_BACK },
  ],
  checkedAt: checked,
  points: {
    'Patient records': { spot: 'cardPorts', time: [1.2, 3] },
    Migration: { spot: 'cardEdge', time: [1.2, 3] },
  },
  screen(screen, time) {
    screen.stage('WHO MAY COME IN?', 0, '1 OF 5 - DENTAL');
    for (const x of [63, 66]) for (const y of [12, 32]) screen.fill(x, y, 1, 9);
    range(GROUPS).forEach((i) => {
      const moved = groupMoved(i, time);
      const [column, row] = [6 + (i % 4) * 13, 16 + (i >> 2) * 14];
      const x = mix(column, column + 68, moved);
      const y = mix(row, 24, Math.sin(moved * Math.PI));
      range(6).forEach((k) => screen.fill(x + (k % 3) * 3, y + Math.floor(k / 3) * 3, 2, 2, { hot: moved > 0.5 }));
    });
  },
  pointers: (time) => [...helpers(time), ...check('cardLight', time, checked)],
};

/** Four helpers take turns, and each stays with its group until it has crossed. */
const helpers = (time: number): Pointer[] =>
  range(GROUPS)
    .filter((group) => groupMoved(group, time) > 0 && groupMoved(group, time) < 1)
    .slice(-HELPERS)
    .map((group) => ({ who: (group % HELPERS) as 0 | 1 | 2 | 3, at: `group${group}`, name: `Moving group ${group + 1}`, state: 'working', task: { kind: 'guide', done: groupMoved(group, time) }, pressed: true }));
