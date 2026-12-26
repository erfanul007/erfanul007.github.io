import type { Vec3 } from './math';

/** Every material of the scene. A part names one of these and never a colour of its own. */
const MATERIALS = {
  steel: '#30373b',
  plastic: '#1c2023',
  board: '#142a21',
  copper: '#8a5035',
  gold: '#c79d4e',
  chip: '#14171a',
  bright: '#667178',
  silicon: '#66758a',
  paper: '#a39c8c',
  wood: '#4a3527',
  brass: '#b58c45',
} as const;

export type Material = keyof typeof MATERIALS;

const names = Object.keys(MATERIALS) as Material[];
/** Everything else is dull. Silicon and brass are polished, not brushed like the other metals. */
const SHINE: Partial<Record<Material, number>> = { steel: 1, copper: 1, gold: 1, bright: 1, silicon: 0.55, brass: 0.55 };

export const materialIndex = (name: Material) => names.indexOf(name);
const hex = (color: string) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255) as Vec3;
export const materialColors = names.flatMap((name) => hex(MATERIALS[name]));
export const materialShine = names.map((name) => SHINE[name] ?? 0.35);

export const DRAWN_LINE = hex('#aab4b8');

/** The page's own colours live in the stylesheet, and the scene reads them from there. */
export function pageColors() {
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => hex(css.getPropertyValue(name).trim());
  return { ground: read('--ground'), ink: read('--ink'), hot: read('--hot'), up: read('--up'), bad: read('--bad'), glass: read('--glass'), unlit: read('--unlit') };
}
export type PageColors = ReturnType<typeof pageColors>;
