import type { DotScreen } from '../dot-screen';
import type { Vec3 } from '../math';
import type { SpotName } from '../stage';

/** Times inside a chapter are screens scrolled since the chapter began. */
export type Span = [from: number, to: number];

/** Where the camera is at a moment. The last two only count in an upright window. */
export type CameraKey = [
  time: number,
  x: number,
  y: number,
  z: number,
  turn: number,
  height: number,
  /** Half the height that fits into the window, in centimetres. */
  reach: number,
  /** Moves the picture sideways, in half windows. */
  shift: number,
  uprightReach: number,
  uprightLift: number,
];

/** A heavy move. The lead holds the spot, and the screen says it in two lines. Moves in a row that share their words fill one bar. */
export type Job = { time: Span; holds: SpotName; says: [string, string] };

/** What a helper does, and how far it is, 0 to 1. */
export type Task = { kind: 'screw' | 'guide'; done: number };

export type PointerState = 'working' | 'waiting' | 'failed' | 'checked' | 'erfanul';
export type Pointer = {
  /** Which of the five pointers this is. The last one is Erfanul. */
  who: 0 | 1 | 2 | 3 | 'erfanul';
  at: SpotName;
  name: string;
  state: PointerState;
  task?: Task;
  pressed?: boolean;
};

/** A window's button on a part, by the name of the window in the content file. */
export type Point = { spot: SpotName; time: Span };

export type Chapter = {
  /** Id of the stop in the content file. */
  id: string;
  length: number;
  /** When each text of the stop stands still. */
  texts: Span[];
  camera: CameraKey[];
  /** Places the orange light passes. */
  light?: [time: number, at: SpotName | Vec3][];
  jobs?: Job[];
  /** From here on the stop counts as checked. */
  checkedAt?: number;
  points?: Record<string, Point>;
  /** Draws the dot screen while no heavy move is going on. */
  screen?: (screen: DotScreen, time: number, seconds: number) => void;
  pointers?: (time: number) => Pointer[];
};
