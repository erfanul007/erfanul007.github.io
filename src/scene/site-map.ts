import { clamp } from './math';
import { LENGTH, stopTimes } from './timeline';

type Entry = { link: HTMLAnchorElement; id: string; from: number; to: number; passed: string };

/** The browser cuts the page to whole pixels, so the scroll ends up to a pixel before the story. In screens. */
const END = LENGTH - 0.002;

/** The map and its button. They show where the story is and how far it has come. */
export class SiteMap {
  private readonly entries: Entry[];
  private readonly here = document.querySelector<HTMLElement>('#here')!;
  private readonly ring = document.querySelector<SVGRectElement>('.ring rect')!;
  /** Id of the stop the story is at. */
  private current = '';

  constructor() {
    this.entries = stopTimes
      .filter(({ id }) => id !== 'start')
      .map(({ id, from }, i, all) => ({
        link: document.querySelector<HTMLAnchorElement>(`#map a[href="#${id}"]`)!,
        id,
        from,
        to: all[i + 1]?.from ?? END,
        passed: '',
      }));
  }

  /** Marks the place on the map and puts the stop into the address. */
  follow(position: number) {
    this.ring.style.strokeDasharray = `${share(position / END)} 2`;
    for (const entry of this.entries) {
      const passed = share((position - entry.from) / (entry.to - entry.from));
      if (passed !== entry.passed) entry.link.style.setProperty('--passed', (entry.passed = passed));
    }
    const { id } = stopTimes.findLast(({ from }) => position >= from - 0.001) ?? stopTimes[0];
    if (id === this.current) return;
    this.current = id;
    this.unmark();
    const link = this.entries.find((entry) => entry.id === id)?.link;
    link?.closest('ol ol')?.parentElement?.querySelector('a')?.setAttribute('aria-current', 'true');
    link?.setAttribute('aria-current', 'location');
    this.here.textContent = link?.textContent ?? '';
    history.replaceState(null, '', id === 'start' ? location.pathname + location.search : `#${id}`);
  }

  /** Takes the marks off, for the plain page. Returns the stop the story was at. */
  release() {
    const { current } = this;
    this.unmark();
    this.here.textContent = '';
    this.current = '';
    return current;
  }

  private unmark() {
    this.entries.forEach(({ link }) => link.removeAttribute('aria-current'));
  }
}

/** Rounded, so the page is only touched when a line really grows, and the eased scroll reaches the end. */
const share = (part: number) => clamp(part).toFixed(3);
