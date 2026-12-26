/** The loading screen. Every line is a real step, written when it starts and marked when it is done. */
export class Terminal {
  private readonly element = document.querySelector<HTMLElement>('#terminal')!;
  private readonly list = this.element.querySelector('ol')!;
  private done = 0;

  constructor(private readonly steps: number) {}

  /** Starts a line and returns what to call for each thing that is ready. */
  step(name: string, count = 1) {
    const line = document.createElement('li');
    const [label, state] = [document.createElement('span'), document.createElement('span')];
    label.textContent = name;
    line.append(label, state);
    this.list.append(line);
    let ready = 0;
    return () => {
      ready++;
      this.done++;
      state.textContent = count > 1 ? `${ready} of ${count}` : 'ready';
      line.classList.toggle('ok', ready === count);
      this.element.style.setProperty('--done', `${this.share}`);
      this.element.querySelector('output')!.textContent = `${Math.round(this.share * 100)}%`;
    };
  }

  say(words: string) {
    this.list.append(Object.assign(document.createElement('li'), { className: 'say', textContent: words }));
  }

  get share() {
    return Math.min(1, this.done / this.steps);
  }
}
