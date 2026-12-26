import { DOTS } from './drawing';
import { eachDot } from './lettering';
import { range } from './math';
import { ANSWER } from './pages';

type Paint = { level?: number; hot?: boolean };

const LEFT = 6;
const COUNT = DOTS.width * DOTS.height;
export const SYSTEMS = ANSWER.systems.length;
/** Dots from one system's bar to the next, and the length of one. */
const BAR = { step: 30, length: 26 };
/** A system by its place in the story, 1 first. Its full name with DONE is too long for a line, so that takes the short one. */
export type System = { place: number; name: string; short: string };
export const doneLine = ({ short }: System) => `${short} - DONE`;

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

  /** The screen of a system: its question, how many systems are done, and which one this is. */
  system(question: string, { place, name }: System) {
    this.say(question, 3, { hot: true });
    range(SYSTEMS).forEach((i) => this.fill(LEFT + i * BAR.step, 49, BAR.length, 2, { level: i < place ? 1 : 0.3, hot: i === place - 1 }));
    this.say(name, 55, { level: 0.75 });
  }

  /** What the lead is doing right now, and how far it is. */
  progress([first, second]: [string, string], done: number) {
    this.say(first, 8, { hot: true });
    this.say(second, 20);
    this.bar(38, done);
  }

  bar(y: number, done: number) {
    const PIECES = 29;
    range(PIECES).forEach((i) => {
      const on = i / PIECES < done;
      this.fill(LEFT + i * 4, y, 3, 6, { level: on ? 1 : 0.22, hot: on });
    });
  }

  /** The light on its way, from left to right and again. */
  travellingLight(y: number, seconds: number) {
    this.fill(8 + ((seconds * 26) % 112), y, 3, 3, { hot: true });
  }

  /** Two large lines. */
  announce(first: string, second: string) {
    this.say(first, 7, { size: 2, hot: true });
    this.say(second, 27, { size: 2 });
  }

  /** The answer leaves for the desk. */
  sending(seconds: number) {
    this.announce('SENDING IT', 'TO MY DESK');
    this.dotted(50, LEFT, DOTS.width - LEFT, 2);
    this.travellingLight(49, seconds);
  }

  nameplate() {
    this.say('ERFANUL', 5, { x: 3, size: 3 });
    this.say('SOFTWARE ENGINEER', 36, { x: 13, hot: true });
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
