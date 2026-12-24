import { Mesh } from '../mesh';
import { range, TURN, type Vec3 } from '../math';
import { fanBlade } from './fan';

// The size of a dual-slot workstation card such as the NVIDIA RTX A5000, 112 x 267 mm with its connector and bracket.
// https://www.nvidia.com/content/dam/en-zz/Solutions/products/workstations/nvidia-rtx-a5000-datasheet.pdf

const HOLE = 4.15;
const FAN_Z = 7.8;

/** A dual-slot graphics card lying flat, closed. The stop that opens it adds its inner layers. */
export function graphicsCard(m: Mesh) {
  m.box([0, 0, 0], [10.6, 0.18, 25.8], 'board', { round: 0.3 });
  m.box([0, -0.5, 0], [10.6, 0.16, 25.8], 'steel', { round: 0.4 });
  m.box([0, -0.3, -13], [11, 3.6, 0.14], 'bright');
  range(48).forEach((i) => m.box([5.55, 0.02, -11 + i * 0.24], [0.7, 0.14, 0.15], 'gold', { gap: 0.24 }));
  cover(m);
  m.light([4.6, 3.8, 12.4]);
}

function cover(m: Mesh) {
  m.ring([0, 3.3, FAN_Z], [10.8, 0.45, 10.4], HOLE, 'plastic');
  for (const radius of [HOLE + 0.02, 4.5]) {
    const circle = range(56).map((i): [number, number] => [radius * Math.cos((i / 56) * TURN), FAN_Z + radius * Math.sin((i / 56) * TURN)]);
    m.outline(circle, 3.78, { gap: 0.35 });
  }
  for (const side of [-1, 1]) {
    m.box([side * 4.55, 3.3, -5.2], [1.7, 0.45, 15.6], 'plastic');
    m.box([side * 5.32, 0.3, 0], [0.16, 3, 26], 'plastic');
    range(5).forEach((i) => m.line([side * 5.41, 0.9, -12 + i * 0.5], [side * 5.41, 2.7, -11 + i * 0.5], { gap: 0.5, facing: [side, 0, 0] }));
    m.line([side * 4.55, 3.76, -12.4], [side * 4.55, 3.76, 2], { gap: 1 });
  }
  m.box([0, 3.3, -5.2], [7.6, 0.3, 15.6], 'chip');
  [-12.4, -7.4, -2.4, 2].forEach((z, i) => m.box([0, 3.3, z], [7.6, 0.45, i % 3 ? 0.5 : 1.2], 'plastic'));
  m.box([0, 0.3, 12.95], [10.8, 3.45, 0.14], 'plastic');
  m.text('GPU 01', [-3.4, 3.77, -12.7], 0.6);
  for (const x of [-4.7, 4.7]) for (const z of [12.4, 3.2, -12.4]) m.screw([x, 3.75, z], 0.24);
}

/** The blower wheel under the round hole. The origin is its axis. */
export function blower(m: Mesh) {
  m.cylinder([0, 0, 0], 3.75, 0.1, 'plastic', { sides: 48 });
  m.cylinder([0, 0.1, 0], 1.5, 2.3, 'plastic', { sides: 36 });
  m.cylinder([0, 2.4, 0], 1.1, 0.04, 'bright', { sides: 32 });
  range(38).forEach((i) => fanBlade(m, { from: 2.5, to: 3.8, angle: (i / 38) * TURN, sweep: 0.3, lean: 0, bottom: 0.1, top: 2.6, gap: 0.5 }));
}
export const BLOWER_AT: Vec3 = [0, 0.6, FAN_Z];
