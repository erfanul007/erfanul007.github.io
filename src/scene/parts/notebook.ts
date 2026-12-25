import { LINE, type Mesh } from '../mesh';
import { mix, range, type Vec2, type Vec3 } from '../math';

// The pages are A5, 14.8 x 21 cm, as ISO 216 sets it.

export const NOTEBOOK: Vec2 = [30.4, 21.8];
const PAPER = 0.73;
/** From the middle of the spine: the ring at the back, where the light waits. */
export const BACK_RING: Vec3 = [0, 1.4, -9.5];
const ON_PAPER = PAPER + 0.02;
const RULE = 0.7;
const INK = { gap: 3, kind: LINE.dark };

/** An open notebook with rings. The origin is the middle of its spine. */
export function notebook(m: Mesh) {
  for (const side of [-1, 1]) {
    m.box([side * 7.6, 0, 0], [NOTEBOOK[0] / 2, 0.18, NOTEBOOK[1]], 'chip', { round: 0.5, gap: 4 });
    m.box([side * 7.5, 0.18, 0], [14.8, PAPER - 0.18, 21], 'paper', { gap: 5 });
    range(3).forEach((i) => m.line([side * 0.2, 0.3 + i * 0.14, 10.51], [side * 14.7, 0.3 + i * 0.14, 10.51], { gap: 0.5, facing: [0, 0, 1] }));
    range(27).forEach((i) => m.line([side * 0.9, ON_PAPER, -9 + i * RULE], [side * 14, ON_PAPER, -9 + i * RULE], { gap: RULE }));
  }
  range(20).forEach((i) => m.tube([[-0.5, 0.7, -9.5 + i], [-0.3, 1.15, -9.5 + i], [0.3, 1.15, -9.5 + i], [0.5, 0.7, -9.5 + i]], 0.07, 'bright', 6));
  circle(m);
  ['HALLO', 'GENAU', 'DOCH', 'FEIERABEND'].forEach((word, i) => m.text(word, [1.6, ON_PAPER, -8 + i * 4.4], 1.4, LINE.dark));
}

/** Left page: a circle through three points, and its middle is equally far from all of them. */
function circle(m: Mesh) {
  const [middle, radius]: [Vec2, number] = [[-7.6, -2.2], 4.7];
  const at = (angle: number): Vec2 => [middle[0] + radius * Math.cos(angle), middle[1] + radius * Math.sin(angle)];
  const corners = [-2, 0.55, 2.4].map(at);
  const draw = (a: Vec2, b: Vec2) => m.line([a[0], ON_PAPER, a[1]], [b[0], ON_PAPER, b[1]], INK);
  m.outline(range(56).map((i) => at((i / 56) * Math.PI * 2)), ON_PAPER, INK);
  m.outline(corners, ON_PAPER, INK);
  // Dashes from the middle to each corner.
  corners.forEach(([x, z]) =>
    range(5).filter((k) => k % 2 === 0).forEach((k) => {
      const dash = (t: number): Vec2 => [mix(middle[0], x, t), mix(middle[1], z, t)];
      draw(dash(k / 5), dash((k + 1) / 5));
    }),
  );
  const write = (words: string, x: number, z: number) => m.text(words, [x, ON_PAPER, z], 1.1, LINE.dark);
  write('A', corners[0][0] - 0.8, corners[0][1] - 1.7);
  write('B', corners[1][0] + 0.5, corners[1][1] - 0.3);
  write('C', corners[2][0] - 1.4, corners[2][1] + 0.2);
  write('OA = OB = OC', -12.4, 5.6);
}

export function pen(m: Mesh) {
  const [turn, thick] = [0.18, 0.48];
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  // It lies on the table and points away from the visitor, a little to the side.
  const lying = ([x, y, z]: Vec3): Vec3 => [x * c - y * s, z, x * s + y * c];
  m.placed((p, direction) => (direction ? lying(p) : lying([p[0], p[1], p[2] + thick])), () => {
    m.cylinder([0, -6, 0], thick, 11, 'plastic', { sides: 18, gap: 1 });
    m.cylinder([0, 5, 0], 0.3, 1, 'bright', { sides: 14, gap: 0.8 });
    m.cylinder([0, -6.6, 0], 0.4, 0.6, 'copper', { sides: 18, gap: 0.8 });
    m.box([0, -5.6, thick], [0.4, 4, 0.14], 'bright', { gap: 0.8 });
  });
}
