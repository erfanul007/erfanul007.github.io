import type { DotScreen } from '../dot-screen';
import type { Vec3 } from '../math';
import type { SpotName } from '../stage';

/** Times inside a chapter are screens scrolled since the chapter began. */
export type Span = readonly [from: number, to: number];

/** Where the camera is at a moment. Angles are in radians. */
export type CameraKey = {
  time: number;
  target: Vec3;
  turn: number;
  pitch: number;
  /** Half the height that fits into the window, in centimetres. */
  reach: number;
  /** Moves the picture sideways, in half windows. */
  shift: number;
  /** 1 keeps upright lines upright while the camera stands higher than what it shows, as a shift lens does. Without it, 0. */
  level?: number;
  /** For an upright window: how many times farther it reaches, and how high the picture is lifted, in half windows. */
  upright: { reach: number; lift: number };
};

/** Where the orange light is: at a part, at a point, or on the cable, from 0 at the rack to 1 at the laptop. */
export type LightPlace = SpotName | Vec3 | { cable: number };

/** The lead moves something heavy. The screen says it in two lines, and moves without a gap that use the same `says` constant fill one bar. */
export type Move = { time: Span; holds: SpotName; says: [string, string] };

/** What a helper does, and how far it is, 0 to 1. */
export type Task = { kind: 'screw' | 'guide' | 'read' | 'ask' | 'run' | 'search' | 'follow' | 'carry' | 'write' | 'decide' | 'plug'; done: number };

export const HELPERS = [0, 1, 2, 3] as const;
export type Helper = (typeof HELPERS)[number];

type PointerState = 'working' | 'waiting' | 'failed' | 'checked' | 'erfanul';
export type Pointer = {
  who: Helper | 'erfanul';
  /** On a part, or on the first button of the Contact text. */
  at: SpotName | 'emailButton';
  name: string;
  state: PointerState;
  task?: Task;
  pressed?: boolean;
};

/** A window's button on a part, by the name of the window in the content file. */
type Point = { spot: SpotName; time: Span };

export type Chapter = {
  /** Id of the stop in the content file. */
  id: string;
  length: number;
  /** When each text of the stop stands still. */
  texts: Span[];
  camera: CameraKey[];
  /** Places the orange light passes. */
  light?: [time: number, at: LightPlace][];
  moves?: Move[];
  points?: Record<string, Point>;
  /** Draws the dot screen while no heavy move is going on. */
  screen?: (screen: DotScreen, time: number, seconds: number) => void;
  pointers?: (time: number, seconds: number) => Pointer[];
};
