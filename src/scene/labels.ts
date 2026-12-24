import { nearestFree, type Box } from './boxes';
import { EXPERIENCE, LABELS } from './chapters/experience';
import type { Layout } from './layout';
import { bump, mix, type Vec2 } from './math';
import type { SpotName } from './stage';
import { startOf, timeIn } from './timeline';

/** Room for a thumb around a name, as in the style sheet. */
const THUMB = 10;

/** The names on the open server, each with a line to its part and a link to its stop. */
export class Labels {
  private readonly labels: { element: HTMLAnchorElement; data: (typeof LABELS)[number]; size: Vec2 }[];

  constructor(
    stage: HTMLElement,
    private readonly wires: SVGSVGElement,
  ) {
    const section = stage.querySelector('#experience')!;
    this.labels = LABELS.map((data) => {
      const element = document.createElement('a');
      element.className = `part-label ${data.side}`;
      element.href = `#${data.stop}`;
      const name = Object.assign(document.createElement('b'), { textContent: data.name });
      element.append(name, Object.assign(document.createElement('span'), { textContent: data.when }));
      section.append(element);
      return { element, data, size: [0, 0] };
    });
  }

  measure() {
    for (const label of this.labels) label.size = [label.element.offsetWidth, label.element.offsetHeight];
  }

  /** Where to scroll so that a label can be read. */
  positionOf(element: Element): number | null {
    if (!this.labels.some((label) => label.element === element)) return null;
    return startOf('experience') + mix(...EXPERIENCE.labels, 0.5);
  }

  update(position: number, spotAt: (spot: SpotName) => Vec2, screen: Box, layout: Layout) {
    const time = timeIn('experience', position);
    const [from, to] = EXPERIENCE.labels;
    const wires: string[] = [];
    const taken = [screen];
    this.labels.forEach(({ element, data, size }, i) => {
      const amount = bump(time, from + i * 0.05, from + 0.22 + i * 0.05, to - 0.15, to);
      element.style.opacity = amount.toFixed(3);
      element.classList.toggle('on', amount > 0.5);
      if (!amount) return;
      const spot = spotAt(data.spot);
      if (layout.kind === 'upright') {
        const thumb = THUMB * layout.textScale;
        const area: Vec2 = [size[0] + thumb * 2, size[1] + thumb * 2];
        const box = nearestFree([spot[0] - area[0] / 2, spot[1] - area[1] / 2], area, layout.free, taken);
        if (!box) return;
        taken.push(box);
        element.style.transform = `translate(${box.left + thumb}px, ${box.top + thumb}px)`;
        return;
      }
      wires.push(this.beside(element, data, size[0], spot, amount, layout));
    });
    if (wires.length && layout.kind !== 'upright') wires.push(this.route(spotAt, bump(time, from + 0.1, from + 0.35, to - 0.15, to)));
    if (wires.length || this.wires.childElementCount) this.wires.innerHTML = wires.join('');
  }

  /** On a wide window a label stands at the side, and a line leads to the part. */
  private beside(element: HTMLElement, { side, height }: (typeof LABELS)[number], width: number, [x, y]: Vec2, amount: number, layout: Layout) {
    const margin = Math.max(layout.margin, layout.width * 0.06);
    const left = side === 'left' ? margin : layout.width - margin - width - 24 * layout.textScale;
    // On a sideways phone the map button takes the bottom corner.
    const top = layout.height * (layout.kind === 'lying' ? 0.05 + height * 0.7 : height);
    const end = side === 'left' ? left + width + 12 : left - 12;
    const line = top + 12 * layout.textScale;
    const bend = side === 'left' ? Math.min(end + 40, x) : Math.max(end - 40, x);
    element.style.transform = `translate(${left}px, ${top}px)`;
    const pointedAt = element.matches(':hover, :focus-visible') ? 'class="hot" ' : '';
    return `<path ${pointedAt}pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - amount}" d="M${x} ${y}L${bend} ${line}H${end}"/><circle cx="${x}" cy="${y}" r="${2.5 * amount}"/>`;
  }

  /** The way the light will take, from part to part. */
  private route(spotAt: (spot: SpotName) => Vec2, amount: number) {
    return `<path class="route" style="opacity:${amount}" d="M${LABELS.map(({ spot }) => spotAt(spot).join(' ')).join('L')}"/>`;
  }
}
