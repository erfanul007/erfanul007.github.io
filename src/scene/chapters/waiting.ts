import type { Chapter, Span } from './chapter';

const LENGTH = 1.3;
const HOLD: Span = [0.35, 1.05];

/** A stop whose scene is not built yet. Its text and its window show over the desk. */
export function waiting(id: string, window?: string): Chapter {
  return {
    id,
    length: LENGTH,
    texts: [HOLD],
    camera: [{ time: LENGTH / 2, target: [270, 6, -7], turn: 0.05, pitch: 0.24, reach: 21, shift: -0.05, upright: { reach: 1.9, lift: 0.3 } }],
    light: [[0, { cable: 1 }]],
    points: window ? { [window]: { spot: 'laptopDeck', time: HOLD } } : {},
  };
}
