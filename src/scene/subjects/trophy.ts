import { offset, type Vec3 } from '../math';
import { BADGE_CLIP } from '../parts/badge';
import { DESK_TOP, PLACE } from '../parts/desk';
import { HANDLE_TOP, RIM_FRONT } from '../parts/trophy';
import type { DeskSubject, Spots } from '../stage';

const [X, Z] = PLACE.trophy;

/** The university trophy with the hackathon badge on its handle. */
export function placeTrophy({ add, spots }: Pick<DeskSubject, 'add' | 'spots'>, shade: number) {
  const foot: Vec3 = [X, DESK_TOP, Z];
  const hangs = offset(foot, HANDLE_TOP);
  add('trophy', foot, { shade });
  add('badge', hangs, { shade });
  Object.assign(spots, {
    badgeClip: offset(hangs, BADGE_CLIP),
    trophyRim: offset(foot, RIM_FRONT),
    belowBadge: [X - 17.5, DESK_TOP + 0.4, Z + 7],
  } satisfies Spots);
}
