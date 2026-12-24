import type { Mesh } from '../mesh';
import { bladeEnclosure } from './blade-enclosure';
import { cable } from './cable';
import { drive } from './drive';
import { fanBlades, fanFrame } from './fan';
import { blower, graphicsCard } from './graphics-card';
import { mainboard, memory, processor, processorCooler } from './mainboard';
import { networkCard, networkCooler, userGroup } from './network-card';
import { patchAndSwitch, patchCords } from './patch';
import { powerSupply } from './power-supply';
import { rackFrame } from './rack';
import { screenUnit } from './screen-unit';
import { frontCover, lid, rails, thumbscrew, tray } from './server-case';

/** Every part of the scene, in the order the terminal names them. */
export const PARTS = {
  rackFrame, screenUnit, patchAndSwitch, patchCords, cable, bladeEnclosure,
  tray, rails, lid, frontCover, thumbscrew, drive, fanFrame, fanBlades, powerSupply,
  mainboard, memory, processor, processorCooler, networkCard, networkCooler, graphicsCard, blower, userGroup,
} satisfies Record<string, (m: Mesh) => void>;

export type PartName = keyof typeof PARTS;
