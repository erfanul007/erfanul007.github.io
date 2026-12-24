import { clamp, ramp } from '../math';
import type { SpotName } from '../stage';
import type { Chapter, Move, Pointer, Span, Task } from './chapter';
import { check } from './check';

/** The moves of the graphics card, shared with the stage. */
export const ASSISTANT = {
  lift: [0.05, 0.65],
  /** The layers come off from the top down and go on the other way: cover, fans, cooling fins, copper plate. */
  layersOff: { from: 1.3, every: 0.15, takes: 0.3 },
  aside: [2.05, 2.5],
  graphUp: [3.05, 3.35],
  walk: [3.35, 4],
  graphDown: [4, 4.35],
  checked: 4.7,
  asideBack: [4.8, 5.3],
  layersOn: { from: 5.25, every: 0.15, takes: 0.3 },
  back: [6, 6.55],
} as const;
const { lift, layersOff, aside, walk, graphDown, checked, asideBack, back } = ASSISTANT;

const LAYERS = 4;
/** How far a layer is off the card, 0 to 1. Layer 0 is the cover. */
export function layerOff(i: number, time: number) {
  const during = ({ from, every, takes }: { from: number; every: number; takes: number }, turn: number) => ramp(time, from + turn * every, from + turn * every + takes);
  return during(layersOff, i) * (1 - during(ASSISTANT.layersOn, LAYERS - 1 - i));
}

const TAKING_OUT: Move['says'] = ['3 OF 5 - ASSISTANT', 'TAKING OUT ITS PART'];
const PUTTING_BACK: Move['says'] = ['3 OF 5 - DONE', 'PUTTING IT BACK'];

/** Minutes for one answer, drawn to scale. */
const BEFORE = 10;
const NOW = 2;

const UPRIGHT = { reach: 1.95, lift: 0.3 };

export const assistant: Chapter = {
  id: 'assistant',
  length: 6.6,
  texts: [[0.65, 1.55], [2.2, 3.95]],
  camera: [
    { time: 0.75, target: [12.6, 34, -19], turn: 0.66, pitch: 0.42, reach: 15.6, shift: 0.15, upright: UPRIGHT },
    { time: 1.25, target: [12.6, 34, -19], turn: 0.86, pitch: 0.4, reach: 14, shift: 0.15, upright: UPRIGHT },
    { time: 1.7, target: [12.6, 40, -19], turn: 0.98, pitch: 0.3, reach: 17, shift: 0.12, upright: UPRIGHT },
    { time: 2.05, target: [12.6, 38, -19], turn: 1, pitch: 0.36, reach: 15.5, shift: 0.12, upright: UPRIGHT },
    { time: 2.5, target: [12.6, 33.4, -18.6], turn: 0.5, pitch: 0.92, reach: 11.6, shift: 0.12, upright: UPRIGHT },
    { time: 2.95, target: [12.6, 33.4, -19.6], turn: 0.3, pitch: 0.86, reach: 10.6, shift: 0.12, upright: UPRIGHT },
    { time: 3.5, target: [12.6, 35.2, -22.6], turn: 0.1, pitch: 0.5, reach: 5, shift: 0.12, upright: UPRIGHT },
    { time: 4, target: [12.6, 35.3, -22.6], turn: -0.3, pitch: 0.4, reach: 5, shift: 0.12, upright: UPRIGHT },
    { time: 4.8, target: [12.6, 34, -19], turn: -0.6, pitch: 0.44, reach: 16, shift: 0.12, upright: { ...UPRIGHT, lift: -0.1 } },
    { time: 5.85, target: [12.6, 37, -19], turn: -0.64, pitch: 0.44, reach: 18, shift: 0.12, upright: { ...UPRIGHT, lift: -0.1 } },
  ],
  light: [[0.15, 'graphicsLight'], [6.4, 'graphicsLight'], [6.6, [14, 9.4, 0]]],
  moves: [
    { time: lift, holds: 'graphicsCoverEdge', says: TAKING_OUT },
    { time: [layersOff.from, aside[1]], holds: 'graphicsCoverEdge', says: TAKING_OUT },
    { time: [asideBack[0], back[0]], holds: 'graphicsCoverEdge', says: PUTTING_BACK },
    { time: back, holds: 'graphicsCoverEdge', says: PUTTING_BACK },
  ],
  points: {
    'Tax platform': { spot: 'graphicsContacts', time: [0.75, 1.65] },
    'Answer quality': { spot: 'graphicsMemory', time: [2.4, 4] },
    Documents: { spot: 'graphicsContacts', time: [2.4, 4] },
  },
  screen(screen, _time, seconds) {
    screen.system('HOW LONG TO ANSWER?', 2, '3 OF 5 - ASSISTANT');
    const width = 116;
    const minutes = (seconds * 2.4) % (BEFORE + 2);
    const bar = (y: number, length: number, hot: boolean) => {
      screen.fill(6, y, (length / BEFORE) * width, 5, { level: 0.4, hot });
      screen.fill(6, y, (Math.min(minutes, length) / BEFORE) * width, 5, { hot });
    };
    screen.say(`${BEFORE} MIN`, 13);
    bar(22, BEFORE, false);
    screen.say(`UNDER ${NOW} MIN`, 31, { hot: true });
    bar(40, NOW, true);
  },
  pointers: (time) => [...helpers(time), ...check('graphicsLight', time, checked)],
};

const TASKS: { who: 0 | 1 | 2; time: Span; at: SpotName; name: string; kind: Task['kind'] }[] = [
  { who: 0, time: [2.45, 3.1], at: 'chipFASTAPI', name: 'Taking the question', kind: 'ask' },
  { who: 1, time: [2.5, 3.1], at: 'chipCREWAI', name: 'Running AI agents', kind: 'run' },
  { who: 2, time: [2.55, 3.1], at: 'chipNEO4J', name: 'Looking up facts', kind: 'search' },
  { who: 2, time: [3.1, graphDown[0]], at: 'graphWalk', name: 'Following links', kind: 'follow' },
];

const helpers = (time: number): Pointer[] =>
  TASKS.filter(({ time: [from, to] }) => time > from && time < to).map(({ who, time: [from, to], at, name, kind }) => ({
    who, at, name, state: 'working', task: { kind, done: clamp((time - from) / (to - from)) }, pressed: at === 'graphWalk' && time > walk[0],
  }));
