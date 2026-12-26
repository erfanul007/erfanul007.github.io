import { random, range, type Vec2 } from './math';
import { outOfFocus, sheet, type RoomPicture } from './out-of-focus';

// The room behind the desk in the evening: lamp light on a wall, and Berlin in the window. Always out of focus.

const WIDTH = 1536;
const HEIGHT = 768;
const WINDOW = { left: 930, top: 60, width: 400, height: 520 };
const [SILL, FRAME] = [WINDOW.top + WINDOW.height, 16];
const HOUSE = 27;
/** The television tower stands this far from the left edge of the window. */
const TOWER = 205;

type Stops = [at: number, color: string][];

export function paintWarmRoom(): RoomPicture {
  const [canvas, g] = sheet(WIDTH, HEIGHT);
  const next = random(23);
  const fill = (x: number, y: number, width: number, height: number, style: string | CanvasGradient) => {
    g.fillStyle = style;
    g.fillRect(x, y, width, height);
  };
  const colored = (gradient: CanvasGradient, stops: Stops) => {
    stops.forEach(([at, color]) => gradient.addColorStop(at, color));
    return gradient;
  };
  const { left, top, width, height } = WINDOW;

  fill(0, 0, WIDTH, HEIGHT, '#15110f');
  fill(left - FRAME, top - FRAME, width + 2 * FRAME, height + 2 * FRAME, '#2b241f');
  fill(left, top, width, height, colored(g.createLinearGradient(0, top, 0, SILL), [[0, '#0f1826'], [0.55, '#24334a'], [0.85, '#60464a'], [1, '#8a5a40']]));
  range(15).forEach((i) => {
    const [x, tall] = [left + i * HOUSE, 70 + next() * 120];
    fill(x, SILL - tall, Math.min(HOUSE + 1, left + width - x), tall, '#0c0f16');
    range(16).forEach(() => {
      if (next() < 0.45) return;
      fill(x + 3 + next() * 20, SILL - tall + 6 + next() * (tall - 14), 4, 5, `rgb(255 ${Math.floor(180 + next() * 60)} 120)`);
    });
  });
  const dot = (x: number, y: number, radius: number, color: string) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, radius, 0, Math.PI * 2);
    g.fill();
  };
  const tower = left + TOWER;
  fill(tower - 3, SILL - 350, 6, 350, '#0b0e14');
  fill(tower - 1, SILL - 450, 2, 110, '#0b0e14');
  dot(tower, SILL - 330, 17, '#0b0e14');
  dot(tower, SILL - 448, 5, '#ff6a55');

  fill(left + 196, top, 9, height, '#2b241f');
  ([[left - 80, 74], [left + width + 6, 84]] as Vec2[]).forEach(([x, wide]) =>
    fill(x, 20, wide, 640, colored(g.createLinearGradient(x, 0, x + wide, 0), [[0, '#241d19'], [0.3, '#372b24'], [0.5, '#221b17'], [0.8, '#32271f'], [1, '#1d1714']])),
  );

  g.globalCompositeOperation = 'screen';
  fill(0, 0, WIDTH, HEIGHT, colored(g.createRadialGradient(560, 330, 0, 560, 330, 620), [
    [0, 'rgb(255 190 124 / .5)'], [0.25, 'rgb(210 130 74 / .27)'], [0.6, 'rgb(120 68 38 / .11)'], [1, 'transparent'],
  ]));
  return { soft: outOfFocus(canvas, 512, 7)[0], clear: outOfFocus(canvas, 768, 7)[0] };
}
