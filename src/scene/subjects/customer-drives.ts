import { HELPERS } from '../chapters/chapter';
import { checkedAt } from '../chapters/check';
import { driveOut, invoiceAt, INVOICES, invoicesThere } from '../chapters/invoices';
import { bump, clamp, ease, mix3, type Vec3 } from '../math';
import { DRIVE_LIGHT, DRIVE_TOP } from '../parts/drive';
import type { Spots, Style, Subject } from '../stage';

/** Centimetres a drive comes out of the server. */
const PULLED = 12.5;
/** Middle of the free place behind the name on a drive. */
const PAPER_AT = -7.4;

/** How much the story is about the drives, 0 to 1. */
export const drivesNear = (time: number) => bump(time, 0, 0.5, INVOICES.back.from + 0.3, INVOICES.back.from + 0.8);

/** The part of the invoice checks: the four drives in the top row of the server, one for each customer. `closed` is where a drive sits. */
export function placeCustomerDrives({ add, spots }: Pick<Subject, 'add' | 'spots'>, style: Style, closed: (customer: number) => Vec3, time: number, seconds: number) {
  const checked = checkedAt(time, INVOICES.clicks);
  for (const customer of HELPERS) {
    const [x, y, z] = closed(customer);
    const out = driveOut(customer, time);
    const at: Vec3 = [x, y, z + PULLED * out];
    add('drive', at, { ...style, checked }, `customerDrive${customer}`);
    spots[`drive${customer}`] = [at[0] + 4.1, at[1] + 1.2, at[2] + 0.4];
    if (!out) continue;
    add(`customer${(customer + 1) as 1 | 2 | 3 | 4}`, at);
    placeInvoice({ add, spots }, customer, [at[0], at[1] + DRIVE_TOP, at[2] + PAPER_AT], invoicesThere(time), seconds);
  }
  const [x, y, z] = closed(HELPERS.length - 1);
  Object.assign(spots, {
    belowDrivesLeft: [-20, y - 11.5, z + 1],
    belowDrivesMiddle: [-7, y - 17, z + 1],
    belowDrivesRight: [6, y - 11.5, z + 1],
    driveLight: [x + DRIVE_LIGHT[0], y + DRIVE_LIGHT[1], z + PULLED * driveOut(HELPERS.length - 1, time) + DRIVE_LIGHT[2]],
  } satisfies Spots);
}

/** An invoice lands on its customer's drive, gets its verdict and goes into that drive. */
function placeInvoice({ add, spots }: Pick<Subject, 'add' | 'spots'>, customer: number, drive: Vec3, there: number, seconds: number) {
  const { landed, verdict, filed, refused } = invoiceAt(customer, seconds);
  const [x, y, z] = drive;
  spots[`invoice${customer}`] = [x - 0.6, y + 0.2, z - 2.6];
  const at = mix3([x, y + 9, z + 7], drive, ease(landed));
  const size = there * clamp(landed / 0.3) * (1 - ease(filed));
  if (size < 0.01) return;
  add('page', [at[0], at[1] - 0.3 * filed, at[2]], { scale: 3.6 * size, glow: 0.6 * verdict, checked: refused ? 0 : 1, failed: refused ? 1 : 0 }, `invoice${customer}`);
}
