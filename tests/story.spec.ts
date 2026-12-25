import { expect, test, type Page } from '@playwright/test';
import { stops, story as words } from '../src/content';
import { HELPERS } from '../src/scene/chapters/chapter';
import { LABELS } from '../src/scene/chapters/experience';
import { rowAt, SKILL_ROWS, skills } from '../src/scene/chapters/skills';
import { invoiceAt, ROUND } from '../src/scene/chapters/invoices';
import type { Story } from '../src/scene/story';
import { ANSWER, HELLO, typedHello } from '../src/scene/pages';
import { cordsOf, PANEL_LABELS } from '../src/scene/parts/patch';
import { setStage } from '../src/scene/stage';
import type { Model } from '../src/scene/renderer';
import { landing, LENGTH, messageAt, pointersAt, startOf, stopTimes } from '../src/scene/timeline';
import { SIZES } from './sizes';

type StoryWindow = typeof globalThis & { story: Story };

/** Opens the story with every loop and settling frozen. The test sets the position itself. */
async function openStill(page: Page, width = 1440, height = 836) {
  await page.setViewportSize({ width, height });
  await page.goto('/?still');
  await page.waitForFunction(() => 'story' in window);
  await page.addStyleTag({ content: '* { transition: none !important }' });
}
const goTo = (page: Page, position: number) => page.evaluate((at) => void (globalThis as StoryWindow).story.inspect(at), position);

test.describe('motion', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'one renderer is enough to test the timeline');
  // The layout stays the same with fewer pixels, and thousands of pictures fit into memory.
  test.use({ deviceScaleFactor: 0.25 });
  test.setTimeout(360_000);

  for (const [width, height] of [[1440, 836], [390, 844], [844, 390]]) {
    test(`nothing jumps, and both directions look the same at ${width}x${height}`, async ({ page }) => {
      await openStill(page, width, height);
      const steps = Math.round(LENGTH * 100);
      const { fast, different } = await page.evaluate(({ width, height, steps }) => {
        const LIMIT = 0.03;
        const { story } = globalThis as StoryWindow;
        // A graphics chip gives a handful of other pixels when it draws the same picture twice.
        const same = (a: Uint8Array, b: Uint8Array) => a.reduce((count, value, i) => count + (Math.abs(value - b[i]) > 24 ? 1 : 0), 0) < 30;
        const visible = ([x, y]: number[]) => x > 0 && x < width && y > 0 && y < height;
        const buttons = () => [...document.querySelectorAll<HTMLElement>('.folds > .fold.on')].map((fold) => {
          const { left, top } = fold.getBoundingClientRect();
          return { name: fold.dataset.name!, at: [left, top] };
        });
        const pictures: Uint8Array[] = [];
        const fast: string[] = [];
        let before = new Map<string, number[]>();
        for (let i = 0; i <= steps; i++) {
          const { parts, picture } = story.inspect(i / 100);
          pictures.push(picture.pixels);
          const now = new Map<string, number[]>([...parts, ...buttons()].map(({ name, at }) => [name, at]));
          for (const [name, [x, y]] of now) {
            const last = before.get(name);
            if (!last || !visible(last) || !visible([x, y])) continue;
            const moved = Math.hypot(x - last[0], y - last[1]) / height;
            if (moved > LIMIT) fast.push(`${name} moves ${(moved * 100).toFixed(1)}% at ${i / 100}`);
          }
          before = now;
        }
        const different: number[] = [];
        for (let i = steps; i >= 0; i--) if (!same(story.inspect(i / 100).picture.pixels, pictures[i])) different.push(i / 100);
        return { fast, different };
      }, { width, height, steps });
      expect(fast).toEqual([]);
      expect(different).toEqual([]);
    });
  }

  for (const [width, height] of [[1440, 836], [390, 844], [844, 390]]) {
    test(`no part pops in or out of sight at ${width}x${height}`, async ({ page }) => {
      await openStill(page, width, height);
      const steps = Math.round(LENGTH * 100);
      const pops = await page.evaluate(({ height, steps }) => {
        const { story } = globalThis as StoryWindow;
        const namesAt = (position: number) => new Set(story.inspect(position).parts.map(({ name }) => name));
        const changed = (a: Set<string>, b: Set<string>) => [...a.symmetricDifference(b)];
        /** The picture without the dot screen, which changes its words at once. */
        const pictureAt = (position: number) => {
          const { width, pixels } = story.inspect(position).picture;
          const { left, right, top, bottom } = document.querySelector('#dock')!.getBoundingClientRect();
          return pixels.map((value, i) => {
            const x = (Math.floor(i / 4) % width) * 4;
            const y = height - Math.floor(i / 4 / width) * 4;
            return x > left - 20 && x < right + 20 && y > top - 20 && y < bottom + 20 ? 0 : value;
          });
        };
        const pops: string[] = [];
        let before = namesAt(0);
        for (let i = 1; i <= steps; i++) {
          const now = namesAt(i / 100);
          for (let from = (i - 1) / 100; changed(before, now).length;) {
            // Closes in on the moment of the first change, where the camera has no time to move.
            let to = i / 100;
            while (to - from > 1e-5) {
              const middle = (from + to) / 2;
              if (changed(before, namesAt(middle)).length) to = middle;
              else from = middle;
            }
            const next = namesAt(to);
            const [a, b] = [pictureAt(from), pictureAt(to)];
            // The soft edges of parts change a little when a part starts to fade. Nobody sees that.
            const different = a.reduce((count, value, k) => count + (Math.abs(value - b[k]) > 40 ? 1 : 0), 0);
            if (different > 30) pops.push(`${changed(before, next).join(', ')} at ${to.toFixed(3)}, ${different} values`);
            before = next;
            from = to;
          }
        }
        return pops;
      }, { height, steps });
      expect(pops).toEqual([]);
    });
  }

  test('each text stands still long enough to read', async ({ page }) => {
    await openStill(page, 390, 844);
    const short = await page.evaluate((stops) => {
      const { story } = globalThis as StoryWindow;
      return stops.flatMap(({ id, texts }) => [...document.querySelectorAll<HTMLElement>(`#${id} .text`)].flatMap((text, i) => {
        const [from, to] = texts[i];
        const still = [];
        for (let at = Math.max(0, from - 0.5); at < to + 0.5; at += 0.02) {
          story.inspect(at);
          if (text.style.opacity === '1') still.push(text.style.transform);
        }
        const long = still.length * 0.02;
        const needed = text.querySelector('.rows') ? 0.6 : 0.4;
        return long >= needed && new Set(still).size === 1 ? [] : [`${id} ${i}: ${long}`];
      }));
    }, stopTimes);
    expect(short).toEqual([]);
  });
});

for (const [width, height] of SIZES) {
  test(`nothing covers a text at any stop at ${width}x${height}`, async ({ page }) => {
    await openStill(page, width, height);
    const moments = stopTimes.flatMap((stop) => [landing(stop), ...stop.texts.flatMap(([from, to]) => [Math.max(0, from), (Math.max(0, from) + to) / 2, to])]);
    const hits: string[] = [];
    const openServer = startOf('experience') + 3.3;
    for (const position of [...moments, openServer]) {
      await goTo(page, position);
      hits.push(...(await page.evaluate((position) => {
        const seen = (element: Element) => {
          const { opacity, visibility, display } = getComputedStyle(element);
          return +opacity > 0.05 && visibility !== 'hidden' && display !== 'none' && element.getClientRects().length > 0;
        };
        const boxes: { name: string; box: DOMRect; words: boolean }[] = [];
        const add = (selector: string, words = false) => {
          for (const element of document.querySelectorAll(selector)) {
            if (seen(element)) boxes.push({ name: `${selector} ${element.textContent!.trim().slice(0, 24)}`, box: element.getBoundingClientRect(), words });
          }
        };
        document.querySelectorAll('.text').forEach((text) => {
          if (!seen(text)) return;
          text.querySelectorAll(':is(h1, h2, h3, p, dt, dd, .links > *, summary)').forEach((element) => {
            if (!element.closest('.in') && seen(element)) boxes.push({ name: element.textContent!.trim().slice(0, 24), box: element.getBoundingClientRect(), words: true });
          });
        });
        add('.bar a', true);
        add('.bar button:not(.open-map)', true);
        add('#dock');
        add('.folds > .fold');
        add('.part-label', true);
        document.querySelectorAll('.pointer').forEach((pointer) => {
          const tag = pointer.querySelector('span')!;
          if (seen(pointer) && seen(tag)) boxes.push({ name: `pointer ${tag.textContent}`, box: tag.getBoundingClientRect(), words: true });
        });
        add('.open-map', true);
        const out = boxes.filter(({ box, words }) => words && (box.left < 0 || box.right > innerWidth + 0.5 || box.top < 0 || box.bottom > innerHeight + 0.5)).map(({ name }) => `${position} outside: ${name}`);
        boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
          const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
          const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
          if (x > 1 && y > 1) out.push(`${position}: ${a.name} / ${b.name}`);
        }));
        return out;
      }, position)));
    }
    expect(hits).toEqual([]);
  });
}

for (const [width, height] of [[1440, 836], [390, 844]]) {
  test(`the keyboard reaches everything in the story at ${width}x${height}`, async ({ page, browserName }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.waitForSelector('.running');
    const all = await page.locator('.bar :is(a, button), .links a, .part-label, .fold > summary, #map a').evaluateAll((list) => list.filter((e) => e.checkVisibility()).map((e, i) => (e.setAttribute('data-n', `${i}`), i)));
    const reached = new Set<number>();
    await page.keyboard.press('Shift');
    for (let i = 0; i < all.length + 10; i++) {
      // Safari needs Option for links unless the reader turned them on.
      await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
      const n = await page.evaluate(() => (document.activeElement as HTMLElement).dataset.n);
      if (n === undefined) continue;
      // The story scrolls to the stop first, and then the text appears.
      await page.waitForFunction(() => {
        const element = document.activeElement!;
        const { outlineStyle, outlineColor } = getComputedStyle(element);
        const { top, bottom, left, right } = element.getBoundingClientRect();
        const holder = element.closest<HTMLElement>('.text, .part-label, .folds > .fold');
        return outlineStyle === 'solid' && outlineColor === 'rgb(255, 138, 76)' && top >= 0 && left >= 0 && bottom <= innerHeight && right <= innerWidth && (!holder || +holder.style.opacity > 0.9);
      }, null, { timeout: 8000 });
      reached.add(Number(n));
    }
    expect(all.filter((n) => !reached.has(n))).toEqual([]);
  });
}

for (const [width, height] of [[320, 568], [390, 844], [844, 390], [820, 1180], [1180, 820], [1440, 836]]) {
  test(`the map is a small panel over its button at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#dental');
    await page.waitForSelector('.running');
    const button = page.getByRole('button', { name: 'Map' });
    await expect(button).toHaveText(/Dental platform/, { timeout: 10_000 });
    await button.focus();
    await page.keyboard.press('Enter');
    const map = (await page.locator('#map').boundingBox())!;
    expect((map.width * map.height) / (width * height)).toBeLessThan(0.45);
    expect(map.y).toBeGreaterThanOrEqual(0);
    expect(map.y + map.height).toBeLessThanOrEqual((await button.boundingBox())!.y);
    expect(await page.locator('#map').evaluate((e) => e.scrollHeight - e.clientHeight)).toBeLessThanOrEqual(0);
    const rows = await page.locator('#map a').evaluateAll((links) => links.map((e) => e.getBoundingClientRect().height));
    expect(Math.max(...rows) - Math.min(...rows), 'a name on two lines').toBeLessThan(1);
    await page.locator('#map').getByRole('link', { name: 'Contact' }).press('Enter');
    await expect(page.locator('#map')).toBeHidden();
    await expect(page).toHaveURL(/#contact$/, { timeout: 10_000 });
  });
}

test('the address follows the story, and the back button leaves the site', async ({ page }) => {
  await page.goto('about:blank');
  await page.goto('/#experience');
  await page.waitForSelector('.running');
  await page.locator('#map a[href="#dental"]').dispatchEvent('click');
  await expect(page).toHaveURL(/#dental$/);
  await expect(page.getByRole('heading', { name: 'One sign-in for 100,000+ users' })).toBeInViewport();
  await expect(page.locator('#map a[href="#dental"]')).toHaveAttribute('aria-current', 'location');
  await page.locator('#map a[href="#contact"]').dispatchEvent('click');
  await expect(page).toHaveURL(/#contact$/, { timeout: 10_000 });
  await page.goBack();
  expect(page.url()).toBe('about:blank');
});

for (const [width, height] of [[320, 568], [390, 844], [1440, 836]]) {
  test(`a name on the open server leads to its stop, and back returns at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#experience');
    await page.waitForSelector('.running');
    const open = startOf('experience') + 3.4;
    for (const { name, stop } of LABELS) {
      await page.evaluate((at) => scrollTo({ top: at * document.querySelector<HTMLElement>('#stage')!.offsetHeight, behavior: 'instant' }), open);
      const label = page.locator('.part-label', { hasText: name });
      await expect(label).toHaveCSS('opacity', '1');
      const before = await page.evaluate(() => scrollY);
      // A real click, so another name or window over this one fails the test. The parts never hang quite still.
      const { x, y, width, height } = (await label.boundingBox())!;
      await page.mouse.click(x + width / 2, y + height / 2);
      await expect(page).toHaveURL(new RegExp(`#${stop}$`));
      await expect(page.locator(`#${stop} .text`).first()).toHaveCSS('opacity', '1', { timeout: 10_000 });
      await page.goBack();
      await expect(label).toHaveCSS('opacity', '1', { timeout: 10_000 });
      await expect.poll(async () => Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThan(20);
      await expect(page).toHaveURL(/#experience$/);
    }
    await page.evaluate(() => (location.hash = '#dental'));
    await expect(page.locator('#dental .text').first()).toHaveCSS('opacity', '1', { timeout: 10_000 });
  });
}

for (const [width, height] of [[390, 844], [1440, 836]]) {
  test(`a jump keeps the plug under its screen at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#experience');
    await page.waitForSelector('.running');
    for (const stop of ['dental', 'experience', 'contact', 'dental']) {
      await page.locator(`#map a[href="#${stop}"]`).dispatchEvent('click');
      const far = await page.evaluate((stop) => new Promise<string[]>((done) => {
        const lead = document.querySelector<SVGElement>('#lead')!;
        const far: string[] = [];
        let still = 0;
        const look = () => {
          const plug = lead.querySelector('g')!.getBoundingClientRect();
          const screen = document.querySelector('#dock')!.getBoundingClientRect();
          if (+lead.style.opacity > 0 && (plug.left < screen.left - 20 || plug.right > screen.right + 20 || plug.top > screen.bottom + screen.height)) far.push(`${plug.left} ${plug.top}`);
          still = location.hash === `#${stop}` && +document.querySelector<HTMLElement>(`#${stop} .text`)!.style.opacity === 1 ? still + 1 : 0;
          if (still > 60) done(far);
          else requestAnimationFrame(look);
        };
        // The first moments still belong to the place the jump leaves.
        setTimeout(look, 300);
      }), stop);
      expect(far).toEqual([]);
    }
  });
}

test('the helpers come out of the light, get their names at work and go home again', async ({ page }) => {
  // No helper works at this stop.
  await page.goto('/#contact');
  await page.waitForSelector('.running');
  /** The steps of the first helper after a scroll, without repeats: hidden, small on the way, or at work with a name. */
  const watch = (at: number, until: string) => page.evaluate(({ at, until }) => new Promise<string[]>((done) => {
    const helper = document.querySelector<HTMLElement>('.pointer')!;
    const steps: string[] = [];
    const look = () => {
      const step = +helper.style.opacity === 0 ? 'hidden' : helper.classList.contains('arrived') ? 'at work' : 'on the way';
      if (steps.at(-1) !== step) steps.push(step);
      if (steps.length > 1 && step === until) done(steps);
      else requestAnimationFrame(look);
    };
    look();
    scrollTo({ top: at * document.querySelector<HTMLElement>('#stage')!.offsetHeight, behavior: 'instant' });
  }), { at, until });
  const screws = startOf('experience') + 1.15;
  expect(await watch(screws, 'at work')).toEqual(['hidden', 'on the way', 'at work']);
  await expect(page.locator('.pointer.arrived')).toHaveCount(4);
  expect(await watch(screws + 0.8, 'hidden')).toEqual(['at work', 'on the way', 'hidden']);
});

test('a window opens from a part, closes three ways and gives the focus back', async ({ page }) => {
  await page.goto('/#dental');
  await page.waitForSelector('.running');
  const button = page.locator('summary', { hasText: 'Legacy migration' });
  const dialog = page.getByRole('dialog', { name: 'Legacy migration' });
  const closes = [
    () => dialog.getByRole('button', { name: words.close }).click(),
    () => page.keyboard.press('Escape'),
    () => page.mouse.click(5, 400),
  ];
  for (const close of closes) {
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(dialog.getByText('The move prepared the platform for Azure.')).toBeVisible();
    await close();
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  }
  await expect(page.locator('#dental .folds .in')).toHaveCount(2);
});

test('every window from the bid platform to the projects opens and closes', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('.running');
  const windows = stopTimes.filter(({ id }) => ['bid', 'assistant', 'invoices', 'careerops', 'reonsight', 'expensexpert'].includes(id)).flatMap(({ id, points }) => Object.keys(points).map((name) => [id, name]));
  expect(windows).toHaveLength(11);
  for (const [stop, name] of windows) {
    const button = page.locator(`#${stop} .fold[data-name="${name}"] > summary`);
    await button.focus();
    await expect(page.locator(`#${stop} .fold.on[data-name="${name}"]`)).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(page.locator('#window')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#window')).toBeHidden();
    await expect(button).toBeFocused();
  }
});

test('the full job list opens from its button and from the screen', async ({ page }) => {
  await page.goto('/#experience');
  await page.waitForSelector('.running');
  const dialog = page.getByRole('dialog', { name: 'All my jobs' });
  const before = await page.evaluate(() => scrollY);
  for (const button of ['#experience summary >> nth=0', '#dock']) {
    // The screen never hangs quite still, so the test clicks it without waiting for that.
    await page.locator(button).click({ force: true });
    await expect(dialog.getByText('Senior Software Engineer (Backend)')).toBeVisible();
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => scrollY)).toBe(before);
  }
});

test('the header button switches to the plain page and back, and the choice lasts', async ({ page }) => {
  await page.goto('/#dental');
  await page.waitForSelector('.running');
  await page.getByRole('button', { name: words.plain }).click();
  await expect(page.getByRole('heading', { name: 'One sign-in for 100,000+ users' })).toBeInViewport();
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/story/);
  await expect(page.locator('#start img')).toBeAttached();
  // Playwright's own click would scroll the page first.
  await page.locator('#dental').evaluate((stop) => stop.scrollIntoView());
  await page.getByRole('button', { name: words.name, exact: true }).dispatchEvent('click');
  await expect(page.locator('html')).toHaveClass(/running/);
  await expect(page.locator('#here')).toHaveText('Dental platform');
  // Back at the same stop, the map still knows where it is.
  await page.getByRole('button', { name: words.plain }).click();
  await page.getByRole('button', { name: words.name, exact: true }).dispatchEvent('click');
  await expect(page.locator('#here')).toHaveText('Dental platform');
  await expect(page.locator('#map a[href="#dental"]')).toHaveAttribute('aria-current', 'location');
});

test('a click that asks for a new tab does not move the story', async ({ page }) => {
  await page.goto('/#careerops');
  await page.waitForSelector('.running');
  const before = await page.evaluate(() => scrollY);
  const kept = await page.locator('#map a[href="#dental"]').evaluate((link) => {
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true, ctrlKey: true });
    // The browser's own answer, a new tab, would only disturb the test.
    let ours = false;
    addEventListener('click', (event) => { ours = event.defaultPrevented; event.preventDefault(); }, { once: true });
    link.dispatchEvent(click);
    return !ours;
  });
  expect(kept).toBe(true);
  expect(await page.evaluate(() => scrollY)).toBe(before);
});

test('a button on a part opens its window even with a key held down', async ({ page }) => {
  await page.goto('/#dental');
  await page.waitForSelector('.running');
  await page.locator('#dental .fold.on summary').first().click({ modifiers: ['Shift'] });
  await expect(page.locator('#window')).toBeVisible();
  await expect(page.locator('#dental .fold[open]')).toHaveCount(0);
});

test('the terminal shows on every load for a second, and any key skips it', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/boot/);
  await page.keyboard.press('a');
  await expect(page.locator('html')).toHaveClass(/running/);
  // The text shows at once after a skip and does not wait for the opening.
  expect(await page.locator('#start .text').evaluate((text) => new Promise((done) => requestAnimationFrame(() => done(getComputedStyle(text).opacity))))).toBe('1');
  await page.addInitScript(() => new MutationObserver((_, observer) => {
    if (!document.documentElement.classList.contains('running')) return;
    document.documentElement.dataset.ready = `${performance.now()}`;
    observer.disconnect();
  }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] }));
  for (const address of ['/', '/#dental']) {
    await page.goto(address);
    await page.reload({ waitUntil: 'commit' });
    await expect(page.locator('html')).toHaveClass(/boot/);
    await expect(page.locator('html')).toHaveClass(/running/);
    expect(Number(await page.locator('html').getAttribute('data-ready'))).toBeGreaterThan(1000);
  }
  await expect(page.getByRole('heading', { name: 'One sign-in for 100,000+ users' })).toBeInViewport();
});

test('when the scene does not load, the plain page appears after six seconds at the latest', async ({ page }) => {
  await page.route('**/story.*.js', () => {});
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('html')).not.toHaveClass(/story/, { timeout: 7000 });
  await expect(page.getByRole('link', { name: 'Email me' }).first()).toBeInViewport();
});

test('a browser without WebGL gets the plain page', async ({ page }) => {
  await page.addInitScript(() => (HTMLCanvasElement.prototype.getContext = () => null));
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/story/);
  await expect(page.locator('#mode')).toBeHidden();
});

test('the first visit stays under 300 KB, and its code and styles under 65 KB', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'the same files in every browser');
  // Gzip is a little larger than the Brotli the host sends, so this errs on the safe side.
  const zip = async (body: Uint8Array<ArrayBuffer>) => (await new Response(new Blob([body]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()).byteLength;
  const files: Promise<{ url: string; size: number }>[] = [];
  page.on('response', (r) => files.push(r.body().then(async (body) => ({ url: r.url(), size: await zip(new Uint8Array(body)) }))));
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForSelector('.running');
  const sum = (list: { size: number }[]) => list.reduce((total, { size }) => total + size, 0);
  const loaded = await Promise.all(files);
  const [bytes, code] = [sum(loaded), sum(loaded.filter(({ url }) => /\.(js|css)$/.test(url)))];
  test.info().annotations.push({ type: 'first visit', description: `${bytes} bytes, code and styles ${code}` });
  expect(bytes).toBeGreaterThan(80_000);
  expect(bytes).toBeLessThan(300_000);
  expect(code).toBeLessThan(65_000);
});

test('the plain page takes over when the graphics chip drops the scene', async ({ page }) => {
  await page.goto('/#dental');
  await page.waitForSelector('.running');
  await page.locator('#scene').evaluate((canvas: HTMLCanvasElement) => canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext());
  await expect(page.locator('html')).not.toHaveClass(/story/);
  await expect(page.getByRole('heading', { name: 'One sign-in for 100,000+ users' })).toBeInViewport();
  await expect(page.getByRole('button', { name: words.name, exact: true })).toBeHidden();
});

for (const [width, height] of [[1440, 836], [390, 844], [844, 390]]) {
  test(`the orange pointer waits on the email button at ${width}x${height}`, async ({ page }) => {
    await openStill(page, width, height);
    await goTo(page, LENGTH);
    const email = (await page.locator('#contact .links > *').first().boundingBox())!;
    const [x, y] = await page.locator('.pointer.erfanul').evaluate((pointer) => {
      const { e, f } = new DOMMatrix(getComputedStyle(pointer).transform);
      return [e, f];
    });
    expect(x).toBeGreaterThan(email.x);
    expect(x).toBeLessThan(email.x + email.width);
    expect(y).toBeGreaterThan(email.y);
    expect(y).toBeLessThan(email.y + email.height);
  });
}

test('the terminal at Contact types its lines one letter after another', () => {
  const [first, second] = HELLO;
  const ends = (done: number[]) => typedHello(done)[2];
  expect(ends([0, 0, 0])).toBeLessThan(ends([0.5, 0, 0]));
  expect(ends([1 / first.words.length, 0, 0])).toBe(ends([1.9 / first.words.length, 0, 0]));
  expect(typedHello([1, 0, 0])[0]).toBeGreaterThan(typedHello([0.99, 0, 0])[1] - 0.001);
  expect(ends([1, 1 / second.words.length, 0])).toBeGreaterThan(ends([1, 0, 0]));
  expect(typedHello([1, 1, 1])).toEqual([1, 1, 1]);
});

test('the screen fills one bar for each message and never blinks between two moves', () => {
  const steps = (from: number, to: number) => Array.from({ length: Math.round((to - from) * 100) }, (_, i) => messageAt(from + i / 100));
  const dental = startOf('dental');
  // The card and its cooler come out under one message.
  const out = steps(dental + 0.06, dental + 1.34);
  expect(new Set(out.map((message) => message?.says[1]))).toEqual(new Set(['TAKING OUT ITS PART']));
  out.forEach((message, i) => i && expect(message!.done).toBeGreaterThan(out[i - 1]!.done));
  expect(messageAt(dental + 2)).toBeUndefined();
  const invoices = startOf('invoices');
  for (const [from, to] of [[startOf('experience') + 0.06, startOf('experience') + 2.54], [startOf('assistant') + 4.7, startOf('closing') + 2.09], [invoices + 0.06, invoices + 0.84], [invoices + 2.86, invoices + 3.64]]) {
    expect(steps(from, to)).not.toContain(undefined);
  }
});

test('four helpers read documents, and all wait while the AI service is down', () => {
  const bid = startOf('bid');
  const states = (time: number, seconds: number) => pointersAt(bid + time, seconds).map(({ state }) => state);
  for (let seconds = 0; seconds < 10; seconds += 0.1) {
    expect(states(2.2, seconds)).toEqual(['failed', 'waiting', 'waiting', 'waiting']);
    for (const time of [1.2, 2.9]) {
      expect(states(time, seconds)).toHaveLength(4);
      expect(states(time, seconds).filter((state) => state === 'working').length).toBeGreaterThanOrEqual(3);
      expect(states(time, seconds)).not.toContain('failed');
    }
  }
});

test('all four helpers check invoices, and one of the eight invoices is refused', () => {
  const verdicts = new Map<string, boolean>();
  for (let seconds = 0; seconds < ROUND; seconds += 0.1) {
    expect(new Set(HELPERS.map((customer) => invoiceAt(customer, seconds).step)).size).toBe(4);
    for (const customer of HELPERS) {
      const { verdict, refused } = invoiceAt(customer, seconds);
      if (verdict === 1) verdicts.set(`${customer} ${refused}`, refused);
    }
  }
  expect([...verdicts.values()].filter(Boolean)).toHaveLength(1);
  expect(verdicts.size).toBe(5);
});

test('no document changes its size at once when the queue stops or goes on', () => {
  const models = new Map([['page', {} as Model]]);
  const sizes = (time: number, seconds: number) => new Map(setStage({ position: startOf('bid') + time, seconds, tug: 0 }, models).items.map(({ name, scale = 0 }) => [name, scale]));
  for (let seconds = 0; seconds < 10; seconds += 0.1) {
    for (let time = 1.8; time < 2.85; time += 0.002) {
      const [before, after] = [sizes(time, seconds), sizes(time + 0.002, seconds)];
      for (const name of new Set([...before.keys(), ...after.keys()])) {
        const change = Math.abs((after.get(name) ?? 0) - (before.get(name) ?? 0));
        if (change > 0.1) throw new Error(`${name} changes by ${change.toFixed(2)} at ${time.toFixed(3)}, second ${seconds.toFixed(1)}`);
      }
    }
  }
});

test('the names on the open server say the same as their stops', () => {
  for (const { stop, name, when } of LABELS) {
    const { label } = stops.find(({ id }) => id === stop)!;
    for (const word of `${name} ${when}`.split(/,? /)) expect(label, `${name}, ${when}`).toContain(word);
  }
});

test('the terminal on the laptop lists the systems of the story', () => {
  const jobs = stops.filter(({ parent }) => parent === 'experience').map(({ name }) => name.toLowerCase());
  expect(ANSWER.systems.map((system) => system.toLowerCase())).toEqual(jobs);
});

test('the patch panel has the rows of the Skills list, and each row gets its own two cords and its turn', () => {
  const { rows } = stops.find(({ id }) => id === 'skills')!;
  expect(SKILL_ROWS).toEqual(rows!.map(([name]) => name));
  PANEL_LABELS.forEach((label, row) => expect(SKILL_ROWS[row].toUpperCase()).toContain(label));
  expect(new Set(SKILL_ROWS.flatMap((_, row) => cordsOf(row))).size).toBe(14);
  const turns = Array.from({ length: Math.round(skills.length * 100) }, (_, i) => rowAt(i / 100)).filter((row) => row !== null);
  expect([...new Set(turns)]).toEqual(SKILL_ROWS.map((_, row) => row));
});

test('the line around the map button grows with the story, and the open map shows the same', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForSelector('.running');
  const goTo = (share: number) => page.evaluate((share) => scrollTo({ top: share * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }), share);
  const ring = () => page.locator('.ring rect').evaluate((e: SVGRectElement) => parseFloat(e.style.strokeDasharray));
  const passed = () => page.locator('#map a').evaluateAll((links) => links.map((link) => Number((link as HTMLElement).style.getPropertyValue('--passed'))));
  await expect.poll(ring).toBe(0);
  await goTo(0.5);
  await expect.poll(ring).toBeCloseTo(0.5, 2);
  // Full up to the stop of now, empty after it.
  const half = await passed();
  const now = half.findIndex((part) => part < 1);
  expect(now).toBeGreaterThan(0);
  expect(half.slice(now + 1).every((part) => part === 0)).toBe(true);
  await expect(page.locator('#map a').nth(now)).toHaveAttribute('aria-current', 'location');
  await goTo(1);
  await expect.poll(ring).toBe(1);
  await expect.poll(async () => new Set(await passed())).toEqual(new Set([1]));
});
