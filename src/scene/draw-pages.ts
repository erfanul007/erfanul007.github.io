import { range } from './math';
import { sheet } from './out-of-focus';
import { ANSWER, HEADER, PAGE, TAB_BAR, TABS, TERMINAL_LINES, type PageName } from './pages';
import careerops from './pictures/careerops.webp?url';
import expensexpert from './pictures/expensexpert.webp?url';
import reonsight from './pictures/reonsight.webp?url';

/** The product pictures show the real apps with made-up data. */
const PICTURES = { careerops, reonsight, expensexpert } satisfies Partial<Record<PageName, string>>;
export const PAGE_COUNT = 1 + Object.keys(PICTURES).length;

const { width: WIDTH, height: HEIGHT } = PAGE;

type Context = CanvasRenderingContext2D;
type Colors = Record<'ink' | 'soft' | 'hot' | 'up', string>;

/** Starts to load the product pictures. */
export const loadPictures = () => Object.entries(PICTURES).map(([name, src]) => ({ name: name as keyof typeof PICTURES, image: Object.assign(new Image(), { src }) }));

/** Draws every page, and hands over each one as it is ready. A picture that does not load is left out. */
export async function drawPages(pictures: ReturnType<typeof loadPictures>, ready: (name: PageName, page: HTMLCanvasElement) => void) {
  ready('terminal', browser(0, terminal));
  await Promise.allSettled(pictures.map(async ({ name, image }) => {
    await image.decode();
    if (name === 'expensexpert') return ready(name, copy(image));
    ready(name, browser(name === 'careerops' ? 1 : 2, (g) => {
      // The last row of a short picture goes on to the end of the page.
      g.drawImage(image, 0, image.height - 1, image.width, 1, 0, HEADER, WIDTH, HEIGHT - HEADER);
      g.drawImage(image, 0, HEADER, WIDTH, (WIDTH / image.width) * image.height);
    }));
  }));
}

function copy(image: HTMLImageElement) {
  const [canvas, g] = sheet(image.width, image.height);
  g.drawImage(image, 0, 0);
  return canvas;
}

function browser(current: number, draw: (g: Context, colors: Colors) => void) {
  const [canvas, g] = sheet(WIDTH, HEIGHT);
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => css.getPropertyValue(`--${name}`).trim();
  const colors: Colors = { ink: read('ink'), soft: read('soft'), hot: read('hot'), up: read('up') };
  const card = (x: number, y: number, width: number, height: number, radius: number, color: string) => {
    g.fillStyle = color;
    g.beginPath();
    g.roundRect(x, y, width, height, radius);
    g.fill();
  };
  card(0, 0, WIDTH, HEIGHT, 0, '#0c0e10');
  draw(g, colors);
  card(0, 0, WIDTH, TAB_BAR, 0, '#14181a');
  card(0, TAB_BAR - 2, WIDTH, HEADER - TAB_BAR + 2, 0, '#23292c');
  range(3).forEach((i) => card(24 + i * 25, 19, 14, 14, 7, '#434c50'));
  TABS.forEach(({ name, left, width }, i) => {
    if (i === current) card(left, 9, width, 50, 10, '#23292c');
    write(g, name, left + 20, 37, `${i === current ? 600 : 400} 21px Barlow`, i === current ? colors.ink : colors.soft);
  });
  card(104, 59, 780, 32, 9, '#0f1315');
  write(g, TABS[current].address, 122, 82, '400 19px Barlow', colors.soft);
  return canvas;
}

function terminal(g: Context, { ink, soft, hot, up }: Colors) {
  const line = (i: number) => ANSWER.top + i * ANSWER.line;
  const say = (words: string, x: number, i: number, color: string, size = 32) => write(g, words, x, line(i), `400 ${size}px "B612 Mono"`, color);
  say('$', 60, 0, hot, 36);
  say('send the question', 104, 0, ink, 36);
  ANSWER.systems.forEach((system, i) => {
    say('+', 60, i + 1, up);
    say(system, 104, i + 1, soft);
    say('checked', 540, i + 1, soft);
  });
  say('$', 60, TERMINAL_LINES - 1 + 0.25, hot, 46);
  say('answer received', 110, TERMINAL_LINES - 1 + 0.25, ink, 46);
}

function write(g: Context, words: string, x: number, y: number, font: string, color: string) {
  g.font = font;
  g.fillStyle = color;
  g.fillText(words, x, y);
}
