import { BID } from './chapters/bid';
import { checkedAt } from './chapters/check';
import { CLOSING } from './chapters/closing';
import { EXPERIENCE } from './chapters/experience';
import { doneInSeries } from './chapters/series';
import { bump, clamp, ease, ramp, range, type Vec3 } from './math';
import { PLUG } from './parts/cable';
import { FAN_AXIS } from './parts/fan';
import { BOARD_LIGHT, memorySlot, SOCKET } from './parts/mainboard';
import type { PartName } from './parts';
import type { NAMED_CHIPS } from './parts/graphics-card';
import type { Letter } from './parts/patch';
import type { Display, Item, LaptopLight, Model } from './renderer';
import { graphicsCardOut, placeGraphicsCard } from './subjects/graphics-card';
import { placeDesk } from './subjects/desk';
import { drivesNear, placeCustomerDrives } from './subjects/customer-drives';
import { networkCardOut, placeNetworkCard } from './subjects/network-card';
import { placeNetwork, switchNear } from './subjects/network-switch';
import { placeProcessor, processorOpen } from './subjects/processor';
import { timeIn } from './timeline';

/** A place that a pointer, the lead, the light or a button can go to. */
export type SpotName =
  | 'port' | 'power' | 'handle' | 'latch' | 'processor' | 'graphicsCard' | 'drives'
  | 'card' | 'cardLight' | 'cardCooler' | 'cardPorts' | 'cardEdge'
  | 'boardLight' | 'coolerEdge' | 'processorBack' | `core${number}` | `document${number}`
  | 'graphicsCoverEdge' | 'graphicsMemory' | 'graphicsContacts' | 'graphicsLight' | 'graphWalk' | `chip${keyof typeof NAMED_CHIPS}`
  | 'switchLight' | 'belowSwitchLeft' | 'belowSwitchRight' | `${Letter}Letter`
  | 'driveLight' | `customerDrive${number}` | `invoice${number}` | 'belowDrivesLeft' | 'belowDrivesMiddle' | 'belowDrivesRight'
  | `plug${number}` | 'careeropsTab' | 'reonsightTab' | 'score' | 'savedJobs' | 'laptopDeck' | 'phoneTop' | 'repayment' | 'besidePhone'
  | 'erfanulTab' | 'badgeClip' | 'trophyRim' | 'belowBadge'
  | `screw${number}` | `group${number}`;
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
export type Stage = { items: Item[]; spots: Spots; /** Where the rack stands and how far it has faded. */ rack: { z: number; dim: number }; displays: Display[]; laptopLight: LaptopLight | null };

export type Style = Omit<Item, 'model' | 'name' | 'at'>;
type Add = (part: PartName, at: Vec3, style?: Style, name?: string) => void;

/** What a part gets to place itself. A stop is about it, and at the other stops it stands back. */
export type Subject = {
  add: Add;
  spots: Spots;
  /** How far the open server has come apart. With `order` the parts leave one after another, 0 first. */
  apart: (order?: number) => number;
  dim: number;
};

/** What a thing on the desk gets to place itself. */
export type DeskSubject = Pick<Subject, 'add' | 'spots'> & { displays: Display[]; shade: number };

const FADED = 0.9;
/** How dark the rack gets around a part at its front. */
const SHADE = 0.72;
const RACK_BACK = -95;
/** Screens of the Skills stop. The wall is still outside the window then. */
const DESK_FROM = 1;
export const deskThere = (position: number) => timeIn('skills', position) > DESK_FROM;
const LID_AT: Vec3 = [0, 8.85, -9.1];
const COVER_AT: Vec3 = [0, 8.85, 23.9];
const LID_HALF_DEPTH = 21.6;
const DRIVES = { columns: 4, rows: 3 };
const BOARD_AT: Vec3 = [0, 1, -10.6];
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

  const displays: Display[] = [];
  const laptopLight = deskThere(moment.position) ? placeDesk({ add, spots, displays }, moment.position) : null;

  const rack = placeRack(add, spots, state, moment.seconds);
  placeCase(add, spots, state, moment);
  if (state.lid > 0) {
    const { dims, dental, bid, assistant } = state;
    const apart = (order?: number) => (order === undefined ? state.apart : inTurn(state.apart, order));
    const socket = placeBoard(add, spots, state, moment.seconds);
    placeNetworkCard({ add, spots, apart, dim: dims.networkCard }, dental);
    placeProcessor({ add, spots, apart, dim: dims.processor }, socket, bid, moment.seconds);
    placeGraphicsCard({ add, spots, apart, dim: dims.graphicsCard }, assistant, moment.seconds);
  }
  return { items, spots, rack, displays, laptopLight };
}

type State = ReturnType<typeof stateAt>;

/** The scroll position turned into how open, lifted or faded each thing is, 0 to 1. */
function stateAt(position: number) {
  const opening = timeIn('experience', position);
  const dental = timeIn('dental', position);
  const bid = timeIn('bid', position);
  const assistant = timeIn('assistant', position);
  const closing = timeIn('closing', position);
  const safety = timeIn('safety', position);
  const invoices = timeIn('invoices', position);
  const skills = timeIn('skills', position);
  const { pull, unscrew, lid, apart, together } = EXPERIENCE;
  const [networkCard, processor, graphicsCard] = [networkCardOut(dental), processorOpen(bid), graphicsCardOut(assistant)];
  const [networkSwitch, drives] = [switchNear(safety), drivesNear(invoices)];
  const behind = (...subjects: number[]) => FADED * Math.max(...subjects);
  return {
    dental,
    bid,
    assistant,
    safety,
    invoices,
    skills,
    pulled: ramp(opening, ...pull) * (1 - ramp(closing, ...CLOSING.push)),
    lid: ramp(opening, ...lid) * (1 - ramp(closing, ...CLOSING.lid)),
    apart: bump(opening, ...apart, ...together),
    screw: (i: number) => ease(doneInSeries(i, opening, unscrew)) * (1 - ease(doneInSeries(i, closing, CLOSING.tighten))),
    /** A part fades back while another one is the subject. */
    dims: {
      networkCard: behind(processor, graphicsCard),
      processor: behind(networkCard, graphicsCard),
      graphicsCard: behind(networkCard, processor),
      /** The board and its memory stay near while the processor works with them. */
      board: Math.max(behind(networkCard, graphicsCard), 0.25 * processor),
      others: behind(networkCard, processor, graphicsCard),
    },
    /** At a stop at the front of the rack, only its own part stands in the light. */
    shades: {
      network: SHADE * drives,
      customerDrives: SHADE * networkSwitch,
      others: SHADE * Math.max(networkSwitch, drives),
    },
  };
}

/** Lets parts leave one after another, `order` 0 first. */
const inTurn = (amount: number, order: number) => ease(clamp(amount * 1.5 - order * 0.5));

function placeRack(add: Add, spots: Spots, { pulled, safety, skills, shades }: State, seconds: number) {
  const z = RACK_BACK * pulled;
  const dim = ramp(pulled, 0.45, 1);
  for (const part of ['rackFrame', 'screenUnit', 'bladeEnclosure'] as const) add(part, [0, 0, z], { dim, shade: shades.others });
  placeNetwork({ add, spots }, { dim, shade: shades.network }, z, { safety, skills }, seconds);
  Object.assign(spots, {
    port: [PLUG[0], PLUG[1], PLUG[2] + z],
  } satisfies Spots);
  return { z, dim };
}

function placeCase(add: Add, spots: Spots, { apart, lid, invoices, dims: { others: dim }, shades, screw }: State, { tug, seconds }: Moment) {
  const style = { dim, shade: shades.others };
  add('tray', [0, -7 * apart, tug], style);
  const driveAt = (column: number, row: number): Vec3 => [-16 + column * 10.7, 0.5 + row * 2.78 + (row - 1) * 3.4 * apart, 33 + (5 + column * 0.8) * inTurn(apart, column / 6) + tug];
  range(DRIVES.columns * (DRIVES.rows - 1)).forEach((i) => add('drive', driveAt(i % DRIVES.columns, Math.floor(i / DRIVES.columns)), style, `drive${i}`));
  placeCustomerDrives({ add, spots }, { dim, shade: shades.customerDrives }, (customer) => driveAt(customer, DRIVES.rows - 1), invoices, seconds);

  const lidStyle = { shade: shades.others, dim: Math.max(dim, ramp(lid, 0.55, 1)) };
  const tilt = 0.5 * lid;
  const y = LID_AT[1] + 30 * lid;
  const z = LID_AT[2] - 46 * lid * lid + tug;
  add('lid', [0, y, z], { ...lidStyle, spin: ['x', -tilt] });
  add('frontCover', [0, COVER_AT[1] + 22 * lid, COVER_AT[2] + 30 * lid * lid + tug], { ...lidStyle, spin: ['x', tilt] });
  const [c, s] = [Math.cos(tilt), Math.sin(tilt)];
  spots.latch = [0, y + 0.7 * c + LID_HALF_DEPTH * s, z - 0.7 * s + LID_HALF_DEPTH * c];
  SCREW_AT.forEach(([x, z], i) => {
    const out = screw(i);
    const at: Vec3 = [x, 9.07 + 5.5 * out + 24 * lid, z + tug];
    add('thumbscrew', at, { ...style, spin: ['y', out * 14], dim: Math.max(dim, ramp(lid, 0.4, 0.9)) }, `screw${i}`);
    spots[`screw${i}`] = at;
  });
  Object.assign(spots, {
    power: [23.3, 8 - 7 * apart, 34 + tug],
    handle: [23.5, 4.4, 35 + tug],
    drives: [16, 6.5 + 3.4 * apart, 31 + 5 * apart],
  } satisfies Spots);
}

/** The mainboard and what stays on it. Returns the top of the socket, where the processor sits. */
function placeBoard(add: Add, spots: Spots, { apart, bid, dims: { board, others } }: State, seconds: number): Vec3 {
  const [x, y, z] = [BOARD_AT[0], BOARD_AT[1] - 1.5 * apart, BOARD_AT[2]];
  const socket: Vec3 = [x + SOCKET[0], y + 0.52, z + SOCKET[1]];
  add('rails', [0, 0, 0], { dim: others });
  add('mainboard', [x, y, z], { dim: board, checked: checkedAt(bid, BID.clicks) });
  range(8).forEach((i) => {
    const lift = (6 + (i % 4) * 1.1) * inTurn(apart, i / 10);
    add('memory', [x + memorySlot(i), y + 0.5 + lift, socket[2]], { dim: board }, `memory${i}`);
  });
  range(6).forEach((i) => {
    const at: Vec3 = [-17.5 + i * 7, 0.6 + 9 * inTurn(apart, i / 9), 15];
    add('fanFrame', at, { dim: others }, `fan${i}`);
    add('fanBlades', [at[0], at[1] + FAN_AXIS, at[2]], { dim: others, spin: ['z', seconds * 4 + i] }, `fanBlades${i}`);
  });
  range(2).forEach((i) => add('powerSupply', [-16.8, 0.5 + i * 3.95 + i * 3.4 * apart, -23.2 - 9 * apart], { dim: others }, `powerSupply${i}`));
  spots.boardLight = [x + BOARD_LIGHT[0], y + BOARD_LIGHT[1], z + BOARD_LIGHT[2]];
  return socket;
}
