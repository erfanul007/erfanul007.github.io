import { LINE, type Mesh } from '../mesh';
import { range, type Vec2, type Vec3 } from '../math';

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
}

/** What is written in the notebook. It is a part of its own, so that it is drawn after the ruled lines and covers them. */
export function handwriting(m: Mesh) {
  binarySearch(m);
  shortestPath(m);
}

/** Left page: binary search for 7 in a sorted row. Each step keeps the half that can still hold it. */
function binarySearch(m: Mesh) {
  const [LEFT, TOP, WIDE, STEP] = [-13.4, -5.6, 1.5, 2.5];
  const row = ['1', '2', '3', '4', '5', '7', '8', '9'];
  const steps = [[0, 8], [4, 8], [4, 6], [5, 6]];
  const write = (words: string, x: number, z: number, height: number) => m.text(words, [x, ON_PAPER, z], height, LINE.dark);
  write('FIND 7', LEFT, TOP - 2.4, 1.1);
  steps.forEach(([from, to], step) => {
    const z = TOP + step * STEP;
    range(to - from).forEach((i) => {
      const x = LEFT + (from + i) * WIDE;
      m.outline([[x, z], [x + WIDE, z], [x + WIDE, z + WIDE], [x, z + WIDE]], ON_PAPER, INK);
      write(row[from + i], x + WIDE / 2 - 0.25, z + 0.3, 0.9);
    });
  });
  write('8 TO 1 IN 3 STEPS', LEFT, 5.8, 0.95);
}

/** Right page: the shortest way from A to E through a graph. Its edges are drawn twice. */
function shortestPath(m: Mesh) {
  const RING = 0.95;
  const places: Record<string, Vec2> = { A: [2.6, -2.4], B: [6.2, -6.4], C: [6.2, 1.8], D: [10, -4.8], E: [13, 0.4] };
  const edges: { ends: [string, string]; length: string; shortest?: true }[] = [
    { ends: ['A', 'B'], length: '4' },
    { ends: ['A', 'C'], length: '2', shortest: true },
    { ends: ['B', 'D'], length: '3' },
    { ends: ['C', 'D'], length: '1', shortest: true },
    { ends: ['C', 'E'], length: '7' },
    { ends: ['D', 'E'], length: '2', shortest: true },
  ];
  const middle = ([x, z]: Vec2, words: string, height: number) => m.text(words, [x - height / 4, ON_PAPER, z - height / 2], height, LINE.dark);
  for (const { ends, length, shortest } of edges) {
    const [from, to] = ends.map((name) => places[name]);
    const [dx, dz] = [to[0] - from[0], to[1] - from[1]];
    const far = Math.hypot(dx, dz);
    // `along` runs from one end to the other, `beside` away from the edge.
    const at = (along: number, beside: number): Vec2 => [from[0] + (dx * along - dz * beside) / far, from[1] + (dz * along + dx * beside) / far];
    for (const beside of shortest ? [-0.13, 0.13] : [0]) {
      const [a, b] = [at(RING, beside), at(far - RING, beside)];
      m.line([a[0], ON_PAPER, a[1]], [b[0], ON_PAPER, b[1]], INK);
    }
    middle(at(far / 2, -1), length, 0.9);
  }
  for (const [name, [x, z]] of Object.entries(places)) {
    m.outline(range(24).map((i) => [x + RING * Math.cos((i / 12) * Math.PI), z + RING * Math.sin((i / 12) * Math.PI)]), ON_PAPER, INK);
    middle([x, z], name, 0.9);
  }
  m.text('A TO E = 2+1+2 = 5', [1.5, ON_PAPER, 5.8], 0.95, LINE.dark);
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
