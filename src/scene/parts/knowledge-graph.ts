import { LINE, type Mesh } from '../mesh';
import { clamp, distance, mix3, range, TURN, type Vec3 } from '../math';

// Not hardware: the facts the assistant looks up, drawn as a small web above the graphics chip.

export const FACTS: Vec3[] = [
  [0, 0, 0], [-1.27, 0.99, 0.58], [1.04, 0.88, 0.92], [-2.65, 1.65, -0.23], [-1.84, 2.09, 1.96], [0.12, 1.87, 1.73], [2.19, 1.54, 1.84],
  [2.65, 1.76, 0.12], [0.35, 1.76, -1.04], [-1.15, 1.87, -1.73], [1.61, 2.53, -1.61], [-3.22, 2.86, 1.15], [-0.69, 2.97, 0.46], [1.38, 3.08, 0.58],
  [3.34, 2.86, 1.38], [-2.19, 3.19, -1.5], [0.23, 3.52, -1.96], [2.99, 3.3, -1.15], [0.69, 3.96, 1.96], [-1.27, 3.96, 1.84],
];
const LINKS = [
  [0, 1], [0, 2], [1, 3], [1, 4], [1, 5], [2, 5], [2, 6], [2, 7], [0, 8], [8, 9], [8, 10], [3, 11], [3, 15], [4, 11], [4, 19],
  [5, 12], [5, 13], [6, 14], [7, 14], [7, 17], [9, 15], [9, 16], [10, 16], [10, 17], [12, 13], [12, 19], [13, 18], [18, 19], [7, 10], [13, 14],
];
/** The links the helper follows for one question, from the chip and back to it. */
const WALK = [0, 2, 5, 13, 18, 19, 12, 5, 1, 0];

const steps = WALK.slice(1).map((to, i) => ({ from: FACTS[WALK[i]], to: FACTS[to], length: distance(FACTS[WALK[i]], FACTS[to]) }));
/** Length of the walk at the start of each step, and at its end. */
const passed = steps.reduce((sums, { length }) => [...sums, sums[sums.length - 1] + length], [0]);
export const WALK_LENGTH = passed[steps.length];

/** Where the walk first comes to a fact. A fact beside the walk is never reached. */
export const reachedAt = (fact: number) => (WALK.includes(fact) ? passed[WALK.indexOf(fact)] : Infinity);

/** The place on the walk after so many centimetres. */
export function walkAt(followed: number): Vec3 {
  const i = clamp(passed.findLastIndex((sum) => sum <= followed), 0, steps.length - 1);
  const { from, to, length } = steps[i];
  return mix3(from, to, clamp((followed - passed[i]) / length));
}

export function knowledgeGraph(m: Mesh) {
  const onWalk = ([a, b]: number[]) => WALK.some((fact, i) => (fact === a && WALK[i + 1] === b) || (fact === b && WALK[i + 1] === a));
  LINKS.filter((link) => !onWalk(link)).forEach(([a, b]) => m.line(FACTS[a], FACTS[b]));
  steps.forEach(({ from, to }, i) => m.line(from, to, { trace: [passed[i], passed[i + 1]], kind: LINE.path }));
}

/** One fact, a ball with a radius of 1 cm. */
export function fact(m: Mesh) {
  const [AROUND, DOWN] = [12, 6];
  const at = (i: number, j: number): Vec3 => {
    const [a, b] = [(i / AROUND) * TURN, (j / DOWN) * (TURN / 2)];
    return [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)];
  };
  range(AROUND).forEach((i) =>
    range(DOWN).forEach((j) => [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j), at(i + 1, j + 1), at(i, j + 1)].forEach((p) => m.vertex(p, p, 'silicon'))),
  );
}
