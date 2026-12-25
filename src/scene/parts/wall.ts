import { LINE, type Mesh } from '../mesh';
import { range } from '../math';

/** The wall between the server room and the owner's room, cut open to show the cable. Its two faces, and the cut. */
export const WALL = { left: 114, right: 200, cut: 12 };

const [TOP, BOTTOM] = [334, -150];
/** The channel that the cable runs through. */
const CHANNEL = { top: 4.2, bottom: -2.2 };
const HATCH = 7;
const FRONT: [number, number, number] = [0, 0, 1];

export function wall(m: Mesh) {
  const { left, right, cut } = WALL;
  const [width, middle, depth] = [right - left, (left + right) / 2, 92];
  const back = cut - depth / 2;
  m.box([middle, CHANNEL.top, back], [width, TOP - CHANNEL.top, depth], 'plastic');
  m.box([middle, BOTTOM, back], [width, CHANNEL.bottom - BOTTOM, depth], 'plastic');
  m.box([middle, CHANNEL.bottom, -40], [width, CHANNEL.top - CHANNEL.bottom, 70], 'chip');

  // Slanted lines over the cut, as a drawing in section has them.
  const hatch = (low: number, high: number) => {
    for (let y = low - width; y < high; y += HATCH) {
      const [from, to] = [Math.max(low, y), Math.min(high, y + width)];
      m.line([left + from - y, from, cut + 0.05], [left + to - y, to, cut + 0.05], { gap: HATCH, facing: FRONT });
    }
  };
  hatch(CHANNEL.top, TOP);
  hatch(BOTTOM, CHANNEL.bottom);
  for (const y of [CHANNEL.top, CHANNEL.bottom]) m.line([left, y, cut + 0.1], [right, y, cut + 0.1], { gap: 6, facing: FRONT, kind: LINE.printed });

  range(8).forEach((i) => m.box([left + 6 + i * 10.6, CHANNEL.bottom, 6], [1.4, 2.95, 2], 'bright', { gap: 1.4 }));
  m.box([right + 0.4, -1.6, 6], [0.8, 7, 7], 'bright', { round: 0.3, gap: 3 });
  m.box([left - 0.5, -4.5, 6], [1, 11, 8], 'steel', { gap: 4 });
}
