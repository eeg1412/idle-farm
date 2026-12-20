import catalog from '../content/game-data.json' with { type: 'json' };
import { unitPrice } from './advancement.ts';
import { marketUnitPrice } from './market.ts';
import {
  bound, completeChainItems, incompleteChainLine, lineDraw, lineFor, slotGroup, slotKind, tagged, topologicalChain,
} from './order-plan.ts';
import { activeMerchantHoldQuantity, orderItemTags } from './orders.ts';
import { actualHourlyProduction, assignProductionBatch, quantity } from './world.ts';

// Smart production plan (docs/tasks/2026-12-19-smart-production-plan.md, as amended by
// docs/tasks/2026-12-19-smart-production-plan-dispatch.md rounds 5 and 7).
//
// Slots (§1): a slot with manual priority, with bindings, or with order tag whose order chain is
// complete (order-plan.ts incompleteChainLine with an empty chain fails) is fixed. Every other slot is
// adjustable, with origin 'idle' (no recipe), 'auto' (smart plan mark), 'manual' (a recipe, no mark,
// no order tag) or 'orderLine' (order tag, incomplete chain, no mark; a marked slot with order tag of
// an incomplete chain keeps origin 'auto'). Adjustable slots of kinds outside the chosen range count
// as fixed.
//
// Balance (§6.1): the rate model of order-plan.ts (lineFor, lineDraw: full speed at the slot's level,
// items per hour x 10^12). B(x) = S(x) + L(x) - D(x) over the counted lines.
//
// Incremental plan (round 5, ruling 2): the plan starts from the current arrangement. Every line with a
// recipe, fixed or adjustable, is counted; an adjustable line keeps its recipe unless a step below gives
// it another one. Each step first works out its candidate slots: every idle adjustable slot, and the
// free lines, adjustable lines whose output is surplus. Per item y, the adjustable lines making y are
// marked free lowest level first (then higher index first) while B(y) minus the marked lines' supply
// (rate + 1 each) stays at or above zero. A free line is only taken while that still holds at the time
// it is taken, so taking it never leaves its own item short. Candidates of a kind are taken in this
// order (ruling 7): higher level first, then idle, smart plan, manual and order lines, then lower index;
// a line an earlier step of this plan arranged counts as a smart plan line. A line already making an
// item of the pack's chain is never taken for that pack.
//
// Pack of r (§6.3): one line of r, then, along r's chain in topological order (consumers first), lines
// of every chain item x other than r until B(x) >= 0 with the pack counted (a free line it takes no
// longer supplies its item nor draws its inputs); every line comes from the candidates of the item's
// kind and the item must be one of the plan items (below), else the pack is not feasible. Value V =
// rate(r) x P(r) - sum over the chain items x of max(0, draw of x by the pack's lines - pack rate of x) x P(x); the draws a
// taken free line gives up are not credited, its cost below counts them. Its gain G = V - the cost of
// the free lines it takes, the cost of a line being max(0, its model net value): (rate x P(its item) -
// sum of its draws x P(input)), scaled by the smallest share of its inputs' draw the supply covers at
// the step's start.
//
// Plan items (rulings 40 and 46), by the setting `items`: 'produced' (the default) the researched items
// produced this run, the keys of world.merchant.produced (recorded at every real completion, cleared on
// farm sale); 'researched' every researched item. Every new line of every step, the order plan rebalance
// included (which reads the saved setting), takes one of them; an idle slot whose kind has none stays
// idle.
//
// Steps (§6.2 as amended):
// 1. Shortfalls of the fixed lines: every researched item with B < 0 drawn by a fixed line, items
//    drawn by a fixed line whose recipe is on a locked order's chain first, then by -B(x) x P(x)
//    descending, then by ID; packs of the item are arranged until B >= 0 or no pack is feasible. Lines
//    already making the item are kept for it (ruling 6: they are counted and never free while the item
//    is short). A pack that takes lines with a recipe is arranged only when their cost is below the
//    value it restores, min(its rate of the item, -B(item)) x P(item) less its input charges; otherwise
//    the item's pack of idle slots alone is arranged (ruling 12). A shortfall of an item
//    outside the plan items finds no pack and stays.
// 2. Chains: over the plan items of the kinds in range, each a root on its own (a raw material needs
//    no product chain). Every idle slot a pack takes is charged the kind's opportunity value lambda(k):
//    the best rate x P of a raw root (no inputs) of kind k on the kind's highest free candidate, 0 when
//    there is none. Repeatedly the pack with the highest (G - its idle slots' lambda) per line is
//    arranged while that score and G are above zero; ties to fewer lines, then the lower recipe ID.
// 3. Fill: over the same roots, repeatedly the pack with the highest G per line (ties as above) while G
//    is above zero.
// In steps 2 and 3 a pack is a candidate only when G is at least 10% of the cost of the free lines it
// takes (ruling 28; packs of idle slots and of lines with no cost always pass). The order plan
// rebalance runs step 1 alone, so the threshold does not apply to it.
// Rounds: after step 1, steps 2 and 3 run and then step 1 again for the shortfalls they left, round
// after round until a round arranges nothing, at most 8 rounds, so that the plan run again on its own
// result finds no change. A changed line therefore only ever replaces an idle slot or a free line whose cost the pack's gain
// strictly exceeds; nothing becomes idle.
//
// Revenue guard (ruling 2): planAutoLines runs the plan on a copy and reads the hourly net revenue
// (§7.3). When it is below the current value, the arrangements of steps 2 and 3 are cut back to the
// first half of what is left, again and again, down to step 1 alone if need be; step 1 is exempt.
//
// Researched items (rulings 47 and 48): with items 'researched', a round computes the preview of the
// researched items and that of the produced items (same price and range; those items are a subset of
// the researched ones, so that plan is valid for 'researched' too) and takes the one with the higher
// hourly net revenue after the changes (valueAfter), the produced one when equal. The first round runs
// on `world`; each further round runs on a copy with every taken round's changes executed and is taken
// only when it changes something and its valueAfter strictly exceeds its valueBefore, at most
// researchedRounds rounds, so that the preview run again on its result finds no change. The taken
// rounds are merged into one preview: per slot `from` the recipe on `world` and `to` the last one,
// slots ending at their own recipe left out, `origin`, `running` and `manual` read on `world`
// (a slot fixed on `world` that a later round could change keeps that round's origin), valueBefore of
// `world` and valueAfter of the last round. When the produced items are all the researched ones both
// previews are the same, so the produced preview alone is returned. The order plan rebalance does not
// compare.
//
// Changes (§6.4) are the adjustable slots given a recipe other than their own; executing them assigns
// the recipe (assignProductionBatch) and writes the smart plan mark (§7.2). Confirmation runs them as
// given even when the world changed since the preview, skipping silently only the changes that cannot
// run (runnableAutoChanges; dispatch round 3).
//
// Work bound: every arranged pack takes at least one candidate, so each step arranges at most N packs
// (N adjustable slots); steps 2 and 3 try at most C candidate items per pack, each pack walking its
// chain once and taking at most N slots: O(N x C x (chain + N)) per step in the worst case, times at
// most 8 rounds, only on demand. Within a step packs are cached per root: a pack of r compares the
// balance of r's chain items and of the items of the free lines it looked at with thresholds, and
// reads the candidates of its kinds in take order (which only lose the slots committed packs take). A
// cached pack, feasible or not, is dropped exactly when a commit moves the balance of one of those
// items out of the range in which every comparison keeps its outcome, takes one of the free lines it
// took, or takes an idle slot of a kind and level it read past or of which fewer are left than it
// took. Idle slots of one kind and level are interchangeable (same rate, draws and no cost), so
// otherwise rebuilding it gives the same pack up to which idle slots it holds; the chosen pack is
// built again on the current candidates before it is arranged. Every choice therefore equals
// rebuilding all packs.
// Roots are tried by an upper bound per line, the best model net value of a line of a chain item at a
// candidate level of its kind: V is at most the sum of the pack's lines' model net values, G at most
// V and the chain score at most G, so the search stops exactly once the bound cannot beat the best
// pack found.

export const autoPlanKinds = ['C', 'L', 'F', 'M', 'I', 'P'];
const autoPlanPrices = ['base', 'market'];
export const autoPlanItems = ['produced', 'researched'];
const noChain = new Set();
const originTiers = { idle: 0, auto: 1, manual: 2, orderLine: 3 };

// Whether `value` is a valid saved smart plan setting { price, kinds, items } (§10.3): kinds a subset of
// the six kinds without repeats, possibly empty; items missing (read as 'produced') or one of
// autoPlanItems (ruling 46).
export function validAutoPlanSettings(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const { price, kinds, items } = value;
  return autoPlanPrices.includes(price) && Array.isArray(kinds) &&
    kinds.every((kind) => autoPlanKinds.includes(kind)) && new Set(kinds).size === kinds.length &&
    (items === undefined || autoPlanItems.includes(items));
}

// The saved setting, kinds in autoPlanKinds order; missing or invalid reads as market, all six kinds,
// produced items; a valid one without items reads as produced items.
export function autoPlanSettings(world) {
  const value = world.settings?.autoPlan;
  if (!validAutoPlanSettings(value)) return { price: 'market', kinds: [...autoPlanKinds], items: 'produced' };
  return {
    price: value.price, kinds: autoPlanKinds.filter((kind) => value.kinds.includes(kind)), items: value.items ?? 'produced',
  };
}

// Origin of an adjustable slot (see the header), or null for a fixed one.
function slotOrigin(slot, tags, complete) {
  if (slot.priority === true || bound(slot)) return null;
  if (tagged(tags, slot)) {
    if (!incompleteChainLine(slot, tags, complete, noChain)) return null;
    return slot.auto === true ? 'auto' : 'orderLine';
  }
  if (!slot.recipe) return 'idle';
  return slot.auto === true ? 'auto' : 'manual';
}

// Every slot of the six kinds with its origin; `cur` is its recipe when the catalog knows it.
function slotEntries(world, originOf) {
  const entries = [];
  for (const kind of autoPlanKinds) {
    slotGroup(world, kind).forEach((slot, index) => {
      const cur = slot.recipe && catalog.items[slot.recipe] ? slot.recipe : null;
      entries.push({ kind, index, slot, level: slot.level ?? '1', origin: originOf(slot, kind, index), cur, to: undefined });
    });
  }
  return entries;
}

const smartOrigins = (world) => {
  const tags = orderItemTags(world);
  const complete = completeChainItems(world);
  return (slot) => slotOrigin(slot, tags, complete);
};

// Adjustable slots per kind (§1), the range not looked at; 0 for a kind without any.
export function autoPlanCounts(world) {
  const counts = Object.fromEntries(autoPlanKinds.map((kind) => [kind, 0]));
  for (const entry of slotEntries(world, smartOrigins(world))) if (entry.origin) counts[entry.kind] += 1;
  return counts;
}

const priceReader = (world, price) => {
  const prices = new Map();
  const read = price === 'base' ? unitPrice : marketUnitPrice;
  return (id) => {
    if (!prices.has(id)) prices.set(id, read(world, id));
    return prices.get(id);
  };
};

// Full-speed line of `id` at `level`: rate and input draws, memoized per plan by item, then level (the
// kind follows from the item).
const lineReader = (world) => {
  const lines = new Map();
  return (kind, id, level) => {
    let byLevel = lines.get(id);
    if (!byLevel) lines.set(id, byLevel = new Map());
    let line = byLevel.get(level);
    if (!line) byLevel.set(level, line = { rate: lineFor(world, kind, id, level).rate, draws: lineDraw(world, kind, id, level) });
    return line;
  };
};

const bump = (map, id, value) => map.set(id, (map.get(id) ?? 0n) + value);

// Supply (rate + 1 per line) and draw of the counted lines.
function createBalance(lineOf) {
  const supply = new Map();
  const draw = new Map();
  const shift = (kind, id, level, sign) => {
    const line = lineOf(kind, id, level);
    bump(supply, id, sign * (line.rate + 1n));
    for (const [input, value] of line.draws) bump(draw, input, sign * value);
  };
  return {
    supply, draw,
    add: (kind, id, level) => shift(kind, id, level, 1n),
    remove: (kind, id, level) => shift(kind, id, level, -1n),
    of: (id) => (supply.get(id) ?? 0n) - (draw.get(id) ?? 0n),
  };
}

// Full balance of every line with a known recipe in `world` (§8.2 comparisons).
function worldBalance(world, lineOf) {
  const balance = createBalance(lineOf);
  for (const kind of autoPlanKinds) {
    for (const slot of slotGroup(world, kind)) {
      if (slot.recipe && catalog.items[slot.recipe]) balance.add(kind, slot.recipe, slot.level ?? '1');
    }
  }
  return balance;
}

// Order chain lines at effective demand (round 5 ruling 20, as order-plan.ts "Effective demand"): the
// draw a line with order tag and without manual priority does not take, input -> amount. Such a line
// of recipe y draws its inputs times u(y): 1 when y is the product of a locked order whose stock less
// the merchant hold does not cover every locked order of y, or when no line makes y; otherwise
// min(1, D(y) / S(y)), S(y) the full-speed rate of the lines making y and D(y) the draw of y by the
// lines with order tag (each at its own u), with manual priority (in full) and with the smart plan mark
// (in full).
function chainDrawCut(world, lineOf) {
  const tags = orderItemTags(world);
  const wanted = new Map();
  for (const order of world.orders?.active ?? []) {
    if (order.status === 'locked') wanted.set(order.item, (wanted.get(order.item) ?? 0n) + BigInt(order.count));
  }
  const ready = new Set([...wanted].filter(([id, count]) => quantity(world, id) - activeMerchantHoldQuantity(world, id) >= count)
    .map(([id]) => id));
  const supply = new Map();
  const consumers = new Map();
  const lines = [];
  for (const kind of autoPlanKinds) {
    for (const slot of slotGroup(world, kind)) {
      const id = slot.recipe;
      if (!id || !catalog.items[id]) continue;
      const level = slot.level ?? '1';
      bump(supply, id, lineOf(kind, id, level).rate);
      const priority = slot.priority === true;
      const chain = !priority && tagged(tags, slot);
      if (!chain && !priority && slot.auto !== true) continue;
      const draws = lineOf(kind, id, level).draws;
      if (chain) lines.push({ id, draws });
      for (const [input, value] of draws) {
        if (!consumers.has(input)) consumers.set(input, []);
        consumers.get(input).push({ id, chain, value });
      }
    }
  }
  const demand = new Map();
  const visiting = new Set();
  const share = (id, value) => {
    if (tags.products.has(id) && !ready.has(id)) return value;
    const made = supply.get(id) ?? 0n;
    if (made === 0n) return value;
    const wantedNow = effective(id);
    return wantedNow >= made ? value : value * wantedNow / made;
  };
  const effective = (id) => {
    if (demand.has(id)) return demand.get(id);
    if (visiting.has(id)) return 0n;
    visiting.add(id);
    let sum = 0n;
    for (const { id: consumer, chain, value } of consumers.get(id) ?? []) sum += chain ? share(consumer, value) : value;
    visiting.delete(id);
    demand.set(id, sum);
    return sum;
  };
  const cut = new Map();
  for (const { id, draws } of lines) for (const [input, value] of draws) bump(cut, input, value - share(id, value));
  return cut;
}

// Balance of `world` with the order chain lines at effective demand (chainDrawCut).
function effectiveBalance(world, lineOf) {
  const balance = worldBalance(world, lineOf);
  for (const [input, amount] of chainDrawCut(world, lineOf)) bump(balance.draw, input, -amount);
  return balance;
}

const byIdAscending = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const bigDescending = (a, b) => (a === b ? 0 : a > b ? -1 : 1);

// Plan items (rulings 40 and 46, see the header): `items` 'researched' gives every researched item the
// catalog knows; any other value the items produced this run (world.merchant.produced, cleared on farm
// sale), researched.
function planItems(world, items) {
  const researched = new Set(world.unlocked);
  if (items === 'researched') return new Set([...researched].filter((id) => catalog.items[id]));
  return new Set(Object.keys(world.merchant?.produced ?? {}).filter((id) => catalog.items[id] && researched.has(id)));
}

// The planner shared by the smart plan and the order plan rebalance: `entries` are every slot (counted
// at their current recipe), `adjustable` those a step may give a new recipe, `allowed` the plan items
// (planItems). Steps run in order with arrange / chains / fill; `commits` records every arranged pack
// with its step.
function createPlanner(world, priceOf, entries, adjustable, allowed) {
  const lineOf = lineReader(world);
  const balance = createBalance(lineOf);
  for (const entry of entries) {
    entry.now = entry.cur;
    if (entry.now) balance.add(entry.kind, entry.now, entry.level);
  }
  const chains = new Map();
  const chainOf = (id) => {
    if (!chains.has(id)) chains.set(id, topologicalChain(id));
    return chains.get(id);
  };
  const chainSets = new Map();
  const chainSetOf = (id) => {
    if (!chainSets.has(id)) chainSets.set(id, new Set(chainOf(id)));
    return chainSets.get(id);
  };
  const commits = [];
  let step = 0;
  let builds = 0;
  let idleCount = new Map();
  let pools = new Map();
  let maxLevels = new Map();

  // Model net value of a counted line, scaled by the smallest covered share of its inputs' draw.
  const lineCost = (entry) => {
    const line = lineOf(entry.kind, entry.now, entry.level);
    let value = line.rate * priceOf(entry.now);
    let num = 1n;
    let den = 1n;
    for (const [input, amount] of line.draws) {
      value -= amount * priceOf(input);
      const supplied = balance.supply.get(input) ?? 0n;
      const drawn = balance.draw.get(input) ?? 0n;
      if (drawn > 0n && supplied < drawn && (supplied < 0n ? 0n : supplied) * den < num * drawn) {
        num = supplied < 0n ? 0n : supplied;
        den = drawn;
      }
    }
    const scaled = value * num / den;
    return scaled > 0n ? scaled : 0n;
  };

  // Candidates of this step (see the header): idle adjustable slots and free lines, per kind in take
  // order, with each free line's cost.
  const prepare = () => {
    const free = new Set();
    const making = new Map();
    for (const entry of adjustable) {
      if (!entry.now) continue;
      if (!making.has(entry.now)) making.set(entry.now, []);
      making.get(entry.now).push(entry);
    }
    for (const [id, list] of making) {
      list.sort((a, b) => {
        const levels = BigInt(a.level) - BigInt(b.level);
        return levels ? (levels > 0n ? 1 : -1) : b.index - a.index;
      });
      let left = balance.of(id);
      for (const entry of list) {
        left -= lineOf(entry.kind, id, entry.level).rate + 1n;
        if (left < 0n) break;
        free.add(entry);
      }
    }
    pools = new Map();
    idleCount = new Map();
    maxLevels = new Map();
    for (const entry of adjustable) {
      if (entry.now && !free.has(entry)) continue;
      entry.cost = entry.now ? lineCost(entry) : 0n;
      entry.line = entry.now ? lineOf(entry.kind, entry.now, entry.level) : null;
      if (!pools.has(entry.kind)) pools.set(entry.kind, { list: [] });
      pools.get(entry.kind).list.push(entry);
      if (!entry.now) bump(idleCount, `${entry.kind}:${entry.level}`, 1n);
      const level = BigInt(entry.level);
      if (!maxLevels.has(entry.kind) || maxLevels.get(entry.kind) < level) maxLevels.set(entry.kind, level);
    }
    for (const pool of pools.values()) {
      pool.list.sort((a, b) => {
        const levels = BigInt(b.level) - BigInt(a.level);
        if (levels) return levels > 0n ? 1 : -1;
        return originTiers[a.tier ?? a.origin] - originTiers[b.tier ?? b.origin] || a.index - b.index;
      });
    }
  };

  // Pack of `root` against the counted lines (see the header): { root, taken, value, gain, lines, idle,
  // deps }, or { failed, taken, deps } when not feasible, or null for an unknown root. `idleOnly` takes
  // idle slots alone.
  const buildPack = (root, idleOnly = false) => {
    if (!catalog.items[root]) return null;
    const chainSet = chainSetOf(root);
    // Entries this build took are marked with its number.
    const build = builds += 1;
    const taken = [];
    const supply = new Map();
    const rates = new Map();
    const draw = new Map();
    // Draws of the new lines alone: the value charges them, not the draws a taken line gives up (its
    // cost already counts those).
    const used = new Map();
    // deps: item -> { low, high }, the range of B(item) in which every comparison of the build keeps
    // its outcome (B >= low, B < high; null when unbounded).
    const deps = new Map();
    const holds = (item, threshold, atLeast) => {
      let range = deps.get(item);
      if (!range) deps.set(item, range = { low: null, high: null });
      if (atLeast) {
        if (range.low === null || threshold > range.low) range.low = threshold;
      } else if (range.high === null || threshold < range.high) range.high = threshold;
    };
    const idle = new Map();
    // Per kind, how far the take order was read: { level, past } (past: beyond the idle slots of that
    // level), or { bottom } when the kind ran out; and idle slots taken per kind and level.
    const reach = new Map();
    const usage = new Map();
    const reached = (kind, mark) => {
      const old = reach.get(kind);
      if (!old || mark.bottom) { reach.set(kind, mark); return; }
      if (old.bottom) return;
      const a = BigInt(mark.level); const b = BigInt(old.level);
      if (a < b || (a === b && mark.past && !old.past)) reach.set(kind, mark);
    };
    let cost = 0n;
    const pick = (id) => {
      const kind = slotKind(id);
      if (!kind || !allowed.has(id)) return false;
      const pool = pools.get(kind);
      if (!pool) return false;
      let entry = null;
      for (const candidate of pool.list) {
        if (candidate.build === build) continue;
        if (candidate.now) {
          if (idleOnly || chainSet.has(candidate.now)) continue;
          const threshold = candidate.line.rate + 1n - (supply.get(candidate.now) ?? 0n) + (draw.get(candidate.now) ?? 0n);
          const keeps = balance.of(candidate.now) >= threshold;
          holds(candidate.now, threshold, keeps);
          if (!keeps) continue;
        }
        entry = candidate;
        break;
      }
      if (!entry) {
        reached(kind, { bottom: true });
        return false;
      }
      reached(kind, { level: entry.level, past: Boolean(entry.now) });
      if (!entry.now) bump(usage, `${kind}:${entry.level}`, 1n);
      const made = lineOf(kind, id, entry.level);
      if (made.rate <= 0n) return false;
      entry.build = build;
      taken.push({ entry, id });
      if (entry.now) {
        const old = entry.line;
        bump(supply, entry.now, -(old.rate + 1n));
        for (const [input, value] of old.draws) bump(draw, input, -value);
        cost += entry.cost;
      } else {
        bump(idle, kind, 1n);
      }
      bump(supply, id, made.rate + 1n);
      bump(rates, id, made.rate);
      for (const [input, value] of made.draws) {
        bump(draw, input, value);
        bump(used, input, value);
      }
      return true;
    };
    if (!pick(root)) return { failed: true, taken, deps, reach, usage };
    const chain = chainOf(root);
    for (const id of chain) {
      if (id === root) continue;
      for (;;) {
        const threshold = (draw.get(id) ?? 0n) - (supply.get(id) ?? 0n);
        const enough = balance.of(id) >= threshold;
        holds(id, threshold, enough);
        if (enough) break;
        if (!pick(id)) return { failed: true, taken, deps, reach, usage };
      }
    }
    let value = rates.get(root) * priceOf(root);
    for (const id of chain) {
      if (id === root) continue;
      const net = (used.get(id) ?? 0n) - (rates.get(id) ?? 0n);
      if (net > 0n) value -= net * priceOf(id);
    }
    return { root, rate: rates.get(root), taken, value, gain: value - cost, lines: BigInt(taken.length), idle, deps, reach, usage };
  };

  const commit = (pack) => {
    for (const { entry, id } of pack.taken) {
      // A committed slot leaves the step's candidates.
      const list = pools.get(entry.kind)?.list;
      const at = list ? list.indexOf(entry) : -1;
      if (at >= 0) list.splice(at, 1);
      if (at >= 0 && !entry.now) bump(idleCount, `${entry.kind}:${entry.level}`, -1n);
      if (entry.now) balance.remove(entry.kind, entry.now, entry.level);
      entry.now = id;
      entry.to = id;
      // Later steps take it as a smart plan line.
      entry.tier = 'auto';
      balance.add(entry.kind, id, entry.level);
    }
    commits.push({ step, pack });
  };

  // Step 1 (and the order plan rebalance): packs of each item of `short` while B(item) is below its
  // target. With `guarded` (step 1, ruling 12) a pack that takes lines with a recipe is arranged only
  // when their cost is below the value it restores, min(its rate of the item, the item's gap to target)
  // x P(item) less its input charges (V - rate x P); otherwise the pack of idle slots alone is arranged.
  const arrange = (short, target = () => 0n, guarded = false) => {
    step = 1;
    prepare();
    for (const id of short) {
      while (balance.of(id) < target(id)) {
        let pack = buildPack(id);
        if (!pack || pack.failed) break;
        if (guarded && pack.taken.some(({ entry }) => entry.now)) {
          const gap = target(id) - balance.of(id);
          const restored = (pack.rate < gap ? pack.rate : gap) * priceOf(id) + pack.value - pack.rate * priceOf(id);
          if (pack.value - pack.gain >= restored) {
            pack = buildPack(id, true);
            if (!pack || pack.failed) break;
          }
        }
        commit(pack);
      }
    }
  };

  // Steps 2 and 3 over `roots` (sorted IDs): `chains` true for step 2 (score with lambda), false for
  // step 3 (gain).
  const improve = (roots, chainsStep) => {
    step = chainsStep ? 2 : 3;
    prepare();
    // Upper bound of a pack's value per line: its value is at most the sum of its lines' model net
    // values (rate x P(item) - sum of draw x P(input)), so per line at most the best such value of a
    // chain item at a level of the pool.
    const levels = new Map();
    for (const [kind, pool] of pools) levels.set(kind, [...new Set(pool.list.map((entry) => entry.level))]);
    const netBest = new Map();
    const netOf = (id) => {
      if (!netBest.has(id)) {
        const kind = slotKind(id);
        let best = 0n;
        if (kind && allowed.has(id)) {
          for (const level of levels.get(kind) ?? []) {
            const line = lineOf(kind, id, level);
            let value = line.rate * priceOf(id);
            for (const [input, amount] of line.draws) value -= amount * priceOf(input);
            if (value > best) best = value;
          }
        }
        netBest.set(id, best);
      }
      return netBest.get(id);
    };
    const bound = new Map(roots.map((id) => {
      if (!allowed.has(id) || !slotKind(id) || !pools.has(slotKind(id))) return [id, 0n];
      let best = 0n;
      for (const item of chainOf(id)) {
        const value = netOf(item);
        if (value > best) best = value;
      }
      return [id, best];
    }));
    const byBound = [...roots].filter((id) => bound.get(id) > 0n)
      .sort((a, b) => bigDescending(bound.get(a), bound.get(b)) || byIdAscending(a, b));
    // Raw candidate items (no inputs) per kind for lambda: best rate x P at a level, memoized.
    const raw = new Map();
    for (const id of roots) {
      if (Object.keys(catalog.items[id]?.inputs ?? {}).length || !allowed.has(id)) continue;
      const kind = slotKind(id);
      if (!raw.has(kind)) raw.set(kind, []);
      raw.get(kind).push(id);
    }
    const lambdaAt = new Map();
    const lambda = (kind) => {
      const pool = pools.get(kind);
      if (!pool || !raw.has(kind)) return 0n;
      const head = pool.list[0];
      if (!head) return 0n;
      const key = `${kind}:${head.level}`;
      if (!lambdaAt.has(key)) {
        let best = 0n;
        for (const id of raw.get(kind)) {
          const value = lineOf(kind, id, head.level).rate * priceOf(id);
          if (value > best) best = value;
        }
        lambdaAt.set(key, best);
      }
      return lambdaAt.get(key);
    };
    const scoreOf = (pack) => {
      if (!chainsStep) return pack.gain;
      let score = pack.gain;
      for (const [kind, count] of pack.idle) score -= count * lambda(kind);
      return score;
    };
    // Higher score per line first (S1 / n1 against S2 / n2), then fewer lines, then the lower ID.
    const better = (a, b) => {
      const left = a.score * b.pack.lines;
      const right = b.score * a.pack.lines;
      if (left !== right) return left > right;
      if (a.pack.lines !== b.pack.lines) return a.pack.lines < b.pack.lines;
      return a.pack.root < b.pack.root;
    };
    const cache = new Map();
    const depends = new Map();
    const takers = new Map();
    const readers = new Map();
    const remember = (id, pack) => {
      cache.set(id, pack);
      for (const item of pack?.deps?.keys() ?? []) {
        if (!depends.has(item)) depends.set(item, new Set());
        depends.get(item).add(id);
      }
      for (const { entry } of pack?.taken ?? []) {
        if (!entry.now) continue;
        if (!takers.has(entry)) takers.set(entry, new Set());
        takers.get(entry).add(id);
      }
      for (const kind of pack?.reach?.keys() ?? []) {
        if (!readers.has(kind)) readers.set(kind, new Set());
        readers.get(kind).add(id);
      }
    };
    for (;;) {
      let best = null;
      for (const id of byBound) {
        if (best && bound.get(id) * best.pack.lines < best.score) break;
        if (!cache.has(id)) remember(id, buildPack(id));
        const pack = cache.get(id);
        if (!pack || pack.failed || pack.gain <= 0n) continue;
        // Ruling 28: a pack giving lines with a recipe another one gains at least 10% of their cost.
        if (pack.gain * 10n < pack.value - pack.gain) continue;
        const score = scoreOf(pack);
        if (score <= 0n) continue;
        const entry = { pack, score };
        if (!best || better(entry, best)) best = entry;
      }
      if (!best) break;
      // A cached pack may hold idle slots another commit took in its stead (same kind and level, see
      // below): build it again on the current candidates, which gives the same pack on present slots.
      best = { ...best, pack: buildPack(best.pack.root) };
      cache.delete(best.pack.root);
      // Items whose balance the commit changes: the old and new recipes of the taken slots and their
      // inputs.
      const items = new Set();
      for (const { entry, id } of best.pack.taken) {
        for (const recipe of [entry.now, id]) {
          if (!recipe) continue;
          items.add(recipe);
          for (const [input] of lineOf(entry.kind, recipe, entry.level).draws) items.add(input);
        }
      }
      const takenBefore = best.pack.taken.map(({ entry }) => ({ entry, was: entry.now }));
      commit(best.pack);
      // A cached pack stays exact while every changed balance it compared keeps its range.
      for (const item of items) {
        const now = balance.of(item);
        for (const id of depends.get(item) ?? []) {
          const range = cache.get(id)?.deps?.get(item);
          if (range && ((range.low !== null && now < range.low) || (range.high !== null && now >= range.high))) cache.delete(id);
        }
      }
      for (const { entry, was } of takenBefore) {
        if (was) {
          for (const id of takers.get(entry) ?? []) cache.delete(id);
          takers.delete(entry);
          continue;
        }
        // An idle slot taken: a cached pack reads the same pack again (on other idle slots of the same
        // level) unless it read past that level's idle slots or took more of them than are left.
        const key = `${entry.kind}:${entry.level}`;
        const left = idleCount.get(key);
        const level = BigInt(entry.level);
        for (const id of readers.get(entry.kind) ?? []) {
          const pack = cache.get(id);
          const mark = pack?.reach?.get(entry.kind);
          if (!mark) continue;
          const past = mark.bottom || level > BigInt(mark.level) || (level === BigInt(mark.level) && mark.past);
          if (past || (pack.usage.get(key) ?? 0n) > left) cache.delete(id);
        }
      }
    }
  };

  return { balance, lineOf, chainOf, arrange, improve, commits };
}

const kindRank = new Map(autoPlanKinds.map((kind, rank) => [kind, rank]));

// The changes of the first `count` commits (§6.4): only changed recipes, in kind then index order.
function changesOf(commits, count) {
  const assigned = new Map();
  for (const { pack } of commits.slice(0, count)) for (const { entry, id } of pack.taken) assigned.set(entry, id);
  return [...assigned].filter(([entry, to]) => to !== (entry.slot.recipe ?? null))
    .sort(([a], [b]) => kindRank.get(a.kind) - kindRank.get(b.kind) || a.index - b.index)
    .map(([{ kind, index, slot, origin }, to]) => ({ kind, index, from: slot.recipe ?? null, to, running: Boolean(slot.batch), origin }));
}

const improveRounds = 8;
// Researched rounds (ruling 48): as improveRounds, the bound of rounds of the researched preview.
const researchedRounds = 8;

const manualCount = (changes) => changes.filter(({ origin }) => origin === 'manual' || origin === 'orderLine').length;

// The plan (see the header) on `world`, unchanged: its commits and how many belong to step 1.
function computePlan(world, price, kinds, items) {
  const range = new Set(Array.isArray(kinds) ? kinds.filter((kind) => autoPlanKinds.includes(kind)) : []);
  const tags = orderItemTags(world);
  const entries = slotEntries(world, smartOrigins(world));
  const adjustable = entries.filter((entry) => entry.origin && range.has(entry.kind));
  if (!adjustable.length) return { commits: [], exempt: 0 };
  const isAdjustable = new Set(adjustable);
  const priceOf = priceReader(world, price);
  const allowed = planItems(world, items);
  const planner = createPlanner(world, priceOf, entries, adjustable, allowed);
  const { balance, lineOf } = planner;
  const unlocked = new Set(world.unlocked);

  // Step 1: the fixed lines' shortfalls.
  const fixedDraw = new Set();
  const orderFed = new Set();
  for (const entry of entries) {
    if (isAdjustable.has(entry) || !entry.cur) continue;
    for (const [input] of lineOf(entry.kind, entry.cur, entry.level).draws) {
      fixedDraw.add(input);
      if (tags.products.has(entry.cur) || tags.materials.has(entry.cur)) orderFed.add(input);
    }
  }
  const gap = (id) => -balance.of(id) * priceOf(id);
  const shortOf = () => [...fixedDraw].filter((id) => catalog.items[id] && unlocked.has(id) && balance.of(id) < 0n)
    .map((id) => ({ id, fed: orderFed.has(id), gap: gap(id) }))
    .sort((a, b) => Number(b.fed) - Number(a.fed) || bigDescending(a.gap, b.gap) || byIdAscending(a.id, b.id))
    .map(({ id }) => id);
  planner.arrange(shortOf(), undefined, true);
  const exempt = planner.commits.length;

  // Steps 2 and 3: the plan items of the kinds in range (a root of another kind finds no slot).
  const roots = [...allowed].filter((id) => range.has(slotKind(id))).sort();
  // Steps 2 and 3, then step 1 again for the free lines they left, until a round arranges nothing
  // (at most improveRounds rounds), so that running the plan again on its result finds no change.
  for (let round = 0; round < improveRounds; round += 1) {
    const count = planner.commits.length;
    if (roots.length) {
      planner.improve(roots, true);
      planner.improve(roots, false);
    }
    planner.arrange(shortOf(), undefined, true);
    if (planner.commits.length === count) break;
  }
  return { commits: planner.commits, exempt };
}

// Hourly net revenue (§7.3): the positive net real output of every item x P, in coins per hour.
function hourlyValue(world, priceOf) {
  let total = 0n;
  for (const { id, net } of actualHourlyProduction(world)) if (net > 0n) total += net * priceOf(id);
  // actualHourlyProduction counts hundredths of an item per hour.
  return total / 100n;
}

// Mutates `world`: assigns every change's recipe (grouped per kind and recipe, in first-change order)
// and marks the assigned slots (§7.2). A refused group is skipped (callers filter the changes first,
// so none is refused). Returns the number of slots assigned.
function executeAutoChanges(world, changes) {
  const groups = new Map();
  for (const { kind, index, to } of changes) {
    const key = `${kind}:${to}`;
    if (!groups.has(key)) groups.set(key, { kind, to, indices: [] });
    groups.get(key).indices.push(index);
  }
  let applied = 0;
  for (const { kind, to, indices } of groups.values()) {
    if (!assignProductionBatch(world, kind, indices, to)) continue;
    for (const index of indices) slotGroup(world, kind)[index].auto = true;
    applied += indices.length;
  }
  return applied;
}

// Preview (§3, §6, §7.3) with the revenue guard (see the header). An empty or invalid range gives no
// changes; `items` other than 'researched' (missing included) plans the produced items, 'researched'
// returns the better of the researched and the produced preview, round after round, merged (rulings 47
// and 48, see the header).
export function planAutoLines(world, { price, kinds, items }: { price?: any, kinds?: any, items?: any } = {}) {
  const chosen = autoPlanPrices.includes(price) ? price : 'market';
  const produced = guardedPlan(world, chosen, kinds, 'produced');
  if (items !== 'researched') return produced;
  // The produced items are a subset of the researched ones: the same size means the same items, hence
  // the same plan, and the equal case keeps the produced one.
  if (planItems(world, 'produced').size === planItems(world, 'researched').size) return produced;
  // One round (ruling 47): the better of the two previews on `at`, the produced one when equal.
  const better = (at, producedPlan = guardedPlan(at, chosen, kinds, 'produced')) => {
    const researched = guardedPlan(at, chosen, kinds, 'researched');
    return researched.valueAfter > producedPlan.valueAfter ? researched : producedPlan;
  };
  // Further rounds (ruling 48) on copies with the taken rounds executed.
  let plan = better(world, produced);
  let current = world;
  let rounds = 0;
  const assigned = new Map();
  while (plan.changes.length) {
    rounds += 1;
    const next = structuredClone(current);
    executeAutoChanges(next, plan.changes);
    current = next;
    for (const { kind, index, to, origin } of plan.changes) {
      const key = `${kind}:${index}`;
      if (!assigned.has(key)) assigned.set(key, { kind, index, to, origin });
      else assigned.get(key).to = to;
    }
    if (rounds === researchedRounds) break;
    const again = better(current);
    if (!again.changes.length || again.valueAfter <= again.valueBefore) break;
    plan = again;
  }
  if (rounds <= 1) return plan;
  // Merged changes (see the header), in kind then index order as changesOf.
  const smartOrigin = smartOrigins(world);
  const changes = [...assigned.values()].map(({ kind, index, to, origin }) => {
    const slot = slotGroup(world, kind)[index];
    return { kind, index, from: slot.recipe ?? null, to, running: Boolean(slot.batch), origin: smartOrigin(slot) ?? origin };
  }).filter(({ from, to }) => from !== to)
    .sort((a, b) => kindRank.get(a.kind) - kindRank.get(b.kind) || a.index - b.index);
  return { changes, manual: manualCount(changes), valueBefore: produced.valueBefore, valueAfter: plan.valueAfter };
}

// One preview of the plan items `items` with the revenue guard (see the header).
function guardedPlan(world, chosen, kinds, items) {
  const { commits, exempt } = computePlan(world, chosen, kinds, items);
  const priceOf = priceReader(world, chosen);
  const valueBefore = hourlyValue(world, priceOf);
  const evaluate = (count) => {
    const changes = changesOf(commits, count);
    if (!changes.length) return { changes, valueAfter: valueBefore };
    const copy = structuredClone(world);
    executeAutoChanges(copy, changes);
    return { changes, valueAfter: hourlyValue(copy, priceOf) };
  };
  let count = commits.length;
  let result = evaluate(count);
  while (result.valueAfter < valueBefore && count > exempt) {
    count = exempt + Math.floor((count - exempt) / 2);
    result = evaluate(count);
  }
  return { changes: result.changes, manual: manualCount(result.changes), valueBefore, valueAfter: result.valueAfter };
}

// Shape of one preview change from the view (untrusted input); only kind, index, from and to are read.
const validChange = (change) => change !== null && typeof change === 'object' && typeof change.kind === 'string' &&
  Number.isSafeInteger(change.index) && change.index >= 0 &&
  (change.from === null || typeof change.from === 'string') && typeof change.to === 'string';

// Confirmation runs the preview's changes as given (docs/tasks/2026-12-19-smart-production-plan-dispatch.md,
// round 3, rules 1, 2 and 4): a world changed since the preview never refuses them. Only a change that
// cannot run or would break an order is skipped, silently: an unknown kind or missing slot, a slot
// already given by an earlier change, `to` unknown, not researched or of another kind, or a slot now
// bound by the order plan or with manual priority. Every other change overwrites the slot's recipe
// with `to` (whatever its recipe, tier or tags now) and marks it. Returns the changes to run (checked
// fields only), or null when `changes` is not an array of well-shaped changes.
function runnableAutoChanges(world, changes) {
  if (!Array.isArray(changes) || !changes.every(validChange)) return null;
  const unlocked = new Set(world.unlocked);
  const seen = new Set();
  const runnable = [];
  for (const { kind, index, to } of changes) {
    if (!autoPlanKinds.includes(kind)) continue;
    const slot = slotGroup(world, kind)[index];
    const key = `${kind}:${index}`;
    if (!slot || seen.has(key)) continue;
    seen.add(key);
    if (!catalog.items[to] || !unlocked.has(to) || slotKind(to) !== kind) continue;
    if (bound(slot) || slot.priority === true) continue;
    runnable.push({ kind, index, to });
  }
  return runnable;
}

// Mutates `world` without a copy (order-plan.ts runs it on the copy of applyOrderLines): runs
// `changes` as applyAutoLines does. Returns the number of slots changed, or false for a malformed input
// (the world then unchanged).
export function runAutoChanges(world, changes) {
  const runnable = runnableAutoChanges(world, changes);
  if (!runnable) return false;
  return runnable.length ? executeAutoChanges(world, runnable) : 0;
}

// Runs the preview's changes (§7.4 as amended by round 3) without recomputing the plan. Returns the
// number of slots changed (0 included: the action succeeded with nothing to change), or false only for
// a malformed input, the world then unchanged.
export function applyAutoLines(world, changes) {
  const runnable = runnableAutoChanges(world, changes);
  if (!runnable) return false;
  if (!runnable.length) return 0;
  const copy = structuredClone(world);
  const applied = executeAutoChanges(copy, runnable);
  for (const key of Object.keys(world)) if (!Object.hasOwn(copy, key)) delete world[key];
  Object.assign(world, copy);
  return applied;
}

// Order plan rebalance (§8.2 as amended by round 5, rulings 3, 5 and 9). `world` is the copy after the
// order plan's changes and bindings (mutated here), `before` the world before them (read only),
// `touched` the slots { kind, index } the order plan arranged or took down. It repairs only the smart
// plan lines' shortfalls the order plan caused: for every input x of a smart plan line of `world` without
// order tag (a marked line on a locked order's chain is an order chain line, ruling 20) whose balance
// (every line with a recipe, the order chain lines at effective demand: chainDrawCut, ruling 20) is
// below zero and either was at or above zero in `before` or is lower than there, packs of x are arranged until B(x) reaches min(0, B(x) in `before`). Items are
// handled by -B(x) x P(x) descending, then by ID. Fixed for it: every slot with manual priority, with
// bindings, with order tag (any locked order's chain, ruling 5), or in `touched`; every other slot of
// the six kinds may be taken as in the smart plan (idle slots and free lines, the take order of the
// header), new lines taking the plan items only (rulings 40 and 46). No step 2 or 3 runs. The price and
// the plan items are the saved setting (autoPlanSettings). Returns { count, manual, changes } of the
// changes it ran (shaped as planAutoLines'), or null when it ran none. applyOrderLines does not recompute it: it reviews and runs the preview's
// changes (runAutoChanges).
export function rebalanceAfterOrderPlan(world, before, touched) {
  const tags = orderItemTags(world);
  // Smart plan lines off the locked orders' chains: a marked line with order tag is an order chain line,
  // supplied by the order plan (ruling 20).
  const marked = [];
  for (const kind of autoPlanKinds) {
    for (const slot of slotGroup(world, kind)) {
      if (slot.auto === true && slot.recipe && catalog.items[slot.recipe] && !tagged(tags, slot)) marked.push(slot.recipe);
    }
  }
  if (!marked.length) return null;
  const lineOf = lineReader(world);
  const after = effectiveBalance(world, lineOf);
  const earlier = before && typeof before === 'object' && before.facilities && before.stations
    ? effectiveBalance(before, lineReader(before)) : null;
  const was = (id) => (earlier ? earlier.of(id) : 0n);
  const inputs = new Set();
  for (const id of marked) for (const input of Object.keys(catalog.items[id].inputs ?? {})) inputs.add(input);
  const affected = [...inputs].filter((id) => catalog.items[id] && after.of(id) < 0n && (was(id) >= 0n || after.of(id) < was(id)));
  if (!affected.length) return null;
  const { price, items } = autoPlanSettings(world);
  const priceOf = priceReader(world, price);
  const fixed = new Set((Array.isArray(touched) ? touched : []).filter((entry) => entry && typeof entry === 'object')
    .map(({ kind, index }) => `${kind}:${index}`));
  const entries = slotEntries(world, (slot, kind, index) => {
    if (slot.priority === true || bound(slot) || tagged(tags, slot) || fixed.has(`${kind}:${index}`)) return null;
    if (!slot.recipe) return 'idle';
    return slot.auto === true ? 'auto' : 'manual';
  });
  const adjustable = entries.filter((entry) => entry.origin);
  if (!adjustable.length) return null;
  const planner = createPlanner(world, priceOf, entries, adjustable, planItems(world, items));
  // The order chain lines are fixed here, so their effective draws stay as on `world`.
  for (const [input, amount] of chainDrawCut(world, lineOf)) bump(planner.balance.draw, input, -amount);
  const short = affected.map((id) => ({ id, gap: -planner.balance.of(id) * priceOf(id) }))
    .sort((a, b) => bigDescending(a.gap, b.gap) || byIdAscending(a.id, b.id)).map(({ id }) => id);
  planner.arrange(short, (id) => (was(id) < 0n ? was(id) : 0n));
  const changes = changesOf(planner.commits, planner.commits.length);
  // Computed on this very world, every change runs (applyAutoLines skips none).
  if (!changes.length || !applyAutoLines(world, changes)) return null;
  return { count: changes.length, manual: manualCount(changes), changes };
}
