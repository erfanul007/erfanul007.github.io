import { doneInSeries } from '../chapters/series';
import { CAREEROPS } from '../chapters/careerops';
import { PROJECTS } from '../chapters/projects';
import { REONSIGHT } from '../chapters/reonsight';
import { WAY_HOME } from '../chapters/way-home';
import { ramp, type Vec2, type Vec3 } from '../math';
import { ON_PAGE, TERMINAL_LINES, writtenAfter, type PageName } from '../pages';
import { DESK_TOP, PLACE } from '../parts/desk';
import { GLASS, HINGE } from '../parts/laptop';
import type { LaptopLight } from '../renderer';
import type { DeskSubject } from '../stage';
import { timeIn } from '../timeline';

/** How far the lid opens, in radians. */
const OPEN = 1.9;
const LIGHT_POWER = 2.3;
const [X, Z] = PLACE.laptop;

/** The laptop stands still on the table. Only its lid opens, and the pages in its browser change. Returns the light of its display. */
export function placeLaptop({ add, spots, displays, shade }: DeskSubject, position: number): LaptopLight | null {
  const lid = OPEN * ramp(timeIn('wayHome', position), ...WAY_HOME.lid);
  const hinge: Vec3 = [X + HINGE[0], DESK_TOP + HINGE[1], Z + HINGE[2]];
  const spin: ['x', number] = ['x', -lid];
  add('laptopBase', [X, DESK_TOP, Z], { shade });
  add('laptopLid', hinge, { shade, spin });

  const [c, s] = [Math.cos(lid), Math.sin(lid)];
  /** A place on the page, from its top left corner. */
  const onGlass = ([across, down]: Vec2): Vec3 => {
    const [, y, z] = [0, GLASS.middle[1], GLASS.middle[2] + (down - 0.5) * GLASS.size[1]];
    return [hinge[0] + (across - 0.5) * GLASS.size[0], hinge[1] + y * c + z * s, hinge[2] - y * s + z * c];
  };
  Object.assign(spots, {
    careeropsTab: onGlass(ON_PAGE.careeropsTab),
    reonsightTab: onGlass(ON_PAGE.reonsightTab),
    score: onGlass(ON_PAGE.score),
    savedJobs: onGlass(ON_PAGE.savedJobs),
    laptopDeck: [X + 2, DESK_TOP + 1.6, Z + 7],
  });

  const on = ramp(timeIn('wayHome', position), ...WAY_HOME.wakes);
  if (on === 0) return null;
  const page = pageAt(position);
  const lines = Array.from({ length: TERMINAL_LINES }, (_, i) => doneInSeries(i, timeIn('projects', position), PROJECTS.writes)).filter((done) => done > 0).length;
  displays.push({ at: hinge, spin, ...GLASS, ...page, shown: page.from === 'terminal' ? writtenAfter(lines) : 1, glow: on * (1 - shade), shade });
  return { at: onGlass([0.5, 0.5]), facing: [0, -c, s], from: page.from, to: page.to, turned: page.turned, power: LIGHT_POWER * on * (1 - shade) };
}

/** The page of this moment. It turns when the orange pointer clicks a tab. */
function pageAt(position: number): { from: PageName; to: PageName; turned: number } {
  const turns = (id: string, clicks: number) => ramp(timeIn(id, position), clicks, clicks + 0.05);
  const reonsight = turns('reonsight', REONSIGHT.clicks);
  if (reonsight > 0) return { from: 'careerops', to: 'reonsight', turned: reonsight };
  return { from: 'terminal', to: 'careerops', turned: turns('careerops', CAREEROPS.clicks) };
}
