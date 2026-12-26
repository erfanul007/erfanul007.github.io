import { BEZEL } from './drawing';
import type { Layout } from './layout';
import { bump, clamp, mix, ramp, type Vec2, type Vec3 } from './math';
import { startOf, timeIn } from './timeline';

/** A spring that pulls a value to its target. */
class Spring {
  value = 0;
  private speed = 0;
  constructor(
    private readonly stiffness: number,
    private readonly damping: number,
  ) {}
  follow(target: number, dt: number) {
    this.speed += ((target - this.value) * this.stiffness - this.speed * this.damping) * dt;
    this.value += this.speed * dt;
  }
  rest(target = 0) {
    this.value = target;
    this.speed = 0;
  }
}

const TOP = { wide: 69, upright: 59, lying: 58 };
const WIDTH = { wide: 256, upright: 192, lying: 192, small: 120 };
/** Screens of the story, and screens of the Skills stop. */
const LEAVES_SEAT: Vec2 = [1, 1.65];
const COMES_HOME: Vec2 = [0.05, 0.72];
/** This far out of its seat the screen hangs on the lead. */
export const HANGS = 0.95;

/** Where the screen hangs in the window: its middle and half its size, in CSS pixels. */
export type Dock = { x: number; y: number; halfWidth: number; halfHeight: number };

/** A part the lead moves right now. */
type Load = { at: Vec2; name: string };

/** The dot screen on its lead. It hangs in the corner, swings with the scroll and leans against a weight. */
export class HangingScreen {
  private readonly x = new Spring(50, 8);
  private readonly y = new Spring(60, 7);
  private readonly tip = new Spring(50, 6);
  private readonly sagX = new Spring(60, 7);
  private readonly sagY = new Spring(60, 7);
  private pull = 0;
  /** What the gripper holds, and how far it still is from it after a change. */
  private held: { name: string; behind: Vec2 } | null = null;
  private end: Vec2 | null = null;

  constructor(private readonly svg: SVGSVGElement) {}

  /** 0 in its seat in the rack, 1 in the corner of the window. */
  static away(position: number) {
    return ramp(position, ...LEAVES_SEAT) * (1 - ramp(timeIn('skills', position), ...COMES_HOME));
  }

  /** How much the lead and the name below the screen show, 0 to 1. They are gone before the screen moves home. */
  static extras(position: number) {
    const home = startOf('skills');
    return bump(position, LEAVES_SEAT[1], LEAVES_SEAT[1] + 0.2, home - 0.15, home + COMES_HOME[0]);
  }

  dock(position: number, { kind, small, width, margin, textScale }: Layout, startBottom: number): Dock {
    const w = (small ? WIDTH.small : WIDTH[kind]) * textScale;
    const top = TOP[kind] * textScale;
    const right = kind === 'upright' ? 13 * textScale : margin + 1;
    // In an upright window the start text is at the top, so the screen waits below it.
    const below = kind === 'upright' ? Math.max(0, startBottom + 14 - top) * (1 - ramp(position, 0.5, 1.2)) : 0;
    return {
      x: width - right - w / 2 + this.x.value,
      y: top + below + w / 4 + this.y.value,
      halfWidth: w / 2,
      halfHeight: w / 4,
    };
  }

  tilt(mouse: Vec2): Vec3 {
    return [this.tip.value + mouse[1] * 0.1, 0.24 + mouse[0] * 0.14 + this.pull * 0.12, -0.012 + this.tip.value * 0.08 - this.pull * 0.035];
  }

  swing(speed: number, seconds: number, dt: number) {
    const push = Math.tanh(speed * 2.2);
    this.y.follow(-push * 20 + Math.sin(seconds * 1.1) * 3.5, dt);
    this.tip.follow(push * 0.42, dt);
  }

  /** Takes every swing out, for a still picture. */
  still() {
    [this.x, this.y, this.tip].forEach((spring) => spring.rest());
    this.pull = 0;
    this.end = this.held = null;
  }

  /** Draws the lead from the screen to its load, or hanging down with nothing to do. `dt` null means at once. */
  drawLead(position: number, dock: Dock, load: Load | undefined, layout: Layout, dt: number | null) {
    const shown = HangingScreen.extras(position);
    this.svg.style.opacity = shown.toFixed(3);
    const heavy = load ? 1 : 0;
    this.pull = dt === null ? heavy : this.pull + (heavy - this.pull) * (1 - Math.exp(-dt * 6));
    if (!shown) {
      this.end = this.held = null;
      this.sagX.rest();
      this.sagY.rest();
      if (dt !== null) this.x.follow(0, dt);
      return;
    }
    const end = this.reachFor(load ?? { at: restingPlace(dock), name: 'rest' }, dt);
    const from = leadStart(dock, end);
    const lean = ((from[0] - end[0]) / (Math.hypot(from[0] - end[0], from[1] - end[1]) || 1)) * (layout.kind === 'upright' ? 0 : 26) * this.pull;
    const middle = this.sag(from, end, load ? this.pull : 1, dt);
    if (dt === null) this.x.rest(0);
    else this.x.follow(lean, dt);

    const point = ([x, y]: Vec2) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const line = `M${point(end)}Q${point(middle)} ${point(from)}`;
    this.svg.querySelectorAll('path').forEach((path) => path.setAttribute('d', line));
    const gripper = this.svg.querySelector('g')!;
    const angle = (Math.atan2(end[1] - middle[1], end[0] - middle[0]) * 180) / Math.PI - 90;
    const size = (layout.kind === 'upright' ? 0.5 + 0.6 * this.pull : 0.6 + 0.9 * this.pull) * layout.textScale;
    gripper.classList.toggle('closed', load !== undefined);
    gripper.setAttribute('transform', `translate(${point(end)}) rotate(${angle.toFixed(1)}) scale(${size.toFixed(2)})`);
  }

  /** The gripper lets go of one thing and swings over to the next. */
  private reachFor({ at, name }: Load, dt: number | null): Vec2 {
    if (this.held?.name !== name) {
      const behind: Vec2 = this.end && dt !== null ? [this.end[0] - at[0], this.end[1] - at[1]] : [0, 0];
      this.held = { name, behind };
    }
    const left = dt === null ? 0 : Math.exp(-dt * 6);
    const behind = this.held.behind.map((v) => v * left) as Vec2;
    this.held = { name, behind };
    return (this.end = [at[0] + behind[0], at[1] + behind[1]]);
  }

  /** The middle of the lead. It is slack when it takes a load, and straight under the weight or with nothing in it. */
  private sag(from: Vec2, end: Vec2, tight: number, dt: number | null): Vec2 {
    const drop = Math.min(190, 60 + Math.abs(from[0] - end[0]) * 0.16) * (1 - 0.8 * tight);
    const x = (from[0] + end[0]) / 2;
    const y = mix(Math.max(from[1], end[1]), (from[1] + end[1]) / 2, tight) + drop * 0.5;
    const fresh = this.sagX.value === 0 && this.sagY.value === 0;
    if (dt === null || fresh) {
      this.sagX.rest(x);
      this.sagY.rest(y);
    } else {
      this.sagX.follow(x, dt);
      this.sagY.follow(y, dt);
    }
    return [this.sagX.value, this.sagY.value];
  }
}

/** Straight below the place where the lead leaves the screen. */
const restingPlace = ({ x, y, halfWidth, halfHeight }: Dock): Vec2 => [x - halfWidth * 0.7, y + halfHeight * 2.2];

/** Where the lead leaves the screen: from its lower or left edge, towards the part. */
function leadStart({ x, y, halfWidth, halfHeight }: Dock, end: Vec2): Vec2 {
  const down = clamp((end[1] - y) / halfHeight, -1, 1);
  const across = Math.abs(down);
  return [x - halfWidth * (1 - 0.3 * across) - BEZEL * (1 - across), y + (halfHeight + BEZEL) * down];
}
