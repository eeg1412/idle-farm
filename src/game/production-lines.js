export const lineTechKeys = Object.freeze({
  C: 'cropLines', L: 'livestockLines', F: 'fishLines', M: 'miningLines',
  I: 'processorLines', P: 'refineryLines',
});

const baseCounts = { C: 2, L: 0, F: 0, M: 0, I: 1, P: 1 };
const baseLimits = { C: 40, L: 40, F: 40, M: 40, I: 48, P: 32 };

export function lineBounds(world, kind) {
  const extra = world.tech[lineTechKeys[kind]] ?? 0;
  return { initial: baseCounts[kind] + extra, limit: baseLimits[kind] + extra };
}

export function appendLines(world, kind, count = 1) {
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

export function resetProductionLines(world) {
  world.facilities = { C: [], L: [], F: [], M: [] };
  world.stations = { I: [], P: [] };
  // Reserve orders 0 and 1 for the two base stations before adding any inherited lines.
  for (const [kind, count] of Object.entries(baseCounts)) appendLines(world, kind, count);
  for (const [kind, key] of Object.entries(lineTechKeys)) appendLines(world, kind, world.tech[key] ?? 0);
}
