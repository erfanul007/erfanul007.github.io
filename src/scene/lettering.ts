import type { Vec2 } from './math';

// Two alphabets. One is milled into metal as single strokes, the other is made of dots on the screen.

const STROKES: Record<string, string> = {
  A: '04 01 10 21 24|02 22',
  B: '04 00 10 21 12 02|12 23 14 04',
  C: '20 00 04 24',
  D: '04 00 10 21 23 14 04',
  E: '20 00 04 24|02 12',
  F: '20 00 04|02 12',
  G: '20 00 04 24 22 12',
  H: '00 04|20 24|02 22',
  I: '10 14',
  J: '20 24 04 03',
  L: '00 04 24',
  M: '04 00 12 20 24',
  N: '04 00 24 20',
  O: '00 20 24 04 00',
  P: '04 00 20 22 02',
  Q: '00 20 24 04 00|13 24',
  R: '04 00 20 22 02|12 24',
  S: '20 00 02 22 24 04',
  T: '00 20|10 14',
  U: '00 04 24 20',
  W: '00 04 12 24 20',
  Y: '00 12 20|12 14',
  Z: '00 20 04 24',
  0: '00 20 24 04 00',
  1: '01 10 14',
  2: '00 20 22 02 04 24',
  3: '00 20 24 04|02 22',
  4: '00 02 22|20 24',
  5: '20 00 02 22 24 04',
  7: '00 20 14',
  8: '00 20 24 04 00|02 22',
  9: '24 20 00 02 22',
  '+': '11 13|02 22',
  '=': '01 21|03 23',
  '.': '13 14',
};

/** Letter to strokes. Each stroke is a list of points on a grid of 2 by 4. */
export const LETTERS: Record<string, Vec2[][]> = Object.fromEntries(
  Object.entries(STROKES).map(([letter, strokes]) => [
    letter,
    strokes.split('|').map((stroke) => stroke.split(' ').map((point): Vec2 => [Number(point[0]), Number(point[1])])),
  ]),
);

const COLUMNS: Record<string, string> = {
  A: '7E1111117E', B: '7F49494936', C: '3E41414122', D: '7F4141221C', E: '7F49494941', F: '7F09090901',
  G: '3E4149497A', H: '7F0808087F', I: '00417F4100', J: '2040413F01', K: '7F08142241', L: '7F40404040',
  M: '7F020C027F', N: '7F0408107F', O: '3E4141413E', P: '7F09090906', Q: '3E4151215E', R: '7F09192946',
  S: '4649494931', T: '01017F0101', U: '3F4040403F', V: '1F2040201F', W: '3F4038403F', X: '6314081463',
  Y: '0708700807', Z: '6151494543', 0: '3E5149453E', 1: '00427F4000', 2: '4261514946', 3: '2141454B31',
  4: '1814127F10', 5: '2745454539', 6: '3C4A494930', 7: '0171090503', 8: '3649494936', 9: '064949291E',
  '-': '0808080808', '?': '0201510906',
};

/** Dots from one letter to the next, and the height of one. */
export const DOT_LETTER = { step: 6, height: 7 };

/** Calls `set` for every dot of a line of words. Unknown letters stay blank. */
export function eachDot(words: string, x: number, y: number, size: number, set: (x: number, y: number) => void) {
  [...words].forEach((letter, i) => {
    const columns = COLUMNS[letter];
    if (!columns) return;
    for (let column = 0; column < 5; column++) {
      const bits = parseInt(columns.slice(column * 2, column * 2 + 2), 16);
      for (let row = 0; row < DOT_LETTER.height; row++) {
        if (!((bits >> row) & 1)) continue;
        for (let dot = 0; dot < size * size; dot++) {
          set(x + (i * DOT_LETTER.step + column) * size + (dot % size), y + row * size + Math.floor(dot / size));
        }
      }
    }
  });
}
