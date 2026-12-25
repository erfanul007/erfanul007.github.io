import type { Mesh } from '../mesh';
import type { Vec2 } from '../math';
import type { Glass } from '../renderer';

// A Pixel 8a is 72.7 x 152.1 x 8.9 mm: https://support.google.com/pixelphone/answer/7158570

export const PHONE: Vec2 = [7.27, 15.21];
const [WIDTH, DEPTH] = PHONE;
const HEIGHT = 0.89;
export const PHONE_GLASS: Glass = { middle: [0, HEIGHT + 0.06, 0], size: [6.68, 14.68], round: 0.95 };

/** A phone on its back, with its top away from the visitor. */
export function phone(m: Mesh) {
  m.box([0, 0, 0], [WIDTH, HEIGHT, DEPTH], 'steel', { round: 1.1 });
  m.box([0, HEIGHT, 0], [6.8, 0.03, 14.8], 'chip', { round: 0.95 });
  m.box([WIDTH / 2, 0.3, -2.4], [0.1, 0.24, 1.6], 'bright', { gap: 0.6 });
  m.box([-WIDTH / 2, 0.3, -3.2], [0.1, 0.24, 1], 'bright', { gap: 0.6 });
}
