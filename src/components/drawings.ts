// Where the parts of each system drawing stand. The words are in content.ts, under the same names.

export type Box = [x: number, y: number, width: number, height: number];
type Layout = {
  name: 'across' | 'down';
  size: [width: number, height: number];
  boxes: Record<string, Box>;
  groups: Record<string, Box>;
  /** Where a group's name starts, clear of the routes. */
  labelAt: number;
  /** One path for each step, and the middle of its number. */
  routes: { path: string; number: [x: number, y: number] }[];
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

const invoices: Drawing = {
  layouts: [{
    name: 'across',
    size: [704, 314],
    boxes: {
      web: [1, 36, 129, 56], api: [184, 36, 129, 56], temporal: [367, 36, 129, 56],
      models: [1, 140, 129, 56], gateway: [184, 140, 129, 56], worker: [367, 140, 129, 56],
      services: [1, 244, 129, 56], broker: [184, 244, 129, 56], relay: [367, 244, 129, 56],
      first: [562, 36, 131, 56], second: [562, 140, 131, 56], third: [562, 244, 131, 56],
    },
    groups: { database: [551, 1, 152, 312] },
    labelAt: 12,
    routes: [
      { path: 'M130 64H184', number: [157, 44] },
      { path: 'M313 64H367', number: [340, 44] },
      { path: 'M431 92V140', number: [451, 116] },
      { path: 'M367 168H130', number: [340, 148] },
      { path: 'M496 168H520V54H562', number: [500, 122] },
      { path: 'M562 76H538V272H130', number: [518, 252] },
    ],
  }, {
    name: 'down',
    size: [320, 600],
    boxes: {
      web: [1, 1, 130, 54], api: [189, 1, 130, 54],
      models: [1, 103, 130, 54], temporal: [189, 103, 130, 54],
      gateway: [1, 205, 130, 54], worker: [189, 205, 130, 54],
      first: [10, 329, 95, 54], second: [112, 329, 96, 54], third: [215, 329, 95, 54],
      relay: [1, 443, 130, 54], broker: [189, 443, 130, 54],
      services: [189, 545, 130, 54],
    },
    groups: { database: [1, 297, 318, 98] },
    labelAt: 70,
    routes: [
      { path: 'M131 28H189', number: [160, 28] },
      { path: 'M254 55V103', number: [254, 79] },
      { path: 'M254 157V205', number: [254, 181] },
      { path: 'M189 232H66V157', number: [160, 232] },
      { path: 'M254 259V278H57V329', number: [160, 278] },
      { path: 'M57 383V470H254V545', number: [57, 419] },
    ],
  }],
  lit: [
    ['web', 'api'],
    ['api', 'temporal'],
    ['temporal', 'worker'],
    ['worker', 'gateway', 'models'],
    ['worker', 'first'],
    ['first', 'relay', 'broker', 'services'],
  ],
  icons: { web: browser, api: shield, models: spark },
};

export const drawings = { careerops, invoices };
