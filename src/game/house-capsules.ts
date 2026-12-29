import { furnitureById, houseLayouts, isHouseKind, type HouseKind, type HouseLayoutDef } from './house-catalog.ts';
import {
  evaluateHouseQualification, getHouseInterior, roomAtCell, type HouseInterior, type HouseQualification,
} from './house-interior.ts';
import { managerPassiveLevel } from './manager-affinity.ts';

// Daily limit on the capsules all manager return gifts give together
// (docs/tasks/2026-12-29-entertainment-house-management.md §4).
export const managerCapsuleBase = 1_200n;
// Full quota of one house with every room furnished, tiered by the first house's price.
export const houseCapsuleQuotas: Readonly<Record<HouseKind, bigint>> = Object.freeze({
  studioCabin: 300n,
  villa: 900n,
  villaLuxury: 1_100n,
  villaPalace: 1_300n,
});
// A room with this many different pieces of furniture, lamps not counted, is furnished.
export const furnishedRoomPieces = 2;

export type HouseRoomProgress = { roomId: string, pieces: number, furnished: boolean };
export type HouseCapsuleEntry = {
  instanceId: number,
  kind: HouseKind,
  qualification: HouseQualification,
  rooms: readonly HouseRoomProgress[],
  furnishedRooms: number,
  quota: bigint,
  fullQuota: bigint,
};

// `pieces` counts different furniture IDs. Lamps are recognized by their subcategory: a bedside table,
// desk or fireplace with a built-in light is furniture.
export function houseRoomProgress(layout: HouseLayoutDef, interior: HouseInterior | undefined): HouseRoomProgress[] {
  const pieces = new Map<string, Set<string>>(layout.rooms.map((room) => [room.id, new Set<string>()]));
  for (const placed of Array.isArray(interior?.furniture) ? interior.furniture : []) {
    if (!placed || typeof placed.id !== 'string' || !Object.hasOwn(furnitureById, placed.id)) continue;
    if (furnitureById[placed.id].sub.endsWith('Lighting')) continue;
    const room = roomAtCell(layout, placed.x, placed.z);
    if (room) pieces.get(room.id)?.add(placed.id);
  }
  return layout.rooms.map((room) => {
    const count = pieces.get(room.id)?.size ?? 0;
    return { roomId: room.id, pieces: count, furnished: count >= furnishedRoomPieces };
  });
}

export function managerCapsuleLimit(world): {
  base: bigint, houses: readonly HouseCapsuleEntry[], houseTotal: bigint, managerPercent: number, total: bigint,
} {
  const houses: HouseCapsuleEntry[] = [];
  let houseTotal = 0n;
  for (const item of world?.decorations ?? []) {
    if (!isHouseKind(item?.kind) || item.instanceId == null) continue;
    const kind: HouseKind = item.kind;
    const layout = houseLayouts[kind];
    const interior = getHouseInterior(world, item.instanceId);
    const qualification = evaluateHouseQualification(layout, interior);
    const rooms = houseRoomProgress(layout, interior);
    const furnishedRooms = rooms.filter((room) => room.furnished).length;
    const fullQuota = houseCapsuleQuotas[kind];
    // A qualified house gives 60%; the other 40% follows the share of furnished rooms.
    const quota = qualification.qualified
      ? fullQuota * BigInt(60 * rooms.length + 40 * furnishedRooms) / BigInt(100 * rooms.length) : 0n;
    houses.push({ instanceId: item.instanceId, kind, qualification, rooms, furnishedRooms, quota, fullQuota });
    houseTotal += quota;
  }
  const managerPercent = 2 * managerPassiveLevel(world, 'house');
  const total = (managerCapsuleBase + houseTotal) * BigInt(100 + managerPercent) / 100n;
  return { base: managerCapsuleBase, houses, houseTotal, managerPercent, total };
}

// Scales the draws down so that they sum to exactly `limit`; draws within the limit stay as they are.
export function shareCapsules(draws: readonly bigint[], limit: bigint): bigint[] {
  const sum = draws.reduce((total, draw) => total + draw, 0n);
  if (sum <= limit) return [...draws];
  const shares = draws.map((draw) => draw * limit / sum);
  // Rounding down loses less than one capsule per scaled draw, so one pass hands out the remainder.
  let rest = limit - shares.reduce((total, share) => total + share, 0n);
  for (let index = 0; index < shares.length && rest > 0n; index += 1) {
    if (shares[index] >= draws[index]) continue;
    shares[index] += 1n;
    rest -= 1n;
  }
  return shares;
}
