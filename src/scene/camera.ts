import type { CameraKey } from './chapters/chapter';
import { clamp, cross, dot, multiply, unit, type Vec3 } from './math';
import type { View } from './renderer';
import { cameraKeys } from './timeline';

/** One lens for the whole site, narrow enough that parts keep their true shape. */
const FIELD_OF_VIEW = (24 * Math.PI) / 180;
const LENS = 1 / Math.tan(FIELD_OF_VIEW / 2);

export type Shot = {
  target: Vec3;
  /** Around the part and up, in radians. */
  turn: number;
  pitch: number;
  /** Half the height that fits into the window, in centimetres. */
  reach: number;
  shift: number;
  lift: number;
  level: number;
};

/** The camera's one smooth path through every key. It never overshoots a key. */
export function shotAt(position: number): Shot & { uprightReach: number } {
  const next = cameraKeys.findIndex(({ time }) => time > position);
  const i = clamp((next < 0 ? cameraKeys.length : next) - 1, 0, cameraKeys.length - 2);
  const [a, b] = [cameraKeys[i], cameraKeys[i + 1]];
  const [before, after] = [cameraKeys[i - 1] ?? a, cameraKeys[i + 2] ?? b];
  const span = b.time - a.time;
  const t = clamp((position - a.time) / span);
  const [t2, t3] = [t * t, t * t * t];
  const at = (value: (key: CameraKey) => number) => {
    const slope = (value(b) - value(a)) / span;
    const into = steady((value(a) - value(before)) / (a.time - before.time || 1), slope);
    const out = steady(slope, (value(after) - value(b)) / (after.time - b.time || 1));
    return (2 * t3 - 3 * t2 + 1) * value(a) + (t3 - 2 * t2 + t) * span * into + (3 * t2 - 2 * t3) * value(b) + (t3 - t2) * span * out;
  };
  return {
    target: [at((key) => key.target[0]), at((key) => key.target[1]), at((key) => key.target[2])],
    turn: at((key) => key.turn),
    pitch: at((key) => key.pitch),
    reach: at((key) => key.reach),
    shift: at((key) => key.shift),
    uprightReach: at((key) => key.upright.reach),
    lift: at((key) => key.upright.lift),
    level: at((key) => key.level ?? 0),
  };
}

/** Slope at a key between two spans. It is flat where the direction changes, so the path does not overshoot. */
const steady = (a: number, b: number) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));

/** The window. The canvas can be taller than the layout, because a phone hides its address bar while scrolling. */
export type Viewport = { width: number; height: number; canvasHeight: number };

export function viewOf({ target, turn, pitch, reach, shift, lift, level }: Shot, window: Viewport): View {
  const far = reach * LENS;
  const eye: Vec3 = [
    target[0] + far * Math.sin(turn) * Math.cos(pitch),
    target[1] + far * Math.sin(pitch),
    target[2] + far * Math.cos(turn) * Math.cos(pitch),
  ];
  // A level camera looks past the target, and the lens brings the target back to the middle.
  const down = pitch * (1 - level);
  const forward: Vec3 = [-Math.sin(turn) * Math.cos(down), -Math.sin(down), -Math.cos(turn) * Math.cos(down)];
  const raised = lift + LENS * Math.tan(pitch - down);
  const side = unit(cross(forward, [0, 1, 0]));
  const up = cross(side, forward);
  const [near, end] = [Math.max(0.5, far * 0.08), far * 4 + 160];
  const look = [
    side[0], up[0], -forward[0], 0,
    side[1], up[1], -forward[1], 0,
    side[2], up[2], -forward[2], 0,
    -dot(side, eye), -dot(up, eye), dot(forward, eye), 1,
  ];
  // The layout fills the top part of the canvas, and the picture simply goes on below it.
  const crop = window.height / window.canvasHeight;
  const lens = [
    (LENS * window.height) / window.width, 0, 0, 0,
    0, LENS * crop, 0, 0,
    -shift, -raised * crop - (1 - crop), (end + near) / (near - end), -1,
    0, 0, (2 * end * near) / (near - end), 0,
  ];
  return { matrix: multiply(lens, look), eye, zoom: (LENS * window.height) / 2 };
}

/** Where a point of the scene lands in the window, in CSS pixels. */
export function toWindow({ matrix: m }: View, [x, y, z]: Vec3, { width, canvasHeight }: Viewport): [number, number] {
  const w = m[3] * x + m[7] * y + m[11] * z + m[15];
  return [
    (((m[0] * x + m[4] * y + m[8] * z + m[12]) / w) * 0.5 + 0.5) * width,
    (0.5 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5) * canvasHeight,
  ];
}
