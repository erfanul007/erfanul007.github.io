// Where the parts of each system drawing stand. The words are in content.ts, under the same names.

export type Box = [x: number, y: number, width: number, height: number];
/** A shape inside a part: a place that is empty or full, the share of a bar that is kept free, a frame, a cross or a letter. */
export type Mark = { as: 'empty' | 'full' | 'kept' | 'hot' | 'frame' | 'cross' | 'letter'; at: Box };
/** A path, the middle of its number, and the marks that show only in its step. */
type Route = { path: string; number: [x: number, y: number]; marks?: Mark[] };
type Layout = {
  name: 'across' | 'down';
  size: [width: number, height: number];
  boxes: Record<string, Box>;
  groups: Record<string, Box>;
  /** Parts whose notes stand in boxes of their own, one below the other or side by side. The rest list them in a line. */
  inside?: Record<string, 'down' | 'along' | 'none'>;
  marks?: Mark[];
  /** Where a group's name starts, clear of the routes. */
  labelAt: number;
  /** One for each step. */
  routes: Route[];
};
export type Drawing = {
  /** Across the page, and down a phone. */
  layouts: [wide: Layout, tall: Layout];
  /** The parts each step lights up. */
  lit: string[][];
  icons: Record<string, string>;
};

const browser = 'M1 2h12v10H1zM1 5h12';
const spark = 'M7 1l1.6 4.4L13 7 8.6 8.6 7 13 5.4 8.6 1 7l4.4-1.6z';
const lock = 'M3 6h8v7H3zM5 6V4a2 2 0 0 1 4 0v2';
const magnifier = 'M6 1a5 5 0 1 0 0 10A5 5 0 1 0 6 1M9.6 9.6L13 13';
const shield = 'M7 1l5 2v4c0 3-2 5-5 6-3-1-5-3-5-6V3z';

const careerops: Drawing = {
  layouts: [{
    name: 'across',
    size: [704, 314],
    boxes: {
      web: [1, 36, 129, 56], agent: [1, 140, 129, 56], boards: [1, 244, 129, 56],
      proxy: [162, 36, 104, 264],
      rest: [308, 36, 108, 56], oauth: [308, 140, 108, 56], mcp: [308, 244, 108, 56],
      services: [436, 36, 122, 264],
      jobs: [602, 36, 92, 56], resumes: [602, 140, 92, 56], profile: [602, 244, 92, 56],
    },
    groups: { backend: [296, 1, 274, 312], database: [592, 1, 111, 312] },
    inside: { proxy: 'down', services: 'down' },
    labelAt: 12,
    routes: [
      { path: 'M130 64H214V168H308', number: [12, 18] },
      { path: 'M130 168H214V272H602', number: [12, 122] },
      { path: 'M65 196V244', number: [84, 220] },
      { path: 'M130 168H214V272H493V64H602', number: [46, 122] },
      { path: 'M130 64H602', number: [46, 18] },
      { path: 'M130 168H214V272H493V168H602', number: [80, 122] },
      { path: 'M130 64H493V272H602', number: [80, 18] },
    ],
  }, {
    name: 'down',
    size: [320, 610],
    boxes: {
      boards: [170, 1, 149, 54], agent: [170, 86, 149, 54], web: [1, 86, 149, 54],
      proxy: [1, 188, 318, 54],
      rest: [10, 306, 95, 54], oauth: [112, 306, 96, 54], mcp: [215, 306, 95, 54],
      services: [10, 392, 300, 60],
      jobs: [10, 542, 95, 54], resumes: [112, 542, 96, 54], profile: [215, 542, 95, 54],
    },
    groups: { backend: [1, 274, 318, 190], database: [1, 510, 318, 99] },
    labelAt: 64,
    routes: [
      { path: 'M120 140V215H160V306', number: [14, 164] },
      { path: 'M290 140V215H262V542', number: [184, 164] },
      { path: 'M245 86V55', number: [268, 71] },
      { path: 'M290 140V215H262V422H57V542', number: [218, 164] },
      { path: 'M120 140V215H57V542', number: [48, 164] },
      { path: 'M290 140V215H262V422H160V542', number: [252, 164] },
      { path: 'M120 140V215H57V422H262V542', number: [82, 164] },
    ],
  }],
  lit: [
    ['web', 'proxy', 'oauth'],
    ['agent', 'proxy', 'mcp', 'services', 'profile'],
    ['agent', 'boards'],
    ['agent', 'proxy', 'mcp', 'services', 'jobs'],
    ['web', 'proxy', 'rest', 'services', 'jobs'],
    ['agent', 'proxy', 'mcp', 'services', 'resumes'],
    ['web', 'proxy', 'rest', 'services', 'profile'],
  ],
  icons: { web: browser, agent: spark, boards: magnifier, proxy: shield },
};

const INVOICES = 12;
/** One tile for each invoice, in three rows. */
const tiles = (left: number, top: number, width: number, height: number, gap: number): Box[] =>
  Array.from({ length: INVOICES }, (_, i) => [left + (i % 4) * (width + gap), top + Math.floor(i / 4) * (height + gap), width, height]);
/** The part of a bar between two shares of its width. */
const stretch = ([x, y, width, height]: Box, from: number, to: number): Box => [x + width * from, y, width * (to - from), height];

/** Shares of a worker's memory. Kept is what its invoices may still need. */
type Memory = { used: number; kept: number };
const EMPTY: Memory = { used: 0, kept: 0 };
/** A worker between two runs, at the start of its invoices, and near the end of them. */
const IDLE: Memory = { used: 0.12, kept: 0 };
const EARLY: Memory = { used: 0.3, kept: 0.45 };
const LATE: Memory = { used: 0.6, kept: 0.15 };

type Places = { queue: Box[]; results: Box[]; memoryA: Box; memoryB: Box; progress: Box; letter: Box; transaction: Box; busy: Box; chosen: Box; crash: Box };
/** One run of twelve invoices, step by step. An invoice that neither waits nor is saved is with a worker. */
const run = ({ queue, results, memoryA, memoryB, progress, letter, transaction, busy, chosen, crash }: Places) => {
  const state = (waiting: number, saved: number, a: Memory, b: Memory): Mark[] => [
    ...queue.map((at, i): Mark => ({ as: i < waiting ? 'full' : 'empty', at })),
    ...results.map((at, i): Mark => ({ as: i < saved ? 'full' : 'empty', at })),
    ...([[memoryA, a], [memoryB, b]] as const).flatMap(([bar, { used, kept }]): Mark[] => [
      { as: 'empty', at: bar },
      { as: 'full', at: stretch(bar, 0, used) },
      { as: 'kept', at: stretch(bar, used, used + kept) },
    ]),
    { as: 'empty', at: progress },
    { as: 'full', at: stretch(progress, 0, saved / INVOICES) },
    { as: 'empty', at: letter },
  ];
  return {
    still: [...state(3, 7, EARLY, LATE), { as: 'frame', at: transaction }] as Mark[],
    steps: [
      // The run is asked for.
      state(0, 0, IDLE, IDLE),
      // Every invoice waits in the queue.
      [...state(INVOICES, 0, IDLE, IDLE), ...queue.map((at): Mark => ({ as: 'hot', at }))],
      // Worker A takes an invoice and keeps memory free for it.
      [...state(10, 0, IDLE, EARLY), { as: 'hot', at: queue[10] }, { as: 'hot', at: stretch(memoryA, IDLE.used, EARLY.used + EARLY.kept) }],
      // One model is busy, so the gateway chooses the other.
      [...state(6, 4, EARLY, EARLY), { as: 'cross', at: busy }, { as: 'frame', at: chosen }],
      // A result is saved.
      [...state(3, 7, EARLY, LATE), { as: 'hot', at: results[7] }],
      // Worker B crashes, and its invoice waits again.
      [...state(2, 8, LATE, EMPTY), { as: 'hot', at: queue[2] }, { as: 'cross', at: crash }],
      // The last result and the message are saved together.
      [...state(0, INVOICES, IDLE, IDLE), { as: 'hot', at: progress }, { as: 'letter', at: letter }, { as: 'frame', at: transaction }],
    ] as Mark[][],
  };
};
const withMarks = (routes: Route[], marks: Mark[][]): Route[] => routes.map((route, i) => ({ ...route, marks: marks[i] }));
const across = run({
  queue: tiles(298, 92, 22, 28, 5), results: tiles(372, 328, 17, 13, 5),
  memoryA: [462, 90, 90, 9], memoryB: [462, 176, 90, 9],
  progress: [266, 344, 86, 9], letter: [184, 334, 36, 26], transaction: [148, 296, 215, 92],
  busy: [682, 84, 8, 8], chosen: [614, 113, 81, 34], crash: [540, 132, 10, 10],
});
const down = run({
  queue: tiles(11, 151, 26, 17, 4), results: tiles(218, 437, 17, 7, 3),
  memoryA: [190, 134, 119, 9], memoryB: [190, 198, 119, 9],
  progress: [122, 446, 76, 9], letter: [48, 439, 30, 21], transaction: [14, 409, 194, 62],
  busy: [89, 281, 7, 7], chosen: [101, 285, 85, 24], crash: [298, 172, 10, 10],
});

const invoices: Drawing = {
  layouts: [
    {
      name: 'across',
      size: [704, 406],
      boxes: {
        web: [1, 88, 96, 56], api: [132, 36, 120, 160], temporal: [288, 36, 124, 160],
        workerA: [452, 36, 110, 74], workerB: [452, 122, 110, 74], gateway: [606, 36, 97, 160],
        customerA: [144, 268, 330, 124], customerB: [486, 268, 205, 124],
        relay: [1, 268, 96, 56], broker: [1, 348, 96, 56],
      },
      groups: { workers: [441, 1, 132, 206], database: [132, 236, 571, 168] },
      inside: { api: 'down', gateway: 'down', customerA: 'along', customerB: 'along' },
      marks: across.still,
      labelAt: 12,
      routes: withMarks([
        { path: 'M97 116H236V268', number: [114, 96] },
        { path: 'M252 116H288', number: [270, 96] },
        { path: 'M412 73H452', number: [426, 53] },
        { path: 'M562 159H606', number: [590, 139] },
        { path: 'M507 196V222H420V268', number: [464, 222] },
        { path: 'M452 159H412', number: [426, 179] },
        { path: 'M144 296H49V348', number: [115, 276] },
      ], across.steps),
    },
    {
      name: 'down',
      size: [320, 610],
      boxes: {
        web: [1, 1, 80, 64], api: [114, 1, 205, 64],
        temporal: [1, 99, 140, 120], workerA: [180, 99, 139, 56], workerB: [180, 163, 139, 56],
        gateway: [1, 253, 284, 64],
        customerA: [10, 381, 300, 94], customerB: [110, 483, 200, 34],
        relay: [1, 555, 130, 54], broker: [189, 555, 130, 54],
      },
      groups: { database: [1, 349, 318, 178] },
      inside: { workerA: 'none', workerB: 'none', gateway: 'along', customerA: 'along', customerB: 'none' },
      marks: down.still,
      labelAt: 12,
      routes: withMarks([
        { path: 'M81 33H114', number: [97, 33] },
        { path: 'M216 65V82H71V99', number: [146, 82] },
        { path: 'M141 127H180', number: [160, 127] },
        { path: 'M250 219V236H143V253', number: [196, 236] },
        { path: 'M302 219V381', number: [302, 333] },
        { path: 'M180 191H141', number: [160, 191] },
        { path: 'M57 475V582H189', number: [57, 541] },
      ], down.steps),
    },
  ],
  lit: [
    ['web', 'api', 'customerA'],
    ['api', 'temporal'],
    ['temporal', 'workerA'],
    ['workerB', 'gateway'],
    ['workerB', 'customerA'],
    ['workerB', 'temporal'],
    ['customerA', 'relay', 'broker'],
  ],
  icons: { customerB: lock },
};

export const drawings = { careerops, invoices };
