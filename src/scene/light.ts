import { clamp, ease, mix3, range, type Vec3 } from './math';
import type { Opening } from './opening';
import type { Spark } from './renderer';
import { spotIn, type Spots } from './stage';
import { lightPath } from './timeline';

const TAIL = 16;
const FULL_SIZE_REACH = 43;

/** The orange light and its tail, on their way from part to part. It swells by `pulse` when a pointer leaves it or comes home. */
export function sparksAt(position: number, spots: Spots, reach: number, onCable: Opening | null, pulse: number): Spark[] {
  const size = Math.min(1, (reach / FULL_SIZE_REACH) ** 0.75) * (1 + 0.4 * pulse);
  return range(TAIL).map((i) => {
    const behind = i * 0.012 * (1 + i * 0.05);
    const at = onCable ? onCable.light(behind) : lightAt(position - behind, spots);
    return { at, size: (2.6 - i * 0.11) * size, dim: i ? 0.35 + i * 0.04 : 0 };
  });
}

function lightAt(position: number, spots: Spots): Vec3 {
  const next = lightPath.findIndex(([time]) => time > position);
  const i = next < 0 ? lightPath.length - 1 : Math.max(0, next - 1);
  const place = (key: (typeof lightPath)[number]): Vec3 => (typeof key[1] === 'string' ? spotIn(spots, key[1]) : key[1]);
  const [from, to] = [lightPath[i], lightPath[i + 1]];
  if (!to) return place(from);
  return mix3(place(from), place(to), ease(clamp((position - from[0]) / (to[0] - from[0]))));
}
