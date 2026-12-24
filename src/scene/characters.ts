import type { Task } from './chapters/chapter';

/** How a pointer holds itself while it works: the arrow's own turn in degrees and its lift in pixels. */
type Pose = { turn: number; lift: number };

/** The way each kind of helper works, from how far the job is, so it pauses when the scroll pauses. */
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
};
const CHECK = '<path class="tick" pathLength="1" d="M1.6 5.4l2.4 2.4 4.6-5.4"/>';

export const iconOf = (task: Task | undefined, checked: boolean) => (checked ? CHECK : task ? CHARACTERS[task.kind].icon : '');
export const poseOf = (task: Task | undefined): Pose => (task ? CHARACTERS[task.kind].pose(task.done) : { turn: 0, lift: 0 });
export const iconTurnOf = (task: Task | undefined) => (task ? (CHARACTERS[task.kind].iconTurn ?? 0) * task.done : 0);
