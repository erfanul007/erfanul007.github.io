import { CONTACT } from '../chapters/contact';
import { EXPENSEXPERT } from '../chapters/expensexpert';
import { PLACE, DESK_TOP } from '../parts/desk';
import { BACK_RING } from '../parts/notebook';
import { ramp } from '../math';
import type { LaptopLight } from '../renderer';
import type { DeskSubject } from '../stage';
import { timeIn } from '../timeline';
import { placeLaptop } from './laptop';
import { phoneUp, placePhone } from './phone';
import { placeTrophy } from './trophy';

/** How dark the desk gets around the thing that is the subject. */
const SHADE = 0.5;
/** The laptop at Awards and Education. Its bright page stands right behind the texts there. */
const BEHIND_TEXT = 0.78;

/** The owner's room: the wall that the cable comes through, the table and what lies on it. */
export function placeDesk(subject: Omit<DeskSubject, 'shade'>, position: number): LaptopLight | null {
  const { add, spots } = subject;
  const onTable = ([x, z]: readonly [number, number]): [number, number, number] => [x, DESK_TOP, z];
  const onDesk = ramp(timeIn('projects', position), 0, 0.5);
  // The subject goes from the phone to the badge and the trophy, then to the notebook, and at Contact back to the laptop.
  const phone = phoneUp(timeIn('expensexpert', position));
  const afterPhone = ramp(timeIn('expensexpert', position), ...EXPENSEXPERT.back);
  const education = ramp(timeIn('education', position), 0, 0.5);
  const contact = ramp(timeIn('contact', position), 0, 0.5);
  const awards = afterPhone * (1 - education);
  add('wall', [0, 0, 0]);
  add('desk', [0, 0, 0]);
  const book = { shade: SHADE * (onDesk - education + contact / 2) };
  add('notebook', onTable(PLACE.notebook), book);
  add('handwriting', onTable(PLACE.notebook), book);
  add('pen', onTable(PLACE.pen), book);
  spots.notebookRing = [PLACE.notebook[0] + BACK_RING[0], DESK_TOP + BACK_RING[1], PLACE.notebook[1] + BACK_RING[2]];
  placePhone({ ...subject, shade: SHADE * onDesk * (1 - phone) }, timeIn('expensexpert', position));
  // It waits in the dark until its stop, also on the way home.
  placeTrophy(subject, SHADE * (1 - awards - contact / 2));
  // It lights up with the click that opens the terminal. Before that the bright page would flash.
  const wakes = ramp(timeIn('contact', position), CONTACT.clicks, CONTACT.types.from);
  return placeLaptop({ ...subject, shade: SHADE * phone + BEHIND_TEXT * (afterPhone - wakes) }, position);
}
