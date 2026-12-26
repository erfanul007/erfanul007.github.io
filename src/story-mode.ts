import { story as words } from './content';
import type { Story } from './scene/story';

// The classes `story` and `boot` are first set by the script in the head, before anything is drawn.

/** Milliseconds. A quick reload would only flash the terminal, so it stays long enough to be read. */
const TERMINAL_SHOWS = 1000;
const TERMINAL_STAYS = 6000;
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('#mode')!;
const offer = document.querySelector<HTMLElement>('#offer')!;
const still = new URLSearchParams(location.search).has('still');
const linked = location.hash.slice(1);

let story: Story | null = null;
let skipped = still;
/** When the visitor could first see the terminal. */
let started = 0;
const wanted = () => root.classList.contains('story');

function rememberPlain(on: boolean) {
  try {
    if (on) sessionStorage.setItem('plain', '1');
    else sessionStorage.removeItem('plain');
  } catch {
    // Without storage the choice lasts until the page is closed.
  }
}

/** The stop a reader of the plain page is at: the last one above a line in the window. The line moves down at the end of the page, so the short last stops get their turn. */
function stopInView() {
  const left = root.scrollHeight - innerHeight - scrollY;
  const line = Math.max(innerHeight / 3, innerHeight - left);
  return [...document.querySelectorAll('main > section')].findLast((stop) => stop.getBoundingClientRect().top < line)?.id;
}

/** The map beside the plain page shows where the reader is. The story marks its own place. */
function markStop() {
  if (wanted()) return;
  const hash = `#${stopInView()}`;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('#map a')) link.ariaCurrent = link.hash === hash ? 'location' : null;
}

function showStory(stop?: string) {
  root.classList.add('story', 'running');
  root.classList.remove('boot');
  button.textContent = words.plain;
  story!.enter({ stop, openingPlayed: skipped || stop !== undefined });
}

function showPlain() {
  // Before its first frame the story has no stop yet, and the reader still wants the one in the link.
  const stop = (root.classList.contains('running') && story!.leave()) || (wanted() && linked);
  root.classList.remove('story', 'boot', 'running');
  offer.hidden = true;
  button.textContent = words.name;
  button.hidden = !story;
  if (stop) document.getElementById(stop)?.scrollIntoView();
  markStop();
}

function giveUp() {
  showPlain();
  story = null;
  button.hidden = true;
}

/** Shows the story at once if it can be drawn by now. Otherwise the loading hurries. */
function skip() {
  skipped = true;
  if (root.classList.contains('running')) story!.finishOpening();
  else if (story && wanted()) showStory(linked || undefined);
}

/** The terminal of a tab that is seen goes away in any case, to the story if it can be drawn by now. */
function endTerminal() {
  if (!wanted() || root.classList.contains('running')) return;
  // Nothing loads in a tab that nobody looks at, so its time starts again when it is seen.
  if (document.hidden) return document.addEventListener('visibilitychange', () => setTimeout(endTerminal, TERMINAL_STAYS), { once: true });
  skip();
  if (!root.classList.contains('running')) showPlain();
}

async function load() {
  const { Story } = await import('./scene/story');
  const opened = new Story({
    invitation: words.invitation,
    still,
    onTooSlow: () => (offer.hidden = false),
    onLost: giveUp,
  });
  const hurry = () => skipped;
  await opened.loading.prepare(hurry);
  story = opened;
  button.hidden = false;
  // After a skip the first picture is enough, and the parts follow while it stands.
  const early = skipped && wanted();
  if (early && !still) showStory(linked || undefined);
  await opened.loading.build(hurry);
  if (!skipped) await new Promise((done) => setTimeout(done, started + TERMINAL_SHOWS - performance.now()));
  if (wanted() && !root.classList.contains('running')) showStory(linked || undefined);
  if (still) Object.assign(window, { story });
}

button.addEventListener('click', () => {
  const toPlain = wanted();
  rememberPlain(toPlain);
  if (toPlain) showPlain();
  else showStory(stopInView());
});
offer.addEventListener('click', ({ target }) => {
  const pressed = (target as Element).closest('button');
  if (!pressed) return;
  offer.hidden = true;
  if (pressed.matches('.close')) return;
  rememberPlain(true);
  showPlain();
});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ({ matches }) => matches && wanted() && showPlain());

// A click, not the press before it, so the same press never lands on the story it brings up.
for (const type of ['click', 'keydown', 'wheel', 'touchmove']) addEventListener(type, skip, { once: true, passive: true });
if (wanted()) {
  button.textContent = words.plain;
  button.hidden = false;
}
addEventListener('scroll', markStop, { passive: true });
// Firefox leaves a focused button half under the header of the plain page.
document.querySelector('main')!.addEventListener('focusin', ({ target }) => {
  const element = target as Element;
  if (!wanted() && element.matches(':focus-visible')) element.scrollIntoView({ block: 'nearest' });
});
markStop();
// The first frame waits until the tab is seen, so a link opened in the background still gets its terminal.
requestAnimationFrame(() => {
  started = performance.now();
  if (wanted() && !still) setTimeout(endTerminal, TERMINAL_STAYS);
  setTimeout(() => load().catch((error) => {
    console.error(error);
    giveUp();
  }));
});
