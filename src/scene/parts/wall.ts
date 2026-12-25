import { LINE, type Mesh } from '../mesh';
import { range, type Vec2, type Vec3 } from '../math';

/** The wall between the server room and the owner's room, cut open to show the cable. Its two faces, the cut, and how far back it goes. */
export const WALL = { left: 114, right: 200, cut: 12, back: -80 };

const [TOP, BOTTOM] = [334, -150];
/** The channel that the cable runs through. */
const CHANNEL = { top: 4.2, bottom: -2.2 };
/** Where one layer ends and the next begins: plaster, concrete, insulation, brick, plaster. */
const [CONCRETE, INSULATION, BRICK, PLASTER] = [116, 144, 173, 198];
/** A course of bricks with its joint: 7.1 and 1.2 cm, as in DIN 4172. */
const [COURSE, JOINT] = [8.33, 1.2];
const FRONT: Vec3 = [0, 0, 1];

export function wall(m: Mesh) {
  const { left, right, cut, back } = WALL;
  // The side towards the server room leans away a little behind the cut, so the racks end right at its edge.
  const footprint = (front: number): Vec2[] => [[left, front], [right, front], [right, back], [right - 4, back], [left, cut - 10]];
  m.prism(footprint(cut), CHANNEL.top, TOP, 'plastic');
  m.prism(footprint(cut), BOTTOM, CHANNEL.bottom, 'plastic');
  m.prism(footprint(cut - 9), CHANNEL.bottom, CHANNEL.top, 'chip');

  for (const [low, high] of [[CHANNEL.top, TOP], [BOTTOM, CHANNEL.bottom]]) section(m, low, high);
  for (const y of [CHANNEL.top, CHANNEL.bottom]) m.line([left, y, cut + 0.1], [right, y, cut + 0.1], { gap: 6, facing: FRONT, kind: LINE.printed });

  range(8).forEach((i) => m.box([left + 6 + i * 10.6, CHANNEL.bottom, 6], [1.4, 2.95, 2], 'bright', { gap: 1.4 }));
  m.box([right + 0.4, -1.6, 6], [0.8, 7, 7], 'bright', { round: 0.3, gap: 3 });
  m.box([left - 0.5, -4.5, 6], [1, 11, 8], 'steel', { gap: 4 });
}

/** The cut between two heights, with the signs a drawing in section has for each layer. */
function section(m: Mesh, low: number, high: number) {
  const z = WALL.cut + 0.05;
  const draw = (x0: number, y0: number, x1: number, y1: number, gap: number) => m.line([x0, y0, z], [x1, y1, z], { gap, facing: FRONT });
  /** Slanted lines between two sides. */
  const hatch = (from: number, to: number, every: number) => {
    for (let y = low - (to - from); y < high; y += every) {
      const [start, end] = [Math.max(low, y), Math.min(high, y + to - from)];
      draw(from + start - y, start, from + end - y, end, every);
    }
  };
  for (const x of [CONCRETE, INSULATION, BRICK, PLASTER]) draw(x, low, x, high, 6);
  hatch(CONCRETE, INSULATION, 7);

  // Insulation is drawn as one line that runs from side to side.
  const turns = range(Math.floor((high - low) / 5) + 1);
  turns.slice(1).forEach((i) => {
    const [from, to] = i % 2 ? [INSULATION, BRICK] : [BRICK, INSULATION];
    draw(from, low + (i - 1) * 5, to, low + i * 5, 4);
  });

  // One long brick, then two short ones.
  for (let row = Math.ceil(low / COURSE); (row + 1) * COURSE <= high; row++) {
    const [bottom, top] = [row * COURSE, (row + 1) * COURSE - JOINT];
    draw(BRICK, bottom, PLASTER, bottom, 3);
    draw(BRICK, top, PLASTER, top, 3);
    if (row % 2) for (const side of [-1, 1]) draw((BRICK + PLASTER + side * JOINT) / 2, bottom, (BRICK + PLASTER + side * JOINT) / 2, top, 3);
  }
}
