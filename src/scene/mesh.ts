import { materialIndex, type Material } from './look';
import { cross, range, subtract, TURN, unit, type Vec2, type Vec3 } from './math';
import { LETTERS } from './lettering';

/** Moves a point, or turns a direction when `direction` is set. */
type Placement = (p: Vec3, direction?: boolean) => Vec3;

/** How a line is drawn. The shader reads the same numbers. */
export const LINE = { edge: 0, printed: 1, contact: 2, path: 3, dark: 4 } as const;

type LineStyle = {
  /** Distance to the next similar line. Lines fade out before that gap gets too small to see. */
  gap?: number;
  facing?: Vec3;
  /** Where the line starts and ends along a circuit trace. Light pulses run along it. */
  trace?: Vec2;
  kind?: number;
};
type SolidStyle = { gap?: number; round?: number; sides?: number; smooth?: boolean };

export const FACE_FLOATS = 8;
export const LINE_FLOATS = 13;
const UP: Vec3 = [0, 1, 0];
const CORNER_STEPS = 4;
export const LATHE_SIDES = 56;
/** Two sides that turn less than this share a smooth normal. */
const SMOOTH = 0.8;

const rectangle = (x: number, z: number, w: number, d: number): Vec2[] => [
  [x - w / 2, z - d / 2],
  [x + w / 2, z - d / 2],
  [x + w / 2, z + d / 2],
  [x - w / 2, z + d / 2],
];

export function roundedRectangle(x: number, z: number, w: number, d: number, radius: number): Vec2[] {
  const corners: [number, number][] = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  return corners.flatMap(([a, b], quarter) =>
    range(CORNER_STEPS + 1).map((i): Vec2 => {
      const angle = ((quarter + i / CORNER_STEPS) * TURN) / 4;
      return [x + a * (w / 2 - radius) + radius * Math.cos(angle), z + b * (d / 2 - radius) + radius * Math.sin(angle)];
    }),
  );
}

/** One hole of a honeycomb vent. */
export const hexagon = (x: number, y: number, radius: number) =>
  range(6).map((i): Vec2 => {
    const angle = (i * TURN) / 6 + TURN / 12;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });

/** One part: its faces, the lines a draughtsman would ink, and its small lights. All in centimetres. */
export class Mesh {
  readonly faces: number[] = [];
  readonly lines: number[] = [];
  readonly lights: number[] = [];
  private place: Placement | null = null;

  /** Draws something through a turn or a move, for example a flat part stood up to face the front. */
  placed(place: Placement, draw: () => void) {
    const outer = this.place;
    this.place = outer ? (p, direction) => outer(place(p, direction), direction) : place;
    draw();
    this.place = outer;
  }

  moved([x, y, z]: Vec3, draw: () => void) {
    this.placed((p, direction) => (direction ? p : [p[0] + x, p[1] + y, p[2] + z]), draw);
  }

  /** Stands a flat drawing up, so that its top faces the visitor. */
  upright([x, y, z]: Vec3, draw: () => void) {
    this.placed((p, direction) => (direction ? [p[0], -p[2], p[1]] : [x + p[0], y - p[2], z + p[1]]), draw);
  }

  vertex(p: Vec3, normal: Vec3, material: Material, light = 1) {
    const at = this.place ? this.place(p) : p;
    const facing = this.place ? this.place(normal, true) : normal;
    this.faces.push(...at, ...facing, materialIndex(material), light);
  }

  line(a: Vec3, b: Vec3, { gap = 2, facing = UP, trace = [-1, -1], kind = LINE.edge }: LineStyle = {}) {
    const [from, to, normal] = this.place ? [this.place(a), this.place(b), this.place(facing, true)] : [a, b, facing];
    this.lines.push(...from, ...to, ...normal, gap, ...trace, kind);
  }

  quad(a: Vec3, b: Vec3, c: Vec3, d: Vec3, material: Material, light = [1, 1, 1, 1]) {
    const normal = unit(cross(subtract(b, a), subtract(c, a)));
    const corners = [a, b, c, d];
    [0, 1, 2, 0, 2, 3].forEach((i) => this.vertex(corners[i], normal, material, light[i]));
  }

  /** An upright solid from an outline of [x, z] points. */
  prism(points: Vec2[], bottom: number, top: number, material: Material, { gap = 2, smooth = false }: SolidStyle = {}) {
    const n = points.length;
    const center: Vec2 = [0, 1].map((k) => points.reduce((sum, p) => sum + p[k], 0) / n) as Vec2;
    const outline = clockwise(points);
    const sides = outline.map((p, i): Vec3 => {
      const q = outline[(i + 1) % n];
      const side = unit([-(q[1] - p[1]), 0, q[0] - p[0]]);
      const inward = side[0] * (p[0] - center[0]) + side[2] * (p[1] - center[1]) < 0;
      return inward ? [-side[0], 0, -side[2]] : side;
    });
    const joined = (a: Vec3, b: Vec3): Vec3 => unit([a[0] + b[0], 0, a[2] + b[2]]);
    const straight = (a: Vec3, b: Vec3) => a[0] * b[0] + a[2] * b[2];
    const middle = (y: number): Vec3 => [center[0], y, center[1]];

    outline.forEach((p, i) => {
      const q = outline[(i + 1) % n];
      const [before, side, after] = [sides[(i + n - 1) % n], sides[i], sides[(i + 1) % n]];
      const start = straight(side, before) > SMOOTH ? joined(side, before) : side;
      const end = straight(side, after) > SMOOTH ? joined(side, after) : side;
      const [a, b, c, d]: Vec3[] = [[p[0], bottom, p[1]], [q[0], bottom, q[1]], [q[0], top, q[1]], [p[0], top, p[1]]];
      const wall: [Vec3, Vec3, number][] = [[a, start, 0.55], [b, end, 0.55], [c, end, 1], [a, start, 0.55], [c, end, 1], [d, start, 1]];
      wall.forEach(([at, normal, light]) => this.vertex(at, normal, material, light));
      [middle(top), d, c].forEach((at) => this.vertex(at, UP, material));
      [middle(bottom), a, b].forEach((at) => this.vertex(at, [0, -1, 0], material, 0.5));

      const height = top - bottom;
      this.line(d, c, { gap, facing: unit([side[0], 1, side[2]]) });
      if (height > 0.12) this.line(a, b, { gap: Math.min(gap, height * 1.5), facing: [side[0], -0.3, side[2]] });
      if (!smooth && straight(side, before) < SMOOTH) this.line(a, d, { gap, facing: unit([side[0] + before[0], 0.3, side[2] + before[2]]) });
    });
  }

  /** A block. `at` is the middle of its bottom, `size` is width, height and depth. */
  box([x, y, z]: Vec3, [w, h, d]: Vec3, material: Material, style: SolidStyle = {}) {
    const outline = style.round ? roundedRectangle(x, z, w, d, style.round) : rectangle(x, z, w, d);
    this.prism(outline, y, y + h, material, style);
  }

  /** A standing cylinder on the point `at`. */
  cylinder([x, y, z]: Vec3, radius: number, height: number, material: Material, style: SolidStyle = {}) {
    const sides = style.sides ?? 24;
    const outline = range(sides).map((i): Vec2 => {
      const angle = (i / sides) * TURN;
      return [x + radius * Math.cos(angle), z + radius * Math.sin(angle)];
    });
    this.prism(outline, y, y + height, material, { gap: radius, smooth: true, ...style });
  }

  /** A round shape as from a lathe. `profile` is one side of it, as [radius, height], with the surface on its right hand. */
  lathe(profile: Vec2[], material: Material) {
    const rings = profile.map(([radius, y], i) => {
      const [a, b] = [profile[Math.max(0, i - 1)], profile[Math.min(profile.length - 1, i + 1)]];
      return { radius, y, out: unit([b[1] - a[1], a[0] - b[0], 0]) };
    });
    const point = ({ radius, y, out }: (typeof rings)[number], side: number) => {
      const [c, s] = [Math.cos((side / LATHE_SIDES) * TURN), Math.sin((side / LATHE_SIDES) * TURN)];
      this.vertex([radius * c, y, radius * s], [out[0] * c, out[1], out[0] * s], material);
    };
    rings.slice(1).forEach((above, i) =>
      range(LATHE_SIDES).forEach((side) => {
        const below = rings[i];
        ([[below, side], [below, side + 1], [above, side + 1], [below, side], [above, side + 1], [above, side]] as const).forEach(([ring, at]) => point(ring, at));
      }),
    );
  }

  /** A flat plate with a round hole in its middle. */
  ring([x, bottom, z]: Vec3, [w, height, d]: Vec3, hole: number, material: Material) {
    const top = bottom + height;
    const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => (Math.atan2(d * b, w * a) + TURN) % TURN);
    const angles = [...range(56).map((i) => (i / 56) * TURN), ...corners].sort((a, b) => a - b);
    const spokes = angles.map((angle) => {
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const reach = Math.min(w / 2 / Math.max(Math.abs(c), 1e-6), d / 2 / Math.max(Math.abs(s), 1e-6));
      return { inner: [x + hole * c, z + hole * s] as Vec2, outer: [x + reach * c, z + reach * s] as Vec2, inward: [-c, 0, -s] as Vec3 };
    });
    const at = (p: Vec2, y: number): Vec3 => [p[0], y, p[1]];
    const wall = (p: Vec2, q: Vec2, from: Vec3, to: Vec3, shade: number) => {
      const strip: [Vec2, number, Vec3][] = [[p, bottom, from], [q, bottom, to], [q, top, to], [p, bottom, from], [q, top, to], [p, top, from]];
      strip.forEach(([v, y, normal]) => this.vertex(at(v, y), normal, material, y === bottom ? shade : 1));
    };
    spokes.forEach((p, i) => {
      const q = spokes[(i + 1) % spokes.length];
      const alongX = Math.abs(p.outer[0] - q.outer[0]) < 1e-5;
      const outward: Vec3 = alongX ? [Math.sign(p.outer[0] - x), 0, 0] : [0, 0, Math.sign(p.outer[1] - z)];
      this.quad(at(p.inner, top), at(q.inner, top), at(q.outer, top), at(p.outer, top), material);
      this.quad(at(p.inner, bottom), at(p.outer, bottom), at(q.outer, bottom), at(q.inner, bottom), material);
      wall(p.inner, q.inner, p.inward, q.inward, 0.4);
      wall(p.outer, q.outer, outward, outward, 0.5);
      this.line(at(p.inner, top), at(q.inner, top), { facing: unit([p.inward[0], 1, p.inward[2]]) });
      this.line(at(p.outer, top), at(q.outer, top), { facing: unit([outward[0], 1, outward[2]]) });
      this.line(at(p.outer, bottom), at(q.outer, bottom), { gap: Math.min(2, height * 2), facing: outward });
    });
  }

  /** A round bar or cable through a list of points. */
  tube(points: Vec3[], radius: number, material: Material, sides = 10) {
    let side: Vec3 | undefined;
    const rings = points.map((point, i) => {
      const direction = unit(subtract(points[Math.min(i + 1, points.length - 1)], points[Math.max(i - 1, 0)]));
      // Each ring keeps the turn of the one before it, or the bar would twist where it runs upright.
      side = unit(cross(direction, side ? cross(side, direction) : Math.abs(direction[1]) > 0.9 ? [1, 0, 0] : UP));
      const [across, other] = [side, cross(side, direction)];
      return range(sides).map((j) => {
        const [c, s] = [Math.cos((j / sides) * TURN), Math.sin((j / sides) * TURN)];
        const normal = across.map((v, k) => v * c + other[k] * s) as Vec3;
        return { at: point.map((v, k) => v + normal[k] * radius) as Vec3, normal };
      });
    });
    rings.slice(1).forEach((ring, i) =>
      range(sides).forEach((j) => {
        const [last, next] = [rings[i], (j + 1) % sides];
        [last[j], ring[j], ring[next], last[j], ring[next], last[next]].forEach((v) => this.vertex(v.at, v.normal, material));
      }),
    );
    [rings[0], rings[rings.length - 1]].forEach((end) =>
      range(sides).forEach((j) => this.line(end[j].at, end[(j + 1) % sides].at, { gap: radius * 2, facing: end[j].normal })),
    );
  }

  /** A closed drawn outline on a flat surface. */
  outline(points: Vec2[], y: number, style: LineStyle = {}) {
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length];
      this.line([p[0], y, p[1]], [q[0], y, q[1]], style);
    });
  }

  /** A circuit trace on a board, with light pulses that start `from` along its length. */
  trace(points: Vec2[], y: number, gap: number, from: number) {
    let done = from;
    points.slice(1).forEach((q, i) => {
      const p = points[i];
      const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
      this.line([p[0], y, p[1]], [q[0], y, q[1]], { gap, trace: [done, done + length] });
      done += length;
    });
  }

  /** Single-stroke lettering, as if milled. It lies flat, reads from the front, and `at` is its back left corner. */
  text(words: string, [x, y, z]: Vec3, height: number, kind: number = LINE.printed) {
    const step = height / 4;
    [...words].forEach((letter, i) =>
      (LETTERS[letter] ?? []).forEach((stroke) => {
        const points = stroke.map(([a, b]): Vec3 => [x + (i * 3 + a) * step, y, z + b * step]);
        points.slice(1).forEach((q, j) => this.line(points[j], q, { gap: height, kind }));
      }),
    );
  }

  /** Dark letters in the middle of a plate or a card, around x = 0. */
  centredText(words: string, z: number, height: number) {
    this.text(words, [-Mesh.textWidth(words, height) / 2, 0.02, z], height, LINE.dark);
  }

  /** Width that `text` needs at this height. */
  static textWidth = (words: string, height: number) => ((words.length * 3 - 1) * height) / 4;

  /** A screw head with its cross slot. */
  screw([x, y, z]: Vec3, radius = 0.32) {
    const reach = radius * 0.6;
    const slot = y + 0.165;
    this.cylinder([x, y, z], radius, 0.16, 'bright', { sides: 16 });
    this.line([x - reach, slot, z], [x + reach, slot, z], { gap: radius });
    this.line([x, slot, z - reach], [x, slot, z + reach], { gap: radius });
  }

  /** A small light. `phase` makes it blink in its own rhythm, and without one it stays on. */
  light(at: Vec3, phase = -1) {
    this.lights.push(...at, phase);
  }
}

function clockwise(points: Vec2[]) {
  const area = points.reduce((sum, p, i) => {
    const q = points[(i + 1) % points.length];
    return sum + p[0] * q[1] - q[0] * p[1];
  }, 0);
  return area > 0 ? [...points].reverse() : points;
}
