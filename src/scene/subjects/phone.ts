import { EXPENSEXPERT } from '../chapters/expensexpert';
import { bump, type Vec2, type Vec3 } from '../math';
import { ON_PAGE } from '../pages';
import { DESK_TOP, PLACE } from '../parts/desk';
import { PHONE_GLASS } from '../parts/phone';
import type { DeskSubject } from '../stage';

const LIFT = 9;
/** How far it turns to the visitor, in radians. */
const TILT = 0.8;
/** Nearly off while it lies there. */
const ASLEEP = 0.05;
const [X, Z] = PLACE.phone;

/** How much the story is about the phone, 0 to 1. */
export const phoneUp = (time: number) => bump(time, ...EXPENSEXPERT.lift, ...EXPENSEXPERT.back);

/** The phone lifts off the table and turns to the visitor, as if a hand picked it up. */
export function placePhone({ add, spots, displays, shade }: DeskSubject, time: number) {
  const up = phoneUp(time);
  const at: Vec3 = [X, DESK_TOP + LIFT * up, Z];
  const spin: ['x', number] = ['x', TILT * up];
  add('phoneShadow', [0, 0, 0], { dim: 0.7 * up });
  add('phone', at, { spin, shade });
  displays.push({ at, spin, ...PHONE_GLASS, from: 'expensexpert', to: 'expensexpert', turned: 0, shown: 1, glow: ASLEEP + (1 - ASLEEP) * bump(time, ...EXPENSEXPERT.wakes, ...EXPENSEXPERT.back), shade });

  const [c, s] = [Math.cos(TILT * up), Math.sin(TILT * up)];
  const { middle: [, height], size } = PHONE_GLASS;
  const onGlass = ([across, down]: Vec2): Vec3 => {
    const z = (down - 0.5) * size[1];
    return [at[0] + (across - 0.5) * size[0], at[1] + height * c - z * s, at[2] + height * s + z * c];
  };
  Object.assign(spots, {
    phoneTop: onGlass([0.5, 0.01]),
    repayment: onGlass(ON_PAGE.repayment),
    besidePhone: [X + 5.5, DESK_TOP + 0.5, Z + 8],
  });
}
