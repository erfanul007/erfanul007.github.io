import { story as words } from './content';
import type { Story } from './scene/story';

// The classes `story` and `boot` are first set by the script in the head, before anything is drawn.

/** Milliseconds. A quick reload would only flash the terminal, so it stays long enough to be read. */
const TERMINAL_SHOWS = 1000;
const TERMINAL_STAYS = 6000;
const started = performance.now();
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('#mode')!;
const offer = document.querySelector<HTMLElement>('#offer')!;
const still = new URLSearchParams(location.search).has('still');
const linked = location.hash.slice(1);

let story: Story | null = null;
let skipped = still;
const wanted = () => root.classList.contains('story');

function remember(key: string, on: boolean) {
  try {
    if (on) sessionStorage.setItem(key, '1');
    else sessionStorage.removeItem(key);
  } catch {
    // Without storage the choice lasts until the page is closed.
  }
}

/** The stop a reader of the plain page is at. */
const stopInView = () => [...document.querySelectorAll('main > section')].findLast((stop) => stop.getBoundingClientRect().top < innerHeight / 2)?.id;

function showStory(stop?: string) {
  root.classList.add('story', 'running');
  root.classList.remove('boot');
  button.textContent = words.plain;
  story!.enter({ stop, openingPlayed: skipped || stop !== undefined });
}

function showPlain() {
  const stop = root.classList.contains('running') ? story!.leave() : '';
  root.classList.remove('story', 'boot', 'running');
  offer.hidden = true;
  button.textContent = words.name;
  button.hidden = !story;
  if (stop) document.getElementById(stop)!.scrollIntoView();
}

function giveUp() {
  showPlain();
  story = null;
  button.hidden = true;
}

function skip() {
  skipped = true;
  if (root.classList.contains('running')) story!.finishOpening();
}

/** The terminal goes away in any case, to the story if it can be drawn by now. */
function endTerminal() {
  if (!wanted() || root.classList.contains('running')) return;
  skip();
  if (story) showStory();
  else showPlain();
}

async function load() {
  const { Story } = await import('./scene/story');
  const loading = new Story({
    invitation: words.invitation,
    still,
    onTooSlow: () => (offer.hidden = false),
    onLost: giveUp,
  });
  const hurry = () => skipped;
  await loading.prepare(hurry);
  story = loading;
  button.hidden = false;
  // After a skip the first picture is enough, and the parts follow while it stands.
  const early = skipped && wanted();
  if (early && !still) showStory(linked || undefined);
  await loading.build(hurry);
  if (!skipped) await new Promise((done) => setTimeout(done, started + TERMINAL_SHOWS - performance.now()));
  if (wanted() && !root.classList.contains('running')) showStory(linked || undefined);
  if (still) Object.assign(window, { story });
}

button.addEventListener('click', () => {
  const toPlain = wanted();
  remember('plain', toPlain);
  if (toPlain) showPlain();
  else showStory(stopInView());
});
offer.addEventListener('click', ({ target }) => {
  if (!(target as Element).closest('button')) return;
  remember('plain', true);
  showPlain();
});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ({ matches }) => matches && wanted() && showPlain());

for (const type of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(type, skip, { once: true, passive: true });
if (wanted()) {
  button.textContent = words.plain;
  button.hidden = false;
  if (!still) setTimeout(endTerminal, TERMINAL_STAYS);
}
requestAnimationFrame(() => setTimeout(() => load().catch((error) => {
  console.error(error);
  giveUp();
})));
