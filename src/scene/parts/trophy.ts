import { LATHE_SIDES, type Mesh } from '../mesh';
import { curveThrough, range, TURN, type Vec2, type Vec3 } from '../math';

export const TROPHY: Vec2 = [13.4, 13.4];
const BLOCK_TOP = 7.2;
const RIM: Vec2 = [7.9, 33.6];
/** From the middle of the trophy's foot: where a ribbon hangs on its left handle, and the front of its rim. */
export const HANDLE_TOP: Vec3 = [-11, 31.2, 0];
export const RIM_FRONT: Vec3 = [0, RIM[1], RIM[0]];

/** Half of the cup seen from the side, as [radius, height] from the bottom up. Each piece begins where the last one ends. */
const STEM: Vec2 = [0.95, 13.4];
const NECK: Vec2 = [1, 15.5];
const LIP_INSIDE: Vec2 = [7.6, RIM[1]];
const PROFILES: Vec2[][] = [
  [[4.4, BLOCK_TOP], [4.3, 7.9], [2.3, 8.9], [1.1, 11], STEM],
  [STEM, [1.9, 14.1], [1.9, 14.8], NECK],
  [NECK, [1.5, 16.6], [4.2, 18.2], [6.3, 21.5], [7, 26], [7.1, 30], RIM],
  [LIP_INSIDE, [6.8, 30], [6.6, 26], [5, 21], [0, 19]],
];
const ENGRAVED: Vec2[] = [[4.4, BLOCK_TOP], [1.9, 14.1], [1.9, 14.8], [7, 26], [7.1, 30], RIM];
const HANDLE: Vec2[] = [[6.9, 29.4], [8.6, 31], [10.9, 31.2], [11.7, 28.8], [10.4, 25], [8, 22.6], [5.9, 21.4]];

/** The university trophy: a metal cup on a wooden block, with its plate. */
export function trophy(m: Mesh) {
  m.box([0, 0, 0], [TROPHY[0], 1.2, TROPHY[1]], 'wood', { round: 0.5 });
  m.box([0, 1.2, 0], [12, 5.2, 12], 'wood', { round: 0.4 });
  m.box([0, 6.4, 0], [10.2, BLOCK_TOP - 6.4, 10.2], 'wood', { round: 0.4 });
  m.box([0, 2, 6.02], [9.4, 3.6, 0.12], 'brass', { gap: 3 });
  m.upright([0, 0, 6.1], () => {
    m.centredText('DIU INTRA', -5.1, 1.1);
    m.centredText('CHAMPION 2021', -3.35, 0.82);
  });

  for (const profile of PROFILES) m.lathe(curveThrough(profile, 3), 'brass');
  m.lathe([RIM, [7.75, 33.75], LIP_INSIDE], 'brass');
  for (const at of ENGRAVED) engravedLine(m, at);
  for (const side of [-1, 1]) m.tube(curveThrough(HANDLE, 5).map(([x, y]): Vec3 => [side * x, y, 0]), 0.42, 'brass', 10);
}

/** A line around the cup, just above the metal. */
function engravedLine(m: Mesh, [radius, y]: Vec2) {
  const outward = (i: number): Vec3 => [Math.cos((i / LATHE_SIDES) * TURN), 0, Math.sin((i / LATHE_SIDES) * TURN)];
  const at = (i: number): Vec3 => [outward(i)[0] * (radius + 0.02), y, outward(i)[2] * (radius + 0.02)];
  range(LATHE_SIDES).forEach((i) => m.line(at(i), at(i + 1), { gap: 3, facing: outward(i) }));
}
