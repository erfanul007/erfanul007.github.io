import { ASSISTANT, layerOff } from '../chapters/assistant';
import { checkedAt } from '../chapters/check';
import { clamp, mix, ramp, range, type Vec3 } from '../math';
import { BLOWER_AT, COOLER_Z, GRAPHICS_CHIP, LIGHT, NAMED_CHIPS } from '../parts/graphics-card';
import { FACTS, reachedAt, WALK_LENGTH, walkAt } from '../parts/knowledge-graph';
import type { Spots, Subject } from '../stage';

const GRAPHICS_AT: Vec3 = [12.6, 3, -19];
const { lift, aside, graphUp, walk, graphDown, checked, asideBack, back } = ASSISTANT;

/** How far the card is out of the server, 0 to 1. */
export const graphicsCardOut = (assistant: number) => ramp(assistant, ...lift) * (1 - ramp(assistant, ...back));

/** The part of the AI assistant: the graphics card, layer by layer, and the web of facts above its chip. */
export function placeGraphicsCard({ add, spots, apart, dim }: Subject, assistant: number, seconds: number) {
  const during = (out: readonly [number, number], home: readonly [number, number]) => ramp(assistant, ...out) * (1 - ramp(assistant, ...home));
  const [cover, fans, fins, plate] = range(4).map((i) => layerOff(i, assistant));
  const away = during(aside, asideBack);
  const graph = during(graphUp, graphDown);

  const [x, y, z] = [GRAPHICS_AT[0], GRAPHICS_AT[1] + 10 * apart(0.1) + 31 * graphicsCardOut(assistant), GRAPHICS_AT[2]];
  // The upper layers rise out of the picture together, and the board steps back behind the facts.
  const up = y + 12 * away;
  const layer = { dim: Math.max(dim, ramp(away, 0.2, 0.85)) };
  const light = { checked: checkedAt(assistant, checked) };
  const board = Math.max(dim, 0.62 * graph);
  add('graphicsCard', [x, y, z], { dim: board, ...light });
  add('backPlate', [x, y - 0.5 - 3.4 * plate * (1 - away * 0.5), z], { dim: Math.max(board, 0.5 * away) });
  // Nobody sees these two in the closed card.
  if (cover > 0) {
    add('copperPlate', [x, up + 0.56 + 3.6 * plate, z + COOLER_Z], layer);
    add('coolingFins', [x, up + 1.28 + 9.7 * fins, z + COOLER_Z], layer);
  }
  add('blower', [x + BLOWER_AT[0], up + BLOWER_AT[1] + 13 * fans, z + BLOWER_AT[2]], { ...layer, spin: ['y', seconds * 3.5] });
  add('graphicsCover', [x, up + 17 * cover, z], { ...layer, ...light });

  const top = up + 3.8 + 17 * cover;
  Object.assign(spots, {
    graphicsCard: [x + 2, top, z + 4],
    graphicsCoverEdge: [x + 2, top - 0.6, z + 12.9],
    graphicsMemory: [x - 5, y + 0.2, z + 1.1],
    graphicsContacts: [x + 5.6, y + 0.2, z - 6],
    graphicsLight: [x + LIGHT.x, y + mix(LIGHT.onCover, LIGHT.onBoard, cover), z + LIGHT.z],
  } satisfies Spots);
  // At the outer corner of each chip, so no name tag covers what is written on the next one.
  for (const name of ['FASTAPI', 'CREWAI', 'NEO4J'] as const) {
    const { at, width } = NAMED_CHIPS[name];
    spots[`chip${name}`] = [x + at[0] + Math.sign(at[0] || 1) * width * 0.36, y + 0.5, z + at[1] + 1.1];
  }
  placeFacts({ add, spots }, [x + GRAPHICS_CHIP[0], y + GRAPHICS_CHIP[1], z + GRAPHICS_CHIP[2]], graph, WALK_LENGTH * clamp((assistant - walk[0]) / (walk[1] - walk[0])));
}

/** The facts grow out of the chip, and light up where the helper has been. */
function placeFacts({ add, spots }: Pick<Subject, 'add' | 'spots'>, [x, y, z]: Vec3, grown: number, followed: number) {
  const place = (p: Vec3): Vec3 => [x + p[0] * grown, y + p[1] * grown, z + p[2] * grown];
  spots.graphWalk = place(walkAt(followed));
  if (!grown) return;
  add('knowledgeGraph', [x, y, z], { scale: grown, followed });
  range(FACTS.length).forEach((i) => {
    const lit = clamp((followed - reachedAt(i)) * 3);
    add('fact', place(FACTS[i]), { scale: grown * (0.09 + 0.05 * lit), glow: lit }, `fact${i}`);
  });
}
