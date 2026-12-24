import { clamp, type Vec2 } from './math';

/** A box in the window, in CSS pixels. */
export type Box = { left: number; top: number; right: number; bottom: number };

const GAP = 6;

export const boxAt = (left: number, top: number, width: number, height: number): Box => ({ left, top, right: left + width, bottom: top + height });
export const overlap = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
export const NOWHERE = boxAt(0, 0, 0, 0);
const inside = (a: Box, b: Box) => a.left >= b.left && a.right <= b.right && a.top >= b.top && a.bottom <= b.bottom;

/** The place nearest to `at` where a box of this size is inside the free space and clear of all others, if there is one. */
export function nearestFree(at: Vec2, [width, height]: Vec2, free: Box, others: Box[]): Box | undefined {
  const wanted: Vec2 = [clamp(at[0], free.left, free.right - width), clamp(at[1], free.top, free.bottom - height)];
  const lefts = [wanted[0], ...others.flatMap((other) => [other.left - width - GAP, other.right + GAP])];
  const tops = [wanted[1], ...others.flatMap((other) => [other.top - height - GAP, other.bottom + GAP])];
  const far = (box: Box) => Math.hypot(box.left - wanted[0], box.top - wanted[1]);
  const places = lefts
    .flatMap((left) => tops.map((top) => boxAt(left, top, width, height)))
    .filter((box) => inside(box, free) && !others.some((other) => overlap(box, other)));
  return places.sort((a, b) => far(a) - far(b))[0];
}
