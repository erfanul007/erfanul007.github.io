import { range } from './math';

/** A room behind the scene, once soft for behind a text, and once a little clearer. */
export type RoomPicture = { soft: HTMLCanvasElement; clear: HTMLCanvasElement };

const COPIES = 64;

export function sheet(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  return [canvas, canvas.getContext('2d')!];
}

/** A lens blur, made by averaging shifted copies. The picture is twice as wide as high. */
export function outOfFocus(source: HTMLCanvasElement, width: number, radius: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const [canvas, g] = sheet(width, width / 2);
  g.imageSmoothingQuality = 'high';
  range(COPIES).forEach((i) => {
    const [angle, far] = [i * 2.4, Math.sqrt(i / COPIES) * radius];
    g.globalAlpha = 1 / (i + 1);
    g.drawImage(source, Math.cos(angle) * far - radius, Math.sin(angle) * far - radius, width + 2 * radius, width / 2 + 2 * radius);
  });
  g.globalAlpha = 1;
  return [canvas, g];
}
