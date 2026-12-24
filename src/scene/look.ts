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
} as const;

export type Material = keyof typeof MATERIALS;

const names = Object.keys(MATERIALS) as Material[];
const METALS: Material[] = ['steel', 'copper', 'gold', 'bright'];

export const materialIndex = (name: Material) => names.indexOf(name);
export const hex = (color: string) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255) as Vec3;
export const materialColors = names.flatMap((name) => hex(MATERIALS[name]));
export const materialShine = names.map((name) => (METALS.includes(name) ? 1 : 0.35));

export const DRAWN_LINE = hex('#aab4b8');
export const DOT_SCREEN = { glass: hex('#090b0c'), unlit: hex('#1b2023') };

/** The page's own colours live in the stylesheet, and the scene reads them from there. */
export function pageColors() {
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => hex(css.getPropertyValue(name).trim());
  return { ground: read('--ground'), ink: read('--ink'), hot: read('--hot'), up: read('--up') };
}
export type PageColors = ReturnType<typeof pageColors>;
