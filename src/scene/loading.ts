import { drawPages, loadPictures, PAGE_COUNT } from './draw-pages';
import type { Vec3 } from './math';
import { Mesh } from './mesh';
import { DESK_PARTS, SERVER_PARTS } from './parts';
import { Renderer } from './renderer';
import { paintServerRoom } from './server-room';
import { Terminal } from './terminal';
import { paintWarmRoom } from './warm-room';

/** Milliseconds of building in one frame, so the terminal keeps moving. */
const BUILD_FOR = 8;
/** Milliseconds a line of the terminal stands before the next one. */
const READABLE = 110;
const ROOMS = 2;
/** Everything the terminal waits for. */
const STEPS = 1 + Renderer.programCount + ROOMS + Object.keys({ ...SERVER_PARTS, ...DESK_PARTS }).length + PAGE_COUNT;

const nextFrame = () => new Promise(requestAnimationFrame);
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** Brings everything the scene needs onto the graphics chip, and writes each step into the terminal. `hurry` tells whether the visitor wants to skip. */
export class Loading {
  /** The story can start now. The terminal still waits for the pictures, 6 seconds at the most. */
  partsBuilt = false;
  private readonly terminal = new Terminal(STEPS);
  private readonly pictures = loadPictures();

  constructor(
    private readonly renderer: Renderer,
    private readonly ground: Vec3,
  ) {}

  /** How much is done, 0 to 1. */
  get share() {
    return this.terminal.share;
  }

  /** Loads what the first picture needs. */
  async prepare(hurry: () => boolean) {
    const { terminal, renderer } = this;
    const pause = () => (hurry() ? nextFrame() : wait(READABLE));
    const fonts = terminal.step('fonts');
    await document.fonts.ready;
    fonts();
    await pause();
    const light = terminal.step('light and materials', Renderer.programCount);
    await renderer.compile(nextFrame, light);
    await pause();
    const room = terminal.step('the two rooms', ROOMS);
    await nextFrame();
    renderer.setRoom('server', paintServerRoom(this.ground));
    room();
    await nextFrame();
    renderer.setRoom('home', paintWarmRoom());
    room();
    await pause();
    if (renderer.lost) throw new Error('The graphics chip dropped the scene.');
  }

  /** Builds everything the first picture can do without. */
  async build(hurry: () => boolean) {
    await this.buildParts('server parts', SERVER_PARTS, hurry);
    await this.buildParts('desk parts', DESK_PARTS, hurry);
    this.partsBuilt = true;
    const page = this.terminal.step('project pictures', PAGE_COUNT);
    await drawPages(this.pictures, (name, canvas) => {
      this.renderer.setPage(name, canvas);
      page();
    });
    this.terminal.say('send the question');
    if (!hurry()) await wait(READABLE * 4);
  }

  /** Builds parts one by one, a few in each frame. */
  private async buildParts(step: string, parts: Record<string, (m: Mesh) => void>, hurry: () => boolean) {
    const built = this.terminal.step(step, Object.keys(parts).length);
    let since = performance.now();
    for (const [name, draw] of Object.entries(parts)) {
      const mesh = new Mesh();
      draw(mesh);
      this.renderer.models.set(name, this.renderer.upload(mesh));
      built();
      if (performance.now() - since < BUILD_FOR && hurry()) continue;
      await nextFrame();
      since = performance.now();
    }
  }
}
