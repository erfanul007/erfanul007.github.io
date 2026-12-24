import { clamp } from '../math';
import type { Pointer, Span } from './chapter';

/** The four screws of the lid turn one after another, while a helper stands at each. */
type Screws = { helpers: Span; from: number; every: number; takes: number };

const SCREWS = [0, 1, 2, 3] as const;

/** How far screw `i` has turned, 0 to 1. */
export const screwTurned = (i: number, time: number, { from, every, takes }: Screws) => clamp((time - from - i * every) / takes);

export function screwdrivers(verb: string, time: number, screws: Screws): Pointer[] {
  const [come, go] = screws.helpers;
  if (time <= come || time >= go) return [];
  return SCREWS.map((i) => {
    const done = screwTurned(i, time, screws);
    return { who: i, at: `screw${i}`, name: `${verb} screw ${i + 1}`, state: 'working', task: { kind: 'screw', done }, pressed: done > 0 && done < 1 };
  });
}
