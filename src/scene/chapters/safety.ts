import { bump, clamp } from '../math';
import type { Message } from '../parts/patch';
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
/** Shares of a round in which each message is on its cord. The two copies leave once the event is in. */
const ON_THE_WAY: Record<Message, readonly [number, number]> = { event: [0.05, 0.42], email: [0.46, 0.83], notice: [0.5, 0.87] };

/** How far a message has come on its cord, 0 to 1. It runs on the clock. */
export function sentAt(message: Message, seconds: number) {
  const [from, to] = ON_THE_WAY[message];
  return clamp(((seconds / ROUND + 0.65) % 1 - from) / (to - from));
}

/** How much of the messages is there, 0 to 1. */
export const messagesThere = (time: number) => bump(time, ...work);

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
    for (const [message, name, y] of [['email', 'EMAIL', 15], ['notice', 'NOTICE', 35]] as const) {
      const sent = sentAt(message, seconds);
      screen.dotted(y + 3, 64, 84, 3);
      if (sent > 0 && sent < 1) envelope(62 + sent * 16, y + 1);
      screen.say(name, y, { x: 88, hot: sent === 1, level: sent === 1 ? 1 : 0.6 });
    }
  },
  pointers: (time, seconds) => [...helpers(time, seconds), ...check('switchLight', time, clicks)],
};

const JOBS = [
  { who: 0, message: 'event', name: 'Sending one event' },
  { who: 1, message: 'email', name: 'Sending the email' },
  { who: 2, message: 'notice', name: 'Sending the notification' },
] as const;

/** Each helper goes with its letter, and back for the next one. */
function helpers(time: number, seconds: number): Pointer[] {
  if (time < work[1] || time > work[2]) return [];
  return JOBS.map(({ who, message, name }) => {
    const done = sentAt(message, seconds);
    return { who, at: `${message}Letter`, name, state: 'working', task: { kind: 'carry', done }, pressed: done > 0 && done < 1 };
  });
}
