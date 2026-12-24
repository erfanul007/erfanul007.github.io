import { cameraKeys } from './timeline';
import { cross, dot, multiply, subtract, unit, type Vec3 } from './math';
import type { View } from './renderer';

/** One lens for the whole site, narrow enough that parts keep their true shape. */
const FIELD_OF_VIEW = (24 * Math.PI) / 180;
const LENS = 1 / Math.tan(FIELD_OF_VIEW / 2);

export type Shot = {
  target: Vec3;
  turn: number;
  height: number;
  /** Half the height that fits into the window, in centimetres. */
  reach: number;
  shift: number;
  lift: number;
};

/** The camera's one smooth path through every key. It never overshoots a key. */
export function shotAt(position: number): Shot & { uprightReach: number } {
  const next = Math.max(1, Math.min(cameraKeys.length - 1, cameraKeys.findIndex(([time]) => time > position)));
  const i = position >= cameraKeys[cameraKeys.length - 1][0] ? cameraKeys.length - 2 : next - 1;
  const [a, b] = [cameraKeys[i], cameraKeys[i + 1]];
  const [before, after] = [cameraKeys[i - 1] ?? a, cameraKeys[i + 2] ?? b];
  const span = b[0] - a[0];
  const t = Math.min(1, Math.max(0, (position - a[0]) / span));
  const [t2, t3] = [t * t, t * t * t];
  const at = (k: number) => {
    const slope = (b[k] - a[k]) / span;
    const into = steady((a[k] - before[k]) / (a[0] - before[0] || 1), slope);
    const out = steady(slope, (after[k] - b[k]) / (after[0] - b[0] || 1));
    return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * span * into + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * span * out;
  };
  return { target: [at(1), at(2), at(3)], turn: at(4), height: at(5), reach: at(6), shift: at(7), uprightReach: at(8), lift: at(9) };
}

/** Slope at a key between two spans. It is flat where the direction changes, so the path does not overshoot. */
const steady = (a: number, b: number) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));

/** The window. The canvas can be taller than the layout, because a phone hides its address bar while scrolling. */
export type Viewport = { width: number; height: number; canvasHeight: number };

export function viewOf({ target, turn, height, reach, shift, lift }: Shot, window: Viewport): View {
  const far = reach * LENS;
  const eye: Vec3 = [
    target[0] + far * Math.sin(turn) * Math.cos(height),
    target[1] + far * Math.sin(height),
    target[2] + far * Math.cos(turn) * Math.cos(height),
  ];
  const forward = unit(subtract(target, eye));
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
    -shift, -lift * crop - (1 - crop), (end + near) / (near - end), -1,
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
