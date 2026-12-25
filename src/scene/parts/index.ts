import type { Mesh } from '../mesh';
import { bladeEnclosure } from './blade-enclosure';
import { cable } from './cable';
import { customerName, drive } from './drive';
import { fanBlades, fanFrame } from './fan';
import { backPlate, blower, coolingFins, copperPlate, graphicsCard, graphicsCover } from './graphics-card';
import { fact, knowledgeGraph } from './knowledge-graph';
import { mainboard, memory } from './mainboard';
import { networkCard, networkCooler, userGroup } from './network-card';
import { emailCord, eventCord, letter, networkSwitch, noticeCord, patchCords, patchPanel } from './patch';
import { powerSupply } from './power-supply';
import { core, heatSpreader, page, processor, processorCooler } from './processor';
import { rackFrame } from './rack';
import { screenUnit } from './screen-unit';
import { frontCover, lid, rails, thumbscrew, tray } from './server-case';

/** Every part of the scene, in the order they are built. */
export const PARTS = {
  rackFrame, screenUnit, patchPanel, networkSwitch, patchCords, eventCord, emailCord, noticeCord, letter, cable, bladeEnclosure,
  tray, rails, lid, frontCover, thumbscrew, drive, customer1: customerName(1), customer2: customerName(2), customer3: customerName(3), customer4: customerName(4), fanFrame, fanBlades, powerSupply,
  mainboard, memory, processor, core, heatSpreader, processorCooler, page, networkCard, networkCooler, userGroup,
  graphicsCard, backPlate, copperPlate, coolingFins, blower, graphicsCover, knowledgeGraph, fact,
} satisfies Record<string, (m: Mesh) => void>;

export type PartName = keyof typeof PARTS;
