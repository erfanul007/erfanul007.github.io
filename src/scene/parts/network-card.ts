import { Mesh } from '../mesh';
import { range } from '../math';

// OCP NIC 3.0, small form factor: 76 x 115 mm, with a 63.5 mm edge connector in four groups.
// https://www.opencompute.org/documents/ocp-nic-3-0-r1v60-20250410a-tn-no-cb-pdf/
// The double port cage is 29.4 x 10.9 x 49 mm, with ports 14.25 mm apart (SFF-8433).

const DEPTH = 11.5;
const CAGE = { width: 2.94, height: 1.09, depth: 4.9, pitch: 1.425, sticksOut: 0.45 };
const CONTACT_GROUPS = [4, 5, 10, 4];
const CHIP_Z = 0.7;
const TRACE_Y = 0.175;

/** Height of the chip's top above the bottom of the card. */
export const CHIP_TOP = 0.58;

/**
 * A network card for a server's back wall (OCP NIC 3.0, small form factor): two SFP28 ports at the back,
 * one controller, and the edge connector at the front.
 */
export function networkCard(m: Mesh) {
  const [back, front] = [-DEPTH / 2, DEPTH / 2];
  m.box([0, 0, 0], [7.6, 0.16, DEPTH], 'board', { round: 0.2 });
  m.box([0, -0.4, back - 0.1], [7.9, 1.75, 0.12], 'bright');
  portCage(m, back);
  for (const side of [-1, 1]) {
    range(5).forEach((i) => m.box([side * 2.7, 0.16, CHIP_Z - 1.1 + i * 0.6], [0.6, 0.24, 0.4], i % 2 ? 'chip' : 'bright', { gap: 0.5 }));
    range(3).forEach((i) => m.cylinder([side * 3.3, 0.16, CHIP_Z - 0.6 + i * 0.8], 0.22, 0.5, i % 3 ? 'plastic' : 'bright', { sides: 14, gap: 0.5 }));
    m.screw([side * 3.35, 0.16, back + 0.6], 0.24);
    m.screw([side * 3.35, 0.16, front - 1.7], 0.24);
  }

  m.box([0, 0.16, CHIP_Z], [2.9, 0.12, 2.9], 'board', { round: 0.1 });
  m.box([0, 0.28, CHIP_Z], [2.5, 0.3, 2.5], 'chip', { round: 0.1 });
  const letters = 0.62;
  m.text('ENTRA', [-Mesh.textWidth('ENTRA', letters) / 2, 0.59, CHIP_Z - letters / 2], letters);
  m.cylinder([-1, CHIP_TOP, CHIP_Z - 0.95], 0.08, 0.01, 'bright', { sides: 10, gap: 0.3 });

  range(9).forEach((i) => {
    const x = -0.96 + i * 0.24;
    m.trace([[x, back + CAGE.depth - CAGE.sticksOut], [x, CHIP_Z - 1.5]], TRACE_Y, 0.24, i * 0.7);
    m.trace([[x, CHIP_Z + 1.5], [x, front - 0.8]], TRACE_Y, 0.24, i * 0.7);
  });
  contacts(m, front);
  m.light([3.3, 0.5, front - 0.9]);
}

function portCage(m: Mesh, back: number) {
  const { width, height, depth, pitch, sticksOut } = CAGE;
  const [top, z] = [0.16 + height, back - sticksOut + depth / 2];
  m.box([0, 0.16, z], [width, height, depth], 'bright');
  m.line([0, top + 0.01, z - depth / 2], [0, top + 0.01, z + depth / 2], { gap: 1 });
  for (const side of [-1, 1]) {
    const x = (side * pitch) / 2;
    range(5).forEach((k) => m.line([x - 0.55, top + 0.01, z - 1.9 + k * 0.85], [x + 0.55, top + 0.01, z - 1.9 + k * 0.85], { gap: 0.8 }));
    m.box([x, 0.26, z - depth / 2 - 0.02], [1.2, 0.85, 0.06], 'chip');
  }
}

/** Gold contacts in four groups, with a key slot between two groups. */
function contacts(m: Mesh, front: number) {
  const [pitch, slot] = [0.24, 0.23];
  const total = CONTACT_GROUPS.reduce((sum, n) => sum + n * pitch, slot * (CONTACT_GROUPS.length - 1));
  let x = (pitch - total) / 2;
  for (const count of CONTACT_GROUPS) {
    range(count).forEach((i) => m.box([x + i * pitch, 0.02, front - 0.05], [0.14, 0.16, 0.8], 'gold', { gap: pitch }));
    x += count * pitch + slot;
  }
}

/** The small cooler on the controller. */
export function networkCooler(m: Mesh) {
  m.box([0, 0, 0], [3.4, 0.22, 3.4], 'steel');
  range(10).forEach((i) => m.box([-1.6 + i * 0.355, 0.22, 0], [0.09, 1.1, 3.4], 'steel', { gap: 0.355 }));
  for (const side of [-1, 1]) m.cylinder([side * 1.5, 0.22, side * 1.5], 0.16, 1.25, 'bright', { sides: 12, gap: 0.5 });
}
export const COOLER_Z = CHIP_Z;

/** Six figures that stand for one group of users. Not hardware: the animation moves them. */
export function userGroup(m: Mesh) {
  range(6).forEach((i) => {
    const [x, z] = [((i % 3) - 1) * 0.42, Math.floor(i / 3) * 0.46 - 0.23];
    m.cylinder([x, 0, z], 0.15, 0.42, 'bright', { sides: 12, gap: 0.3 });
    m.cylinder([x, 0.45, z], 0.12, 0.2, 'bright', { sides: 12, gap: 0.3 });
  });
}
