import {
  defaultDoorId, defaultFloorId, defaultWallId, doorById, floorById, furnitureById, houseLayouts, isHouseKind,
  layoutDoorKeys, wallById,
  type FurnitureDef, type HouseKind, type HouseLayoutDef, type RoomDef,
} from './house-catalog.ts';
import { managerPassiveLevel } from './manager-affinity.ts';

export type HouseSurfaceKind = 'floor' | 'wall' | 'door';
export type HouseRoomStyle = { floor: string, wall: string };
export type PlacedFurniture = { uid: number, id: string, x: number, z: number, turn: number };
export type HouseInterior = { rooms: Record<string, HouseRoomStyle>, doors: Record<string, string>, furniture: PlacedFurniture[] };

const ceilDiv = (value: bigint, divisor: bigint): bigint => (value + divisor - 1n) / divisor;

function rectsOverlap(ax: number, az: number, aw: number, ad: number,
    bx: number, bz: number, bw: number, bd: number): boolean {
  return ax < bx + bw && ax + aw > bx && az < bz + bd && az + ad > bz;
}

export function defaultHouseInterior(kind: HouseKind): HouseInterior {
  const layout = houseLayouts[kind];
  const rooms: Record<string, HouseRoomStyle> = {};
  for (const room of layout.rooms) {
    rooms[room.id] = { floor: defaultFloorId, wall: defaultWallId };
  }
  const doors: Record<string, string> = {};
  for (const key of layoutDoorKeys(layout)) {
    doors[key] = defaultDoorId;
  }
  return { rooms, doors, furniture: [] };
}

export function roomAtCell(layout: HouseLayoutDef, x: number, z: number): RoomDef | undefined {
  if (!Number.isInteger(x) || !Number.isInteger(z)) return undefined;
  return layout.rooms.find(
    (room) => x >= room.x && x < room.x + room.w && z >= room.z && z < room.z + room.d,
  );
}

export function furnitureSpan(def: { w: number, d: number }, turn: number): { w: number, d: number } {
  const odd = ((turn % 2) + 2) % 2 === 1;
  return odd ? { w: def.d, d: def.w } : { w: def.w, d: def.d };
}

export function isWallBackingValid(
  layout: HouseLayoutDef,
  room: RoomDef,
  x: number,
  z: number,
  w: number,
  d: number,
  turn: number,
): boolean {
  if (!Number.isInteger(turn) || turn < 0 || turn > 3) return false;
  if (x < room.x || z < room.z || x + w > room.x + room.w || z + d > room.z + room.d) return false;
  if (turn === 0) {
    if (z !== room.z) return false;
    return !layout.doors.some(
      (door) => door.axis === 'x' && door.z === room.z && door.x >= x && door.x < x + w,
    );
  }
  if (turn === 1) {
    if (x !== room.x) return false;
    return !layout.doors.some(
      (door) => door.axis === 'z' && door.x === room.x && door.z >= z && door.z < z + d,
    );
  }
  if (turn === 2) {
    const southWallZ = room.z + room.d;
    if (z + d !== southWallZ) return false;
    if (layout.doors.some(
      (door) => door.axis === 'x' && door.z === southWallZ && door.x >= x && door.x < x + w,
    )) return false;
    const { entrance } = layout;
    if (entrance.wall === 'south' && southWallZ === entrance.z + 1 &&
        x < entrance.x + entrance.span && x + w > entrance.x) {
      return false;
    }
    return true;
  }
  // turn === 3: east wall
  const eastWallX = room.x + room.w;
  if (x + w !== eastWallX) return false;
  return !layout.doors.some(
    (door) => door.axis === 'z' && door.x === eastWallX && door.z >= z && door.z < z + d,
  );
}

export function canPlaceFurniture(
  layout: HouseLayoutDef,
  interior: HouseInterior,
  def: FurnitureDef,
  x: number,
  z: number,
  turn: number,
  ignoreUid?: number,
): boolean {
  if (!Number.isInteger(x) || !Number.isInteger(z) || !Number.isInteger(turn) || turn < 0 || turn > 3) {
    return false;
  }
  const { w, d } = furnitureSpan(def, turn);
  const room = roomAtCell(layout, x, z);
  if (!room) return false;
  if (x < room.x || z < room.z || x + w > room.x + room.w || z + d > room.z + room.d) return false;

  if (def.layer === 'solid') {
    const { entrance } = layout;
    if (rectsOverlap(x, z, w, d, entrance.x, entrance.z, entrance.span, 1)) return false;
  } else if (def.layer === 'wall') {
    if (!isWallBackingValid(layout, room, x, z, w, d, turn)) return false;
  }

  for (const placed of interior.furniture) {
    if (ignoreUid !== undefined && placed.uid === ignoreUid) continue;
    const other = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined;
    if (!other || other.layer !== def.layer) continue;
    if (def.layer === 'wall' && placed.turn !== turn) continue;
    const span = furnitureSpan(other, placed.turn);
    if (rectsOverlap(x, z, w, d, placed.x, placed.z, span.w, span.d)) return false;
  }
  return true;
}

export function nearestValidFurnitureSpot(
  layout: HouseLayoutDef,
  interior: HouseInterior,
  def: FurnitureDef,
  nearX: number,
  nearZ: number,
  preferredTurn: number,
  ignoreUid?: number,
): { x: number, z: number, turn: number } | null {
  const baseTurn = Number.isInteger(preferredTurn) ? ((preferredTurn % 4) + 4) % 4 : 0;
  const turns = [baseTurn, (baseTurn + 1) % 4, (baseTurn + 2) % 4, (baseTurn + 3) % 4];
  let best: { x: number, z: number, turn: number } | null = null;
  let bestDist = Infinity;
  let bestTurnOrder = Infinity;
  for (let z = 0; z < layout.depth; z++) {
    for (let x = 0; x < layout.width; x++) {
      const dist = (x - nearX) ** 2 + (z - nearZ) ** 2;
      if (dist > bestDist) continue;
      for (let order = 0; order < turns.length; order++) {
        if (dist === bestDist && order >= bestTurnOrder) break;
        const turn = turns[order];
        if (!canPlaceFurniture(layout, interior, def, x, z, turn, ignoreUid)) continue;
        best = { x, z, turn };
        bestDist = dist;
        bestTurnOrder = order;
        break;
      }
    }
  }
  return best;
}

export function countPlacedFurniture(
  houseInteriors: Readonly<Record<string, HouseInterior>> | undefined,
): Record<string, bigint> {
  const placed: Record<string, bigint> = {};
  if (!houseInteriors) return placed;
  for (const interior of Object.values(houseInteriors)) {
    for (const item of interior?.furniture ?? []) {
      placed[item.id] = (placed[item.id] ?? 0n) + 1n;
    }
  }
  return placed;
}

function discountConstructionPrice(world, base: bigint): bigint {
  if (base === 0n) return 0n;
  const level = managerPassiveLevel(world, 'construction');
  if (level <= 0) return base;
  const discounted = ceilDiv(base * BigInt(100 - level), 100n);
  return discounted > 1n ? discounted : 1n;
}

export function furnitureUnitPrice(world, id: string): bigint {
  if (!Object.hasOwn(furnitureById, id)) return undefined;
  return discountConstructionPrice(world, furnitureById[id].price);
}

export function furnitureQuote(world, id: string, movingExisting = false): { stock: bigint, cost: bigint } {
  const owned: bigint = (world.furnitureOwned && Object.hasOwn(world.furnitureOwned, id)
    ? world.furnitureOwned[id] : 0n) ?? 0n;
  const placed = countPlacedFurniture(world.houseInteriors)[id] ?? 0n;
  const stock = owned - placed;
  const cost = movingExisting || stock > 0n ? 0n : furnitureUnitPrice(world, id);
  return { stock, cost };
}

export function surfaceUnitPrice(world, kind: HouseSurfaceKind, id: string): bigint {
  const table = kind === 'floor' ? floorById : kind === 'wall' ? wallById : kind === 'door' ? doorById : null;
  if (!table || !Object.hasOwn(table, id)) return undefined;
  const base = table[id].price;
  return base === 0n ? 0n : discountConstructionPrice(world, base);
}

export function isSurfaceUnlocked(world, kind: HouseSurfaceKind, id: string): boolean {
  if (kind === 'floor') {
    if (!Object.hasOwn(floorById, id)) return false;
    return id === defaultFloorId || (Array.isArray(world.houseFloorsUnlocked) && world.houseFloorsUnlocked.includes(id));
  }
  if (kind === 'wall') {
    if (!Object.hasOwn(wallById, id)) return false;
    return id === defaultWallId || (Array.isArray(world.houseWallsUnlocked) && world.houseWallsUnlocked.includes(id));
  }
  if (kind === 'door') {
    if (!Object.hasOwn(doorById, id)) return false;
    return id === defaultDoorId || (Array.isArray(world.houseDoorsUnlocked) && world.houseDoorsUnlocked.includes(id));
  }
  return false;
}

export function getHouseInterior(world, instanceId: number): HouseInterior | undefined {
  if (!Number.isSafeInteger(instanceId) || instanceId <= 0) return undefined;
  const key = String(instanceId);
  return world?.houseInteriors && Object.hasOwn(world.houseInteriors, key)
    ? world.houseInteriors[key] : undefined;
}

export function houseHasFurniture(world, instanceId: number): boolean {
  const interior = getHouseInterior(world, instanceId);
  return Boolean(interior && interior.furniture.length > 0);
}

function findPlacedHouse(world, instanceId: number): { kind: HouseKind, instanceId: number } | undefined {
  if (!Number.isSafeInteger(instanceId) || instanceId <= 0) return undefined;
  return (world.decorations ?? []).find((item) => isHouseKind(item.kind) && item.instanceId === instanceId);
}

export function placeHouseFurniture(
  world,
  instanceId: number,
  furnitureId: string,
  x: number,
  z: number,
  turn: number,
  moveUid?: number | null,
  expectedCost?: bigint,
): boolean {
  if (typeof furnitureId !== 'string' || !Object.hasOwn(furnitureById, furnitureId)) return false;
  if (!Number.isInteger(x) || !Number.isInteger(z) || !Number.isInteger(turn) || turn < 0 || turn > 3) return false;
  const house = findPlacedHouse(world, instanceId);
  if (!house) return false;
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return false;
  const layout = houseLayouts[house.kind];
  const def = furnitureById[furnitureId];
  const key = String(instanceId);

  const moving = moveUid !== undefined && moveUid !== null;
  if (moving) {
    if (!Number.isSafeInteger(moveUid) || moveUid <= 0) return false;
    const index = interior.furniture.findIndex((item) => item.uid === moveUid);
    if (index < 0) return false;
    const current = interior.furniture[index];
    if (current.id !== furnitureId) return false;
    if (current.x === x && current.z === z && current.turn === turn) return false;
    if (expectedCost !== undefined && expectedCost !== 0n) return false;
    if (!canPlaceFurniture(layout, interior, def, x, z, turn, moveUid)) return false;
    const nextFurniture = interior.furniture.map((item, idx) =>
      idx === index ? { ...item, x, z, turn } : item,
    );
    world.houseInteriors = {
      ...world.houseInteriors,
      [key]: { ...interior, furniture: nextFurniture },
    };
    return true;
  }

  if (!canPlaceFurniture(layout, interior, def, x, z, turn)) return false;
  const { cost } = furnitureQuote(world, furnitureId, false);
  if (typeof cost !== 'bigint' || (expectedCost !== undefined && expectedCost !== cost)) return false;
  if (cost > 0n && world.decorationShells < cost) return false;
  const nextSeq = (world.furnitureSequence ?? 0) + 1;
  if (!Number.isSafeInteger(nextSeq)) return false;

  if (cost > 0n) {
    world.decorationShells -= cost;
    const owned = (world.furnitureOwned && Object.hasOwn(world.furnitureOwned, furnitureId)
      ? world.furnitureOwned[furnitureId] : 0n) ?? 0n;
    world.furnitureOwned = { ...(world.furnitureOwned ?? {}), [furnitureId]: owned + 1n };
  }
  world.furnitureSequence = nextSeq;
  world.houseInteriors = {
    ...world.houseInteriors,
    [key]: {
      ...interior,
      furniture: [...interior.furniture, { uid: nextSeq, id: furnitureId, x, z, turn }],
    },
  };
  return true;
}

export function removeHouseFurniture(world, instanceId: number, uid: number): boolean {
  if (!Number.isSafeInteger(uid) || uid <= 0) return false;
  if (!findPlacedHouse(world, instanceId)) return false;
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return false;
  if (!interior.furniture.some((item) => item.uid === uid)) return false;
  world.houseInteriors = {
    ...world.houseInteriors,
    [String(instanceId)]: {
      ...interior,
      furniture: interior.furniture.filter((item) => item.uid !== uid),
    },
  };
  return true;
}

function resolveTargets(allowed: readonly string[], targetId: string | readonly string[]): string[] | null {
  if (targetId === 'all') return [...allowed];
  if (typeof targetId === 'string') return allowed.includes(targetId) ? [targetId] : null;
  if (!Array.isArray(targetId) || targetId.length === 0) return null;
  const seen = new Set<string>();
  const resolved: string[] = [];
  for (const id of targetId) {
    if (typeof id !== 'string' || !allowed.includes(id)) return null;
    if (!seen.has(id)) {
      seen.add(id);
      resolved.push(id);
    }
  }
  return resolved;
}

export function applyHouseSurface(
  world,
  instanceId: number,
  kind: HouseSurfaceKind,
  styleId: string,
  targetId: string | readonly string[],
  expectedCost?: bigint,
): boolean {
  if (kind !== 'floor' && kind !== 'wall' && kind !== 'door') return false;
  const house = findPlacedHouse(world, instanceId);
  if (!house) return false;
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return false;
  const layout = houseLayouts[house.kind];

  if (kind === 'door') {
    if (typeof styleId !== 'string' || !Object.hasOwn(doorById, styleId)) return false;
    const allKeys = layoutDoorKeys(layout);
    const targetDoorKeys = resolveTargets(allKeys, targetId);
    if (!targetDoorKeys) return false;

    const unlocked = isSurfaceUnlocked(world, kind, styleId);
    const currentDoor = (k: string) =>
      (interior.doors && Object.hasOwn(interior.doors, k) ? interior.doors[k] : undefined) ?? defaultDoorId;
    const changed = targetDoorKeys.some((k) => currentDoor(k) !== styleId);
    if (unlocked && !changed) return false;

    const cost = unlocked ? 0n : surfaceUnitPrice(world, kind, styleId);
    if (typeof cost !== 'bigint' || (expectedCost !== undefined && expectedCost !== cost)) return false;
    if (cost > 0n && world.decorationShells < cost) return false;

    if (cost > 0n) world.decorationShells -= cost;
    if (!unlocked) {
      const current = Array.isArray(world.houseDoorsUnlocked) ? world.houseDoorsUnlocked : [];
      if (!current.includes(styleId)) world.houseDoorsUnlocked = [...current, styleId];
    }
    const nextDoors: Record<string, string> = {};
    for (const k of allKeys) nextDoors[k] = currentDoor(k);
    for (const k of targetDoorKeys) nextDoors[k] = styleId;
    world.houseInteriors = {
      ...world.houseInteriors,
      [String(instanceId)]: { ...interior, doors: nextDoors },
    };
    return true;
  }

  const table = kind === 'floor' ? floorById : wallById;
  if (typeof styleId !== 'string' || !Object.hasOwn(table, styleId)) return false;

  const targetRoomIds = resolveTargets(layout.rooms.map((room) => room.id), targetId);
  if (!targetRoomIds) return false;

  const unlocked = isSurfaceUnlocked(world, kind, styleId);
  const changed = targetRoomIds.some((id) => interior.rooms[id]?.[kind] !== styleId);
  if (unlocked && !changed) return false;

  const cost = unlocked ? 0n : surfaceUnitPrice(world, kind, styleId);
  if (typeof cost !== 'bigint' || (expectedCost !== undefined && expectedCost !== cost)) return false;
  if (cost > 0n && world.decorationShells < cost) return false;

  if (cost > 0n) world.decorationShells -= cost;
  if (!unlocked) {
    const listKey = kind === 'floor' ? 'houseFloorsUnlocked' : 'houseWallsUnlocked';
    const current = Array.isArray(world[listKey]) ? world[listKey] : [];
    if (!current.includes(styleId)) world[listKey] = [...current, styleId];
  }
  const nextRooms = { ...interior.rooms };
  for (const id of targetRoomIds) {
    const prev = nextRooms[id] ?? { floor: defaultFloorId, wall: defaultWallId };
    nextRooms[id] = { ...prev, [kind]: styleId };
  }
  world.houseInteriors = {
    ...world.houseInteriors,
    [String(instanceId)]: { ...interior, rooms: nextRooms },
  };
  return true;
}
