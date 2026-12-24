import {
  defaultDoorId, defaultFloorId, defaultWallId, furnitureById, houseKinds, isHouseKind,
  type FurnitureCategory,
} from './house-catalog.ts';
import {
  furnitureQuote, getHouseInterior, isSurfaceUnlocked, surfaceUnitPrice,
  type HouseSurfaceKind,
} from './house-interior.ts';

export const HOUSE_COURSE_TRIGGER_SHELLS = 1000n;
export const HOUSE_COURSE_GRANT_SHELLS = 2200n;
export const HOUSE_COURSE_COMPLETE_SHELLS = 1000n;
export const HOUSE_COURSE_KIND = 'studioCabin' as const;

export type HouseCourseChapter = 'surface' | 'washroom' | 'studio';

export type HouseCourseSurfaceStep = {
  readonly id: string;
  readonly kind: 'surface';
  readonly surfaceKind: HouseSurfaceKind;
  readonly styleId: string;
  readonly targetId: string;
  readonly chapter: HouseCourseChapter;
};

export type HouseCourseFurnitureStep = {
  readonly id: string;
  readonly kind: 'furniture';
  readonly furnitureId: string;
  readonly category: FurnitureCategory;
  readonly x: number;
  readonly z: number;
  readonly turn: number;
  readonly teachRotate?: boolean;
  readonly initialTurn?: number;
  readonly chapter: HouseCourseChapter;
};

export type HouseCourseStep = HouseCourseSurfaceStep | HouseCourseFurnitureStep;

export const houseCourseSteps: readonly HouseCourseStep[] = Object.freeze([
  Object.freeze({
    id: 'surface:floor:ceramicTile',
    kind: 'surface',
    surfaceKind: 'floor',
    styleId: 'ceramicTile',
    targetId: 'washroom',
    chapter: 'surface',
  }),
  Object.freeze({
    id: 'surface:wall:sageWainscot',
    kind: 'surface',
    surfaceKind: 'wall',
    styleId: 'sageWainscot',
    targetId: 'studioRoom',
    chapter: 'surface',
  }),
  Object.freeze({
    id: 'surface:door:frostedBathDoor',
    kind: 'surface',
    surfaceKind: 'door',
    styleId: 'frostedBathDoor',
    targetId: 'x:4,3',
    chapter: 'surface',
  }),
  Object.freeze({
    id: 'furniture:btFreeTub',
    kind: 'furniture',
    furnitureId: 'btFreeTub',
    category: 'bathroom',
    x: 3,
    z: 0,
    turn: 0,
    chapter: 'washroom',
  }),
  Object.freeze({
    id: 'furniture:tfCreamRound',
    kind: 'furniture',
    furnitureId: 'tfCreamRound',
    category: 'toilet',
    x: 5,
    z: 0,
    turn: 0,
    chapter: 'washroom',
  }),
  Object.freeze({
    id: 'furniture:bnPedestalSink',
    kind: 'furniture',
    furnitureId: 'bnPedestalSink',
    category: 'bathroom',
    x: 3,
    z: 2,
    turn: 1,
    chapter: 'washroom',
  }),
  Object.freeze({
    id: 'furniture:tlWoodSquareCeiling',
    kind: 'furniture',
    furnitureId: 'tlWoodSquareCeiling',
    category: 'toilet',
    x: 5,
    z: 2,
    turn: 0,
    chapter: 'washroom',
  }),
  Object.freeze({
    id: 'furniture:bbOakSingle',
    kind: 'furniture',
    furnitureId: 'bbOakSingle',
    category: 'bedroom',
    x: 0,
    z: 0,
    turn: 1,
    chapter: 'studio',
  }),
  Object.freeze({
    id: 'furniture:kcGasStove',
    kind: 'furniture',
    furnitureId: 'kcGasStove',
    category: 'kitchen',
    x: 0,
    z: 4,
    turn: 1,
    teachRotate: true,
    initialTurn: 0,
    chapter: 'studio',
  }),
  Object.freeze({
    id: 'furniture:kdRoundCafe',
    kind: 'furniture',
    furnitureId: 'kdRoundCafe',
    category: 'kitchen',
    x: 4,
    z: 4,
    turn: 0,
    chapter: 'studio',
  }),
  Object.freeze({
    id: 'furniture:slOakFrameCeiling',
    kind: 'furniture',
    furnitureId: 'slOakFrameCeiling',
    category: 'study',
    x: 2,
    z: 3,
    turn: 0,
    chapter: 'studio',
  }),
]);

export function hasAnyHouse(world): boolean {
  return houseKinds.some((k) => (world?.decorationOwned?.[k] ?? 0n) > 0n) ||
    (world?.decorations ?? []).some((d) => isHouseKind(d?.kind));
}

export function findCourseHouse(world) {
  let best = null;
  for (const d of world?.decorations ?? []) {
    if (d?.kind !== HOUSE_COURSE_KIND || !Number.isSafeInteger(d.instanceId)) continue;
    if (best === null || d.instanceId < best.instanceId) best = d;
  }
  return best;
}

export function isHouseCourseStepDone(world, interior, step: HouseCourseStep): boolean {
  if (!interior) return false;
  if (step.kind === 'surface') {
    if (!isSurfaceUnlocked(world, step.surfaceKind, step.styleId)) return false;
    if (step.surfaceKind === 'door') return interior.doors?.[step.targetId] === step.styleId;
    return interior.rooms?.[step.targetId]?.[step.surfaceKind] === step.styleId;
  }
  return (interior.furniture ?? []).some((f) => f.id === step.furnitureId);
}

export function houseCourseStepCost(world, step: HouseCourseStep): bigint {
  if (step.kind === 'surface') {
    return isSurfaceUnlocked(world, step.surfaceKind, step.styleId)
      ? 0n
      : (surfaceUnitPrice(world, step.surfaceKind, step.styleId) ?? 0n);
  }
  return furnitureQuote(world, step.furnitureId, false).cost ?? 0n;
}

export function nextHouseCourseStep(
  world,
  instanceId: number,
): { index: number; step: HouseCourseStep; cost: bigint } | null {
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return null;
  for (let index = 0; index < houseCourseSteps.length; index++) {
    const step = houseCourseSteps[index];
    if (!isHouseCourseStepDone(world, interior, step)) {
      return { index, step, cost: houseCourseStepCost(world, step) };
    }
  }
  return null;
}

export function houseCourseNeedsLock(world): boolean {
  const guides = world?.playGuides;
  if (!guides?.accepted?.includes('house')) return false;
  if (guides?.declined?.includes('house')) return false;
  if (guides?.done?.includes('house')) return false;
  if ((world?.taskRewards ?? []).includes('firstHouseComplete')) return false;
  const house = findCourseHouse(world);
  if (!house) return false;
  const next = nextHouseCourseStep(world, house.instanceId);
  if (!next) return false;
  return (world?.decorationShells ?? 0n) >= next.cost;
}

export function isActionAllowedDuringHouseCourseLock(
  world,
  actionName: string,
  args: readonly any[],
): boolean {
  if (!houseCourseNeedsLock(world)) return true;
  if (
    actionName === 'placeDecoration' ||
    actionName === 'upgradeShopStorage' ||
    actionName === 'upgradeShopMarketing' ||
    actionName === 'removeHouseFurniture'
  ) {
    return false;
  }
  if (actionName === 'applyHouseSurface') {
    const house = findCourseHouse(world);
    const next = house ? nextHouseCourseStep(world, house.instanceId) : null;
    if (!house || !next || next.step.kind !== 'surface') return false;
    const target = args[3];
    const targetMatch = target === next.step.targetId ||
      (Array.isArray(target) && target.length === 1 && target[0] === next.step.targetId);
    return args[0] === house.instanceId &&
      args[1] === next.step.surfaceKind &&
      args[2] === next.step.styleId &&
      targetMatch;
  }
  if (actionName === 'placeHouseFurniture') {
    const house = findCourseHouse(world);
    const next = house ? nextHouseCourseStep(world, house.instanceId) : null;
    if (!house || !next || next.step.kind !== 'furniture') return false;
    return args[0] === house.instanceId &&
      args[1] === next.step.furnitureId &&
      (args[5] === undefined || args[5] === null);
  }
  return true;
}

export function countPlacedHouses(world): bigint {
  return BigInt((world?.decorations ?? []).filter((d) => isHouseKind(d?.kind)).length);
}

export function houseSurfaceTaskProgress(world): bigint {
  let hasFloor = false;
  let hasWall = false;
  let hasDoor = false;
  for (const deco of world?.decorations ?? []) {
    if (!isHouseKind(deco?.kind) || !Number.isSafeInteger(deco.instanceId)) continue;
    const interior = getHouseInterior(world, deco.instanceId);
    if (!interior) continue;
    if (!hasFloor || !hasWall) {
      for (const room of Object.values(interior.rooms ?? {})) {
        if (!hasFloor && room?.floor && room.floor !== defaultFloorId &&
            isSurfaceUnlocked(world, 'floor', room.floor)) {
          hasFloor = true;
        }
        if (!hasWall && room?.wall && room.wall !== defaultWallId &&
            isSurfaceUnlocked(world, 'wall', room.wall)) {
          hasWall = true;
        }
      }
    }
    if (!hasDoor) {
      for (const doorStyle of Object.values(interior.doors ?? {})) {
        if (doorStyle && doorStyle !== defaultDoorId &&
            isSurfaceUnlocked(world, 'door', doorStyle)) {
          hasDoor = true;
          break;
        }
      }
    }
    if (hasFloor && hasWall && hasDoor) break;
  }
  return BigInt(Number(hasFloor) + Number(hasWall) + Number(hasDoor));
}

export function houseFurnishTaskProgress(world): bigint {
  let best = 0;
  for (const deco of world?.decorations ?? []) {
    if (!isHouseKind(deco?.kind) || !Number.isSafeInteger(deco.instanceId)) continue;
    const interior = getHouseInterior(world, deco.instanceId);
    if (!interior) continue;
    const furniture = interior.furniture ?? [];
    const total = furniture.length;
    if (total === 0) continue;
    let hasBed = false;
    let hasKitchen = false;
    let hasToilet = false;
    let hasBath = false;
    let lamps = 0;
    for (const item of furniture) {
      const def = Object.hasOwn(furnitureById, item.id) ? furnitureById[item.id] : undefined;
      if (!def) continue;
      if (def.sub === 'bedroomBed') hasBed = true;
      else if (def.sub === 'kitchenCounter' || def.sub === 'kitchenDining') hasKitchen = true;
      else if (def.sub === 'toiletFixture') hasToilet = true;
      else if (def.sub === 'bathroomTub' || def.sub === 'bathroomVanity') hasBath = true;
      if (def.lamp) lamps += 1;
    }
    const essentialsMet = hasBed && hasKitchen && hasToilet && hasBath && lamps >= 2;
    const score = Math.min(total, essentialsMet ? 8 : 7);
    if (score > best) best = score;
    if (best === 8) break;
  }
  return BigInt(best);
}
