import type { SpotName } from '../stage';
import type { Pointer } from './chapter';

/** Screens that a press lasts, before and after. */
const PRESS = 0.03;

/** Erfanul comes to a spot, presses it and leaves, as with a mouse or a finger. */
export function press(at: SpotName, name: string, time: number, [comes, presses, leaves]: readonly [number, number, number]): Pointer[] {
  if (time < comes || time > leaves) return [];
  return [{ who: 'erfanul', at, name, state: 'erfanul', pressed: Math.abs(time - presses) < PRESS }];
}
