import catalog from '../content/game-data.json' with { type: 'json' };
import { cropDecorationKinds, cropDecorations } from './crop-decorations.ts';
import { entertainmentKinds, isEntertainmentKind } from './entertainment-catalog.ts';
import { houseKinds, isHouseKind } from './house-catalog.ts';
import { decorationFootprint } from './parking.ts';
import { isShopKind, shopKinds } from './shop-catalog.ts';

export { entertainmentKinds, isEntertainmentKind };

export const lineTechKeys = Object.freeze({
  C: 'cropLines', L: 'livestockLines', F: 'fishLines', M: 'miningLines',
  I: 'processorLines', P: 'refineryLines',
});

const baseCounts = { C: 2, L: 0, F: 0, M: 0, I: 1, P: 1 };
const baseLimits = { C: 40, L: 40, F: 40, M: 40, I: 48, P: 32 };

export const decorationGroups = Object.freeze({
  vegetationTab: [
    'cherry', 'maple', 'willow', 'oak', 'pine', 'cypress', 'birch', 'palm', 'bonsai', 'baobab', 'winter',
    ...cropDecorationKinds('tree'),
    'shrub', 'hedge', 'berries', 'fern', 'groundcover', 'clipped', 'topiary',
    'hydrangea', 'azalea', 'camellia', 'lilac', 'forsythia', 'holly', 'juniper', 'boxSpiral', 'heartHedge', 'rabbitHedge',
    'garden', 'border', 'tulips', 'wildflowers', 'flowerPots', 'trellis', 'waterLilies',
    'sunflower', 'lavender', 'daisy', 'poppy', 'iris', 'daffodil', 'bluebell', 'pampas', 'succulent', 'orchid',
    ...cropDecorationKinds('bed'),
  ],
  roadsTab: ['path', 'crossroads', 'bridge', 'roseArch', 'pergola'],
  leisureTab: [
    'bench', 'picnic', 'swing', 'gazebo', 'lamp', 'well',
    'hammock', 'sunLounger', 'teaTable', 'chessTable', 'slide', 'seesaw', 'sandbox', 'bikeRack', 'telescope',
  ],
  sceneryTab: [
    'fountain', 'pond', 'rockery', 'statue', 'windmill',
    'lighthouse', 'waterwheel', 'sundial', 'birdbath', 'cascade', 'zenGarden', 'stonePagoda', 'anchor', 'bellTower', 'sailboat',
  ],
  farmTab: ['farmField', 'farmPond', 'farmRanch'],
});
export const commerceKinds = Object.freeze(['parking', 'tavern', 'tent', ...shopKinds]);
const commerceKindSet: ReadonlySet<string> = new Set(commerceKinds);

export function isCommerceKind(kind: string): boolean {
  return typeof kind === 'string' && commerceKindSet.has(kind);
}

export function isEnterableDecoration(kind: string): boolean {
  return isShopKind(kind) || isEntertainmentKind(kind);
}

export function isNonSightDecoration(kind: string): boolean {
  return isCommerceKind(kind) || isHouseKind(kind) || isEntertainmentKind(kind);
}

export function needsDecorationInstanceId(kind: string): boolean {
  return isCommerceKind(kind) || isHouseKind(kind) || isEntertainmentKind(kind);
}

export function isProtectedDecoration(kind: string): boolean {
  return isHouseKind(kind) || isShopKind(kind) || isEntertainmentKind(kind);
}

export const decorationKinds = Object.freeze([
  ...Object.values(decorationGroups).flat(),
  ...commerceKinds,
  ...houseKinds,
  ...entertainmentKinds,
]);

export function farmDecorKind(kind): 'C' | 'F' | 'L' | undefined {
  if (kind === 'farmField') return 'C';
  if (kind === 'farmPond') return 'F';
  if (kind === 'farmRanch') return 'L';
}

// Keep only the display selection. An empty scene has no optional fields.
export function decorationChoice(kind, choice, isUnlocked) {
  if (!choice || typeof choice !== 'object' || Array.isArray(choice)) return null;
  const crop = cropDecorations.get(kind);
  if (crop && !isUnlocked(crop.id)) return null;
  const { variety, stage } = choice;
  if (variety === undefined && stage === undefined) return {};
  const category = farmDecorKind(kind);
  if (!category || typeof variety !== 'string' || catalog.items[variety]?.kind !== category ||
      !isUnlocked(variety)) return null;
  if (category !== 'C') return stage === undefined ? { variety } : null;
  return Number.isInteger(stage) && stage >= 0 && stage <= 3 ? { variety, stage } : null;
}

import { coastalPlots as plots, sections } from './harbor-land.ts';
export {plots};
const plotIndices = new Map(plots.map(({ x, z }, index) => [`${x},${z}`, index]));
const plotIndex = ({ x, z }) => plotIndices.get(`${x},${z}`);
const plotSections = new Map<string, number>();
sections.forEach((section, sectionIndex) => {
  if (section.strip) {
    for (let i = 0; i < 6; i++) plotSections.set(`${section.x - 20 + i * 8},${section.z}`, sectionIndex);
  } else {
    for (let i = 0; i < 24; i++) {
      plotSections.set(`${section.x - 20 + (i % 6) * 8},${section.z + 12 - Math.floor(i / 6) * 8}`, sectionIndex);
    }
  }
});

export function sameSection(a: { x: number, z: number }, b: { x: number, z: number }): boolean {
  const sa = plotSections.get(`${a.x},${a.z}`);
  return sa !== undefined && sa === plotSections.get(`${b.x},${b.z}`);
}

export function decorationCells(
  decorations: readonly { kind: string, x: number, z: number, turn?: number }[] = [],
): { x: number, z: number }[] {
  return decorations.flatMap((item) => decorationFootprint(item.kind, item.x, item.z, item.turn ?? 0));
}
// Plot centers are measured from the town base at (0, -10) in src/harbor/town.ts townCenter().
const distanceSquared = ({ x, z }) => x * x + (z + 10) ** 2;
const compareGhosts = (a, b) => distanceSquared(a) - distanceSquared(b) || plotIndex(a) - plotIndex(b);

export function nearestLineGhost(world, kind) {
  let nearest;
  for (const ghost of world.lineGhosts ?? []) {
    if (ghost.kind === kind && (!nearest || compareGhosts(ghost, nearest) < 0)) nearest = ghost;
  }
  return nearest;
}

// The plot nearest the town (ties by plot order) with no line, no remembered site and no decoration;
// null when every plot is taken. Lines count where layoutOf places them, saved bricks included.
export function nearestEmptyPlot(world) {
  const taken = new Set([...layoutOf(world), ...(world.lineGhosts ?? []), ...decorationCells(world.decorations)]
    .map(({ x, z }) => `${x},${z}`));
  let nearest = null;
  for (const plot of plots) {
    if (taken.has(`${plot.x},${plot.z}`)) continue;
    if (!nearest || compareGhosts(plot, nearest) < 0) nearest = plot;
  }
  return nearest && { x: nearest.x, z: nearest.z };
}

export function validPlacement(x, z, turn) {
  return Number.isInteger(x) && Number.isInteger(z) && plotIndices.has(`${x},${z}`) &&
    Number.isInteger(turn) && turn >= 0 && turn <= 3;
}

export function validDecorationPlacement(kind: string, x: number, z: number, turn: number): boolean {
  const footprint = decorationFootprint(kind, x, z, turn);
  if (!footprint.every((p) => validPlacement(p.x, p.z, turn))) return false;
  for (let i = 1; i < footprint.length; i++) {
    if (!sameSection(footprint[0], footprint[i])) return false;
  }
  return true;
}

// Fill missing legacy positions before any new grant. Both real lines and
// remembered sites reserve their plots, even with a decoration underneath.
function planLayout(world) {
  const layout = [];
  const occupied = new Set((world.lineGhosts ?? []).map(plotIndex));
  for (const item of world.decorations ?? []) {
    if (isProtectedDecoration(item.kind)) {
      for (const cell of decorationFootprint(item.kind, item.x, item.z, item.turn ?? 0)) {
        const idx = plotIndex(cell);
        if (idx !== undefined) occupied.add(idx);
      }
    }
  }
  const saved = new Map();
  const pending = new Set((world.pendingLines ?? []).map(({ kind, index }) => kind + index));
  for (const brick of world.bricks ?? []) {
    saved.set(brick.kind + brick.index, brick);
    occupied.add(plotIndex(brick));
  }
  let next = 0;
  function placeOnFreePlot(kind, index, preferred?) {
    while (occupied.has(next)) next++;
    const plot = preferred !== undefined && !occupied.has(preferred) ? preferred : next;
    if (plot >= plots.length) return false;
    occupied.add(plot);
    layout.push({ kind, index, ...plots[plot], turn: 0 });
    return true;
  }
  function add(kind, index, preferred?) {
    if (pending.has(kind + index)) return;
    const brick = saved.get(kind + index);
    if (brick) layout.push({ ...brick });
    else placeOnFreePlot(kind, index, preferred);
  }
  add('C', 0, 0);
  add('C', 1, 1);
  add('I', 0, 2);
  add('P', 0, 3);
  for (const [kind, base] of Object.entries(baseCounts)) {
    const lines = world.stations[kind] ?? world.facilities[kind];
    for (let index = base; index < lines.length; index++) add(kind, index);
  }
  return { layout, placeOnFreePlot };
}

export function layoutOf(world) {
  return planLayout(world).layout;
}

// Stock is derived from total ownership minus placements. Only a committed
// line layout claims decorations. A purchase draft may share the original array.
export function returnCoveredDecorations(world, layout) {
  if (!world.decorations?.length || !layout.length) return;
  const occupied = new Set(layout.map(plotIndex));
  const remaining = world.decorations.filter((item) => isProtectedDecoration(item.kind) ||
    decorationFootprint(item.kind, item.x, item.z, item.turn ?? 0).every((cell) => !occupied.has(plotIndex(cell))));
  if (remaining.length !== world.decorations.length) world.decorations = remaining;
}

// Only newly granted lines can claim a remembered site. A legacy line without
// coordinates must never consume the site of a later grant of the same kind.
function restoreSites(world, kind, first, count) {
  if (!count || !world.lineGhosts?.length) return 0;
  const matches = world.lineGhosts.filter(ghost => ghost.kind === kind).sort(compareGhosts).slice(0, count);
  if (!matches.length) return 0;
  const used = new Set(matches);
  world.lineGhosts = world.lineGhosts.filter(ghost => !used.has(ghost));
  matches.forEach(({ x, z, turn }, i) => world.bricks.push({ kind, index: first + i, x, z, turn }));
  return matches.length;
}

export function lineBounds(world, kind) {
  const extra = world.tech[lineTechKeys[kind]] ?? 0;
  return { initial: baseCounts[kind] + extra, limit: baseLimits[kind] + extra };
}

export function appendLines(world, kind, count = 1) {
  if (!count) return;
  const first = (world.stations[kind] ?? world.facilities[kind]).length;
  const { layout, placeOnFreePlot } = planLayout(world);
  world.bricks = layout;
  const restored = restoreSites(world, kind, first, count);
  // Explicit purchases on fresh plots can accumulate remembered sites across
  // runs. Keep grants that exceed the remaining land available for placement.
  for (let i = restored; i < count; i++) {
    const index = first + i;
    if (!placeOnFreePlot(kind, index)) world.pendingLines.push({ kind, index });
  }
  addLines(world, kind, count);
  returnCoveredDecorations(world, layout);
}

function addLines(world, kind, count) {
  if (!count) return;
  const stations = world.stations[kind];
  const lines = stations ?? world.facilities[kind];
  let order = 0;
  if (stations) {
    for (const group of [world.stations.I, world.stations.P]) {
      for (const slot of group) order = Math.max(order, slot.order + 1);
    }
  }
  for (let i = 0; i < count; i++) {
    const line = { level: '1', recipe: null, batch: null };
    lines.push(stations ? { ...line, order: order++, priority: false } : line);
  }
}

function rememberedSites(world) {
  const sites = new Map();
  for (const ghost of world.lineGhosts ?? []) sites.set(plotIndex(ghost), ghost);
  for (const { kind, x, z, turn } of layoutOf(world)) {
    sites.set(plotIndex({ x, z }), { kind, x, z, turn });
  }
  return [...sites.values()];
}

export function resetProductionLines(world, afterSale = false) {
  world.lineGhosts = afterSale ? rememberedSites(world) : [];
  world.bricks = [];
  world.pendingLines = [];
  world.facilities = { C: [], L: [], F: [], M: [] };
  world.stations = { I: [], P: [] };
  // Reserve orders 0 and 1 for the two base stations before adding any inherited lines.
  for (const [kind, count] of Object.entries(baseCounts)) addLines(world, kind, count);
  for (const [kind, key] of Object.entries(lineTechKeys)) addLines(world, kind, world.tech[key] ?? 0);
  if (afterSale) {
    for (const kind of Object.keys(lineTechKeys)) {
      const lines = world.stations[kind] ?? world.facilities[kind];
      const restored = restoreSites(world, kind, 0, lines.length);
      for (let index = restored; index < lines.length; index++) world.pendingLines.push({ kind, index });
    }
    returnCoveredDecorations(world, world.bricks);
  }
}
