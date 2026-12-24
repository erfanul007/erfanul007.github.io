import { roundedRectangle, type Mesh } from '../mesh';
import { random, range, TURN, type Vec2, type Vec3 } from '../math';
import { fanBlade } from './fan';

// The size of a dual-slot workstation card such as the NVIDIA RTX A5000, 112 x 267 mm with its connector and bracket.
// https://www.nvidia.com/content/dam/en-zz/Solutions/products/workstations/nvidia-rtx-a5000-datasheet.pdf

// The graphics chip is 26.8 x 23.4 mm: https://www.instructables.com/Nvidia-PNY-RTX-A5000-Teardown-With-Important-Sizes

const HOLE = 4.15;
const FAN_Z = 7.8;
/** The status light shines through the cover, and the board has it too. */
export const LIGHT = { x: 4.6, z: 12.4, onBoard: 0.5, onCover: 3.8 };
const BOARD_TOP = 0.18;
const TRACE_Y = BOARD_TOP + 0.015;
const CHIP_Z = -3.6;
/** Where the cooler sits along the card, over the graphics chip. */
export const COOLER_Z = -5.2;
/** Top of the graphics chip, in the card's own coordinates. */
export const GRAPHICS_CHIP: Vec3 = [0, 0.54, CHIP_Z];

/** The three controllers that carry the names of the assistant's parts. */
export const NAMED_CHIPS = {
  FASTAPI: { at: [-2.1, 4.2], width: 3.6 },
  CREWAI: { at: [2.2, 4.2], width: 3.2 },
  NEO4J: { at: [0, 8.4], width: 3 },
} as const;

/** The bare board: the graphics chip with its memory, the power stages and three named controllers. */
export function graphicsCard(m: Mesh) {
  m.box([0, 0, 0], [10.6, BOARD_TOP, 25.8], 'board', { round: 0.3 });
  m.box([0, -0.3, -13], [11, 3.6, 0.14], 'bright');
  for (const x of [-3.6, -1.2, 1.2]) m.box([x, 0.5, -13.12], [1.7, 0.7, 0.1], 'chip');
  range(48).forEach((i) => m.box([5.55, 0.02, -11 + i * 0.24], [0.7, 0.14, 0.15], 'gold', { gap: 0.24 }));
  graphicsChip(m);
  powerStages(m);
  Object.entries(NAMED_CHIPS).forEach(([name, { at, width }]) => namedChip(m, name, [...at], width));
  traces(m);
  const next = random(11);
  range(60).forEach(() => {
    const [x, z] = [-4.8 + next() * 9.6, 1.8 + next() * 10.6];
    if (Math.abs(x) < 4.3 && z < 10) return;
    m.box([x, BOARD_TOP, z], [0.2, 0.1, 0.3], next() > 0.5 ? 'copper' : 'chip', { gap: 0.3 });
  });
  range(14).forEach((i) => m.cylinder([-4.2 + (i % 7) * 1.2, BOARD_TOP, 10.7 + Math.floor(i / 7) * 1.1], 0.4, 0.95, i % 5 === 1 ? 'copper' : 'plastic', { sides: 16 }));
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.screw([a * 2.45, BOARD_TOP, CHIP_Z + b * 2.45], 0.2);
  m.light([LIGHT.x, LIGHT.onBoard, LIGHT.z]);
}

function graphicsChip(m: Mesh) {
  m.box([0, BOARD_TOP, CHIP_Z], [4.2, 0.2, 4.2], 'board', { round: 0.1 });
  m.box([0, 0.38, CHIP_Z], [2.34, GRAPHICS_CHIP[1] - 0.38, 2.68], 'silicon');
  range(6).forEach((i) => m.outline([[-1, -1.1], [1, -1.1], [1, -0.82], [-1, -0.82]].map(([x, z]): Vec2 => [x, CHIP_Z + z + i * 0.38]), 0.545, { gap: 0.28 }));
  range(24).forEach((i) => {
    const [side, along] = [i % 2 ? 1 : -1, -1.7 + (i >> 2) * 0.68];
    const at: Vec3 = i % 4 > 1 ? [side * 1.85, 0.38, CHIP_Z + along] : [along, 0.38, CHIP_Z + side * 1.85];
    m.box(at, [0.2, 0.08, 0.2], i % 3 ? 'copper' : 'gold', { gap: 0.25 });
  });
  // Memory stands around the chip on every side but the one with the display ports.
  for (const side of [-1, 1]) range(4).forEach((i) => memoryChip(m, [side * 3.6, CHIP_Z - 2.45 + i * 1.6]));
  range(4).forEach((i) => memoryChip(m, [-2.4 + i * 1.6, CHIP_Z + 3.4]));
}

function memoryChip(m: Mesh, [x, z]: Vec2) {
  m.box([x, BOARD_TOP, z], [1.2, 0.11, 1.4], 'chip', { gap: 0.9 });
  range(2).forEach((i) => m.line([x - 0.35, 0.295, z - 0.3 + i * 0.3], [x + 0.35, 0.295, z - 0.3 + i * 0.3], { gap: 0.3 }));
}

/** Coils and switches that feed the graphics chip. */
function powerStages(m: Mesh) {
  range(7).forEach((i) => {
    const x = -3.9 + i * 1.3;
    m.box([x, BOARD_TOP, -11.4], [1, 0.85, 1], 'steel', { round: 0.1 });
    m.cylinder([x, BOARD_TOP + 0.85, -11.4], 0.28, 0.01, 'copper', { sides: 14, gap: 0.4 });
    m.box([x, BOARD_TOP, -10.3], [0.9, 0.14, 0.6], 'chip', { gap: 0.6 });
  });
}

function namedChip(m: Mesh, name: string, [x, z]: Vec2, width: number) {
  const height = (width * 0.74 * 4) / (name.length * 3 - 1);
  m.box([x, BOARD_TOP, z], [width, 0.3, 2.2], 'chip');
  m.text(name, [x - width * 0.37, 0.49, z - height / 2], height);
  m.cylinder([x - width / 2 + 0.3, 0.48, z - 0.8], 0.1, 0.01, 'bright', { sides: 10, gap: 0.3 });
  range(Math.floor(width / 0.3)).forEach((i) => {
    for (const side of [-1, 1]) m.box([x - width / 2 + 0.2 + i * 0.3, BOARD_TOP, z + side * 1.2], [0.12, 0.08, 0.25], 'gold', { gap: 0.3 });
  });
}

function traces(m: Mesh) {
  const bundle = (points: Vec2[], count: number, [dx, dz]: Vec2) =>
    range(count).forEach((i) => m.trace(points.map(([x, z]): Vec2 => [x + dx * i, z + dz * i]), TRACE_Y, Math.hypot(dx, dz), i * 0.7));
  bundle([[-3.2, 3], [-3.2, 1.5], [-1.6, 0.6], [-1.6, -1.5]], 5, [0.2, 0]);
  bundle([[1.2, 3], [1.2, 1.4], [0.8, 0.8], [0.8, -1.5]], 5, [0.2, 0]);
  bundle([[-1.2, 7.2], [-1.2, 6.3], [-2.4, 5.6]], 6, [0.2, 0]);
  bundle([[0.4, 7.2], [0.4, 6.3], [1.6, 5.6]], 6, [0.2, 0]);
  bundle([[-1, -5.8], [-1, -9.8]], 11, [0.2, 0]);
  bundle([[-0.12, 3.6], [0.6, 3.6]], 6, [0, 0.22]);
}

export function backPlate(m: Mesh) {
  m.box([0, 0, 0], [10.6, 0.16, 25.8], 'steel', { round: 0.4 });
}

/** The copper plate that takes the heat off the chip and its memory. */
export function copperPlate(m: Mesh) {
  m.box([0, 0, 1.6], [5.4, 0.3, 5.4], 'copper', { round: 0.2 });
  m.box([0, 0.3, 0], [9.6, 0.4, 14.8], 'copper', { round: 0.7 });
  m.outline(roundedRectangle(0, 0, 8.6, 13.8, 0.5), 0.71, { gap: 0.5 });
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.screw([a * 4.2, 0.7, b * 6.8], 0.3);
}

export function coolingFins(m: Mesh) {
  m.box([0, 0, 0], [9.4, 0.1, 14.6], 'bright');
  range(37).forEach((i) => m.box([-4.6 + i * 0.2556, 0.1, 0], [0.05, 2.2, 14.6], 'bright', { gap: 0.2556 }));
  for (const z of [-4.6, 0, 4.6]) m.tube([[-5, 0.9, z], [5, 0.9, z]], 0.27, 'copper');
}

export function graphicsCover(m: Mesh) {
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
  // The card's name stands on its long side.
  m.placed(([x, y, z]) => [z, y, -x], () => {
    m.upright([0, 0, 5.42], () => {
      m.text('GRAPH RAG', [-11.6, 0, -2.6], 1.3);
      m.text('LOCAL', [5.6, 0, -2], 0.5);
    });
  });
  for (const x of [-4.7, 4.7]) for (const z of [12.4, 3.2, -12.4]) m.screw([x, 3.75, z], 0.24);
  m.light([LIGHT.x, LIGHT.onCover, LIGHT.z]);
}

/** The blower wheel under the round hole. The origin is its axis. */
export function blower(m: Mesh) {
  m.cylinder([0, 0, 0], 3.75, 0.1, 'plastic', { sides: 48 });
  m.cylinder([0, 0.1, 0], 1.5, 2.3, 'plastic', { sides: 36 });
  m.cylinder([0, 2.4, 0], 1.1, 0.04, 'bright', { sides: 32 });
  range(38).forEach((i) => fanBlade(m, { from: 2.5, to: 3.8, angle: (i / 38) * TURN, sweep: 0.3, lean: 0, bottom: 0.1, top: 2.6, gap: 0.5 }));
}
export const BLOWER_AT: Vec3 = [0, 0.6, FAN_Z];
