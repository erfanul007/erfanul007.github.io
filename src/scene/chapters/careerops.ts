import type { Chapter, Pointer, Span } from './chapter';
import { press } from './press';

/** When the orange pointer clicks the tab, shared with the laptop. */
export const CAREEROPS = { clicks: 0.2 } as const;
const HOLD: Span = [0.5, 1.2];
/** When the agents work. */
const AGENTS: Span = [0.42, 1.25];

export const careerops: Chapter = {
  id: 'careerops',
  length: 1.45,
  texts: [HOLD],
  camera: [],
  points: {
    'AI agents': { spot: 'laptopDeck', time: HOLD },
    'How it is built': { spot: 'laptopFront', time: HOLD },
  },
  pointers: (time, seconds) => [...press('careeropsTab', 'Erfanul', time, [0.02, CAREEROPS.clicks, 0.42]), ...working(time, seconds)],
};

/** Seconds an agent needs for one job. */
const JOB_TAKES = 3;

/** Two AI agents work in the app. They are the only helpers at the desk. */
function working(time: number, seconds: number): Pointer[] {
  if (time < AGENTS[0] || time > AGENTS[1]) return [];
  const done = (seconds / JOB_TAKES) % 1;
  return [
    { who: 0, at: 'score', name: 'Agent: scoring', state: 'working', task: { kind: 'read', done } },
    { who: 1, at: 'savedJobs', name: 'Agent: saving jobs', state: 'working', task: { kind: 'write', done } },
  ];
}
