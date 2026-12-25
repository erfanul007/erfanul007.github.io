import { HELPERS, type Pointer, type Span } from './chapter';
import { doneInSeries, type Series } from './series';

/** The four screws of the lid turn one after another, while a helper stands at each. */
type Screws = Series & { helpers: Span };

export function screwdrivers(verb: string, time: number, screws: Screws): Pointer[] {
  const [come, go] = screws.helpers;
  if (time <= come || time >= go) return [];
  return HELPERS.map((i) => {
    const done = doneInSeries(i, time, screws);
    return { who: i, at: `screw${i}`, name: `${verb} screw ${i + 1}`, state: 'working', task: { kind: 'screw', done }, pressed: done > 0 && done < 1 };
  });
}
