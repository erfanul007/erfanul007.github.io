import { PLACE, DESK_TOP } from '../parts/desk';
import { WALL } from '../parts/wall';
import { ramp } from '../math';
import type { LaptopLight } from '../renderer';
import type { DeskSubject } from '../stage';
import { timeIn } from '../timeline';
import { placeLaptop } from './laptop';
import { phoneUp, placePhone } from './phone';

/** How dark the desk gets around the thing that is the subject. */
const SHADE = 0.5;

/** The owner's room: the wall that the cable comes through, the table and what lies on it. Returns the light of the laptop. */
export function placeDesk(subject: Omit<DeskSubject, 'shade'>, position: number): LaptopLight | null {
  const { add, spots } = subject;
  const onTable = ([x, z]: readonly [number, number]): [number, number, number] => [x, DESK_TOP, z];
  const phone = phoneUp(timeIn('expensexpert', position));
  const laptop = ramp(timeIn('projects', position), 0, 0.5);
  add('wall', [0, 0, 0]);
  add('desk', [0, 0, 0]);
  const shade = SHADE * laptop;
  add('notebook', onTable(PLACE.notebook), { shade });
  add('pen', onTable(PLACE.pen), { shade });
  spots.wall = [(WALL.left + WALL.right) / 2, 1, WALL.cut];
  placePhone({ ...subject, shade: shade * (1 - phone) }, timeIn('expensexpert', position));
  return placeLaptop({ ...subject, shade: SHADE * phone }, position);
}
