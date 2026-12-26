/** Height of one rack unit (EIA-310). */
export const UNIT = 4.445;

/** Bottom edge of everything in the rack, counted from the server's own slot. */
export const SLOT = {
  bladeEnclosure: -5 * UNIT,
  server: 0,
  switch: 2 * UNIT,
  patchPanel: 3 * UNIT,
  screen: 4 * UNIT,
  top: 9 * UNIT,
};
