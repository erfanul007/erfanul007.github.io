import type { Mesh } from '../mesh';
import type { Vec2, Vec3 } from '../math';

const [WIDTH, HEIGHT, DEPTH] = [7.2, 0.78, 15.2];
/** The glass, in the phone's own coordinates. */
export const PHONE_GLASS: { middle: Vec3; size: Vec2; round: number } = { middle: [0, HEIGHT + 0.06, 0], size: [6.68, 14.68], round: 0.95 };

/** A phone on its back, with its top away from the visitor. */
export function phone(m: Mesh) {
  m.box([0, 0, 0], [WIDTH, HEIGHT, DEPTH], 'steel', { round: 1.1 });
  m.box([0, HEIGHT, 0], [6.8, 0.03, 14.8], 'chip', { round: 0.95 });
  m.box([WIDTH / 2, 0.3, -2.4], [0.1, 0.24, 1.6], 'bright', { gap: 0.6 });
  m.box([-WIDTH / 2, 0.3, -3.2], [0.1, 0.24, 1], 'bright', { gap: 0.6 });
}
