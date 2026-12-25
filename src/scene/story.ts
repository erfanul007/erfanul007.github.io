import { boxAt, NOWHERE } from './boxes';
import { toWindow, viewOf } from './camera';
import { DotScreen } from './dot-screen';
import { frame, roomsAtWall } from './framing';
import { HANGS, HangingScreen, type Dock } from './hanging-screen';
import { Labels } from './labels';
import { readLayout, type Layout } from './layout';
import { sparksAt } from './light';
import { pageColors } from './look';
import { clamp, mix, type Vec2 } from './math';
import { Mesh } from './mesh';
import { Opening } from './opening';
import { drawPages, loadPictures, PAGE_COUNT } from './draw-pages';
import { DESK_PARTS, SERVER_PARTS } from './parts';
import { pulledCable } from './parts/cable';
import { SCREEN_SEAT } from './parts/screen-unit';
import { Pointers } from './pointers';
import { middleOf, Renderer, type Model } from './renderer';
import { ScrollHint } from './scroll-hint';
import { paintServerRoom } from './server-room';
import { SiteMap } from './site-map';
import { SkillRows } from './skill-rows';
import { SlowDevice } from './slow-device';
import { deskThere, setStage, spotIn, type SpotName } from './stage';
import { Terminal } from './terminal';
import { Texts } from './texts';
import { chapterAt, landing, LENGTH, messageAt, moveAt, pointersAt, stopTimes, timeIn } from './timeline';
import { paintWarmRoom } from './warm-room';
import { Windows } from './windows';

/** How fast the picture follows the scroll, per second. */
const CATCHES_UP = 7;
/** Share of the way to the mouse that the view leans in one frame. */
const LEANS = 0.05;
/** Seconds. After a pause the story goes on from where it was. */
const LONGEST_STEP = 1 / 30;
/** The picture is this many screens behind the scroll when a jump begins, and when it ends. */
const JUMP = { begins: 0.5, ends: 0.05 };
/** Seconds between two pictures on the dot screen. */
const SCREEN_EVERY = 0.06;
/** Milliseconds of building in one frame, so the terminal keeps moving. */
const BUILD_FOR = 8;
/** Milliseconds a line of the terminal stands before the next one. */
const READABLE = 110;
/** Scrolling this far ends the opening. */
const SCROLL_SKIPS = 0.02;
const ROOMS = 2;
/** Everything the terminal waits for. */
const STEPS = 1 + Renderer.programCount + ROOMS + Object.keys({ ...SERVER_PARTS, ...DESK_PARTS }).length + PAGE_COUNT;

const nextFrame = () => new Promise(requestAnimationFrame);
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

type Settings = {
  /** Words for the orange pointer at the start. */
  invitation: string;
  /** Freezes every loop and settling, for tests. */
  still: boolean;
  /** Called once when the scene stays too slow on this device. */
  onTooSlow: () => void;
  onLost: () => void;
};

/** The story on the page. It turns the scroll position into a picture, texts and pointers. */
export class Story {
  private readonly stage = document.querySelector<HTMLElement>('#stage')!;
  private readonly canvas = this.stage.querySelector<HTMLCanvasElement>('#scene')!;
  private readonly dockButton = this.stage.querySelector<HTMLElement>('#dock')!;
  private readonly colors = pageColors();
  private readonly renderer: Renderer;
  private readonly slowDevice: SlowDevice;
  private readonly dots = new DotScreen();
  private readonly hanging: HangingScreen;
  private readonly labels: Labels;
  private readonly pointers: Pointers;
  private readonly texts: Texts;
  private readonly map = new SiteMap();
  private readonly skillRows = new SkillRows();
  private readonly windows = new Windows();
  private readonly opening = new Opening();
  private readonly hint: ScrollHint;
  private readonly terminal = new Terminal(STEPS);
  private readonly pictures = loadPictures();
  private layout!: Layout;
  private pulled: Model | null = null;
  private frameId = 0;
  private lastTime = 0;
  private position = 0;
  private jumping = false;
  private seconds = 0;
  private screenAge = 0;
  private dock: Dock = { x: 0, y: 0, halfWidth: 0, halfHeight: 0 };
  private mouse: Vec2 = [0, 0];
  private leaning: Vec2 = [0, 0];
  private allBuilt = false;
  private listeners: AbortController | null = null;

  constructor(private readonly settings: Settings) {
    const gl = this.canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('This browser has no WebGL2.');
    this.renderer = new Renderer(gl, this.colors);
    this.slowDevice = new SlowDevice(this.renderer, () => this.resize(), settings.onTooSlow);
    this.hanging = new HangingScreen(this.stage.querySelector('#lead')!);
    this.labels = new Labels(this.stage, this.stage.querySelector('#wires')!);
    this.pointers = new Pointers(this.stage);
    this.texts = new Texts(this.stage);
    this.hint = new ScrollHint(settings.invitation);
    this.canvas.addEventListener('webglcontextlost', settings.onLost);
  }

  /** Loads what the first picture needs. */
  async prepare(hurry: () => boolean) {
    const { terminal } = this;
    const pause = () => (hurry() ? nextFrame() : wait(READABLE));
    const fonts = terminal.step('fonts');
    await document.fonts.ready;
    fonts();
    await pause();
    const light = terminal.step('light and materials', Renderer.programCount);
    await this.renderer.compile(nextFrame, light);
    await pause();
    const room = terminal.step('the two rooms', ROOMS);
    await nextFrame();
    this.renderer.setRoom('server', paintServerRoom(this.colors.ground));
    room();
    await nextFrame();
    this.renderer.setRoom('home', paintWarmRoom());
    room();
    await pause();
  }

  /** Builds everything the first picture can do without. */
  async build(hurry: () => boolean) {
    await this.buildParts('server parts', SERVER_PARTS, hurry);
    await this.buildParts('desk parts', DESK_PARTS, hurry);
    // The story can start now. The terminal still waits for the pictures, 6 seconds at the most.
    this.allBuilt = true;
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

  /** Starts the story, at a stop or where the page is scrolled to. */
  enter({ stop, openingPlayed }: { stop?: string; openingPlayed: boolean }) {
    document.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((details) => (details.open = false));
    this.listeners = new AbortController();
    this.resize();
    this.listen(this.listeners.signal);
    if (openingPlayed || this.settings.still) this.opening.finish();
    const times = stopTimes.find(({ id }) => id === stop);
    if (times) this.scrollTo(landing(times), 'instant');
    this.position = this.scrolled;
    if (this.settings.still) return this.draw(null);
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.tick);
  }

  /** Stops the story and returns the stop it was at. */
  leave() {
    cancelAnimationFrame(this.frameId);
    this.listeners?.abort();
    this.windows.close();
    this.texts.release();
    this.skillRows.release();
    return this.map.release();
  }

  finishOpening() {
    this.opening.finish();
  }

  /** Shows one position at once and tells what is in the window. Only for tests. */
  inspect(position: number) {
    this.position = position;
    const { items, view, away, rack } = this.draw(null);
    const seat = toWindow(view, [0, SCREEN_SEAT.middle, rack.z + SCREEN_SEAT.z], this.layout);
    const { width, height, pixels } = this.renderer.read();
    return {
      parts: items
        .filter(({ dim = 0 }) => dim < 1)
        .map((item) => ({ name: item.name, at: toWindow(view, middleOf(item), this.layout) }))
        .concat({ name: 'dotScreen', at: [mix(seat[0], this.dock.x, away), mix(seat[1], this.dock.y, away)] }),
      picture: { width, height, pixels },
    };
  }

  /** The heavy move of this moment. A jump passes all of them without a stop. */
  private get move() {
    return this.jumping ? undefined : moveAt(this.position);
  }

  private get scrolled() {
    return clamp(scrollY / this.layout.height, 0, LENGTH);
  }

  private scrollTo(position: number, behavior: ScrollBehavior) {
    scrollTo({ top: position * this.layout.height, behavior });
  }

  private resize() {
    this.layout = readLayout(this.stage, this.canvas);
    this.texts.measure(this.layout);
    this.labels.measure();
    this.pointers.measure();
    this.renderer.resize(this.layout.width, this.layout.canvasHeight, this.slowDevice.pixelRatio);
  }

  private listen(signal: AbortSignal) {
    new ResizeObserver((_, observer) => {
      if (signal.aborted) return observer.disconnect();
      this.resize();
      if (this.settings.still) this.draw(null);
    }).observe(this.stage);
    addEventListener('pointermove', ({ clientX, clientY }) => (this.mouse = [(clientX / innerWidth) * 2 - 1, (clientY / innerHeight) * 2 - 1]), { signal });
    // The next frame writes its own stop into the address, so both events keep what the browser gave them.
    let mark: unknown = null;
    addEventListener('popstate', ({ state }) => (mark = state), { signal });
    addEventListener('hashchange', ({ newURL }) => {
      if (typeof mark === 'number') this.scrollTo(mark, 'smooth');
      else this.goTo(new URL(newURL).hash);
    }, { signal });
    document.addEventListener('click', (event) => this.click(event), { signal });
    this.stage.addEventListener('focusin', ({ target }) => {
      const element = target as Element;
      if (!element.matches(':focus-visible') || element.closest('.on')) return;
      const position = this.labels.positionOf(element) ?? this.texts.positionOf(element);
      if (position !== null) this.scrollTo(position, 'instant');
    }, { signal });
  }

  private click(event: MouseEvent) {
    const target = event.target as Element;
    const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
    // The reader asks for a new tab or window, which is the browser's job.
    if (link && (event.metaKey || event.ctrlKey || event.shiftKey)) return;
    const fold = target.closest('summary')?.parentElement;
    if (link?.matches('.part-label')) this.leaveMark(link.hash);
    if (link) this.goTo(link.hash);
    else if (fold?.matches('.fold')) this.windows.open(fold as HTMLDetailsElement);
    else if (target.closest('#dock')) this.goTo('#all-jobs');
    else return;
    event.preventDefault();
  }

  /** Keeps this place in the browser's history, so the back button returns to it. */
  private leaveMark(next: string) {
    history.replaceState(this.scrolled, '');
    history.pushState(null, '', next);
  }

  /** Follows a link inside the page: to a stop, or to a full list, which opens as a window. */
  private goTo(hash: string) {
    // An open window holds a piece of the page, so it gives that back before the search.
    this.windows.close();
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target) return;
    const fold = target.closest<HTMLDetailsElement>('.fold');
    if (fold) return this.windows.open(fold);
    const position = this.texts.positionOf(target);
    if (position !== null) this.scrollTo(position, 'smooth');
  }

  private readonly tick = (time: number) => {
    this.frameId = requestAnimationFrame(this.tick);
    const passed = (time - this.lastTime) / 1000;
    const dt = Math.min(passed, LONGEST_STEP);
    this.lastTime = time;
    this.seconds += dt;

    if (this.scrolled > SCROLL_SKIPS) this.opening.finish();
    if (this.opening.running) {
      if (this.allBuilt) this.opening.advance(dt);
    } else {
      this.hint.advance(this.position, dt);
      this.slowDevice.frame(passed);
    }
    const catchUp = 1 - Math.exp(-dt * CATCHES_UP);
    const speed = this.scrolled - this.position;
    this.position += speed * catchUp;
    this.jumping = Math.abs(speed) > (this.jumping ? JUMP.ends : JUMP.begins);
    this.leaning = this.leaning.map((v, i) => mix(v, this.mouse[i], LEANS)) as Vec2;
    this.hanging.swing(speed, this.seconds, dt);
    this.draw(dt);
  };

  /** Draws one moment. `dt` null means that nothing settles and every loop stands still. */
  private draw(dt: number | null) {
    const { layout, opening, texts, position, hanging } = this;
    if (dt === null) hanging.still();
    const upright = layout.kind === 'upright';
    const reading = texts.reading(position, upright);
    const { shot, room, hiddenLeft } = frame(position, layout, reading, texts.startBottom, opening);
    const view = viewOf(shot, layout);
    const { items, spots, rack, displays, laptopLight } = setStage({ position, seconds: this.seconds, tug: this.hint.tug }, this.renderer.models);
    if (this.allBuilt) items.push({ model: this.cable(), name: 'cable', at: [0, 0, rack.z], dim: rack.dim });

    this.drawScreenDots(dt);
    const away = HangingScreen.away(position);
    this.dock = hanging.dock(position, layout, texts.startBottom);
    const sparks = this.allBuilt ? sparksAt(position, spots, shot.reach, opening.running ? opening : null, this.pointers.pulse) : [];
    this.renderer.draw({
      view,
      room: { ...(deskThere(position) ? roomsAtWall(room, shot, view, layout) : { server: room, home: room, seam: 1 }), focus: Math.max(1 - opening.turned, 0.8 * (1 - reading.amount)) },
      items,
      displays,
      laptopLight,
      screen: { away, dock: this.dock, tilt: hanging.tilt(this.leaning), at: [0, 0, rack.z], dim: rack.dim * (1 - away) },
      sparks,
      hiddenLeft,
      seconds: this.seconds,
    });

    const spotAt = (name: SpotName) => toWindow(view, spotIn(spots, name), layout);
    this.drawPage(spotAt, away, sparks.length ? toWindow(view, sparks[0].at, layout) : null, dt);
    return { items, view, away, rack };
  }

  /** Everything that lies over the picture. */
  private drawPage(spotAt: (name: SpotName) => Vec2, away: number, light: Vec2 | null, dt: number | null) {
    const { layout, opening, texts, position, dock } = this;
    texts.show(position, opening.text, layout);
    this.skillRows.show(position);
    const hangs = away > HANGS;
    const screen = boxAt(dock.x - dock.halfWidth, dock.y - dock.halfHeight, dock.halfWidth * 2, dock.halfHeight * 2);
    const buttons = texts.placeButtons(position, spotAt, hangs ? screen : NOWHERE, layout);
    this.labels.update(position, spotAt, screen, layout);

    this.dockButton.hidden = !hangs;
    this.dockButton.style.cssText = `width: ${dock.halfWidth * 2}px; height: ${dock.halfHeight * 2}px; opacity: ${HangingScreen.extras(position)}; transform: translate(${screen.left}px, ${screen.top}px)`;
    const { move } = this;
    this.hanging.drawLead(position, dock, move && { at: spotAt(move.holds), name: move.holds }, layout, dt);

    const invited = this.hint.pointer;
    const pointers = this.jumping ? [] : [...(invited ? [invited] : []), ...pointersAt(position, this.seconds)];
    const busy = pointers.length ? [...buttons, ...texts.textBoxes(position), screen] : [];
    this.pointers.update(pointers, { place: ({ at }) => (at === 'emailButton' ? texts.emailButton : spotAt(at)), light, busy, layout, seconds: this.seconds }, dt);
    this.map.follow(position);
  }

  private drawScreenDots(dt: number | null) {
    this.screenAge += dt ?? SCREEN_EVERY;
    if (this.screenAge < SCREEN_EVERY) return;
    this.screenAge = 0;
    const { dots, position } = this;
    const message = this.jumping ? undefined : messageAt(position);
    const chapter = chapterAt(position);
    dots.clear();
    if (!this.allBuilt) dots.progress(['GETTING THE', 'PARTS READY'], this.terminal.share);
    else if (message) dots.progress(message.says, message.done);
    else if (chapter.screen) chapter.screen(dots, timeIn(chapter.id, position), this.seconds);
    else dots.nameplate();
    dots.settle(dt === null);
    this.renderer.setDots(dots.bytes);
  }

  /** The cable from the port to the edge of the picture. It is a new shape in every frame while it pulls. */
  private cable(): Model {
    if (!this.opening.running) return this.renderer.models.get('cable')!;
    if (this.pulled) this.renderer.free(this.pulled);
    const mesh = new Mesh();
    pulledCable(this.opening.seconds)(mesh);
    return (this.pulled = this.renderer.upload(mesh));
  }
}
