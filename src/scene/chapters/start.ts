import type { Chapter } from './chapter';

const QUESTION_FROM = 0.45;

export const start: Chapter = {
  id: 'start',
  length: 1.5,
  texts: [[-1, 0.85]],
  camera: [
    { time: 0, target: [0, 6.7, 10], turn: -0.56, pitch: 0.13, reach: 44, shift: 0.2, upright: { reach: 1.75, lift: -0.4 } },
    { time: 0.8, target: [0, 7.7, 14], turn: -0.44, pitch: 0.11, reach: 42, shift: 0.18, upright: { reach: 1.8, lift: -0.3 } },
  ],
  light: [[0, 'port'], [1.5, 'port']],
  screen(screen, time, seconds) {
    if (time < QUESTION_FROM) return screen.nameplate();
    screen.say('WHAT HAVE YOU BUILT?', 8, { hot: true });
    screen.dotted(32, 6, 122, 3);
    screen.fill(122 - ((seconds * 60) % 116), 30, 6, 5, { hot: true });
    screen.say('YOUR QUESTION', 55, { level: 0.75 });
  },
};
