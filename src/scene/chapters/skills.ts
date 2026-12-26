import { bump, ramp } from '../math';
import { cordsOf } from '../parts/patch';
import type { Chapter, Pointer } from './chapter';
import { doneInSeries, type Series } from './series';

/** The rows of the Skills list as the helper reads them out. A copy, so the scene does not load every text of the site. A test compares them. */
export const SKILL_ROWS = ['C#, .NET', 'Python, FastAPI', 'React, TypeScript', 'RabbitMQ, Temporal', 'LLMs, GraphRAG', 'PostgreSQL, SQL Server', 'Azure, AWS'];

/** One row after the other. */
const ROWS: Series = { from: 0.85, every: 0.19, takes: 0.19 };
const ALL_LIT = ROWS.from + SKILL_ROWS.length * ROWS.every;
const ENDS = 2.75;
/** The first cord of a row, then the second: comes out, stays out, goes in. Shares of the row's time. */
const PLUGS = [[0, 0.2, 0.28, 0.46], [0.4, 0.6, 0.68, 0.86]] as const;

/** The row that is lit now, or null before the first and after the last one. */
export function rowAt(time: number) {
  const row = Math.floor((time - ROWS.from) / ROWS.every);
  return row >= 0 && row < SKILL_ROWS.length ? row : null;
}

/** How brightly a row is lit, 0 to 1. At the end all of them are. */
export function rowLit(row: number, time: number) {
  const from = ROWS.from + row * ROWS.every;
  const own = bump(time, from - 0.03, from + 0.03, from + ROWS.every - 0.03, from + ROWS.every + 0.03);
  return Math.max(own, bump(time, ALL_LIT - 0.03, ALL_LIT + 0.03, ENDS - 0.05, ENDS + 0.15));
}

/** How far the upper plugs of a row are out, first and second, 0 to 1. */
export const plugsOut = (row: number, time: number) => PLUGS.map(([out, isOut, pushes, isIn]) => bump(doneInSeries(row, time, ROWS), out, isOut, pushes, isIn));

export const skills: Chapter = {
  id: 'skills',
  length: ENDS,
  texts: [[0.8, 2.6]],
  camera: [
    { time: 0.75, target: [0, 20.5, 33], turn: -0.12, pitch: 0.08, reach: 27, shift: 0.1, upright: { reach: 2.2, lift: 0.3 } },
    { time: 2.6, target: [0, 20.5, 33], turn: 0.06, pitch: 0.14, reach: 27, shift: 0.1, upright: { reach: 2.2, lift: 0.3 } },
  ],
  light: [[0.6, { cable: 0 }], [2.7, { cable: 0 }]],
  // The bar is full when the last cord is in. The next words come while the screen can still be read.
  screen(screen, time, seconds) {
    if (time >= ALL_LIT) return screen.sending(seconds);
    screen.announce('BUILDING', 'THE ANSWER');
    screen.bar(48, (time - ROWS.from) / (ALL_LIT - ROWS.from));
  },
  pointers: plugging,
};

/** One helper takes both cords of the lit row, one after the other. */
function plugging(time: number): Pointer[] {
  const row = rowAt(time);
  if (row === null) return [];
  const done = doneInSeries(row, time, ROWS);
  const second = done > (PLUGS[0][3] + PLUGS[1][0]) / 2;
  const [, , pushes, isIn] = PLUGS[second ? 1 : 0];
  return [{ who: 0, at: `plug${cordsOf(row)[second ? 1 : 0]}`, name: `Plugging in ${SKILL_ROWS[row]}`, state: 'working', task: { kind: 'plug', done: ramp(done, pushes, isIn) }, pressed: done > pushes && done < isIn }];
}

