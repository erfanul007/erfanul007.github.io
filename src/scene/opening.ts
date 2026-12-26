import { onPulledCable } from './parts/cable';
import { ramp, type Vec3 } from './math';

/** Seconds before the light arrives at the rack. The terminal fades out during them. */
const LEAD_IN = 1.5;
/** Seconds after the light arrives. */
const ENDS = 2.1;
/** Centimetres of the cable the light runs along. */
const CABLE_SEEN = 230;
/** Seconds the light needs for one screen of its tail. */
const TAIL = 0.9;

/** The two seconds in which the cable draws the rack out of its row. Zero is when the light arrives. */
export class Opening {
  seconds = -LEAD_IN;

  get running() {
    return this.seconds < ENDS;
  }

  advance(by: number) {
    this.seconds += by;
  }

  finish() {
    this.seconds = Math.max(this.seconds, ENDS);
  }

  /** The room comes a little closer while the light runs in. */
  get arrived() {
    return ramp(this.seconds, -LEAD_IN, -0.1);
  }
  get rackOut() {
    return ramp(this.seconds, 0, 0.8);
  }
  get turned() {
    return ramp(this.seconds, 0.78, 1.5);
  }
  get text() {
    return ramp(this.seconds, -0.9, -0.2);
  }

  /** The light on its way along the cable. `behind` is how far back in the tail, in screens. */
  light(behind: number): Vec3 {
    return onPulledCable(CABLE_SEEN * (1 - ramp(this.seconds - behind * TAIL, -0.5, 0.02)), this.seconds);
  }
}
