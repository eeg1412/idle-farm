import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis } from './advancement.ts';
import { recordAchievementStat } from './daily-task-pool.ts';
import { activeMerchantHoldQuantity, orderItemTags } from './orders.ts';
import {
  actualHourlyProduction, assignProductionBatch, clearProductionBatch, orderCompletion, productionDurationMs, quantity,
  stationMultiplier,
} from './world.ts';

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
// rate of every slot making x (priority slots included) plus the plan's new lines for x, minus the
// lines it takes down. The target D(x) is the full-speed draw of x (rate x input / output) by the
// counted consumers after the plan: every slot whose recipe takes x and either carries the order tag
// (its recipe is a product or material of a locked order, this one included) or has manual priority,
// plus the plan's new lines, minus the lines it takes down.
// A slot the plan takes from the pool stops drawing on its old recipe's inputs. A shortfall of at most
// one unit per line making x reads as covered.
//
// Arranging T >= E product lines (T above zero) takes slots from the same candidate pools in selection
// order, in three steps (step B runs per item inside the upstream step below): step 0, the T - E new product lines; step A (chain complete), in topological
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
// Bindings (docs/tasks/2026-12-12-order-plan-binding.md): slot.plans lists the locked order IDs a
// slot was planned for (decimal strings, BigInt ascending, no duplicates; absent when empty or when
// the slot has no recipe). A slot is removable for order O when its bindings are exactly {O} and it
// has no manual priority. Only removable lines of this order are ever taken down; slots bound to
// other orders keep their lines and their bindings.
//
// Candidate slots of a kind, in selection order (docs/tasks/2026-12-19-order-plan-incomplete-chain.md):
// idle slots (no recipe, no batch); then the other slots without order tag and without bindings;
// then the order lines of incomplete chains for this order O: slots with order tag, without bindings
// and without manual priority, whose recipe and batch item are each on no complete chain (a locked
// order's chain is complete when every item of it is the recipe of at least one slot of the six
// kinds) and both outside O's own chain. The last two tiers each run waiting for inputs first, then
// running by least progress. Within each, higher level first, then lower index. Slots the plan takes
// down carry this order's binding, so they are never candidates. The trials for max use the same
// pools.
//
// The plan picks T, the product's total line count; E is the lines it has now (rootRange.current).
// The range runs from min = E - (the product's removable lines for this order) to max. Counts are
// tried one by one from max(E, 1) up to capacity (the number of slots of the product's kind),
// stopping at the first count that is not fully balanced; max is the last fully balanced count. When E
// is above zero and T = E is not fully balanced (chain complete or not), max is E and the plan is 'ok'
// with the real lines it could arrange. When E is zero: T = 1 not chain complete gives 'noSlot' with
// short = the missing of T = 1 (no extra); T = 1 chain complete but not fully balanced gives max = 1.
// The recommended T is E clamped to the range.
//
// Product step: T < E takes E - T removable product lines down in take-down order (idle slots first,
// then running ones by least progress, lower level first, then higher index first); T > E is step 0;
// T = E leaves the product as it is. Lines are added (steps 0, A and B) only when T >= 1 and T >= E.
//
// Upstream step, after step A, in topological order (all consumers of x already counted, the plan's
// take-downs no longer supplying or drawing, its new lines supplying and drawing): when lines may be
// added and S(x) + L(x) < D(x), step B adds lines for x. Otherwise the removable lines of x for this
// order are checked in take-down order: a line is taken down while (S(x) - its rate) + (L(x) - 1)
// stays at or above D(x), its rate leaving S(x) and its draw leaving the targets of its inputs; the
// check stops at the first line that does not pass. An item is either added to or trimmed, never
// both. Trimming runs for every T, T = E and T = 0 included.
//
// short (Array<{ kind, count }>: missing and extra added per kind, kinds in first-shortfall order)
// comes with an 'ok' plan when the chosen T is above zero, at least E and not fully balanced (the
// short of that T), or else when T = max above zero and max is below capacity (the short of T = max +
// 1, with shortNext: true). An empty short brings neither field; T < E never brings it.
//
// A change { kind, index, from, to } arranges `to` on the slot; `to` null takes the line `from` down.
// Changes run take-downs first, then arrangements; then the arranged slots are bound to {this order}
// and every other bound slot whose recipe is in this order's chain gains this order's binding.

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
    for (const [input, amount] of Object.entries(item.inputs ?? {}) as [string, any][]) {
      need.set(input, (need.get(input) ?? 0n) + ceilDiv(wanted * BigInt(amount), output));
    }
  }
  return { items, need };
}

// Full-speed draw of each input by one line of `id` at `level`: [input, rate x input / output].
function lineDraw(world, kind, id, level): [string, bigint][] {
  const rate = lineFor(world, kind, id, level).rate;
  const output = BigInt(catalog.items[id].output);
  return Object.entries(catalog.items[id].inputs ?? {}).map(([input, amount]: [string, any]) => [input, rate * BigInt(amount) / output]);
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
const bound = (slot) => Boolean(slot.plans?.length);
// Bound to exactly {orderId} and no manual priority (see the header).
const removable = (slot, orderId) => slot.priority !== true && slot.plans?.length === 1 && slot.plans[0] === orderId;
const byOrderId = (a, b) => { const x = BigInt(a); const y = BigInt(b); return x < y ? -1 : x > y ? 1 : 0; };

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

// Removable slots of order `orderId` making `id` (see the header), in take-down order.
function removalOrder(world, kind, id, orderId) {
  return slotGroup(world, kind).map((slot, index) => ({ slot, index }))
    .filter(({ slot }) => slot.recipe === id && removable(slot, orderId))
    .sort(removalCompare(world));
}

// Items on the chain of some locked order whose chain is complete: every chain item is the recipe of
// at least one slot of the six kinds (stock not looked at).
function completeChainItems(world) {
  const made = new Set();
  for (const kind of slotKinds) for (const slot of slotGroup(world, kind)) if (slot.recipe) made.add(slot.recipe);
  const items = new Set();
  for (const order of world.orders.active) {
    if (order.status !== 'locked' || !catalog.items[order.item]) continue;
    const chain = topologicalChain(order.item);
    if (chain.every((id) => made.has(id))) for (const id of chain) items.add(id);
  }
  return items;
}

// Order line of an incomplete chain for the order whose chain is `chain` (see the header): order tag,
// no bindings, no manual priority; its recipe and batch item each on no complete chain and outside
// `chain`.
function incompleteChainLine(slot, tags, complete, chain) {
  if (slot.priority === true || bound(slot) || !tagged(tags, slot)) return false;
  return [slot.recipe, slot.batch?.id].filter(Boolean).every((id) => !complete.has(id) && !chain.has(id));
}

// Candidates of `kind` in selection order (see the header); slots with manual priority or bindings
// never, slots with order tag only as order lines of incomplete chains (`fallback`), in the last tier.
function candidatePool(world, kind, tags, fallback) {
  const tier = (slot) => !slot.batch ? (slot.recipe ? 1 : 0) : 2;
  const clock = BigInt(world.clockMs);
  const slots = slotGroup(world, kind).map((slot, index) => ({ slot, index }));
  const free = slots.filter(({ slot }) => slot.priority !== true && !tagged(tags, slot) && !bound(slot));
  const last = slots.filter(({ slot }) => fallback(slot));
  const order = (a, b) => {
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
  };
  free.sort(order);
  last.sort(order);
  return [...free.filter(({ slot }) => tier(slot) === 0), ...free.filter(({ slot }) => tier(slot) !== 0), ...last];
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

// Arranges the product at `total` lines (see the header): the product step (new lines from the pools,
// or removable product lines taken down when `total` is below the existing count), step A when lines
// may be added, then the upstream step (step B or trimming per item). `missing` and `extra` map a kind
// to the virtual lines of steps 0 and A and of step B, in first-shortfall order (both empty when no
// line may be added). Chosen entries carry the item the change concerns and `to` (null for a
// take-down).
function allocate(world, plan, total) {
  const { root, items, need, existing, pools, tags, medians, orderId } = plan;
  const chosen = [];
  const missing = new Map();
  const extra = new Map();
  const rootKind = slotKind(root);
  const current = Number(existing.get(root).lines);
  const growing = total >= 1 && total >= current;
  const taken = new Map();
  const draw = new Map<any, any>(plan.draw);
  const shift = (kind, id, level, sign) => {
    for (const [input, value] of lineDraw(world, kind, id, level)) draw.set(input, (draw.get(input) ?? 0n) + sign * value);
  };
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
      if (old && catalog.items[old] && countedRecipe(tags, old)) shift(state.kind, old, level, -1n);
      chosen.push({ kind: state.kind, entry, item: state.id, to: state.id });
    } else {
      short.set(state.kind, (short.get(state.kind) ?? 0) + 1);
    }
    const line = lineFor(world, state.kind, state.id, level);
    state.rate += line.rate;
    state.lines += 1n;
    state.round += line.output;
    shift(state.kind, state.id, level, 1n);
  };
  // Takes the existing removable line `entry` of `state` down: it no longer supplies nor draws.
  const remove = (state, entry) => {
    const level = entry.slot.level ?? '1';
    const line = lineFor(world, state.kind, state.id, level);
    state.rate -= line.rate;
    state.lines -= 1n;
    state.round -= line.output;
    shift(state.kind, state.id, level, -1n);
    chosen.push({ kind: state.kind, entry, item: state.id, to: null });
  };
  // Product step: removable product lines taken down, or step 0 (the new product lines).
  const rootState = states.get(root);
  if (total < current) {
    for (const entry of removalOrder(world, rootKind, root, orderId).slice(0, current - total)) remove(rootState, entry);
  } else {
    for (let count = current; count < total; count += 1) add(rootState, missing);
  }
  const upstream = items.filter((id) => id !== root).map((id) => states.get(id));
  // Step A: one line for every upstream item without any line.
  if (growing) for (const state of upstream) if (state.lines === 0n) add(state, missing);
  // Upstream step: step B (the balance) or trimming, per item in topological order.
  for (const state of upstream) {
    const target = () => draw.get(state.id) ?? 0n;
    if (growing && state.rate + state.lines < target()) {
      while (state.rate + state.lines < target() && state.round < need.get(state.id)) add(state, extra);
      continue;
    }
    for (const entry of removalOrder(world, state.kind, state.id, orderId)) {
      const rate = lineFor(world, state.kind, state.id, entry.slot.level ?? '1').rate;
      if (state.rate - rate + state.lines - 1n < target()) break;
      remove(state, entry);
    }
  }
  // Group the changes by item: product first, then upstream in topological order; within an item,
  // selection order (the sort is stable).
  const rank = new Map<any, number>(items.map((id, index) => [id, index]));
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

// Mutates `world`; runs on the copy after executeChanges (docs/tasks/2026-12-12-order-plan-binding.md
// rule 2). Every arranged slot is bound to {order} alone. Every other slot whose recipe is in the
// order's chain (product and inputs, as orderItemTags) and whose bindings are non-empty and lack the
// order gains it, manual priority stations included; unbound slots stay unbound.
function bindOrderLines(world, order, planned) {
  for (const { kind, index, to } of planned) if (to !== null) slotGroup(world, kind)[index].plans = [order.id];
  const chain = new Set(topologicalChain(order.item));
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      if (!chain.has(slot.recipe) || !bound(slot) || slot.plans.includes(order.id)) continue;
      slot.plans = [...slot.plans, order.id].sort(byOrderId);
    }
  }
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

  const { items, need } = chainNeeds(root, gap);
  const locked = items.find((id) => !world.unlocked.includes(id));
  if (locked) return { status: 'blocked', reason: 'locked', item: locked };
  const missing = items.map(slotKind).find((kind) => !kind || slotGroup(world, kind).length === 0);
  if (missing !== undefined) return { status: 'blocked', reason: 'missingFacility', kind: missing };

  const tags = orderItemTags(world);
  const complete = completeChainItems(world);
  const chain = new Set(items);
  const fallback = (slot) => incompleteChainLine(slot, tags, complete, chain);
  const pools = new Map();
  for (const kind of new Set(items.map(slotKind))) pools.set(kind, candidatePool(world, kind, tags, fallback));
  const existing = new Map(items.map((id) => [id, existingLines(world, id)]));
  const medians = new Map([...pools.keys()].map((kind) => [kind, medianLevel(world, kind)]));
  const plan = { root, items, need, existing, pools, tags, medians, orderId: order.id, draw: countedDraw(world, tags) };
  const trials = new Map();
  const attempt = (total) => {
    if (!trials.has(total)) trials.set(total, allocate(world, plan, total));
    return trials.get(total);
  };

  // Range of the product's total lines (see the header). Only the product's removable lines for this
  // order can be taken down; the default keeps the current count.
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
  const min = current - removalOrder(world, rootKind, root, order.id).length;

  const clamp = (lines) => Math.min(max, Math.max(min, lines));
  const recommended = clamp(current);
  const rootRange = { min, max, recommended, current };
  const rootLines = Number.isInteger(requestedLines) ? clamp(requestedLines) : recommended;

  const result = attempt(rootLines);
  const changes = result.chosen.map(({ kind, entry, to }) => ({
    kind, index: entry.index, from: entry.slot.recipe ?? null, to, running: Boolean(entry.slot.batch),
  }));
  const base = { status: 'ok', changes, rootRange, rootLines };
  // Only a plan that may add lines (T >= 1 and T >= E) shows a shortfall.
  if (rootLines < 1 || rootLines < current) return base;
  if (!balanced(result)) {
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
export function planOrderLines(world, orderId, { completion = true, rootLines }: { completion?: boolean, rootLines?: any } = {}): any {
  const order = lockedOrder(world, orderId);
  if (!order) return { status: 'blocked', reason: 'notAccepted' };
  const plan: any = planChanges(world, order, rootLines);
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
// slot has no manual priority. A take-down (`to` null) needs a slot removable for this order (bound to
// exactly this order); an arrangement needs `to` a researched item and a slot either without order tag
// and without bindings, or an order line of an incomplete chain for this order (see the header), both
// judged on the world at confirmation. Take-downs run before arrangements; then the bindings are
// written (bindOrderLines).
export function applyOrderLines(world, orderId, changes) {
  const order = lockedOrder(world, orderId);
  if (!order || orderGap(world, order) <= 0n) return false;
  if (!Array.isArray(changes) || !changes.length || !changes.every(validChange)) return false;
  const tags = orderItemTags(world);
  const complete = completeChainItems(world);
  const chain = new Set(topologicalChain(order.item));
  const seen = new Set();
  for (const { kind, index, from, to } of changes) {
    if (!slotKinds.has(kind)) return false;
    const slot = slotGroup(world, kind)[index];
    const key = `${kind}:${index}`;
    if (!slot || seen.has(key)) return false;
    seen.add(key);
    if ((slot.recipe ?? null) !== from || slot.priority === true) return false;
    if (to === null) {
      if (!removable(slot, order.id)) return false;
      continue;
    }
    if (!catalog.items[to] || !world.unlocked.includes(to)) return false;
    if ((tagged(tags, slot) || bound(slot)) && !incompleteChainLine(slot, tags, complete, chain)) return false;
  }
  // Only the checked fields reach executeChanges. Work on a copy so a refused arrangement leaves the
  // world untouched.
  const planned = changes.map(({ kind, index, to }) => ({ kind, index, to }));
  const copy = structuredClone(world);
  if (!executeChanges(copy, planned)) return false;
  bindOrderLines(copy, order, planned);
  recordAchievementStat(copy, 'orderPlans', 1n);
  for (const key of Object.keys(world)) if (!Object.hasOwn(copy, key)) delete world[key];
  Object.assign(world, copy);
  return true;
}
