import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis } from './advancement.js';
import { activeMerchantHoldQuantity, orderItemTags } from './orders.js';
import {
  actualHourlyProduction, assignProductionBatch, availableToProduce, clearProductionBatch, orderCompletion, productionDurationMs, quantity,
  stationMultiplier,
} from './world.js';

// Order line planning (docs/tasks/2026-11-28-order-line-plan.md).
//
// Quantity model: the gap of the ordered product is count - (stock - merchant hold). Walking the
// recipe inputs in topological order, an item x still to be made needs net(x) = demand(x) - stock(x)
// (stock = availableToProduce, which leaves the processing reserve and the merchant hold), and
// each input i of x is demanded ceil(net(x) x inputs[i] / output) more. Station levels scale inputs
// and output alike, so the ratio does not depend on levels.
//
// Rate model: the product runs at R (items per hour of its existing order lines plus the new ones),
// finishing its gap in net(root) / R; over that span an upstream item x must arrive at
// D(x) = R x net(x) / net(root). Every slot already making x (all such slots carry the order tag)
// counts toward x at its current-level full-speed rate. New lines for x are added in selection order
// while the rate stays below D(x) and one round of batches (sum of per-batch outputs) stays below
// net(x); an item with no line at all gets at least one. Rates are items per hour x 10^12, floored
// per line; a shortfall of at most one unit per counted line reads as covered.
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
// The plan picks T, the product's total line count; E is the lines it has now. The range runs from
// min (one when E is zero; E when another locked order's chain also holds the product; otherwise the
// product's lines on priority slots) to max. New lines run up to the product's candidates less those
// the chain's lineless items of the same kind need: when E is zero, max is that count and 'noSlot'
// follows when it is below one, or when another kind's candidates cannot give each of its lineless
// items one line; when E is above zero, max is E plus that count (never below E) and neither check
// applies. The recommended T is E plus the new lines the former rule picks: from what one batch
// round needs, one line less at a time until the upstream balances (none, or one when E is zero,
// when nothing balances); it never takes a line down.
//
// T >= E: T - E new product lines; every upstream item without a line gets one, then lines toward
// the balance in topological order while candidates last; when even one each does not fit, 'noSlot'
// (with rootRange and rootLines when the range offers more than one count). No line is taken down.
//
// T < E: E - T product lines are taken down, idle slots first, then running ones by least progress,
// lower level first, then higher index first. Upstream lines stay as they are.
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

function chainNeeds(world, root, gap) {
  const chain = topologicalChain(root);
  const demand = new Map([[root, gap]]);
  const net = new Map();
  for (const id of chain) {
    const wanted = demand.get(id) ?? 0n;
    const stock = id === root ? 0n : availableToProduce(world, id);
    const short = wanted - stock;
    if (short <= 0n) continue;
    net.set(id, short);
    const item = catalog.items[id];
    const output = BigInt(item.output);
    for (const [input, amount] of Object.entries(item.inputs ?? {})) {
      demand.set(input, (demand.get(input) ?? 0n) + ceilDiv(short * BigInt(amount), output));
    }
  }
  // Items still to be made, product first.
  return { items: chain.filter((id) => net.has(id)), net };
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
// pools, or product lines taken down when `total` is below the existing count. `balanced` tells
// whether every upstream item reached the balance (always when taking down). Chosen entries carry the
// item the change concerns and `to` (null for a take-down).
function allocate(world, root, items, net, existing, pools, total) {
  const taken = new Map([...pools.keys()].map((kind) => [kind, 0]));
  const take = (kind) => {
    const pool = pools.get(kind);
    const next = taken.get(kind);
    if (next >= pool.length) return null;
    taken.set(kind, next + 1);
    return pool[next];
  };
  const chosen = [];
  const rootKind = slotKind(root);
  const current = Number(existing.get(root).lines);
  if (total < current) {
    for (const entry of removalOrder(world, rootKind, root).slice(0, current - total)) {
      chosen.push({ kind: rootKind, entry, item: root, to: null });
    }
    return { chosen, balanced: true };
  }
  let rootRate = existing.get(root).rate;
  for (let count = current; count < total; count += 1) {
    const entry = take(rootKind);
    if (!entry) return { failed: rootKind };
    rootRate += lineFor(world, rootKind, root, entry.slot.level ?? '1').rate;
    chosen.push({ kind: rootKind, entry, item: root, to: root });
  }
  if (rootRate <= 0n) return { failed: rootKind };
  const upstream = items.filter((id) => id !== root).map((id) => ({ id, kind: slotKind(id), ...existing.get(id) }));
  const add = (state) => {
    const entry = take(state.kind);
    if (!entry) return false;
    const line = lineFor(world, state.kind, state.id, entry.slot.level ?? '1');
    state.rate += line.rate;
    state.lines += 1n;
    state.round += line.output;
    chosen.push({ kind: state.kind, entry, item: state.id, to: state.id });
    return true;
  };
  for (const state of upstream) {
    if (state.lines === 0n && !add(state)) return { failed: state.kind };
  }
  let balanced = true;
  for (const state of upstream) {
    const target = rootRate * net.get(state.id) / net.get(root);
    while (state.rate + state.lines < target && state.round < net.get(state.id)) {
      if (!add(state)) { balanced = false; break; }
    }
  }
  // Group the changes by item: product first, then upstream in topological order; within an item,
  // selection order (the sort is stable).
  const rank = new Map(items.map((id, index) => [id, index]));
  chosen.sort((a, b) => rank.get(a.item) - rank.get(b.item));
  return { chosen, balanced };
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

function lockedOrder(world, orderId) {
  const order = world.orders.active.find((entry) => entry.id === orderId);
  return order?.status === 'locked' ? order : null;
}

function planChanges(world, order, requestedLines) {
  const root = order.item;
  if (!catalog.items[root]) return { status: 'blocked', reason: 'notAccepted' };
  const gap = orderGap(world, order);
  if (gap <= 0n) return { status: 'blocked', reason: 'stockReady' };

  const { items, net } = chainNeeds(world, root, gap);
  const locked = items.find((id) => !world.unlocked.includes(id));
  if (locked) return { status: 'blocked', reason: 'locked', item: locked };
  const missing = items.map(slotKind).find((kind) => !kind || slotGroup(world, kind).length === 0);
  if (missing !== undefined) return { status: 'blocked', reason: 'missingFacility', kind: missing };

  const tags = orderItemTags(world);
  const surplus = surplusLines(world, tags, new Set(topologicalChain(root)));
  const pools = new Map();
  for (const kind of new Set(items.map(slotKind))) pools.set(kind, candidatePool(world, kind, tags, surplus));
  const existing = new Map(items.map((id) => [id, existingLines(world, id)]));

  // Range of the product's total lines (see the header). New lines: none, or one when the product has
  // no line, up to the product's candidates less the one line every upstream item without any line
  // still needs from the same pool; when the product has no line, other pools must cover their own
  // such items. Product lines on priority slots are never taken down.
  const shared = otherOrderItems(world, order.id);
  const rootKind = slotKind(root);
  const rootExisting = existing.get(root);
  const minimum = new Map();
  for (const id of items) {
    if (id === root || existing.get(id).lines > 0n) continue;
    const kind = slotKind(id);
    minimum.set(kind, (minimum.get(kind) ?? 0) + 1);
  }
  const current = Number(rootExisting.lines);
  for (const [kind, count] of minimum) {
    if (current === 0 && kind !== rootKind && pools.get(kind).length < count) return { status: 'blocked', reason: 'noSlot', kind };
  }
  const addMin = current > 0 ? 0 : 1;
  const addMax = pools.get(rootKind).length - (minimum.get(rootKind) ?? 0);
  const pinned = slotGroup(world, rootKind).filter((slot) => slot.recipe === root && slot.priority === true).length;
  const min = current === 0 ? 1 : shared.has(root) ? current : pinned;
  const max = current === 0 ? addMax : current + Math.max(addMax, 0);
  if (max < min) return { status: 'blocked', reason: 'noSlot', kind: rootKind };

  // Recommended new lines: from as many as one batch round needs to cover the gap, down to the first
  // count whose upstream balances; the fewest new lines when none does.
  let roundLines = 0;
  let round = rootExisting.round;
  for (const { slot } of pools.get(rootKind)) {
    if (round >= gap || roundLines >= addMax) break;
    round += batchOutput(world, rootKind, root, slot.level ?? '1');
    roundLines += 1;
  }
  let recommendedNew = addMin;
  for (let lines = Math.max(roundLines, addMin); lines > addMin; lines -= 1) {
    if (allocate(world, root, items, net, existing, pools, current + lines).balanced) { recommendedNew = lines; break; }
  }
  const clamp = (lines) => Math.min(max, Math.max(min, lines));
  const recommended = clamp(current + recommendedNew);
  const rootRange = { min, max, recommended };
  const rootLines = Number.isInteger(requestedLines) ? clamp(requestedLines) : recommended;

  const result = allocate(world, root, items, net, existing, pools, rootLines);
  if (!result.chosen) {
    return max > min
      ? { status: 'blocked', reason: 'noSlot', kind: result.failed, rootRange, rootLines }
      : { status: 'blocked', reason: 'noSlot', kind: result.failed };
  }
  const changes = result.chosen.map(({ kind, entry, to }) => ({
    kind, index: entry.index, from: entry.slot.recipe ?? null, to, running: Boolean(entry.slot.batch),
  }));
  return { status: 'ok', changes, rootRange, rootLines };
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
export function planOrderLines(world, orderId, { completion = true, rootLines } = {}) {
  const order = lockedOrder(world, orderId);
  if (!order) return { status: 'blocked', reason: 'notAccepted' };
  const plan = planChanges(world, order, rootLines);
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
// `from` in the order product's recipe chain and outside the chains of the other locked orders.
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
      if (!chain.has(from) || shared.has(from)) return false;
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
