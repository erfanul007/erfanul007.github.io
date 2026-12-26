import type { Mesh } from '../mesh';
import { mix, range, unit, type Vec2, type Vec3 } from '../math';

// The card is B7, 8.8 x 12.5 cm, as ISO 216 sets it.

const CARD: Vec2 = [8.8, 12.5];
/** Of the holder around the card. */
const EDGE = 0.3;
const CARD_TOP = -14.5;
const BAND = 3.1;

const RIBBON = 1.5;
/** The ribbon lies this far from the middle of the bar it hangs on. */
const OVER_BAR = 0.5;
/** One side of the ribbon, down to the clip. */
const SIDE: Vec2[] = [[0.2, 0], [2.3, -4.4], [2, -7.4], [0.1, -11.4]];
/** How far each point of a side stands from the middle. One side hangs in front of the bar and the other behind it. */
const APART = [OVER_BAR, 0.12, 0.12, 0.12];
const CLIP = { top: -11.2, height: 1.4 };
/** The metal clip between the ribbon and the card, from the point the badge hangs on. */
export const BADGE_CLIP: Vec3 = [0, CLIP.top - CLIP.height / 2, 0.5];

/** The hackathon badge on its ribbon. The origin is the middle of the bar it hangs on. */
export function badge(m: Mesh) {
  loop(m);
  for (const side of [-1, 1]) {
    const points = SIDE.map(([x, y], i): Vec3 => [side * x, y, side * APART[i]]);
    points.slice(1).forEach((to, i) => band(m, points[i], to));
  }
  m.box([0, CLIP.top - CLIP.height, 0], [1.5, CLIP.height, 0.5], 'bright', { gap: 1 });
  m.tube([[0, -12.4, 0], [0.5, -13.2, 0], [0, -14, 0], [-0.5, -13.2, 0], [0, -12.4, 0]], 0.13, 'bright');
  m.box([0, CARD_TOP, 0], [1.6, 0.5, 0.3], 'chip', { gap: 0.8 });

  const [width, height] = CARD;
  m.box([0, CARD_TOP - height - 2 * EDGE, 0], [width + 2 * EDGE, height + 2 * EDGE, 0.22], 'bright', { gap: 4 });
  m.box([0, CARD_TOP - height - EDGE, 0.12], [width, height, 0.06], 'paper', { gap: 4 });
  m.box([0, CARD_TOP - EDGE - 0.4 - BAND, 0.16], [width, BAND, 0.05], 'copper', { gap: 3 });
  m.upright([0, CARD_TOP, 0.19], () => {
    m.centredText('AGENTIC BERLIN', 1.9, 0.72);
    m.centredText('LITMUS AI', 5.4, 1.14);
    m.centredText('1ST', 7.6, 3.8);
  });
}

/** The ribbon where it goes over the bar, from the front to the back. */
function loop(m: Mesh) {
  const steps = 8;
  const at = (i: number, side: number): Vec3 => {
    const angle = (i / steps) * Math.PI;
    return [(side * RIBBON) / 2, OVER_BAR * Math.sin(angle), OVER_BAR * Math.cos(angle)];
  };
  range(steps).forEach((i) => m.quad(at(i, -1), at(i, 1), at(i + 1, 1), at(i + 1, -1), 'copper'));
}

/** A straight piece of the ribbon, a little longer than it has to be, so that two pieces meet without a gap. */
function band(m: Mesh, from: Vec3, to: Vec3) {
  const [x, y] = unit([to[0] - from[0], to[1] - from[1], 0]);
  const point = (t: number, side: number, front = 0): Vec3 => [
    mix(from[0], to[0], t) - (y * side * RIBBON) / 2,
    mix(from[1], to[1], t) + (x * side * RIBBON) / 2,
    mix(from[2], to[2], t) + front,
  ];
  const more = 0.05;
  m.quad(point(-more, -1), point(1 + more, -1), point(1 + more, 1), point(-more, 1), 'copper');
  for (const side of [-1, 1]) m.line(point(0, side, 0.01), point(1, side, 0.01), { gap: 1, facing: [0, 0, 1] });
  range(5).forEach((i) => m.line(point((i + 0.5) / 5, -0.5, 0.02), point((i + 0.5) / 5, 0.5, 0.02), { gap: 0.8, facing: [0, 0, 1] }));
}
