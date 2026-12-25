import type { Mesh } from '../mesh';
import { clamp, distance, mix3, ramp, range, TURN, type Vec3 } from '../math';
import { DESK_TOP, PLACE } from './desk';
import { CABLE_PORT } from './laptop';

const RADIUS = 0.3;
/** The port of the laptop that the cable ends in. */
const PORT: Vec3 = [PLACE.laptop[0] + CABLE_PORT[0], DESK_TOP + CABLE_PORT[1], PLACE.laptop[1] + CABLE_PORT[2]];
const STEPS = 8;

/** The orange fibre from the patch panel, down the side of the rack and away to the desk. */
const WAY: Vec3[] = [
  [14.3, 15.1, 34], [15.4, 13.7, 38], [20, 12.9, 39.5], [26.5, 11, 39.5], [29.8, 4, 38.5], [30.4, -12, 37], [34, -24.5, 35],
  [50, -27.6, 31], [74, -27.4, 24], [92, -20, 16], [104, -6, 9], [113, 0.6, 6], [140, 1, 6], [172, 1, 6], [201, 1, 6],
  [206, 0.2, 6.6], [212, -1.62, 8.5], [220, -1.66, 8], [229, -1.66, 1], [236, -1.65, -8], [242, -1.55, PORT[2]], [PORT[0] - 0.3, PORT[1], PORT[2]],
];
export const PLUG = WAY[0];

const curve = smooth(WAY);
const lengths = curve.map((_, i) => curve.slice(1, i + 1).reduce((sum, p, k) => sum + distance(p, curve[k]), 0));

/** Points of the cable while it is pulled in: dense near the plug, where it bends most. */
const towed = curve.map((at, i) => ({ at, along: lengths[i] })).filter(({ along }, i) => along < 330 && i % (along < 60 ? 2 : 4) === 0);

export function cable(m: Mesh) {
  m.tube(curve, RADIUS, 'copper');
  plug(m);
  const [x, y, z] = WAY[WAY.length - 1];
  m.box([x - 1.1, y - 0.35, z], [2.6, 0.7, 1.2], 'plastic', { round: 0.2, gap: 1 });
}

/** A place on the cable, 0 at the patch panel and 1 at the laptop. */
export function onCable(share: number): Vec3 {
  const along = clamp(share) * lengths[lengths.length - 1];
  const i = Math.max(1, lengths.findIndex((length) => length >= along));
  return mix3(curve[i - 1], curve[i], (along - lengths[i - 1]) / (lengths[i] - lengths[i - 1]));
}

/** Seconds of the opening between which the cable goes from tight to slack. */
const [SLACK_FROM, SLACK_TO] = [0.85, 1.95];

/** One point of the cable during the opening. It runs straight at first, shivers when the light hits, then falls into its place. */
function pulled({ at, along }: { at: Vec3; along: number }, seconds: number): Vec3 {
  const settled = ramp(seconds, SLACK_FROM, SLACK_TO);
  const hit = Math.max(0, seconds);
  const shiver = 1.5 * Math.exp(-hit * 5) * Math.sin(hit * 46) * Math.sin((Math.min(1, along / 200) * TURN) / 2);
  const sag = 9 * Math.sin((Math.min(1, along / 260) * TURN) / 2) * (1 - ramp(seconds, -0.15, 0.12));
  return mix3([PLUG[0], PLUG[1] - sag + shiver, PLUG[2] + along], at, settled);
}

/** The cable at a moment of the opening. Rebuilt for each frame of those two seconds. */
export const pulledCable = (seconds: number) => (m: Mesh) => {
  m.tube(towed.map((p) => pulled(p, seconds)), RADIUS, 'copper', 8);
  plug(m);
};

/** A place on the pulled cable, `along` centimetres from the plug. */
export function onPulledCable(along: number, seconds: number): Vec3 {
  const i = Math.max(1, towed.findIndex((p) => p.along >= along));
  const [a, b] = [towed[i - 1], towed[i]];
  return mix3(pulled(a, seconds), pulled(b, seconds), clamp((along - a.along) / (b.along - a.along)));
}

function plug(m: Mesh) {
  m.box([PLUG[0], PLUG[1] - 0.5, PLUG[2] - 0.1], [1.1, 1.1, 1], 'copper', { gap: 1 });
}

/** A smooth curve through every point (Catmull-Rom). */
function smooth(points: Vec3[]): Vec3[] {
  const bend = (p: number, a: number, b: number, n: number, t: number) =>
    0.5 * (2 * a + (b - p) * t + (2 * p - 5 * a + 4 * b - n) * t * t + (3 * a - p - 3 * b + n) * t * t * t);
  const spans = points.slice(1).flatMap((b, i) => {
    const a = points[i];
    const [before, after] = [points[i - 1] ?? a, points[i + 2] ?? b];
    return range(STEPS).map((k) => a.map((_, axis) => bend(before[axis], a[axis], b[axis], after[axis], k / STEPS)) as Vec3);
  });
  return [...spans, points[points.length - 1]];
}
