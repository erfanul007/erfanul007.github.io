import { plugsOut, rowLit, SKILL_ROWS } from '../chapters/skills';
import type { Vec3 } from '../math';
import { cordOut, cordsOf } from '../parts/patch';
import type { Style, Subject } from '../stage';

/** The network switch, the patch panel above it and their cords. At Skills each pair of cords is plugged in. `z` is where the rack stands. */
export function placeNetwork({ add, spots }: Pick<Subject, 'add' | 'spots'>, style: Style, z: number, skills: number) {
  const inRack = ([x, y, depth]: Vec3): Vec3 => [x, y, depth + z];
  add('patchPanel', [0, 0, z], style);
  add('networkSwitch', [0, 0, z], style);
  SKILL_ROWS.forEach((_, row) => {
    const lit = rowLit(row, skills);
    const out = plugsOut(row, skills);
    add(`panelLabel${row}`, [0, 0, z], { ...style, lit });
    cordsOf(row).forEach((k, i) => {
      const { at, angle, plug } = cordOut(k, out[i]);
      add(`cord${k}`, inRack(at), { ...style, spin: ['x', angle], glow: 0.6 * lit });
      spots[`plug${k}`] = inRack(plug);
    });
  });
}
