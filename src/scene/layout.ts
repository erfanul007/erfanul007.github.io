import type { Box } from './boxes';
import type { Viewport } from './camera';

// The same three window kinds as in the stylesheet.
const LYING = '(max-height: 520px) and (orientation: landscape)';
const WIDE = '(min-width: 801px) and (min-height: 521px) and (orientation: landscape)';
const SMALL_PHONE = 640;
// Pixels at a text scale of 1.
const EDGE = 12;
const HEADER = 52;
const MAP_BUTTON = 56;

export type Layout = Viewport & {
  kind: 'wide' | 'upright' | 'lying';
  /** An upright phone too short for everything. */
  small: boolean;
  /** One rem divided by 16 pixels. Grows with the window and the reader's own text size. */
  textScale: number;
  /** Side margin, read from where the first text stands. */
  margin: number;
  /** Free for buttons and labels: below the header and, where the window is not wide, above the map button. */
  free: Box;
};

export function readLayout(stage: HTMLElement, canvas: HTMLElement): Layout {
  const { clientWidth: width, clientHeight: height } = stage;
  const kind = matchMedia(LYING).matches ? 'lying' : matchMedia(WIDE).matches ? 'wide' : 'upright';
  const textScale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
  return {
    width,
    height,
    canvasHeight: canvas.clientHeight,
    kind,
    small: kind === 'upright' && height < SMALL_PHONE,
    textScale,
    margin: stage.querySelector<HTMLElement>('.text')!.offsetLeft,
    free: {
      left: EDGE * textScale,
      top: HEADER * textScale,
      right: width - EDGE * textScale,
      bottom: height - (kind === 'wide' ? EDGE : MAP_BUTTON) * textScale,
    },
  };
}
