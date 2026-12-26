import { DOTS, FINEST_GAP } from './drawing';
import type { Dock } from './hanging-screen';
import { DRAWN_LINE, materialColors, materialShine, type PageColors } from './look';
import { distance, mix3, type Matrix, type Vec2, type Vec3 } from './math';
import { FACE_FLOATS, LINE_FLOATS, type Mesh } from './mesh';
import type { RoomPicture } from './out-of-focus';
import type { PageName, Written } from './pages';
import { SCREEN_SEAT } from './parts/screen-unit';
import { SHADERS } from './shaders';

type Axis = 'x' | 'y' | 'z';
type Value = number | ArrayLike<number>;
type Program = { handle: WebGLProgram; set: (values: Record<string, Value>) => void };

/** A part on the graphics chip. */
export type Model = {
  faces?: WebGLVertexArrayObject;
  lines?: WebGLVertexArrayObject;
  lights?: WebGLVertexArrayObject;
  buffers: WebGLBuffer[];
  faceVertices: number;
  /** Gap of each line, widest first, so the ones too fine to see can be left out. */
  gaps: number[];
  lightCount: number;
  /** Middle of its box, and the distance from there to the farthest corner. */
  middle: Vec3;
  radius: number;
};

/** One model placed in the scene. */
export type Item = {
  model: Model;
  /** Name for the motion test. */
  name: string;
  at: Vec3;
  spin?: [Axis, number];
  scale?: number;
  /** 0 is sharp and lit, 1 has faded into the room. */
  dim?: number;
  /** 0 is lit, 1 stands in the dark. Unlike with `dim`, nothing shows through. */
  shade?: number;
  glow?: number;
  /** Turns the glow and the part's small lights from orange to green. */
  checked?: number;
  /** Turns the glow from orange to red. */
  failed?: number;
  /** How far along its path a light has come, in centimetres. */
  followed?: number;
  /** Turns the drawn lines orange. */
  lit?: number;
};

/** The glass of the laptop or the phone, with a page on it. */
export type Display = Glass & Shown & {
  at: Vec3;
  spin?: Item['spin'];
  /** How far the page `from` is written. The page `to` is always whole. */
  written: Written;
  /** 0 is off, 1 is lit. */
  glow: number;
  shade: number;
};
/** The light that falls out of the laptop's display. */
export type LaptopLight = Shown & { at: Vec3; facing: Vec3; power: number };

/** Middle and size of a glass on its part, and the radius of its corners. A negative depth turns the page around. */
export type Glass = { middle: Vec3; size: Vec2; round: number };
/** The page a display shows, and the one it turns to. */
export type Shown = { from: PageName; to: PageName; turned: number };

export type View = { matrix: Matrix; eye: Vec3; zoom: number };
/** Which part of the two room pictures is seen, and where in the window one ends and the other begins. */
export type RoomView = { server: Rect; home: Rect; focus: number; seam: number };
/** Left, bottom, width and height, as shares. */
export type Rect = [number, number, number, number];
type ScreenPose = { away: number; dock: Dock; tilt: Vec3; at: Vec3; dim: number };
export type Spark = { at: Vec3; size: number; dim: number };
type Picture = {
  view: View;
  room: RoomView;
  items: Item[];
  screen: ScreenPose;
  displays: Display[];
  laptopLight: LaptopLight | null;
  /** The orange light with its tail. The first one lights the parts around it. */
  sparks: Spark[];
  /** Everything left of this share of the window is hidden behind the neighbour racks. */
  hiddenLeft: number;
  seconds: number;
};

const LAMP_POWER = 2.3;
/** Where the shaders find each texture. A display shows the page `from`, and turns to the page `to`. */
const UNITS = { dots: 0, server: { soft: 1, clear: 2 }, home: { soft: 3, clear: 4 }, from: 5, to: 6 };
/** `FINEST_GAP` for a slow device. */
const COARSE_GAP = 5;

type Page = { texture: WebGLTexture; color: Vec3 };

export class Renderer {
  readonly models = new Map<string, Model>();
  /** Set on slow devices: far lines and small lights are left out. */
  coarse = false;
  private programs!: Record<keyof typeof SHADERS, Program>;
  /** One point at the origin. */
  private readonly spark: WebGLVertexArrayObject;
  private readonly screenCorners: WebGLVertexArrayObject;
  private readonly dotTexture: WebGLTexture;
  private readonly pages = new Map<PageName, Page>();
  /** Stands in for a page that did not load. */
  private readonly emptyPage: Page;
  private pixelRatio = 1;
  /** In CSS pixels. */
  private windowSize: Vec2 = [1, 1];

  constructor(
    private readonly gl: WebGL2RenderingContext,
    private readonly colors: PageColors,
  ) {
    this.spark = this.vertexArray(this.buffer([0, 0, 0, -1]), [4]);
    this.screenCorners = this.vertexArray(this.buffer(SCREEN_SEAT.corners), [4]);
    this.dotTexture = this.texture(UNITS.dots);
    this.emptyPage = { texture: this.texture(UNITS.from), color: [0, 0, 0] };
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.polygonOffset(1, 1);
    gl.depthFunc(gl.LEQUAL);
  }

  static readonly programCount = Object.keys(SHADERS).length;

  /** Compiles every shader side by side where the browser can, and reports each one that is ready. */
  async compile(nextFrame: () => Promise<unknown>, ready: () => void) {
    const { gl } = this;
    const waiting = Object.entries(SHADERS).map(([name, source]) => [name, link(gl, source)] as const);
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const done = (program: WebGLProgram) => gl.getProgramParameter(program, parallel!.COMPLETION_STATUS_KHR);
    while (parallel && !gl.isContextLost() && !waiting.every(([, program]) => done(program))) await nextFrame();
    this.programs = Object.fromEntries(
      waiting.map(([name, program]) => {
        const checked = describe(gl, program);
        ready();
        return [name, checked];
      }),
    ) as Record<keyof typeof SHADERS, Program>;
  }

  resize(width: number, height: number, pixelRatio: number) {
    const { canvas } = this.gl;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    this.pixelRatio = pixelRatio;
    this.windowSize = [width, height];
  }

  upload(mesh: Pick<Mesh, 'faces' | 'lines' | 'lights'>): Model {
    const { lines, gaps } = widestFirst(mesh.lines);
    const model: Model = {
      buffers: [],
      faceVertices: mesh.faces.length / FACE_FLOATS,
      gaps,
      lightCount: mesh.lights.length / 4,
      ...extent(mesh),
    };
    const store = (data: number[], sizes: number[], perLine = false) => {
      if (!data.length) return undefined;
      const buffer = this.buffer(data);
      model.buffers.push(buffer);
      return this.vertexArray(buffer, sizes, perLine);
    };
    model.faces = store(mesh.faces, [3, 3, 2]);
    model.lines = store(lines, [3, 3, 3, 4], true);
    model.lights = store(mesh.lights, [4]);
    return model;
  }

  get lost() {
    return this.gl.isContextLost();
  }

  free(model: Model) {
    [model.faces, model.lines, model.lights].forEach((array) => array && this.gl.deleteVertexArray(array));
    model.buffers.forEach((buffer) => this.gl.deleteBuffer(buffer));
  }

  setRoom(room: 'server' | 'home', { soft, clear }: RoomPicture) {
    const { gl } = this;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    ([[UNITS[room].soft, soft], [UNITS[room].clear, clear]] as const).forEach(([unit, image]) => {
      this.texture(unit);
      // Beside the picture the room goes on in its mirror image, as the next row of racks.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    });
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  }

  /** Stores a page for the displays, in every size, so its small print does not shimmer. */
  setPage(name: PageName, page: HTMLCanvasElement) {
    const { gl } = this;
    const texture = this.texture(UNITS.from);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    this.pages.set(name, { texture, color: averageColor(page) });
  }

  setDots(dots: Uint8Array) {
    const { gl } = this;
    gl.activeTexture(gl.TEXTURE0 + UNITS.dots);
    gl.bindTexture(gl.TEXTURE_2D, this.dotTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, DOTS.width, DOTS.height, 0, gl.RG, gl.UNSIGNED_BYTE, dots);
  }

  draw(picture: Picture) {
    const { gl } = this;
    const { width, height } = gl.canvas;
    const { ground } = this.colors;
    gl.viewport(0, 0, width, height);
    gl.clearColor(...ground, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.BLEND);

    gl.disable(gl.DEPTH_TEST);
    this.use(picture, 'room');
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);

    if (picture.hiddenLeft > 0) {
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(Math.round(picture.hiddenLeft * width), 0, width, height);
    }
    this.drawScreen(picture);
    const inWindow = windowTest(picture.view.matrix);
    const visible = picture.items.filter((item) => (item.dim ?? 0) < 1 && inWindow(middleOf(item), item.model.radius * (item.scale ?? 1)));
    const solid = visible.filter(({ dim = 0 }) => dim === 0);
    this.drawFaces(picture, solid);
    this.drawDisplays(picture);
    gl.enable(gl.BLEND);
    this.drawLines(picture, solid);
    this.drawLights(picture, solid);
    // The most faded parts come last, so one that is almost gone never hides another.
    for (const fading of byDim(visible)) {
      // Their depth goes first, so a fading part shows what is behind it but never its own inside.
      gl.colorMask(false, false, false, false);
      this.drawFaces(picture, fading);
      gl.colorMask(true, true, true, true);
      this.drawFaces(picture, fading);
      this.drawLines(picture, fading);
      this.drawLights(picture, fading);
    }
    this.drawSparks(picture);
    gl.disable(gl.SCISSOR_TEST);
  }

  /** The pixels of the last picture. Has to run in the same task as `draw`. */
  read() {
    const { gl } = this;
    const { width, height } = gl.canvas;
    const pixels = new Uint8Array(width * height * 4);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    return { width, height, pixels };
  }

  private drawScreen({ screen, ...picture }: Picture) {
    const { gl } = this;
    const { away, dock, tilt, at, dim } = screen;
    const { glass, unlit, ink } = this.colors;
    const program = this.use(picture, 'screen');
    program.set({ dots: UNITS.dots, away, dock: [dock.x, dock.y, dock.halfWidth, dock.halfHeight], tilt, dim, glass, unlit, lit: ink, windowSize: this.windowSize, seatZ: SCREEN_SEAT.z, place: placement({ at }) });
    gl.bindVertexArray(this.screenCorners);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private drawFaces(picture: Picture, items: Item[]) {
    const { gl } = this;
    const { ground, hot, up, bad } = this.colors;
    const [head] = picture.sparks;
    const program = this.use(picture, 'faces');
    program.set({ ground, materials: materialColors, shines: materialShine, lamp: head ? [...head.at, LAMP_POWER] : [0, 0, 0, 0], ...this.laptopValues(picture.laptopLight) });
    gl.enable(gl.POLYGON_OFFSET_FILL);
    for (const item of items) {
      if (!item.model.faces) continue;
      program.set({ place: placement(item), dim: item.dim ?? 0, shade: item.shade ?? 0, glow: item.glow ?? 0, glowing: mix3(mix3(hot, up, item.checked ?? 0), bad, item.failed ?? 0) });
      gl.bindVertexArray(item.model.faces);
      gl.drawArrays(gl.TRIANGLES, 0, item.model.faceVertices);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }

  private laptopValues(light: LaptopLight | null): Record<string, Value> {
    if (!light) return { laptop: [0, 0, 0, 0] };
    return { laptop: [...light.at, light.power], laptopFacing: light.facing, laptopColor: mix3(this.pageOf(light.from).color, this.pageOf(light.to).color, light.turned) };
  }

  private pageOf(name: PageName) {
    return this.pages.get(name) ?? this.emptyPage;
  }

  private drawDisplays(picture: Picture) {
    const { gl } = this;
    const program = this.use(picture, 'display');
    program.set({ from: UNITS.from, to: UNITS.to, ground: this.colors.ground });
    gl.bindVertexArray(null);
    for (const { at, spin, from, to, ...values } of picture.displays) {
      ([[UNITS.from, from], [UNITS.to, to]] as const).forEach(([unit, name]) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, this.pageOf(name).texture);
      });
      program.set({ ...values, place: placement({ at, spin }) });
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  private drawLines(picture: Picture, items: Item[]) {
    const { gl } = this;
    const program = this.use(picture, 'lines');
    program.set({ ink: DRAWN_LINE, pixelRatio: this.pixelRatio });
    gl.depthMask(false);
    for (const item of items) {
      const count = this.visibleLines(item, picture.view);
      if (!item.model.lines || !count) continue;
      program.set({ place: placement(item), dim: hiddenShare(item), followed: item.followed ?? 0, lit: item.lit ?? 0 });
      gl.bindVertexArray(item.model.lines);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    }
    gl.depthMask(true);
  }

  private drawLights(picture: Picture, items: Item[]) {
    if (this.coarse) return;
    const { gl } = this;
    const { hot, up } = this.colors;
    const program = this.use(picture, 'lights');
    program.set({ pixelRatio: this.pixelRatio, size: 1 });
    gl.depthMask(false);
    for (const item of items) {
      if (!item.model.lights) continue;
      program.set({ place: placement(item), dim: hiddenShare(item), hot: mix3(hot, up, item.checked ?? 0) });
      gl.bindVertexArray(item.model.lights);
      gl.drawArrays(gl.POINTS, 0, item.model.lightCount);
    }
    gl.depthMask(true);
  }

  /** The orange light is never hidden behind a part. */
  private drawSparks(picture: Picture) {
    const { gl } = this;
    const program = this.use(picture, 'lights');
    program.set({ pixelRatio: this.pixelRatio });
    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(this.spark);
    for (const { at, size, dim } of picture.sparks) {
      program.set({ place: placement({ at }), size, dim });
      gl.drawArrays(gl.POINTS, 0, 1);
    }
    gl.enable(gl.DEPTH_TEST);
  }

  private visibleLines(item: Item, { eye, zoom }: View) {
    const { model, scale = 1 } = item;
    const nearest = Math.max(1, distance(middleOf(item), eye) - model.radius * scale);
    const finest = ((this.coarse ? COARSE_GAP : FINEST_GAP) * nearest) / (zoom * scale);
    let [low, high] = [0, model.gaps.length];
    while (low < high) {
      const middle = (low + high) >> 1;
      if (model.gaps[middle] > finest) low = middle + 1;
      else high = middle;
    }
    return low;
  }

  private use({ view, room, seconds }: Pick<Picture, 'view' | 'room' | 'seconds'>, name: keyof typeof SHADERS) {
    const { gl } = this;
    const program = this.programs[name];
    gl.useProgram(program.handle);
    program.set({
      view: view.matrix,
      eye: view.eye,
      zoom: view.zoom,
      hot: this.colors.hot,
      canvas: [gl.canvas.width, gl.canvas.height],
      seconds,
      serverSoft: UNITS.server.soft,
      serverClear: UNITS.server.clear,
      homeSoft: UNITS.home.soft,
      homeClear: UNITS.home.clear,
      serverView: room.server,
      homeView: room.home,
      seam: room.seam,
      roomFocus: room.focus,
    });
    return program;
  }

  private buffer(data: number[]) {
    const { gl } = this;
    const buffer = gl.createBuffer()!;
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return buffer;
  }

  private vertexArray(buffer: WebGLBuffer, sizes: number[], perInstance = false) {
    const { gl } = this;
    const array = gl.createVertexArray()!;
    const stride = sizes.reduce((a, b) => a + b, 0) * Float32Array.BYTES_PER_ELEMENT;
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    let offset = 0;
    sizes.forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride, offset);
      if (perInstance) gl.vertexAttribDivisor(i, 1);
      offset += size * Float32Array.BYTES_PER_ELEMENT;
    });
    gl.bindVertexArray(null);
    return array;
  }

  private texture(unit: number) {
    const { gl } = this;
    const texture = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }
}

function link(gl: WebGL2RenderingContext, { vertex, fragment }: { vertex: string; fragment: string }) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

/** Checks a linked program and finds out how to set each of its values. */
function describe(gl: WebGL2RenderingContext, handle: WebGLProgram): Program {
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    const reasons = (gl.getAttachedShaders(handle) ?? []).map((shader) => gl.getShaderInfoLog(shader));
    throw new Error(`The scene cannot be drawn here. ${reasons.join(' ')}`);
  }
  const setters = new Map<string, (value: Value) => void>();
  const count: number = gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name, type } = gl.getActiveUniform(handle, i)!;
    const at = gl.getUniformLocation(handle, name);
    setters.set(name.replace('[0]', ''), setterFor(gl, type, at));
  }
  return { handle, set: (values) => Object.entries(values).forEach(([name, value]) => setters.get(name)?.(value)) };
}

function setterFor(gl: WebGL2RenderingContext, type: number, at: WebGLUniformLocation | null): (value: Value) => void {
  const list = (value: Value) => value as Float32List;
  switch (type) {
    case gl.FLOAT_MAT4: return (value) => gl.uniformMatrix4fv(at, false, list(value));
    case gl.FLOAT_VEC2: return (value) => gl.uniform2fv(at, list(value));
    case gl.FLOAT_VEC3: return (value) => gl.uniform3fv(at, list(value));
    case gl.FLOAT_VEC4: return (value) => gl.uniform4fv(at, list(value));
    case gl.SAMPLER_2D: return (value) => gl.uniform1i(at, value as number);
    default: return (value) => (typeof value === 'number' ? gl.uniform1f(at, value) : gl.uniform1fv(at, list(value)));
  }
}

/** The light a page gives off, 0 to 1 for red, green and blue. */
function averageColor(page: HTMLCanvasElement): Vec3 {
  const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!;
  g.imageSmoothingQuality = 'high';
  g.drawImage(page, 0, 0, 1, 1);
  const [r, green, b] = g.getImageData(0, 0, 1, 1).data;
  return [r / 255, green / 255, b / 255];
}

/** The fading items in groups of the same `dim`, the least faded group first. */
function byDim(items: Item[]) {
  const groups = new Map<number, Item[]>();
  for (const item of items) if (item.dim) groups.set(item.dim, [...(groups.get(item.dim) ?? []), item]);
  return [...groups].sort(([a], [b]) => a - b).map(([, group]) => group);
}

/** How much of an item's lines and lights cannot be seen, 0 to 1. */
const hiddenShare = ({ dim = 0, shade = 0 }: Item) => 1 - (1 - dim) * (1 - shade);

function placement({ at: [x, y, z], spin, scale: s = 1 }: Pick<Item, 'at' | 'spin' | 'scale'>) {
  const c = Math.cos(spin?.[1] ?? 0) * s;
  const k = Math.sin(spin?.[1] ?? 0) * s;
  switch (spin?.[0]) {
    case 'x': return [s, 0, 0, 0, 0, c, k, 0, 0, -k, c, 0, x, y, z, 1];
    case 'y': return [c, 0, -k, 0, 0, s, 0, 0, k, 0, c, 0, x, y, z, 1];
    case 'z': return [c, k, 0, 0, -k, c, 0, 0, 0, 0, s, 0, x, y, z, 1];
    default: return [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, x, y, z, 1];
  }
}

const GAP_AT = 9;

function widestFirst(lines: number[]) {
  const starts = Array.from({ length: lines.length / LINE_FLOATS }, (_, i) => i * LINE_FLOATS);
  starts.sort((a, b) => lines[b + GAP_AT] - lines[a + GAP_AT]);
  return { lines: starts.flatMap((start) => lines.slice(start, start + LINE_FLOATS)), gaps: starts.map((start) => lines[start + GAP_AT]) };
}

/** The middle of a part's box, and the distance from there to its corner. */
function extent({ faces, lines }: Pick<Mesh, 'faces' | 'lines'>): Pick<Model, 'radius' | 'middle'> {
  if (!faces.length && !lines.length) return { middle: [0, 0, 0], radius: 0 };
  const low: Vec3 = [Infinity, Infinity, Infinity];
  const high: Vec3 = [-Infinity, -Infinity, -Infinity];
  const include = (floats: number[], at: number) => {
    for (let k = 0; k < 3; k++) {
      low[k] = Math.min(low[k], floats[at + k]);
      high[k] = Math.max(high[k], floats[at + k]);
    }
  };
  for (let i = 0; i < faces.length; i += FACE_FLOATS) include(faces, i);
  // Both ends of each line.
  for (let i = 0; i < lines.length; i += LINE_FLOATS) [i, i + 3].forEach((at) => include(lines, at));
  return { middle: mix3(low, high, 0.5), radius: distance(low, high) / 2 };
}

/** Tells whether a ball in the scene can be seen in the window. */
function windowTest(m: Matrix) {
  const sides = [[0, 1], [0, -1], [1, 1], [1, -1]].map(([axis, sign]) => {
    const [x, y, z, w] = [0, 4, 8, 12].map((column) => m[column + 3] + sign * m[column + axis]);
    const length = Math.hypot(x, y, z);
    return [x / length, y / length, z / length, w / length];
  });
  return ([x, y, z]: Vec3, radius: number) => sides.every(([a, b, c, d]) => a * x + b * y + c * z + d > -radius);
}

/** Where the middle of a placed part is in the scene. */
export function middleOf(item: Item): Vec3 {
  const m = placement(item);
  const [x, y, z] = item.model.middle;
  return [0, 1, 2].map((i) => m[i] * x + m[4 + i] * y + m[8 + i] * z + m[12 + i]) as Vec3;
}
