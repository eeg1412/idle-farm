export const lineTechKeys = Object.freeze({
  C: 'cropLines', L: 'livestockLines', F: 'fishLines', M: 'miningLines',
  I: 'processorLines', P: 'refineryLines',
});

const baseCounts = { C: 2, L: 0, F: 0, M: 0, I: 1, P: 1 };
const baseLimits = { C: 40, L: 40, F: 40, M: 40, I: 48, P: 32 };

export const decorationGroups = Object.freeze({
  treesTab: ['cherry', 'maple', 'willow', 'oak', 'pine', 'cypress', 'birch', 'palm', 'bonsai', 'baobab', 'winter'],
  shrubsTab: [
    'shrub', 'hedge', 'berries', 'fern', 'groundcover', 'clipped', 'topiary',
    'hydrangea', 'azalea', 'camellia', 'lilac', 'forsythia', 'holly', 'juniper', 'boxSpiral', 'heartHedge', 'rabbitHedge',
  ],
  flowersTab: [
    'garden', 'border', 'tulips', 'wildflowers', 'flowerPots', 'trellis', 'waterLilies', 'roseArch', 'pergola',
    'sunflower', 'lavender', 'daisy', 'poppy', 'iris', 'daffodil', 'bluebell', 'pampas', 'succulent', 'orchid',
  ],
  leisureTab: [
    'bench', 'picnic', 'swing', 'gazebo', 'lamp', 'well',
    'hammock', 'sunLounger', 'teaTable', 'chessTable', 'slide', 'seesaw', 'sandbox', 'tent', 'bikeRack', 'telescope',
  ],
  sceneryTab: [
    'fountain', 'pond', 'bridge', 'rockery', 'statue', 'windmill', 'path', 'crossroads',
    'lighthouse', 'waterwheel', 'sundial', 'birdbath', 'cascade', 'zenGarden', 'stonePagoda', 'anchor', 'bellTower', 'sailboat',
  ],
});
export const decorationKinds = Object.freeze(Object.values(decorationGroups).flat());

import {coastalPlots as plots} from './harbor-land.ts';
export {plots};
const plotIndices = new Map(plots.map(({ x, z }, index) => [`${x},${z}`, index]));

export function validPlacement(x, z, turn) {
  return Number.isInteger(x) && Number.isInteger(z) && plotIndices.has(`${x},${z}`) &&
    Number.isInteger(turn) && turn >= 0 && turn <= 3;
}

// Only explicitly withdrawn lines stay off the map. Missing legacy positions
// still get filled before any new grant, without moving existing lines.
function plannedLayout(world, extraKind?, extraCount = 0) {
  const layout = [];
  const occupied = new Set();
  const saved = new Map();
  const pending = new Set((world.pendingLines ?? []).map(({ kind, index }) => kind + index));
  for (const brick of world.bricks ?? []) {
    saved.set(brick.kind + brick.index, brick);
    occupied.add(plotIndices.get(`${brick.x},${brick.z}`));
  }
  let next = 0;
  function add(kind, index, preferred?) {
    if (pending.has(kind + index)) return;
    const brick = saved.get(kind + index);
    if (brick) {
      layout.push({ ...brick });
      return;
    }
    while (occupied.has(next)) next++;
    const plot = preferred !== undefined && !occupied.has(preferred) ? preferred : next;
    occupied.add(plot);
    layout.push({ kind, index, ...plots[plot], turn: 0 });
  }
  add('C', 0, 0);
  add('C', 1, 1);
  add('I', 0, 2);
  add('P', 0, 3);
  for (const [kind, base] of Object.entries(baseCounts)) {
    const lines = world.stations[kind] ?? world.facilities[kind];
    for (let index = base; index < lines.length; index++) add(kind, index);
  }
  if (extraCount) {
    const lines = world.stations[extraKind] ?? world.facilities[extraKind];
    for (let i = 0; i < extraCount; i++) add(extraKind, lines.length + i);
  }
  return layout;
}

export function layoutOf(world) {
  return plannedLayout(world);
}

export function lineBounds(world, kind) {
  const extra = world.tech[lineTechKeys[kind]] ?? 0;
  return { initial: baseCounts[kind] + extra, limit: baseLimits[kind] + extra };
}

export function appendLines(world, kind, count = 1) {
  if (!count) return;
  world.bricks = plannedLayout(world, kind, count);
  addLines(world, kind, count);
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

export function resetProductionLines(world, withdraw = false) {
  world.bricks = [];
  world.pendingLines = [];
  world.facilities = { C: [], L: [], F: [], M: [] };
  world.stations = { I: [], P: [] };
  // Reserve orders 0 and 1 for the two base stations before adding any inherited lines.
  for (const [kind, count] of Object.entries(baseCounts)) addLines(world, kind, count);
  for (const [kind, key] of Object.entries(lineTechKeys)) addLines(world, kind, world.tech[key] ?? 0);
  if (withdraw) {
    for (const kind of Object.keys(lineTechKeys)) {
      const lines = world.stations[kind] ?? world.facilities[kind];
      lines.forEach((_, index) => world.pendingLines.push({ kind, index }));
    }
  }
}
