import { checkedAt } from '../chapters/check';
import { messagesThere, SAFETY, sentAt } from '../chapters/safety';
import { bump, ease, type Vec3 } from '../math';
import { messageCordAt, SWITCH_LIGHT, type Message } from '../parts/patch';
import { SLOT } from '../parts/units';
import type { Spots, Style, Subject } from '../stage';

/** How much the story is about the switch, 0 to 1. */
export const switchNear = (safety: number) => bump(safety, ...SAFETY.near, ...SAFETY.leaves);

/** The part of the safety software: the network switch, the patch panel above it, and the letters on their cords. `z` is where the rack stands. */
export function placeNetwork({ add, spots }: Pick<Subject, 'add' | 'spots'>, style: Style, z: number, safety: number, seconds: number) {
  const inRack = ([x, y, depth]: Vec3): Vec3 => [x, y, depth + z];
  add('patchPanel', [0, 0, z], style);
  add('patchCords', [0, 0, z], style);
  add('networkSwitch', [0, 0, z], { ...style, checked: checkedAt(safety, SAFETY.clicks) });

  const there = messagesThere(safety);
  // The event goes down into the switch, and the copies come up from it.
  const message = (name: Message, down: boolean) => {
    const sent = sentAt(name, seconds);
    const [x, y, depth] = inRack(messageCordAt(name, down ? ease(sent) : 1 - ease(sent)));
    const at: Vec3 = [x, y, depth + 1.2];
    const size = there * bump(sent, 0, 0.12, 0.88, 1);
    add(`${name}Cord`, [0, 0, z], { ...style, glow: 0.7 * size });
    if (size > 0) add('letter', at, { scale: 1.3 * size, glow: 0.35 }, `${name}Letter`);
    spots[`${name}Letter`] = at;
  };
  message('event', true);
  message('email', false);
  message('notice', false);

  Object.assign(spots, {
    switchLight: inRack(SWITCH_LIGHT),
    belowSwitchLeft: inRack([-20, SLOT.switch - 6, 34]),
    belowSwitchRight: inRack([5, SLOT.switch - 6, 34]),
  } satisfies Spots);
}
