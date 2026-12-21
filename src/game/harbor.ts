import { decorationChoice, decorationGroups, decorationKinds, layoutOf, lineTechKeys,
  returnCoveredDecorations, validPlacement } from './production-lines.ts';
import { countDecorations, decorationAtLimit, decorationQuote } from './decoration-economy.ts';
import { isHouseKind, type HouseKind } from './house-catalog.ts';
import { defaultHouseInterior } from './house-interior.ts';
import { isRoadside, parkingTurns } from './parking.ts';
import { assignProductionBatch, buyFacility, buyStation, facilityOffer, stationOffer } from './world.ts';

export { decorationKinds, decorationGroups, farmDecorKind, layoutOf, nearestLineGhost, plots } from './production-lines.ts';

export function pendingLines(world) {
  return (world.pendingLines ?? []).map(({ kind, index }) => ({ kind, index }));
}

const at = (item, plot) => item.x === plot.x && item.z === plot.z;
const ghostAt = (world, plot) => world.lineGhosts?.find(ghost => at(ghost, plot));
const matchesGhost = (ghost, expected) => ghost && expected && at(ghost, expected) &&
  ghost.kind === expected.kind && ghost.turn === expected.turn;

// An explicit confirmation must still describe the destination, even if the
// previously confirmed site is now empty or has changed to the incoming kind.
function canCover(ghost, kind, approvedGhost) {
  if (approvedGhost !== null) return matchesGhost(ghost, approvedGhost);
  return !ghost || ghost.kind === kind;
}

function commitLayout(world, layout, ghost) {
  world.bricks = layout;
  if (ghost) world.lineGhosts = world.lineGhosts.filter(item => item !== ghost);
}

export function removeLineGhost(world, expectedGhost) {
  if (!expectedGhost) return false;
  const ghost = ghostAt(world, expectedGhost);
  if (!matchesGhost(ghost, expectedGhost)) return false;
  commitLayout(world, layoutOf(world), ghost);
  return true;
}

// The caller identifies the plot. Compare only its decoration and display options.
export function sameDecoration(a, b) {
  return !!a && !!b && a.kind === b.kind && a.turn === b.turn &&
    a.variety === b.variety && a.stage === b.stage;
}

// A matching preview can refer to a building that was retrieved and placed again.
const sameInstance = (a, b) => sameDecoration(a, b) && a.instanceId === b.instanceId;

// A production line owns its plot once placed. Reject stale decoration actions
// involving that plot, including a move whose source has returned to stock.
export function placeDecoration(world, kind, x, z, turn = 0, origin = null, approvedGhost = null,
    choice?: { variety?: string, stage?: number }, expected?: { cost: bigint, target: any }) {
  if ((kind !== null && !decorationKinds.includes(kind)) || !validPlacement(x, z, turn)) return false;
  if (kind !== null && isRoadside(kind) && !parkingTurns(x, z).includes(turn)) return false;
  const destination = {x,z};
  const ghost = ghostAt(world, destination);
  if (!canCover(ghost, kind, approvedGhost) || (ghost && kind === null) || (origin && ghostAt(world, origin))) return false;
  const layout = layoutOf(world);
  if (layout.some(brick => at(brick, destination) || (origin && at(brick, origin)))) return false;
  const decorations = [...(world.decorations ?? [])];
  const index = decorations.findIndex((item) => item.x === x && item.z === z);
  const target = decorations[index];
  if (expected !== undefined) {
    if (!expected || typeof expected.cost !== 'bigint') return false;
    if (target ? !sameInstance(target, expected.target) || !at(target, expected.target)
               : expected.target !== null) return false;
  }
  const source = origin ? decorations.findIndex(item => at(item, origin)) : index;
  if (origin) {
    // A move or retrieval commits once. Reject a stale selection and never
    // replace another decoration during a move, even if the preview was stale.
    if (source < 0 || !sameInstance(decorations[source], origin)) return false;
    if ((kind !== null && kind !== origin.kind) || (index >= 0 && index !== source)) return false;
  }
  let sequence = world.decorationSequence;
  let cost = 0n;
  let createdHouse: { instanceId: number, kind: HouseKind } | null = null;
  let removedHouseId: number | null = null;
  if (kind === null) {
    if (index < 0 || index !== source) return false;
    const removed = decorations[index];
    decorations.splice(index, 1);
    if (isHouseKind(removed.kind) && removed.instanceId !== undefined) removedHouseId = removed.instanceId;
  } else {
    if (!origin && target && isHouseKind(target.kind) && target.kind !== kind) return false;
    // Omit the choice to move as-is, or pass {} to clear an existing selection.
    const selection = decorationChoice(kind, choice === undefined ? origin ?? {} : choice,
      id => world.unlocked.includes(id));
    if (!selection) return false;
    const next = { kind, x, z, turn, ...selection };
    if (!ghost && sameDecoration(target, next)) return false;
    // Only a net addition uses a slot, including placements from stock.
    if (!origin && target?.kind !== kind) {
      const placed = countDecorations(decorations);
      if (decorationAtLimit(kind, placed)) return false;
      cost = decorationQuote(world, kind, target, placed).cost;
    }
    if (decorationGroups.tourismTab.includes(kind) || isHouseKind(kind)) {
      // Moves and in-place rotations reuse the building. Stock has no identity.
      const reuse = decorations[source]?.kind === kind ? decorations[source].instanceId : undefined;
      const instanceId = reuse ?? ++sequence;
      if (!Number.isSafeInteger(instanceId)) return false;
      Object.assign(next, { instanceId });
      if (isHouseKind(kind) && reuse === undefined) createdHouse = { instanceId, kind };
    }
    decorations[source < 0 ? decorations.length : source] = next;
  }

  if (typeof cost !== 'bigint' || (expected && expected.cost !== cost)) return false;
  if (cost > 0n) {
    if (world.decorationShells < cost) return false;
    world.decorationShells -= cost;
    world.decorationOwned = { ...world.decorationOwned, [kind]: (world.decorationOwned[kind] ?? 0n) + 1n };
  }
  world.decorations = decorations;
  world.decorationSequence = sequence;
  if (removedHouseId !== null && world.houseInteriors && Object.hasOwn(world.houseInteriors, String(removedHouseId))) {
    const nextInteriors = { ...world.houseInteriors };
    delete nextInteriors[String(removedHouseId)];
    world.houseInteriors = nextInteriors;
  }
  if (createdHouse !== null) {
    world.houseInteriors = {
      ...(world.houseInteriors ?? {}),
      [String(createdHouse.instanceId)]: defaultHouseInterior(createdHouse.kind),
    };
  }
  if (ghost) commitLayout(world, layout, ghost);
  return true;
}

// Runs synchronously on the action draft. No separate save or gameplay clock.
export function placeBrick(world, kind, index, x, z, turn, recipe = null, expectedCost = 0n, approvedGhost = null) {
  if (typeof kind !== 'string' || !Object.hasOwn(lineTechKeys, kind) ||
      !Number.isSafeInteger(index) || index < -1 || !validPlacement(x, z, turn)) return false;
  const station = kind === 'I' || kind === 'P';
  const group = station ? 'stations' : 'facilities';
  const lines = world[group][kind];
  if (index >= lines.length) return false;
  if ((world.decorations ?? []).some((item) => item.x === x && item.z === z && isHouseKind(item.kind))) return false;

  const ghost = ghostAt(world, { x, z });
  if (!canCover(ghost, kind, approvedGhost)) return false;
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
    commitLayout(world, layout, ghost);
    returnCoveredDecorations(world, layout);
    return true;
  }

  const quote = (station ? stationOffer : facilityOffer)(world, kind);
  if (!quote?.affordable || quote.cost !== expectedCost) return false;
  if (recipe !== null && typeof recipe !== 'string') return false;

  // Stage only the parts changed by buyFacility/buyStation until the regular
  // recipe selector has accepted this line. Hide remembered sites from the
  // automatic grant so only the explicitly chosen destination can be used.
  const draft = {
    ...world, stats: { ...world.stats }, lineGhosts: [],
    [group]: { ...world[group], [kind]: [...lines] },
  };
  if (!(station ? buyStation : buyFacility)(draft, kind)) return false;
  if (recipe !== null && !assignProductionBatch(draft, kind, [quote.count], recipe)) return false;
  layout.push({ kind, index: quote.count, x, z, turn });
  draft.lineGhosts = world.lineGhosts ?? [];
  // The automatic grant may have returned a decoration on a temporary plot.
  // Only the confirmed layout determines which pieces go back into stock.
  draft.decorations = world.decorations;
  commitLayout(draft, layout, ghost);
  returnCoveredDecorations(draft, layout);
  Object.assign(world, draft);
  return true;
}
