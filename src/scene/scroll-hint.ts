import type { Pointer } from './chapters/chapter';
import { ease } from './math';

/** Seconds until the pointer comes, and from there to its first pull. */
const WAITS = 1.5;
const PAUSE = 0.6;
/** It pulls this many times. A pull starts every so many seconds and takes `PULL_TAKES`. */
const PULLS = 3;
const EVERY = 4;
const PULL_TAKES = 1.2;
/** Centimetres. */
const PULL_LENGTH = 2.6;
/** Screens after which the visitor has understood. */
const SCROLLED = 0.005;

/** The orange pointer tugs the server's handle, until the visitor scrolls. */
export class ScrollHint {
  private seconds = 0;
  private endedAt = Infinity;

  constructor(private readonly words: string) {}

  advance(position: number, dt: number) {
    this.seconds += dt;
    if (position > SCROLLED) this.endedAt = Math.min(this.endedAt, this.seconds);
  }

  get pointer(): Pointer | null {
    if (this.endedAt < Infinity || this.seconds < WAITS) return null;
    return { who: 'erfanul', at: 'handle', name: this.words, state: 'erfanul', pressed: this.tug > 0.1 };
  }

  /** How far the server is pulled out right now, in centimetres. A pull that a scroll interrupts still ends softly. */
  get tug() {
    const time = this.seconds - WAITS - PAUSE;
    const pull = Math.floor(time / EVERY);
    if (time < 0 || pull >= PULLS || pull * EVERY + WAITS + PAUSE > this.endedAt) return 0;
    const t = (time - pull * EVERY) / PULL_TAKES;
    return t > 1 ? 0 : PULL_LENGTH * ease(1 - Math.abs(t * 2 - 1));
  }
}
