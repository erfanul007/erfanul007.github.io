import { expect, test, type Page } from '@playwright/test';
import * as content from '../src/content';
import { SIZES } from './sizes';

// The plain page. A visitor with reduced motion starts on it.
test.use({ contextOptions: { reducedMotion: 'reduce' } });

const flat = (text: string) => text.replace(/\s+/g, ' ').trim();

/** Every text in the content file, except addresses and ids. */
function words(value: unknown, key = ''): string[] {
  if (typeof value === 'string') return ['href', 'id', 'parent', 'url', 'email', 'alt'].includes(key) ? [] : [flat(value)];
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => words(v, Array.isArray(value) ? key : k));
  return [];
}
const openAll = (page: Page) => page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every word of the content file is in the page, at its own stop', async ({ page, request }) => {
    const { site, notFound, mapName, start, stops, jobs, skills, projects } = content;
    const text = (html: string) => flat(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '\n').replace(/&#39;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&amp;/g, '&'));
    const home = await (await request.get('/')).text();
    const missing = (list: string[], html: string) => list.filter((w) => !text(html).includes(w));
    await page.goto('/');
    const at = async (id: string, list: unknown[]) => expect(missing(words(list), await page.locator(`#${id}`).innerHTML()), id).toEqual([]);
    expect(missing([site.shortName, mapName], home)).toEqual([]);
    await at('start', [site.name, `${site.role} (${site.focus})`, start]);
    for (const { name, ...stop } of stops) {
      await at(stop.id, [stop]);
      await at('map', [name]);
    }
    await at('experience', [jobs]);
    await at('skills', [skills]);
    await at('projects', [projects]);
    const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(person).toMatchObject({ '@type': 'Person', name: site.name, jobTitle: site.role, url: `${site.url}/`, address: { addressLocality: 'Berlin' }, sameAs: site.profiles });
    await expect(page).toHaveTitle(site.title);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', site.description);
    const lost = await request.get('/no-such-page');
    expect(lost.status()).toBe(404);
    expect(missing(words(notFound), await lost.text())).toEqual([]);
  });

  test('the system design page holds all its words and leads back to its stop', async ({ page }) => {
    const { path, title, ...rest } = content.systemDesign;
    await page.goto('/');
    await page.locator('#careerops').getByRole('link', { name: 'System design' }).click();
    await expect(page).toHaveURL(path);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', content.site.url + path);
    const text = flat(await page.locator('main').innerText());
    const { description, ...shown } = rest;
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', description);
    expect(words(shown).filter((w) => !text.includes(w))).toEqual([]);
    await page.getByRole('link', { name: 'Back to the portfolio' }).click();
    await expect(page.locator('#careerops')).toBeInViewport();
  });

  test('the full lists, the windows and the map work', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('summary', { hasText: 'Access control' }).click();
    await expect(page.getByText('users could open patient records')).toBeVisible();
    await page.getByRole('button', { name: 'Map' }).click();
    await expect(page.locator('#map')).toBeVisible();
  });
});

test('the system diagram plays, and its button stops it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(content.systemDesign.path);
  const drawing = page.locator('.system svg.across');
  const paused = () => drawing.evaluate((svg: SVGSVGElement) => svg.animationsPaused());
  expect(await paused()).toBe(false);
  await expect(drawing).toHaveAccessibleName(/^Diagram of the system/);
  await expect(page.locator('.system li.on')).toHaveCount(1);
  const width = (selector: string) => page.locator(selector).evaluate((element) => Math.round(element.getBoundingClientRect().width));
  expect(await width('.system svg.across')).toBe(await width('.system'));
  await page.getByRole('button', { name: 'Pause' }).click();
  expect(await paused()).toBe(true);
  await page.getByRole('button', { name: 'Play' }).click();
  expect(await paused()).toBe(false);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.system .step')).toBeVisible();
  await expect(page.locator('.system .step')).toHaveText(/^[1-7]\. /);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.system .step')).toBeHidden();
  await expect(page.locator('.system button')).toBeHidden();
  await expect(page.locator('.system .now').first()).toBeHidden();
});

for (const id of ['experience', 'projects', 'skills', 'education', 'contact']) {
  test(`the old address /${id} leads to its stop`, async ({ page }) => {
    await page.goto(`/${id}`);
    await page.waitForURL(`/#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  });
}

test('every link inside the page has a target, and a link to a full list opens it', async ({ page }) => {
  await page.goto('/');
  const dead = await page.locator('a[href^="#"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')!).filter((h) => !document.getElementById(h.slice(1))));
  expect(dead).toEqual([]);
  await page.locator('#reonsight').getByRole('link', { name: 'All projects' }).click();
  await expect(page.locator('#all-projects')).toBeVisible();
  await expect(page.locator('#all-projects')).toBeInViewport();
});

for (const path of ['/', content.systemDesign.path]) for (const [width, height] of SIZES) {
  test(`no text overlaps or leaves the window on ${path} at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(path);
    await openAll(page);
    await page.evaluate(() => document.fonts.ready);
    const hits = await page.evaluate(() => {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const boxes: { text: string; r: DOMRect }[] = [];
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const parent = n.parentElement!;
        if (!n.textContent!.trim() || parent.closest('script, style') || !parent.checkVisibility()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        for (const r of range.getClientRects()) if (r.width > 1) boxes.push({ text: n.textContent!.trim().slice(0, 30), r });
      }
      const out = boxes.filter(({ r }) => r.left < 0 || r.right > innerWidth).map((b) => `outside: ${b.text}`);
      // Line boxes of one paragraph touch, so two pixels are allowed.
      boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
        const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (x > 2 && y > 2 + (a.text === b.text ? 4 : 0)) out.push(`${a.text} / ${b.text}`);
      }));
      return out;
    });
    expect(hits).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    if (path !== '/') return;
    // At each stop the header leaves the title free.
    const covered = await page.evaluate((ids) => ids.filter((id) => {
      const stop = document.getElementById(id)!;
      stop.scrollIntoView();
      return stop.querySelector('h2, h3')!.getBoundingClientRect().top < document.querySelector('.bar')!.getBoundingClientRect().bottom;
    }), content.stops.map((s) => s.id));
    expect(covered).toEqual([]);
  });
}

for (const [width, height] of [[1440, 836], [390, 844]]) {
  test(`the keyboard reaches everything and shows where it is at ${width}x${height}`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await openAll(page);
    const all = await page.locator('a, button, summary').evaluateAll((list) => list.filter((e) => e.checkVisibility()).map((e, i) => (e.setAttribute('data-n', String(i)), i)));
    const seen = new Set<number>();
    for (let i = 0; i < all.length + 5; i++) {
      // Safari needs Option for links unless the reader turned them on.
      await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
      const now = await page.evaluate(() => {
        const e = document.activeElement as HTMLElement, r = e.getBoundingClientRect(), css = getComputedStyle(e);
        const bar = e.closest('.bar') ? 0 : document.querySelector('.bar')!.getBoundingClientRect().bottom;
        return { n: e.dataset.n, clear: css.outlineStyle === 'solid' && css.outlineColor === 'rgb(255, 138, 76)' && parseFloat(css.outlineWidth) >= 2 && r.top >= bar && r.top < innerHeight, text: e.textContent };
      });
      if (now.n === undefined) continue;
      expect(now.clear, now.text ?? '').toBe(true);
      seen.add(Number(now.n));
    }
    expect(all.filter((n) => !seen.has(n))).toEqual([]);
  });
}

test('enlarged text does not leave a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await openAll(page);
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('the phone map closes after a choice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Map' }).click();
  await page.locator('#map').getByRole('link', { name: 'Skills' }).click();
  await expect(page.locator('#map')).toBeHidden();
  await expect(page.getByRole('heading', { name: 'What I use, and where I used it' })).toBeInViewport();
});

test('links to other sites and the resume open in a new tab, and no other link does', async ({ page }) => {
  await page.goto('/');
  const wrong = await page.locator('a').evaluateAll((all) => (all as HTMLAnchorElement[])
    .filter((a) => (a.protocol.startsWith('http') && a.origin !== location.origin || a.pathname.endsWith('.pdf')) !== (a.target === '_blank'))
    .map((a) => a.href));
  expect(wrong).toEqual([]);
});

for (const [width, height] of [[390, 844], [320, 568], [844, 390]]) {
  test(`the open map shows every entry and leaves room for the page at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#awards');
    await page.getByRole('button', { name: 'Map' }).click();
    for (const { id } of content.stops) await expect(page.locator(`#map a[href="#${id}"]`)).toBeInViewport({ ratio: 0.95 });
    const share = await page.locator('#map').evaluate((e: HTMLElement) => (e.offsetWidth * e.offsetHeight) / (innerWidth * innerHeight));
    expect(share).toBeLessThan(0.6);
  });
}
