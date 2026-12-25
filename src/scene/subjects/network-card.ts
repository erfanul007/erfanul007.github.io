import { checkedAt } from '../chapters/check';
import { DENTAL, groupMoved, GROUPS } from '../chapters/dental';
import { bump, ease, mix, ramp, range, type Vec3 } from '../math';
import { CARD_LIGHT, CHIP_TOP, COOLER_Z } from '../parts/network-card';
import type { Spots, Subject } from '../stage';

const CARD_AT: Vec3 = [1.6, 2.6, -26.9];
// Heights and places along the card.
const PORTS_TOP = 1.26;
const BOARD_TOP = 0.16;
const PORTS_FROM = -6.9;
const EDGE_AT = 4;

/** How far the card is out of the server, 0 to 1. */
export const networkCardOut = (dental: number) => bump(dental, ...DENTAL.lift, ...DENTAL.back);

/** The part of the dental platform: the card, its cooler and the groups of users that cross it. */
export function placeNetworkCard({ add, spots, apart, dim }: Subject, dental: number) {
  const cooler = bump(dental, ...DENTAL.coolerOff, ...DENTAL.coolerOn);
  const [x, y, z] = [CARD_AT[0], CARD_AT[1] + 9 * apart(0.2) + 25 * networkCardOut(dental), CARD_AT[2] - 3 * apart()];
  const checked = checkedAt(dental, DENTAL.clicks);
  const coolerAt: Vec3 = [x, y + CHIP_TOP + 5 * cooler, z + COOLER_Z];
  add('networkCard', [x, y, z], { dim, checked });
  add('networkCooler', coolerAt, { dim: Math.max(dim, ramp(cooler, 0.35, 0.95)) });
  if (cooler > 0) {
    range(GROUPS).forEach((i) => {
      const at = groupAt(i, groupMoved(i, dental));
      const spot: Vec3 = [x + at[0], y + at[1], z + at[2]];
      add('userGroup', spot, { scale: Math.max(0.02, cooler) * 0.62, glow: 0.85 * ramp(groupMoved(i, dental), 0.45, 0.6) }, `group${i}`);
      spots[`group${i}`] = spot;
    });
  }
  Object.assign(spots, {
    card: [x + 3.8, y + 0.1, z + 2.4],
    cardLight: [x + CARD_LIGHT[0], y + CARD_LIGHT[1], z + CARD_LIGHT[2]],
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
