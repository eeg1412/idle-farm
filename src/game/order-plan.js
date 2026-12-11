import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis } from './advancement.js';
import { activeMerchantHoldQuantity, orderItemTags } from './orders.js';
import {
  actualHourlyProduction, assignProductionBatch, clearProductionBatch, orderCompletion, productionDurationMs, quantity,
  stationMultiplier,
} from './world.js';

// Order line planning (docs/tasks/2026-11-28-order-line-plan.md).
//
// Quantity model: the gap of the ordered product is count - (stock - merchant hold). Upstream stock
// is not looked at: walking the recipe inputs in topological order, every item x of the chain
// (raw materials included) needs need(x), the product need(root) = gap, and each input i of x is
// demanded ceil(need(x) x inputs[i] / output) more. Station levels scale inputs and output alike, so
// the ratio does not depend on levels. Every item of the chain needs lines, so the 'locked' and
// 'missingFacility' checks cover the whole chain. (The completion estimate still counts stock.)
//
// Rate model: rates are full-speed items per hour x 10^12 at the slot's current level, floored per
// line. For each upstream item x, consumers before their inputs, the supply S(x) after the plan is the
// rate of every slot making x (priority slots included) plus the plan's new lines for x. The target
// D(x) is the full-speed draw of x (rate x input / output) by the counted consumers after the plan:
// every slot whose recipe takes x and either carries the order tag (its recipe is a product or
// material of a locked order, this one included) or has manual priority, plus the plan's new lines.
// A slot the plan takes from the pool stops drawing on its old recipe's inputs. A shortfall of at most
// one unit per line making x reads as covered.
//
// Arranging T >= E product lines (T above zero) takes slots from the same candidate pools in selection
// order, in three steps: step 0, the T - E new product lines; step A (chain complete), in topological
// order, one line for every upstream item without any line; step B (balance), in topological order,
// lines for each upstream item x until S(x) plus the line count making x reaches D(x), or one round of
// batches (sum of per-batch outputs of the lines making x) reaches need(x).
//
// When a pool runs dry, the plan counts a virtual line instead and goes on: it supplies and draws as
// a line at the kind's lower median level (the levels of all slots of the kind sorted ascending, the
// one at index floor((n - 1) / 2)). Virtual lines never reach the changes. Those of step 0 and step A
// count in missing (kind -> lines, exact); those of step B in extra (kind -> lines, estimated). T is
// chain complete when missing is empty and fully balanced when missing and extra are both empty.
//
// Slots with manual priority (stations only) are never chosen and never taken down.
//
// Candidate slots of a kind, in selection order: idle slots (no recipe, no batch); then surplus
// lines of other orders; then the other slots without order tag (waiting for inputs, then running by
// least progress). Within idle and other slots, higher level first, then lower index; surplus lines
// follow the take-down order below. Surplus lines are judged once on the current world for each item
// x in another locked order's inputs that is no locked order's product and not in this order's chain:
// supply S(x) is the full-speed rate of every slot making x, consumption C(x) the full-speed draw of x
// by every slot whose recipe takes x (rate x input / output). Walking the non-priority slots making x
// in take-down order, a slot is surplus while the remaining rate plus the remaining line count stays
// at or above C(x); the walk stops at the first slot that is not.
//
// The plan picks T, the product's total line count; E is the lines it has now (rootRange.current).
// The range runs from min (E when another locked order's chain also holds the product; otherwise the
// product's lines on priority slots, zero when it has none) to max. Counts are tried one by one from
// max(E, 1) up to capacity (the number of slots of the product's kind), stopping at the first count
// that is not fully balanced; max is the last fully balanced count. When E is above zero and T = E is
// not fully balanced (chain complete or not), max is E and the plan is 'ok' with the real lines it
// could arrange. When E is zero: T = 1 not chain complete gives 'noSlot' with short = the missing of
// T = 1 (no extra); T = 1 chain complete but not fully balanced gives max = 1. The recommended T is E
// clamped to the range.
//
// T = 0 = E: no change.
//
// T >= E, T above zero: steps 0, A and B above. No line is taken down.
//
// short (Array<{ kind, count }>: missing and extra added per kind, kinds in first-shortfall order)
// comes with an 'ok' plan when the chosen T is above zero and not fully balanced (the short of that
// T), or else when T = max above zero and max is below capacity (the short of T = max + 1, with
// shortNext: true). An empty short brings neither field.
//
// T < E: E - T product lines are taken down, idle slots first, then running ones by least progress,
// lower level first, then higher index first. Upstream lines stay as they are unless `clearUpstream`
// is set, in which case non-priority upstream lines (skipping any locked order's product) are also
// taken down in topological order while remaining supply plus remaining lines stays at or above the
// remaining counted draw (or all non-priority lines when the draw drops to zero), cascading draw
// reductions to further upstream inputs.
//
// A change { kind, index, from, to } arranges `to` on the slot; `to` null takes the line `from` down.
// Changes run take-downs first, then arrangements.

const facilityKinds = new Set(['C', 'L', 'F', 'M']);
const slotKinds = new Set([...facilityKinds, 'I', 'P']);
const rateScale = 3_600_000n * 10n ** 12n;
const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;

const slotKind = (id) => {
  const kind = catalog.items[id]?.kind;
  if (!kind) return null;
  return facilityKinds.has(kind) ? kind : kind[0];
};
const slotGroup = (world, kind) => facilityKinds.has(kind) ? world.facilities[kind] ?? [] : world.stations[kind] ?? [];

function batchOutput(world, kind, id, level) {
  const base = BigInt(catalog.items[id].output);
  const scaled = base * stationMultiplier(level);
  return facilityKinds.has(kind) ? scaled * BigInt(facilityYieldBasis(world, kind)) / 10000n : scaled;
}

function lineFor(world, kind, id, level) {
  const output = batchOutput(world, kind, id, level);
  const duration = BigInt(productionDurationMs(world, id) ?? 0);
  return { output, rate: duration > 0n ? output * rateScale / duration : 0n };
}

// Items reachable from the product through recipe inputs, consumers before their inputs.
function topologicalChain(root) {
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

// Full demand of every chain item (see the header), stock not counted; items product first.
function chainNeeds(root, gap) {
  const items = topologicalChain(root);
  const need = new Map([[root, gap]]);
  for (const id of items) {
    const wanted = need.get(id) ?? 0n;
    const item = catalog.items[id];
    const output = BigInt(item.output);
    for (const [input, amount] of Object.entries(item.inputs ?? {})) {
      need.set(input, (need.get(input) ?? 0n) + ceilDiv(wanted * BigInt(amount), output));
    }
  }
  return { items, need };
}

// Full-speed draw of each input by one line of `id` at `level`: [input, rate x input / output].
function lineDraw(world, kind, id, level) {
  const rate = lineFor(world, kind, id, level).rate;
  const output = BigInt(catalog.items[id].output);
  return Object.entries(catalog.items[id].inputs ?? {}).map(([input, amount]) => [input, rate * BigInt(amount) / output]);
}

const countedRecipe = (tags, id) => tags.products.has(id) || tags.materials.has(id);

// Draw of every item by the counted consumers on the current world (see the header).
function countedDraw(world, tags) {
  const draw = new Map();
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      const id = slot.recipe;
      if (!id || !catalog.items[id] || !(countedRecipe(tags, id) || slot.priority === true)) continue;
      for (const [input, value] of lineDraw(world, kind, id, slot.level ?? '1')) draw.set(input, (draw.get(input) ?? 0n) + value);
    }
  }
  return draw;
}

const tagged = (tags, slot) => [slot.recipe, slot.batch?.id].some((id) => id && (tags.products.has(id) || tags.materials.has(id)));

// Items in the chains of the locked orders other than `orderId` (their products and all inputs).
function otherOrderItems(world, orderId) {
  const items = new Set();
  const pending = world.orders.active.filter((order) => order.status === 'locked' && order.id !== orderId).map((order) => order.item);
  while (pending.length) {
    const id = pending.pop();
    if (items.has(id) || !catalog.items[id]) continue;
    items.add(id);
    pending.push(...Object.keys(catalog.items[id].inputs ?? {}));
  }
  return items;
}

// Take-down order: idle slots first, then running slots by least progress at the world clock; lower
// level first, then higher index first.
function removalCompare(world) {
  const clock = BigInt(world.clockMs);
  const span = (slot) => { const value = BigInt(slot.batch.end) - BigInt(slot.batch.start); return value > 0n ? value : 1n; };
  const done = (slot) => clock - BigInt(slot.batch.start);
  return (a, b) => {
    const tiers = Number(Boolean(a.slot.batch)) - Number(Boolean(b.slot.batch));
    if (tiers) return tiers;
    if (a.slot.batch) {
      const left = done(a.slot) * span(b.slot);
      const right = done(b.slot) * span(a.slot);
      if (left !== right) return left < right ? -1 : 1;
    }
    const levels = BigInt(a.slot.level ?? '1') - BigInt(b.slot.level ?? '1');
    if (levels) return levels > 0n ? 1 : -1;
    return b.index - a.index;
  };
}

// Non-priority slots making `id`, in take-down order.
function removalOrder(world, kind, id) {
  return slotGroup(world, kind).map((slot, index) => ({ slot, index }))
    .filter(({ slot }) => slot.recipe === id && slot.priority !== true)
    .sort(removalCompare(world));
}

// Surplus lines of other orders (see the header), judged once on the current world: item -> its
// surplus slots in take-down order. `exclude` is this order's chain.
function surplusLines(world, tags, exclude) {
  const supply = new Map();
  const draw = new Map();
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      const id = slot.recipe;
      if (!id || !catalog.items[id]) continue;
      const rate = lineFor(world, kind, id, slot.level ?? '1').rate;
      supply.set(id, (supply.get(id) ?? 0n) + rate);
      const output = BigInt(catalog.items[id].output);
      for (const [input, amount] of Object.entries(catalog.items[id].inputs ?? {})) {
        draw.set(input, (draw.get(input) ?? 0n) + rate * BigInt(amount) / output);
      }
    }
  }
  const surplus = new Map();
  for (const id of tags.materials) {
    if (tags.products.has(id) || exclude.has(id)) continue;
    const kind = slotKind(id);
    if (!kind) continue;
    const consumed = draw.get(id) ?? 0n;
    let rate = supply.get(id) ?? 0n;
    let lines = BigInt(slotGroup(world, kind).filter((slot) => slot.recipe === id).length);
    const spare = [];
    for (const entry of removalOrder(world, kind, id)) {
      const left = rate - lineFor(world, kind, id, entry.slot.level ?? '1').rate;
      if (left + lines - 1n < consumed) break;
      rate = left;
      lines -= 1n;
      spare.push(entry);
    }
    if (spare.length) surplus.set(id, spare);
  }
  return surplus;
}

// Candidates of `kind` in selection order (see the header); slots with manual priority never.
function candidatePool(world, kind, tags, surplus) {
  const tier = (slot) => !slot.batch ? (slot.recipe ? 1 : 0) : 2;
  const clock = BigInt(world.clockMs);
  const free = slotGroup(world, kind).map((slot, index) => ({ slot, index }))
    .filter(({ slot }) => slot.priority !== true && !tagged(tags, slot));
  free.sort((a, b) => {
    const tiers = tier(a.slot) - tier(b.slot);
    if (tiers) return tiers;
    if (tier(a.slot) === 2) {
      const span = (slot) => { const value = BigInt(slot.batch.end) - BigInt(slot.batch.start); return value > 0n ? value : 1n; };
      const done = (slot) => clock - BigInt(slot.batch.start);
      const left = done(a.slot) * span(b.slot);
      const right = done(b.slot) * span(a.slot);
      if (left !== right) return left < right ? -1 : 1;
    }
    const levels = BigInt(b.slot.level ?? '1') - BigInt(a.slot.level ?? '1');
    if (levels) return levels > 0n ? 1 : -1;
    return a.index - b.index;
  });
  const spare = [...surplus].filter(([id]) => slotKind(id) === kind).flatMap(([, entries]) => entries)
    .sort(removalCompare(world));
  return [...free.filter(({ slot }) => tier(slot) === 0), ...spare, ...free.filter(({ slot }) => tier(slot) !== 0)];
}

// Full-speed rate, line count and one-round batch output of every slot already making `id`.
function existingLines(world, id) {
  let rate = 0n;
  let lines = 0n;
  let round = 0n;
  for (const kind of [...facilityKinds, 'I', 'P']) {
    for (const slot of slotGroup(world, kind)) {
      if (slot.recipe !== id) continue;
      const line = lineFor(world, kind, id, slot.level ?? '1');
      rate += line.rate;
      lines += 1n;
      round += line.output;
    }
  }
  return { rate, lines, round };
}

// Arranges the product at `total` lines (see the header): new product and upstream lines from the
// pools, or product lines (and optionally surplus non-priority upstream lines) taken down when
// `total` is below the existing count. `missing` and `extra` map a kind to the virtual lines of
// steps 0 and A and of step B, in first-shortfall order (both empty when taking down). Chosen
// entries carry the item the change concerns and `to` (null for a take-down).
function allocate(world, plan, total, clearUpstream = false) {
  const { root, items, need, existing, pools, tags, medians } = plan;
  const chosen = [];
  const missing = new Map();
  const extra = new Map();
  const rootKind = slotKind(root);
  const current = Number(existing.get(root).lines);
  const shift = (draw, kind, id, level, sign) => {
    for (const [input, value] of lineDraw(world, kind, id, level)) draw.set(input, (draw.get(input) ?? 0n) + sign * value);
  };
  if (total < current) {
    const removed = removalOrder(world, rootKind, root).slice(0, current - total);
    for (const entry of removed) {
      chosen.push({ kind: rootKind, entry, item: root, to: null });
    }
    if (!clearUpstream) return { chosen, missing, extra };
    const draw = new Map(plan.draw);
    for (const entry of removed) {
      shift(draw, rootKind, root, entry.slot.level ?? '1', -1n);
    }
    for (const id of items) {
      if (id === root || tags.products.has(id)) continue;
      const kind = slotKind(id);
      const needed = draw.get(id) ?? 0n;
      let { rate, lines } = existing.get(id);
      for (const entry of removalOrder(world, kind, id)) {
        const level = entry.slot.level ?? '1';
        const left = rate - lineFor(world, kind, id, level).rate;
        if (needed > 0n && left + lines - 1n < needed) break;
        rate = left;
        lines -= 1n;
        shift(draw, kind, id, level, -1n);
        chosen.push({ kind, entry, item: id, to: null });
      }
    }
    return { chosen, missing, extra };
  }
  if (total === 0) return { chosen, missing, extra };
  const taken = new Map();
  const draw = new Map(plan.draw);
  const states = new Map(items.map((id) => [id, { id, kind: slotKind(id), ...existing.get(id) }]));
  // One more line of `state` from its pool, or a virtual line at the kind's lower median level when
  // the pool is empty, counted in `short`.
  const add = (state, short) => {
    const pool = pools.get(state.kind);
    const next = taken.get(state.kind) ?? 0;
    let level = medians.get(state.kind);
    if (next < pool.length) {
      const entry = pool[next];
      taken.set(state.kind, next + 1);
      level = entry.slot.level ?? '1';
      const old = entry.slot.recipe;
      if (old && catalog.items[old] && countedRecipe(tags, old)) shift(draw, state.kind, old, level, -1n);
      chosen.push({ kind: state.kind, entry, item: state.id, to: state.id });
    } else {
      short.set(state.kind, (short.get(state.kind) ?? 0) + 1);
    }
    const line = lineFor(world, state.kind, state.id, level);
    state.rate += line.rate;
    state.lines += 1n;
    state.round += line.output;
    shift(draw, state.kind, state.id, level, 1n);
  };
  // Step 0: the new product lines.
  const rootState = states.get(root);
  for (let count = current; count < total; count += 1) add(rootState, missing);
  const upstream = items.filter((id) => id !== root).map((id) => states.get(id));
  // Step A: one line for every upstream item without any line.
  for (const state of upstream) if (state.lines === 0n) add(state, missing);
  // Step B: the balance.
  for (const state of upstream) {
    while (state.rate + state.lines < (draw.get(state.id) ?? 0n) && state.round < need.get(state.id)) add(state, extra);
  }
  // Group the changes by item: product first, then upstream in topological order; within an item,
  // selection order (the sort is stable).
  const rank = new Map(items.map((id, index) => [id, index]));
  chosen.sort((a, b) => rank.get(a.item) - rank.get(b.item));
  return { chosen, missing, extra };
}

// Lower median level of all slots of `kind` (sorted ascending, index floor((n - 1) / 2)).
function medianLevel(world, kind) {
  const levels = slotGroup(world, kind).map((slot) => BigInt(slot.level ?? '1')).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return levels.length ? String(levels[Math.floor((levels.length - 1) / 2)]) : '1';
}

const balanced = (result) => result.missing.size === 0 && result.extra.size === 0;

// missing and extra added per kind; missing kinds first (steps 0 and A run before step B).
function shortList({ missing, extra }) {
  const short = new Map(missing);
  for (const [kind, count] of extra) short.set(kind, (short.get(kind) ?? 0) + count);
  return [...short].map(([kind, count]) => ({ kind, count }));
}

// Shape of one preview change { kind, index, from, to } from the view (untrusted input).
const validChange = (change) => change !== null && typeof change === 'object' && typeof change.kind === 'string' &&
  Number.isSafeInteger(change.index) && change.index >= 0 &&
  (change.from === null || typeof change.from === 'string') &&
  (typeof change.to === 'string' || (change.to === null && typeof change.from === 'string'));

// Gap of the ordered product: count - (stock - merchant hold), the hold-adjusted stock floored at zero.
function orderGap(world, order) {
  const held = quantity(world, order.item) - activeMerchantHoldQuantity(world, order.item);
  return BigInt(order.count) - (held > 0n ? held : 0n);
}

// Mutates `world`; callers run it on a copy.
// Takes every line with `to` null down first (clearProductionBatch), then arranges the others. Manual
// station priority of arranged stations is left as it is. A station given an item of the locked
// order's chain joins the order tier of orderedStations at the settlement after its arrangement.
function executeChanges(world, changes) {
  for (const { kind, index, to } of changes) {
    if (to === null && !clearProductionBatch(world, kind, [index])) return false;
  }
  for (const { kind, index, to } of changes) {
    if (to !== null && !assignProductionBatch(world, kind, [index], to)) return false;
  }
  return true;
}

// Counts slots outside this order's chain whose recipe directly consumes at least one upstream item
// (`upstreamUsers`, deduplicated per slot) and, per upstream item, how many such slots consume it.
function upstreamConsumers(world, items, root) {
  const chain = new Set(items);
  const upstream = new Set(items.filter((id) => id !== root));
  let upstreamUsers = 0;
  const itemUsers = new Map();
  if (!upstream.size) return { upstreamUsers, itemUsers };
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      const recipe = slot.recipe;
      if (!recipe || chain.has(recipe)) continue;
      const inputs = catalog.items[recipe]?.inputs;
      if (!inputs) continue;
      let matched = false;
      for (const id of Object.keys(inputs)) {
        if (!upstream.has(id)) continue;
        matched = true;
        itemUsers.set(id, (itemUsers.get(id) ?? 0) + 1);
      }
      if (matched) upstreamUsers += 1;
    }
  }
  return { upstreamUsers, itemUsers };
}

function lockedOrder(world, orderId) {
  const order = world.orders.active.find((entry) => entry.id === orderId);
  return order?.status === 'locked' ? order : null;
}

function planChanges(world, order, requestedLines, clearUpstream = false) {
  const root = order.item;
  if (!catalog.items[root]) return { status: 'blocked', reason: 'notAccepted' };
  const gap = orderGap(world, order);
  if (gap <= 0n) return { status: 'blocked', reason: 'stockReady' };

  const { items, need } = chainNeeds(root, gap);
  const locked = items.find((id) => !world.unlocked.includes(id));
  if (locked) return { status: 'blocked', reason: 'locked', item: locked };
  const missing = items.map(slotKind).find((kind) => !kind || slotGroup(world, kind).length === 0);
  if (missing !== undefined) return { status: 'blocked', reason: 'missingFacility', kind: missing };

  const tags = orderItemTags(world);
  const surplus = surplusLines(world, tags, new Set(items));
  const pools = new Map();
  for (const kind of new Set(items.map(slotKind))) pools.set(kind, candidatePool(world, kind, tags, surplus));
  const existing = new Map(items.map((id) => [id, existingLines(world, id)]));
  const medians = new Map([...pools.keys()].map((kind) => [kind, medianLevel(world, kind)]));
  const plan = { root, items, need, existing, pools, tags, medians, draw: countedDraw(world, tags) };
  const trials = new Map();
  const attempt = (total) => {
    if (!trials.has(total)) trials.set(total, allocate(world, plan, total));
    return trials.get(total);
  };

  // Range of the product's total lines (see the header). Product lines on priority slots are never
  // taken down; the default keeps the current count.
  const shared = otherOrderItems(world, order.id);
  const rootKind = slotKind(root);
  const current = Number(existing.get(root).lines);
  const capacity = slotGroup(world, rootKind).length;
  const start = Math.max(current, 1);
  let max = start;
  if (balanced(attempt(start))) {
    for (let total = start + 1; total <= capacity && balanced(attempt(total)); total += 1) max = total;
  } else if (current === 0 && attempt(1).missing.size) {
    const short = shortList({ missing: attempt(1).missing, extra: new Map() });
    return { status: 'blocked', reason: 'noSlot', kind: short[0].kind, short };
  }
  const pinned = slotGroup(world, rootKind).filter((slot) => slot.recipe === root && slot.priority === true).length;
  const min = shared.has(root) ? current : pinned;

  const clamp = (lines) => Math.min(max, Math.max(min, lines));
  const recommended = clamp(current);
  const rootRange = { min, max, recommended, current };
  const rootLines = Number.isInteger(requestedLines) ? clamp(requestedLines) : recommended;

  const result = rootLines < current ? allocate(world, plan, rootLines, clearUpstream) : attempt(rootLines);
  const { upstreamUsers, itemUsers } = upstreamConsumers(world, items, root);
  const changes = result.chosen.map(({ kind, entry, item, to }) => {
    const users = to === null && item !== root ? (itemUsers.get(item) ?? 0) : 0;
    return {
      kind, index: entry.index, from: entry.slot.recipe ?? null, to, running: Boolean(entry.slot.batch),
      ...(users > 0 ? { users } : {}),
    };
  });
  const base = { status: 'ok', changes, rootRange, rootLines, upstreamUsers };
  if (rootLines >= 1 && !balanced(result)) {
    const short = shortList(result);
    return short.length ? { ...base, short } : base;
  }
  if (rootLines >= 1 && rootLines === max && max < capacity) {
    const short = shortList(attempt(max + 1));
    return short.length ? { ...base, short, shortNext: true } : base;
  }
  return base;
}

// Completion after the plan ran on `world` (a copy). Running lines and stock come first
// (orderCompletion); lines that cannot start a batch yet are estimated from real hourly output,
// where idle stations draw on upstream real output (actualHourlyProduction).
function plannedCompletion(world, order) {
  const scheduled = orderCompletion(world, order);
  if (scheduled.status === 'ready' || scheduled.status === 'scheduled') return scheduled;
  const held = quantity(world, order.item) - activeMerchantHoldQuantity(world, order.item);
  const gap = BigInt(order.count) - (held > 0n ? held : 0n);
  if (gap <= 0n) return { status: 'ready' };
  const hourly = actualHourlyProduction(world).find((row) => row.id === order.item)?.net ?? 0n;
  if (hourly <= 0n) return { status: 'unknown' };
  const at = BigInt(world.clockMs) + ceilDiv(gap * 100n * 3_600_000n, hourly);
  const atMs = Number(at);
  return Number.isSafeInteger(atMs) && BigInt(atMs) === at
    ? { status: 'scheduled', atMs, estimated: true } : { status: 'unknown' };
}

// `completion: false` skips the copy and the completion estimate (for button states).
// `rootLines` picks the product's total lines within rootRange (clamped); omitted, the recommended count.
// `clearUpstream: true` also takes down surplus non-priority upstream lines when reducing product lines.
export function planOrderLines(world, orderId, { completion = true, rootLines, clearUpstream = false } = {}) {
  const order = lockedOrder(world, orderId);
  if (!order) return { status: 'blocked', reason: 'notAccepted' };
  const plan = planChanges(world, order, rootLines, Boolean(clearUpstream));
  if (plan.status !== 'ok' || !completion) return plan;
  const copy = structuredClone(world);
  const estimate = executeChanges(copy, plan.changes)
    ? plannedCompletion(copy, copy.orders.active.find((entry) => entry.id === orderId))
    : { status: 'unknown' };
  return { ...plan, completion: estimate };
}

// Runs the preview's own changes (docs/tasks/2026-12-07-order-plan-execute-preview.md) without
// recomputing the plan. Refused (false, world unchanged) unless the order is still locked, its gap is
// above zero, `changes` is non-empty and every change still holds: a facility or station kind, an
// existing slot index, no (kind, index) twice, the slot's recipe equals `from` (null for none) and the
// slot has no manual priority. An arrangement also needs `to` a researched item and a slot without
// order tag, or a slot whose recipe has surplus lines (judged as in the plan on the current world)
// with no more of that recipe's slots taken than it has surplus lines; a take-down (`to` null) needs
// `from` in the order product's recipe chain, and outside other locked orders' chains for the order
// product itself or not a locked order's product for upstream items.
// Take-downs run before arrangements.
export function applyOrderLines(world, orderId, changes) {
  const order = lockedOrder(world, orderId);
  if (!order || orderGap(world, order) <= 0n) return false;
  if (!Array.isArray(changes) || !changes.length || !changes.every(validChange)) return false;
  const tags = orderItemTags(world);
  const chain = new Set(topologicalChain(order.item));
  const shared = otherOrderItems(world, order.id);
  const surplus = surplusLines(world, tags, chain);
  const reused = new Map();
  const seen = new Set();
  for (const { kind, index, from, to } of changes) {
    if (!slotKinds.has(kind)) return false;
    const slot = slotGroup(world, kind)[index];
    const key = `${kind}:${index}`;
    if (!slot || seen.has(key)) return false;
    seen.add(key);
    if ((slot.recipe ?? null) !== from || slot.priority === true) return false;
    if (to === null) {
      if (!chain.has(from) || (from === order.item ? shared.has(from) : tags.products.has(from))) return false;
      continue;
    }
    if (!catalog.items[to] || !world.unlocked.includes(to)) return false;
    if (!tagged(tags, slot)) continue;
    const count = (reused.get(from) ?? 0) + 1;
    if (from === null || count > (surplus.get(from)?.length ?? 0)) return false;
    reused.set(from, count);
  }
  // Only the checked fields reach executeChanges. Work on a copy so a refused arrangement leaves the
  // world untouched.
  const planned = changes.map(({ kind, index, to }) => ({ kind, index, to }));
  const copy = structuredClone(world);
  if (!executeChanges(copy, planned)) return false;
  for (const key of Object.keys(world)) if (!Object.hasOwn(copy, key)) delete world[key];
  Object.assign(world, copy);
  return true;
}
