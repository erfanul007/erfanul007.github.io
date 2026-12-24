import type { SpotName } from '../stage';
import type { Pointer } from './chapter';

const LOOKS_FOR = 0.18;
const STAYS = 0.22;

/** Erfanul looks at a part, clicks it at `clicks`, and it is checked. The same at every stop. */
export function check(at: SpotName, time: number, clicks: number): Pointer[] {
  if (time < clicks - LOOKS_FOR || time > clicks + STAYS) return [];
  const checked = time > clicks;
  const pressed = Math.abs(time - clicks) < 0.04;
  return [{ who: 'erfanul', at, name: checked ? 'Checked' : 'Erfanul', state: checked ? 'checked' : 'erfanul', pressed }];
}
