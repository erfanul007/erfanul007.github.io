import type { Vec2 } from './math';

/** A box in the window, in CSS pixels. */
export type Box = { left: number; top: number; right: number; bottom: number };

const GAP = 6;

export const boxAt = (left: number, top: number, width: number, height: number): Box => ({ left, top, right: left + width, bottom: top + height });
export const overlap = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
const inside = (a: Box, b: Box) => a.left >= b.left && a.right <= b.right && a.top >= b.top && a.bottom <= b.bottom;

/** The place nearest to `at` where a box of this size is inside the room and clear of all others, if there is one. */
export function nearestFree(at: Vec2, [width, height]: Vec2, room: Box, others: Box[]): Box | undefined {
  const clamped = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
  const wanted: Vec2 = [clamped(at[0], room.left, room.right - width), clamped(at[1], room.top, room.bottom - height)];
  const lefts = [wanted[0], ...others.flatMap((other) => [other.left - width - GAP, other.right + GAP])];
  const tops = [wanted[1], ...others.flatMap((other) => [other.top - height - GAP, other.bottom + GAP])];
  const far = (box: Box) => Math.hypot(box.left - wanted[0], box.top - wanted[1]);
  const free = lefts
    .flatMap((left) => tops.map((top) => boxAt(left, top, width, height)))
    .filter((box) => inside(box, room) && !others.some((other) => overlap(box, other)));
  return free.sort((a, b) => far(a) - far(b))[0];
}
