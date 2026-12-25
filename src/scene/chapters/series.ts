import { clamp } from '../math';

/** Things that happen one after another, each starting before the last one ends. Times in screens. */
export type Series = { from: number; every: number; takes: number };

/** How far number `i` of a series is, 0 to 1. */
export const doneInSeries = (i: number, time: number, { from, every, takes }: Series) => clamp((time - from - i * every) / takes);
