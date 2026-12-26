import type { Mesh } from '../mesh';
import { range } from '../math';

// A CRPS module: 73.5 x 39 x 185 mm, plus its cage.
// https://www.engeniustech.com/wp-content/uploads/2021/02/Datasheet-CRPS-v1.0.pdf

/** One of the two hot-swap power supplies, with its fan and socket at the back of the server. */
export function powerSupply(m: Mesh) {
  m.box([0, 0, 0], [8.6, 3.9, 19], 'steel');
  range(12).forEach((i) => m.line([-3.4, 3.91, -7 + i * 0.6], [3.4, 3.91, -7 + i * 0.6], { gap: 0.6 }));
  m.box([0, 3.9, 4], [5.4, 0.03, 6], 'bright', { round: 0.3 });
  m.placed((p, direction) => (direction ? [-p[0], -p[2], -p[1]] : [-p[0], 1.95 - p[2], -9.5 - p[1]]), () => {
    m.ring([-1.6, 0, 0], [3.7, 0.15, 3.7], 1.6, 'plastic');
    m.cylinder([-1.6, 0, 0], 0.5, 0.2, 'plastic');
    m.box([2, 0, 0], [2.6, 0.4, 2], 'plastic');
  });
}
