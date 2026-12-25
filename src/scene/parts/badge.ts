import type { Mesh } from '../mesh';
import { mix, range, unit, type Vec2, type Vec3 } from '../math';
import { centred } from './trophy';

const RIBBON = 1.5;
/** One side of the ribbon, from the point it hangs on down to the clip. */
const SIDE: Vec2[] = [[0.2, 0], [2.3, -4.4], [2, -7.4], [0.1, -11.4]];
const CLIP = { top: -11.2, height: 1.4 };
/** The metal clip between the ribbon and the card, from the point the badge hangs on. */
export const BADGE_CLIP: Vec3 = [0, CLIP.top - CLIP.height / 2, 0.5];
const CARD = { bottom: -27.6, width: 9.4, height: 13.4 };

/** The hackathon badge on its ribbon. The origin is the point it hangs on. */
export function badge(m: Mesh) {
  for (const side of [-1, 1]) {
    SIDE.slice(1).forEach((to, i) => band(m, [side * SIDE[i][0], SIDE[i][1]], [side * to[0], to[1]], side * 0.12));
  }
  m.box([0, CLIP.top - CLIP.height, 0], [1.5, CLIP.height, 0.5], 'bright', { gap: 1 });
  m.tube([[0, -12.4, 0], [0.5, -13.2, 0], [0, -14, 0], [-0.5, -13.2, 0], [0, -12.4, 0]], 0.13, 'bright');
  m.box([0, -14.5, 0], [1.6, 0.5, 0.3], 'chip', { gap: 0.8 });

  const { bottom, width, height } = CARD;
  m.box([0, bottom, 0], [width, height, 0.22], 'bright', { gap: 4 });
  m.box([0, bottom + 0.3, 0.12], [width - 0.6, height - 0.6, 0.06], 'paper', { gap: 4 });
  m.box([0, -18.2, 0.16], [width - 0.6, 3.1, 0.05], 'copper', { gap: 3 });
  m.upright([0, 0, 0.19], () => {
    centred(m, 'AGENTIC BERLIN', 16.4, 0.72);
    centred(m, 'LITMUS AI', 20.1, 1.14);
    centred(m, '1ST', 22.3, 3.8);
  });
}

/** A straight piece of the ribbon, a little longer than it has to be, so that two pieces meet without a gap. */
function band(m: Mesh, from: Vec2, to: Vec2, z: number) {
  const [x, y] = unit([to[0] - from[0], to[1] - from[1], 0]);
  const point = (t: number, side: number, front = 0): Vec3 => [mix(from[0], to[0], t) - y * side * RIBBON / 2, mix(from[1], to[1], t) + x * side * RIBBON / 2, z + front];
  const more = 0.05;
  m.quad(point(-more, -1), point(1 + more, -1), point(1 + more, 1), point(-more, 1), 'copper');
  for (const side of [-1, 1]) m.line(point(0, side, 0.01), point(1, side, 0.01), { gap: 1, facing: [0, 0, 1] });
  range(5).forEach((i) => m.line(point((i + 0.5) / 5, -0.5, 0.02), point((i + 0.5) / 5, 0.5, 0.02), { gap: 0.8, facing: [0, 0, 1] }));
}
