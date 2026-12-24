import { eachDot } from './lettering';

const LETTER_STEP = 6;
const MARGIN = 5;
const ROWS = 17;
/** Short names keep the same dot size as long ones, up to this many columns. */
const LEAST_COLUMNS = 112;
const DOT = 8;

/** The one window of the site. It borrows its text from the page and gives it back. */
export class Windows {
  private readonly dialog = document.querySelector<HTMLDialogElement>('#window')!;
  private readonly body = this.dialog.querySelector<HTMLElement>('.window')!;
  private fold: HTMLDetailsElement | null = null;

  constructor() {
    // The event comes late, and by then the next window may be open.
    this.dialog.addEventListener('close', () => this.dialog.open || this.giveBack());
    this.dialog.addEventListener('click', ({ target }) => {
      if (target === this.dialog || (target as Element).closest('.close')) this.dialog.close();
    });
  }

  open(fold: HTMLDetailsElement) {
    this.close();
    this.giveBack();
    this.fold = fold;
    const { name = '' } = fold.dataset;
    const title = fold.querySelector('summary span')?.textContent;
    this.dialog.ariaLabel = name;
    this.body.replaceChildren(...(title ? [Object.assign(document.createElement('h2'), { textContent: title })] : []), fold.querySelector('.in')!);
    this.dialog.showModal();
    this.body.scrollTop = 0;
    this.drawName(name.toUpperCase());
  }

  close() {
    if (this.dialog.open) this.dialog.close();
  }

  private giveBack() {
    const { fold } = this;
    if (!fold) return;
    fold.append(this.body.querySelector('.in')!);
    fold.querySelector('summary')!.focus({ preventScroll: true });
    this.fold = null;
  }

  private drawName(name: string) {
    const canvas = this.dialog.querySelector('canvas')!;
    const { color, backgroundColor, borderBottomColor } = getComputedStyle(canvas);
    const columns = Math.max(LEAST_COLUMNS, name.length * LETTER_STEP + MARGIN * 2);
    canvas.width = columns * DOT;
    canvas.height = ROWS * DOT;
    const g = canvas.getContext('2d')!;
    g.fillStyle = backgroundColor;
    g.fillRect(0, 0, canvas.width, canvas.height);
    const dot = (x: number, y: number) => {
      g.beginPath();
      g.arc((x + 0.5) * DOT, (y + 0.5) * DOT, DOT * 0.36, 0, Math.PI * 2);
      g.fill();
    };
    g.fillStyle = borderBottomColor;
    for (let x = 0; x < columns; x++) for (let y = 0; y < ROWS; y++) dot(x, y);
    g.fillStyle = color;
    eachDot(name, MARGIN, MARGIN, 1, dot);
  }
}
