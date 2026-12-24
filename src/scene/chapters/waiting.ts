import type { SpotName } from '../stage';
import { range } from '../math';
import type { Chapter, Span } from './chapter';

const EACH = 1.3;
const HOLD: Span = [0.35, 1.05];
const FRONT: SpotName[] = ['panelFront', 'serverFront', 'bladesFront'];

/** A stop whose scene is not built yet. Its texts show beside the closed rack. */
export function waiting(id: string, textCount = 1, windows: string[] = []): Chapter {
  const texts = range(textCount).map((i): Span => [i * EACH + HOLD[0], i * EACH + HOLD[1]]);
  const length = texts.length * EACH;
  return {
    id,
    length,
    texts,
    camera: [[length / 2, 0, 8, 14, -0.42, 0.18, 44, 0.1, 1.75, 0.1]],
    points: Object.fromEntries(windows.map((name, i) => [name, { spot: FRONT[i], time: [HOLD[0], length - EACH + HOLD[1]] }])),
  };
}
