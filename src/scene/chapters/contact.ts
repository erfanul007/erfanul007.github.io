import type { Vec3 } from '../math';
import type { Chapter, Pointer } from './chapter';
import { press } from './press';

/** When the orange pointer clicks the tab, and when the terminal types its lines. Shared with the laptop. */
export const CONTACT = { clicks: 0.5, types: { from: 0.6, every: 0.15, takes: 0.14 } } as const;
/** When the pointer leaves the laptop for the email button, so that it does not stand on the lines while they are typed. */
const TO_EMAIL = 0.8;
/** The story ends with the table straight in the window, and the wall beside it upright. */
const STRAIGHT = { target: [240, 8, -4] as Vec3, turn: 0, level: 0.6, pitch: 0.34, shift: -0.05, upright: { reach: 2.45, lift: 0.3 } };

/** The whole desk. The orange pointer opens the terminal, and waits at the email button while it types. */
export const contact: Chapter = {
  id: 'contact',
  length: 1.7,
  texts: [[1, 1.7]],
  camera: [
    { ...STRAIGHT, time: 0.6, reach: 31.6 },
    { ...STRAIGHT, time: 1.3, reach: 31.8 },
  ],
  light: [[0.45, { cable: 1 }]],
  pointers: (time) => (time < TO_EMAIL ? press('erfanulTab', 'Erfanul', time, [0.3, CONTACT.clicks, TO_EMAIL]) : [WAITS]),
};

const WAITS: Pointer = { who: 'erfanul', at: 'emailButton', name: 'Erfanul', state: 'erfanul' };
