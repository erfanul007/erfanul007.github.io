import type { Pointer } from './chapters/chapter';
import { ease } from './math';

const WAITS = 1.5;
const EVERY = 4;
const PULLS = 3;
const PULL_TAKES = 1.2;
const PULL_LENGTH = 2.6;
const SCROLLED = 0.12;

/** The orange pointer tugs the server's handle, until the visitor scrolls. */
export class ScrollHint {
  private seconds = 0;
  private ended = false;

  constructor(private readonly words: string) {}

  advance(position: number, dt: number) {
    this.seconds += dt;
    if (position > SCROLLED) this.ended = true;
  }

  get pointer(): Pointer | null {
    if (this.ended || this.seconds < WAITS) return null;
    return { who: 'erfanul', at: 'handle', name: this.words, state: 'erfanul', pressed: this.tug > 0.1 };
  }

  /** How far the server is pulled out right now, in centimetres. */
  get tug() {
    const time = this.seconds - WAITS - 0.6;
    const pull = Math.floor(time / EVERY);
    if (this.ended || time < 0 || pull >= PULLS) return 0;
    const t = (time - pull * EVERY) / PULL_TAKES;
    return t > 1 ? 0 : PULL_LENGTH * ease(1 - Math.abs(t * 2 - 1));
  }
}
