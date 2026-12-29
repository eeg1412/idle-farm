import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis, rate } from './advancement.ts';

// Production basics and the chain capacity that sizes orders. This module depends only on the catalog and
// advancement.ts, so orders.ts, world.ts and order-plan.ts can all import it without a cycle.

export const facilityKinds = new Set(['C', 'L', 'F', 'M']);

export const slotKind = (id) => {
  const kind = catalog.items[id]?.kind;
  if (!kind) return null;
  return facilityKinds.has(kind) ? kind : kind[0];
};

// Per-batch station multiplier W(L) = 1 + j + floor(j^2/64), j = L - 1; scales output and every input alike.
export function stationMultiplier(level) {
  const j = BigInt(level) - 1n;
  return 1n + j + j * j / 64n;
}

export function multiplyFacilityYield(base, yieldBasis, level) {
  return base * stationMultiplier(level) * BigInt(yieldBasis) / 10000n;
}

export function productionDurationMs(world, id, atMs?) {
  const item = catalog.items[id];
  return item ? Math.ceil(item.durationMs * 10000 / rate(world, id, atMs)) : null;
}

// Items reachable from the product through recipe inputs, consumers before their inputs.
export function topologicalChain(root) {
  const order = [];
  const done = new Set();
  const visiting = new Set();
  const visit = (id) => {
    if (done.has(id) || visiting.has(id) || !catalog.items[id]) return;
    visiting.add(id);
    for (const input of Object.keys(catalog.items[id].inputs ?? {})) visit(input);
    visiting.delete(id);
    done.add(id);
    order.push(id);
  };
  visit(root);
  return order.reverse();
}

const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;
// Product count the chain is sized for; large enough that rounding up each input does not matter.
const chainBase = 10n ** 12n;

// Lines of a kind counted by level: [level, lines].
function levelCounts(world, kind): [string, bigint][] {
  const counts = new Map<string, bigint>();
  const slots = (facilityKinds.has(kind) ? world.facilities[kind] : world.stations[kind]) ?? [];
  for (const { level = '1' } of slots) counts.set(level, (counts.get(level) ?? 0n) + 1n);
  return [...counts];
}

// Hourly output of a product, in hundredths, when every line of the farm serves its chain at full speed,
// whatever the lines make now and whether the chain is researched. All lines of a kind make one item of the
// chain after another; the kind that needs the longest limits the output. Stock and night shift do not
// count. 0 when a kind the chain needs has no line.
export function chainHourlyOutput(world, id): bigint {
  const need = new Map([[id, chainBase]]);
  const lines = new Map<string, [string, bigint][]>();
  const times = new Map<string, bigint>();
  for (const item of topologicalChain(id)) {
    const { output, inputs } = catalog.items[item];
    const wanted = need.get(item);
    for (const [input, amount] of Object.entries(inputs ?? {}) as [string, any][]) {
      need.set(input, (need.get(input) ?? 0n) + ceilDiv(wanted * BigInt(amount), BigInt(output)));
    }
    const kind = slotKind(item);
    if (!lines.has(kind)) lines.set(kind, levelCounts(world, kind));
    // Facility yield is rounded down per line, as when a batch starts.
    const yieldBasis = facilityKinds.has(kind) ? facilityYieldBasis(world, kind) : 10000;
    let batch = 0n;
    for (const [level, count] of lines.get(kind)) batch += count * multiplyFacilityYield(BigInt(output), yieldBasis, level);
    if (batch <= 0n) return 0n;
    times.set(kind, (times.get(kind) ?? 0n) + ceilDiv(wanted * BigInt(productionDurationMs(world, item)), batch));
  }
  let longest = 0n;
  for (const time of times.values()) if (time > longest) longest = time;
  return longest > 0n ? (360_000_000n * chainBase + longest / 2n) / longest : 0n;
}
