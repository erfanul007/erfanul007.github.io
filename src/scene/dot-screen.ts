import { eachDot } from './lettering';
import { range } from './math';
import { DOTS } from './renderer';

type Paint = { level?: number; hot?: boolean };

const LEFT = 6;
const COUNT = DOTS.width * DOTS.height;
/** Months of each job, counted from January 2022. */
const CAREER = [[0, 27], [27, 31], [34, 46], [46, 51], [51, 55], [55, 58]];
const SYSTEMS = 5;

/** The picture on the dot screen. Dots change one by one, so a new picture settles and never flashes. */
export class DotScreen {
  /** Brightness and orange for each dot, 0 to 1. */
  private readonly wanted = new Float32Array(COUNT * 2);
  private readonly shown = new Float32Array(COUNT * 2);
  private readonly pace = Float32Array.from({ length: COUNT }, () => 0.15 + Math.random() * 0.3);
  readonly bytes = new Uint8Array(COUNT * 2);

  clear() {
    this.wanted.fill(0);
  }

  /** Moves every dot towards the wanted picture, or straight there. */
  settle(atOnce = false) {
    if (atOnce) this.shown.set(this.wanted);
    for (let i = 0; i < this.wanted.length; i++) {
      this.shown[i] += (this.wanted[i] - this.shown[i]) * this.pace[i >> 1];
      this.bytes[i] = this.shown[i] * 255;
    }
  }

  say(words: string, y: number, { x = LEFT, size = 1, ...paint }: Paint & { x?: number; size?: number } = {}) {
    eachDot(words, x, y, size, (dotX, dotY) => this.dot(dotX, dotY, paint));
  }

  fill(x: number, y: number, width: number, height: number, paint: Paint = {}) {
    for (let i = 0; i < width; i++) for (let j = 0; j < height; j++) this.dot(x + i, y + j, paint);
  }

  dotted(y: number, from: number, to: number, step: number) {
    for (let x = from; x < to; x += step) this.dot(x, y, { level: 0.45 });
  }

  /** The bars of the career, one for each job. */
  career(y: number) {
    CAREER.forEach(([from, to]) => this.fill(LEFT + from * 2, y, (to - from) * 2 - 1, 4));
  }

  /** The screen of a system: its question, how many systems are done, and the years with the company. */
  stage(question: string, current: number, when: string) {
    this.say(question, 3, { hot: true });
    range(SYSTEMS).forEach((i) => this.fill(LEFT + i * 24, 49, 20, 2, { level: i > current ? 0.3 : 1, hot: i === current }));
    this.say(when, 55, { level: 0.75 });
  }

  /** What the lead is doing right now, and how far it is. */
  progress([first, second]: [string, string], done: number) {
    const BARS = 29;
    this.say(first, 8, { hot: true });
    this.say(second, 20);
    range(BARS).forEach((i) => {
      const on = i / BARS < done;
      this.fill(LEFT + i * 4, 38, 3, 6, { level: on ? 1 : 0.22, hot: on });
    });
  }

  nameplate() {
    this.say('ERFANUL', 5, { x: 3, size: 3 });
    this.say('SOFTWARE ENGINEER', 33, { x: 13, hot: true });
    this.career(46);
    this.say('AVAILABLE NOW', 55, { level: 0.75 });
  }

  private dot(x: number, y: number, { level = 1, hot = false }: Paint) {
    const [column, row] = [Math.floor(x), Math.floor(y)];
    if (column < 0 || column >= DOTS.width || row < 0 || row >= DOTS.height) return;
    const i = (row * DOTS.width + column) * 2;
    this.wanted[i] = level;
    this.wanted[i + 1] = hot ? level : 0;
  }
}
