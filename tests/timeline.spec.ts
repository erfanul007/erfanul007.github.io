import { expect, test } from '@playwright/test';
import { stops } from '../src/content';
import { HELPERS } from '../src/scene/chapters/chapter';
import { LABELS } from '../src/scene/chapters/experience';
import { invoiceAt, ROUND } from '../src/scene/chapters/invoices';
import { rowAt, SKILL_ROWS, skills } from '../src/scene/chapters/skills';
import { ANSWER, HELLO, typedHello } from '../src/scene/pages';
import { cordsOf, PANEL_LABELS } from '../src/scene/parts/patch';
import type { Model } from '../src/scene/renderer';
import { setStage } from '../src/scene/stage';
import { messageAt, pointersAt, startOf } from '../src/scene/timeline';

// The rules of the story that need no browser.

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
