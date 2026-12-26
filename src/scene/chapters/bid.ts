import { doneLine, type System } from '../dot-screen';
import { bump, clamp, ramp, range } from '../math';
import { HELPERS, type Chapter, type Helper, type Pointer } from './chapter';
import { check } from './check';

/** Documents that take turns at each core, so one always waits in the queue. One helper works for each core. */
const TURNS = 3;
export const DOCUMENTS = HELPERS.length * TURNS;

/** The moves of the processor, shared with the processor itself. */
export const BID = {
  coolerOff: [0.05, 0.7],
  work: [0.75, 3.15],
  /** The AI service does not answer, and the circuit breaker holds the queue. */
  outage: [1.85, 2.6],
  clicks: 3.44,
  coolerOn: [3.6, 4.2],
} as const;
const { coolerOff, work, outage, clicks, coolerOn } = BID;

/** Seconds from one place in the queue to the next time there. */
const ROUND = 10;
/** Shares of a round at which a document leaves the queue, arrives at the core, is read and is gone. A core waits a moment between two documents. */
const [STARTS, ARRIVES, READ, GONE] = [0.46, 0.6, 0.72, 0.9];

export const coreOf = (document: number) => document % HELPERS.length;
export const turnOf = (document: number) => Math.floor(document / HELPERS.length);

/** How far a document is back in the queue, on its way, read and gone, each 0 to 1. It runs on the clock, so work goes on while somebody reads. */
export function documentAt(i: number, seconds: number) {
  const share = (seconds / ROUND + 0.5 + coreOf(i) * 0.08 + turnOf(i) / TURNS) % 1;
  return {
    queued: clamp(share / 0.05),
    going: clamp((share - STARTS) / (ARRIVES - STARTS)),
    read: clamp((share - ARRIVES) / (READ - ARRIVES)),
    left: clamp((share - READ) / (GONE - READ)),
  };
}

/** Whether the queue moves, 0 to 1. During the outage every document waits in its place. */
export const queueMoves = (time: number) => bump(time, work[0], work[0] + 0.2, outage[0], outage[0] + 0.2) + ramp(time, outage[1], outage[1] + 0.2);
/** How far the queue has run out at the end, 0 to 1. */
export const queueEmpty = (time: number) => ramp(time, work[1], work[1] + 0.2);

/** How brightly a core works, 0 to 1. */
export const coreBusy = (core: number, time: number, seconds: number) =>
  queueMoves(time) * (1 - queueEmpty(time)) * Math.max(...documentsOf(core).map((i) => bump(documentAt(i, seconds).read, 0, 0.15, 0.85, 1)));
const documentsOf = (core: number) => range(DOCUMENTS).filter((i) => coreOf(i) === core);

/** The core that gets no answer during the outage. */
export const FAILED_CORE = 0;
/** How red that core is, 0 to 1. */
export const failedAt = (time: number) => bump(time, outage[0], outage[0] + 0.05, outage[1] - 0.05, outage[1]);

const SYSTEM: System = { place: 2, name: 'BID PLATFORM', short: 'BIDS' };
const UPRIGHT = { reach: 1.5, lift: 0.3 };

export const bid: Chapter = {
  id: 'bid',
  length: 4.3,
  texts: [[0.6, 1.6], [2.1, 2.95]],
  camera: [
    { time: 0.75, target: [-6, 2.4, -1], turn: 0.46, pitch: 0.78, reach: 11.4, shift: 0.2, upright: UPRIGHT },
    { time: 3.35, target: [-6, 2.4, -1.4], turn: 0.1, pitch: 0.98, reach: 11.2, shift: 0.2, upright: UPRIGHT },
    { time: 4.25, target: [11, 6, -8], turn: 0.16, pitch: 0.74, reach: 32, shift: 0.06, upright: { reach: 1.6, lift: 0.2 } },
  ],
  light: [[0.2, [2, 2.4, -4]], [0.45, 'boardLight'], [4.05, 'boardLight'], [4.3, [6, 3.4, -6]]],
  moves: [
    { time: coolerOff, holds: 'coolerEdge', says: [SYSTEM.name, 'OPENING ITS PART'] },
    { time: coolerOn, holds: 'coolerEdge', says: [doneLine(SYSTEM), 'CLOSING IT AGAIN'] },
  ],
  points: { Approval: { spot: 'processorBack', time: [0.75, 3.05] } },
  screen(screen, time, seconds) {
    screen.system('WHO READS THE BIDS?', SYSTEM);
    HELPERS.forEach((core) => {
      const y = 12 + core * 9;
      const state = helperAt(core, time, seconds)?.state;
      const [busy, failed] = [state === 'working', state === 'failed'];
      range(4).forEach((i) => screen.fill(6 + i * 12 + (busy ? (seconds * 9) % 12 : 0), y + 1, 7, 5, { level: 0.45 * (1 - queueEmpty(time)) }));
      screen.fill(60, y, 7, 7, { level: busy ? 1 : 0.35, hot: busy || failed });
      screen.say(busy ? 'BUSY' : 'WAITING', y, { x: 76, hot: failed });
    });
  },
  pointers: (time, seconds) => [...HELPERS.flatMap((who) => helperAt(who, time, seconds) ?? []), ...check('boardLight', time, clicks)],
};

/** The helper of a core brings a document and reads it, or waits for the next one. */
function helperAt(who: Helper, time: number, seconds: number): Pointer | undefined {
  if (time < work[0] || time > work[1]) return undefined;
  const at = `core${who}` as const;
  if (who === FAILED_CORE && time > outage[0] && time < outage[1]) return { who, at, name: 'Failed', state: 'failed' };
  const current = queueMoves(time) < 0.5 ? undefined : documentsOf(who).find((i) => documentAt(i, seconds).going > 0 && documentAt(i, seconds).read < 1);
  if (current === undefined) return { who, at, name: 'Waiting', state: 'waiting' };
  const { going, read } = documentAt(current, seconds);
  return { who, at: `document${current}`, name: `Reading document ${who + 1}`, state: 'working', task: { kind: 'read', done: (going + read) / 2 }, pressed: read > 0 };
}
