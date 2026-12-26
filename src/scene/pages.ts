// What the pages on the laptop and on the phone show, and where.

export type PageName = 'terminal' | 'hello' | 'careerops' | 'reonsight' | 'expensexpert';

/** The laptop's browser, in pixels of a page. */
export const PAGE = { width: 1200, height: 767 };
export const TABS = [
  { name: 'erfanul.com', address: 'erfanul.com', left: 104, width: 210 },
  { name: 'CareerOps', address: 'careerops.erfanul.com', left: 320, width: 210 },
  { name: 'ReonSight AI', address: 'ReonSight AI', left: 536, width: 230 },
];
export const [TAB_BAR, HEADER] = [52, 100];

type At = [x: number, y: number];
/** How far a terminal has written: everything above `top`, and the line from there to `bottom` up to `across`. In shares of the page. */
export type Written = [top: number, bottom: number, across: number];
export const ALL_WRITTEN: Written = [1, 1, 1];

/** Where something is on a page, as shares of its width and height. */
const onLaptop = (x: number, y: number): At => [x / PAGE.width, y / PAGE.height];
const onPicture = (x: number, y: number) => onLaptop(x, HEADER + y);
/** Read off the pictures careerops.webp and expensexpert.webp. New pictures need new places. */
export const ON_PAGE = {
  erfanulTab: onLaptop(TABS[0].left + 160, 34),
  careeropsTab: onLaptop(TABS[1].left + 150, 34),
  reonsightTab: onLaptop(TABS[2].left + 170, 34),
  score: onPicture(728, 262),
  savedJobs: onPicture(1010, 500),
  /** On the phone, whose picture is 540 by 1176. */
  repayment: [452 / 540, 790 / 1176] as At,
};

export const ANSWER = { top: 176, line: 58, systems: ['dental platform', 'bid platform', 'AI assistant', 'invoice checks'] };
/** Lines the terminal writes one after another: the question, the systems and the answer. */
export const TERMINAL_LINES = ANSWER.systems.length + 2;
/** The terminal at Projects writes whole lines. */
export function writtenAfter(lines: number): Written {
  if (lines >= TERMINAL_LINES) return ALL_WRITTEN;
  const end = (ANSWER.top - 42 + lines * ANSWER.line) / PAGE.height;
  return [end, end, 1];
}

/** The terminal at Contact. `y` is where a line stands. */
export const HELLO = [
  { words: 'say hello', x: 184, y: 330, size: 116 },
  { words: 'Software Engineer', x: 66, y: 460, size: 50 },
  { words: 'Berlin, available now', x: 66, y: 540, size: 42 },
];
/** Width of a letter of the terminal's font, in shares of its size. */
export const LETTER_WIDTH = 0.65;

/** The terminal at Contact types letter by letter. `done` is how far each line is. */
export function typedHello(done: number[]): Written {
  const i = done.findIndex((share) => share < 1);
  if (i < 0) return ALL_WRITTEN;
  const { words, x, y, size } = HELLO[i];
  const letters = Math.floor(done[i] * words.length);
  return [(y - size) / PAGE.height, (y + size * 0.3) / PAGE.height, (x + letters * LETTER_WIDTH * size) / PAGE.width];
}
