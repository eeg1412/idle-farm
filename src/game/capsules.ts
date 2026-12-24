// Time capsules (expansion spec 10): an account resource that fast-forwards one building category.
// The world clock never moves here; only the chosen category's slots are advanced on a virtual
// timeline and then shifted back so their remaining time reflects the skipped duration.
import catalog from '../content/game-data.json' with { type: 'json' };
import { facilityYieldBasis } from './advancement.ts';
import { recordCapsulesSpent } from './daily-task-pool.ts';
import { managerPassiveLevel } from './managers.ts';
import {
  acceptOrder, activeMerchantHoldQuantity, baseHourlyOutput, deliverOrder, highBudgetHours,
  orderDeliveryRewards, orderSelectedReward, raiseOrderCapacity, recordOrderAcquisition, recordOrderProduction,
} from './orders.ts';
import { productionContributionBatch } from './prestige-ledger.ts';
import { recordProduction } from './production-notices.ts';
import {
  completeProductionBatch, deliverLockedOrder, deposit, facilityCompletionBonuses, orderedStations, popEvent,
  productionDurationMs, productionRestarter, pushEvent, settleProduction, startFacility, stationMultiplier,
} from './world.ts';

export const capsulesPerMinute = 100n;
export const capsuleUseLimit = 12_000n;
export const capsuleStep = 100n;
export const capsuleKinds = ['C', 'L', 'F', 'M', 'I', 'P'];
// Upper bound on estimated batch completions (station kinds) for one use; see spec 10.3 rule 8.
export const capsuleEventLimit = 50_000;

const minuteMs = 60_000;
const stationKinds = new Set(['I', 'P']);
const maximumSteps = Number(capsuleUseLimit / capsuleStep);

const owned = (world) => world.capsules ?? 0n;

export function capsuleStepDurationMs(world) {
  return minuteMs + 3_000 * managerPassiveLevel(world, 'tasks');
}

// Holdings have no cap; `remaining` stays in the result shape and is always 0n.
export function grantCapsules(world, amount) {
  if (typeof amount !== 'bigint' || amount < 0n) return { added: 0n, remaining: 0n };
  world.capsules = owned(world) + amount;
  return { added: amount, remaining: 0n };
}

const copyGroups = (groups) => Object.fromEntries(Object.entries(groups).map(([kind, slots]: [string, any]) =>
  [kind, slots.map((slot) => ({ ...slot }))]));

// Enough of a copy for settleProduction and a dry station run: starts replace slot batch/planting/mining
// objects and write inventory entries; nothing else is written.
function projectProduction(world) {
  return { ...world, inventory: { ...world.inventory },
    facilities: copyGroups(world.facilities), stations: copyGroups(world.stations) };
}

function ownStations(world, kind) {
  const own = new Set(world.stations[kind]);
  return orderedStations(world).filter((station) => own.has(station));
}

// Advance whole batches within each day/night segment. Only shift boundaries can change
// the repeat duration, so work is bounded by time segments rather than completed batches.
function repeatCompletions(world, recipe, firstStart, target) {
  if (managerPassiveLevel(world, 'robot') === 0) {
    const duration = productionDurationMs(world, recipe);
    const repeats = Math.floor((target - firstStart) / duration);
    return { repeats, lastStart: firstStart + repeats * duration };
  }
  let repeats = 0;
  let lastStart = firstStart;
  while (lastStart < target) {
    const wallAt = world.wallAnchorMs + lastStart - world.clockMs;
    const duration = productionDurationMs(world, recipe, wallAt);
    const withinTarget = Math.floor((target - lastStart) / duration);
    if (withinTarget === 0) break;
    const shiftBoundary = new Date(wallAt);
    const hour = shiftBoundary.getHours();
    const boundary = shiftBoundary.setHours(hour < 6 ? 6 : hour < 22 ? 22 : 30, 0, 0, 0);
    const untilBoundary = boundary > wallAt ? Math.ceil((boundary - wallAt) / duration) : withinTarget;
    const count = Math.min(withinTarget, untilBoundary);
    repeats += count;
    lastStart += count * duration;
  }
  return { repeats, lastStart };
}

// Completions of one running facility within `durationMs`, in closed form.
function facilityCompletions(world, facility, durationMs) {
  const { batch } = facility;
  const target = world.clockMs + durationMs;
  if (!batch || batch.end > target) return null;
  return { first: batch.end, ...repeatCompletions(world, facility.recipe, batch.end, target) };
}

function facilityBatchCount(world, kind, durationMs) {
  let total = 0n;
  for (const facility of world.facilities[kind]) {
    if (!facility.recipe) continue;
    const completion = facilityCompletions(world, facility, durationMs);
    if (completion) total += 1n + BigInt(completion.repeats);
  }
  return total;
}

// Upper-bound estimate of station completions (no stalls), used by the computation guard.
function stationEventEstimate(world, kind, durationMs) {
  let total = 0;
  // Waiting for materials can move a start into the faster shift, so use the shortest
  // possible period for the work guard when the virtual window reaches the night shift.
  let fastestAt;
  if (managerPassiveLevel(world, 'robot') > 0) {
    const start = world.wallAnchorMs;
    const local = new Date(start);
    const hour = local.getHours();
    if (hour < 6 || hour >= 22) fastestAt = start;
    else {
      const nightStart = local.setHours(22, 0, 0, 0);
      if (nightStart < start + durationMs) fastestAt = nightStart;
    }
  }
  for (const station of world.stations[kind]) {
    if (!station.recipe) continue;
    const duration = productionDurationMs(world, station.recipe, fastestAt);
    const untilFirst = station.batch ? station.batch.end - world.clockMs : duration;
    if (untilFirst <= durationMs) total += 1 + Math.floor((durationMs - untilFirst) / duration);
  }
  return total;
}

function guardSteps(world, kind, stepDurationMs) {
  let lower = 0;
  let upper = maximumSteps;
  if (stationEventEstimate(world, kind, upper * stepDurationMs) <= capsuleEventLimit) return upper;
  while (upper - lower > 1) {
    const middle = Math.floor((lower + upper) / 2);
    if (stationEventEstimate(world, kind, middle * stepDurationMs) <= capsuleEventLimit) lower = middle;
    else upper = middle;
  }
  return lower;
}

// Saves accept negative start times, so the shifted start keeps the true batch length.
const earlier = (at, durationMs) => at - durationMs;

// Shift running slots back by the skipped duration so animations read the new progress.
function shiftSlots(slots, durationMs) {
  for (const slot of slots) {
    if (!slot.batch) continue;
    slot.batch = { ...slot.batch, start: earlier(slot.batch.start, durationMs), end: slot.batch.end - durationMs };
    if (slot.planting) slot.planting = { ...slot.planting, start: earlier(slot.planting.start, durationMs) };
    if (slot.mining) slot.mining = { ...slot.mining, startedAt: earlier(slot.mining.startedAt, durationMs) };
  }
}

function addProduced(produced, id, count) {
  produced[id] = (produced[id] ?? 0n) + count;
}

function advanceFacilities(world, kind, facilities, durationMs) {
  const clockMs = world.clockMs;
  const wallAt = world.wallAnchorMs;
  const slotIndices = new Map(world.facilities[kind].map((slot, index) => [slot, index]));
  const pending = [];
  facilities.forEach((facility, rank) => {
    if (!facility.recipe) return;
    const completion = facilityCompletions(world, facility, durationMs);
    if (completion) pending.push({ facility, rank, ...completion });
  });
  // Deposit in completion order, as the event timeline would first see each item.
  pending.sort((a, b) => a.first - b.first || a.rank - b.rank);
  const contributions = productionContributionBatch(world);
  const produced = {};
  let batches = 0n;
  try {
    for (const { facility, repeats, lastStart } of pending) {
      const finished = facility.batch;
      facility.batch = null;
      // Restart with the same rules as normal play; every repeat yields the same snapshot amount.
      world.clockMs = lastStart;
      startFacility(world, kind, facility, undefined, wallAt + lastStart - clockMs);
      world.clockMs = clockMs;
      const index = slotIndices.get(facility);
      if (repeats === 0) {
        const count = completeProductionBatch(world, kind, index, finished, null, contributions, wallAt);
        addProduced(produced, finished.id, count);
      } else {
        const [firstExtra, repeatsExtra] = facilityCompletionBonuses(world, kind, index, finished, facility.batch, repeats);
        const firstCount = BigInt(finished.amount) + firstExtra;
        deposit(world, finished, contributions, wallAt, firstCount);
        recordProduction(world, kind, index, finished.id, firstCount);
        addProduced(produced, finished.id, firstCount);
        const count = BigInt(facility.batch.amount) * BigInt(repeats) + repeatsExtra;
        deposit(world, facility.batch, contributions, wallAt, count);
        recordProduction(world, kind, index, facility.batch.id, count);
        addProduced(produced, facility.batch.id, count);
      }
      batches += 1n + BigInt(repeats);
    }
  } finally {
    world.clockMs = clockMs;
    contributions.flush();
  }
  shiftSlots(facilities, durationMs);
  return { batches, produced };
}

// Event-by-event station run on the virtual timeline [clockMs, clockMs + durationMs].
// `apply` deposits through the normal production path; otherwise only inventory is tracked.
function runStations(world, kind, stations, durationMs, apply) {
  const clockMs = world.clockMs;
  const wallAt = world.wallAnchorMs;
  const target = clockMs + durationMs;
  const slotIndices = new Map(world.stations[kind].map((slot, index) => [slot, index]));
  const heap = [];
  const enqueue = (entry) => pushEvent(heap, entry);
  for (const station of stations) if (station.batch) enqueue(station);
  const restart = productionRestarter(world, stations, enqueue, {});
  const contributions = apply ? productionContributionBatch(world) : null;
  const timeline = [];
  const produced = {};
  let batches = 0n;
  let stallAt = null;
  try {
    restart([], [], wallAt);
    if (!heap.length) stallAt = 0;
    while (stallAt === null && heap[0].batch.end <= target) {
      const eventAt = heap[0].batch.end;
      world.clockMs = eventAt;
      const completed = [];
      const depositedIds = new Set();
      let firstProduct = null;
      let firstStation = null;
      while (heap[0]?.batch.end === eventAt) {
        const entry = popEvent(heap);
        const { id } = entry.batch;
        const count = completeProductionBatch(world, kind, slotIndices.get(entry), entry.batch, depositedIds, contributions, wallAt);
        if (apply) {
          // Same tie-break as advanceWorld; the first order is timed from the real clock.
          if (recordOrderAcquisition(world, id) && world.orders.nextAttemptMs === null) {
            if (!firstStation || entry.order < firstStation.order ||
                (entry.order === firstStation.order && world.stations.P.indexOf(entry) < world.stations.P.indexOf(firstStation))) {
              firstProduct = id;
              firstStation = entry;
            }
          }
          addProduced(produced, id, count);
        }
        entry.batch = null;
        completed.push(entry);
      }
      batches += BigInt(completed.length);
      timeline.push(eventAt - clockMs, completed.length);
      if (firstProduct !== null) recordOrderProduction(world, firstProduct, clockMs);
      restart(completed, depositedIds, wallAt + eventAt - clockMs);
      if (!heap.length) stallAt = eventAt - clockMs;
    }
  } finally {
    world.clockMs = clockMs;
    contributions?.flush();
  }
  if (apply) shiftSlots(stations, durationMs);
  return { batches, produced, timeline, stallAt };
}

function countUntil(timeline, durationMs) {
  let total = 0n;
  for (let index = 0; index < timeline.length && timeline[index] <= durationMs; index += 2) total += BigInt(timeline[index + 1]);
  return total;
}

// Quote on a settled projection. Returns the public offer plus the station timeline for previews.
function quote(world, kind) {
  const stepDurationMs = capsuleStepDurationMs(world);
  const base = { kind, owned: owned(world), maximum: 0n, step: capsuleStep, perMinute: capsulesPerMinute,
    useLimit: capsuleUseLimit, minutes: 0, durationMs: 0, stepDurationMs, batches: 0n, available: false,
    stallMinutes: null, guardMinutes: null };
  if (!capsuleKinds.includes(kind)) return { offer: base, sim: null, timeline: null };
  const sim = projectProduction(world);
  settleProduction(sim);
  const station = stationKinds.has(kind);
  const slots = station ? sim.stations[kind] : sim.facilities[kind];
  // Usable only while the category has a batch in progress (spec 10.4).
  const available = slots.some((slot) => slot.recipe && slot.batch);
  const offer = { ...base, available };
  if (!available) return { offer, sim, timeline: null };
  let steps = Math.min(maximumSteps, Number(offer.owned / capsuleStep));
  let timeline = null;
  if (station) {
    offer.guardMinutes = guardSteps(sim, kind, stepDurationMs);
    steps = Math.min(steps, offer.guardMinutes);
    if (steps > 0) {
      const draft = projectProduction(sim);
      const run = runStations(draft, kind, ownStations(draft, kind), steps * stepDurationMs, false);
      timeline = run.timeline;
      if (run.stallAt !== null) {
        offer.stallMinutes = Math.floor(run.stallAt / stepDurationMs);
        steps = Math.min(steps, offer.stallMinutes);
      }
    }
  }
  if (steps <= 0) return { offer, sim, timeline };
  // Zero completed batches still advances progress, so it does not disable use.
  const durationMs = steps * stepDurationMs;
  const batches = station ? countUntil(timeline, durationMs) : facilityBatchCount(sim, kind, durationMs);
  return { offer: { ...offer, minutes: steps, durationMs, maximum: BigInt(steps) * capsuleStep, batches }, sim, timeline };
}

// The legacy minutes fields count 100-capsule steps; durationMs is the actual fast-forward time.
// offer.maximum = min(owned, 12,000, stall cutoff, computation guard) in whole steps; 0n disables use.
// The stall cutoff is the first moment no slot of a station category can keep running.
export function capsuleUseOffer(world, kind) {
  return quote(world, kind).offer;
}

const validAmount = (offer, capsules) => typeof capsules === 'bigint' && capsules > 0n &&
  capsules % capsuleStep === 0n && capsules <= offer.maximum;

export function previewCapsuleUse(world, kind, capsules) {
  const { offer, sim, timeline } = quote(world, kind);
  const valid = validAmount(offer, capsules);
  const minutes = typeof capsules === 'bigint' && capsules > 0n ? Number(capsules / capsuleStep) : 0;
  const { stepDurationMs } = offer;
  const durationMs = minutes * stepDurationMs;
  const batches = !valid ? 0n : stationKinds.has(kind)
    ? countUntil(timeline, durationMs) : facilityBatchCount(sim, kind, durationMs);
  return { kind, capsules, minutes, durationMs, stepDurationMs, batches, valid };
}

// Called inside an action transaction; the caller settles task rewards in the same commit.
export function useCapsules(world, kind, capsules, expectedDurationMs) {
  if (typeof capsules !== 'bigint' || !capsuleKinds.includes(kind)) return false;
  const offer = capsuleUseOffer(world, kind);
  if (!validAmount(offer, capsules)) return false;
  const minutes = Number(capsules / capsuleStep);
  const durationMs = minutes * offer.stepDurationMs;
  if (expectedDurationMs !== undefined && expectedDurationMs !== durationMs) return false;
  settleProduction(world);
  world.capsules = owned(world) - capsules;
  const { batches, produced } = stationKinds.has(kind)
    ? runStations(world, kind, ownStations(world, kind), durationMs, true)
    : advanceFacilities(world, kind, world.facilities[kind], durationMs);
  recordCapsulesSpent(world, capsules);
  return { kind, capsules, minutes, durationMs, batches, produced };
}

export function advanceSingleProductionSlot(world, target, durationMs) {
  const { slotKind, index, itemId } = target ?? {};
  if (!capsuleKinds.includes(slotKind) || !Number.isInteger(index) || index < 0 ||
      !Number.isSafeInteger(durationMs) || durationMs <= 0 ||
      !Number.isSafeInteger(world.clockMs + durationMs)) return false;
  const station = stationKinds.has(slotKind);
  const slot = (station ? world.stations : world.facilities)[slotKind][index];
  if (!slot?.recipe || !slot.batch || slot.batch.id !== itemId) return false;
  const { batches, produced } = station
    ? runStations(world, slotKind, [slot], durationMs, true)
    : advanceFacilities(world, slotKind, [slot], durationMs);
  return { batches, produced };
}

const facilityKinds = new Set(['C', 'L', 'F', 'M']);
const ceilDiv = (numerator: bigint, denominator: bigint) => (numerator + denominator - 1n) / denominator;

const orderChainCache = new Map<string, string[]>();

// Items reachable from `root` through recipe inputs, consumers before their inputs.
function orderTopologicalChain(root: string): string[] {
  let cached = orderChainCache.get(root);
  if (cached) return cached;
  const order: string[] = [];
  const done = new Set<string>();
  const visiting = new Set<string>();
  const visit = (id: string) => {
    if (done.has(id) || visiting.has(id) || !Object.hasOwn(catalog.items, id)) return;
    visiting.add(id);
    for (const input of Object.keys(catalog.items[id].inputs ?? {})) visit(input);
    visiting.delete(id);
    done.add(id);
    order.push(id);
  };
  visit(root);
  cached = order.reverse();
  orderChainCache.set(root, cached);
  return cached;
}

type FacilityLevelCache = {
  ref: any[];
  levels: any[];
  groups: Array<[bigint, bigint]>;
};

type StationLevelCache = {
  ref: any[];
  levels: any[];
  totalMultiplier: bigint;
};

type WorldOrderQuoteCache = {
  unlockedRef: any[] | null;
  unlockedLen: number;
  unlockedFirst: any;
  unlockedLast: any;
  unlockedSet: Set<string>;
  facilities: Record<string, FacilityLevelCache>;
  stations: Record<string, StationLevelCache>;
};

const worldQuoteCache = new WeakMap<object, WorldOrderQuoteCache>();

function getWorldQuoteCache(world): WorldOrderQuoteCache {
  let cache = worldQuoteCache.get(world);
  if (!cache) {
    cache = {
      unlockedRef: null,
      unlockedLen: -1,
      unlockedFirst: undefined,
      unlockedLast: undefined,
      unlockedSet: new Set(),
      facilities: {},
      stations: {},
    };
    worldQuoteCache.set(world, cache);
  }
  return cache;
}

function cachedUnlocked(world, cache: WorldOrderQuoteCache): Set<string> {
  const list = world.unlocked ?? [];
  const len = list.length;
  const first = len > 0 ? list[0] : undefined;
  const last = len > 0 ? list[len - 1] : undefined;
  if (cache.unlockedRef !== list || cache.unlockedLen !== len ||
      cache.unlockedFirst !== first || cache.unlockedLast !== last) {
    cache.unlockedRef = list;
    cache.unlockedLen = len;
    cache.unlockedFirst = first;
    cache.unlockedLast = last;
    cache.unlockedSet = new Set(list);
  }
  return cache.unlockedSet;
}

function levelsMatch(slots: any[], cachedLevels: any[]): boolean {
  if (slots.length !== cachedLevels.length) return false;
  for (let i = 0; i < slots.length; i += 1) {
    if ((slots[i]?.level ?? '1') !== cachedLevels[i]) return false;
  }
  return true;
}

function kindBatchOutput(world, cache: WorldOrderQuoteCache, kind: string, def): bigint {
  const base = BigInt(def.output);
  if (facilityKinds.has(kind)) {
    const slots = world.facilities?.[kind] ?? [];
    let entry = cache.facilities[kind];
    if (!entry || entry.ref !== slots || !levelsMatch(slots, entry.levels)) {
      const levels = new Array(slots.length);
      const counts = new Map<string, bigint>();
      for (let i = 0; i < slots.length; i += 1) {
        const level = slots[i]?.level ?? '1';
        levels[i] = level;
        const key = String(level);
        counts.set(key, (counts.get(key) ?? 0n) + 1n);
      }
      const groups: Array<[bigint, bigint]> = [];
      for (const [level, count] of counts) {
        groups.push([stationMultiplier(level), count]);
      }
      entry = { ref: slots, levels, groups };
      cache.facilities[kind] = entry;
    }
    if (!entry.groups.length) return 0n;
    const yieldBasis = BigInt(facilityYieldBasis(world, kind));
    let total = 0n;
    for (const [mult, count] of entry.groups) {
      total += (base * mult * yieldBasis / 10000n) * count;
    }
    return total;
  }
  const slots = world.stations?.[kind] ?? [];
  let entry = cache.stations[kind];
  if (!entry || entry.ref !== slots || !levelsMatch(slots, entry.levels)) {
    const levels = new Array(slots.length);
    let totalMultiplier = 0n;
    for (let i = 0; i < slots.length; i += 1) {
      const level = slots[i]?.level ?? '1';
      levels[i] = level;
      totalMultiplier += stationMultiplier(level);
    }
    entry = { ref: slots, levels, totalMultiplier };
    cache.stations[kind] = entry;
  }
  return base * entry.totalMultiplier;
}

export type OrderCapsuleQuote = {
  status: 'ok' | 'ready' | 'blocked';
  reason?: 'notFound' | 'budget' | 'locked' | 'missingFacility';
  item?: string;
  kind?: string;
  gap: bigint;
  totalMs: bigint;
  capsules: bigint;
  affordable: boolean;
  plan?: { items: string[]; produce: Map<string, bigint> };
};

export function orderCapsuleQuote(world, orderOrId): OrderCapsuleQuote {
  const order = typeof orderOrId === 'string'
    ? world.orders?.active?.find((entry) => entry.id === orderOrId)
    : orderOrId;
  if (!order || typeof order.item !== 'string' || !Object.hasOwn(catalog.items, order.item)) {
    return { status: 'blocked', reason: 'notFound', gap: 0n, totalMs: 0n, capsules: 0n, affordable: false };
  }
  if (order.status === 'offered' && order.type === 'high' &&
      order.hours > highBudgetHours(world) - (world.orders?.acceptedHours ?? 0)) {
    return { status: 'blocked', reason: 'budget', gap: 0n, totalMs: 0n, capsules: 0n, affordable: false };
  }
  const freeStock = (world.inventory?.[order.item] ?? 0n) - activeMerchantHoldQuantity(world, order.item);
  const deliverable = freeStock > 0n ? freeStock : 0n;
  const count = BigInt(order.count);
  const gap = count > deliverable ? count - deliverable : 0n;
  if (gap === 0n) {
    return { status: 'ready', gap: 0n, totalMs: 0n, capsules: 0n, affordable: true };
  }
  const items = orderTopologicalChain(order.item);
  const produce = new Map<string, bigint>([[order.item, gap]]);
  for (const id of items) {
    const wanted = produce.get(id) ?? 0n;
    if (wanted <= 0n) continue;
    const def = catalog.items[id];
    const output = BigInt(def.output);
    for (const [input, amount] of Object.entries(def.inputs ?? {}) as [string, any][]) {
      produce.set(input, (produce.get(input) ?? 0n) + ceilDiv(wanted * BigInt(amount), output));
    }
  }
  const cache = getWorldQuoteCache(world);
  const unlocked = cachedUnlocked(world, cache);
  let totalMs = 0n;
  for (const id of items) {
    const wanted = produce.get(id) ?? 0n;
    if (wanted <= 0n) continue;
    if (!unlocked.has(id)) {
      return { status: 'blocked', reason: 'locked', item: id, gap, totalMs: 0n, capsules: 0n, affordable: false };
    }
    const def = catalog.items[id];
    const kind = facilityKinds.has(def.kind) ? def.kind : def.kind[0];
    const totalBatchOutput = kindBatchOutput(world, cache, kind, def);
    const duration = BigInt(productionDurationMs(world, id) ?? 0);
    if (totalBatchOutput <= 0n || duration <= 0n) {
      return { status: 'blocked', reason: 'missingFacility', kind, gap, totalMs: 0n, capsules: 0n, affordable: false };
    }
    totalMs += ceilDiv(wanted * duration, totalBatchOutput);
  }
  const stepMs = BigInt(capsuleStepDurationMs(world));
  const steps = ceilDiv(totalMs, stepMs);
  const capsules = steps * capsuleStep;
  const affordable = owned(world) >= capsules;
  return { status: 'ok', gap, totalMs, capsules, affordable, plan: { items, produce } };
}

function matchesExpectedOrderReward(world, order, expectedReward) {
  if (expectedReward === undefined) return true;
  if (typeof expectedReward === 'bigint') return orderSelectedReward(world, order) === expectedReward;
  if (expectedReward && typeof expectedReward === 'object') {
    const rewards = orderDeliveryRewards(world, order);
    return rewards.research === expectedReward.research && rewards.shells === expectedReward.shells;
  }
  return false;
}

export function accelerateOrder(world, id, confirmedCapsules?, expectedReward?) {
  settleProduction(world);
  const order = world.orders?.active?.find((entry) => entry.id === id);
  if (!order || (order.status !== 'offered' && order.status !== 'locked')) return false;
  if (!matchesExpectedOrderReward(world, order, expectedReward)) return false;
  const quote = orderCapsuleQuote(world, order);
  if (quote.status === 'blocked') return false;
  const cost = quote.status === 'ready' ? 0n : quote.capsules;
  if (confirmedCapsules !== undefined && (typeof confirmedCapsules !== 'bigint' || cost > confirmedCapsules)) {
    return false;
  }
  if (owned(world) < cost) return false;
  if (quote.status === 'ok' && quote.plan) {
    const wallAt = world.wallAnchorMs;
    const contributions = productionContributionBatch(world);
    try {
      const { items, produce } = quote.plan;
      for (let index = items.length - 1; index >= 0; index -= 1) {
        const itemId = items[index];
        const wanted = produce.get(itemId) ?? 0n;
        if (wanted <= 0n) continue;
        const def = catalog.items[itemId];
        const output = BigInt(def.output);
        for (const [input, amount] of Object.entries(def.inputs ?? {}) as [string, any][]) {
          const needed = ceilDiv(wanted * BigInt(amount), output);
          world.inventory[input] = (world.inventory[input] ?? 0n) - needed;
        }
        deposit(world, { id: itemId }, contributions, wallAt, wanted);
      }
    } finally {
      contributions.flush();
    }
  }
  if (cost > 0n) {
    world.capsules = owned(world) - cost;
    recordCapsulesSpent(world, cost);
  }
  if ((world.orders.capacity[order.item] ?? 0n) <= 0n) {
    raiseOrderCapacity(world, [{ id: order.item, produced: baseHourlyOutput(order.item) }]);
  }
  const delivered = order.status === 'offered'
    ? acceptOrder(world, order.id) && deliverOrder(world, order.id, expectedReward)
    : deliverLockedOrder(world, order.id, expectedReward);
  if (!delivered) return false;
  if (world.orders.nextAttemptMs === null) {
    recordOrderProduction(world, order.item, world.clockMs);
  }
  return { capsulesUsed: cost, gap: quote.gap };
}
