import { mix, random, range, type Vec2, type Vec3 } from './math';

// The aisle of a server room, drawn once and always out of focus.

const WIDTH = 1536;
const HEIGHT = 768;
/** Where the two rows meet, as a share of the picture. */
export const VANISHING: Vec2 = [0.55, 0.45];
const ROWS = { near: 0.5, every: 0.215, count: 22, depth: 0.205 };
const AISLE = 0.3;
const FLOOR = 0.46;
/** The empty place in the left row that the rack comes out of. */
const GAP = 9;
export const GAP_EDGE = VANISHING[0] - AISLE / (ROWS.near + GAP * ROWS.every);

type Context = CanvasRenderingContext2D;
type Side = -1 | 1;
const SIDES: Side[] = [-1, 1];

/** A point in the room on the picture. `side` is left or right, x is the distance from the middle. */
const at = (side: Side, x: number, y: number, z: number): Vec2 => [
  WIDTH * VANISHING[0] + ((side * x) / z) * WIDTH,
  HEIGHT * VANISHING[1] + (y / z) * HEIGHT,
];
const rgb = (r: number, g: number, b: number, alpha = 1) => `rgba(${r},${g},${b},${alpha})`;

/** Paints the room on the page's own ground colour. */
export function paintServerRoom(ground: Vec3): { soft: HTMLCanvasElement; clear: HTMLCanvasElement } {
  const [canvas, g] = sheet(WIDTH, HEIGHT);
  const next = random(11);
  const dark = (alpha = 1) => rgb(...(ground.map((v) => Math.round(v * 255)) as Vec3), alpha);
  g.fillStyle = dark();
  g.fillRect(0, 0, WIDTH, HEIGHT);
  const farFirst = range(ROWS.count).reverse().map((i) => ({ i, z: ROWS.near + i * ROWS.every }));

  for (const { i, z } of farFirst) {
    for (const side of SIDES) paintRack(g, side, z, true, next);
    if (i % 2 === 0) paintCeilingLight(g, z);
  }
  for (const { i, z } of farFirst) {
    for (const side of SIDES) {
      if (side < 0 && i === GAP) fillShape(g, wall(side, z, z + ROWS.depth, -0.5, FLOOR), '#040506');
      else paintRack(g, side, z, false, next);
      fillShape(g, [at(side, 0.2, -0.56, z), at(side, 0.26, -0.56, z), at(side, 0.26, -0.56, z + 0.2), at(side, 0.2, -0.56, z + 0.2)], rgb(24, 29, 33, 0.8));
    }
  }

  const [x, y] = [WIDTH * VANISHING[0], HEIGHT * 0.43];
  const haze = g.createRadialGradient(x, y, 0, x, y, WIDTH * 0.3);
  ([[0, 0.3], [0.4, 0.12], [1, 0]] as Vec2[]).forEach(([stop, alpha]) => haze.addColorStop(stop, rgb(120, 150, 168, alpha)));
  g.fillStyle = haze;
  g.fillRect(0, 0, WIDTH, HEIGHT);
  return { soft: outOfFocus(canvas, 512, 5.5, 0.3, dark), clear: outOfFocus(canvas, 768, 4.2, 0, dark) };
}

/** One rack: a door that catches the ceiling light, its units, and rows of small status lights. */
function paintRack(g: Context, side: Side, z: number, mirrored: boolean, next: () => number) {
  const end = z + ROWS.depth;
  const height = (y: number) => (mirrored ? 2 * FLOOR - y : y);
  const strip = (from: number, to: number, top: number, bottom: number) => wall(side, from, to, height(top), height(bottom));
  const light = (1.25 + next() * 0.8) * Math.exp(-Math.abs(z - 1.5) * 0.42);
  const lit = (r: number, gr: number, b: number, alpha = 1) => rgb(r * light, gr * light, b * light, alpha);

  g.globalAlpha = mirrored ? 0.32 : 1;
  const [high, low] = [lit(44, 54, 62), lit(17, 21, 25)];
  const stops: [number, string][] = mirrored ? [[0, low], [1, rgb(10, 12, 14)]] : [[0, lit(26, 32, 38)], [0.12, high], [1, low]];
  const door = strip(z, end, -0.5, FLOOR);
  fillShape(g, door, upDown(g, door, stops));
  fillShape(g, strip(end - 0.018, end, -0.5, FLOOR), rgb(5, 6, 7, 0.8));

  range(20).forEach((unit) => {
    const y = -0.46 + unit * 0.044;
    if (next() < 0.16) return;
    fillShape(g, strip(z + 0.014, end - 0.03, y, y + 0.034), rgb(9, 11, 13, 0.55));
    fillShape(g, strip(z + 0.014, end - 0.03, y, y + 0.004), lit(92, 108, 120, 0.4));
    range(4).forEach(() => {
      const [kind, place] = [next(), next()];
      if (kind < 0.45) return;
      const [x, top] = at(side, AISLE, height(y + 0.018), z + 0.03 + Math.floor(place * 5) * 0.026);
      g.fillStyle = kind > 0.975 ? rgb(255, 150, 86, 0.75) : kind > 0.72 ? rgb(92, 205, 160, 0.7) : rgb(150, 196, 220, 0.55);
      g.beginPath();
      g.arc(x, top, 2.7 / z, 0, Math.PI * 2);
      g.fill();
    });
  });
  g.globalAlpha = 1;
}

/** A lamp on the ceiling and its reflection on the floor. */
function paintCeilingLight(g: Context, z: number) {
  const k = Math.exp(-Math.abs(z - 1.6) * 0.4);
  const panel = (x: number, y: number) => [at(-1, x, y, z), at(1, x, y, z), at(1, x, y, z + 0.3), at(-1, x, y, z + 0.3)];
  fillShape(g, panel(0.045, -0.62), rgb(120 * k, 138 * k, 148 * k, 0.38));
  fillShape(g, panel(0.04, FLOOR + 0.16), rgb(150, 175, 190, 0.1 * k));
}

const wall = (side: Side, from: number, to: number, top: number, bottom: number) => [
  at(side, AISLE, top, from), at(side, AISLE, top, to), at(side, AISLE, bottom, to), at(side, AISLE, bottom, from),
];

function fillShape(g: Context, points: Vec2[], fill: string | CanvasGradient) {
  g.fillStyle = fill;
  g.beginPath();
  points.forEach(([x, y]) => g.lineTo(x, y));
  g.fill();
}

function upDown(g: Context, points: Vec2[], stops: [number, string][]) {
  const heights = points.map(([, y]) => y);
  const gradient = g.createLinearGradient(0, Math.min(...heights), 0, Math.max(...heights));
  stops.forEach(([stop, color]) => gradient.addColorStop(stop, color));
  return gradient;
}

/** A lens blur, made by averaging shifted copies. The edges get darker, more so with `shade`. */
function outOfFocus(source: HTMLCanvasElement, width: number, radius: number, shade: number, dark: (alpha: number) => string) {
  const COPIES = 64;
  const [canvas, g] = sheet(width, width / 2);
  g.imageSmoothingQuality = 'high';
  range(COPIES).forEach((i) => {
    const [angle, far] = [i * 2.4, Math.sqrt(i / COPIES) * radius];
    g.globalAlpha = 1 / (i + 1);
    g.drawImage(source, Math.cos(angle) * far - radius, Math.sin(angle) * far - radius, width + 2 * radius, width / 2 + 2 * radius);
  });
  g.globalAlpha = 1;
  const edges = g.createLinearGradient(0, 0, width, 0);
  ([[0, 0.6], [0.3, 0.32], [0.5, 0.05], [0.8, 0.08], [1, 0.35]] as Vec2[]).forEach(([stop, alpha]) => edges.addColorStop(stop, dark(mix(alpha, 1, shade))));
  g.fillStyle = edges;
  g.fillRect(0, 0, width, width / 2);
  return canvas;
}

function sheet(width: number, height: number): [HTMLCanvasElement, Context] {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  return [canvas, canvas.getContext('2d')!];
}
