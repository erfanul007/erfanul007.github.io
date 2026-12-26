import type { Mesh } from '../mesh';
import { range, TURN, type Vec3 } from '../math';

// 60 x 60 x 38 mm: https://www.mechatronics.com/pdf/MS6038-S.pdf. The frame's mounting flange adds the rest.

export const FAN_AXIS = 3.8;
const FAN_DEPTH = 3.8;

/** The square frame of a server fan, standing upright. */
export function fanFrame(m: Mesh) {
  m.upright([0, FAN_AXIS, 0], () => {
    m.ring([0, -FAN_DEPTH / 2, 0], [6.6, FAN_DEPTH, 7.6], 2.95, 'plastic');
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.screw([x * 2.8, FAN_DEPTH / 2, z * 3.3], 0.28);
    range(3).forEach((i) => {
      const angle = (i * TURN) / 3 + 0.3;
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      m.line([c * 0.9, -1.2, s * 0.9], [c * 3.05, -1.2, s * 3.05], { gap: 1 });
    });
  });
}

/** The hub and nine blades. The origin is the axis, so it can spin. */
export function fanBlades(m: Mesh) {
  m.upright([0, 0, 0], () => {
    m.cylinder([0, -0.9, 0], 1.15, 1.9, 'plastic', { sides: 28 });
    m.cylinder([0, 1, 0], 0.8, 0.02, 'bright');
    range(9).forEach((i) => fanBlade(m, { from: 1.1, to: 2.9, angle: (i / 9) * TURN, sweep: 0.5, lean: 0.62, bottom: -0.7, top: 0.8 }));
  });
}

type Blade = { from: number; to: number; angle: number; sweep: number; lean: number; bottom: number; top: number; gap?: number };

/** One curved blade between two radii. */
export function fanBlade(m: Mesh, { from, to, angle, sweep, lean, bottom, top, gap = 1 }: Blade) {
  const STEPS = 5;
  const ribs = range(STEPS + 1).map((i) => {
    const t = i / STEPS;
    const radius = from + (to - from) * t;
    const low = angle + sweep * t * t;
    const at = (a: number, y: number): Vec3 => [radius * Math.cos(a), y, radius * Math.sin(a)];
    return [at(low, bottom), at(low + lean, top)];
  });
  ribs.slice(1).forEach((rib, i) => {
    const last = ribs[i];
    m.quad(last[0], rib[0], rib[1], last[1], 'plastic', [0.5, 0.5, 1, 1]);
    m.quad(last[0], last[1], rib[1], rib[0], 'plastic', [0.5, 1, 1, 0.5]);
    m.line(last[1], rib[1], { gap });
    m.line(last[0], rib[0], { gap });
  });
  m.line(ribs[STEPS][0], ribs[STEPS][1], { gap });
  m.line(ribs[0][0], ribs[0][1], { gap });
}
