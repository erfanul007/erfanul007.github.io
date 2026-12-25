import type { Material } from '../look';
import { LINE, Mesh } from '../mesh';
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
export const CORD_COUNT = CORDS.length;
/** The cords in the order of their panel ports, from the left. */
const FROM_LEFT = range(CORD_COUNT).sort((a, b) => CORDS[a][0] - CORDS[b][0]);
/** The two cords of a skill row stand side by side. */
export const cordsOf = (row: number) => FROM_LEFT.slice(row * 2, row * 2 + 2);

/** What the label strip says above each pair of cords. */
export const PANEL_LABELS = ['.NET', 'PYTHON', 'REACT', 'RABBITMQ', 'LLMS', 'POSTGRESQL', 'AZURE'];

/** The cords that carry letters at the safety stop. */
export const LETTER_CORDS = { event: 3, email: 0, notice: 8 };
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

export const patchPanel = (m: Mesh) => portRow(m, PANEL);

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
export const cord = (k: number) => (m: Mesh) => {
  const [panel, onSwitch, color] = CORDS[k];
  m.tube(range(15).map((i) => cordAt(k, i / 14)), 0.26, color);
  for (const [x, y] of [[portX(panel), PANEL.port], [portX(onSwitch), SWITCH.port]]) m.box([x, y - 0.55, 33.8], [1.1, 0.95, 0.8], color === 'plastic' ? 'bright' : color, { gap: 1 });
};

/** How far a cord leans forward when its upper plug is out, in radians. */
const LEANS = 0.24;
/** Where a cord turns when its upper plug comes out: at the plug in the switch. */
const FOOT = { y: SWITCH.port, z: 33.8 };

/** Where a cord is when its upper plug is `out`, 0 to 1, and where that plug is then. */
export function cordOut(k: number, out: number): { at: Vec3; angle: number; plug: Vec3 } {
  const angle = LEANS * out;
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const height = PANEL.port - FOOT.y;
  return {
    angle,
    at: [0, FOOT.y * (1 - c) + FOOT.z * s, FOOT.z * (1 - c) - FOOT.y * s],
    plug: [portX(CORDS[k][0]), FOOT.y + height * c, FOOT.z + height * s + 0.8],
  };
}

const PLATE = { width: 4.7, height: 0.95, front: 33.32 };
/** The engraved plate above the two ports of a skill row. */
export const panelLabel = (row: number) => (m: Mesh) => {
  const [left, right] = cordsOf(row).map((k) => portX(CORDS[k][0]));
  const [x, y] = [(left + right) / 2, PANEL.port + 1.1];
  m.box([x, y, PLATE.front - 0.06], [PLATE.width, PLATE.height, 0.12], 'chip', { gap: 1 });
  const height = Math.min(0.56, (PLATE.width - 0.4) / Mesh.textWidth(PANEL_LABELS[row], 1));
  m.upright([x - Mesh.textWidth(PANEL_LABELS[row], height) / 2, y + (PLATE.height + height) / 2, PLATE.front + 0.01], () => m.text(PANEL_LABELS[row], [0, 0, 0], height));
};

/** An event or a copy of it, drawn as a letter. Not hardware: the animation moves it. */
export function letter(m: Mesh) {
  m.box([0, -0.7, 0], [2.1, 1.4, 0.1], 'paper');
  for (const side of [-1, 1]) m.line([side, 0.65, 0.07], [0, -0.1, 0.07], { facing: [0, 0, 1], kind: LINE.printed });
}
