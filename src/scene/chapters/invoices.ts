import { doneLine, type System } from '../dot-screen';
import { bump, clamp, ease } from '../math';
import { HELPERS, type Chapter, type Move, type Pointer, type Task } from './chapter';
import { check } from './check';
import { doneInSeries, type Series } from './series';

/** The moves of the four customer drives, shared with the drives themselves. */
export const INVOICES = {
  out: { from: 0.05, every: 0.2, takes: 0.2 },
  work: [0.8, 0.95, 2.6, 2.75],
  clicks: 2.72,
  back: { from: 2.85, every: 0.2, takes: 0.2 },
} as const;
const { out, work, clicks, back } = INVOICES;

/** How far the drive of a customer is out, 0 to 1. */
export const driveOut = (customer: number, time: number) => ease(doneInSeries(customer, time, out)) * (1 - ease(doneInSeries(customer, time, back)));

/** What happens to an invoice, one step after another. Each step has its own helper. */
const STEPS: { name: string; kind: Task['kind'] }[] = [
  { name: 'Reading', kind: 'read' },
  { name: 'Finding the law', kind: 'search' },
  { name: 'Writing the reason', kind: 'write' },
  { name: 'Giving the verdict', kind: 'decide' },
];
/** Seconds of one step. */
const STEP_TAKES = 2.2;
/** Seconds until all eight invoices have been checked. */
export const ROUND = 2 * STEPS.length * STEP_TAKES;
/** The customer whose second invoice is refused, one of the eight. */
const REFUSED = 2;

/** The invoice on a customer's drive. It runs on the clock, and every drive is one step ahead of the one before, so all four helpers always have work. */
export function invoiceAt(customer: number, seconds: number) {
  const passed = seconds / STEP_TAKES + 0.5;
  const done = passed % 1;
  // Added after rounding, so all drives change their step in the same frame.
  const steps = Math.floor(passed) + customer;
  const step = steps % STEPS.length;
  const second = Math.floor(steps / STEPS.length) % 2 === 1;
  const stepDone = (i: number) => clamp(step - i + done);
  return {
    step,
    done,
    landed: clamp(stepDone(0) / 0.4),
    read: stepDone(0),
    reason: stepDone(2),
    verdict: clamp((stepDone(3) - 0.15) / 0.12),
    filed: clamp((stepDone(3) - 0.85) / 0.15),
    refused: customer === REFUSED && second,
  };
}

/** How much of the invoices is there, 0 to 1. */
export const invoicesThere = (time: number) => bump(time, ...work);

const SYSTEM: System = { place: 4, name: 'INVOICE CHECKS', short: 'INVOICES' };
const PULLING_OUT: Move['says'] = [SYSTEM.name, 'PULLING OUT DRIVES'];
const PUSHING_IN: Move['says'] = [doneLine(SYSTEM), 'PUSHING THEM IN'];
/** One drive after the other. */
const eachDrive = ({ from, every }: Series, says: Move['says']) =>
  HELPERS.map((customer): Move => ({ time: [from + customer * every, from + (customer + 1) * every], holds: `customerDrive${customer}`, says }));

const UPRIGHT = { reach: 2, lift: 0.3 };

export const invoices: Chapter = {
  id: 'invoices',
  length: 3.7,
  texts: [[0.95, 1.75], [2.15, 2.65]],
  camera: [
    { time: 0.75, target: [0, 8, 39], turn: -0.36, pitch: 0.62, reach: 21, shift: 0.12, upright: UPRIGHT },
    { time: 2.75, target: [0, 8, 39], turn: 0.12, pitch: 0.72, reach: 20.5, shift: 0.12, upright: UPRIGHT },
    { time: 3.65, target: [0, 8, 26], turn: -0.1, pitch: 0.4, reach: 32, shift: 0.1, upright: { reach: 1.85, lift: 0.2 } },
  ],
  light: [[0.4, 'driveLight'], [3.7, 'driveLight']],
  moves: [...eachDrive(out, PULLING_OUT), ...eachDrive(back, PUSHING_IN)],
  points: {
    'Law changes': { spot: 'belowDrivesLeft', time: [1, 2.6] },
    'Fault tolerance': { spot: 'belowDrivesMiddle', time: [1, 2.6] },
    'Tracing and cost': { spot: 'belowDrivesRight', time: [1, 2.6] },
  },
  screen(screen, _time, seconds) {
    screen.system('IS THIS INVOICE OK?', SYSTEM);
    HELPERS.forEach((customer) => {
      const y = 13 + customer * 9;
      const { read, reason, verdict, refused } = invoiceAt(customer, seconds);
      screen.fill(6, y + 1, 36, 4, { level: 0.25 });
      screen.fill(6, y + 1, 36 * read, 4, { level: 0.6 });
      screen.fill(48, y + 2, 44 * reason, 3, { level: 0.45 });
      if (verdict > 0) screen.say(refused ? 'NO' : 'OK', y, { x: 100, hot: refused });
    });
  },
  pointers: (time, seconds) => [...helpers(time, seconds), ...check('driveLight', time, clicks)],
};

/** Every helper does its own step, and goes from drive to drive. */
function helpers(time: number, seconds: number): Pointer[] {
  if (time < work[1] || time > work[2]) return [];
  return HELPERS.map((customer) => {
    const { step, done } = invoiceAt(customer, seconds);
    const { name, kind } = STEPS[step];
    return { who: HELPERS[step], at: `invoice${customer}`, name, state: 'working', task: { kind, done } };
  });
}
