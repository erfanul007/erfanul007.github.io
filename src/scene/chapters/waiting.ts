import type { Chapter, Span } from './chapter';

const LENGTH = 1.3;
const HOLD: Span = [0.35, 1.05];

/** A stop whose scene is not built yet. Its text and its window show beside the closed rack. */
export function waiting(id: string, window?: string): Chapter {
  return {
    id,
    length: LENGTH,
    texts: [HOLD],
    camera: [{ time: LENGTH / 2, target: [0, 8, 14], turn: -0.42, pitch: 0.18, reach: 44, shift: 0.1, upright: { reach: 1.75, lift: 0.1 } }],
    points: window ? { [window]: { spot: 'panelFront', time: HOLD } } : {},
  };
}
