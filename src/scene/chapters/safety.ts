import { bump, clamp } from '../math';
import type { Letter } from '../parts/patch';
import type { Chapter, Pointer } from './chapter';
import { check } from './check';

/** The moments of the network switch, shared with the switch itself. */
export const SAFETY = {
  near: [0.05, 0.55],
  work: [0.45, 0.65, 1.8, 1.95],
  clicks: 1.95,
  leaves: [2.05, 2.45],
} as const;
const { work, clicks } = SAFETY;

/** Seconds from one event to the next. */
const ROUND = 7;
/** Shares of a round in which each letter is on its cord. The two copies leave once the event is in. */
const ON_THE_WAY: Record<Letter, readonly [number, number]> = { event: [0.05, 0.42], email: [0.46, 0.83], notice: [0.5, 0.87] };

/** How far a letter has come on its cord, 0 to 1. It runs on the clock. */
export function sentAt(letter: Letter, seconds: number) {
  const [from, to] = ON_THE_WAY[letter];
  return clamp(((seconds / ROUND + 0.65) % 1 - from) / (to - from));
}

/** How much of the letters is there, 0 to 1. */
export const lettersThere = (time: number) => bump(time, ...work);

const UPRIGHT = { reach: 2, lift: 0.3 };

export const safety: Chapter = {
  id: 'safety',
  length: 2.3,
  texts: [[0.65, 1.95]],
  camera: [
    { time: 0.65, target: [0, 12.6, 34], turn: -0.4, pitch: 0.16, reach: 21, shift: 0.12, upright: UPRIGHT },
    { time: 2.05, target: [0, 12.6, 34], turn: 0.1, pitch: 0.2, reach: 20.5, shift: 0.12, upright: UPRIGHT },
  ],
  light: [[0.6, 'switchLight'], [2.1, 'switchLight']],
  points: {
    'Document intelligence': { spot: 'belowSwitchLeft', time: [0.7, 1.9] },
    'Scheduled jobs': { spot: 'belowSwitchRight', time: [0.7, 1.9] },
  },
  screen(screen, _time, seconds) {
    screen.system('WHO NEEDS TO KNOW?', 3, '4 OF 5 - SAFETY');
    const envelope = (x: number, y: number) => screen.fill(x, y, 7, 5, { hot: true });
    const event = sentAt('event', seconds);
    screen.dotted(28, 6, 60, 3);
    if (event < 1) envelope(6 + event * 48, 26);
    for (const [letter, name, y] of [['email', 'EMAIL', 15], ['notice', 'NOTICE', 35]] as const) {
      const sent = sentAt(letter, seconds);
      screen.dotted(y + 3, 64, 84, 3);
      if (sent > 0 && sent < 1) envelope(62 + sent * 16, y + 1);
      screen.say(name, y, { x: 88, hot: sent === 1, level: sent === 1 ? 1 : 0.6 });
    }
  },
  pointers: (time, seconds) => [...helpers(time, seconds), ...check('switchLight', time, clicks)],
};

const JOBS = [
  { who: 0, letter: 'event', name: 'Sending one event' },
  { who: 1, letter: 'email', name: 'Sending the email' },
  { who: 2, letter: 'notice', name: 'Sending the notification' },
] as const;

/** Each helper goes with its letter, and waits while it has none. */
function helpers(time: number, seconds: number): Pointer[] {
  if (time < work[1] || time > work[2]) return [];
  return JOBS.map(({ who, letter, name }) => {
    const done = sentAt(letter, seconds);
    const at = `${letter}Letter` as const;
    if (done === 0 || done === 1) return { who, at, name: 'Waiting', state: 'waiting' };
    return { who, at, name, state: 'working', task: { kind: 'carry', done }, pressed: true };
  });
}
