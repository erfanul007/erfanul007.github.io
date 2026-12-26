import { shotAt, toWindow, type Shot } from './camera';
import type { Layout } from './layout';
import { clamp, mix, mix3, ramp } from './math';
import type { Opening } from './opening';
import { GAP_EDGE, VANISHING } from './server-room';
import { WALL } from './parts/wall';
import type { Rect, RoomView, View } from './renderer';

/** The texts on the page as the camera sees them. */
export type Reading = {
  /** How much text there is, 0 to 1, held steady between two texts. */
  amount: number;
  width: number;
  height: number;
  /** It stands on the right side of the window, as at the desk. */
  onRight: boolean;
};

const APPROACH = 1.22;
/** The rack while it still stands in its row, seen from the side. */
const IN_ROW = { target: [0, 7.5, -1], turn: -1.4, pitch: 0.02, reach: 72, halfWidth: 40, lift: 0.21 } as const;
/** The part never gets smaller than this share of its full size beside a text. */
const LEAST_SIZE = 0.5;
/** What the part keeps free around it, in pixels at a text scale of 1. */
const FREE = {
  /** Between a text and the part next to it. */
  text: 32,
  /** At the far side of the window. */
  side: { wide: 56, lying: 40 },
  /** The header, and above an upright part the dot screen too. */
  top: { small: 76, upright: 110 },
  /** The map button below the text, and the gap between text and part. */
  belowUpright: 74,
  /** Both sides of an upright window together. */
  sides: 28,
};

type Frame = { shot: Shot; room: Rect; hiddenLeft: number };

/** Where the camera stands, so that the part fills the space the text leaves free. */
export function frame(position: number, layout: Layout, reading: Reading, startBottom: number, opening: Opening): Frame {
  const { uprightReach, ...path } = shotAt(position);
  const room = roomRect(path, layout, opening);
  const shot = layout.kind === 'upright' ? above(path, uprightReach, position, layout, reading, startBottom) : beside(path, layout, reading);

  const inRow = 1 - opening.turned;
  if (inRow <= 0) return { shot, room, hiddenLeft: 0 };
  // The neighbour racks hide what has not come out of the row yet.
  const edge = (GAP_EDGE - room[0]) / room[2];
  const halfWidth = (IN_ROW.halfWidth / IN_ROW.reach) * (layout.height / layout.width);
  return {
    room,
    hiddenLeft: opening.rackOut < 1 ? Math.max(0, edge) : 0,
    shot: {
      target: mix3(shot.target, [...IN_ROW.target], inRow),
      turn: mix(shot.turn, IN_ROW.turn, inRow),
      pitch: mix(shot.pitch, IN_ROW.pitch, inRow),
      reach: mix(shot.reach, IN_ROW.reach * mix(APPROACH, 1, opening.arrived), inRow),
      shift: mix(shot.shift, edge * 2 - 1 + halfWidth * (2 * opening.rackOut - 1), inRow),
      lift: layout.kind === 'upright' ? shot.lift : mix(shot.lift, IN_ROW.lift, inRow),
      level: 0,
    },
  };
}

/** Laptop and sideways phone: the part stands beside the text. */
function beside(path: Shot, { kind, width, height, textScale, margin }: Layout, { amount, width: textWidth, onRight }: Reading): Shot {
  const lying = kind === 'lying';
  const side = onRight ? -1 : 1;
  const roomy = lying ? 1.25 : Math.max(1, (1.55 * height) / width);
  const left = margin + textWidth + FREE.text * textScale;
  const right = width - margin - (lying ? FREE.side.lying : FREE.side.wide) * textScale;
  const size = clamp(((right - left) / (height * 0.97)) * roomy, LEAST_SIZE, 0.82);
  return {
    ...path,
    reach: (path.reach * roomy) / mix(1, size, amount),
    shift: mix(path.shift + (lying ? 0.08 : 0), ((left + right) / width - 1) * side, amount),
    lift: 0,
  };
}

/** Upright window: the part stands above the text, and at the start below it. */
function above(path: Shot, uprightReach: number, position: number, { width, height, textScale, small }: Layout, reading: Reading, startBottom: number): Shot {
  const reach = path.reach * uprightReach;
  const underStart = 1 - 2 * ((startBottom + 16) / height + 18 / reach);
  const lift = mix(Math.min(path.lift, underStart), path.lift, ramp(position, 0.5, 1.5));
  const top = (small ? FREE.top.small : FREE.top.upright) * textScale;
  const bottom = height - FREE.belowUpright * textScale - reading.height;
  const size = clamp(Math.min((bottom - top) / (height * 0.38), ((width - FREE.sides * textScale) * uprightReach) / (height * 0.97)), LEAST_SIZE, 1);
  return {
    ...path,
    reach: reach / mix(1, size, reading.amount),
    shift: 0,
    lift: mix(lift, 1 - (top + bottom) / height, reading.amount),
  };
}

/** The part of the server room behind the window. It drifts a little against the camera. */
function roomRect({ turn, pitch }: Shot, layout: Layout, opening: Opening): Frame['room'] {
  const share = Math.min(0.8, (0.42 * layout.width) / layout.height);
  const x = (1 - share) / 2 + clamp(turn * 0.09, -0.1, 0.1);
  const y = 0.1 + clamp((pitch - 0.4) * 0.1, -0.1, 0.1);
  const away = mix(APPROACH, 1, opening.arrived);
  const [middleX, middleY] = [VANISHING[0], 1 - VANISHING[1]];
  return [Math.max(0, middleX + (x - middleX) * away), Math.max(0, middleY + (y - middleY) * away), share * away, 0.8 * away];
}

/** The rooms stand this far behind the cut, in centimetres. */
const BEHIND = 60;
/** Where the edges of the wall are on the pictures of the two rooms, as shares. */
const MEETS = { server: 1.05, home: 0.13 };
/** The camera leaves the rack within this many centimetres, and the server room begins to pass by. */
const LEAVES = 45;
/** Far enough to be the horizon, in centimetres. */
const FAR_AWAY = 1e5;

/** Both rooms from Skills on. Their pictures stand still behind the wall, so they pass by and grow with it when the camera moves. */
export function roomsAtWall(server: Rect, { target, pitch }: Shot, view: View, layout: Layout): Omit<RoomView, 'focus'> {
  const { width, height } = layout;
  const upright = layout.kind === 'upright';
  const share = (x: number, z: number) => toWindow(view, [x, 1, z], layout)[0] / width;
  const behind = WALL.cut - BEHIND;
  const centimetre = share(WALL.left + 1, behind) - share(WALL.left, behind);
  /** Width and height of the part that is seen. A picture is twice as wide as high. */
  const wide = Math.min(1, (upright ? 0.0035 : 0.0055) / centimetre);
  const tall = Math.min(0.9, (1.9 * wide * height) / width);

  // The racks and the wall have one horizon, at the height of the camera.
  const horizon = 1 - toWindow(view, [view.eye[0], view.eye[1], -FAR_AWAY], layout)[1] / height;
  const passes = ramp(target[0], 0, LEAVES);
  const passing: Rect = [MEETS.server - share(WALL.left, behind) * wide, clamp(1 - VANISHING[1] - horizon * tall, 0, 1 - tall), wide, tall];
  // In an upright window the room shows below the table too, and the lamp light must not be there.
  const middle = (upright ? 0.46 : 0.69) - (pitch - 0.25) * 0.3;
  return {
    server: server.map((value, i) => mix(value, passing[i], passes)) as Rect,
    home: [MEETS.home - share(WALL.right, behind) * wide, clamp(middle - tall / 2, 0, 1 - tall), wide, tall],
    seam: share((WALL.left + WALL.right) / 2, WALL.cut),
  };
}
