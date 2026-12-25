import { checkedAt } from '../chapters/check';
import { lettersThere, SAFETY, sentAt } from '../chapters/safety';
import { plugsOut, rowLit, SKILL_ROWS } from '../chapters/skills';
import { bump, ease, type Vec3 } from '../math';
import { cordOut, cordsOf, letterCordAt, LETTER_CORDS, SWITCH_LIGHT, type Letter } from '../parts/patch';
import { SLOT } from '../parts/units';
import type { Spots, Style, Subject } from '../stage';

/** How much the story is about the switch, 0 to 1. */
export const switchNear = (safety: number) => bump(safety, ...SAFETY.near, ...SAFETY.leaves);

/** The network switch, the patch panel above it and their cords. Letters travel on three cords at the safety software, and at Skills each pair of cords is plugged in. `z` is where the rack stands. */
export function placeNetwork({ add, spots }: Pick<Subject, 'add' | 'spots'>, style: Style, z: number, { safety, skills }: { safety: number; skills: number }, seconds: number) {
  const inRack = ([x, y, depth]: Vec3): Vec3 => [x, y, depth + z];
  add('patchPanel', [0, 0, z], style);
  add('networkSwitch', [0, 0, z], { ...style, checked: checkedAt(safety, SAFETY.clicks) });

  const there = lettersThere(safety);
  // The event goes down into the switch, and the copies come up from it.
  const letterOn = (name: Letter) => {
    const sent = sentAt(name, seconds);
    const [x, y, depth] = inRack(letterCordAt(name, name === 'event' ? ease(sent) : 1 - ease(sent)));
    const at: Vec3 = [x, y, depth + 1.2];
    const size = there * bump(sent, 0, 0.12, 0.88, 1);
    if (size > 0) add('letter', at, { scale: 1.3 * size, glow: 0.35 }, `${name}Letter`);
    spots[`${name}Letter`] = at;
    return size;
  };
  const letters = new Map(Object.entries(LETTER_CORDS).map(([name, k]) => [k, letterOn(name as Letter)]));

  SKILL_ROWS.forEach((_, row) => {
    const lit = rowLit(row, skills);
    const out = plugsOut(row, skills);
    add(`panelLabel${row}`, [0, 0, z], { ...style, lit });
    cordsOf(row).forEach((k, i) => {
      const { at, angle, plug } = cordOut(k, out[i]);
      add(`cord${k}`, inRack(at), { ...style, spin: ['x', angle], glow: Math.max(0.7 * (letters.get(k) ?? 0), 0.6 * lit) });
      spots[`plug${k}`] = inRack(plug);
    });
  });

  Object.assign(spots, {
    switchLight: inRack(SWITCH_LIGHT),
    belowSwitchLeft: inRack([-20, SLOT.switch - 6, 34]),
    belowSwitchRight: inRack([5, SLOT.switch - 6, 34]),
  } satisfies Spots);
}
