import type { CameraKey, Chapter, Job, Pointer, Span } from './chapters/chapter';
import { closing } from './chapters/closing';
import { dental } from './chapters/dental';
import { experience } from './chapters/experience';
import { start } from './chapters/start';
import { waiting } from './chapters/waiting';
import { mix, type Vec3 } from './math';
import type { SpotName } from './stage';

const CHAPTERS: Chapter[] = [
  start,
  experience,
  dental,
  closing,
  waiting('bid', 2, ['Approval']),
  waiting('assistant', 2, ['Answer quality', 'Documents', 'Tax platform']),
  waiting('safety', 1, ['Document intelligence', 'Scheduled jobs']),
  waiting('invoices', 2, ['Law changes', 'Restarts', 'Tracing and cost']),
  waiting('skills'),
  waiting('projects'),
  waiting('careerops', 1, ['AI agents']),
  waiting('reonsight', 1, ['Open risks']),
  waiting('expensexpert', 1, ['How it is built']),
  waiting('awards', 1, ['Verdict rules']),
  waiting('education'),
  waiting('contact'),
];

/** A chapter with the scroll position where it begins. */
type Placed = Chapter & { from: number };

const placed: Placed[] = CHAPTERS.map((chapter, i) => ({
  ...chapter,
  from: CHAPTERS.slice(0, i).reduce((sum, { length }) => sum + length, 0),
}));
const last = placed[placed.length - 1];

/** Scroll positions of the whole story, in screens. The last text stands still at its end. */
export const LENGTH = last.from + last.texts[last.texts.length - 1][0] + 0.3;

const begin = Object.fromEntries(placed.map(({ id, from }) => [id, from]));
export const startOf = (id: string) => begin[id];
/** Screens scrolled since a chapter began. */
export const timeIn = (id: string, position: number) => position - begin[id];

const shifted = <T extends number[]>(key: T, by: number) => [key[0] + by, ...key.slice(1)] as T;

export const cameraKeys: CameraKey[] = placed.flatMap(({ camera, from }) => camera.map((key) => shifted(key, from)));
export const lightPath: [number, SpotName | Vec3][] = placed.flatMap(({ light = [], from }) =>
  light.map(([time, at]): [number, SpotName | Vec3] => [time + from, at]),
);

const during = ([from, to]: Span, by: number): Span => [from + by, to + by];
const jobs: Job[] = placed.flatMap(({ jobs = [], from }) => jobs.map((job) => ({ ...job, time: during(job.time, from) })));
export const jobAt = (position: number) => jobs.find(({ time }) => position >= time[0] && position < time[1]);

/** A message stays over a gap this short, in screens, so no other picture flashes between two moves. */
const SHORT_GAP = 0.5;
const messages = jobs.reduce<Job[]>((list, job) => {
  const before = list.at(-1);
  if (before?.says === job.says && before.time[1] === job.time[0]) before.time = [before.time[0], job.time[1]];
  else list.push({ ...job });
  return list;
}, []);

/** What the screen says during the moves, and how much of that is done. */
export const messageAt = (position: number) => {
  const i = messages.findLastIndex(({ time }) => position >= time[0]);
  if (i < 0) return undefined;
  const { says, time: [from, to] } = messages[i];
  const next = messages[i + 1]?.time[0] ?? Infinity;
  if (position >= to && next - to > SHORT_GAP) return undefined;
  return { says, done: Math.min((position - from) / (to - from), 1) };
};

export const chapterAt = (position: number) => placed.findLast(({ from }) => position >= from) ?? placed[0];
export const pointersAt = (position: number): Pointer[] => {
  const chapter = chapterAt(position);
  return chapter.pointers?.(position - chapter.from) ?? [];
};

/** What the page needs to know about each stop on the map. */
export type StopTimes = { id: string; from: number; texts: Span[]; checkedAt?: number; points: Record<string, { spot: SpotName; time: Span }> };

export const stopTimes: StopTimes[] = placed
  .filter(({ texts }) => texts.length > 0)
  .map(({ id, from, texts, checkedAt, points = {} }) => ({
    id,
    from,
    texts: texts.map((text) => during(text, from)),
    checkedAt: checkedAt && checkedAt + from,
    points: Object.fromEntries(Object.entries(points).map(([name, point]) => [name, { ...point, time: during(point.time, from) }])),
  }));

/** Where a jump to a stop lands: in its first text, when the buttons on the part are there too. */
export const landing = ({ id, texts: [[from, to]] }: StopTimes) => (id === 'start' ? 0 : mix(from, to, 0.4));
