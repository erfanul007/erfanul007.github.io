import { hexagon, Mesh } from '../mesh';
import { range, type Vec3 } from '../math';

// A 3.5-inch drive is 101.6 x 26.1 x 147 mm (SFF-8301): https://members.snia.org/document/dl/25862

/** Top of a drive, and its status light, in the drive's own coordinates. */
export const DRIVE_TOP = 2.43;
export const DRIVE_LIGHT: Vec3 = [3, 1.9, 0.12];

/** A drive in its hot-swap carrier. The origin is the middle of the carrier's front, at the bottom. */
export function drive(m: Mesh) {
  m.box([0, 0, -7.6], [10.16, 2.4, 13.6], 'steel');
  m.box([0, 2.4, -7.6], [8.6, 0.03, 11.6], 'bright', { round: 0.5 });
  for (const side of [-1, 1]) for (const z of [-2.3, -7.6, -12.9]) m.screw([side * 3.85, DRIVE_TOP, z], 0.22);
  carrierFront(m);
  m.light(DRIVE_LIGHT, 0.3);
}

/** The label on top of a customer's drive. It shows once the drive is out. */
export const customerName = (customer: number) => (m: Mesh) => {
  const words = `CUSTOMER ${customer + 1}`;
  m.box([0, DRIVE_TOP, -3.1], [6.9, 0.03, 1.5], 'chip', { round: 0.15 });
  m.text(words, [-Mesh.textWidth(words, 0.85) / 2, DRIVE_TOP + 0.05, -3.5], 0.85);
};

export function carrierFront(m: Mesh) {
  m.box([0, -0.05, -0.4], [10.4, 2.6, 0.9], 'plastic', { round: 0.15 });
  m.upright([0, 0, 0.06], () =>
    range(15).forEach((i) =>
      range(3).forEach((j) => m.outline(hexagon(-4.5 + i * 0.5 + (j % 2) * 0.25, -0.55 - j * 0.55, 0.2), 0, { gap: 0.34 })),
    ),
  );
  m.box([4.1, 0.3, 0.2], [1.4, 1.9, 0.3], 'bright', { round: 0.1 });
  m.line([3.6, 0.7, 0.36], [4.6, 0.7, 0.36], { gap: 0.4, facing: [0, 0, 1] });
}
