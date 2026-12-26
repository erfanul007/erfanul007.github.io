import { BID, coreBusy, coreOf, documentAt, DOCUMENTS, FAILED_CORE, failedAt, queueEmpty, queueMoves, turnOf } from '../chapters/bid';
import { HELPERS } from '../chapters/chapter';
import { bump, clamp, ease, mix, mix3, ramp, range, type Vec3 } from '../math';
import { MEMORY_HEIGHT } from '../parts/mainboard';
import { COOLER_ON, coreAt, CORE_TOP, SPREADER_ON } from '../parts/processor';
import type { Spots, Subject } from '../stage';

/** How high a document flies over a straight line. */
const ARC = 1.6;

/** How far the cooler is off the processor, 0 to 1. */
export const processorOpen = (bid: number) => bump(bid, ...BID.coolerOff, ...BID.coolerOn);

/** The part of the bid platform: the processor, its cooler and the documents that its cores read. `at` is the top of the socket. */
export function placeProcessor({ add, spots, apart, dim }: Subject, [x, y, z]: Vec3, bid: number, seconds: number) {
  const open = processorOpen(bid);
  add('processor', [x, y, z], { dim });
  add('heatSpreader', [x, y + SPREADER_ON + 5 * ramp(open, 0.45, 1), z], { dim: Math.max(dim, ramp(open, 0.8, 1)) });
  const coolerY = y + COOLER_ON + 11 * apart(0.4) + 16 * open;
  add('processorCooler', [x, coolerY, z], { dim: Math.max(dim, ramp(open, 0.6, 1)) });

  HELPERS.forEach((i) => {
    const [cx, cy, cz] = coreAt(i);
    const failed = i === FAILED_CORE ? failedAt(bid) : 0;
    if (open > 0) add('core', [x + cx, y + cy, z + cz], { dim, failed, glow: 0.9 * Math.max(failed, coreBusy(i, bid, seconds)) }, `core${i}`);
    spots[`core${i}`] = [x + cx, y + CORE_TOP, z + cz];
  });
  if (open > 0) placeDocuments({ add, spots, dim }, [x, y, z], bid, seconds);
  Object.assign(spots, {
    processor: [x, coolerY + 6, z],
    coolerEdge: [x, coolerY + 5.5, z + 4.8],
    processorBack: [x, y + 0.6, z - 7],
  } satisfies Spots);
}

/** Documents wait on the memory, go into a core and come out at the back. */
function placeDocuments({ add, spots, dim }: Omit<Subject, 'apart'>, [x, y, z]: Vec3, bid: number, seconds: number) {
  const there = ramp(processorOpen(bid), 0.5, 1) * (1 - queueEmpty(bid));
  const moves = queueMoves(bid);
  range(DOCUMENTS).forEach((i) => {
    const { queued, going, left } = documentAt(i, seconds);
    const core = coreOf(i);
    const [side, front] = [core % 2 ? 1 : -1, core > 1 ? 1 : -1];
    const waits: Vec3 = [x + side * (6.4 + turnOf(i) * 1.4), y + MEMORY_HEIGHT, z + front * 2.4];
    const inCore = spots[`core${core}`]!;
    const out: Vec3 = [x + (core - 1.5) * 1.6, y + 1.2, z - 9];
    const onTheWay = left > 0 ? mix3(inCore, out, ease(left)) : mix3(waits, inCore, ease(going));
    if (!left) onTheWay[1] += ARC * Math.sin(ease(going) * Math.PI);
    const stopped = moves < 0.5;
    const at = stopped ? waits : onTheWay;
    spots[`document${i}`] = at;
    const seen = left > 0 ? bump(left, 0, 0.3, 0.75, 1) : queued * (1 - ramp(going, 0.75, 1));
    // When the queue stops or goes on, a document that is away or still growing shrinks and grows again in its new place.
    const swap = mix(1, ramp(Math.abs(moves * 2 - 1), 0.15, 1), clamp(Math.max(going, 1 - queued) * 8));
    const size = there * swap * (stopped ? 1 : seen);
    if (size > 0.01) add('page', at, { dim, scale: size * 0.8, glow: left > 0 && !stopped ? 0.8 : 0 }, `document${i}`);
  });
}
