import {
  defaultDoorId, defaultFloorId, defaultHouseRoofColor, defaultWallId, doorById, floorById, furnitureById,
  houseLayouts, isHouseKind, isHouseRoofColorId, layoutDoorKeys, roomContainsCell, roomContainsFootprint, wallById,
  type FurnitureDef, type HouseKind, type HouseLayoutDef, type HouseRoofColorId, type RoomDef,
} from './house-catalog.ts';
import { managerPassiveLevel } from './manager-affinity.ts';

export type HouseSurfaceKind = 'floor' | 'wall' | 'door';
export type HouseRoomStyle = { floor: string, wall: string };
export type PlacedFurniture = {
  uid: number,
  id: string,
  x: number,
  z: number,
  turn: number,
  lightColor?: number,
  lightBrightness?: number,
};
export type FurnitureLightOverride = {
  lightColor?: number | null,
  lightBrightness?: number | null,
};
export type NormalizedFurnitureLight = {
  lightColor?: number,
  lightBrightness?: number,
};
export type HouseInterior = {
  name?: string,
  roofColor?: HouseRoofColorId,
  rooms: Record<string, HouseRoomStyle>,
  doors: Record<string, string>,
  furniture: PlacedFurniture[],
};

export const HOUSE_NAME_MAX_WEIGHT = 20;

const controlCharsPattern = /[\u0000-\u001F\u007F-\u009F]/g;

export function houseNameCharWeight(char: string): number {
  const code = char.codePointAt(0);
  if (code === undefined) return 0;
  if (
    (code >= 0x1100 && code <= 0x115f) ||
    (code >= 0x2329 && code <= 0x232a) ||
    (code >= 0x2600 && code <= 0x27bf) ||
    (code >= 0x2e80 && code <= 0x303e) ||
    (code >= 0x3040 && code <= 0x33ff) ||
    (code >= 0x3400 && code <= 0x4dbf) ||
    (code >= 0x4e00 && code <= 0xa4cf) ||
    (code >= 0xac00 && code <= 0xd7a3) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe10 && code <= 0xfe19) ||
    (code >= 0xfe30 && code <= 0xfe6f) ||
    (code >= 0xff01 && code <= 0xff60) ||
    (code >= 0xffe0 && code <= 0xffe6) ||
    (code >= 0x1f000 && code <= 0x1faff) ||
    (code >= 0x20000 && code <= 0x2fffd) ||
    (code >= 0x30000 && code <= 0x3fffd)
  ) {
    return 2;
  }
  return 1;
}

export function houseNameWeight(value: string): number {
  let weight = 0;
  for (const ch of Array.from(value)) {
    weight += houseNameCharWeight(ch);
  }
  return weight;
}

export function stripControlChars(value: string): string {
  return value.replace(controlCharsPattern, '');
}

export function truncateByWeight(value: string, maxWeight: number = HOUSE_NAME_MAX_WEIGHT): string {
  let weight = 0;
  let result = '';
  for (const ch of Array.from(value)) {
    const nextWeight = weight + houseNameCharWeight(ch);
    if (nextWeight > maxWeight) break;
    weight = nextWeight;
    result += ch;
  }
  return result;
}

export function normalizeHouseName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = stripControlChars(raw).trim();
  if (!cleaned || houseNameWeight(cleaned) > HOUSE_NAME_MAX_WEIGHT) return null;
  return cleaned;
}

export function normalizeHouseRoofColor(
  kind: HouseKind,
  raw: unknown,
): { ok: true, roofColor?: HouseRoofColorId } | { ok: false } {
  if (!isHouseKind(kind)) return { ok: false };
  if (raw === undefined || raw === null) return { ok: true };
  if (isHouseRoofColorId(raw)) {
    return raw === defaultHouseRoofColor[kind] ? { ok: true } : { ok: true, roofColor: raw };
  }
  return { ok: false };
}

export function normalizeFurnitureLight(
  furnitureId: string,
  raw?: FurnitureLightOverride | null,
): NormalizedFurnitureLight | null {
  if (raw === undefined || raw === null) return {};
  if (typeof raw !== 'object' || Array.isArray(raw)) return null;
  const hasColor = raw.lightColor !== undefined && raw.lightColor !== null;
  const hasBrightness = raw.lightBrightness !== undefined && raw.lightBrightness !== null;
  const def = typeof furnitureId === 'string' && Object.hasOwn(furnitureById, furnitureId)
    ? furnitureById[furnitureId] : undefined;
  if (!def?.light) {
    return hasColor || hasBrightness ? null : {};
  }
  const result: NormalizedFurnitureLight = {};
  if (hasColor) {
    const color = raw.lightColor;
    if (typeof color !== 'number' || !Number.isInteger(color) || color < 0 || color > 0xffffff) return null;
    const normalizedColor = color === 0 ? 0 : color;
    if (normalizedColor !== def.light.color) result.lightColor = normalizedColor;
  }
  if (hasBrightness) {
    const brightness = raw.lightBrightness;
    if (typeof brightness !== 'number' || !Number.isInteger(brightness) || brightness < 0 || brightness > 200) {
      return null;
    }
    const normalizedBrightness = brightness === 0 ? 0 : brightness;
    if (normalizedBrightness !== 100) result.lightBrightness = normalizedBrightness;
  }
  return result;
}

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
  return layout.rooms.find((room) => roomContainsCell(room, x, z));
}

type Cell = { readonly x: number, readonly z: number };
// Layouts are frozen catalog definitions, so the cells of each are found once and shared by all callers.
const doorClearance = new WeakMap<HouseLayoutDef, readonly Cell[]>();

export function doorClearanceCells(layout: HouseLayoutDef): readonly Cell[] {
  const known = doorClearance.get(layout);
  if (known) return known;
  const cells: Array<{ x: number, z: number }> = [];
  const seen = new Set<string>();
  const add = (x: number, z: number) => {
    if (roomAtCell(layout, x, z) === undefined) return;
    const key = `${x},${z}`;
    if (seen.has(key)) return;
    seen.add(key);
    cells.push({ x, z });
  };
  const { entrance } = layout;
  for (let i = 0; i < entrance.span; i++) {
    add(entrance.x + i, entrance.z);
  }
  for (const door of layout.doors) {
    if (door.axis === 'x') {
      add(door.x, door.z - 1);
      add(door.x, door.z);
    } else if (door.axis === 'z') {
      add(door.x - 1, door.z);
      add(door.x, door.z);
    }
  }
  doorClearance.set(layout, cells);
  return cells;
}

export function overlapsDoorClearance(
  layout: HouseLayoutDef,
  x: number,
  z: number,
  w: number,
  d: number,
): boolean {
  for (const cell of doorClearanceCells(layout)) {
    if (cell.x >= x && cell.x < x + w && cell.z >= z && cell.z < z + d) return true;
  }
  return false;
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
  if (!roomContainsFootprint(room, x, z, w, d)) return false;
  if (turn === 0) {
    for (let cx = x; cx < x + w; cx++) {
      if (roomContainsCell(room, cx, z - 1)) return false;
      if (layout.doors.some((door) => door.axis === 'x' && door.z === z && door.x === cx)) return false;
    }
    return true;
  }
  if (turn === 1) {
    for (let cz = z; cz < z + d; cz++) {
      if (roomContainsCell(room, x - 1, cz)) return false;
      if (layout.doors.some((door) => door.axis === 'z' && door.x === x && door.z === cz)) return false;
    }
    return true;
  }
  if (turn === 2) {
    const southWallZ = z + d;
    const { entrance } = layout;
    const isEntranceWall = entrance.wall === 'south' && southWallZ === entrance.z + 1;
    for (let cx = x; cx < x + w; cx++) {
      if (roomContainsCell(room, cx, southWallZ)) return false;
      if (layout.doors.some((door) => door.axis === 'x' && door.z === southWallZ && door.x === cx)) return false;
      if (isEntranceWall && cx >= entrance.x && cx < entrance.x + entrance.span) return false;
    }
    return true;
  }
  // turn === 3: east wall
  const eastWallX = x + w;
  for (let cz = z; cz < z + d; cz++) {
    if (roomContainsCell(room, eastWallX, cz)) return false;
    if (layout.doors.some((door) => door.axis === 'z' && door.x === eastWallX && door.z === cz)) return false;
  }
  return true;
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
  if (!roomContainsFootprint(room, x, z, w, d)) return false;

  if (def.layer === 'solid') {
    if (overlapsDoorClearance(layout, x, z, w, d)) return false;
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
  lightOverride?: FurnitureLightOverride | null,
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
    let nextLightColor = current.lightColor;
    let nextLightBrightness = current.lightBrightness;
    if (lightOverride !== undefined) {
      const normalizedLight = normalizeFurnitureLight(furnitureId, lightOverride);
      if (normalizedLight === null) return false;
      nextLightColor = normalizedLight.lightColor;
      nextLightBrightness = normalizedLight.lightBrightness;
    }
    if (
      current.x === x && current.z === z && current.turn === turn &&
      current.lightColor === nextLightColor && current.lightBrightness === nextLightBrightness
    ) return false;
    if (expectedCost !== undefined && expectedCost !== 0n) return false;
    if (!canPlaceFurniture(layout, interior, def, x, z, turn, moveUid)) return false;
    const updated: PlacedFurniture = {
      uid: current.uid,
      id: current.id,
      x,
      z,
      turn,
      ...(nextLightColor !== undefined && { lightColor: nextLightColor }),
      ...(nextLightBrightness !== undefined && { lightBrightness: nextLightBrightness }),
    };
    const nextFurniture = interior.furniture.map((item, idx) =>
      idx === index ? updated : item,
    );
    world.houseInteriors = {
      ...world.houseInteriors,
      [key]: { ...interior, furniture: nextFurniture },
    };
    return true;
  }

  const normalizedLight = normalizeFurnitureLight(furnitureId, lightOverride);
  if (normalizedLight === null) return false;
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
  const placed: PlacedFurniture = { uid: nextSeq, id: furnitureId, x, z, turn, ...normalizedLight };
  world.houseInteriors = {
    ...world.houseInteriors,
    [key]: {
      ...interior,
      furniture: [...interior.furniture, placed],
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

export function renameHouse(world, instanceId: number, rawName: string): boolean {
  if (!findPlacedHouse(world, instanceId)) return false;
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return false;
  const normalized = normalizeHouseName(rawName);
  if (normalized === null) return false;
  if (interior.name === normalized) return false;
  world.houseInteriors = {
    ...world.houseInteriors,
    [String(instanceId)]: { ...interior, name: normalized },
  };
  return true;
}

export function setHouseRoofColor(
  world,
  instanceId: number,
  rawColor: HouseRoofColorId | null | undefined,
): boolean {
  const house = findPlacedHouse(world, instanceId);
  if (!house) return false;
  const interior = getHouseInterior(world, instanceId);
  if (!interior) return false;
  const normalized = normalizeHouseRoofColor(house.kind, rawColor);
  if (!normalized.ok) return false;
  if (interior.roofColor === normalized.roofColor) return false;
  const { roofColor: _prevRoofColor, ...rest } = interior;
  const nextInterior: HouseInterior = normalized.roofColor === undefined
    ? rest
    : { ...rest, roofColor: normalized.roofColor };
  world.houseInteriors = {
    ...world.houseInteriors,
    [String(instanceId)]: nextInterior,
  };
  return true;
}

export type HouseQualification = {
  readonly qualified: boolean,
  readonly everyRoomLit: boolean,
  readonly hasBed: boolean,
  readonly hasToilet: boolean,
  readonly hasBath: boolean,
  readonly hasStove: boolean,
  readonly hasDiningTable: boolean,
  readonly unlitRoomIds: readonly string[],
};

export function evaluateHouseQualification(
  layout: HouseLayoutDef,
  interior: HouseInterior | undefined,
): HouseQualification {
  const litRoomIds = new Set<string>();
  let hasBed = false;
  let hasToilet = false;
  let hasBath = false;
  let hasStove = false;
  let hasDiningTable = false;

  const furniture = Array.isArray(interior?.furniture) ? interior.furniture : [];
  for (const placed of furniture) {
    if (!placed || typeof placed.id !== 'string' || !Object.hasOwn(furnitureById, placed.id)) continue;
    const def = furnitureById[placed.id];
    if (def.sub === 'bedroomBed') hasBed = true;
    else if (def.sub === 'toiletFixture') hasToilet = true;
    else if (def.sub === 'bathroomTub') hasBath = true;
    else if (def.sub === 'kitchenCounter') hasStove = true;
    else if (def.sub === 'kitchenDining') hasDiningTable = true;

    if (Boolean(def.light)) {
      const room = roomAtCell(layout, placed.x, placed.z);
      if (room) litRoomIds.add(room.id);
    }
  }

  const unlitRoomIds: string[] = [];
  for (const room of layout.rooms) {
    if (!litRoomIds.has(room.id)) unlitRoomIds.push(room.id);
  }
  const everyRoomLit = layout.rooms.length > 0 && unlitRoomIds.length === 0;
  const qualified = everyRoomLit && hasBed && hasToilet && hasBath && hasStove && hasDiningTable;

  return {
    qualified,
    everyRoomLit,
    hasBed,
    hasToilet,
    hasBath,
    hasStove,
    hasDiningTable,
    unlitRoomIds,
  };
}

export function isQualifiedHouse(
  layout: HouseLayoutDef,
  interior: HouseInterior | undefined,
): boolean {
  return evaluateHouseQualification(layout, interior).qualified;
}
