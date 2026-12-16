import { decorationKinds, layoutOf, lineTechKeys, validPlacement } from './production-lines.js';
import { assignProductionBatch, buyFacility, buyStation, facilityOffer, stationOffer } from './world.js';

export { decorationKinds, decorationGroups, layoutOf, plots } from './production-lines.js';

export function pendingLines(world) {
  return (world.pendingLines ?? []).map(({ kind, index }) => ({ kind, index }));
}

// A line can cover a decoration. Keep that lower layer intact until the plot
// is exposed again, including when an action arrives from a stale preview.
export function placeDecoration(world, kind, x, z, turn = 0, origin = null) {
  if ((kind !== null && !decorationKinds.includes(kind)) || !validPlacement(x, z, turn)) return false;
  const at = (item, plot) => item.x === plot.x && item.z === plot.z;
  const destination = {x,z};
  if (layoutOf(world).some(brick => at(brick, destination) || (origin && at(brick, origin)))) return false;
  const decorations = [...(world.decorations ?? [])];
  const index = decorations.findIndex((item) => item.x === x && item.z === z);
  if (origin) {
    // A move or retrieval commits once. Reject a stale selection and never
    // replace another decoration during a move, even if the preview was stale.
    const source = decorations.findIndex(item => at(item, origin));
    if (source < 0 || decorations[source].kind !== origin.kind || decorations[source].turn !== origin.turn) return false;
    if (kind === null) {
      if (index !== source) return false;
      decorations.splice(source, 1);
    } else {
      if (kind !== origin.kind || (index >= 0 && index !== source)) return false;
      if (index === source && turn === origin.turn) return false;
      decorations[source] = {kind, x, z, turn};
    }
  } else if (kind === null) {
    if (index < 0) return false;
    decorations.splice(index, 1);
  } else {
    if (decorations[index]?.kind === kind && decorations[index].turn === turn) return false;
    decorations[index < 0 ? decorations.length : index] = { kind, x, z, turn };
  }
  world.decorations = decorations;
  return true;
}

// Runs synchronously on the action draft. No separate save or gameplay clock.
export function placeBrick(world, kind, index, x, z, turn, recipe = null, expectedCost = 0n) {
  if (typeof kind !== 'string' || !Object.hasOwn(lineTechKeys, kind) ||
      !Number.isSafeInteger(index) || index < -1 || !validPlacement(x, z, turn)) return false;
  const station = kind === 'I' || kind === 'P';
  const group = station ? 'stations' : 'facilities';
  const lines = world[group][kind];
  if (index >= lines.length) return false;

  const layout = layoutOf(world);
  if (layout.some((b) => b.x === x && b.z === z && (b.kind !== kind || b.index !== index))) return false;
  if (index !== -1) {
    // Never reassign a recipe on a move. In particular, leave paid inputs,
    // batch clocks, mining/planting phases and locked order plans untouched.
    if (expectedCost !== 0n || (recipe !== null && recipe !== lines[index].recipe)) return false;
    const sameLine = (line) => line.kind === kind && line.index === index;
    const current = layout.find(sameLine);
    if (current) {
      if (current.x === x && current.z === z && current.turn === turn) return false;
      Object.assign(current, { x, z, turn });
    } else {
      if (!world.pendingLines?.some(sameLine)) return false;
      world.pendingLines = world.pendingLines.filter((line) => !sameLine(line));
      layout.push({ kind, index, x, z, turn });
    }
    world.bricks = layout;
    return true;
  }

  const quote = (station ? stationOffer : facilityOffer)(world, kind);
  if (!quote?.affordable || quote.cost !== expectedCost) return false;
  if (recipe !== null && typeof recipe !== 'string') return false;

  // Stage only the parts changed by buyFacility/buyStation until the regular
  // recipe selector has accepted this line. A rejected recipe costs nothing.
  const draft = {
    ...world, stats: { ...world.stats },
    [group]: { ...world[group], [kind]: [...lines] },
  };
  if (!(station ? buyStation : buyFacility)(draft, kind)) return false;
  if (recipe !== null && !assignProductionBatch(draft, kind, [quote.count], recipe)) return false;
  layout.push({ kind, index: quote.count, x, z, turn });
  draft.bricks = layout;
  Object.assign(world, draft);
  return true;
}
