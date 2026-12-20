import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis } from './advancement.ts';
import { rebalanceAfterOrderPlan, runAutoChanges } from './auto-plan.ts';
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
// lines it takes down or gives to another item. The target D(x) is the effective demand D_eff(x)
// (below) of the counted consumers after the plan: every slot whose recipe takes x and either carries
// the order tag (its recipe is a product or material of a locked order, this one included) or has
// manual priority, plus the plan's new lines, minus the lines it takes down or gives to another item.
// A slot the plan takes from the pool stops drawing on its old recipe's inputs. A shortfall of at most
// one unit per line making x reads as covered.
//
// Effective demand (docs/tasks/2026-12-19-smart-production-plan-dispatch.md, round 5 ruling 4): a
// counted consumer line c of x adds its full-speed draw of x (rate x input / output) times u(c). u = 1
// when c has manual priority or its recipe is the product of a locked order that is not ready (this
// order's product included; ready orders, see Borrowable lines); otherwise u = min(1, D_eff(y) / S(y))
// for y the recipe of c, and u = 1 when S(y) = 0. A ready order's product with no counted consumer has
// D_eff 0, so its lines count u = 0 and their inputs' lines become excess (round 5 ruling 4 decision 5).
// Consumers outside this order's chain take u from the current world (consumers before their inputs
// over the recipe graph). Consumers on the chain take u from the plan's own state: the chain is walked
// in topological order, so when x is handled every chain consumer y of x has its final D_eff(y) and
// S(y) after the plan's lines for y. Step B, trimming, the released lines, the trials for max and
// short all count D_eff.
//
// Smart plan consumers (round 5 ruling 13): the checks that take supply away from an upstream item x
// (trimming, at every T; the rechecking pass; a released line moved to another item or taken down; a
// kept line given to a later item) use keep(x), D_eff(x) with every smart plan line (slot.auto, no
// manual priority) that draws x counted at its full-speed draw, order tag or not. The plan so never
// takes away supply a smart plan line draws, and the smart plan rebalance has no shortfall of its own
// making to repair there. Step B adds lines up to D_eff(x) alone.
//
// Arranging T product lines (T above zero; round 5 ruling 32) takes slots from the same candidate pools
// in selection order, in three steps (step B runs per item inside the upstream step below): step 0, the
// T - E new product lines (only when T > E); step A (chain complete), in topological order, one line for every upstream item
// without any line; step B (balance), in topological order, lines for each upstream item x until S(x)
// plus the line count making x reaches D(x), or one round of batches (sum of per-batch outputs of the
// lines making x) reaches need(x).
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
// other orders keep their lines and their bindings, except borrowable lines.
//
// Borrowable lines (round 5 ruling 1): a locked order is ready when its product's stock less the
// merchant hold covers the counts of every locked order of that product. A line is borrowable by O
// when its bindings are exactly one ready order other than O and it has no manual priority; a line
// bound to several orders is never borrowed. A borrowable line whose recipe and batch item are both
// outside O's chain is a tier 3 candidate; one making an upstream item of O's chain is a releasable
// line (below). A borrowed line arranged for another recipe loses its old binding and is bound to
// {O}; one left on its recipe keeps its binding and gains O's (bindings, at the end). Borrowable
// lines are never taken down.
//
// Candidate slots of a kind, in selection order (docs/tasks/2026-12-19-order-plan-incomplete-chain.md,
// docs/tasks/2026-12-19-smart-production-plan.md §8.1), four tiers:
// 1. idle slots (no recipe, no batch, no smart plan mark);
// 2. smart plan lines (slot.auto) without bindings and without manual priority, whose recipe and batch
//    item are both outside O's own chain (they may be on another order's chain);
// 3. the other slots without order tag, without bindings and without smart plan mark, and the
//    borrowable lines whose recipe and batch item are both outside O's own chain;
// 4. the order lines of incomplete chains for this order O: slots with order tag, without bindings,
//    without manual priority and without smart plan mark, whose recipe and batch item are each on no
//    complete chain (a locked order's chain is complete when every item of it is the recipe of at
//    least one slot of the six kinds) and both outside O's own chain.
// Tiers 2 to 4 each run waiting for inputs first, then running by least progress. Within each, higher
// level first, then lower index. Slots the plan takes down carry this order's binding, so they are
// never candidates. The trials for max use the same pools. Binding a slot ends its smart plan mark.
//
// Line levels (round 5 ruling 21): a line taken from a pool for an item x (step A or B) comes from
// the first tier still holding a slot; within that tier it is the slot at the lowest level whose line
// ends the shortfall of x (S(x) + its rate + L(x) + 1 >= D(x), or one round of batches reaching
// need(x)), or, when none does, the slot at the highest level, and step B goes on. Equal levels keep
// the tier's order. Step 0 takes the slots in pool order. Step A only holds a slot of the kind for each
// item (while a free one is left) and picks it when the item is handled, when D(x) is known; with no
// free slot left the line is taken at once as before.
//
// Chain lines back in the pools (round 4; round 5 rulings 8 and 19): no tier holds a slot making an
// item of O's own chain, so a line already on the chain (inherited from a delivered order through
// releaseOrderLines, a manual or smart plan line, a borrowable line) could block its other items. The
// releasable lines are the slots of the chain's kinds whose recipe is an upstream item of O's chain
// (the product's lines are not released), without manual priority, bound to nothing, to O alone, or
// borrowable. When a count T is not fully balanced, T is computed again with every releasable line
// released at once (the released run) and, when still not fully balanced, once more as the merged run
// and then as the merged run without give-back (below). Released lines stop supplying and drawing up
// front.
// - Released run: a line added for an item x (step 0, A or B) takes, in this order, a released line
//   of x (lines that cannot be taken down first, then the reverse of take-down order; step B takes
//   these beyond the one-round limit); the kind's pool (line levels above); a kept line of another
//   item (below); another released line of the kind (take-down order); a virtual line. In step A, items
//   whose released line can come back take it first, before any item takes a released line of another
//   item.
// - Merged run: the released lines join their kind's first tier (idle slots), same recipe or not, and
//   lines are picked by level as above over the pool and the released lines together: first among the
//   released lines of x, the pool slots and the released lines of other items not running (in that
//   order for equal levels); the running released lines of other items only when none of those ends
//   the shortfall; then the highest level of all. Step A holds count the free released lines too.
// In both, after step B or trimming of x, every released line of x that cannot be taken down and was
// not taken stays on x (kept). A kept line of an item y already handled goes to a later item only
// while y stays covered without it ((S(y) - its rate) + (L(y) - 1) >= keep(y)), first in take-down
// order (in the merged run, as one of the running or waiting released lines). Once x keeps lines, the
// released lines of other items taken for x go back, latest first, while the kept lines of x cover x
// ((S(x) - its rate) + (L(x) - 1) >= keep(x)): a kept line taken from y back to y, kept again; a free
// one free again. The merged run without give-back skips this; its result is loose when, after the
// rechecking pass, an item x still holds a released line of another item while x stays covered
// without it (the next plan would take that line, bound to O then, down: a take-down not allowed for
// it now), and a loose result is not used. After the upstream step
// comes the rechecking pass, in topological order on the final draws, over the inputs of an item that
// gave a kept line away (sized while it still drew) and the items that kept lines: the lines the plan
// added for such an item x from the pools or as virtual lines go back, latest first, while x keeps
// another line and stays at or above keep(x) (a pool slot given back is free again); then the
// removable lines of x are trimmed against keep(x) as in the upstream step. The inputs of an item that
// lost a line are checked in turn. A released line given back its own item is no change. At the end,
// a released line moved to another item is rejected when its own item x falls below keep(x); a
// released line nothing took is taken down when it is removable for O and rejected otherwise. A run
// with rejects is computed again without the rejected lines (they stay as they are, supplying and
// drawing); every such run rejects at least one more line or ends, so each of the three runs takes at
// most the releasable line count plus one computations. A later run replaces the result so far only
// when it is short of fewer lines (missing first, then extra). The trials for max, short and the
// chosen count all use this procedure.
//
// Smart plan rebalance (§8.2, round 5 ruling 3): the preview (planOrderLines with completion) runs the
// changes and writes the bindings on a copy; when at least one change ran, auto-plan.ts
// rebalanceAfterOrderPlan(copy, before, touched) runs once (`before` the world before the changes,
// read only; `touched` the lines the changes arranged or took down), and its changes come with the
// preview (rebalance.changes) when it changes at least one line. What it repairs and keeps is defined
// in auto-plan.ts. applyOrderLines does not recompute it: after the order changes and bindings it runs
// the confirmed rebalance changes on the same copy, skipping only those that cannot run (auto-plan.ts
// runAutoChanges).
//
// Within one plan (planChanges) lineFor and lineDraw are memoized by (kind, item, level) (round 5
// ruling 11B); the plan never changes the world it reads.
//
// The plan picks T, the product's total line count; E is the lines it has now (rootRange.current).
// The range runs from min = E - (the product's removable lines for this order) to max. Counts are
// tried one by one from max(E, 1) up to capacity (the number of slots of the product's kind),
// stopping at the first count that is not fully balanced; max is the last fully balanced count. When E
// is above zero and T = E is not fully balanced (chain complete or not), max is E and the plan is 'ok'
// with the real lines it could arrange. When E is zero: T = 1 not chain complete gives 'noSlot' with
// short = the missing of T = 1 (no extra); T = 1 chain complete but not fully balanced gives max = 1.
// The recommended T is max(E, 1) clamped to the range (round 5 ruling 15): a product without lines
// defaults to one line.
//
// Product step: T < E takes E - T removable product lines down in take-down order (idle slots first,
// then running ones by least progress, lower level first, then higher index first); T > E is step 0;
// T = E leaves the product as it is. Steps A and B add upstream lines for every T >= 1, T < E included
// (the chain is filled for the T product lines left); T = 0 adds no line.
//
// Upstream step, after step A, in topological order (all consumers of x already counted, the plan's
// take-downs no longer supplying or drawing, its new lines supplying and drawing): when lines may be
// added and S(x) + L(x) < D(x), step B adds lines for x. Then (round 5 ruling 24: lines added first,
// trimmed after) the removable lines of x for this order (released lines of x given back x included:
// one taken off goes free again and is taken down at the end when nothing takes it) are checked in
// take-down order: a line is taken down while (S(x) - its rate) + (L(x) - 1) stays at or above
// keep(x), S(x) and L(x) here leaving out the virtual lines added for x; its rate leaves S(x) and its
// draw leaves the targets of its inputs; the check stops at the first line that does not pass. So a new line that alone covers
// what an old removable line gave replaces it in the same plan. Trimming runs for every T, T = E and
// T = 0 included; lines added by this plan are never trimmed (they are not bound yet).
//
// short (Array<{ kind, count }>: missing and extra added per kind, kinds in first-shortfall order)
// comes with an 'ok' plan when the chosen T is above zero and not fully balanced (the short of that T,
// T < E included), or else when T = max above zero and max is below capacity (the short of T = max +
// 1, with shortNext: true). An empty short brings neither field; T = 0 never brings it.
//
// A change { kind, index, from, to } arranges `to` on the slot; `to` null takes the line `from` down.
// Changes run take-downs first, then arrangements; then the arranged slots are bound to {this order}
// and every other bound slot whose recipe is in this order's chain gains this order's binding.

const facilityKinds = new Set(['C', 'L', 'F', 'M']);
const slotKinds = new Set([...facilityKinds, 'I', 'P']);
const rateScale = 3_600_000n * 10n ** 12n;
const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;

export const slotKind = (id) => {
  const kind = catalog.items[id]?.kind;
  if (!kind) return null;
  return facilityKinds.has(kind) ? kind : kind[0];
};
export const slotGroup = (world, kind) => facilityKinds.has(kind) ? world.facilities[kind] ?? [] : world.stations[kind] ?? [];

function batchOutput(world, kind, id, level) {
  const base = BigInt(catalog.items[id].output);
  const scaled = base * stationMultiplier(level);
  return facilityKinds.has(kind) ? scaled * BigInt(facilityYieldBasis(world, kind)) / 10000n : scaled;
}

// Per-planChanges memo of lineFor and lineDraw (round 5 ruling 11B): planChanges reads one world it does
// not change, so a line's rate and draws depend only on (kind, id, level) there. Null outside.
let lineMemo = null;

export function lineFor(world, kind, id, level) {
  if (!lineMemo) return computeLine(world, kind, id, level);
  const key = `${kind}:${id}:${level}`;
  if (!lineMemo.lines.has(key)) lineMemo.lines.set(key, computeLine(world, kind, id, level));
  return lineMemo.lines.get(key);
}

function computeLine(world, kind, id, level) {
  const output = batchOutput(world, kind, id, level);
  const duration = BigInt(productionDurationMs(world, id) ?? 0);
  return { output, rate: duration > 0n ? output * rateScale / duration : 0n };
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
export function lineDraw(world, kind, id, level): [string, bigint][] {
  if (!lineMemo) return computeDraw(world, kind, id, level);
  const key = `${kind}:${id}:${level}`;
  if (!lineMemo.draws.has(key)) lineMemo.draws.set(key, computeDraw(world, kind, id, level));
  return lineMemo.draws.get(key);
}

function computeDraw(world, kind, id, level): [string, bigint][] {
  const rate = lineFor(world, kind, id, level).rate;
  const output = BigInt(catalog.items[id].output);
  return Object.entries(catalog.items[id].inputs ?? {}).map(([input, amount]: [string, any]) => [input, rate * BigInt(amount) / output]);
}

const countedRecipe = (tags, id) => tags.products.has(id) || tags.materials.has(id);

// Effective draws on the current world (see the header, "Effective demand"). For the consumers whose
// recipe is outside `chainSet`: `outside` (item -> D_eff contribution of those consumers) and
// `weightOutside(recipe, priority, draw)`, the static weight of one such line's draw; `outsideAuto`
// (item -> { full, counted }: full-speed draw of the smart plan lines among them, counted or not, and
// their part of `outside`). For every chain recipe: `chainDraw` (recipe -> { prio, auto, plain }: input
// -> full-speed draw of its lines with manual priority, of its smart plan lines without, and of the
// others) and `chainConsumers` (item -> chain recipes taking it).
function effectiveDraws(world, tags, chainSet, readyItems) {
  const supply = new Map();
  const consumers = new Map();
  const chainDraw = new Map([...chainSet].map((id) => [id, { prio: new Map(), auto: new Map(), plain: new Map() }]));
  const bump = (map, id, value) => map.set(id, (map.get(id) ?? 0n) + value);
  const outsideLines = [];
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      const id = slot.recipe;
      if (!id || !catalog.items[id]) continue;
      const level = slot.level ?? '1';
      bump(supply, id, lineFor(world, kind, id, level).rate);
      const priority = slot.priority === true;
      const auto = slot.auto === true && !priority;
      const counted = chainSet.has(id) || countedRecipe(tags, id) || priority;
      if (!counted && !auto) continue;
      const draws = lineDraw(world, kind, id, level);
      if (!counted) {
        outsideLines.push({ id, priority, auto, counted, draws });
        continue;
      }
      for (const [input, value] of draws) {
        if (!consumers.has(input)) consumers.set(input, []);
        consumers.get(input).push({ id, priority, value });
      }
      if (chainSet.has(id)) for (const [input, value] of draws) bump(chainDraw.get(id)[priority ? 'prio' : auto ? 'auto' : 'plain'], input, value);
      else outsideLines.push({ id, priority, auto, counted, draws });
    }
  }
  // Static D_eff of every item over all counted consumers, consumers before their inputs (memoized
  // recursion over the recipe graph, which has no cycles; a revisit reads as zero).
  const demand = new Map();
  const visiting = new Set();
  const weight = (id, priority, value) => {
    if (priority || (tags.products.has(id) && !readyItems.has(id))) return value;
    const made = supply.get(id) ?? 0n;
    if (made === 0n) return value;
    const wanted = effective(id);
    return wanted >= made ? value : value * wanted / made;
  };
  const effective = (id) => {
    if (demand.has(id)) return demand.get(id);
    if (visiting.has(id)) return 0n;
    visiting.add(id);
    let sum = 0n;
    for (const consumer of consumers.get(id) ?? []) sum += weight(consumer.id, consumer.priority, consumer.value);
    visiting.delete(id);
    demand.set(id, sum);
    return sum;
  };
  const outside = new Map();
  const outsideAuto = new Map();
  for (const { id, priority, auto, counted, draws } of outsideLines) {
    for (const [input, value] of draws) {
      const part = counted ? weight(id, priority, value) : 0n;
      bump(outside, input, part);
      if (!auto) continue;
      if (!outsideAuto.has(input)) outsideAuto.set(input, { full: 0n, counted: 0n });
      outsideAuto.get(input).full += value;
      outsideAuto.get(input).counted += part;
    }
  }
  const chainConsumers = new Map();
  for (const id of chainSet) {
    for (const input of Object.keys(catalog.items[id]?.inputs ?? {})) {
      if (!chainConsumers.has(input)) chainConsumers.set(input, []);
      chainConsumers.get(input).push(id);
    }
  }
  return { outside, outsideAuto, chainDraw, chainConsumers, weightOutside: weight };
}

// Locked orders whose product's stock less the merchant hold covers every locked order of that
// product (round 5 ruling 1).
function readyOrders(world) {
  const wanted = new Map();
  for (const order of world.orders.active) {
    if (order.status === 'locked') wanted.set(order.item, (wanted.get(order.item) ?? 0n) + BigInt(order.count));
  }
  const ready = new Set();
  for (const order of world.orders.active) {
    if (order.status !== 'locked') continue;
    if (quantity(world, order.item) - activeMerchantHoldQuantity(world, order.item) >= wanted.get(order.item)) ready.add(order.id);
  }
  return ready;
}

// A line another order may borrow (see the header): bound to exactly one ready order other than
// `orderId`, no manual priority.
const borrowable = (slot, orderId, ready) =>
  slot.priority !== true && slot.plans?.length === 1 && slot.plans[0] !== orderId && ready.has(slot.plans[0]);

export const tagged = (tags, slot) => [slot.recipe, slot.batch?.id].some((id) => id && (tags.products.has(id) || tags.materials.has(id)));
export const bound = (slot) => Boolean(slot.plans?.length);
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
export function completeChainItems(world) {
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
export function incompleteChainLine(slot, tags, complete, chain) {
  if (slot.priority === true || bound(slot) || !tagged(tags, slot)) return false;
  return [slot.recipe, slot.batch?.id].filter(Boolean).every((id) => !complete.has(id) && !chain.has(id));
}

// Smart plan line usable by the order whose chain is `chain` (tier 2 of the header): smart plan mark,
// no bindings, no manual priority; its recipe and batch item both outside `chain`.
function smartLine(slot, chain) {
  if (slot.auto !== true || slot.priority === true || bound(slot)) return false;
  return [slot.recipe, slot.batch?.id].filter(Boolean).every((id) => !chain.has(id));
}

// Candidates of `kind` in selection order (see the header), each with its tier (0 to 3 for tiers 1 to
// 4); slots with manual priority or bindings never, smart plan lines only in tier 2 (`smartLine`), slots
// with order tag otherwise only as order lines of incomplete chains (`fallback`), in the last tier.
function candidatePool(world, kind, tags, chain, fallback, lendable) {
  const tier = (slot) => !slot.batch ? (slot.recipe ? 1 : 0) : 2;
  const clock = BigInt(world.clockMs);
  const slots = slotGroup(world, kind).map((slot, index) => ({ slot, index }));
  const smart = slots.filter(({ slot }) => smartLine(slot, chain));
  const free = slots.filter(({ slot }) => (slot.auto !== true && slot.priority !== true && !tagged(tags, slot) && !bound(slot)) ||
    (lendable(slot) && [slot.recipe, slot.batch?.id].filter(Boolean).every((id) => !chain.has(id))));
  const last = slots.filter(({ slot }) => slot.auto !== true && fallback(slot));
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
  smart.sort(order);
  last.sort(order);
  const tiers = [free.filter(({ slot }) => tier(slot) === 0), smart, free.filter(({ slot }) => tier(slot) !== 0), last];
  return tiers.flatMap((list, rank) => list.map((entry) => ({ ...entry, tier: rank })));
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
//
// `released` (see the header, "Chain lines back in the pools"): lines of this order's chain that stop
// supplying and drawing up front; without `merged` (the released run) a line added for an item takes
// first a released line of that item (keep order), then the kind's pool, then the other released lines
// of the kind (take-down order); with `merged` the released lines join the first tier of the pool.
// Afterwards every released line not given back its own item is checked: its item must be covered
// (S + L >= keep) on the final state, and a line not taken at all must be removable for this order
// (it becomes a take-down); the keys of the lines failing either check come in `rejects`.
function allocate(world, plan, total, released = [], merged = false, back = true) {
  const { root, items, need, existing, tags, medians, orderId, chainSet } = plan;
  const chosen = [];
  const missing = new Map();
  const extra = new Map();
  const rootKind = slotKind(root);
  const current = Number(existing.get(root).lines);
  const growing = total >= 1;
  const outside = new Map<any, any>(plan.outside);
  const outsideAuto = new Map<any, any>([...plan.outsideAuto].map(([id, draw]) => [id, { ...draw }]));
  const chainDraw = new Map<any, any>([...plan.chainDraw].map(([id, { prio, auto, plain }]) =>
    [id, { prio: new Map(prio), auto: new Map(auto), plain: new Map(plain) }]));
  const bump = (map, id, value) => map.set(id, (map.get(id) ?? 0n) + value);
  // A line of `id` (with manual priority, or a smart plan line) starts (sign 1) or stops (sign -1)
  // drawing its inputs.
  const shift = (kind, id, level, sign, priority = false, auto = false) => {
    const draws = lineDraw(world, kind, id, level);
    if (chainSet.has(id)) {
      const bucket = chainDraw.get(id)[priority ? 'prio' : auto ? 'auto' : 'plain'];
      for (const [input, value] of draws) bump(bucket, input, sign * value);
      return;
    }
    const counted = priority || countedRecipe(tags, id);
    for (const [input, value] of draws) {
      const part = counted ? plan.weightOutside(id, priority, value) : 0n;
      bump(outside, input, sign * part);
      if (!auto || priority) continue;
      if (!outsideAuto.has(input)) outsideAuto.set(input, { full: 0n, counted: 0n });
      outsideAuto.get(input).full += sign * value;
      outsideAuto.get(input).counted += sign * part;
    }
  };
  const smart = (slot) => slot.auto === true;
  // Effective draw ratio of the chain items already handled (D_eff, S); the product and the products
  // of locked orders that are not ready count in full.
  const ratios = new Map();
  const weightChain = (id, value) => {
    if (id === root || (tags.products.has(id) && !plan.readyItems.has(id))) return value;
    const ratio = ratios.get(id);
    if (!ratio || ratio.supply === 0n || ratio.demand >= ratio.supply) return value;
    return value * ratio.demand / ratio.supply;
  };
  // D_eff(x): counted consumers outside the chain (static weights) and the chain's consumers of x.
  const targetOf = (id) => {
    let sum = outside.get(id) ?? 0n;
    for (const consumer of plan.chainConsumers.get(id) ?? []) {
      const { prio, auto, plain } = chainDraw.get(consumer);
      sum += (prio.get(id) ?? 0n) + weightChain(consumer, (auto.get(id) ?? 0n) + (plain.get(id) ?? 0n));
    }
    return sum;
  };
  // Target of the take-down checks (see the header, "Smart plan consumers"): D_eff(x) with every smart
  // plan line drawing x counted at its full-speed draw.
  const keepOf = (id) => {
    const draw = outsideAuto.get(id);
    let sum = (outside.get(id) ?? 0n) + (draw ? draw.full - draw.counted : 0n);
    for (const consumer of plan.chainConsumers.get(id) ?? []) {
      const { prio, auto, plain } = chainDraw.get(consumer);
      sum += (prio.get(id) ?? 0n) + (auto.get(id) ?? 0n) + weightChain(consumer, plain.get(id) ?? 0n);
    }
    return sum;
  };
  const states = new Map(items.map((id) => [id, { id, kind: slotKind(id), ...existing.get(id) }]));
  const releasedKeys = new Set(released.map(({ kind, index }) => slotKey(kind, index)));
  const sameRecipe = new Map();
  const otherReleased = new Map();
  for (const entry of released) {
    const level = entry.slot.level ?? '1';
    const line = lineFor(world, entry.kind, entry.item, level);
    const state = states.get(entry.item);
    state.rate -= line.rate;
    state.lines -= 1n;
    state.round -= line.output;
    shift(entry.kind, entry.item, level, -1n, false, smart(entry.slot));
    if (!sameRecipe.has(entry.item)) sameRecipe.set(entry.item, []);
    sameRecipe.get(entry.item).push(entry);
    if (!otherReleased.has(entry.kind)) otherReleased.set(entry.kind, []);
    otherReleased.get(entry.kind).push(entry);
  }
  const takeDown = removalCompare(world);
  // Keep order: lines that cannot be taken down first, then the reverse of take-down order.
  for (const list of sameRecipe.values()) {
    list.sort((a, b) => Number(removable(a.slot, orderId)) - Number(removable(b.slot, orderId)) || takeDown(b, a));
  }
  for (const list of otherReleased.values()) list.sort(takeDown);
  const usedReleased = new Map();
  const freeReleased = (list) => (list ?? []).find((entry) => !usedReleased.has(slotKey(entry.kind, entry.index)));
  // Removable lines of `id` in take-down order (the world does not change within a plan, so the order is
  // computed once per item), released lines left out.
  const removalOf = (kind, id) => {
    if (!plan.removals.has(id)) plan.removals.set(id, removalOrder(world, kind, id, orderId));
    const list = plan.removals.get(id);
    return releasedKeys.size ? list.filter(({ index }) => !releasedKeys.has(slotKey(kind, index))) : list;
  };
  const targets = new Map();
  const keeps = new Map();
  // Released lines given back their own item (no change), by key: their chosen record.
  const kept = new Map();
  // Lines added from the pools or as virtual lines, by item (latest last), and the items to recheck
  // (inputs of a line given away by `steal`, items with kept lines; see the rechecking pass).
  const added = new Map();
  const dirty = new Set();
  // Released lines of other items taken for an item, by item (latest last): their record and whether
  // it was a kept line (`steal`).
  const borrowed = new Map();
  // A kept line of an item already handled whose removal keeps that item covered
  // ((S - rate) + (L - 1) >= the take-down target, final), first in take-down order; or null.
  const stealable = (kind, id) => {
    const found = [...kept.values()].filter(({ entry }) => {
      if (entry.kind !== kind || entry.item === id || !keeps.has(entry.item)) return false;
      const source = states.get(entry.item);
      const rate = lineFor(world, kind, entry.item, entry.slot.level ?? '1').rate;
      return source.rate - rate + source.lines - 1n >= keeps.get(entry.item);
    }).sort((a, b) => takeDown(a.entry, b.entry));
    return found[0] ?? null;
  };
  // Gives the kept line of `record` to `id`: its item stops getting its supply and its draws.
  const steal = (record, id) => {
    const { entry } = record;
    for (const input of Object.keys(catalog.items[entry.item].inputs ?? {})) dirty.add(input);
    const level = entry.slot.level ?? '1';
    const line = lineFor(world, entry.kind, entry.item, level);
    const source = states.get(entry.item);
    source.rate -= line.rate;
    source.lines -= 1n;
    source.round -= line.output;
    shift(entry.kind, entry.item, level, -1n, false, smart(entry.slot));
    ratios.set(entry.item, { demand: targets.get(entry.item), supply: source.rate });
    kept.delete(slotKey(entry.kind, entry.index));
    usedReleased.set(slotKey(entry.kind, entry.index), id);
    record.item = id;
    record.to = id;
  };
  // Pool slots taken, by kind (pool positions), and lines held for step A lines whose item is handled
  // later (see the header, "Line levels"). Free lines of a kind: pool slots not taken and, in the merged
  // run, released lines not taken, less the held ones.
  const usedPool = new Map();
  const reserved = new Map();
  const releasedLeft = (kind) => merged
    ? (otherReleased.get(kind) ?? []).filter((entry) => !usedReleased.has(slotKey(entry.kind, entry.index))).length : 0;
  const poolLeft = (kind) => plan.pools.get(kind).length - (usedPool.get(kind)?.size ?? 0) + releasedLeft(kind) -
    (reserved.get(kind) ?? 0);
  // A kept line of another item `entry` may go to a later item while its own item stays covered.
  const canGive = (entry) => {
    if (!keeps.has(entry.item)) return false;
    const source = states.get(entry.item);
    const rate = lineFor(world, entry.kind, entry.item, entry.slot.level ?? '1').rate;
    return source.rate - rate + source.lines - 1n >= keeps.get(entry.item);
  };
  // Line of `state`'s item at `level` (per allocate, by level) and whether it ends the shortfall of
  // `state` (`goal`: S + rate + L + 1 >= target, or one round >= need).
  const levelLine = (state, level) => {
    state.byLevel ??= new Map();
    if (!state.byLevel.has(level)) state.byLevel.set(level, lineFor(world, state.kind, state.id, level));
    return state.byLevel.get(level);
  };
  const ends = (state, level, goal) => {
    const line = levelLine(state, level);
    return state.rate + line.rate + state.lines + 1n >= goal.target || state.round + line.output >= goal.need;
  };
  // Ruling 21 over `list` (tie order): the first candidate ending the shortfall at the lowest level;
  // none, the first at the highest level.
  const pickEnding = (state, list, goal) => {
    let best = null;
    for (const candidate of list) if (ends(state, candidate.level, goal) && (!best || candidate.rank < best.rank)) best = candidate;
    return best;
  };
  const pickLevel = (state, list, goal) => {
    let top = null;
    for (const candidate of list) if (!top || candidate.rank > top.rank) top = candidate;
    return pickEnding(state, list, goal) ?? top;
  };
  const cursors = new Map();
  const firstFree = (kind, positions) => {
    const used = usedPool.get(kind);
    let at = cursors.get(positions) ?? 0;
    while (at < positions.length && used?.has(positions[at])) at += 1;
    cursors.set(positions, at);
    return positions[at];
  };
  // The candidate for one more line of `state`, or null (see the header, "Line levels" and "Chain lines
  // back in the pools"). Candidates come from the first tier holding any: pool slots and, in the merged
  // run, released lines not taken (counted in tier 1), both only while some free line of the kind is not
  // held for step A; in the merged run also kept lines of other items while their own item stays
  // covered without them. Tie order: released lines of the item itself, pool order, released lines of
  // other items not running, then running ones (take-down order). Without a goal, the first. Pool
  // positions by tier, and by tier and level ascending, come from plan.poolIndex; cursors skip the slots
  // taken.
  const pickCandidate = (state, goal) => {
    const pool = plan.pools.get(state.kind);
    const open = poolLeft(state.kind) > 0;
    const of = (entry, position = -1, released = false) => {
      const level = entry.slot.level ?? '1';
      return { entry, level, rank: Number(level), position, released };
    };
    const released = !merged ? [] : (otherReleased.get(state.kind) ?? []).filter((entry) => {
      const key = slotKey(entry.kind, entry.index);
      if (!usedReleased.has(key)) return open;
      return kept.has(key) && entry.item !== state.id && canGive(entry);
    }).map((entry) => of(entry, -1, true));
    const tiers = plan.poolIndex.get(state.kind);
    for (let rank = 0; rank < tiers.length; rank += 1) {
      const fromPool = [];
      if (open && !goal) {
        const position = firstFree(state.kind, tiers[rank].all);
        if (position !== undefined) fromPool.push(of(pool[position], position));
      } else if (open) {
        // Only the lowest level ending the shortfall and the highest level can be picked.
        let top = null;
        for (const { level, positions } of tiers[rank].levels) {
          const position = firstFree(state.kind, positions);
          if (position === undefined) continue;
          top = of(pool[position], position);
          if (ends(state, level, goal)) {
            fromPool.push(top);
            break;
          }
        }
        if (top && fromPool[0] !== top) fromPool.push(top);
      }
      const extra = rank === 0 ? released : [];
      if (!fromPool.length && !extra.length) continue;
      const own = extra.filter(({ entry }) => entry.item === state.id);
      const waiting = extra.filter(({ entry }) => entry.item !== state.id && !entry.slot.batch);
      const running = extra.filter(({ entry }) => entry.item !== state.id && entry.slot.batch);
      const near = [...own, ...fromPool, ...waiting];
      if (!goal) return [...near, ...running][0];
      // Running released lines of other items only when no other candidate ends the shortfall.
      return pickEnding(state, near, goal) ?? pickEnding(state, running, goal) ?? pickLevel(state, [...near, ...running], goal);
    }
    return null;
  };
  // One more line of `state` (see the header): the plain and released runs take a released line of
  // its item, the pool, a stealable kept line, another released line of its kind; the merged run
  // takes from the pool and the released lines together; else a virtual line at the kind's lower
  // median level, counted in `short`. `goal` picks the level (ruling 21).
  const add = (state, short, goal = null) => {
    let level = medians.get(state.kind);
    let entry = merged ? null : freeReleased(sameRecipe.get(state.id));
    let record = null;
    let fromPool = false;
    let position = -1;
    let stolen = false;
    if (!entry) {
      const pick = pickCandidate(state, goal);
      if (pick?.released) {
        const key = slotKey(pick.entry.kind, pick.entry.index);
        if (kept.has(key)) {
          record = kept.get(key);
          steal(record, state.id);
          stolen = true;
        }
        entry = pick.entry;
      } else if (pick) {
        if (!usedPool.has(state.kind)) usedPool.set(state.kind, new Set());
        usedPool.get(state.kind).add(pick.position);
        position = pick.position;
        entry = pick.entry;
        fromPool = true;
        const old = entry.slot.recipe;
        if (old && catalog.items[old]) shift(state.kind, old, entry.slot.level ?? '1', -1n, false, smart(entry.slot));
      }
    }
    if (!entry && !merged) {
      record = stealable(state.kind, state.id);
      if (record) {
        steal(record, state.id);
        stolen = true;
        entry = record.entry;
      }
    }
    if (!merged) entry ??= freeReleased(otherReleased.get(state.kind));
    if (entry) {
      level = entry.slot.level ?? '1';
      if (!record) {
        record = { kind: state.kind, entry, item: state.id, to: state.id };
        chosen.push(record);
        if (entry.released) {
          usedReleased.set(slotKey(entry.kind, entry.index), state.id);
          if (entry.item === state.id) kept.set(slotKey(entry.kind, entry.index), record);
        }
      }
    } else {
      short.set(state.kind, (short.get(state.kind) ?? 0) + 1);
    }
    if (entry?.released && entry.item !== state.id) {
      if (!borrowed.has(state.id)) borrowed.set(state.id, []);
      borrowed.get(state.id).push({ record, stolen, level });
    }
    if (fromPool || !entry) {
      if (!added.has(state.id)) added.set(state.id, []);
      added.get(state.id).push({ record, level, short: entry ? null : short, position });
    }
    const line = lineFor(world, state.kind, state.id, level);
    state.rate += line.rate;
    state.lines += 1n;
    state.round += line.output;
    // A released line given back its own item stays as it is (a smart plan line stays one).
    shift(state.kind, state.id, level, 1n, false, Boolean(entry?.released && entry.item === state.id && smart(entry.slot)));
  };
  // Gives back the lines added for `state` from the pools or as virtual lines, latest first, while the
  // item keeps another line and stays at or above `keep`; a pool slot given back is free again.
  const giveBack = (state, keep) => {
    const list = added.get(state.id) ?? [];
    while (list.length && state.lines > 1n) {
      const { record, level, short, position } = list[list.length - 1];
      const line = lineFor(world, state.kind, state.id, level);
      if (state.rate - line.rate + state.lines - 1n < keep) break;
      list.pop();
      state.rate -= line.rate;
      state.lines -= 1n;
      state.round -= line.output;
      shift(state.kind, state.id, level, -1n);
      if (record) {
        chosen.splice(chosen.indexOf(record), 1);
        const old = record.entry.slot.recipe;
        if (old && catalog.items[old]) shift(state.kind, old, record.entry.slot.level ?? '1', 1n, false, smart(record.entry.slot));
        usedPool.get(state.kind).delete(position);
        for (const tier of plan.poolIndex.get(state.kind)) {
          cursors.delete(tier.all);
          for (const { positions } of tier.levels) cursors.delete(positions);
        }
      } else {
        const count = short.get(state.kind) - 1;
        if (count) short.set(state.kind, count);
        else short.delete(state.kind);
      }
    }
  };
  // Trimming (see the header, upstream step): the removable lines of x for this order not yet taken
  // down, in take-down order, each while x stays at or above `keep` without the virtual lines added for
  // it; stops at the first line that does not pass.
  const trim = (state, keep) => {
    let virtualRate = 0n;
    let virtualLines = 0n;
    for (const { record, level } of added.get(state.id) ?? []) {
      if (record) continue;
      virtualRate += levelLine(state, level).rate;
      virtualLines += 1n;
    }
    const gone = new Set(chosen.filter(({ to }) => to === null).map(({ kind, entry }) => slotKey(kind, entry.index)));
    const list = removalOf(state.kind, state.id).filter(({ index }) => !gone.has(slotKey(state.kind, index)))
      .map((entry) => ({ entry, record: null }));
    // Released lines of x given back x and removable for O are trimmed with them (they were existing
    // removable lines before the release).
    for (const record of kept.values()) {
      if (record.item === state.id && record.entry.item === state.id && removable(record.entry.slot, orderId)) {
        list.push({ entry: record.entry, record });
      }
    }
    if (!list.length) return;
    list.sort((a, b) => takeDown(a.entry, b.entry));
    for (const { entry, record } of list) {
      const rate = lineFor(world, state.kind, state.id, entry.slot.level ?? '1').rate;
      if (state.rate - virtualRate - rate + state.lines - virtualLines - 1n < keep) break;
      if (record) untake(state, record);
      else remove(state, entry);
    }
  };
  // A released line of x given back x goes free again (taken down at the end when nothing takes it).
  const untake = (state, record) => {
    const { entry } = record;
    const level = entry.slot.level ?? '1';
    const line = lineFor(world, state.kind, state.id, level);
    state.rate -= line.rate;
    state.lines -= 1n;
    state.round -= line.output;
    shift(state.kind, state.id, level, -1n, false, smart(entry.slot));
    const key = slotKey(entry.kind, entry.index);
    chosen.splice(chosen.indexOf(record), 1);
    usedReleased.delete(key);
    kept.delete(key);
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
    for (const entry of removalOf(rootKind, root).slice(0, current - total)) remove(rootState, entry);
  } else {
    for (let count = current; count < total; count += 1) add(rootState, missing);
  }
  const upstream = items.filter((id) => id !== root).map((id) => states.get(id));
  // Step A: one line for every upstream item without any line. Outside the merged run, items with a
  // released line of their own take it back first, so a released line goes to another item only after
  // every item had its own. A line from the pool is only held here (its slot is picked when the item is
  // handled, ruling 21); with no pool slot left the line is taken at once.
  const pending = new Set();
  if (growing) {
    if (!merged) for (const state of upstream) if (state.lines === 0n && freeReleased(sameRecipe.get(state.id))) add(state, missing);
    for (const state of upstream) {
      if (state.lines !== 0n) continue;
      if (poolLeft(state.kind) > 0) {
        reserved.set(state.kind, (reserved.get(state.kind) ?? 0) + 1);
        pending.add(state.id);
      } else {
        add(state, missing);
      }
    }
  }
  // Upstream step: step B (the balance) or trimming, per item in topological order. Every consumer of
  // x is handled before x, so D_eff(x) is final here.
  for (const state of upstream) {
    const target = targetOf(state.id);
    const keep = keepOf(state.id);
    targets.set(state.id, target);
    keeps.set(state.id, keep);
    const goal = { target, need: need.get(state.id) };
    if (pending.has(state.id)) {
      reserved.set(state.kind, reserved.get(state.kind) - 1);
      add(state, missing, goal);
    }
    if (growing && state.rate + state.lines < target) {
      // Released lines of x come back without the one-round limit (they are no change), outside the
      // merged run.
      while (state.rate + state.lines < target &&
        (state.round < goal.need || (!merged && freeReleased(sameRecipe.get(state.id))))) add(state, extra, goal);
    }
    // Trimming, after any lines added for x (round 5 ruling 24).
    trim(state, keep);
    // Released lines of x that cannot be taken down stay as they are (kept, stealable later); the
    // removable ones left over stay free for other items and are taken down when nothing takes them.
    // Lines added for x from the pools go back in the rechecking pass where the kept lines still cover
    // x then (a later item may take a kept line first).
    let stays = false;
    for (const entry of sameRecipe.get(state.id) ?? []) {
      if (usedReleased.has(slotKey(entry.kind, entry.index)) || removable(entry.slot, orderId)) continue;
      stays = true;
      const record = { kind: entry.kind, entry, item: state.id, to: state.id };
      chosen.push(record);
      usedReleased.set(slotKey(entry.kind, entry.index), state.id);
      kept.set(slotKey(entry.kind, entry.index), record);
      const line = lineFor(world, entry.kind, state.id, entry.slot.level ?? '1');
      state.rate += line.rate;
      state.lines += 1n;
      state.round += line.output;
      shift(entry.kind, state.id, entry.slot.level ?? '1', 1n, false, smart(entry.slot));
    }
    if (stays) {
      // Released lines of other items taken for x go back (`back`), latest first, while the kept lines
      // of x cover x: a kept line taken (`steal`) to its item, kept again; a free one is free again.
      const list = back ? borrowed.get(state.id) ?? [] : [];
      while (list.length && state.lines > 1n) {
        const { record, stolen, level } = list[list.length - 1];
        const line = lineFor(world, state.kind, state.id, level);
        if (state.rate - line.rate + state.lines - 1n < keep) break;
        list.pop();
        state.rate -= line.rate;
        state.lines -= 1n;
        state.round -= line.output;
        shift(state.kind, state.id, level, -1n);
        const { entry } = record;
        const key = slotKey(entry.kind, entry.index);
        if (stolen) {
          const owner = states.get(entry.item);
          const ownLine = lineFor(world, entry.kind, entry.item, level);
          owner.rate += ownLine.rate;
          owner.lines += 1n;
          owner.round += ownLine.output;
          shift(entry.kind, entry.item, level, 1n, false, smart(entry.slot));
          ratios.set(entry.item, { demand: targets.get(entry.item), supply: owner.rate });
          record.item = entry.item;
          record.to = entry.item;
          usedReleased.set(key, entry.item);
          kept.set(key, record);
        } else {
          chosen.splice(chosen.indexOf(record), 1);
          usedReleased.delete(key);
        }
      }
      dirty.add(state.id);
    }
    ratios.set(state.id, { demand: target, supply: state.rate });
  }
  // Rechecking pass (see the header): inputs of a line given away by `steal` were sized while it still
  // drew them, and items with kept lines may hold more than they need. Only lines go away here, so the
  // pass ends.
  for (const state of upstream) {
    if (!dirty.has(state.id)) continue;
    const target = targetOf(state.id);
    const keep = keepOf(state.id);
    targets.set(state.id, target);
    keeps.set(state.id, keep);
    const lines = state.lines;
    giveBack(state, keep);
    trim(state, keep);
    if (state.lines < lines) for (const input of Object.keys(catalog.items[state.id].inputs ?? {})) dirty.add(input);
    ratios.set(state.id, { demand: target, supply: state.rate });
  }
  // Without giving back (`back` false), the result is loose when an item still covered without a
  // released line of another item taken for it holds one: the next plan would take that line down (it
  // is bound to this order then), a take-down this plan cannot make.
  const loose = !back && [...borrowed].some(([id, list]) => {
    const state = states.get(id);
    return state.lines > 1n && list.some(({ level }) =>
      state.rate - lineFor(world, state.kind, id, level).rate + state.lines - 1n >= keeps.get(id));
  });
  const rejects = [];
  for (const entry of released) {
    const key = slotKey(entry.kind, entry.index);
    const use = usedReleased.get(key);
    if (use === entry.item) continue;
    const state = states.get(entry.item);
    if (state.rate + state.lines < keeps.get(entry.item)) rejects.push(key);
    else if (use === undefined) {
      if (removable(entry.slot, orderId)) chosen.push({ kind: entry.kind, entry, item: entry.item, to: null });
      else rejects.push(key);
    }
  }
  // Group the changes by item: product first, then upstream in topological order; within an item,
  // selection order (the sort is stable).
  const rank = new Map<any, number>(items.map((id, index) => [id, index]));
  chosen.sort((a, b) => rank.get(a.item) - rank.get(b.item));
  return { chosen, missing, extra, rejects, loose };
}

const slotKey = (kind, index) => `${kind}:${index}`;
const shortCount = (map) => [...map.values()].reduce((sum, count) => sum + count, 0);

// allocate, then, while `total` is not fully balanced, the released run, the merged run with every
// releasable line of this order's chain back in the pools, and the merged run again without giving
// back released lines of other items for kept lines, its result used only when not loose (see the
// header). Within each, lines a run
// rejects stay out of the next run; every run rejects at least one more line or ends, so each takes at
// most the releasable line count plus one runs. A later result replaces the one so far only when it is
// short of fewer lines (missing, then extra).
function allocateReleasing(world, plan, total) {
  let best = allocate(world, plan, total);
  if (balanced(best) || !plan.releasable.length) return best;
  const fewer = (result, than) =>
    (shortCount(result.missing) - shortCount(than.missing) || shortCount(result.extra) - shortCount(than.extra)) < 0;
  for (const [merged, back] of [[false, true], [true, true], [true, false]]) {
    const rejected = new Set();
    for (;;) {
      const released = plan.releasable.filter(({ kind, index }) => !rejected.has(slotKey(kind, index)));
      if (!released.length) break;
      const result = allocate(world, plan, total, released, merged, back);
      if (result.rejects.length) {
        for (const key of result.rejects) rejected.add(key);
        continue;
      }
      if (!result.loose && fewer(result, best)) best = result;
      break;
    }
    if (balanced(best)) return best;
  }
  return best;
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
// order's chain joins the order tier of orderedStations at the settlement after its arrangement. A
// change the world refuses is skipped (applyOrderLines filters them out first). Returns the changes
// that ran.
function executeChanges(world, changes) {
  const done = [];
  for (const change of changes) {
    if (change.to === null && clearProductionBatch(world, change.kind, [change.index])) done.push(change);
  }
  for (const change of changes) {
    if (change.to !== null && assignProductionBatch(world, change.kind, [change.index], change.to)) done.push(change);
  }
  return done;
}

// Mutates `world`; runs on the copy after executeChanges (docs/tasks/2026-12-12-order-plan-binding.md
// rule 2). Every arranged slot is bound to {order} alone. Every other slot whose recipe is in the
// order's chain (product and inputs, as orderItemTags) and whose bindings are non-empty and lack the
// order gains it, manual priority stations included; unbound slots stay unbound. A bound slot carries
// no smart plan mark (docs/tasks/2026-12-19-smart-production-plan.md §10.2).
function bindOrderLines(world, order, planned) {
  for (const { kind, index, to } of planned) {
    if (to === null) continue;
    const slot = slotGroup(world, kind)[index];
    slot.plans = [order.id];
    delete slot.auto;
  }
  const chain = new Set(topologicalChain(order.item));
  for (const kind of slotKinds) {
    for (const slot of slotGroup(world, kind)) {
      if (!chain.has(slot.recipe) || !bound(slot) || slot.plans.includes(order.id)) continue;
      slot.plans = [...slot.plans, order.id].sort(byOrderId);
      delete slot.auto;
    }
  }
}

function lockedOrder(world, orderId) {
  const order = world.orders.active.find((entry) => entry.id === orderId);
  return order?.status === 'locked' ? order : null;
}

function planChanges(world, order, requestedLines) {
  lineMemo = { lines: new Map(), draws: new Map() };
  try {
    return planChangesOnce(world, order, requestedLines);
  } finally {
    lineMemo = null;
  }
}

function planChangesOnce(world, order, requestedLines) {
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
  const ready = readyOrders(world);
  const lendable = (slot) => borrowable(slot, order.id, ready);
  const readyItems = new Set(world.orders.active.filter((entry) => ready.has(entry.id)).map((entry) => entry.item));
  const pools = new Map();
  for (const kind of new Set(items.map(slotKind))) pools.set(kind, candidatePool(world, kind, tags, chain, fallback, lendable));
  // Pool positions by tier in pool order, and by tier and level (levels ascending; ruling 21).
  const poolIndex = new Map([...pools].map(([kind, pool]) => {
    const tiers = [0, 1, 2, 3].map(() => ({ all: [], byLevel: new Map() }));
    pool.forEach((entry, position) => {
      const tier = tiers[entry.tier];
      const level = entry.slot.level ?? '1';
      tier.all.push(position);
      if (!tier.byLevel.has(level)) tier.byLevel.set(level, []);
      tier.byLevel.get(level).push(position);
    });
    return [kind, tiers.map(({ all, byLevel }) => ({
      all, levels: [...byLevel].map(([level, positions]) => ({ level, positions })).sort((a, b) => Number(a.level) - Number(b.level)),
    }))];
  }));
  const existing = new Map(items.map((id) => [id, existingLines(world, id)]));
  const medians = new Map([...pools.keys()].map((kind) => [kind, medianLevel(world, kind)]));
  // Releasable lines of this chain (see the header): upstream item, no manual priority, bound to this
  // order only, to nothing, or borrowable.
  const releasable = [];
  for (const kind of pools.keys()) {
    slotGroup(world, kind).forEach((slot, index) => {
      if (slot.recipe === root || !chain.has(slot.recipe) || slot.priority === true) return;
      if (slot.plans?.some((id) => id !== order.id) && !lendable(slot)) return;
      releasable.push({ kind, index, slot, item: slot.recipe, released: true });
    });
  }
  const plan = {
    root, items, need, existing, pools, poolIndex, tags, medians, orderId: order.id, chainSet: chain, releasable,
    readyItems, removals: new Map(),
    ...effectiveDraws(world, tags, chain, readyItems),
  };
  const trials = new Map();
  const attempt = (total) => {
    if (!trials.has(total)) trials.set(total, allocateReleasing(world, plan, total));
    return trials.get(total);
  };

  // Range of the product's total lines (see the header). Only the product's removable lines for this
  // order can be taken down; the default keeps the current count, at least one line.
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
  const recommended = clamp(Math.max(current, 1));
  const rootRange = { min, max, recommended, current };
  const rootLines = Number.isInteger(requestedLines) ? clamp(requestedLines) : recommended;

  const result = attempt(rootLines);
  // A released line given back its own item is no change (it keeps producing as it is).
  const changes = result.chosen.filter(({ entry, to }) => to === null || entry.slot.recipe !== to).map(({ kind, entry, to }) => ({
    kind, index: entry.index, from: entry.slot.recipe ?? null, to, running: Boolean(entry.slot.batch),
  }));
  const base = { status: 'ok', changes, rootRange, rootLines };
  // Only a plan that may add lines (T >= 1) shows a shortfall.
  if (rootLines < 1) return base;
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

// `completion: false` skips the copy, the smart plan rebalance and the completion estimate (for button
// states). `rootLines` picks the product's total lines within rootRange (clamped); omitted, the
// recommended count. With `completion`, the copy runs the changes and writes the bindings; when at
// least one change ran, the smart plan rebalance runs on it (see the header). `rebalance` { count,
// manual, changes } comes only when the rebalance changes at least one line (changes shaped as
// planAutoLines', for applyOrderLines' `autoChanges`), and the completion is estimated on that copy.
export function planOrderLines(world, orderId, { completion = true, rootLines }: { completion?: boolean, rootLines?: any } = {}): any {
  const order = lockedOrder(world, orderId);
  if (!order) return { status: 'blocked', reason: 'notAccepted' };
  const plan: any = planChanges(world, order, rootLines);
  if (plan.status !== 'ok' || !completion) return plan;
  const copy = structuredClone(world);
  const done = executeChanges(copy, plan.changes);
  const copyOrder = lockedOrder(copy, orderId);
  bindOrderLines(copy, copyOrder, done);
  // The rebalance only follows real order changes (round 5 ruling 3): `world` is the state before them
  // (read only) and `touched` the lines they arranged or took down.
  const touched = done.map(({ kind, index }) => ({ kind, index }));
  const rebalance = touched.length ? rebalanceAfterOrderPlan(copy, world, touched) : null;
  const estimate = plannedCompletion(copy, copyOrder);
  return rebalance?.count ? { ...plan, rebalance, completion: estimate } : { ...plan, completion: estimate };
}

// Bound to some order other than `orderId`.
const boundElsewhere = (slot, orderId) => Boolean(slot.plans?.some((id) => id !== orderId));

// Runs the preview's own changes (docs/tasks/2026-12-07-order-plan-execute-preview.md) without
// recomputing the plan. Confirmation never refuses them because the world changed since the preview
// (docs/tasks/2026-12-19-smart-production-plan-dispatch.md, round 3): false (world unchanged) only
// when the order is no longer locked or the input is malformed (`changes` not a non-empty array of
// well-shaped changes, `autoChanges` not an array of well-shaped changes). A change that cannot run or
// would break another order is skipped, silently: an unknown kind or missing slot, a slot already
// given by an earlier change; a take-down (`to` null) whose slot is no longer removable for this order
// (bindings exactly {this order}, no manual priority) or whose recipe is no longer `from`; an
// arrangement whose `to` is unknown, not researched or of another kind, or whose slot now has manual
// priority or a binding of another order, unless the line is borrowable (bound to one ready order
// only, see the header). Every other arrangement overwrites the slot's recipe with `to`, whatever its
// recipe, tier or tags now; a borrowed line loses its old binding. Take-downs run before arrangements;
// then the bindings are written for the arrangements that ran (bindOrderLines). Then `autoChanges`
// (the preview's rebalance.changes) run on the same copy as applyAutoLines runs them (auto-plan.ts
// runAutoChanges, skipping the same way); the rebalance is never recomputed here and empty
// `autoChanges` run none. The orderPlans achievement stat counts every confirmation that runs.
export function applyOrderLines(world, orderId, changes, autoChanges = []) {
  if (!lockedOrder(world, orderId)) return false;
  if (!Array.isArray(changes) || !changes.length || !changes.every(validChange)) return false;
  if (!Array.isArray(autoChanges)) return false;
  const unlocked = new Set(world.unlocked);
  const ready = readyOrders(world);
  const seen = new Set();
  const planned = [];
  for (const { kind, index, from, to } of changes) {
    if (!slotKinds.has(kind)) continue;
    const slot = slotGroup(world, kind)[index];
    const key = `${kind}:${index}`;
    if (!slot || seen.has(key)) continue;
    seen.add(key);
    if (to === null) {
      if (!removable(slot, orderId) || (slot.recipe ?? null) !== from) continue;
    } else if (slot.priority === true || (boundElsewhere(slot, orderId) && !borrowable(slot, orderId, ready)) ||
      !catalog.items[to] || !unlocked.has(to) || slotKind(to) !== kind) continue;
    // Only the checked fields reach executeChanges.
    planned.push({ kind, index, to });
  }
  // Work on a copy so a malformed `autoChanges` leaves the world untouched.
  const copy = structuredClone(world);
  const done = executeChanges(copy, planned);
  bindOrderLines(copy, lockedOrder(copy, orderId), done);
  if (runAutoChanges(copy, autoChanges) === false) return false;
  recordAchievementStat(copy, 'orderPlans', 1n);
  for (const key of Object.keys(world)) if (!Object.hasOwn(copy, key)) delete world[key];
  Object.assign(world, copy);
  return true;
}
