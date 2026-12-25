import type { Mesh } from '../mesh';
import { bladeEnclosure } from './blade-enclosure';
import { cable } from './cable';
import { drive } from './drive';
import { fanBlades, fanFrame } from './fan';
import { backPlate, blower, coolingFins, copperPlate, graphicsCard, graphicsCover } from './graphics-card';
import { fact, knowledgeGraph } from './knowledge-graph';
import { mainboard, memory } from './mainboard';
import { networkCard, networkCooler, userGroup } from './network-card';
import { patchAndSwitch, patchCords } from './patch';
import { powerSupply } from './power-supply';
import { bidPage, core, heatSpreader, processor, processorCooler } from './processor';
import { rackFrame } from './rack';
import { screenUnit } from './screen-unit';
import { frontCover, lid, rails, thumbscrew, tray } from './server-case';

/** Every part of the scene, in the order they are built. */
export const PARTS = {
  rackFrame, screenUnit, patchAndSwitch, patchCords, cable, bladeEnclosure,
  tray, rails, lid, frontCover, thumbscrew, drive, fanFrame, fanBlades, powerSupply,
  mainboard, memory, processor, core, heatSpreader, processorCooler, bidPage, networkCard, networkCooler, userGroup,
  graphicsCard, backPlate, copperPlate, coolingFins, blower, graphicsCover, knowledgeGraph, fact,
} satisfies Record<string, (m: Mesh) => void>;

export type PartName = keyof typeof PARTS;
