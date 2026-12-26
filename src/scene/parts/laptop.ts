import { Mesh } from '../mesh';
import type { Vec2, Vec3 } from '../math';
import type { Glass } from '../renderer';

// A 14-inch laptop is about 31 x 22 cm, and 1.55 cm high when closed: https://support.apple.com/en-us/121552

export const LAPTOP: Vec2 = [31, 22];
const [WIDTH, DEPTH] = LAPTOP;
const BASE = 1;
const LID = 0.5;
const KEY = 1.86;
/** One row of keys: distance from the middle, the width of each key, and how deep the row is. */
const KEYS: [z: number, widths: number[], depth: number][] = [
  [-8.2, Array(15).fill(1), 1.1],
  [-6.7, [...Array(13).fill(1), 2], 1.62],
  [-5, [1.5, ...Array(12).fill(1), 1.5], 1.62],
  [-3.3, [1.8, ...Array(11).fill(1), 2.2], 1.62],
  [-1.6, [2.4, ...Array(10).fill(1), 2.6], 1.62],
  [0.2, [1, 1, 1, 1.3, 5.4, 1.3, 1, 1, 1, 1], 1.62],
];

/** The left side of a 14-inch MacBook Pro, from the hinge: charging, two USB-C ports and headphones. Distance from the middle, and width. */
const PORTS = [[-8.6, 1.7], [-6.3, 0.9], [-4.7, 0.9], [-3, 0.4]];
/** The orange cable is in the first USB-C port, because the charging port carries no data. */
export const CABLE_PORT: Vec3 = [-WIDTH / 2, BASE / 2, PORTS[1][0]];

/** Where the lid turns, from the middle of the base. */
export const HINGE: Vec3 = [0, BASE + 0.05, -DEPTH / 2];
/** The glass on the inside of the lid, in the lid's own coordinates. The closed lid lies on its face, so the page is turned around. */
export const GLASS: Glass = { middle: [0, -0.14, 11.125], size: [28.4, -18.15], round: 0.25 };

export function laptopBase(m: Mesh) {
  m.box([0, 0, 0], [WIDTH, BASE, DEPTH], 'steel', { round: 1.2 });
  m.box([0, BASE - 0.06, -3.6], [28.4, 0.08, 10.6], 'plastic', { round: 0.5, gap: 3 });
  for (const [z, widths, depth] of KEYS) {
    let x = (-KEY * 15) / 2;
    for (const share of widths) {
      const width = share * KEY;
      m.box([x + width / 2, BASE + 0.02, z], [width - 0.22, 0.16, depth - 0.2], 'chip', { round: 0.16, gap: 0.9 });
      x += width;
    }
  }
  m.box([0, BASE - 0.04, 6.3], [11, 0.06, 7], 'steel', { round: 0.5, gap: 3 });
  for (const [z, width] of PORTS) m.box([-WIDTH / 2, 0.33, z], [0.06, 0.34, width], 'chip', { round: 0.02, gap: 0.8 });
  for (const side of [-1, 1]) m.box([side * 9, 0.5, -DEPTH / 2 - 0.1], [6, 0.65, 0.8], 'plastic', { round: 0.2, gap: 1 });
}

/** The lid lies on its face when it is closed. Its hinge is at the origin. */
export function laptopLid(m: Mesh) {
  m.box([0, 0, 10.8], [WIDTH, LID, 21.6], 'steel', { round: 1.2 });
  m.box([0, -0.05, 10.9], [30, 0.06, 20.4], 'plastic', { round: 0.7, gap: 3 });
  m.box([0, -0.1, 11.1], [28.6, 0.06, 18.4], 'chip', { round: 0.2, gap: 3 });
  m.cylinder([0, -0.12, 20.9], 0.16, 0.02, 'bright', { sides: 12, gap: 0.4 });
  m.text('ERFANUL', [-Mesh.textWidth('ERFANUL', 1.7) / 2, LID + 0.02, 9], 1.7);
}
