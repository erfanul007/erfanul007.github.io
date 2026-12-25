import type { Vec3 } from '../math';
import { BADGE_CLIP } from '../parts/badge';
import { DESK_TOP, PLACE } from '../parts/desk';
import { HANDLE_TOP, RIM_FRONT } from '../parts/trophy';
import type { DeskSubject } from '../stage';

const [X, Z] = PLACE.trophy;
const offset = (start: Vec3, [x, y, z]: Vec3): Vec3 => [start[0] + x, start[1] + y, start[2] + z];

/** The university trophy with the hackathon badge on its handle. Each has its own shade, because each has its own stop. */
export function placeTrophy({ add, spots }: Pick<DeskSubject, 'add' | 'spots'>, shades: { trophy: number; badge: number }) {
  const foot: Vec3 = [X, DESK_TOP, Z];
  const hangs = offset(foot, HANDLE_TOP);
  add('trophy', foot, { shade: shades.trophy });
  add('badge', hangs, { shade: shades.badge });
  Object.assign(spots, {
    badgeClip: offset(hangs, BADGE_CLIP),
    trophyRim: offset(foot, RIM_FRONT),
    belowBadge: [X - 13.6, DESK_TOP + 1.2, Z + 4],
  });
}
