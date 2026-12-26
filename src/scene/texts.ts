import { boxAt, nearestFree, NOWHERE, type Box } from './boxes';
import type { Span } from './chapters/chapter';
import type { Reading } from './framing';
import type { Layout } from './layout';
import { bump, clamp, ease, mix, type Vec2 } from './math';
import type { SpotName } from './stage';
import { restIn, landing, stopTimes } from './timeline';

/** Screens. */
const FADE = { in: 0.25, out: 0.22 };
/** Screens the part needs to make room for a text, and to grow back. */
const STEP_BACK = 0.6;
/** Screens before a text comes and after it is gone, in which the buttons give up or take over its place. */
const MAKES_ROOM = 0.3;
/** Pixels a text moves while it fades. */
const DRIFT = 18;

type TextBlock = { element: HTMLElement; time: Span; first: boolean; width: number; height: number; box: Box; onRight: boolean };
type Button = { element: HTMLElement; spot: SpotName; time: Span; size: Vec2; shown: boolean };

/** The texts and buttons that already are in the page, shown at their time in the story. */
export class Texts {
  private readonly texts: TextBlock[];
  private readonly buttons: Button[];
  private readonly openMap = document.querySelector<HTMLElement>('.open-map')!;
  private mapButton: Box = NOWHERE;
  /** Where the orange pointer waits: low on the email button, under its words. */
  emailButton: Vec2 = [0, 0];

  constructor(stage: HTMLElement) {
    const section = (id: string) => stage.querySelector<HTMLElement>(`#${id}`)!;
    this.texts = stopTimes.flatMap(({ id, texts }) => {
      const blocks = [...section(id).querySelectorAll<HTMLElement>('.text')];
      return texts.map((time, i) => ({ element: blocks[i], time, first: id === 'start', width: 0, height: 0, box: NOWHERE, onRight: false }));
    });
    this.buttons = stopTimes.flatMap(({ id, points }) => {
      const folds = [...section(id).querySelectorAll<HTMLElement>('.folds > .fold')];
      return Object.entries(points).map(([name, { spot, time }]) => ({
        element: folds.find((fold) => fold.dataset.name === name)!,
        spot,
        time,
        size: [0, 0] as Vec2,
        shown: false,
      }));
    });
  }

  /** Reads every size once, so that no frame has to ask the page for its layout. */
  measure({ kind, width }: Layout) {
    for (const text of this.texts) {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = text.element;
      text.width = offsetWidth;
      text.height = offsetHeight;
      text.onRight = kind !== 'upright' && offsetLeft > width / 2 - offsetWidth / 2;
      text.box = boxAt(offsetLeft, kind === 'upright' ? offsetTop : offsetTop - offsetHeight / 2, offsetWidth, offsetHeight);
    }
    for (const button of this.buttons) button.size = [button.element.offsetWidth, button.element.offsetHeight];
    this.mapButton = this.openMap.getBoundingClientRect();
    const { element, box } = this.texts[this.texts.length - 1];
    const email = element.querySelector<HTMLElement>('.links > *')!;
    this.emailButton = [box.left + email.offsetLeft + email.offsetWidth * 0.75, box.top + email.offsetTop + email.offsetHeight * 0.85];
  }

  /** Bottom of the start text in an upright window, in CSS pixels. */
  get startBottom() {
    return this.texts[0].box.bottom;
  }

  /** What the camera has to leave room for. Sizes are blended, so the part never jumps between two texts. */
  reading(position: number, upright: boolean): Reading {
    const weights = this.texts.map(({ time: [from, to], first }) => {
      if (first && upright) return 0;
      const before = first ? 1 : ease(clamp((position - from + STEP_BACK) / STEP_BACK));
      return before * (1 - ease(clamp((position - to) / STEP_BACK)));
    });
    const total = weights.reduce((a, b) => a + b, 0);
    const average = (size: 'width' | 'height') => (total ? this.texts.reduce((sum, text, i) => sum + text[size] * weights[i], 0) / total : 0);
    return { amount: Math.min(1, total), width: average('width'), height: average('height'), onRight: this.texts.some(({ onRight }, i) => onRight && weights[i] > 0) };
  }

  /** Shows the texts of this moment. `openingText` is how far the opening has brought in the first one, 0 to 1. */
  show(position: number, openingText: number, layout: Layout) {
    for (const { element, time: [from, to], first } of this.texts) {
      const amount = first ? openingText * bump(position, -2, -1, to, to + FADE.out) : bump(position, from - FADE.in, from, to, to + FADE.out);
      const drift = (1 - amount) * (position < (from + to) / 2 ? DRIFT : -DRIFT);
      element.style.opacity = amount.toFixed(3);
      element.style.transform = `translateY(${layout.kind === 'upright' ? `${drift}px` : `calc(-50% + ${drift}px)`})`;
      element.classList.toggle('on', amount > 0.5);
    }
  }

  /** Puts the buttons on their parts, clear of each other, the texts and the screen. Returns their boxes. */
  placeButtons(position: number, spotAt: (spot: SpotName) => Vec2, screen: Box, layout: Layout): Box[] {
    for (const button of this.buttons) {
      const [from, to] = button.time;
      const amount = bump(position, from, from + 0.12, to - 0.1, to);
      if (amount > 0 || button.shown) button.element.style.opacity = amount.toFixed(3);
      button.element.classList.toggle('on', amount > 0.5);
      button.shown = amount > 0;
    }
    const shown = this.buttons.filter((button) => button.shown);
    if (!shown.length) return [];
    const { textScale, free } = layout;
    const taken = [screen, ...this.textBoxes(position)];
    const onParts = shown.map(({ spot, size }): Vec2 => {
      const [x, y] = spotAt(spot);
      return [x - 16 * textScale, y - size[1] / 2];
    });
    // Where the parts leave no room for all of them, they line up under the header.
    const lined = onParts.map((): Vec2 => [free.left, free.top]);
    const boxes = placeAll(shown, onParts, free, taken) ?? placeAll(shown, lined, free, taken) ?? placeAll(shown, onParts, free, [])!;
    boxes.forEach(({ left, top }, i) => (shown[i].element.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`));
    return boxes;
  }

  /** Boxes of the texts that can be seen now, and of the map button. A box grows from its foot before its text comes, so no button jumps. */
  textBoxes(position: number): Box[] {
    const near = this.texts.flatMap(({ time: [from, to], box }) => {
      const [comes, gone] = [from - FADE.in, to + FADE.out];
      const grown = bump(position, comes - MAKES_ROOM, comes, gone, gone + MAKES_ROOM);
      return grown > 0 ? [{ ...box, top: mix(box.bottom, box.top, grown) }] : [];
    });
    return [...near, this.mapButton];
  }

  /** Where to scroll so that an element of the page can be read. */
  positionOf(element: Element): number | null {
    const stop = stopTimes.find(({ id }) => element.closest(`#${id}`));
    if (!stop) return null;
    const button = this.buttons.find((other) => other.element.contains(element));
    if (button) return mix(button.time[0], button.time[1], 0.5);
    const text = this.texts.find((other) => other.element.contains(element));
    if (!text) return landing(stop);
    return text.first ? 0 : restIn(text.time);
  }

  /** Takes every style of the story off, for the plain page. */
  release() {
    [...this.texts, ...this.buttons].forEach(({ element }) => {
      element.removeAttribute('style');
      element.classList.remove('on');
    });
  }
}

/** Finds a free place for every button, or none at all. */
function placeAll(buttons: Button[], wanted: Vec2[], free: Box, taken: Box[]): Box[] | undefined {
  const boxes: Box[] = [];
  for (const [i, { size }] of buttons.entries()) {
    const box = nearestFree(wanted[i], size, free, [...taken, ...boxes]);
    if (!box) return undefined;
    boxes.push(box);
  }
  return boxes;
}
