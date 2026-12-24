import { nearestFree, type Box } from './boxes';
import { LABELS, LABEL_SPAN } from './chapters/experience';
import type { Layout } from './layout';
import { bump, type Vec2 } from './math';
import type { SpotName } from './stage';
import { timeIn } from './timeline';


/** The names on the open server, each with a line to its part. */
export class Labels {
  private readonly labels: { element: HTMLElement; data: (typeof LABELS)[number]; size: Vec2 }[];

  constructor(
    stage: HTMLElement,
    private readonly wires: SVGSVGElement,
  ) {
    this.labels = LABELS.map((data) => {
      const element = document.createElement('p');
      element.className = `part-label ${data.side}`;
      element.ariaHidden = 'true';
      const name = Object.assign(document.createElement('b'), { textContent: data.name });
      element.append(name, Object.assign(document.createElement('span'), { textContent: data.when }));
      stage.append(element);
      return { element, data, size: [0, 0] };
    });
  }

  measure() {
    for (const label of this.labels) label.size = [label.element.offsetWidth, label.element.offsetHeight];
  }

  update(position: number, spotAt: (spot: SpotName) => Vec2, screen: Box, layout: Layout) {
    const time = timeIn('experience', position);
    const [from, to] = LABEL_SPAN;
    const wires: string[] = [];
    const taken = [screen];
    this.labels.forEach(({ element, data, size }, i) => {
      const amount = bump(time, from + i * 0.05, from + 0.22 + i * 0.05, to - 0.15, to);
      element.style.opacity = amount.toFixed(3);
      if (!amount) return;
      const spot = spotAt(data.spot);
      if (layout.kind === 'upright') {
        const box = nearestFree([spot[0] - size[0] / 2, spot[1] - size[1] / 2], size, layout.room, taken);
        if (!box) return;
        taken.push(box);
        element.style.transform = `translate(${box.left}px, ${box.top}px)`;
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
    const left = side === 'left' ? margin : layout.width - margin - width - 24 * layout.em;
    // On a sideways phone the map button takes the bottom corner.
    const top = layout.height * (layout.kind === 'lying' ? 0.05 + height * 0.7 : height);
    const end = side === 'left' ? left + width + 12 : left - 12;
    const line = top + 12 * layout.em;
    const bend = side === 'left' ? Math.min(end + 40, x) : Math.max(end - 40, x);
    element.style.transform = `translate(${left}px, ${top}px)`;
    return `<path pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - amount}" d="M${x} ${y}L${bend} ${line}H${end}"/><circle cx="${x}" cy="${y}" r="${2.5 * amount}"/>`;
  }

  /** The way the light will take, from part to part. */
  private route(spotAt: (spot: SpotName) => Vec2, amount: number) {
    return `<path class="route" style="opacity:${amount}" d="M${LABELS.map(({ spot }) => spotAt(spot).join(' ')).join('L')}"/>`;
  }
}
