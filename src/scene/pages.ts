// What the pages on the laptop and on the phone show, and where.

export type PageName = 'terminal' | 'careerops' | 'reonsight' | 'expensexpert';

/** The laptop's browser, in pixels of a page. */
export const PAGE = { width: 1200, height: 767 };
export const TABS = [
  { name: 'erfanul.com', address: 'erfanul.com', left: 104, width: 210 },
  { name: 'CareerOps', address: 'careerops.erfanul.com', left: 320, width: 210 },
  { name: 'ReonSight AI', address: 'ReonSight AI', left: 536, width: 230 },
];
export const [TAB_BAR, HEADER] = [52, 100];

type At = [x: number, y: number];

/** Where something is on a page, as shares of its width and height. */
const onLaptop = (x: number, y: number): At => [x / PAGE.width, y / PAGE.height];
const onPicture = (x: number, y: number) => onLaptop(x, HEADER + y);
export const ON_PAGE = {
  careeropsTab: onLaptop(TABS[1].left + 150, 34),
  reonsightTab: onLaptop(TABS[2].left + 170, 34),
  score: onPicture(728, 262),
  savedJobs: onPicture(1010, 500),
  /** On the phone, whose picture is 540 by 1176. */
  repayment: [452 / 540, 790 / 1176] as At,
};

export const ANSWER = { top: 176, line: 58, systems: ['dental platform', 'bid platform', 'AI assistant', 'safety software', 'invoice checks'] };
/** Lines the terminal writes one after another: the question, the five systems and the answer. */
export const TERMINAL_LINES = ANSWER.systems.length + 2;
/** Share of the terminal's page that is written after this many lines. */
export const writtenAfter = (lines: number) => (lines >= TERMINAL_LINES ? 1 : (ANSWER.top - 42 + Math.floor(lines) * ANSWER.line) / PAGE.height);
