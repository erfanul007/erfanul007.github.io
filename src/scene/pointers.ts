import { boxAt, overlap, type Box } from './boxes';
import type { Pointer } from './chapters/chapter';
import type { Layout } from './layout';
import type { Vec2 } from './math';

/** The orange pointer of the logo, and the plain one of the helpers. */
const ARROWS = {
  erfanul: '<svg viewBox="12.6 10.6 19.2 19.6"><path d="M13.4 11.4l17.6 7.4-7.7 2.9-3 7.7z"/></svg>',
  helper: '<svg viewBox="0 0 15 18"><path d="M1 1l12.5 8.6-6 .9-3.3 5.6z"/></svg>',
};
const WHO: Pointer['who'][] = [0, 1, 2, 3, 'erfanul'];
const COMES_FROM: Vec2 = [70, 70];
const ARROW = 16;

type Cursor = { element: HTMLElement; tag: HTMLElement; at: Vec2; speed: Vec2; on: boolean; side: number; size: Vec2 };

/** The mouse pointers that do the small work. They ride on light springs and sit on the part they work on. */
export class Pointers {
  private readonly cursors: Cursor[];
  /** Measures names. Asking the page for the size of a new tag would hold up the frame. */
  private readonly ruler = document.createElement('canvas').getContext('2d')!;
  private padding: Vec2 = [0, 0];

  constructor(stage: HTMLElement) {
    this.cursors = WHO.map((who) => {
      const element = document.createElement('div');
      element.className = 'pointer';
      element.ariaHidden = 'true';
      element.innerHTML = `${who === 'erfanul' ? ARROWS.erfanul : ARROWS.helper}<span></span>`;
      stage.append(element);
      return { element, tag: element.querySelector('span')!, at: [0, 0], speed: [0, 0], on: false, side: 0, size: [0, 0] };
    });
  }

  measure() {
    const { font, lineHeight, paddingLeft, paddingRight, paddingTop, paddingBottom } = getComputedStyle(this.cursors[0].tag);
    this.ruler.font = font;
    this.padding = [parseFloat(paddingLeft) + parseFloat(paddingRight), parseFloat(paddingTop) + parseFloat(paddingBottom) + parseFloat(lineHeight)];
    for (const cursor of this.cursors) cursor.size = this.sizeOf(cursor.tag.textContent);
  }

  private sizeOf(name: string): Vec2 {
    return [this.ruler.measureText(name).width + this.padding[0], this.padding[1]];
  }

  /** `dt` null puts every pointer straight on its spot. */
  update(pointers: Pointer[], place: (pointer: Pointer) => Vec2, busy: Box[], layout: Layout, seconds: number, dt: number | null) {
    const taken = [...busy];
    this.cursors.forEach((cursor, i) => {
      const pointer = pointers.find(({ who }) => who === WHO[i]);
      cursor.element.style.opacity = pointer ? '1' : '0';
      if (!pointer) return void (cursor.on = false);
      const [x, y] = place(pointer);
      // An arrow whose spot is just outside the window points at the edge.
      const spot: Vec2 = [Math.min(x, layout.width - ARROW * layout.em), y];
      this.move(cursor, i, dt === null ? spot : [spot[0] + Math.sin(seconds / 1.1 + i * 2) * 2, spot[1] + Math.cos(seconds / 1.3 + i) * 2], dt);
      this.dress(cursor, pointer);
      this.placeTag(cursor, taken, layout);
      cursor.element.style.transform = `translate(${cursor.at[0].toFixed(1)}px, ${cursor.at[1].toFixed(1)}px)`;
    });
  }

  /** A light spring with a slight bow, so a pointer swings in and settles in about half a second. */
  private move(cursor: Cursor, i: number, to: Vec2, dt: number | null) {
    if (dt === null) {
      cursor.at = to;
      cursor.speed = [0, 0];
      cursor.on = true;
      return;
    }
    if (!cursor.on) {
      cursor.at = [to[0] + COMES_FROM[0], to[1] + COMES_FROM[1]];
      cursor.speed = [0, 0];
      cursor.on = true;
    }
    const [dx, dy] = [to[0] - cursor.at[0], to[1] - cursor.at[1]];
    const far = Math.hypot(dx, dy) || 1;
    const bow = Math.min(far, 260) * 1.6 * (i % 2 ? 1 : -1);
    const [stiffness, damping] = [110 + i * 14, 18 + i];
    cursor.speed[0] += (dx * stiffness - (dy / far) * bow - cursor.speed[0] * damping) * dt;
    cursor.speed[1] += (dy * stiffness + (dx / far) * bow - cursor.speed[1] * damping) * dt;
    cursor.at[0] += cursor.speed[0] * dt;
    cursor.at[1] += cursor.speed[1] * dt;
  }

  private dress(cursor: Cursor, { name, state, pressed }: Pointer) {
    const look = `pointer ${state}${pressed ? ' pressed' : ''}`;
    if (cursor.element.className !== look) cursor.element.className = look;
    if (cursor.tag.textContent === name) return;
    cursor.tag.textContent = name;
    cursor.size = this.sizeOf(name);
  }

  /** Puts the name on the first free side: right below, left below, right above, left above. With no side free it is hidden. */
  private placeTag(cursor: Cursor, taken: Box[], { width, height, em }: Layout) {
    const [w, h] = cursor.size;
    const onSide = (side: number) => boxAt(cursor.at[0] + (side % 2 ? -w - 2 * em : 13 * em), cursor.at[1] + (side > 1 ? -h - 3 * em : 15 * em), w, h);
    const free = (side: number) => {
      const box = onSide(side);
      const inside = box.left >= 0 && box.right <= width && box.top >= 0 && box.bottom <= height;
      return inside && !taken.some((other) => overlap(box, other));
    };
    // The side it is on comes first, so a tag does not flicker between two.
    const side = [cursor.side, 0, 1, 2, 3].find(free);
    cursor.tag.style.visibility = side === undefined ? 'hidden' : 'visible';
    if (side === undefined) return;
    cursor.side = side;
    const box = onSide(side);
    taken.push(box);
    cursor.tag.style.transform = `translate(${(box.left - cursor.at[0]).toFixed(1)}px, ${(box.top - cursor.at[1]).toFixed(1)}px)`;
  }
}
