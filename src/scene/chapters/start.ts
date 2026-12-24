import type { Chapter } from './chapter';

const QUESTION_FROM = 0.45;

export const start: Chapter = {
  id: 'start',
  length: 1.5,
  texts: [[-1, 0.85]],
  camera: [
    [0, 0, 6.7, 10, -0.56, 0.13, 44, 0.2, 1.75, -0.4],
    [0.8, 0, 7.7, 14, -0.44, 0.11, 42, 0.18, 1.8, -0.3],
  ],
  light: [[0, 'port'], [1.5, 'port']],
  screen(screen, time, seconds) {
    if (time < QUESTION_FROM) return screen.nameplate();
    screen.say('A QUESTION COMES IN', 8, { hot: true });
    screen.dotted(28, 6, 122, 3);
    screen.fill(122 - ((seconds * 60) % 116), 26, 6, 5, { hot: true });
    screen.career(47);
    screen.say('WHO IS ASKING?', 55, { level: 0.75 });
  },
};
