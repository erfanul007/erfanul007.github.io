import { LINE, Mesh } from '../mesh';
import { random, range, type Vec2 } from '../math';

const TRACE_Y = 0.235;

/** Where the processor socket sits on the board, in the board's own coordinates. */
export const SOCKET: Vec2 = [-6, 10];

/** The mainboard with its socket, memory slots, voltage regulators and traces. */
export function mainboard(m: Mesh) {
  const next = random(7);
  m.box([0, 0, 0], [41.4, 0.22, 45], 'board', { round: 0.4 });

  // Traces run in bundles, from the drives to the processor and on to the cards at the back.
  const bundle = (points: Vec2[], count: number, gap: number, [dx, dz]: Vec2) =>
    range(count).forEach((i) => m.trace(points.map(([x, z]): Vec2 => [x + dx * i * gap, z + dz * i * gap]), TRACE_Y, gap, next() * 9));
  bundle([[-16, 22], [-16, 17], [-12.6, 13.6], [-12.6, 9]], 9, 0.3, [1, 0]);
  bundle([[-7, 22], [-7, 8.6]], 10, 0.3, [1, 0]);
  bundle([[3, 22], [3, 16], [1, 14], [1, 8]], 8, 0.3, [1, 0]);
  bundle([[2.2, 11], [7, 11], [9, 9], [9, -4], [11, -6]], 7, 0.3, [0, 1]);
  bundle([[-3, 0], [-3, -8], [-0.6, -10.4], [-0.6, -19]], 9, 0.28, [1, 0]);
  bundle([[-10, 0], [-10, -9], [-14, -13], [-14, -20]], 8, 0.28, [1, 0]);
  bundle([[12, 21], [12, 15], [15, 12], [15, 3]], 9, 0.3, [1, 0]);

  const [sx, sz] = SOCKET;
  m.box([sx, 0.22, sz], [8.4, 0.3, 8.4], 'plastic', { round: 0.3 });
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.screw([sx + a * 4.7, 0.22, sz + b * 4.7], 0.45);
  range(8).forEach((i) => {
    const x = memorySlot(i);
    m.box([x, 0.22, sz], [0.66, 0.5, 14], 'plastic');
    for (const end of [-1, 1]) m.box([x, 0.22, sz + end * 7.2], [0.7, 1.3, 0.5], 'bright');
  });

  range(26).forEach((i) => m.cylinder([-19 + (i % 2), 0.22, -2 + (i >> 1) * 1.6], 0.36, 0.95, i % 5 ? 'plastic' : 'bright', { sides: 14 }));
  range(9).forEach((i) => m.box([-10.4 + i * 1.1, 0.22, 1.3], [0.85, 0.7, 0.85], 'plastic', { round: 0.1 }));
  m.box([13.5, 0.22, 8.5], [4.6, 0.4, 4.6], 'bright');
  range(11).forEach((i) => m.box([11.5 + i * 0.4, 0.62, 8.5], [0.12, 1.3, 4.4], 'bright', { gap: 0.4 }));
  m.box([16, 0.22, 17.6], [2.2, 0.12, 7.4], 'board');
  for (const z of [15, 17.4, 19.8]) m.box([16, 0.34, z], [1.7, 0.16, 1.8], 'chip');
  m.box([4.4, 0.22, 17.6], [2.4, 0.2, 2.4], 'chip');
  m.box([8, 0.22, 18], [1.8, 0.2, 3], 'chip');
  m.cylinder([18.6, 0.22, 3], 1, 0.35, 'bright', { sides: 32 });
  range(70).forEach(() => {
    const [x, z] = [-18 + next() * 37, -21 + next() * 42];
    const occupied = (x > -17 && x < 6 && z > 1 && z < 19) || (x > 10 && x < 18 && z > 4);
    if (occupied) return;
    const size = () => (next() > 0.5 ? 0.5 : 0.28);
    m.box([x, 0.22, z], [size(), 0.14, size()], next() > 0.6 ? 'bright' : 'chip', { gap: 0.5 });
  });
  m.box([12.6, 0.22, -8], [1, 0.9, 14], 'plastic');
  m.box([1.6, 0.22, -15], [6, 0.9, 0.9], 'plastic');
  for (const [x, z] of [[-20, -21.6], [20, -21.6], [-20, 21.6], [20, 21.6], [7, 0]]) m.screw([x, 0.22, z], 0.4);
  m.light([-0.7, 0.5, 14.6]);
}

/** Sideways place of memory slot 0 to 7, four on each side of the processor. */
export const memorySlot = (i: number) => SOCKET[0] + (i < 4 ? -1 : 1) * (6.3 + (i % 4) * 0.98);

/** One memory module of 133 x 31 mm (JEDEC RDIMM), standing on its contacts. */
export function memory(m: Mesh) {
  m.box([0, 0, 0], [0.16, 3.1, 13.3], 'board');
  for (const side of [-1, 1]) range(9).forEach((i) => m.box([side * 0.15, 1, -5.7 + i * 1.42], [0.14, 1.4, 1.05], 'chip', { gap: 0.7 }));
  range(44).forEach((i) => m.line([0.085, 0, -6.3 + i * 0.29], [0.085, 0.35, -6.3 + i * 0.29], { gap: 0.29, facing: [1, 0, 0], kind: LINE.contact }));
}

/** The processor's cooler: a copper base, 27 fins and four heat pipes. */
export function processorCooler(m: Mesh) {
  m.box([0, 0, 0], [9.2, 0.5, 9.6], 'copper');
  range(27).forEach((i) => m.box([-4.42 + i * 0.34, 0.5, 0], [0.07, 5, 9.6], 'bright', { gap: 0.34 }));
  const pipe: Vec2[] = [[-4.9, 0.4], [-5.15, 1.2], [-5.15, 5.3], [-4.9, 5.9], [4.9, 5.9], [5.15, 5.3], [5.15, 1.2], [4.9, 0.4]];
  for (const z of [-2.6, -0.9, 0.9, 2.6]) m.tube(pipe.map(([x, y]) => [x, y, z]), 0.26, 'copper');
}

// An AMD SP3 package is 58.5 x 75.4 mm.

/** The processor, with its heat spreader on. */
export function processor(m: Mesh) {
  m.box([0, 0, 0], [5.85, 0.16, 7.54], 'board', { round: 0.25 });
  m.box([0, 0.16, 0], [5.5, 0.22, 7.1], 'bright', { round: 0.3 });
  m.box([0, 0.38, 0], [4.7, 0.16, 6.2], 'bright', { round: 0.45 });
  const height = 0.75;
  m.text('ERFANUL', [-Mesh.textWidth('ERFANUL', height) / 2, 0.55, -height / 2], height);
}
