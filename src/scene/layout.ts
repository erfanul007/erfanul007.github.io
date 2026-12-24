import type { Box } from './boxes';
import type { Viewport } from './camera';

// The same three window kinds as in the stylesheet.
const LYING = '(max-height: 520px) and (orientation: landscape)';
const WIDE = '(min-width: 801px) and (min-height: 521px) and (orientation: landscape)';
const SMALL_PHONE = 640;
const HEADER = 52;
const MAP_BUTTON = 56;

export type Layout = Viewport & {
  kind: 'wide' | 'upright' | 'lying';
  /** An upright phone too short for everything. */
  small: boolean;
  /** One rem, in units of 16 pixels. */
  em: number;
  /** Side margin, read from where the first text stands. */
  margin: number;
  /** Free for buttons and labels: below the header and, on a phone, above the map button. */
  room: Box;
};

export function readLayout(stage: HTMLElement, canvas: HTMLElement): Layout {
  const { clientWidth: width, clientHeight: height } = stage;
  const kind = matchMedia(LYING).matches ? 'lying' : matchMedia(WIDE).matches ? 'wide' : 'upright';
  const em = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
  return {
    width,
    height,
    canvasHeight: canvas.clientHeight,
    kind,
    small: kind === 'upright' && height < SMALL_PHONE,
    em,
    margin: stage.querySelector<HTMLElement>('.text')!.offsetLeft,
    room: { left: 12 * em, top: HEADER * em, right: width - 12 * em, bottom: height - (kind === 'wide' ? 12 : MAP_BUTTON) * em },
  };
}
