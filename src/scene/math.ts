export type Vec2 = [number, number];
export type Vec3 = [number, number, number];
export type Matrix = Float32Array;

export const TURN = Math.PI * 2;

export const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** The one curve of the story, with a soft start and a soft stop. */
export const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** 0 before `from`, 1 after `to`, eased in between. */
export const ramp = (x: number, from: number, to: number) => ease(clamp((x - from) / (to - from)));
/** Up between a and b, down between c and d. */
export const bump = (x: number, a: number, b: number, c: number, d: number) => ramp(x, a, b) * (1 - ramp(x, c, d));

/** A point moved by a vector, or a place on a part turned into a place in the scene. */
export const offset = (start: Vec3, by: Vec3): Vec3 => [start[0] + by[0], start[1] + by[1], start[2] + by[2]];
export const subtract = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const unit = (v: Vec3): Vec3 => {
  const length = Math.hypot(...v) || 1;
  return [v[0] / length, v[1] / length, v[2] / length];
};
export const distance = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** A smooth curve through every point (Catmull-Rom), with this many steps between two of them. */
export function curveThrough<P extends Vec2 | Vec3>(points: P[], steps: number): P[] {
  const bend = (p: number, a: number, b: number, n: number, t: number) =>
    0.5 * (2 * a + (b - p) * t + (2 * p - 5 * a + 4 * b - n) * t * t + (3 * a - p - 3 * b + n) * t * t * t);
  const spans = points.slice(1).flatMap((b, i) => {
    const a = points[i];
    const [before, after] = [points[i - 1] ?? a, points[i + 2] ?? b];
    return range(steps).map((k) => a.map((_, axis) => bend(before[axis], a[axis], b[axis], after[axis], k / steps)) as P);
  });
  return [...spans, points[points.length - 1]];
}

/** Column-major, as WebGL reads it. */
export function multiply(a: ArrayLike<number>, b: ArrayLike<number>): Matrix {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

/** Repeatable random numbers, so the scene looks the same on every visit. */
export function random(seed: number) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}
