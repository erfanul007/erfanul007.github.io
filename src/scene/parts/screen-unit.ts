import type { Mesh } from '../mesh';
import { range } from '../math';
import { SLOT, UNIT } from './units';

const BOTTOM = SLOT.screen;
const HEIGHT = 5 * UNIT - 0.1;
const BAR = 1;

/** The housing of the dot screen, five units tall, with the seat the screen leaves empty. */
export function screenUnit(m: Mesh) {
  m.box([0, BOTTOM, 10], [44, HEIGHT, 45], 'steel');
  m.box([0, BOTTOM, 32.6], [47.6, BAR, 1.1], 'plastic');
  m.box([0, BOTTOM + HEIGHT - BAR, 32.6], [47.6, BAR, 1.1], 'plastic');
  for (const side of [-1, 1]) {
    m.box([side * 22.2, BOTTOM + BAR, 32.6], [3.2, HEIGHT - 2 * BAR, 1.1], 'plastic');
    range(3).forEach((i) => m.upright([side * 22.4, BOTTOM + 17.4 - i * 2.6, 33.15], () => m.cylinder([0, 0, 0], 0.7, 0.3, 'bright')));
    range(12).forEach((i) =>
      m.line([side * 22.4 - 0.8, BOTTOM + 2.4 + i * 0.6, 33.18], [side * 22.4 + 0.8, BOTTOM + 2.4 + i * 0.6, 33.18], { gap: 0.6, facing: [0, 0, 1] }),
    );
  }
  m.light([22.4, BOTTOM + 11, 33.4]);
  m.light([-22.4, BOTTOM + 11, 33.4], 0.7);
}

/** Corners of the dot screen in its seat: x, y, and where that corner sits on the picture. */
const [LOW, HIGH] = [BOTTOM + 1.05, BOTTOM + 21.05];
export const SCREEN_SEAT = { z: 33.3, corners: [[-20, LOW, 0, 1], [20, LOW, 1, 1], [-20, HIGH, 0, 0], [20, HIGH, 1, 0]].flat() };
export const SCREEN_MIDDLE = (LOW + HIGH) / 2;
