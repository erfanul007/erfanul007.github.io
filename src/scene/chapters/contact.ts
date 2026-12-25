import type { Chapter, Pointer } from './chapter';
import { press } from './press';

/** When the orange pointer clicks the tab, and when the terminal types its lines. Shared with the laptop. */
export const CONTACT = { clicks: 0.5, types: { from: 0.6, every: 0.15, takes: 0.14 } } as const;
/** When the pointer leaves the laptop for the email button, so that it does not stand on the lines while they are typed. */
const TO_EMAIL = 0.8;
const UPRIGHT = { reach: 2.45, lift: 0.3 };

/** The whole desk. The orange pointer opens the terminal, and waits at the email button while it types. */
export const contact: Chapter = {
  id: 'contact',
  length: 1.7,
  texts: [[1, 1.7]],
  camera: [
    { time: 0.6, target: [250, 11, -12], turn: 0.05, pitch: 0.2, reach: 24, shift: -0.05, upright: UPRIGHT },
    { time: 1.3, target: [250, 11, -12], turn: 0.07, pitch: 0.2, reach: 24.2, shift: -0.05, upright: UPRIGHT },
  ],
  light: [[0.45, { cable: 1 }]],
  pointers: (time) => (time < TO_EMAIL ? press('erfanulTab', 'Erfanul', time, [0.3, CONTACT.clicks, TO_EMAIL]) : [WAITS]),
};

const WAITS: Pointer = { who: 'erfanul', at: 'emailButton', name: 'Erfanul', state: 'erfanul' };
