import { hexagon, type Mesh } from '../mesh';
import { range } from '../math';
import { carrierFront } from './drive';
import { SLOT } from './units';

// Laid out after the Dell PowerEdge VRTX in its rack form, 219 x 446 x 730 mm (owner's manual, figure 11):
// twelve shared drives on top, a control strip, and four half-height blades lying flat below.
// https://dl.dell.com/topicspdf/poweredge-vrtx_owners-manual_en-us.pdf

const FRONT = 33.1;
const NODE = { width: 19.8, height: 5 };

export function bladeEnclosure(m: Mesh) {
  const bottom = SLOT.bladeEnclosure + 0.15;
  m.box([0, bottom, 0], [44.4, 21.8, 64], 'steel');
  for (const side of [-1, 1]) m.box([side * 22.6, bottom, 32.6], [2.4, 21.8, 1], 'plastic', { round: 0.2 });
  for (const column of [-1, 1]) for (const row of [0, 1]) node(m, column * 10.05, bottom + 0.3 + row * 5.25);
  m.box([0, bottom + 10.9, 32.4], [42, 1.3, 1], 'plastic', { round: 0.1 });
  range(4).forEach((i) => m.box([-17 + i * 1.8, bottom + 11.35, 32.9], [1.2, 0.4, 0.05], 'chip', { gap: 0.6 }));
  m.box([12, bottom + 11.2, 32.9], [13, 0.7, 0.05], 'steel', { gap: 0.8 });
  range(12).forEach((i) => {
    const [column, row] = [Math.floor(i / 3), i % 3];
    const [dx, dy, dz] = [-15.75 + column * 10.5, bottom + 12.5 + row * 2.95, 33];
    m.moved([dx, dy, dz], () => carrierFront(m));
    m.light([dx + 3, dy + 1.9, dz + 0.12], i * 0.17);
  });
}

function node(m: Mesh, x: number, y: number) {
  const { width, height } = NODE;
  m.box([x, y, 32.4], [width, height, 1.2], 'plastic', { round: 0.15 });
  m.upright([x, y, FRONT], () =>
    range(22).forEach((i) => range(6).forEach((j) => m.outline(hexagon(-6 + i * 0.55, -0.8 - j * 0.6 - (i % 2) * 0.3, 0.26), 0, { gap: 0.4 }))),
  );
  m.tube([[x + 8.6, y + 0.8, FRONT], [x + 8.6, y + 0.8, FRONT + 1], [x + 8.6, y + 4.2, FRONT + 1], [x + 8.6, y + 4.2, FRONT]], 0.22, 'bright');
  m.box([x - 8.2, y + 1.2, 33], [1.4, 2.4, 0.1], 'steel', { gap: 0.8 });
  m.light([x - 8.2, y + 4.2, FRONT + 0.1], Math.abs(x + y) % 1);
}
