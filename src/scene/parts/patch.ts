import type { Material } from '../look';
import type { Mesh } from '../mesh';
import { ease, mix, range, type Vec3 } from '../math';
import { SLOT } from './units';

const PORTS = 16;
const PANEL = { y: SLOT.patchPanel, port: SLOT.patchPanel + 2.1 };
const SWITCH = { y: SLOT.switch, port: SLOT.switch + 2.1 };

const portX = (i: number) => -19 + i * 2.52 + (i > 7 ? 0.5 : 0);

/** Which panel port goes to which switch port, and the cord's colour. */
const CORDS: [panel: number, onSwitch: number, color: Material][] = [
  [0, 0, 'copper'], [1, 1, 'bright'], [2, 2, 'bright'], [4, 3, 'copper'], [5, 5, 'plastic'], [7, 7, 'bright'], [8, 8, 'copper'],
  [9, 10, 'bright'], [11, 11, 'plastic'], [12, 12, 'copper'], [14, 13, 'bright'], [15, 15, 'copper'], [6, 6, 'plastic'], [10, 9, 'bright'],
];

/** A patch panel above a network switch, one unit each. */
export function patchAndSwitch(m: Mesh) {
  for (const { y, port } of [PANEL, SWITCH]) {
    m.box([0, y, 12], [44, 4.35, 40], 'steel');
    m.box([0, y, 32.8], [47.6, 4.35, 0.8], 'plastic');
    range(PORTS).forEach((i) => {
      const x = portX(i);
      m.box([x, port - 0.9, 33.3], [2, 1.8, 0.3], 'steel', { gap: 1.4 });
      m.box([x, port - 0.6, 33.46], [1.3, 1.05, 0.1], 'chip', { gap: 1 });
      if (port === PANEL.port) m.line([x - 0.5, port + 1.25, 33.22], [x + 0.5, port + 1.25, 33.22], { gap: 1, facing: [0, 0, 1] });
    });
    for (const side of [-1, 1]) for (const dy of [0.5, 3.6]) m.upright([side * 23, y + dy, 33.2], () => m.screw([0, 0, 0], 0.34));
  }
  range(12).forEach((i) => m.light([portX((i * 5) % PORTS), i % 2 ? SWITCH.port + 1.35 : SWITCH.port - 1.55, 33.3], i / 9));
}

/** The short cords between the two. */
export function patchCords(m: Mesh) {
  CORDS.forEach(([panel, onSwitch, color], k) => {
    const [from, to]: Vec3[] = [[portX(panel), PANEL.port, 33.2], [portX(onSwitch), SWITCH.port, 33.2]];
    const points = range(15).map((i): Vec3 => {
      const t = i / 14;
      const sag = 4 * t * (1 - t);
      return [mix(from[0], to[0], ease(t)) + sag * 0.5 * (k % 2 ? 1 : -1), mix(from[1], to[1], t) - sag * 0.9, 33.5 + sag * (2 + (k % 3) * 0.4)];
    });
    m.tube(points, 0.26, color);
    for (const end of [from, to]) m.box([end[0], end[1] - 0.55, 33.8], [1.1, 0.95, 0.8], color === 'plastic' ? 'bright' : color, { gap: 1 });
  });
}
