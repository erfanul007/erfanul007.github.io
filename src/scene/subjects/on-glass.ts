import type { Vec2, Vec3 } from '../math';
import type { Glass } from '../renderer';

/** A place on the page of a part, from its top left corner, in shares. The part is turned around its x axis. */
export const onGlass = (at: Vec3, angle: number, { middle, size }: Glass) => ([across, down]: Vec2): Vec3 => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const [y, z] = [middle[1], middle[2] + (down - 0.5) * size[1]];
  return [at[0] + middle[0] + (across - 0.5) * size[0], at[1] + y * c - z * s, at[2] + y * s + z * c];
};
