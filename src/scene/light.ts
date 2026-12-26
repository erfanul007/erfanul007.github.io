import { clamp, ease, mix, mix3, range, type Vec3 } from './math';
import type { LightPlace } from './chapters/chapter';
import type { Opening } from './opening';
import { onCable } from './parts/cable';
import type { Spark } from './renderer';
import { spotIn, type Spots } from './stage';
import { lightPath } from './timeline';

/** Points of light, with the head. */
const TAIL = 16;
/** From this reach of the camera on, the light has its full size. */
const FULL_SIZE_REACH = 43;

/** The orange light and its tail, on their way from part to part. It swells by `pulse` when a pointer leaves it or comes home. */
export function sparksAt(position: number, spots: Spots, reach: number, opening: Opening | null, pulse: number): Spark[] {
  const size = Math.min(1, (reach / FULL_SIZE_REACH) ** 0.75) * (1 + 0.4 * pulse);
  return range(TAIL).map((i) => {
    const behind = i * 0.012 * (1 + i * 0.05);
    const at = opening ? opening.light(behind) : lightAt(position - behind, spots);
    return { at, size: (2.6 - i * 0.11) * size, dim: i ? 0.35 + i * 0.04 : 0 };
  });
}

function lightAt(position: number, spots: Spots): Vec3 {
  const next = lightPath.findIndex(([time]) => time > position);
  const i = next < 0 ? lightPath.length - 1 : Math.max(0, next - 1);
  const place = (at: LightPlace): Vec3 => (typeof at === 'string' ? spotIn(spots, at) : 'cable' in at ? onCable(at.cable) : at);
  const [starts, from] = lightPath[i];
  if (!lightPath[i + 1]) return place(from);
  const [ends, to] = lightPath[i + 1];
  const done = clamp((position - starts) / (ends - starts));
  if (alongCable(from) && alongCable(to)) return onCable(mix(from.cable, to.cable, steady(done)));
  return mix3(place(from), place(to), ease(done));
}

const alongCable = (at: LightPlace): at is { cable: number } => typeof at === 'object' && 'cable' in at;

/** Mostly the same speed, so that the camera can keep up, with a soft start and stop. */
const steady = (done: number) => mix(done, ease(done), 0.35);
