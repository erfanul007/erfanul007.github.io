import type { Renderer } from './renderer';

/** Frames that are judged together, and the share of long ones that makes them slow. */
const WINDOW = 90;
const SHARE = 1 / 3;
/** Seconds. A phone in battery saving draws 30 frames a second on purpose, so the offer starts above that. */
const LONG_FRAME = 0.025;
const VERY_LONG_FRAME = 0.04;
const PIXEL_RATIOS = [2, 1.5, 1.2];

/** Makes the scene lighter while frames stay long. */
export class SlowDevice {
  private step = 0;
  private frames = 0;
  private long = 0;
  private veryLong = 0;
  private told = false;

  constructor(
    private readonly renderer: Renderer,
    private readonly onLighter: () => void,
    private readonly onStillSlow: () => void,
  ) {}

  get pixelRatio() {
    return Math.min(devicePixelRatio || 1, PIXEL_RATIOS[Math.min(this.step, PIXEL_RATIOS.length - 1)]);
  }

  frame(seconds: number) {
    this.frames++;
    if (seconds > LONG_FRAME) this.long++;
    if (seconds > VERY_LONG_FRAME) this.veryLong++;
    if (this.frames < WINDOW) return;
    const [slow, verySlow] = [this.long, this.veryLong].map((count) => count > WINDOW * SHARE);
    this.frames = this.long = this.veryLong = 0;
    if (!slow) return;
    this.step++;
    if (this.step < PIXEL_RATIOS.length) this.onLighter();
    else if (!this.renderer.coarse) this.renderer.coarse = true;
    else if (verySlow && !this.told) {
      this.told = true;
      this.onStillSlow();
    }
  }
}
