import type { Material } from '../look';
import { LINE, type Mesh } from '../mesh';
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

/** The cords that carry letters at the safety stop. */
const LETTER_CORDS = { event: 3, email: 0, notice: 8 };
export type Letter = keyof typeof LETTER_CORDS;

/** The switch's own status light, beside its last port. */
export const SWITCH_LIGHT: Vec3 = [21.3, SWITCH.port, 33.3];

/** A box one unit high with a row of ports. */
function portRow(m: Mesh, { y, port }: typeof PANEL) {
  m.box([0, y, 12], [44, 4.35, 40], 'steel');
  m.box([0, y, 32.8], [47.6, 4.35, 0.8], 'plastic');
  range(PORTS).forEach((i) => {
    m.box([portX(i), port - 0.9, 33.3], [2, 1.8, 0.3], 'steel', { gap: 1.4 });
    m.box([portX(i), port - 0.6, 33.46], [1.3, 1.05, 0.1], 'chip', { gap: 1 });
  });
  for (const side of [-1, 1]) for (const dy of [0.5, 3.6]) m.upright([side * 23, y + dy, 33.2], () => m.screw([0, 0, 0], 0.34));
}

export function patchPanel(m: Mesh) {
  portRow(m, PANEL);
  range(PORTS).forEach((i) => m.line([portX(i) - 0.5, PANEL.port + 1.25, 33.22], [portX(i) + 0.5, PANEL.port + 1.25, 33.22], { gap: 1, facing: [0, 0, 1] }));
}

export function networkSwitch(m: Mesh) {
  portRow(m, SWITCH);
  range(12).forEach((i) => m.light([portX((i * 5) % PORTS), i % 2 ? SWITCH.port + 1.35 : SWITCH.port - 1.55, 33.3], i / 9));
  m.light(SWITCH_LIGHT);
}

/** A place on a cord, 0 at the panel and 1 at the switch. */
function cordAt(k: number, t: number): Vec3 {
  const [panel, onSwitch] = CORDS[k];
  const sag = 4 * t * (1 - t);
  return [mix(portX(panel), portX(onSwitch), ease(t)) + sag * 0.5 * (k % 2 ? 1 : -1), mix(PANEL.port, SWITCH.port, t) - sag * 0.9, 33.5 + sag * (2 + (k % 3) * 0.4)];
}
export const letterCordAt = (letter: Letter, t: number) => cordAt(LETTER_CORDS[letter], t);

/** One short cord from the panel to the switch. */
function cord(m: Mesh, k: number) {
  const [panel, onSwitch, color] = CORDS[k];
  m.tube(range(15).map((i) => cordAt(k, i / 14)), 0.26, color);
  for (const [x, y] of [[portX(panel), PANEL.port], [portX(onSwitch), SWITCH.port]]) m.box([x, y - 0.55, 33.8], [1.1, 0.95, 0.8], color === 'plastic' ? 'bright' : color, { gap: 1 });
}

export const eventCord = (m: Mesh) => cord(m, LETTER_CORDS.event);
export const emailCord = (m: Mesh) => cord(m, LETTER_CORDS.email);
export const noticeCord = (m: Mesh) => cord(m, LETTER_CORDS.notice);
/** All the other cords. */
export function patchCords(m: Mesh) {
  CORDS.forEach((_, k) => Object.values(LETTER_CORDS).includes(k) || cord(m, k));
}

/** An event or a copy of it, drawn as a letter. Not hardware: the animation moves it. */
export function letter(m: Mesh) {
  m.box([0, -0.7, 0], [2.1, 1.4, 0.1], 'paper');
  for (const side of [-1, 1]) m.line([side, 0.65, 0.07], [0, -0.1, 0.07], { facing: [0, 0, 1], kind: LINE.printed });
}
