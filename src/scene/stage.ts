import { CLOSING } from './chapters/closing';
import { DENTAL, groupMoved } from './chapters/dental';
import { EXPERIENCE } from './chapters/experience';
import { screwTurned } from './chapters/screwdrivers';
import { clamp, ease, mix, ramp, range, type Vec3 } from './math';
import { PLUG } from './parts/cable';
import { FAN_AXIS } from './parts/fan';
import { BLOWER_AT } from './parts/graphics-card';
import { memorySlot, SOCKET } from './parts/mainboard';
import { CHIP_TOP, COOLER_Z } from './parts/network-card';
import type { PartName } from './parts';
import { SLOT } from './parts/units';
import type { Item, Model } from './renderer';
import { timeIn } from './timeline';

type Four = 0 | 1 | 2 | 3;
/** A place that a pointer, the lead, the light or a button can go to. */
export type SpotName =
  | 'port' | 'power' | 'handle' | 'latch' | 'processor' | 'graphicsCard' | 'drives'
  | 'card' | 'cardLight' | 'cardCooler' | 'cardPorts' | 'cardEdge'
  | 'panelFront' | 'serverFront' | 'bladesFront'
  | `screw${Four}` | `group${number}`;
export type Spots = Partial<Record<SpotName, Vec3>>;

/** A spot exists only while its part is on the stage. */
export function spotIn(spots: Spots, name: SpotName): Vec3 {
  const at = spots[name];
  if (!at) throw new Error(`The spot "${name}" is used while its part is not on the stage.`);
  return at;
}

type Moment = {
  /** Screens scrolled. */
  position: number;
  /** A clock for the loops, in seconds. */
  seconds: number;
  /** How far the orange pointer pulls the server out as an invitation, in centimetres. */
  tug: number;
};
export type Stage = { items: Item[]; spots: Spots; /** Where the rack stands and how far it has faded. */ rack: { z: number; dim: number } };

type Style = Omit<Item, 'model' | 'name' | 'at'>;
type Add = (part: PartName, at: Vec3, style?: Style, name?: string) => void;

const FADED = 0.9;
const RACK_BACK = -95;
const LID_AT: Vec3 = [0, 8.85, -9.1];
const COVER_AT: Vec3 = [0, 8.85, 23.9];
const LID_HALF_DEPTH = 21.6;
const DRIVES = { columns: 4, rows: 3 };
const BOARD_AT: Vec3 = [0, 1, -10.6];
const CARD_AT: Vec3 = [1.6, 2.6, -26.9];
// On the network card: heights and places along it.
const PORTS_TOP = 1.26;
const BOARD_TOP = 0.16;
const PORTS_FROM = -6.9;
const EDGE_AT = 4;
const GRAPHICS_AT: Vec3 = [12.6, 3, -19];
const SCREW_AT: [number, number][] = [[-20.6, 13], [20.6, 13], [-20.6, -31], [20.6, -31]];

/** Places every part for one moment of the story. The same moment always gives the same picture. */
export function setStage(moment: Moment, models: ReadonlyMap<string, Model>): Stage {
  const items: Item[] = [];
  const spots: Spots = {};
  const add: Add = (part, at, style = {}, name = part) => {
    const model = models.get(part);
    // After a skip the story runs while the last parts are still being built.
    if (model) items.push({ model, name, at, ...style });
  };
  const state = stateAt(moment.position);

  const rack = placeRack(add, spots, state.pulled);
  placeCase(add, spots, state, moment.tug);
  if (state.lid > 0) {
    placeBoard(add, spots, state, moment.seconds);
    placeNetworkCard(add, spots, state);
    placeGraphicsCard(add, spots, state, moment.seconds);
  }
  return { items, spots, rack };
}

type State = ReturnType<typeof stateAt>;

/** The scroll position turned into how open, lifted or faded each thing is, 0 to 1. */
function stateAt(position: number) {
  const opening = timeIn('experience', position);
  const dental = timeIn('dental', position);
  const closing = timeIn('closing', position);
  const { pull, unscrew, lid, apart, together } = EXPERIENCE;
  const card = ramp(dental, ...DENTAL.lift) * (1 - ramp(dental, ...DENTAL.back));
  return {
    dental,
    pulled: ramp(opening, ...pull) * (1 - ramp(closing, ...CLOSING.push)),
    lid: ramp(opening, ...lid) * (1 - ramp(closing, ...CLOSING.lid)),
    apart: ramp(opening, ...apart) * (1 - ramp(opening, ...together)),
    screw: (i: number) => ease(screwTurned(i, opening, unscrew)) * (1 - ease(screwTurned(i, closing, CLOSING.tighten))),
    card,
    cooler: ramp(dental, ...DENTAL.coolerOff) * (1 - ramp(dental, ...DENTAL.coolerOn)),
    /** Everything but the subject of the stop fades back. */
    others: FADED * card,
  };
}

/** Lets parts leave one after another, `order` 0 first. */
const inTurn = (amount: number, order: number) => ease(clamp(amount * 1.5 - order * 0.5));

function placeRack(add: Add, spots: Spots, pulled: number) {
  const z = RACK_BACK * pulled;
  const dim = ramp(pulled, 0.45, 1);
  for (const part of ['rackFrame', 'screenUnit', 'patchAndSwitch', 'patchCords', 'bladeEnclosure'] as const) add(part, [0, 0, z], { dim });
  Object.assign(spots, {
    port: [PLUG[0], PLUG[1], PLUG[2] + z],
    panelFront: [-14, SLOT.patchPanel, 34 + z],
    serverFront: [0, 3.6, 34],
    bladesFront: [-8, SLOT.bladeEnclosure + 6, 34 + z],
  } satisfies Spots);
  return { z, dim };
}

function placeCase(add: Add, spots: Spots, { apart, lid, others, screw }: State, tug: number) {
  add('tray', [0, -7 * apart, tug], { dim: others });
  range(DRIVES.columns * DRIVES.rows).forEach((i) => {
    const [column, row] = [i % DRIVES.columns, Math.floor(i / DRIVES.columns)];
    const y = 0.5 + row * 2.78 + (row - 1) * 3.4 * apart;
    const z = 33 + (5 + column * 0.8) * inTurn(apart, column / 6) + tug;
    add('drive', [-16 + column * 10.7, y, z], { dim: others }, `drive${i}`);
  });

  const lidDim = Math.max(others, ramp(lid, 0.55, 1));
  const tilt = 0.5 * lid;
  const y = LID_AT[1] + 30 * lid;
  const z = LID_AT[2] - 46 * lid * lid + tug;
  add('lid', [0, y, z], { dim: lidDim, spin: ['x', -tilt] });
  add('frontCover', [0, COVER_AT[1] + 22 * lid, COVER_AT[2] + 30 * lid * lid + tug], { dim: lidDim, spin: ['x', tilt] });
  const [c, s] = [Math.cos(tilt), Math.sin(tilt)];
  spots.latch = [0, y + 0.7 * c + LID_HALF_DEPTH * s, z - 0.7 * s + LID_HALF_DEPTH * c];
  SCREW_AT.forEach(([x, z], i) => {
    const out = screw(i);
    const at: Vec3 = [x, 9.07 + 5.5 * out + 24 * lid, z + tug];
    add('thumbscrew', at, { spin: ['y', out * 14], dim: Math.max(others, ramp(lid, 0.4, 0.9)) }, `screw${i}`);
    spots[`screw${i as Four}`] = at;
  });
  Object.assign(spots, {
    power: [23.3, 8 - 7 * apart, 34 + tug],
    handle: [23.5, 4.4, 35 + tug],
    drives: [16, 6.5 + 3.4 * apart, 31 + 5 * apart],
  } satisfies Spots);
}

function placeBoard(add: Add, spots: Spots, { apart, others: dim }: State, seconds: number) {
  const [x, y, z] = [BOARD_AT[0], BOARD_AT[1] - 1.5 * apart, BOARD_AT[2]];
  const socket: Vec3 = [x + SOCKET[0], y + 0.52, z + SOCKET[1]];
  add('rails', [0, 0, 0], { dim });
  add('mainboard', [x, y, z], { dim });
  add('processor', socket, { dim });
  const coolerY = socket[1] + 0.54 + 11 * inTurn(apart, 0.4);
  add('processorCooler', [socket[0], coolerY, socket[2]], { dim });
  range(8).forEach((i) => {
    const lift = (6 + (i % 4) * 1.1) * inTurn(apart, i / 10);
    add('memory', [x + memorySlot(i), y + 0.5 + lift, socket[2]], { dim }, `memory${i}`);
  });
  range(6).forEach((i) => {
    const at: Vec3 = [-17.5 + i * 7, 0.6 + 9 * inTurn(apart, i / 9), 15];
    add('fanFrame', at, { dim }, `fan${i}`);
    add('fanBlades', [at[0], at[1] + FAN_AXIS, at[2]], { dim, spin: ['z', seconds * 4 + i] }, `fanBlades${i}`);
  });
  range(2).forEach((i) => add('powerSupply', [-16.8, 0.5 + i * 3.95 + i * 3.4 * apart, -23.2 - 9 * apart], { dim }, `powerSupply${i}`));
  spots.processor = [socket[0], coolerY + 6, socket[2]];
}

function placeNetworkCard(add: Add, spots: Spots, { apart, card, cooler, dental }: State) {
  const [x, y, z] = [CARD_AT[0], CARD_AT[1] + 9 * inTurn(apart, 0.2) + 25 * card, CARD_AT[2] - 3 * apart];
  const checked = ramp(dental, DENTAL.checked, DENTAL.checked + 0.06);
  const coolerAt: Vec3 = [x, y + CHIP_TOP + 5 * cooler, z + COOLER_Z];
  add('networkCard', [x, y, z], { checked });
  add('networkCooler', coolerAt, { dim: ramp(cooler, 0.35, 0.95) });
  if (cooler > 0) {
    range(8).forEach((i) => {
      const at = groupAt(i, groupMoved(i, dental));
      const spot: Vec3 = [x + at[0], y + at[1], z + at[2]];
      add('userGroup', spot, { scale: Math.max(0.02, cooler) * 0.62, glow: 0.85 * ramp(groupMoved(i, dental), 0.45, 0.6) }, `group${i}`);
      spots[`group${i}`] = spot;
    });
  }
  Object.assign(spots, {
    card: [x + 3.8, y + 0.1, z + 2.4],
    cardLight: [x + 3.3, y + 0.5, z + 4.85],
    cardCooler: [x, y + CHIP_TOP + 1.3 + 5 * cooler, z + COOLER_Z],
    cardPorts: [x - 1, y + 1.3, z - 4.2],
    cardEdge: [x - 1.6, y + 0.3, z + 5.6],
  } satisfies Spots);
}

/** Way of one group over the card: along the top of the ports, over the chip, and down to the edge connector. */
function groupAt(i: number, moved: number): Vec3 {
  const lane = ((i % 4) - 1.5) * 1.25;
  const row = i >> 2;
  const z = mix(PORTS_FROM, EDGE_AT, moved) - row * 0.95;
  const y = mix(mix(PORTS_TOP, CHIP_TOP, ramp(z, -2, 0)), BOARD_TOP, ramp(z, 2, 3.05)) + 0.01;
  const nearChip = 1 - Math.abs(moved * 2 - 1);
  return [mix(lane, ((i % 2) - 0.5) * 0.7, ease(nearChip)), y, z];
}

function placeGraphicsCard(add: Add, spots: Spots, { apart, others: dim }: State, seconds: number) {
  const [x, y, z] = [GRAPHICS_AT[0], GRAPHICS_AT[1] + 10 * inTurn(apart, 0.1), GRAPHICS_AT[2]];
  add('graphicsCard', [x, y, z], { dim });
  add('blower', [x + BLOWER_AT[0], y + BLOWER_AT[1], z + BLOWER_AT[2]], { dim, spin: ['y', seconds * 3.5] });
  spots.graphicsCard = [x + 2, y + 3.8, z + 4];
}
