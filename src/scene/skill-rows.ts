import { rowLit } from './chapters/skills';
import { timeIn } from './timeline';

/** The list at the Skills stop. Its rows light up together with the cords. */
export class SkillRows {
  private readonly rows = [...document.querySelectorAll<HTMLElement>('#skills .text > .rows > div')];

  show(position: number) {
    const time = timeIn('skills', position);
    this.rows.forEach((row, i) => row.classList.toggle('lit', rowLit(i, time) > 0.5));
  }

  release() {
    this.rows.forEach((row) => row.classList.remove('lit'));
  }
}
