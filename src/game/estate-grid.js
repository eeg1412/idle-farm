// Estate grid: footprints, collision, placement, housing and population, map expansion, farm-sale ghosts and
// the schemaVersion 3 → 4 layout migration. Pure logic: no PixiJS, DOM, storage or real clock. Every write
// returns true on success and false without touching the world; callers commit through the save queue.
import { coinScale } from './coin-scale.js';
import { buyFacility, buyStation, facilityOffer, productionPurchaseCost, stationOffer } from './world.js';

export const managementBuildingIds = ['field', 'livestock', 'fish', 'mine', 'processing', 'refining'];
export const townBuildingIds = ['operations', 'tasks', 'merchant', 'orders', 'research', 'warehouse'];
export const estateBuildingIds = [...managementBuildingIds, ...townBuildingIds];
export const productionTypes = ['C', 'L', 'F', 'M', 'I', 'P'];
export const decorKinds = ['road', 'tree', 'flower', 'bench', 'lamp', 'fence', 'well'];
export const estateBaseSide = 26;
export const estateMaxSide = 50;
// Sides below 26 come from development saves made before the base side grew; they convert on load.
const legacyMinSide = 16;
export const estateExpansionStep = 4;
export const houseMaxLevel = 5;
export const populationPerHouseLevel = 4;

const facilityKinds = ['C', 'L', 'F', 'M'];
const stationKinds = ['I', 'P'];
const ghostTypes = [...productionTypes, 'house'];
const expansionShift = estateExpansionStep / 2;

const labels = {
  field: '农业中心', livestock: '畜牧中心', fish: '渔业中心', mine: '矿业中心', processing: '料坊中心', refining: '工房中心',
  operations: '经营', tasks: '任务', merchant: '行脚商', orders: '订单中心', research: '研发', warehouse: '仓库',
  C: '田地', L: '畜棚', F: '鱼塘', M: '矿洞', I: '料坊', P: '工房',
  road: '道路', tree: '树', flower: '花丛', bench: '长椅', lamp: '路灯', fence: '栅栏', well: '水井',
};
export const productionLabels = Object.fromEntries(productionTypes.map((type) => [type, labels[type]]));

// The management building each production line type spirals out from when auto-placed.
const homeBuilding = { C: 'field', L: 'livestock', F: 'fish', M: 'mine', I: 'processing', P: 'refining' };

// Building footprints (width × depth at facing 0, x × y), estate-grid task card 2.1: town buildings use
// their model's horizontal bounding box divided by 3.2 ink units per cell, rounded up; the six management
// buildings are 3 × 3 (they are being remodelled to that footprint).
// The merchant's 2 × 2 holds the stall on the back row (local y 0) and the merchant's sleeping ground on the
// front row (local y 1); the whole block collides, so no other element can take the sleeping ground.
const buildingFootprints = {
  operations: [3, 2], tasks: [2, 2], merchant: [2, 2], orders: [3, 2], research: [2, 2], warehouse: [3, 2],
  field: [3, 3], livestock: [3, 3], fish: [3, 3], mine: [3, 3], processing: [3, 3], refining: [3, 3],
};

// Default town template: a 16 × 16 block (top-left cells, facing 0) placed with townOffset, i.e. shifted
// +5 to the centre of the 26 × 26 base map and a further 2 per expansion step on larger maps. Town
// buildings and houses fill the top rows; management buildings sit in two bands with free 2 × 2 room to
// the right of each. Template coordinates:
//   y 0–1   tasks [0,0] 2×2, merchant [3,0] 2×2 (x 5–7 left open), operations [8,0] 3×2, orders [12,0] 3×2
//   y 3–4   warehouse [0,3] 3×2, research [4,3] 2×2, houses [11,3] [14,3]
//   y 6–8   fish [0,6], mine [5,6], livestock [10,6] (3×3 each; 2-wide room at x 3–4, 8–9, 13–14)
//   y 11–14 field [0,11] with fields [3,11] [3,13], processing [5,11] with slot [8,11],
//           refining [11,11] with slot [14,11]
const defaultBuildings = {
  tasks: [0, 0], merchant: [3, 0], operations: [8, 0], orders: [12, 0],
  warehouse: [0, 3], research: [4, 3],
  fish: [0, 6], mine: [5, 6], livestock: [10, 6],
  field: [0, 11], processing: [5, 11], refining: [11, 11],
};
const defaultHouses = [[11, 3], [14, 3]];

// Default road network (facing 0). A building's front edge at facing 0 is its grid +y side (row y + h, the
// side toward the camera, as the map view draws it). Rows 2, 5 and 9 run the full width and touch the
// fronts of the top-row town buildings, the warehouse and research, and the three upper management
// buildings; row 14 touches the fronts of field, processing and refining. Column 7 (rows 3–4), column 15
// (rows 6–8) and column 10 (rows 10–13) join the rows; row 15 (x 2–5) runs around the second free field.
// Roads keep off the 2-wide production room beside each management building (x 3–4, 8–9, 13–14 in rows
// 6–8 and 11–13). 75 cells, all connected.
const roadSegments = [
  [0, 2, 15, 2], [0, 5, 15, 5], [0, 9, 15, 9],
  [7, 3, 7, 4], [15, 6, 15, 8], [10, 10, 10, 13],
  [0, 14, 2, 14], [5, 14, 15, 14], [2, 15, 5, 15],
];
const defaultRoads = roadSegments.flatMap(([x1, y1, x2, y2]) => {
  const cells = [];
  for (let y = y1; y <= y2; y += 1) for (let x = x1; x <= x2; x += 1) cells.push([x, y]);
  return cells;
});
export const defaultRoadCells = () => defaultRoads.map(([x, y]) => [x, y]);
const defaultProduction = { C: [[3, 11], [3, 13]], I: [8, 11], P: [14, 11] };
const townTemplateSide = 16;
// Shift that centres the town template on a side × side map: 5 on the 26 base map.
const townOffset = (side) => (side - townTemplateSide) / 2;

const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;
const isCell = (value) => Array.isArray(value) && value.length === 2 && value.every(Number.isSafeInteger);
// Facing: 0–3, each step a 90° clockwise turn; 0 is the default facing. Records saved before facing read as 0.
export const estateDirs = [0, 1, 2, 3];
const isDir = (dir) => estateDirs.includes(dir);
const dirOf = (dir) => dir ?? 0;
// Placed cell [x, y] or [x, y, dir] (dir missing reads as 0).
const isPlacement = (value) => Array.isArray(value) && (value.length === 2 || value.length === 3) &&
  Number.isSafeInteger(value[0]) && Number.isSafeInteger(value[1]) && isDir(dirOf(value[2]));
// Roads join by adjacency and cannot be turned.
const turnable = (type) => type !== 'road';

// Footprint [width, depth] at facing 0.
export function estateFootprint(typeOrId) {
  if (Object.hasOwn(buildingFootprints, typeOrId)) return [...buildingFootprints[typeOrId]];
  if (productionTypes.includes(typeOrId) || typeOrId === 'house') return [2, 2];
  if (decorKinds.includes(typeOrId)) return [1, 1];
  return null;
}

// Footprint after turning: width and height swap for odd facings, so bounds and collisions follow the turn.
export function orientedFootprint(type, dir = 0) {
  const footprint = estateFootprint(type);
  if (!footprint || !isDir(dir)) return null;
  return dir % 2 ? [footprint[1], footprint[0]] : footprint;
}

// World cell of local cell [lx, ly] (given at facing 0) of an element at [x, y] facing `dir`: the cell centre
// turns clockwise about the footprint centre, 90° per facing step.
function rotatedLocalCell(type, x, y, dir, [lx, ly]) {
  const [w, h] = estateFootprint(type);
  let px = lx + 0.5 - w / 2;
  let py = ly + 0.5 - h / 2;
  for (let step = 0; step < dir; step += 1) [px, py] = [-py, px];
  const [ow, oh] = orientedFootprint(type, dir);
  return [Math.round(x + ow / 2 + px - 0.5), Math.round(y + oh / 2 + py - 0.5)];
}

// The merchant's sleeping ground (local rectangle [0, 1]–[1, 1], the front row at facing 0) as a world-cell
// rectangle, facing as the stall. The square footprint keeps its cells when turned; for the merchant at
// [x, y] each facing gives: 0 → [x, y+1] 2 × 1; 1 → [x, y] 1 × 2; 2 → [x, y] 2 × 1; 3 → [x+1, y] 1 × 2.
export function merchantCampArea(world) {
  const [x, y, dir] = world.estate.buildings.merchant;
  const facing = dirOf(dir);
  const [ax, ay] = rotatedLocalCell('merchant', x, y, facing, [0, 1]);
  const [bx, by] = rotatedLocalCell('merchant', x, y, facing, [1, 1]);
  return { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(ax - bx) + 1, h: Math.abs(ay - by) + 1, dir: facing };
}

// Top-left cell after turning in place: the footprint turns about its centre and snaps to the grid,
// new = old + (old size − new size) / 2 per axis, rounded down when turning to an odd facing and up when
// turning to an even facing. The rounding alternates so that turns never drift: a 3 × 2 footprint at
// facing 0 goes (0, 0) → (0, −1) → (0, 0) → (0, −1) → (0, 0) over facings 1, 2, 3, 0, and turning between
// facings of the same parity (same shape) keeps the cell. Square footprints always keep their cell.
export function turnedPlacement(type, x, y, fromDir, toDir) {
  const from = orientedFootprint(type, fromDir);
  const to = orientedFootprint(type, toDir);
  if (!from || !to) return null;
  const round = toDir % 2 ? Math.floor : Math.ceil;
  return [x + round((from[0] - to[0]) / 2), y + round((from[1] - to[1]) / 2)];
}

function sameRef(a, b) {
  if (!a || !b || a.group !== b.group) return false;
  if (a.group === 'building') return a.id === b.id;
  if (a.group === 'facility' || a.group === 'station') return a.kind === b.kind && a.index === b.index;
  return a.index === b.index;
}

// Every placed element (ghosts excluded: they occupy no cell).
function occupants(world) {
  const list = [];
  for (const id of estateBuildingIds) {
    const [x, y, dir] = world.estate.buildings[id];
    list.push({ ref: { group: 'building', id }, type: id, x, y, dir: dirOf(dir) });
  }
  for (const kind of facilityKinds) {
    (world.facilities[kind] ?? []).forEach((slot, index) => {
      list.push({ ref: { group: 'facility', kind, index }, type: kind, x: slot.tile[0], y: slot.tile[1],
        dir: dirOf(slot.tile[2]) });
    });
  }
  for (const kind of stationKinds) {
    (world.stations[kind] ?? []).forEach((slot, index) => {
      list.push({ ref: { group: 'station', kind, index }, type: kind, x: slot.tile[0], y: slot.tile[1],
        dir: dirOf(slot.tile[2]) });
    });
  }
  world.housing.houses.forEach((house, index) => {
    list.push({ ref: { group: 'house', index }, type: 'house', x: house.x, y: house.y, dir: dirOf(house.dir),
      level: house.level });
  });
  world.estate.decor.forEach((entry, index) => {
    list.push({ ref: { group: 'decor', index }, type: entry.kind, x: entry.x, y: entry.y, dir: dirOf(entry.dir) });
  });
  return list;
}

function newGrid(side) {
  return { side, cells: new Uint8Array(side * side) };
}

// The turned footprint must lie inside the map and on free cells.
function fits(grid, type, x, y, dir = 0) {
  const footprint = orientedFootprint(type, dir);
  if (!footprint || !Number.isSafeInteger(x) || !Number.isSafeInteger(y)) return false;
  const [w, h] = footprint;
  if (x < 0 || y < 0 || x + w > grid.side || y + h > grid.side) return false;
  for (let row = y; row < y + h; row += 1) {
    for (let column = x; column < x + w; column += 1) if (grid.cells[row * grid.side + column]) return false;
  }
  return true;
}

function mark(grid, type, x, y, dir = 0) {
  const [w, h] = orientedFootprint(type, dir);
  for (let row = y; row < y + h; row += 1) {
    for (let column = x; column < x + w; column += 1) grid.cells[row * grid.side + column] = 1;
  }
}

// `side` and `offset` describe a hypothetical larger map whose existing elements sit `offset` cells further in.
function occupancy(world, ignoreRef = null, side = world.estate.side, offset = 0) {
  const grid = newGrid(side);
  for (const entry of occupants(world)) {
    if (!sameRef(entry.ref, ignoreRef)) mark(grid, entry.type, entry.x + offset, entry.y + offset, entry.dir);
  }
  return grid;
}

function overlaps(typeA, ax, ay, adir, typeB, bx, by, bdir) {
  const [aw, ah] = orientedFootprint(typeA, adir);
  const [bw, bh] = orientedFootprint(typeB, bdir);
  return ax < bx + bw && bx < ax + aw && ay < by + bh && by < ay + ah;
}

// ----- Reads -----

export function estateElements(world) {
  return occupants(world).map(({ ref, type, x, y, dir, level }) => {
    const [w, h] = orientedFootprint(type, dir);
    const element = { ref, type, x, y, dir, w, h, label: type === 'house' ? `住房${level}级` : labels[type] };
    if (type === 'house') element.level = level;
    return element;
  });
}

export function estateGhosts(world) {
  return world.estate.ghosts.map(({ type, x, y, dir }, index) => {
    const [w, h] = orientedFootprint(type, dirOf(dir));
    return { index, type, x, y, dir: dirOf(dir), w, h };
  });
}

// `dir` turns the footprint (odd facings swap width and height); roads accept only facing 0.
export function canPlace(world, type, x, y, ignoreRef = null, dir = 0) {
  if (!turnable(type) && dir !== 0) return false;
  return fits(occupancy(world, ignoreRef), type, x, y, dir);
}

const lineCount = (world, type) => (facilityKinds.includes(type) ? world.facilities[type] : world.stations[type]).length;

export function populationStatus(world) {
  const used = facilityKinds.reduce((sum, kind) => sum + world.facilities[kind].length, 0) +
    stationKinds.reduce((sum, kind) => sum + world.stations[kind].length, 0);
  const capacity = world.housing.houses.reduce((sum, house) => sum + populationPerHouseLevel * house.level, 0);
  return { used, capacity, free: Math.max(0, capacity - used) };
}

// ----- Offers -----

// Base price of the next population block (a new house or one house level): B(u) = 300m × 3^u.
function housePrice(bought) {
  return 300n * coinScale * 3n ** BigInt(bought);
}

function houseUpgradePrice(bought) {
  return ceilDiv(housePrice(bought) * 60n, 100n);
}

export function productionBuildOffer(world, type) {
  if (!productionTypes.includes(type)) return null;
  const quote = facilityKinds.includes(type) ? facilityOffer(world, type) : stationOffer(world, type);
  if (!quote) return null;
  return { cost: quote.cost, affordable: quote.affordable, populationOk: populationStatus(world).free >= 1,
    atLimit: quote.atLimit };
}

export function houseBuildOffer(world) {
  const cost = housePrice(world.housing.bought);
  return { cost, affordable: world.coins >= cost, atMax: false };
}

export function houseUpgradeOffer(world, index) {
  if (!Number.isInteger(index)) return null;
  const house = world.housing.houses[index];
  if (!house) return null;
  const atMax = house.level >= houseMaxLevel;
  const cost = houseUpgradePrice(world.housing.bought);
  return { cost, affordable: !atMax && world.coins >= cost, atMax };
}

export function expansionOffer(world) {
  const { side, expansions } = world.estate;
  const atMax = side >= estateMaxSide;
  const cost = 5000n * coinScale * 1000n ** BigInt(expansions);
  return { cost, affordable: !atMax && world.coins >= cost, atMax, side, nextSide: atMax ? side : side + estateExpansionStep };
}

export function ghostRebuildOffer(world, index) {
  if (!Number.isInteger(index)) return null;
  const ghost = world.estate.ghosts[index];
  if (!ghost) return null;
  const placeable = canPlace(world, ghost.type, ghost.x, ghost.y, null, dirOf(ghost.dir));
  if (ghost.type === 'house') {
    const { cost, affordable } = houseBuildOffer(world);
    return { type: 'house', cost, affordable, populationOk: true, atLimit: false, placeable };
  }
  const offer = productionBuildOffer(world, ghost.type);
  return { type: ghost.type, ...offer, placeable };
}

// Simulates rebuilding this type's ghosts in index order and stops at the first one that lacks coins,
// population, capacity or free cells; `cost` sums the ghosts that would be rebuilt.
export function ghostBatchOffer(world, type) {
  if (!ghostTypes.includes(type)) return null;
  const house = type === 'house';
  const grid = occupancy(world);
  let coins = world.coins;
  let free = populationStatus(world).free;
  let owned = house ? 0 : lineCount(world, type);
  let bought = world.housing.bought;
  let count = 0;
  let rebuildable = 0;
  let cost = 0n;
  let stopped = false;
  for (const ghost of world.estate.ghosts) {
    if (ghost.type !== type) continue;
    count += 1;
    if (stopped) continue;
    const price = house ? housePrice(bought) : productionPurchaseCost(world, type, owned);
    const dir = dirOf(ghost.dir);
    if (price === null || coins < price || (!house && free < 1) || !fits(grid, type, ghost.x, ghost.y, dir)) {
      stopped = true;
      continue;
    }
    coins -= price;
    cost += price;
    rebuildable += 1;
    mark(grid, type, ghost.x, ghost.y, dir);
    if (house) bought += 1;
    else {
      owned += 1;
      free -= 1;
    }
  }
  return { count, rebuildable, cost };
}

// ----- Writes -----

// Called by every building placement (new, rebuilt or moved); decor does not clear ghosts.
export function clearGhostsUnder(world, type, x, y, dir = 0) {
  world.estate.ghosts = world.estate.ghosts.filter((ghost) =>
    !overlaps(type, x, y, dir, ghost.type, ghost.x, ghost.y, dirOf(ghost.dir)));
}

export function buildProduction(world, type, x, y, dir = 0) {
  const offer = productionBuildOffer(world, type);
  if (!offer?.affordable || offer.atLimit || !offer.populationOk || !canPlace(world, type, x, y, null, dir)) return false;
  return facilityKinds.includes(type) ? buyFacility(world, type, [x, y, dir]) : buyStation(world, type, [x, y, dir]);
}

export function buildHouse(world, x, y, dir = 0) {
  const offer = houseBuildOffer(world);
  if (!offer.affordable || !canPlace(world, 'house', x, y, null, dir)) return false;
  world.coins -= offer.cost;
  world.housing.houses.push({ level: 1, x, y, dir });
  world.housing.bought += 1;
  clearGhostsUnder(world, 'house', x, y, dir);
  return true;
}

export function upgradeHouse(world, index) {
  const offer = houseUpgradeOffer(world, index);
  if (!offer?.affordable) return false;
  world.coins -= offer.cost;
  world.housing.houses[index].level += 1;
  world.housing.bought += 1;
  return true;
}

function locate(world, ref) {
  if (!ref || typeof ref !== 'object') return null;
  if (ref.group === 'building') {
    if (!estateBuildingIds.includes(ref.id)) return null;
    const [x, y, dir] = world.estate.buildings[ref.id];
    return { type: ref.id, x, y, dir: dirOf(dir), set: (nx, ny, nd) => { world.estate.buildings[ref.id] = [nx, ny, nd]; } };
  }
  if (ref.group === 'facility' || ref.group === 'station') {
    const kinds = ref.group === 'facility' ? facilityKinds : stationKinds;
    if (!kinds.includes(ref.kind) || !Number.isInteger(ref.index)) return null;
    const slot = (ref.group === 'facility' ? world.facilities : world.stations)[ref.kind][ref.index];
    if (!slot) return null;
    return { type: ref.kind, x: slot.tile[0], y: slot.tile[1], dir: dirOf(slot.tile[2]),
      set: (nx, ny, nd) => { slot.tile = [nx, ny, nd]; } };
  }
  if (ref.group === 'house' || ref.group === 'decor') {
    if (!Number.isInteger(ref.index)) return null;
    const entry = ref.group === 'house' ? world.housing.houses[ref.index] : world.estate.decor[ref.index];
    if (!entry) return null;
    return { type: ref.group === 'house' ? 'house' : entry.kind, x: entry.x, y: entry.y, dir: dirOf(entry.dir),
      set: (nx, ny, nd) => { entry.x = nx; entry.y = ny; entry.dir = nd; } };
  }
  return null;
}

// Moves and/or turns an element; `dir` defaults to its current facing. A turn that keeps the element's
// current x, y turns in place (turnedPlacement gives the new top-left). The turned footprint is checked
// against the map bounds and other elements (the element itself is ignored), so a turn never leaves the grid.
export function moveElement(world, ref, x, y, dir) {
  const element = locate(world, ref);
  if (!element) return false;
  const facing = dir === undefined ? element.dir : dir;
  if (!isDir(facing)) return false;
  if (facing !== element.dir && x === element.x && y === element.y) {
    [x, y] = turnedPlacement(element.type, x, y, element.dir, facing);
  }
  if (!canPlace(world, element.type, x, y, ref, facing)) return false;
  element.set(x, y, facing);
  if (ref.group !== 'decor') clearGhostsUnder(world, element.type, x, y, facing);
  return true;
}

// All cells must be free, inside the map and distinct, or nothing is placed. Decor is free of charge.
// Every cell gets the same facing; roads ignore `dir` and always face 0.
export function placeDecor(world, kind, cells, dir = 0) {
  if (!decorKinds.includes(kind) || !Array.isArray(cells) || !cells.length) return false;
  const facing = turnable(kind) ? dir : 0;
  if (!isDir(facing)) return false;
  const grid = occupancy(world);
  for (const cell of cells) {
    if (!isCell(cell) || !fits(grid, kind, cell[0], cell[1], facing)) return false;
    mark(grid, kind, cell[0], cell[1], facing);
  }
  for (const [x, y] of cells) world.estate.decor.push({ kind, x, y, dir: facing });
  return true;
}

export function stowDecor(world, index) {
  if (!Number.isInteger(index) || !world.estate.decor[index]) return false;
  world.estate.decor.splice(index, 1);
  return true;
}

function shiftEstate(world, offset) {
  const { estate } = world;
  const shift = ([x, y, dir]) => [x + offset, y + offset, dirOf(dir)];
  for (const id of estateBuildingIds) estate.buildings[id] = shift(estate.buildings[id]);
  for (const entry of [...estate.decor, ...estate.ghosts, ...world.housing.houses]) {
    entry.x += offset;
    entry.y += offset;
  }
  for (const slot of [...facilityKinds.flatMap((kind) => world.facilities[kind]),
    ...stationKinds.flatMap((kind) => world.stations[kind])]) {
    slot.tile = shift(slot.tile);
  }
}

export function expandEstate(world) {
  const offer = expansionOffer(world);
  if (!offer.affordable) return false;
  world.coins -= offer.cost;
  world.estate.side = offer.nextSide;
  world.estate.expansions += 1;
  shiftEstate(world, expansionShift);
  return true;
}

export function rebuildGhost(world, index) {
  if (!Number.isInteger(index)) return false;
  const ghost = world.estate.ghosts[index];
  if (!ghost) return false;
  // A rebuilt element keeps the facing the ghost recorded.
  const dir = dirOf(ghost.dir);
  return ghost.type === 'house' ? buildHouse(world, ghost.x, ghost.y, dir)
    : buildProduction(world, ghost.type, ghost.x, ghost.y, dir);
}

export function cancelGhost(world, index) {
  if (!Number.isInteger(index) || !world.estate.ghosts[index]) return false;
  world.estate.ghosts.splice(index, 1);
  return true;
}

// Rebuilds this type's ghosts in index order, stopping at the first that cannot be rebuilt; returns the count.
export function rebuildGhosts(world, type) {
  if (!ghostTypes.includes(type)) return 0;
  let rebuilt = 0;
  for (;;) {
    const index = world.estate.ghosts.findIndex((ghost) => ghost.type === type);
    if (index < 0 || !rebuildGhost(world, index)) break;
    rebuilt += 1;
  }
  return rebuilt;
}

export function cancelGhosts(world, type) {
  if (!ghostTypes.includes(type)) return false;
  const before = world.estate.ghosts.length;
  world.estate.ghosts = world.estate.ghosts.filter((ghost) => ghost.type !== type);
  return world.estate.ghosts.length < before;
}

// ----- Layout, farm sale and migration (used by world.js and the save reader) -----

// Top-left cells for a w × h footprint ordered outward from a building: ring distance, then
// Manhattan gap, then row, then column. `step` 2 keeps only cells with even x and y (the 2-cell slot grid).
function spiralSpots(side, [bx, by], [bw, bh], [w, h], step = 1) {
  const spots = [];
  for (let y = 0; y + h <= side; y += step) {
    for (let x = 0; x + w <= side; x += step) {
      const dx = Math.max(0, bx - (x + w), x - (bx + bw));
      const dy = Math.max(0, by - (y + h), y - (by + bh));
      spots.push([Math.max(dx, dy), dx + dy, y, x]);
    }
  }
  spots.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  return spots;
}

function firstSpot(grid, type, spots) {
  for (const [, , y, x] of spots) if (fits(grid, type, x, y)) return [x, y];
  return null;
}

// Nearest free cell for a production line of `type` around its management building, or null when the map is full.
export function productionAutoTile(world, type) {
  if (!productionTypes.includes(type)) return null;
  const grid = occupancy(world);
  const [bx, by, bdir] = world.estate.buildings[homeBuilding[type]];
  const spots = spiralSpots(grid.side, [bx, by], orientedFootprint(homeBuilding[type], dirOf(bdir)), estateFootprint(type));
  return firstSpot(grid, type, spots);
}

// Cell for a line added through buyFacility / buyStation without a tile. That path is not a player action
// (the action table only exposes buildProduction, which always passes a checked tile); it serves tests and
// balance scripts. Candidates are restricted to the 2-cell slot grid (even x and y) so that every line it
// places fills exactly one slot. When the current map has no free slot, the map grows by free expansions
// (side +4, every element +2, which keeps slot alignment) to the smallest side with a free slot, up to 50.
// On a 50 map the 25 × 25 = 625 slots are always enough for a world started from newWorld. An element
// w × h cells wide touches at most (floor(w/2)+1) × (floor(h/2)+1) slots wherever it sits: the 12 town and
// management buildings at most 48 (3×3: 4 each ×6, 3×2: 4 each ×3, 2×2: 4 each ×3), the 2 houses 8,
// the 4 free lines 16 and the 75 default road cells 75 (one slot each), 147 in total; the at most 236
// further lines (capacity 40 × 4 + 48 + 32 = 240) take one slot each, 383 ≤ 625. Turning an element swaps
// w and h and leaves this bound unchanged.
// Returns null without changing the world only when even a 50 map has no free slot.
export function internalProductionTile(world, type) {
  if (!productionTypes.includes(type)) return null;
  const footprint = estateFootprint(type);
  const [bx, by, bdir] = world.estate.buildings[homeBuilding[type]];
  const home = orientedFootprint(homeBuilding[type], dirOf(bdir));
  for (let side = world.estate.side; side <= estateMaxSide; side += estateExpansionStep) {
    const offset = (side - world.estate.side) / 2;
    const grid = occupancy(world, null, side, offset);
    const spot = firstSpot(grid, type, spiralSpots(side, [bx + offset, by + offset], home, footprint, 2));
    if (!spot) continue;
    if (offset > 0) {
      world.estate.expansions += (side - world.estate.side) / estateExpansionStep;
      world.estate.side = side;
      shiftEstate(world, offset);
    }
    return [spot[0], spot[1], 0];
  }
  return null;
}

// New-world estate: 26 × 26 base map with the default town template shifted +5 to the centre, two level-1
// houses, the default roads and tiles for the free lines; every element faces 0.
export function newEstateLayout() {
  const offset = townOffset(estateBaseSide);
  const placed = ([x, y]) => [x + offset, y + offset, 0];
  return {
    estate: {
      side: estateBaseSide, expansions: 0,
      buildings: Object.fromEntries(estateBuildingIds.map((id) => [id, placed(defaultBuildings[id])])),
      decor: defaultRoads.map(([x, y]) => ({ kind: 'road', x: x + offset, y: y + offset, dir: 0 })), ghosts: [],
    },
    housing: { bought: 0, houses: defaultHouses.map(([x, y]) => ({ level: 1, x: x + offset, y: y + offset, dir: 0 })) },
    tiles: { C: defaultProduction.C.map(placed), I: placed(defaultProduction.I), P: placed(defaultProduction.P) },
  };
}

// Development saves of schemaVersion 4 made before the base side grew to 26 (sides 16, 20, 24): the map
// grows to 26 for free and every element and ghost shifts (26 − old side) / 2 to stay centred. The
// expansion count becomes 0, matching the 26 base (it never increases). Returns true when converted.
export function widenLegacyEstate(world) {
  const side = world.estate?.side;
  if (!Number.isSafeInteger(side) || side >= estateBaseSide || side < legacyMinSide ||
    (estateBaseSide - side) % 2 !== 0) return false;
  shiftEstate(world, (estateBaseSide - side) / 2);
  world.estate.side = estateBaseSide;
  world.estate.expansions = 0;
  return true;
}

// Farm sale: every line beyond the two free fields and the first workshop and refinery slots, and every
// house beyond the two free ones, leaves a ghost with its type, cell and facing; free houses return to
// level 1 and bought resets. Kept free lines and houses stay on their cells and reset to facing 0 (every
// footprint is square, so the reset occupies the same cells).
// Returns the tiles of the kept free lines for the new run's starting facilities and stations.
export function estateSaleReset(world) {
  const ghosts = world.estate.ghosts;
  const ghostOf = (type, [x, y, dir]) => ({ type, x, y, dir: dirOf(dir) });
  for (const kind of facilityKinds) {
    world.facilities[kind].forEach((slot, index) => {
      if (kind !== 'C' || index >= 2) ghosts.push(ghostOf(kind, slot.tile));
    });
  }
  for (const kind of stationKinds) {
    world.stations[kind].forEach((slot, index) => {
      if (index >= 1) ghosts.push(ghostOf(kind, slot.tile));
    });
  }
  const houses = world.housing.houses;
  for (const house of houses.slice(2)) ghosts.push(ghostOf('house', [house.x, house.y, house.dir]));
  world.housing = { bought: 0, houses: houses.slice(0, 2).map(({ x, y }) => ({ level: 1, x, y, dir: 0 })) };
  const kept = ([x, y]) => [x, y, 0];
  return {
    C: world.facilities.C.slice(0, 2).map((slot) => kept(slot.tile)),
    I: kept(world.stations.I[0].tile), P: kept(world.stations.P[0].tile),
  };
}

// Row-major cells with even x and y, for the packed fallback layout.
function slotSpots(side, [w, h]) {
  const spots = [];
  for (let y = 0; y + h <= side; y += 2) for (let x = 0; x + w <= side; x += 2) spots.push([0, 0, y, x]);
  return spots;
}

// Default layout: town at its default cells shifted to the map centre, lines spiralled from their management
// building. Packed layout (fallback): buildings, then houses, then lines, each at the first free even cell
// (lines ordered outward from their management building), so every element sits on the 2-cell slot grid.
function tryLegacyLayout(world, side, packed) {
  const offset = townOffset(side);
  const grid = newGrid(side);
  const buildings = {};
  for (const id of estateBuildingIds) {
    let [x, y] = defaultBuildings[id];
    x += offset;
    y += offset;
    if (packed) {
      const spot = firstSpot(grid, id, slotSpots(side, estateFootprint(id)));
      if (!spot) return null;
      [x, y] = spot;
    }
    buildings[id] = [x, y, 0];
    mark(grid, id, x, y);
  }
  const houses = [];
  for (const [hx, hy] of defaultHouses) {
    const spot = packed ? firstSpot(grid, 'house', slotSpots(side, [2, 2])) : [hx + offset, hy + offset];
    if (!spot) return null;
    houses.push({ level: 1, x: spot[0], y: spot[1], dir: 0 });
    mark(grid, 'house', spot[0], spot[1]);
  }
  const tiles = {};
  for (const type of productionTypes) {
    const slots = facilityKinds.includes(type) ? world.facilities[type] : world.stations[type];
    const home = homeBuilding[type];
    const spots = spiralSpots(side, buildings[home].slice(0, 2), estateFootprint(home), estateFootprint(type),
      packed ? 2 : 1);
    tiles[type] = [];
    for (let index = 0; index < slots.length; index += 1) {
      const spot = firstSpot(grid, type, spots);
      if (!spot) return null;
      mark(grid, type, spot[0], spot[1]);
      tiles[type].push([spot[0], spot[1], 0]);
    }
  }
  // Roads come last, from the default network shifted like the town, and only on cells still free, so they
  // never make a layout fail or take a line's cell.
  const decor = [];
  for (const [rx, ry] of defaultRoads) {
    const [x, y] = [rx + offset, ry + offset];
    if (!fits(grid, 'road', x, y)) continue;
    mark(grid, 'road', x, y);
    decor.push({ kind: 'road', x, y, dir: 0 });
  }
  return { buildings, houses, tiles, decor };
}

// schemaVersion 3 → 4: for each legal side (26, 30 … 50) from the smallest, try the default layout (town
// template shifted by townOffset(side) = (side − 16) / 2, i.e. +5 on 26 and +2 per further step), then the
// packed layout; the first that fits is used. Expansions to reach that side are free. Batches, levels,
// priorities and order numbers are untouched.
// The packed layout always fits on a 50 map: the 12 buildings go first on an empty grid at even cells, a
// w × h building there covering ceil(w/2) × ceil(h/2) of the 25 × 25 = 625 slots (3×3: 4 ×6, 3×2: 2 ×3,
// 2×2: 1 ×3; 33 in total, and their even-rounded widths sum to 42 ≤ 50, so row-major first fit
// places all 12 within the first rows), then 2 houses and at most 240 lines (the 40／40／40／40／48／32
// capacity enforced by the save validator) take one slot each: 33 + 2 + 240 = 275 ≤ 625.
// A false return is therefore only possible for line lists beyond those capacities, which the save validator
// rejects in any case.
export function migrateEstate(world) {
  for (let side = estateBaseSide; side <= estateMaxSide; side += estateExpansionStep) {
    const layout = tryLegacyLayout(world, side, false) ?? tryLegacyLayout(world, side, true);
    if (!layout) continue;
    world.estate = { side, expansions: (side - estateBaseSide) / estateExpansionStep, buildings: layout.buildings,
      decor: layout.decor, ghosts: [] };
    world.housing = { bought: 0, houses: layout.houses };
    for (const kind of facilityKinds) {
      world.facilities[kind] = world.facilities[kind].map((slot, index) => ({ ...slot, tile: layout.tiles[kind][index] }));
    }
    for (const kind of stationKinds) {
      world.stations[kind] = world.stations[kind].map((slot, index) => ({ ...slot, tile: layout.tiles[kind][index] }));
    }
    world.schemaVersion = 4;
    return true;
  }
  return false;
}

// Structural check for a schemaVersion 4 world: legal side and expansion count, every facing in 0–3 (a
// missing facing reads as 0; roads face 0), every building, line, house and decor inside the map without
// overlap at its facing, ghosts inside the map, housing within 1–5 levels.
export function validEstate(world) {
  const { estate, housing } = world;
  if (!estate || typeof estate !== 'object' || !housing || typeof housing !== 'object') return false;
  const { side, expansions, buildings, decor, ghosts } = estate;
  if (!Number.isSafeInteger(side) || side < estateBaseSide || side > estateMaxSide ||
    (side - estateBaseSide) % estateExpansionStep !== 0 ||
    expansions !== (side - estateBaseSide) / estateExpansionStep) return false;
  if (!buildings || typeof buildings !== 'object' || Array.isArray(buildings) ||
    Object.keys(buildings).length !== estateBuildingIds.length ||
    !estateBuildingIds.every((id) => isPlacement(buildings[id]))) return false;
  if (!Array.isArray(decor) || !decor.every((entry) => entry && decorKinds.includes(entry.kind) &&
    Number.isSafeInteger(entry.x) && Number.isSafeInteger(entry.y) && isDir(dirOf(entry.dir)) &&
    (turnable(entry.kind) || dirOf(entry.dir) === 0))) return false;
  const empty = newGrid(side);
  if (!Array.isArray(ghosts) || !ghosts.every((ghost) => ghost && ghostTypes.includes(ghost.type) &&
    isDir(dirOf(ghost.dir)) && fits(empty, ghost.type, ghost.x, ghost.y, dirOf(ghost.dir)))) return false;
  if (!Number.isSafeInteger(housing.bought) || housing.bought < 0 || !Array.isArray(housing.houses) ||
    housing.houses.length < 2 || !housing.houses.every((house) => house && Number.isSafeInteger(house.level) &&
      house.level >= 1 && house.level <= houseMaxLevel && Number.isSafeInteger(house.x) &&
      Number.isSafeInteger(house.y) && isDir(dirOf(house.dir)))) {
    return false;
  }
  const lines = [...facilityKinds.flatMap((kind) => world.facilities[kind] ?? []),
    ...stationKinds.flatMap((kind) => world.stations[kind] ?? [])];
  if (!lines.every((slot) => isPlacement(slot.tile))) return false;
  const grid = newGrid(side);
  for (const entry of occupants(world)) {
    if (!fits(grid, entry.type, entry.x, entry.y, entry.dir)) return false;
    mark(grid, entry.type, entry.x, entry.y, entry.dir);
  }
  return true;
}
