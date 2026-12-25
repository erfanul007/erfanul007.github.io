import type { Task } from './chapters/chapter';

/** How a pointer holds itself while it works: the arrow's own turn in degrees and its lift in pixels. */
type Pose = { turn: number; lift: number };

/** The way each kind of helper works, from how far the job is. */
const CHARACTERS: Record<Task['kind'], { icon: string; pose: (done: number) => Pose; iconTurn?: number }> = {
  /** Short strokes of a ratchet, around the tip of the arrow. */
  screw: {
    icon: '<circle cx="5" cy="5" r="4"/><path d="M2.4 5h5.2"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 6) * 26, lift: 0 }),
    iconTurn: 720,
  },
  /** Small steps beside the group. */
  guide: {
    icon: '<circle cx="5" cy="3" r="1.9"/><path d="M1.4 9c.3-2 1.7-3 3.6-3s3.3 1 3.6 3"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 8) * 7, lift: Math.abs(Math.sin(done * Math.PI * 8)) * 5 }),
  },
  /** Along one line after the other, like a finger on a page. */
  read: {
    icon: '<path d="M2 .9h4.4L8.2 2.8v6.3H2zM3.7 4.6h2.8M3.7 6.8h2.8"/>',
    pose: (done) => ({ turn: ((done * 6) % 1) * 16 - 8, lift: 0 }),
  },
  /** Nods while it listens. */
  ask: {
    icon: '<path d="M1.2 1.6h7.6v5H4.6L2.6 8.8V6.6H1.2z"/>',
    pose: (done) => ({ turn: 0, lift: Math.sin(done * Math.PI * 4) ** 2 * 4 }),
  },
  /** Turns to one agent after the other. */
  run: {
    icon: '<circle cx="5" cy="1.9" r="1.3"/><circle cx="1.9" cy="7.7" r="1.3"/><circle cx="8.1" cy="7.7" r="1.3"/><path d="M5 3.2v2.2M2.6 6.6L5 5.4l2.4 1.2"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 4) * 22, lift: 0 }),
  },
  /** Sweeps slowly over the chip. */
  search: {
    icon: '<circle cx="4.2" cy="4.2" r="2.9"/><path d="M6.4 6.4L9 9"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 3) * 12, lift: Math.cos(done * Math.PI * 3) * 3 }),
  },
  /** Steps from fact to fact. */
  follow: {
    icon: '<circle cx="2" cy="8" r="1.2"/><circle cx="8" cy="2" r="1.2"/><path d="M2.9 7.1l4.2-4.2"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 9) * 5, lift: Math.abs(Math.sin(done * Math.PI * 9)) * 4 }),
  },
  /** Leans into the way with its letter. */
  carry: {
    icon: '<path d="M1 2.2h8v5.6H1zM1.2 2.5L5 5.4l3.8-2.9"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI) * 14, lift: 0 }),
  },
  /** Short strokes of a pen. */
  write: {
    icon: '<path d="M1.6 8.4l.6-2.3L7 1.3l1.7 1.7-4.8 4.8z"/>',
    pose: (done) => ({ turn: Math.sin(done * Math.PI * 14) * 7, lift: Math.sin(done * Math.PI * 7) ** 2 * 2 }),
  },
  /** Lifts once and comes down like a stamp. */
  decide: {
    icon: '<path d="M3.4 1.4h3.2L6 5.2h2.4v1.6H1.6V5.2H4zM1.6 8.8h6.8"/>',
    pose: (done) => ({ turn: 0, lift: done < 0.15 ? Math.sin((done / 0.15) * Math.PI) * 9 : 0 }),
  },
  /** Pushes a plug into its port. */
  plug: {
    icon: '<path d="M3.2 1v2.4M6.8 1v2.4M2 3.4h6v2.2a3 3 0 0 1-6 0zM5 8.6v1"/>',
    pose: (done) => ({ turn: 0, lift: Math.sin(done * Math.PI) * -3 }),
  },
};
const CHECK = '<path class="tick" pathLength="1" d="M1.6 5.4l2.4 2.4 4.6-5.4"/>';

export const iconOf = (task: Task | undefined, checked: boolean) => (checked ? CHECK : task ? CHARACTERS[task.kind].icon : '');
export const poseOf = (task: Task | undefined): Pose => (task ? CHARACTERS[task.kind].pose(task.done) : { turn: 0, lift: 0 });
export const iconTurnOf = (task: Task | undefined) => (task ? (CHARACTERS[task.kind].iconTurn ?? 0) * task.done : 0);
