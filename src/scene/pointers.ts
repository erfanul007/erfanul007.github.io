import { boxAt, overlap, type Box } from './boxes';
import type { Pointer } from './chapters/chapter';
import { iconOf, iconTurnOf, poseOf } from './characters';
import type { Layout } from './layout';
import { clamp, type Vec2 } from './math';

/** The orange pointer of the logo, and the plain one of the helpers. */
const ARROWS = {
  erfanul: '<svg viewBox="12.6 10.6 19.2 19.6"><path d="M13.4 11.4l17.6 7.4-7.7 2.9-3 7.7z"/></svg>',
  helper: '<svg viewBox="0 0 15 18"><path d="M1 1l12.5 8.6-6 .9-3.3 5.6z"/></svg>',
};
const WHO: Pointer['who'][] = [0, 1, 2, 3, 'erfanul'];
const ARROW = 16;
const ICON = 14;
/** Seconds before the first helper leaves the light, so a job that is over by then sends nobody, and between two helpers. */
const GETS_READY = 0.12;
const IN_TURN = 0.07;
/** Closer than this a pointer has arrived, in units of 16 pixels to the rem. */
const ARRIVED = 26;
/** From here on a pointer on its way home shrinks into the light. */
const MELTS = 90;
const CIRCLE = 48;

type Cursor = {
  element: HTMLElement;
  arrow: SVGElement;
  trail: HTMLElement;
  icon: SVGElement;
  tag: HTMLElement;
  words: Text;
  at: Vec2;
  speed: Vec2;
  /** Out of the light, whether at work or on the way. */
  out: boolean;
  arrived: boolean;
  /** On the way home. It finishes that trip before it takes a new job. */
  leaves: boolean;
  /** Seconds it still waits in the light. */
  waits: number;
  /** Seconds since it has arrived. */
  there: number;
  scale: number;
  side: number;
  size: Vec2;
};

type Surroundings = { place: (pointer: Pointer) => Vec2; light: Vec2 | null; busy: Box[]; layout: Layout; seconds: number };

/** The mouse pointers that do the small work. They come out of the orange light, work on a part and go home into the light. */
export class Pointers {
  /** Swells the light when a pointer leaves it or comes home, 0 to 1. */
  pulse = 0;
  private readonly cursors: Cursor[];
  /** Measures names. Asking the page for the size of a new tag would hold up the frame. */
  private readonly ruler = document.createElement('canvas').getContext('2d')!;
  private padding: Vec2 = [0, 0];

  constructor(stage: HTMLElement) {
    this.cursors = WHO.map((who) => {
      const element = document.createElement('div');
      element.className = 'pointer';
      element.ariaHidden = 'true';
      element.innerHTML = `<i></i>${who === 'erfanul' ? ARROWS.erfanul : ARROWS.helper}<span><svg viewBox="0 0 10 10"></svg></span>`;
      stage.append(element);
      const tag = element.querySelector('span')!;
      const words = tag.appendChild(new Text());
      const [arrow, icon] = element.querySelectorAll('svg');
      const trail = element.querySelector('i')!;
      return { element, arrow, trail, icon, tag, words, at: [0, 0], speed: [0, 0], out: false, arrived: false, leaves: false, waits: 0, there: 0, scale: 0, side: 0, size: [0, 0] };
    });
  }

  measure() {
    const { font, lineHeight, paddingLeft, paddingRight, paddingTop, paddingBottom } = getComputedStyle(this.cursors[0].tag);
    this.ruler.font = font;
    this.padding = [parseFloat(paddingLeft) + parseFloat(paddingRight), parseFloat(paddingTop) + parseFloat(paddingBottom) + parseFloat(lineHeight)];
    // An empty name is measured again when the pointer is next dressed.
    for (const { words } of this.cursors) words.data = '';
  }

  /** `dt` null puts every pointer straight on its spot. */
  update(pointers: Pointer[], around: Surroundings, dt: number | null) {
    const { layout, seconds } = around;
    this.pulse = dt === null ? 0 : this.pulse * Math.exp(-dt * 6);
    const taken = [...around.busy];
    const shown = this.cursors.flatMap((cursor, i) => {
      const wanted = pointers.find(({ who }) => who === WHO[i]);
      cursor.leaves = dt !== null && cursor.out && (cursor.leaves || !wanted);
      const pointer = cursor.leaves ? undefined : wanted;
      if (!pointer && !cursor.leaves) {
        this.hide(cursor);
        return [];
      }
      const work = pointer && this.spotOf(pointer, around);
      const home = homeOf(around.light, work ?? cursor.at, layout);
      if (dt === null) this.put(cursor, work!);
      else if (work) this.goTo(cursor, i, work, home, layout, seconds, dt);
      else this.goHome(cursor, i, home, layout, dt);
      return cursor.out ? [{ cursor, pointer }] : [];
    });
    // Every arrow has its new place now, so the names can keep clear of them.
    for (const { cursor, pointer } of shown) {
      this.dress(cursor, pointer, layout);
      if (cursor.arrived) this.placeTag(cursor, taken, layout);
      cursor.element.style.opacity = Math.min(1, cursor.scale * 2.5).toFixed(2);
      cursor.element.style.transform = `translate(${cursor.at[0].toFixed(1)}px, ${cursor.at[1].toFixed(1)}px) scale(${cursor.scale.toFixed(3)})`;
    }
  }

  /** An arrow whose spot is just outside the window points at the edge. */
  private spotOf(pointer: Pointer, { place, layout }: Surroundings): Vec2 {
    const [x, y] = place(pointer);
    return [Math.min(x, layout.width - ARROW * layout.textScale), y];
  }

  private hide(cursor: Cursor) {
    cursor.element.style.opacity = '0';
    cursor.out = cursor.arrived = false;
    cursor.scale = 0;
  }

  private put(cursor: Cursor, at: Vec2) {
    Object.assign(cursor, { at, speed: [0, 0], out: true, arrived: true, there: 0, scale: 1 });
  }

  private goTo(cursor: Cursor, i: number, work: Vec2, home: Vec2, { textScale }: Layout, seconds: number, dt: number) {
    if (!cursor.out) {
      Object.assign(cursor, { at: home, speed: [0, 0], out: true, arrived: false, waits: GETS_READY + (i % 4) * IN_TURN, there: 0, scale: 0 });
    }
    if (cursor.waits > 0) {
      cursor.at = home;
      cursor.waits -= dt;
      if (cursor.waits <= 0) this.pulse = 1;
      return;
    }
    if (Math.hypot(work[0] - cursor.at[0], work[1] - cursor.at[1]) < ARRIVED * textScale) cursor.arrived = true;
    if (cursor.arrived) cursor.there += dt;
    // Erfanul goes around the part once, in a circle that closes on the spot.
    const look = WHO[i] === 'erfanul' ? CIRCLE * textScale * Math.exp(-cursor.there * 2.5) * Math.min(1, cursor.there * 6) : 0;
    const sway: Vec2 = [Math.sin(seconds / 1.1 + i * 2) * 2, Math.cos(seconds / 1.3 + i) * 2];
    this.move(cursor, i, [work[0] + sway[0] + Math.cos(cursor.there * 8) * look, work[1] + sway[1] + Math.sin(cursor.there * 8) * look], dt);
    cursor.scale += (1 - cursor.scale) * (1 - Math.exp(-dt * 11));
  }

  private goHome(cursor: Cursor, i: number, home: Vec2, { textScale }: Layout, dt: number) {
    cursor.arrived = false;
    this.move(cursor, i, home, dt);
    const far = Math.hypot(home[0] - cursor.at[0], home[1] - cursor.at[1]) / textScale;
    cursor.scale += (Math.min(1, far / MELTS) - cursor.scale) * (1 - Math.exp(-dt * 14));
    if (cursor.waits <= 0 && cursor.scale > 0.15) return;
    if (cursor.waits <= 0) this.pulse = 1;
    this.hide(cursor);
  }

  /** A light spring with a slight bow, so a pointer swings in and settles in about half a second. */
  private move(cursor: Cursor, i: number, to: Vec2, dt: number) {
    const [dx, dy] = [to[0] - cursor.at[0], to[1] - cursor.at[1]];
    const far = Math.hypot(dx, dy) || 1;
    const bow = Math.min(far, 260) * 1.6 * (i % 2 ? 1 : -1);
    const [stiffness, damping] = [110 + i * 14, 18 + i];
    cursor.speed[0] += (dx * stiffness - (dy / far) * bow - cursor.speed[0] * damping) * dt;
    cursor.speed[1] += (dy * stiffness + (dx / far) * bow - cursor.speed[1] * damping) * dt;
    cursor.at = [cursor.at[0] + cursor.speed[0] * dt, cursor.at[1] + cursor.speed[1] * dt];
  }

  /** Colour, name and posture. On the way it has the colour of the light, leans into its flight and draws a trail. */
  private dress(cursor: Cursor, pointer: Pointer | undefined, { textScale }: Layout) {
    const { element, arrived, speed } = cursor;
    const state = pointer?.state ?? (element.classList.contains('checked') ? 'checked' : 'working');
    const look = `pointer ${state}${arrived ? ' arrived' : ''}${arrived && pointer?.pressed ? ' pressed' : ''}`;
    if (element.className !== look) element.className = look;

    const fast = Math.hypot(...speed);
    const { turn, lift } = poseOf(arrived ? pointer?.task : undefined);
    const lean = Math.max(-24, Math.min(24, speed[0] * 0.03));
    cursor.arrow.style.transform = `translateY(${(-lift * textScale).toFixed(1)}px) rotate(${(turn + lean).toFixed(1)}deg)`;
    cursor.trail.style.transform = `rotate(${Math.atan2(-speed[1], -speed[0]).toFixed(3)}rad) scaleX(${arrived ? 0 : Math.min(1, fast / 900).toFixed(3)})`;
    if (!pointer) return;

    const icon = iconOf(pointer.task, state === 'checked');
    cursor.icon.style.transform = `rotate(${iconTurnOf(pointer.task).toFixed(0)}deg)`;
    if (cursor.words.data === pointer.name) return;
    cursor.words.data = pointer.name;
    cursor.icon.innerHTML = icon;
    cursor.icon.toggleAttribute('hidden', !icon);
    cursor.size = [this.ruler.measureText(pointer.name).width + this.padding[0] + (icon ? ICON * textScale : 0), this.padding[1]];
  }

  /** Puts the name on the first free side: right below, left below, right above, left above. It covers another arrow only when every other side is taken, and with no side free it is hidden. */
  private placeTag(cursor: Cursor, taken: Box[], { width, height, textScale }: Layout) {
    const [w, h] = cursor.size;
    const onSide = (side: number) => boxAt(cursor.at[0] + (side % 2 ? -w - 2 * textScale : 13 * textScale), cursor.at[1] + (side > 1 ? -h - 3 * textScale : 15 * textScale), w, h);
    const arrows = this.cursors.filter((other) => other.out && other !== cursor).map(({ at: [x, y] }) => boxAt(x, y, ARROW * textScale, ARROW * textScale));
    const free = (taken: Box[]) => (side: number) => {
      const box = onSide(side);
      const inside = box.left >= 0 && box.right <= width && box.top >= 0 && box.bottom <= height;
      return inside && !taken.some((other) => overlap(box, other));
    };
    // The side it is on comes first, so a tag does not flicker between two.
    const sides = [cursor.side, 0, 1, 2, 3];
    const side = sides.find(free([...taken, ...arrows])) ?? sides.find(free(taken));
    cursor.tag.style.visibility = side === undefined ? 'hidden' : 'visible';
    if (side === undefined) return;
    cursor.side = side;
    const box = onSide(side);
    taken.push(box);
    cursor.tag.style.transform = `translate(${(box.left - cursor.at[0]).toFixed(1)}px, ${(box.top - cursor.at[1]).toFixed(1)}px)`;
  }
}

/** Where the light is. From outside the window a pointer comes in over the nearest edge. */
function homeOf(light: Vec2 | null, otherwise: Vec2, { width, height }: Layout): Vec2 {
  const [x, y] = light ?? otherwise;
  return [clamp(x, -ARROW, width + ARROW), clamp(y, -ARROW, height + ARROW)];
}
