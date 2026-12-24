import { boxAt, nearestFree, NOWHERE, type Box } from './boxes';
import type { Reading } from './framing';
import type { Layout } from './layout';
import { bump, clamp, ease, mix, type Vec2 } from './math';
import type { SpotName } from './stage';
import { landing, LENGTH, stopTimes, type StopTimes } from './timeline';
import type { Span } from './chapters/chapter';

const FADE = { in: 0.25, out: 0.22 };
/** Screens the part needs to make room for a text, and to grow back. */
const STEP_BACK = 0.6;
const DRIFT = 18;

type Text = { element: HTMLElement; time: Span; first: boolean; width: number; height: number; box: Box };
type Button = { element: HTMLElement; spot: SpotName; time: Span; size: Vec2; shown: boolean };

/** The texts and buttons that already are in the page, shown at their time in the story. */
export class Texts {
  private readonly texts: Text[];
  private readonly buttons: Button[];
  private readonly marks: { link: HTMLAnchorElement; stop: StopTimes; to: number; passed: string }[];
  private readonly ring: SVGRectElement;
  private readonly here: HTMLElement;
  private mapButton: Box = NOWHERE;
  /** Id of the stop the story is at. */
  private current = '';

  constructor(
    stage: HTMLElement,
    map: HTMLElement,
  ) {
    const section = (id: string) => stage.querySelector<HTMLElement>(`#${id}`)!;
    this.texts = stopTimes.flatMap(({ id, texts }) => {
      const blocks = [...section(id).querySelectorAll<HTMLElement>('.text')];
      return texts.map((time, i) => ({ element: blocks[i], time, first: id === 'start', width: 0, height: 0, box: NOWHERE }));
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
    this.marks = stopTimes
      .filter(({ id }) => id !== 'start')
      .map((stop, i, all) => ({ link: map.querySelector<HTMLAnchorElement>(`a[href="#${stop.id}"]`)!, stop, to: all[i + 1]?.from ?? LENGTH, passed: '' }));
    this.here = document.querySelector<HTMLElement>('#here')!;
    this.ring = document.querySelector<SVGRectElement>('.ring rect')!;
  }

  /** Reads every size once, so that no frame has to ask the page for its layout. */
  measure({ kind }: Layout) {
    for (const text of this.texts) {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = text.element;
      text.width = offsetWidth;
      text.height = offsetHeight;
      text.box = boxAt(offsetLeft, kind === 'upright' ? offsetTop : offsetTop - offsetHeight / 2, offsetWidth, offsetHeight);
    }
    for (const button of this.buttons) button.size = [button.element.offsetWidth, button.element.offsetHeight];
    this.mapButton = this.here.parentElement!.getBoundingClientRect();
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
    return { amount: Math.min(1, total), width: average('width'), height: average('height') };
  }

  /** Shows the texts of this moment. */
  show(position: number, opening: number, layout: Layout) {
    for (const { element, time: [from, to], first } of this.texts) {
      const amount = first ? opening * bump(position, -2, -1, to, to + FADE.out) : bump(position, from - FADE.in, from, to, to + FADE.out);
      const drift = (1 - amount) * (position < (from + to) / 2 ? DRIFT : -DRIFT);
      element.style.opacity = amount.toFixed(3);
      element.style.transform = `translateY(${layout.kind === 'upright' ? `${drift}px` : `calc(-50% + ${drift}px)`})`;
      element.classList.toggle('on', amount > 0.5);
    }
  }

  /** Puts the buttons on their parts, clear of each other, the texts and the screen. Returns their boxes. */
  placeButtons(position: number, spotAt: (spot: SpotName) => Vec2, screen: Box, layout: Layout): Box[] {
    const shown = this.buttons.filter((button) => {
      const [from, to] = button.time;
      const amount = bump(position, from, from + 0.12, to - 0.1, to);
      if (amount > 0 || button.shown) button.element.style.opacity = amount.toFixed(3);
      button.element.classList.toggle('on', amount > 0.5);
      return (button.shown = amount > 0);
    });
    if (!shown.length) return [];
    const { em, room } = layout;
    const taken = [screen, ...this.textBoxes(position)];
    const onParts = shown.map(({ spot, size }): Vec2 => {
      const [x, y] = spotAt(spot);
      return [x - 16 * em, y - size[1] / 2];
    });
    // Where the parts leave no room for all of them, they line up under the header.
    const boxes = placeAll(shown, onParts, room, taken) ?? placeAll(shown, onParts.map(() => [room.left, room.top]), room, taken) ?? placeAll(shown, onParts, room, [])!;
    boxes.forEach(({ left, top }, i) => (shown[i].element.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`));
    return boxes;
  }

  /** Boxes of the texts around this moment, and of the map button. */
  textBoxes(position: number): Box[] {
    const near = this.texts.filter(({ time: [from, to] }) => position > from - 0.4 && position < to + 0.4);
    return [...near.map(({ box }) => box), this.mapButton];
  }

  /** Lights the map where the story is, and puts the stop into the address. */
  follow(position: number) {
    this.ring.style.strokeDasharray = `${share(position / LENGTH)} 2`;
    for (const mark of this.marks) {
      const passed = share((position - mark.stop.from) / (mark.to - mark.stop.from));
      if (passed !== mark.passed) mark.link.style.setProperty('--passed', (mark.passed = passed));
    }
    const stop = stopTimes.findLast(({ from }) => position >= from - 0.001) ?? stopTimes[0];
    if (stop.id === this.current) return;
    this.current = stop.id;
    const link = this.marks.find((mark) => mark.stop.id === stop.id)?.link;
    const heading = link?.closest('ol ol')?.parentElement?.querySelector('a');
    this.marks.forEach((mark) => mark.link.removeAttribute('aria-current'));
    heading?.setAttribute('aria-current', 'true');
    link?.setAttribute('aria-current', 'location');
    this.here.textContent = link?.textContent ?? '';
    history.replaceState(null, '', stop.id === 'start' ? location.pathname + location.search : `#${stop.id}`);
  }

  /** Where to scroll so that an element of the page can be read. */
  positionOf(element: Element): number | null {
    const stop = stopTimes.find(({ id }) => element.closest(`#${id}`));
    if (!stop) return null;
    const button = this.buttons.find((other) => other.element.contains(element));
    if (button) return mix(button.time[0], button.time[1], 0.5);
    const text = this.texts.find((other) => other.element.contains(element));
    if (!text) return landing(stop);
    return text.first ? 0 : mix(text.time[0], text.time[1], 0.4);
  }

  /** Takes every style of the story off, for the plain page. Returns the stop the story was at. */
  release() {
    const { current } = this;
    [...this.texts, ...this.buttons].forEach(({ element }) => {
      element.removeAttribute('style');
      element.classList.remove('on');
    });
    this.marks.forEach(({ link }) => link.removeAttribute('aria-current'));
    this.here.textContent = '';
    this.current = '';
    return current;
  }
}

/** Rounded, so the page is only touched when a line really grows, and the eased scroll reaches the end. */
const share = (part: number) => clamp(part).toFixed(3);

/** Finds a free place for every button, or none at all. */
function placeAll(buttons: Button[], wanted: Vec2[], room: Box, taken: Box[]): Box[] | undefined {
  const boxes: Box[] = [];
  for (const [i, { size }] of buttons.entries()) {
    const box = nearestFree(wanted[i], size, room, [...taken, ...boxes]);
    if (!box) return undefined;
    boxes.push(box);
  }
  return boxes;
}
