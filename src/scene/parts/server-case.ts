import { hexagon, roundedRectangle, type Mesh } from '../mesh';
import { range, TURN, type Vec2, type Vec3 } from '../math';

// Between two published 2U cases with twelve 3.5-inch drives: 430 x 88 x 680 mm (AIC RSC-2ET,
// https://www.aicipc.com/products-detail/rsc-2et/) and 438 x 88 x 620 mm (Advantech HPC-8212).
const DEPTH = 66;

/** The open tray of the server with its rails' slots, rear wall and front handles. */
export function tray(m: Mesh) {
  m.box([0, 0, 0], [44, 0.2, DEPTH], 'steel');
  for (const side of [-1, 1]) {
    m.box([side * 21.9, 0.2, 0], [0.2, 8.6, DEPTH], 'steel');
    m.box([side * 21.6, 8.6, 0], [0.6, 0.2, DEPTH], 'steel');
    range(9).forEach((i) => m.line([side * 22.02, 2.6, -29 + i * 7], [side * 22.02, 2.6, -25 + i * 7], { facing: [side, 0, 0] }));
    m.line([side * 22.02, 6.4, -33], [side * 22.02, 6.4, 33], { facing: [side, 0, 0] });
    m.box([side * 23.3, 0, 32.6], [2.6, 8.8, 0.5], 'plastic');
    const handle: Vec2[] = [[1.6, 0], [1.6, 1.4], [2, 1.9], [6.8, 1.9], [7.2, 1.4], [7.2, 0]];
    m.tube(handle.map(([y, z]): Vec3 => [side * 23.5, y, 32.9 + z]), 0.28, 'bright');
  }
  m.box([0, 0.2, 17.2], [43.4, 0.5, 0.3], 'steel');
  m.box([-6.8, 0.2, -32.9], [30, 1, 0.2], 'steel');
  m.box([3.6, 6.4, -32.9], [8, 2.4, 0.2], 'steel');
  m.box([19.8, 0.2, -32.9], [4, 8.6, 0.2], 'steel');
  m.light([23.3, 8, 33]);
}

/** The main lid. It carries the maker's mark and a latch. */
export function lid(m: Mesh) {
  m.box([0, 0, 0], [44.2, 0.22, 48], 'steel', { round: 0.5 });
  for (const left of [-19.6, 3]) {
    range(18).forEach((i) =>
      range(5).forEach((j) => m.outline(hexagon(left + i * 0.95 + (j % 2) * 0.47, -21.6 + j * 0.85, 0.36), 0.23, { gap: 0.55 })),
    );
  }
  m.outline(roundedRectangle(0, 4, 38, 30, 1.6), 0.23);
  m.outline(roundedRectangle(0, 4, 37.2, 29.2, 1.3), 0.23, { gap: 0.4 });
  m.text('ERFANUL', [-17.4, 0.24, 13.6], 2.4);
  m.box([0, 0.22, 21.6], [9, 0.35, 2], 'plastic', { round: 0.6 });
  m.box([0, 0.57, 21.6], [6, 0.1, 0.9], 'chip', { round: 0.4, gap: 0.8 });
}

/** The front cover over the drives and fans. */
export function frontCover(m: Mesh) {
  m.box([0, 0, 0], [44.2, 0.22, 17.6], 'steel', { round: 0.4 });
  range(4).forEach((i) => m.outline(roundedRectangle(-16 + i * 10.7, 0, 9.4, 14, 0.5), 0.23, { gap: 0.8 }));
}

/** A thumbscrew of the lid, with a knurled head and its shaft. */
export function thumbscrew(m: Mesh) {
  m.cylinder([0, 0, 0], 0.75, 0.5, 'bright', { sides: 28 });
  range(28).forEach((i) => {
    const [x, z] = [Math.cos((i / 28) * TURN) * 0.75, Math.sin((i / 28) * TURN) * 0.75];
    m.line([x, 0, z], [x, 0.5, z], { gap: 0.16, facing: [x, 0, z] });
  });
  m.cylinder([0, 0.5, 0], 0.5, 0.08, 'bright', { sides: 20 });
  m.line([-0.4, 0.59, 0], [0.4, 0.59, 0], { gap: 0.6 });
  m.line([0, 0.59, -0.4], [0, 0.59, 0.4], { gap: 0.6 });
  m.cylinder([0, -1.3, 0], 0.22, 1.3, 'bright', { sides: 10 });
}

/** The members of the two telescopic rails that slide between the server and the rack. */
export function slidingRails(m: Mesh) {
  for (const side of [-1, 1]) {
    m.box([side * 22.4, 3, -4.5], [0.4, 3.4, 58], 'steel');
    range(9).forEach((i) => m.line([side * 22.61, 4.7, -31 + i * 6], [side * 22.61, 4.7, -28 + i * 6], { facing: [side, 0, 0] }));
  }
}

/** The members that are screwed to the posts of the rack. */
export function rackRails(m: Mesh) {
  for (const side of [-1, 1]) m.box([side * 22.85, 3.5, -4], [0.4, 2.4, 60], 'bright');
}
