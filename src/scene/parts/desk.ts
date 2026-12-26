import { LINE, type Mesh } from '../mesh';
import { mix, random, range, type Vec2 } from '../math';
import { LAPTOP } from './laptop';
import { NOTEBOOK } from './notebook';
import { PHONE } from './phone';
import { TROPHY } from './trophy';

/** Height of the table top. The server's own slot is zero. */
export const DESK_TOP = -2;

/** Where each thing stands on the table: its middle, from the left and from the back. */
export const PLACE = {
  laptop: [262, -5],
  phone: [291, 9],
  // Far enough from the pen that their shadows do not meet.
  notebook: [224.4, 21.5],
  pen: [204.6, 22],
  trophy: [235, -25],
} satisfies Record<string, Vec2>;

const EDGE = { left: 200, right: 470, back: -46, front: 40 };
const THICK = 3;
/** Just above the wood, so that nothing flickers. */
const ON_WOOD = 0.02;

/** The lamp stands outside the picture. Its light falls off across the wood. */
const lampAt = (x: number, z: number) => 1.45 * Math.exp(-((x - 300) ** 2 / 9000 + (z + 6) ** 2 / 3200)) - 0.25;

/** A piece of the table top. `dark` takes light away at a point of the grid. */
function wood(m: Mesh, xs: number[], zs: number[], y: number, dark: (i: number, j: number) => number) {
  const light = (i: number, j: number) => lampAt(xs[i], zs[j]) - dark(i, j);
  range(xs.length - 1).forEach((i) =>
    range(zs.length - 1).forEach((j) => {
      const [x0, x1, z0, z1] = [xs[i], xs[i + 1], zs[j], zs[j + 1]];
      m.quad([x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], 'wood', [light(i, j), light(i, j + 1), light(i + 1, j + 1), light(i + 1, j)]);
    }),
  );
}

/** The soft shadow of a thing, longer on the side away from the lamp. */
function shadow(m: Mesh, [x, z]: Vec2, [width, depth]: Vec2, soft: number, strength: number) {
  const across = [x - width / 2 - soft, x - width / 2 + soft * 0.2, x + width / 2 - soft * 0.2, x + width / 2 + soft * 1.3];
  const down = [z - depth / 2 - soft * 0.6, z - depth / 2 + soft * 0.2, z + depth / 2 - soft * 0.2, z + depth / 2 + soft * 1.4];
  wood(m, across, down, DESK_TOP + ON_WOOD, (i, j) => (i % 3 && j % 3 ? strength : 0));
}

export function desk(m: Mesh) {
  const { left, right, back, front } = EDGE;
  wood(m, range(46).map((i) => mix(left, right, i / 45)), range(18).map((i) => mix(back, front, i / 17)), DESK_TOP, () => 0);
  const low = DESK_TOP - THICK;
  m.quad([left, low, front], [right, low, front], [right, DESK_TOP, front], [left, DESK_TOP, front], 'wood', [0.1, 0.1, 0.5, 0.5]);
  m.quad([left, low, back], [left, low, front], [left, DESK_TOP, front], [left, DESK_TOP, back], 'wood', [0, 0, 0.2, 0.2]);
  m.line([left, DESK_TOP, front], [right, DESK_TOP, front], { gap: 6, facing: [0, 0.7, 0.7] });

  // The grain, long and broken.
  const next = random(41);
  range(36).forEach((i) => {
    const z = back + 1 + i * 2.3 + next() * 1.2;
    for (let x = left + next() * 20; x < right; ) {
      const end = Math.min(x + 14 + next() * 60, right);
      m.line([x, DESK_TOP + 0.012, z], [end, DESK_TOP + 0.012, z + next() * 0.5], { gap: 1.2, kind: LINE.dark });
      x = end + 4 + next() * 26;
    }
  });

  shadow(m, PLACE.laptop, LAPTOP, 3.4, 0.95);
  shadow(m, PLACE.notebook, NOTEBOOK, 2.4, 0.95);
  shadow(m, PLACE.trophy, TROPHY, 3, 0.9);
  shadow(m, PLACE.pen, [1.4, 14], 1, 0.6);
}

/** On its own, because it fades when the phone is lifted. */
export const phoneShadow = (m: Mesh) => shadow(m, PLACE.phone, PHONE, 1.8, 0.8);
