import { LINE, Mesh } from '../mesh';
import { range, type Vec2, type Vec3 } from '../math';

// An AMD SP3 package is 58.5 x 75.4 mm. The first EPYC in it (7001) holds four equal chips, called cores here.
// https://www.computerbase.de/2017-05/amd-epyc-naples-multi-chip-module/

const PACKAGE = { width: 5.85, depth: 7.54, height: 0.16 };
const SPREADER = { height: 0.22, rise: 0.16 };
const CORE = { width: 0.96, height: 0.08, depth: 2.2 };

/** How far the middle of a core is from the middle of the package, sideways and to the front. */
const [CORE_X, CORE_Z] = [1.15, 1.55];
/** Middle of core 0 to 3: two at the back, two at the front. */
export const coreAt = (i: number): Vec3 => [i % 2 ? CORE_X : -CORE_X, PACKAGE.height, i > 1 ? CORE_Z : -CORE_Z];
/** Where the heat spreader and then the cooler lie. */
export const SPREADER_ON = PACKAGE.height;
export const COOLER_ON = SPREADER_ON + SPREADER.height + SPREADER.rise;
export const CORE_TOP = PACKAGE.height + CORE.height;

/** The package without its heat spreader. The four cores are parts of their own, because each one lights up. */
export function processor(m: Mesh) {
  const { width, depth, height } = PACKAGE;
  m.box([0, 0, 0], [width, height, depth], 'board', { round: 0.25 });
  for (const end of [-1, 1]) range(9).forEach((i) => m.box([-2 + i * 0.5, height, end * 3.2], [0.26, 0.09, 0.15], i % 3 ? 'copper' : 'gold', { gap: 0.3 }));
  for (const side of [-1, 1]) range(8).forEach((i) => m.box([side * 2.3, height, -2.3 + i * 0.66], [0.15, 0.09, 0.26], i % 3 ? 'copper' : 'gold', { gap: 0.3 }));
  // Every core is wired to the two beside it.
  const y = height + 0.012;
  const bundle = (from: Vec2, to: Vec2, [dx, dz]: Vec2) => range(5).forEach((i) => m.trace([[from[0] + dx * i, from[1] + dz * i], [to[0] + dx * i, to[1] + dz * i]], y, 0.14, i));
  for (const z of [-CORE_Z, CORE_Z]) bundle([-0.67, z - 0.28], [0.67, z - 0.28], [0, 0.14]);
  for (const x of [-CORE_X, CORE_X]) bundle([x - 0.28, -0.45], [x - 0.28, 0.45], [0.14, 0]);
}

export function core(m: Mesh) {
  const { width, height, depth } = CORE;
  m.box([0, 0, 0], [width, height, depth], 'silicon');
  const y = height + 0.004;
  // Two groups of four units, and the shared memory between them.
  for (const half of [-1, 1]) {
    m.outline([[-0.4, half * 0.12], [0.4, half * 0.12], [0.4, half * 0.95], [-0.4, half * 0.95]], y, { gap: 0.3 });
    m.line([0, y, half * 0.12], [0, y, half * 0.95], { gap: 0.3 });
    m.line([-0.4, y, half * 0.54], [0.4, y, half * 0.54], { gap: 0.3 });
  }
}

/** The metal lid that spreads the heat of the cores to the cooler. */
export function heatSpreader(m: Mesh) {
  m.box([0, 0, 0], [5.5, SPREADER.height, 7.1], 'bright', { round: 0.3 });
  m.box([0, SPREADER.height, 0], [4.7, SPREADER.rise, 6.2], 'bright', { round: 0.45 });
  const height = 0.75;
  m.text('ERFANUL', [-Mesh.textWidth('ERFANUL', height) / 2, SPREADER.height + SPREADER.rise + 0.01, -height / 2], height);
}

/** The processor's cooler: a copper base, 27 fins and four heat pipes. */
export function processorCooler(m: Mesh) {
  m.box([0, 0, 0], [9.2, 0.5, 9.6], 'copper');
  range(27).forEach((i) => m.box([-4.42 + i * 0.34, 0.5, 0], [0.07, 5, 9.6], 'bright', { gap: 0.34 }));
  const pipe: Vec2[] = [[-4.9, 0.4], [-5.15, 1.2], [-5.15, 5.3], [-4.9, 5.9], [4.9, 5.9], [5.15, 5.3], [5.15, 1.2], [4.9, 0.4]];
  for (const z of [-2.6, -0.9, 0.9, 2.6]) m.tube(pipe.map(([x, y]) => [x, y, z]), 0.26, 'copper');
}

/** A page of a bid, or an invoice. Not hardware: the animation moves it. */
export function page(m: Mesh) {
  m.box([0, 0, 0], [1.2, 0.05, 1.6], 'paper');
  range(5).forEach((i) => m.line([-0.42, 0.055, -0.52 + i * 0.25], [i === 4 ? 0.05 : 0.42, 0.055, -0.52 + i * 0.25], { gap: 0.25, kind: LINE.printed }));
}
