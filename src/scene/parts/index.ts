import type { Mesh } from '../mesh';
import { range } from '../math';
import { badge } from './badge';
import { bladeEnclosure } from './blade-enclosure';
import { cable } from './cable';
import { desk, phoneShadow } from './desk';
import { customerName, drive } from './drive';
import { fanBlades, fanFrame } from './fan';
import { backPlate, blower, coolingFins, copperPlate, graphicsCard, graphicsCover } from './graphics-card';
import { fact, knowledgeGraph } from './knowledge-graph';
import { laptopBase, laptopLid } from './laptop';
import { mainboard, memory } from './mainboard';
import { networkCard, networkCooler, userGroup } from './network-card';
import { handwriting, notebook, pen } from './notebook';
import { cord, CORD_COUNT, networkSwitch, PANEL_LABELS, panelLabel, patchPanel } from './patch';
import { phone } from './phone';
import { powerSupply } from './power-supply';
import { core, heatSpreader, page, processor, processorCooler } from './processor';
import { rackFrame } from './rack';
import { screenUnit } from './screen-unit';
import { frontCover, lid, rackRails, slidingRails, thumbscrew, tray } from './server-case';
import { trophy } from './trophy';
import { wall } from './wall';

type Draw = (m: Mesh) => void;
/** Parts that differ only by a number, named `name0`, `name1` and so on. */
type Numbered = 'cord' | 'panelLabel' | 'customer';
// Typed as empty, so a part that is spelled wrong is still an error. `PartName` adds the numbered names.
const numbered = (name: Numbered, count: number, draw: (i: number) => Draw) => Object.fromEntries(range(count).map((i) => [`${name}${i}`, draw(i)])) as Record<never, Draw>;

/** Every part of the rack, in the order they are built. */
export const SERVER_PARTS = {
  rackFrame, screenUnit, patchPanel, networkSwitch, ...numbered('cord', CORD_COUNT, cord), ...numbered('panelLabel', PANEL_LABELS.length, panelLabel), cable, bladeEnclosure,
  tray, slidingRails, rackRails, lid, frontCover, thumbscrew, drive, ...numbered('customer', 4, customerName), fanFrame, fanBlades, powerSupply,
  mainboard, memory, processor, core, heatSpreader, processorCooler, page, networkCard, networkCooler, userGroup,
  graphicsCard, backPlate, copperPlate, coolingFins, blower, graphicsCover, knowledgeGraph, fact,
};
/** The way to the desk, and everything on it. */
export const DESK_PARTS = { wall, desk, laptopBase, laptopLid, phoneShadow, phone, notebook, handwriting, pen, trophy, badge };

export type PartName = keyof typeof SERVER_PARTS | keyof typeof DESK_PARTS | `${Numbered}${number}`;
