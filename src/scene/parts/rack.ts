import type { Mesh } from '../mesh';
import { ease, mix, range, type Vec3 } from '../math';
import { SLOT, UNIT } from './units';

// Units, holes and panel width follow EIA-310: https://en.wikipedia.org/wiki/19-inch_rack

const UNITS = 14;
/** Holes inside one unit, from its bottom edge. */
const HOLES = [0.635, 2.2225, 3.81];
const FOOT = -26;
const TOP = SLOT.top + 1.2;

/** The posts, side rails, top, foot and castors, with the power strip and cables at the back. */
export function rackFrame(m: Mesh) {
  for (const side of [-1, 1]) {
    for (const z of [32.4, -35]) m.box([side * 25.6, FOOT, z], [2.4, TOP - FOOT, 2.4], 'steel');
    m.upright([side * 25.6, 0, 33.62], () =>
      range(UNITS).forEach((unit) => HOLES.forEach((hole) => squareHole(m, -(SLOT.bladeEnclosure + unit * UNIT + hole)))),
    );
    m.box([side * 26.4, -25, -1.3], [0.3, 1.6, 65], 'steel');
    m.box([side * 26.4, TOP - 3, -1.3], [0.3, 1.6, 65], 'steel');
    m.box([side * 26.4, 9, -1.3], [0.3, 1, 65], 'steel');
    for (const z of [28, -31]) {
      m.cylinder([side * 22, -29, z], 1.6, 1.6, 'plastic');
      m.cylinder([side * 22, -27.4, z], 0.6, 1.4, 'bright');
    }
  }
  m.box([0, TOP, -1.3], [53.6, 0.8, 69.8], 'steel', { round: 0.8 });
  m.box([0, FOOT, -1.3], [53.6, 0.9, 69.8], 'steel', { round: 0.8 });
  range(5).forEach((row) =>
    range(22).forEach((i) => m.line([-16 + i * 1.5, TOP + 0.82, -20 + row * 7], [-16 + i * 1.5, TOP + 0.82, -16 + row * 7], { gap: 1.5 })),
  );
  m.box([0, -25.1, 32.6], [48.8, 2.75, 0.8], 'plastic');
  m.upright([-5.4, -23.2, 33.05], () => m.text('ERFANUL', [0, 0, 0], 1.7));
  powerStrip(m);
  cableBundle(m);
}

function squareHole(m: Mesh, z: number) {
  m.outline([[-0.3, z - 0.3], [0.3, z - 0.3], [0.3, z + 0.3], [-0.3, z + 0.3]], 0, { gap: 0.7 });
}

/** The strip on the back post, with one lead to each unit. */
function powerStrip(m: Mesh) {
  m.box([-22.4, -21, -33.4], [4.6, 58, 3.4], 'plastic');
  range(16).forEach((i) => m.box([-22.4, -18 + i * 3.5, -31.6], [2.6, 2.2, 0.3], 'chip', { gap: 1.6 }));
  const leads = [[30, 29], [15, 13.8], [11, 10.3], [4.6, 3.4], [-10, -7], [-12, -14]];
  leads.forEach(([unit, socket], i) => {
    const points = range(13).map((k): Vec3 => {
      const t = k / 12;
      const sag = 4 * t * (1 - t);
      return [mix(-22.4, -15 + i, t), mix(socket, unit, ease(t)) - sag * 4, -31.4 + sag * 5 + t * 6];
    });
    m.tube(points, 0.42, i % 2 ? 'plastic' : 'chip');
  });
}

function cableBundle(m: Mesh) {
  const colors = ['plastic', 'copper', 'bright', 'plastic'] as const;
  colors.forEach((color, i) =>
    m.tube([[-23.6, 38, -28], [-23.9, 20, -28.4], [-23.5, 0, -27.8], [-23.7, -24, -28]].map(([x, y, z]): Vec3 => [x + i * 0.7, y, z + (i % 2)]), 0.34, color),
  );
  for (const y of [30, 12, -6]) m.box([-22.6, y, -27.6], [3.6, 0.5, 2.6], 'chip');
}
