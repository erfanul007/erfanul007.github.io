import { LINE, Mesh } from '../mesh';
import { range, smooth, TURN, type Vec2, type Vec3 } from '../math';

export const TROPHY: Vec2 = [13.4, 13.4];
/** From the middle of the trophy's foot: where a ribbon hangs on its left handle, and the front of its rim. */
export const HANDLE_TOP: Vec3 = [-11, 31.7, 0];
export const RIM: Vec3 = [0, 33.6, 7.9];

const BLOCK_TOP = 7.2;
/** Half of the cup seen from the side, from the middle outwards and from the bottom up. */
const FOOT: Vec2[] = [[4.4, BLOCK_TOP], [4.3, 7.9], [2.3, 8.9], [1.1, 11], [0.95, 13.4]];
const KNOB: Vec2[] = [[0.95, 13.4], [1.9, 14.1], [1.9, 14.8], [1, 15.5]];
const BOWL: Vec2[] = [[1, 15.5], [1.5, 16.6], [4.2, 18.2], [6.3, 21.5], [7, 26], [7.1, 30], [7.9, 33.6]];
const LIP: Vec2[] = [[7.9, 33.6], [7.75, 33.75], [7.6, 33.6]];
const INSIDE: Vec2[] = [[7.6, 33.6], [6.8, 30], [6.6, 26], [5, 21], [0, 19]];
const HANDLE: Vec2[] = [[6.9, 29.4], [8.6, 31], [10.9, 31.2], [11.7, 28.8], [10.4, 25], [8, 22.6], [5.9, 21.4]];

/** The university trophy: a metal cup on a wooden block, with its plate. */
export function trophy(m: Mesh) {
  m.box([0, 0, 0], [TROPHY[0], 1.2, TROPHY[1]], 'wood', { round: 0.5 });
  m.box([0, 1.2, 0], [12, 5.2, 12], 'wood', { round: 0.4 });
  m.box([0, 6.4, 0], [10.2, BLOCK_TOP - 6.4, 10.2], 'wood', { round: 0.4 });
  m.box([0, 2, 6.02], [9.4, 3.6, 0.12], 'brass', { gap: 3 });
  m.upright([0, 0, 6.1], () => {
    centred(m, 'DIU INTRA', -5.1, 1.1);
    centred(m, 'CHAMPION 2021', -3.35, 0.82);
  });

  for (const profile of [FOOT, KNOB, BOWL, INSIDE]) m.lathe(smooth(profile, 6), 'brass');
  m.lathe(LIP, 'brass');
  [[4.4, BLOCK_TOP], [1.9, 14.1], [1.9, 14.8], [6.65, 23.5], [7.1, 30], [7.9, 33.6]].forEach(([radius, y]) => ring(m, radius + 0.02, y));
  for (const side of [-1, 1]) m.tube(smooth(HANDLE, 6).map(([x, y]): Vec3 => [side * x, y, 0]), 0.42, 'brass', 12);
}

/** A line around the cup, as an engraver cuts it. */
function ring(m: Mesh, radius: number, y: number) {
  const at = (i: number): Vec3 => [radius * Math.cos((i / 56) * TURN), y, radius * Math.sin((i / 56) * TURN)];
  range(56).forEach((i) => m.line(at(i), at(i + 1), { gap: 3, facing: [at(i)[0] / radius, 0, at(i)[2] / radius] }));
}

/** Dark letters on a plate that stands upright. */
export function centred(m: Mesh, words: string, z: number, height: number) {
  m.text(words, [-Mesh.textWidth(words, height) / 2, 0.02, z], height, LINE.dark);
}
