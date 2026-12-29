import catalog from '../content/game-data.json' with { type: 'json' };
import { accountRandom } from './account-random.ts';
import { appraisalMultiplierBasisPoints, delegationMilliseconds, discount, facilityYieldBasis, rate, unitPrice } from './advancement.ts';
import { coinScale } from './coin-scale.ts';
import { newCommerce, resetCommerceRun, settleCommerceElapsed } from './commerce.ts';
import { resetMahjongRun } from './mahjong/save.ts';
import { resetBoardGameRun } from './boardgame/save.ts';
import { achievementStatKeys, recordAchievementStat, recordDailyEvent } from './daily-task-pool.ts';
import { synchronizeDailyTasks } from './daily-tasks.ts';
import { countDecorations } from './decoration-economy.ts';
import { newEntertainmentBusiness, settleEntertainmentElapsed } from './entertainment-business.ts';
import { deferEstateSurprise, newEstateSurprise } from './estate-surprise.ts';
import { expeditionStatus, newExpedition, resetExpeditionRun, synchronizeExpedition } from './expedition.ts';
import { localCalendarDay, marketRate, marketUnitPrice, synchronizeMarket } from './market.ts';
import { newManorProfile, updateManorProfile } from './manor-profile.ts';
import { managerPassiveLevel, newManagers, resetManagerRun, synchronizeManagerCalendar } from './managers.ts';
import {
  newMerchant, recordMerchantProduction, recordMerchantSales, reserveMerchantSale, resetMerchantRun, synchronizeMerchant,
} from './merchant.ts';
import {
  abandonOrder, activeMerchantHoldQuantity, attemptScheduledOrder, deliverOrder, isProduct, newOrders, orderItemTags, raiseOrderCapacity,
  recordOrderAcquisition, recordOrderProduction, resetOrderRun, synchronizeOrders,
} from './orders.ts';
import { activeGuideTask } from './objectives.ts';
import { emptyPlayGuides } from './play-guides.ts';
import { appendLines, lineBounds, lineTechKeys, resetProductionLines } from './production-lines.ts';
import { currentHarborLayout } from './harbor-land.ts';
import { parkDecorations } from './harbor-parks.ts';
import { recordProduction } from './production-notices.ts';
import { newPrestigeLedger, prestigeLedgerOffer, productionContributionBatch, settlePrestigeLedger } from './prestige-ledger.ts';

export { catalog, marketUnitPrice, unitPrice, updateManorProfile };
export const worldSchemaVersion = 3;
export const startingCoins = 600n * coinScale;

const facilityBuyBase = 600n * coinScale;
const facilityUpgradeBase = 300n * coinScale;
const facilityTypes = {
  C: { buy: 'cropBuy', upgrade: 'cropUpgrade' },
  L: { buy: 'livestockBuy', upgrade: 'livestockUpgrade' },
  F: { buy: 'fishBuy', upgrade: 'fishUpgrade' },
  M: { buy: 'miningBuy', upgrade: 'miningUpgrade' },
};
const facilityGrowth = 5n;
const stationTypes = {
  I: { base: 750n * coinScale },
  P: { base: 950n * coinScale },
};
const stationGrowth = 25n;

const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;

function asNatural(value) {
  if (typeof value === 'bigint') return value >= 0n ? value : null;
  if (typeof value === 'number') return Number.isSafeInteger(value) && value >= 0 ? BigInt(value) : null;
  if (typeof value === 'string' && /^(0|[1-9]\d*)$/.test(value)) return BigInt(value);
  return null;
}

function discounted(world, amount, key) {
  return ceilDiv(amount * BigInt(10000 - discount(world, key)), 10000n);
}

function geometric(base, growth, bought) {
  return base * growth ** BigInt(bought);
}

// Cumulative upgrade weight S'(k) = k(k+1)(2k+1)/6 + floor(k^6/24000) for k = level - 1.
function upgradeWeight(level) {
  const k = level - 1n;
  return k * (k + 1n) * (2n * k + 1n) / 6n + k ** 6n / 24000n;
}

function facilityUpgradeTotal(world, type, level) {
  return discounted(world, facilityUpgradeBase * upgradeWeight(level), type.upgrade);
}

function multiplyFacilityYield(base, yieldBasis, level) {
  return base * stationMultiplier(level) * BigInt(yieldBasis) / 10000n;
}

const catalogOutput = (id) => Object.hasOwn(catalog.items, id) ? BigInt(catalog.items[id].output) : null;

export function facilitySnapshotOutput(batch, level) {
  return multiplyFacilityYield(BigInt(batch.yieldBase), batch.facilityYieldBasis, level);
}

function facilityOutput(world, kind, id, level) {
  const base = catalogOutput(id);
  return base === null ? null : multiplyFacilityYield(base, facilityYieldBasis(world, kind), level);
}

// Station upgrades are never discounted and take effect from the next batch.
function stationUpgradeTotal(type, level) {
  return type.base * upgradeWeight(level);
}

// Per-batch station multiplier W(L) = 1 + j + floor(j^2/64), j = L - 1; scales output and every input alike.
export function stationMultiplier(level) {
  const j = BigInt(level) - 1n;
  return 1n + j + j * j / 64n;
}

function stationOutput(id, level) {
  const base = catalogOutput(id);
  return base === null ? null : base * stationMultiplier(level);
}

// Resolve a step request into a positive count; 'max' finds the most affordable steps (at least one).
function upgradeSteps(world, steps, costFor) {
  if (steps !== 'max') return asNatural(steps);
  let lower = 0n;
  let upper = 1n;
  while (costFor(upper) <= world.coins) {
    lower = upper;
    upper *= 2n;
  }
  while (upper - lower > 1n) {
    const middle = (lower + upper) / 2n;
    if (costFor(middle) <= world.coins) lower = middle;
    else upper = middle;
  }
  return lower || 1n;
}

export function productionDurationMs(world, id, atMs?) {
  const item = catalog.items[id];
  return item ? Math.ceil(item.durationMs * 10000 / rate(world, id, atMs)) : null;
}

function greatestCommonDivisor(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

export function forecastHourlyProduction(world) {
  const totals = new Map();
  const addRate = (id, duration, produced, consumed) => {
    const total = totals.get(id) ?? { duration: 1n, produced: 0n, consumed: 0n };
    // Keep an exact common denominator until all lines have been counted.
    const divisor = greatestCommonDivisor(total.duration, duration);
    const totalScale = duration / divisor;
    const batchScale = total.duration / divisor;
    totals.set(id, {
      duration: total.duration * totalScale,
      produced: total.produced * totalScale + produced * batchScale,
      consumed: total.consumed * totalScale + consumed * batchScale,
    });
  };

  for (const [kind, facilities] of Object.entries(world.facilities) as [string, any][]) {
    for (const { recipe, level } of facilities) {
      if (!recipe) continue;
      const duration = BigInt(productionDurationMs(world, recipe));
      addRate(recipe, duration, facilityOutput(world, kind, recipe, BigInt(level)), 0n);
    }
  }
  for (const { recipe, level = '1' } of (Object.values(world.stations) as any[]).flat()) {
    if (!recipe) continue;
    const item = catalog.items[recipe];
    const duration = BigInt(productionDurationMs(world, recipe));
    const scale = stationMultiplier(level);
    addRate(recipe, duration, stationOutput(recipe, level), 0n);
    for (const [id, amount] of Object.entries(item.inputs ?? {}) as [string, any][]) {
      addRate(id, duration, 0n, BigInt(amount) * scale);
    }
  }

  const roundHourlyHundredths = (amount, duration) => (amount * 360_000_000n + duration / 2n) / duration;
  return Array.from(totals, ([id, total]) => {
    const produced = roundHourlyHundredths(total.produced, total.duration);
    const consumed = roundHourlyHundredths(total.consumed, total.duration);
    return { id, produced, consumed, net: produced - consumed };
  });
}

// Standard completion time: every refining station (world.stations.P) switched to the order's product at
// full speed, whatever it currently makes and whether the product was researched; inputs not counted.
// P sums each station's hourly output in hundredths, rounded like forecastHourlyProduction;
// ceil(count × 100 × 3,600,000 / P) ms, null when P is 0.
export function orderStandardTime(world, order) {
  const duration = BigInt(productionDurationMs(world, order.item) ?? 0);
  if (duration <= 0n) return null;
  let produced = 0n;
  for (const { level = '1' } of world.stations.P ?? []) {
    const amount = stationOutput(order.item, level) ?? 0n;
    produced += (amount * 360_000_000n + duration / 2n) / duration;
  }
  if (produced <= 0n) return null;
  const count = BigInt(order.count);
  return Number((count * 100n * 3_600_000n + produced - 1n) / produced);
}

const utilizationScale = 1_000_000n;
// Allocation rates are items per hour x 10^12, floored per line; ample next to the 10^-6 utilization quantum.
const allocationRateScale = 3_600_000n * 10n ** 12n;
const allocationRate = (amount, duration) => amount * allocationRateScale / duration;
// Share of a full-speed request, rounded to the utilization quantum so per-line flooring of
// equal rational rates never reads as a shortage.
function shareOf(supplied, requested) {
  if (requested === 0n) return utilizationScale;
  const share = (supplied * utilizationScale + requested / 2n) / requested;
  return share < utilizationScale ? share : utilizationScale;
}
// Hundredths per hour of an amount that carries the utilization scale.
function utilizedHourlyHundredths(amount, duration) {
  const scaled = duration * utilizationScale;
  return (amount * 360_000_000n + scaled / 2n) / scaled;
}

// Real hourly output: facilities run at full speed; each station runs at the smallest share of its
// inputs. Every input counts as in stock for a station that has a batch running (end after the
// current clock), and an input also counts as in stock when availableToProduce covers one of the
// station's batches; otherwise the station receives upstream real output, handed out greedily in
// orderedStations order. Every station (in stock or not) draws its full-speed request from the
// upstream pool in that order and returns what its utilization leaves unused to later stations.
//
// Consecutive stations in orderedStations with the same recipe, level, priority and running state form
// one group, so every member has the same in-stock verdict for every input. Within such
// a run greedy allocation fills members one after another, so member k's share of every input is the
// same non-decreasing function clamp(t - (k - 1), 0, 1) of that input's total share t; since min and a
// non-decreasing function commute, the members' utilizations sum to min(min_i t_i, n): exactly the
// group's utilization times n. Inputs used and handed on are therefore identical, and a member below
// 100% exists exactly when the group is below 100%. Non-adjacent stations are not merged, because an
// interleaved consumer of a shared input would then be served in a different order; a running and an
// idle station are not merged, because only the running one counts every input as in stock.
//
// Upstream output depends on utilizations, so passes repeat until utilizations no longer change. Pass
// k uses the output of pass k - 1 (stations start at zero). When no station's output feeds back into
// its own supply (through inputs or earlier consumers' leftovers), an item whose dependency chain spans
// j station products is exact from pass j + 1; such a chain is at most the number of distinct station
// recipes N, so N + 1 passes reach and confirm the fixed point. Feedback loops through shared inputs
// may oscillate; the cap bounds the work and the last pass is used.
export function actualHourlyProduction(world) {
  const lines = new Map();
  const arranged = new Set();
  const starved = new Set();
  const register = (id) => {
    if (!lines.has(id)) lines.set(id, { duration: 1n, produced: 0n, consumed: 0n });
  };
  // Exact accumulation as in forecastHourlyProduction, with amounts carrying the utilization scale.
  const addRate = (id, duration, produced, consumed) => {
    register(id);
    const total = lines.get(id);
    const divisor = greatestCommonDivisor(total.duration, duration);
    const totalScale = duration / divisor;
    const batchScale = total.duration / divisor;
    total.duration *= totalScale;
    total.produced = total.produced * totalScale + produced * batchScale;
    total.consumed = total.consumed * totalScale + consumed * batchScale;
  };

  const facilitySupply = new Map();
  for (const [kind, facilities] of Object.entries(world.facilities) as [string, any][]) {
    for (const { recipe, level } of facilities) {
      if (!recipe) continue;
      const durationMs = productionDurationMs(world, recipe);
      const output = facilityOutput(world, kind, recipe, BigInt(level));
      if (durationMs === null || output === null) continue;
      const duration = BigInt(durationMs);
      arranged.add(recipe);
      addRate(recipe, duration, output * utilizationScale, 0n);
      facilitySupply.set(recipe, (facilitySupply.get(recipe) ?? 0n) + allocationRate(output, duration));
    }
  }
  // Row order follows the saved station lists, as in forecastHourlyProduction.
  for (const { recipe } of (Object.values(world.stations) as any[]).flat()) {
    if (!recipe || !catalog.items[recipe]) continue;
    register(recipe);
    for (const id of Object.keys(catalog.items[recipe].inputs ?? {})) register(id);
  }

  const groups = [];
  for (const station of orderedStations(world)) {
    const { recipe } = station;
    if (!recipe || !catalog.items[recipe]) continue;
    const level = BigInt(station.level ?? '1');
    const priority = Boolean(station.priority);
    const running = Boolean(station.batch) && station.batch.end > world.clockMs;
    const last = groups.at(-1);
    if (last && last.recipe === recipe && last.level === level && last.priority === priority && last.running === running) {
      last.count += 1n;
      continue;
    }
    groups.push({ recipe, level, priority, running, count: 1n });
  }
  for (const group of groups) {
    group.duration = BigInt(productionDurationMs(world, group.recipe));
    group.output = group.count * stationOutput(group.recipe, group.level);
    group.supply = allocationRate(group.output, group.duration);
    group.inputs = stationRequirements(world, group.recipe, group.level).map(({ id, owned, needed }) => ({
      id, needed: group.count * needed, stocked: group.running || owned >= needed,
      request: allocationRate(group.count * needed, group.duration),
    }));
    arranged.add(group.recipe);
  }

  const runPass = (utilizations: bigint[]) => {
    const pools = new Map(facilitySupply);
    groups.forEach((group, index) => {
      pools.set(group.recipe, (pools.get(group.recipe) ?? 0n) + group.supply * utilizations[index] / utilizationScale);
    });
    const short = new Set();
    const next = groups.map((group) => {
      let utilization = utilizationScale;
      const grants = group.inputs.map((input) => {
        const pool = pools.get(input.id) ?? 0n;
        const granted = pool < input.request ? pool : input.request;
        const share = shareOf(granted, input.request);
        if (!input.stocked && share < utilizationScale) short.add(input.id);
        const supplied = input.stocked ? utilizationScale : share;
        if (supplied < utilization) utilization = supplied;
        return granted;
      });
      group.inputs.forEach((input, index) => {
        const used = input.request * utilization / utilizationScale;
        pools.set(input.id, (pools.get(input.id) ?? 0n) - (used < grants[index] ? used : grants[index]));
      });
      return utilization;
    });
    return { next, short };
  };

  let utilizations = groups.map(() => 0n);
  let short = new Set();
  const passLimit = new Set(groups.map(({ recipe }) => recipe)).size + 1;
  for (let pass = 0; pass < passLimit; pass += 1) {
    const result = runPass(utilizations);
    const settled = result.next.every((utilization, index) => utilization === utilizations[index]);
    utilizations = result.next;
    short = result.short;
    if (settled) break;
  }

  groups.forEach((group, index) => {
    const utilization = utilizations[index];
    if (utilization < utilizationScale) starved.add(group.recipe);
    addRate(group.recipe, group.duration, group.output * utilization, 0n);
    for (const input of group.inputs) addRate(input.id, group.duration, 0n, input.needed * utilization);
  });

  return Array.from(lines, ([id, total]) => {
    const produced = utilizedHourlyHundredths(total.produced, total.duration);
    const consumed = utilizedHourlyHundredths(total.consumed, total.duration);
    return { id, produced, consumed, net: produced - consumed,
      arranged: arranged.has(id), starved: starved.has(id), short: short.has(id) };
  });
}

// True when no product's recorded peak can rise: each already covers the output of all its lines at full
// speed. actualHourlyProduction uses at most utilizationScale for every line and one duration per item, so
// its produced amount never exceeds the sum below, and both round through the same non-decreasing function.
// Products without a line produce 0 there and raise nothing.
function orderCapacityAtFullSpeed(world) {
  const outputs = new Map<string, bigint>();
  const add = (id, output) => outputs.set(id, (outputs.get(id) ?? 0n) + output);
  for (const [kind, facilities] of Object.entries(world.facilities) as [string, any][]) {
    for (const { recipe, level } of facilities) {
      if (isProduct(recipe)) add(recipe, facilityOutput(world, kind, recipe, BigInt(level)));
    }
  }
  for (const stations of Object.values(world.stations) as any[]) {
    for (const { recipe, level } of stations) {
      if (isProduct(recipe)) add(recipe, stationOutput(recipe, level ?? '1'));
    }
  }
  for (const [id, output] of outputs) {
    const full = utilizedHourlyHundredths(output * utilizationScale, BigInt(productionDurationMs(world, id)));
    if (full > (world.orders.capacity[id] ?? 0n)) return false;
  }
  return true;
}

// Order sizes cap at the products' peak real output this run (order spec). Call after any action that
// may change arrangements, levels, technology or stock, once on load before offline settlement, and at
// the end of an advance that completed at least one batch.
export function recordOrderCapacity(world) {
  if (orderCapacityAtFullSpeed(world)) return false;
  return raiseOrderCapacity(world, actualHourlyProduction(world));
}

function makeBatch(world, id, amount, wallAt) {
  return { id, amount: String(amount), start: world.clockMs, end: world.clockMs + productionDurationMs(world, id, wallAt) };
}

export function newWorld(now = 0, accountSeed = now.toString(16).padStart(32, '0')) {
  const day = localCalendarDay(now);
  const decorations = parkDecorations();
  const world = {
    schemaVersion: worldSchemaVersion, harborLayout: currentHarborLayout, revision: 0, clockMs: 0, wallAnchorMs: now, coins: startingCoins,
    decorations, decorationSequence: 0, decorationShells: 0n, decorationOwned: countDecorations(decorations),
    houseInteriors: {}, furnitureOwned: {}, furnitureSequence: 0, houseFloorsUnlocked: [], houseWallsUnlocked: [], houseDoorsUnlocked: [],
    inventory: {}, reserves: {}, unlocked: [...catalog.initial], quality: {}, tech: {},
    researchPoints: 0n, basicResearchPoints: 0n,
    accountSeed, qualityDraws: 0n, market: null, newItemBoosts: {}, merchant: newMerchant(day), expedition: newExpedition(day),
    managers: newManagers(day), orders: newOrders(day), commerce: newCommerce(),
    entertainmentBusiness: newEntertainmentBusiness(), productionValue: 0n, completedRuns: 0, farmSaleHistory: [],
    capsules: 0n, pendingTaskCapsules: 0n, challengeCapsuleItems: [],
    estateSurprise: newEstateSurprise(day),
    achievementStats: Object.fromEntries(achievementStatKeys.map((key) => [key, 0n])),
    achievementTimes: {},
    dailyTasks: { day: null, tasks: [], bonusRewarded: false },
    // New farms start after the research draw update and get no catch-up basic research points.
    researchDrawGrant: true,
    // New farms start with the five research manuals already merged into recipe notes.
    researchManualsMerged: true,
    ...newPrestigeLedger(),
    stats: { produced: {}, sold: 0n, plots: 0n, revenue: 0n, warehouseRevenue: 0n, lifetimeRevenue: 0n,
      ordersCompleted: 0n, orderRevenue: 0n, lifetimeOrderRevenue: 0n,
      shopRevenue: 0n, lifetimeShopRevenue: 0n, boughtL: 0n, boughtF: 0n, boughtM: 0n },
    // Play guide choices are account-level: kept through farm sales (docs/tasks/2026-12-17-guided-play.md §8).
    playGuides: emptyPlayGuides(),
    manorProfile: newManorProfile(),
    taskRewards: [], legacyGuideCompleted: false, introPending: true, settings: { music: 0, sound: 0, pickerIconsOnly: false, giftAllMode: 'cap', giftAllEven: false,
      batchUpgradeEven: false, cardZoom: { C: 0, L: 0, F: 0, M: 0, I: 0, P: 0, warehouse: 0, orders: 0 } },
  };
  resetProductionLines(world);
  settleProduction(world);
  return world;
}

export function completeIntro(world) {
  if (world.introPending !== true) return false;
  world.introPending = false;
  deferEstateSurprise(world);
  return true;
}

export const quantity = (world, id): bigint => world.inventory[id] ?? 0n;

export function availableToProduce(world, id) {
  const available = quantity(world, id) - (world.reserves[id] ?? 0n) - activeMerchantHoldQuantity(world, id);
  return available > 0n ? available : 0n;
}

// Running lines of `id`: the batch in progress pays its locked amount at `end`, then one batch at the
// current level arrives every current period (later inputs are not checked).
function runningOrderLines(world, id) {
  const lines = [];
  const period = productionDurationMs(world, id);
  const add = (batch, each) => {
    if (!batch || !(batch.end > world.clockMs)) return;
    lines.push({
      end: BigInt(batch.end), first: BigInt(batch.amount),
      period: period > 0 ? BigInt(period) : 0n, each: period > 0 && each > 0n ? each : 0n,
    });
  };
  for (const [kind, facilities] of Object.entries(world.facilities) as [string, any][]) {
    for (const { recipe, level, batch } of facilities) {
      if (recipe === id) add(batch, facilityOutput(world, kind, id, BigInt(level)) ?? 0n);
    }
  }
  for (const { recipe, level = '1', batch } of (Object.values(world.stations) as any[]).flat()) {
    if (recipe === id) add(batch, stationOutput(id, level) ?? 0n);
  }
  return lines;
}

const lineArrivals = (line, t) => t < line.end ? 0n
  : line.first + (line.each > 0n ? (t - line.end) / line.period * line.each : 0n);

// Earliest time one line alone delivers `need`, or null when it never does.
function lineAloneTime(line, need) {
  if (line.first >= need) return line.end;
  if (line.each === 0n) return null;
  return line.end + ceilDiv(need - line.first, line.each) * line.period;
}

// Estimated completion of an order from stock less the merchant hold plus running lines (order ETA spec).
export function orderCompletion(world, order) {
  const count = BigInt(order.count);
  const available = quantity(world, order.item) - activeMerchantHoldQuantity(world, order.item);
  if (available >= count) return { status: 'ready' };
  if (!world.unlocked.includes(order.item)) return { status: 'unknown' };
  const lines = runningOrderLines(world, order.item);
  const need = count - available;
  let high = null;
  for (const line of lines) {
    const time = lineAloneTime(line, need);
    if (time !== null && (high === null || time < high)) high = time;
  }
  if (high === null) return { status: 'unknown' };
  // Totals are a non-decreasing step function of integer t that rises only at integer arrival times,
  // so the least integer t reaching `need` is itself an arrival time.
  let low = lines.reduce((least, line) => line.end < least ? line.end : least, high) - 1n;
  const total = (t) => lines.reduce((sum, line) => sum + lineArrivals(line, t), 0n);
  while (high - low > 1n) {
    const middle = (low + high) / 2n;
    if (total(middle) >= need) high = middle;
    else low = middle;
  }
  const atMs = Number(high);
  return Number.isSafeInteger(atMs) && BigInt(atMs) === high ? { status: 'scheduled', atMs } : { status: 'unknown' };
}

// A station at level L consumes every recipe input x W(L) per batch (see stationMultiplier).
export function stationRequirements(world, id, level = 1n) {
  const scale = stationMultiplier(level);
  return Object.entries(catalog.items[id]?.inputs ?? {}).map(([key, amount]: [string, any]) => ({
    id: key, owned: availableToProduce(world, key), needed: BigInt(amount) * scale,
  }));
}

// Start order of workshop and studio stations: manual priority first, then stations whose recipe is
// an accepted order's product or one of its upstream materials, then the rest. Within each tier,
// stations follow the order in which they joined this run, including starting stations, coin purchases
// and technology grants. The order tier follows the current locked orders and is not saved.
export function orderedStations(world) {
  const { products, materials } = orderItemTags(world);
  const tier = (station) => station.priority ? 0
    : products.has(station.recipe) || materials.has(station.recipe) ? 1 : 2;
  const stations = [...world.stations.I, ...world.stations.P].map((station) => ({ station, tier: tier(station) }));
  stations.sort((a, b) => a.tier - b.tier || a.station.order - b.station.order);
  return stations.map(({ station }) => station);
}

// Caller guarantees the facility is idle and has a recipe.
export function startFacility(world, kind, facility, onStart, wallAt = world.wallAnchorMs) {
  const base = catalogOutput(facility.recipe);
  const yieldBasis = facilityYieldBasis(world, kind);
  const count = multiplyFacilityYield(base, yieldBasis, facility.level);
  facility.batch = { ...makeBatch(world, facility.recipe, count, wallAt), yieldBase: String(base), facilityYieldBasis: yieldBasis };
  if (kind === 'C' && (!facility.planting || facility.planting.id !== facility.batch.id)) {
    facility.planting = {
      id: facility.batch.id, start: facility.batch.start,
      duration: facility.batch.end - facility.batch.start,
    };
  }
  if (kind === 'M' && (!facility.mining || facility.mining.id !== facility.batch.id)) {
    facility.mining = { id: facility.batch.id, startedAt: facility.batch.start,
      durationMs: facility.batch.end - facility.batch.start };
  }
  onStart?.(facility);
}

// Caller guarantees the station is idle and has a recipe; returns false (no mutation) when short of inputs.
function startStation(world, station, onStart, wallAt) {
  const level = station.level;
  const materials = stationRequirements(world, station.recipe, level);
  if (materials.some(({ owned, needed }) => owned < needed)) return false;
  const inputs = {};
  for (const { id, needed } of materials) {
    world.inventory[id] = quantity(world, id) - needed;
    inputs[id] = needed;
  }
  station.batch = { ...makeBatch(world, station.recipe, stationOutput(station.recipe, level), wallAt), inputs };
  onStart?.(station);
  return true;
}

// `facilityGroups` defaults to every facility; a capsule fast-forward passes only its own slots.
function startProduction(world, stations, onStart?, facilityGroups = world.facilities, wallAt = world.wallAnchorMs) {
  for (const [kind, facilities] of Object.entries(facilityGroups) as [string, any][]) {
    for (const facility of facilities) {
      if (facility.batch || !facility.recipe) continue;
      startFacility(world, kind, facility, onStart, wallAt);
    }
  }
  for (const station of stations) {
    if (station.batch || !station.recipe) continue;
    startStation(world, station, onStart, wallAt);
  }
}

// Incremental restarts for advanceWorld. Must start exactly what a full startProduction scan would,
// in the same order: after one full scan, the only idle facilities with a recipe are those just
// completed, and an idle station that failed its input check can only pass again once one of its
// input IDs has been deposited (between scans inventory otherwise only decreases; reserves,
// merchant holds, levels and recipes are fixed during an advance).
export function productionRestarter(world, stations, onStart, facilityGroups = world.facilities) {
  const facilityKinds = new Map();
  let facilityCount = 0;
  for (const [kind, facilities] of Object.entries(facilityGroups) as [string, any][]) {
    for (const facility of facilities) facilityKinds.set(facility, { kind, rank: facilityCount++ });
  }
  const stationRanks = new Map<any, number>(stations.map((station, rank) => [station, rank]));
  // Aliased entries (one object at two positions) cannot be ranked uniquely; keep the full scan.
  const distinct = facilityKinds.size === facilityCount && stationRanks.size === stations.length &&
    !stations.some((station) => facilityKinds.has(station));
  const waiting = new Map();
  const inputIds = (station) => Object.keys(catalog.items[station.recipe]?.inputs ?? {});
  const block = (station) => {
    for (const id of inputIds(station)) {
      let set = waiting.get(id);
      if (!set) waiting.set(id, set = new Set());
      set.add(station);
    }
  };
  const unblock = (station) => {
    for (const id of inputIds(station)) waiting.get(id)?.delete(station);
  };
  let scanned = false;

  return (completed, depositedIds, wallAt = world.wallAnchorMs) => {
    if (!distinct || !scanned) {
      startProduction(world, stations, onStart, facilityGroups, wallAt);
      if (!distinct) return;
      scanned = true;
      waiting.clear();
      for (const station of stations) if (!station.batch && station.recipe) block(station);
      return;
    }
    const facilities = [];
    const ready = new Set<any>();
    for (const entry of completed) {
      if (entry.batch || !entry.recipe) continue;
      if (facilityKinds.has(entry)) facilities.push(entry);
      else ready.add(entry);
    }
    for (const id of depositedIds) {
      for (const station of waiting.get(id) ?? []) ready.add(station);
    }
    facilities.sort((a, b) => facilityKinds.get(a).rank - facilityKinds.get(b).rank);
    for (const facility of facilities) startFacility(world, facilityKinds.get(facility).kind, facility, onStart, wallAt);
    const candidates = [...ready].sort((a, b) => stationRanks.get(a) - stationRanks.get(b));
    for (const station of candidates) {
      unblock(station);
      if (station.batch || !station.recipe) continue;
      if (!startStation(world, station, onStart, wallAt)) block(station);
    }
  };
}

export function settleProduction(world) {
  startProduction(world, orderedStations(world));
}

const productionPassives = {
  C: { role: 'field', scope: 'passive-field', chancePerLevel: 200 },
  F: { role: 'fish', scope: 'passive-fish', chancePerLevel: 100 },
  I: { role: 'processing', scope: 'passive-proc', chancePerLevel: 150 },
  P: { role: 'refining', scope: 'passive-ref', chancePerLevel: 150 },
};

const passiveChanceScale = 10_000n;
const passiveExtraAmount = (kind, count) => kind === 'F' ? count : ceilDiv(count, 2n);
const productionPassiveRoll = (world, scope, slotIndex, at) =>
  accountRandom(world.accountSeed, `${scope}:${slotIndex}`, BigInt(at));

export function completeProductionBatch(world, kind, slotIndex, batch, depositedIds, contributions, wallAt) {
  const { id } = batch;
  let count = BigInt(batch.amount);
  const passive = productionPassives[kind];
  const chance = passive ? passive.chancePerLevel * managerPassiveLevel(world, passive.role) : 0;
  if (chance > 0 && productionPassiveRoll(world, passive.scope, slotIndex, batch.end)(passiveChanceScale) < BigInt(chance)) {
    if (kind === 'I') {
      for (const [inputId, amount] of Object.entries(batch.inputs ?? {}) as [string, any][]) {
        const refund = BigInt(amount) / 2n;
        if (refund === 0n) continue;
        world.inventory[inputId] = quantity(world, inputId) + refund;
        depositedIds?.add(inputId);
      }
    } else count += passiveExtraAmount(kind, count);
  }
  if (contributions) {
    deposit(world, batch, contributions, wallAt, count);
    recordProduction(world, kind, slotIndex, id, count);
  } else world.inventory[id] = quantity(world, id) + count;
  depositedIds?.add(id);
  return count;
}

// In a closed fast-forward, only the first batch may have a different locked amount.
export function facilityCompletionBonuses(world, kind, slotIndex, first, next, repeats) {
  const passive = productionPassives[kind];
  const chance = passive ? passive.chancePerLevel * managerPassiveLevel(world, passive.role) : 0;
  if (chance === 0) return [0n, 0n];
  const batches = 1n + BigInt(repeats);
  const totalChance = BigInt(chance) * batches;
  const remainder = totalChance % passiveChanceScale;
  const roll = productionPassiveRoll(world, `${passive.scope}-cap`, slotIndex, world.clockMs);
  const hits = totalChance / passiveChanceScale + (remainder > 0n && roll(passiveChanceScale) < remainder ? 1n : 0n);
  if (hits === 0n) return [0n, 0n];
  // Use the repeat amount for all hits when rounding gives the same bonus; otherwise assign
  // the first snapshot a proportional share of the selected batches in the same random stream.
  const firstExtra = passiveExtraAmount(kind, BigInt(first.amount));
  const nextExtra = passiveExtraAmount(kind, BigInt(next.amount));
  const firstHit = firstExtra === nextExtra || roll(batches) < hits ? 1n : 0n;
  return [firstHit * firstExtra, (hits - firstHit) * nextExtra];
}

export function deposit(world, batch, contributions, wallAt, count = BigInt(batch.amount)) {
  const { id } = batch;
  world.inventory[id] = quantity(world, id) + count;
  const value = count * unitPrice(world, id);
  // Within one advance the appraisal multiplier is fixed, so the credit is batched and flushed once.
  contributions.add(value, appraisalMultiplierBasisPoints(world));
  world.productionValue += value;
  world.stats.produced[id] = (world.stats.produced[id] ?? 0n) + count;
  if (!Object.hasOwn(world.merchant.produced, id)) {
    // Preserve the first eligible assortment even when several discoveries are settled in one catch-up.
    const day = localCalendarDay(wallAt);
    synchronizeManagerCalendar(world, day);
    recordMerchantProduction(world, id);
    // Open on the qualifying production event without advancing the merchant's calendar boundary.
    if (!world.merchant.batch) synchronizeMerchant(world, world.merchant.day);
    synchronizeManagerCalendar(world, day);
  }
}

export function pushEvent(heap, entry) {
  let index = heap.length;
  while (index > 0) {
    const parent = Math.floor((index - 1) / 2);
    if (heap[parent].batch.end <= entry.batch.end) break;
    heap[index] = heap[parent];
    index = parent;
  }
  heap[index] = entry;
}

export function popEvent(heap) {
  const result = heap[0];
  const tail = heap.pop();
  if (heap.length === 0) return result;
  let index = 0;
  while (index * 2 + 1 < heap.length) {
    let child = index * 2 + 1;
    if (child + 1 < heap.length && heap[child + 1].batch.end < heap[child].batch.end) child += 1;
    if (tail.batch.end <= heap[child].batch.end) break;
    heap[index] = heap[child];
    index = child;
  }
  heap[index] = tail;
  return result;
}

// Local dates can have 23 or 25 hours. Resolve the next day in the device's calendar.
function nextOrderMidnight(clockMs, wallMs) {
  const midnight = new Date(wallMs);
  const distance = midnight.setHours(24, 0, 0, 0) - wallMs;
  return distance > 0 ? clockMs + distance : Infinity;
}

export function advanceWorld(world, targetMs, {
  deferFinalStarts = false, wallStartMs = world.wallAnchorMs, orderWallStartMs = wallStartMs,
} = {}) {
  if (!Number.isSafeInteger(targetMs) || targetMs < world.clockMs) return;
  const startMs = world.clockMs;
  const stations = orderedStations(world);
  const heap = [];
  const enqueue = (entry) => pushEvent(heap, entry);
  const slotIdentities = new Map();
  // The saved lists are append-only within the run. The position identifies each slot's
  // random stream without storing a separate ID or depending on station scheduling order.
  for (const [kind, slots] of Object.entries({ ...world.facilities, ...world.stations }) as [string, any][]) {
    slots.forEach((slot, index) => slotIdentities.set(slot, { kind, index }));
  }
  for (const entry of [...Object.values(world.facilities).flat(), ...stations]) if (entry.batch) enqueue(entry);

  const restart = productionRestarter(world, stations, enqueue);
  if (heap[0]?.batch.end !== world.clockMs && (world.clockMs < targetMs || !deferFinalStarts)) {
    restart([], [], orderWallStartMs);
  }
  const contributions = productionContributionBatch(world);
  const startDay = localCalendarDay(orderWallStartMs);
  synchronizeOrders(world, startDay);
  synchronizeExpedition(world, startDay);
  let midnight = nextOrderMidnight(startMs, orderWallStartMs);
  let lastCommerceClock = startMs;
  let completedAny = false;
  try {
    while (true) {
      const eventAt = Math.min(heap[0]?.batch.end ?? Infinity, world.orders.nextAttemptMs ?? Infinity, midnight);
      if (eventAt > targetMs) break;
      world.clockMs = eventAt;
      const elapsed = eventAt - startMs;
      const eventWallAt = orderWallStartMs + elapsed;
      if (eventAt === midnight) {
        settleCommerceElapsed(world, eventAt - lastCommerceClock);
        settleEntertainmentElapsed(world, eventAt - lastCommerceClock);
        lastCommerceClock = eventAt;
        const day = localCalendarDay(eventWallAt);
        synchronizeMarket(world, day);
        synchronizeOrders(world, day);
        synchronizeExpedition(world, day);
        midnight = nextOrderMidnight(eventAt, eventWallAt);
      }
      // Keep the existing deposit/merchant and restart order. Only the first order's
      // item uses the permanent station position to break ties among finished goods.
      const completed = [];
      const depositedIds = new Set();
      let firstProduct = null;
      let firstStation = null;
      while (heap[0]?.batch.end === eventAt) {
        const entry = popEvent(heap);
        const { id } = entry.batch;
        const { kind, index } = slotIdentities.get(entry);
        completeProductionBatch(world, kind, index, entry.batch, depositedIds, contributions, wallStartMs + elapsed);
        if (recordOrderAcquisition(world, id) && world.orders.nextAttemptMs === null) {
          // Old saves can contain equal order numbers. The saved product-slot list breaks that tie.
          if (!firstStation || entry.order < firstStation.order ||
              (entry.order === firstStation.order && world.stations.P.indexOf(entry) < world.stations.P.indexOf(firstStation))) {
            firstProduct = id;
            firstStation = entry;
          }
        }
        entry.batch = null;
        completed.push(entry);
      }
      if (completed.length) completedAny = true;
      if (firstProduct !== null) recordOrderProduction(world, firstProduct, eventAt);
      else if (world.orders.nextAttemptMs === eventAt) attemptScheduledOrder(world, eventAt);
      if (completed.length && (eventAt !== targetMs || !deferFinalStarts)) restart(completed, depositedIds, eventWallAt);
    }
  } finally {
    contributions.flush();
  }
  world.clockMs = targetMs;
  settleCommerceElapsed(world, targetMs - lastCommerceClock);
  settleEntertainmentElapsed(world, targetMs - lastCommerceClock);
  // Completions change stock and so real output; record the peak once per advance after settlement.
  if (completedAny) recordOrderCapacity(world);
}

export function updateWorldWallTime(world, now) {
  if (!Number.isSafeInteger(now)) return 0;
  const elapsed = Math.max(0, Math.min(delegationMilliseconds(world), now - world.wallAnchorMs));
  const startMs = world.clockMs;
  const target = startMs + elapsed;
  const orderWallStartMs = Math.min(world.wallAnchorMs, now);
  // A page change during inactivity can end a hold partway through the offline interval.
  // Advance in two runs so the second run checks every waiting station under the released hold.
  const holdEndsAt = world.merchantHoldEndsAt;
  delete world.merchantHoldEndsAt;
  if (world.merchantHold && holdEndsAt !== undefined) {
    const untilRelease = Math.max(0, holdEndsAt - world.wallAnchorMs);
    advanceWorld(world, world.clockMs + Math.min(elapsed, untilRelease),
      { deferFinalStarts: untilRelease <= elapsed, orderWallStartMs });
    reserveMerchantSale(world, null);
  }
  const advanced = world.clockMs - startMs;
  advanceWorld(world, target, { wallStartMs: world.wallAnchorMs + advanced, orderWallStartMs: orderWallStartMs + advanced });
  world.wallAnchorMs = Math.max(world.wallAnchorMs, now);
  const held = world.merchantHold;
  synchronizeWorldCalendar(world, now);
  if (held && !world.merchantHold) settleProduction(world);
  return elapsed;
}

export function synchronizeWorldCalendar(world, wallMs) {
  const day = localCalendarDay(wallMs);
  synchronizeOrders(world, day);
  synchronizeExpedition(world, day);
  synchronizeMarket(world, day);
  synchronizeMerchant(world, day);
  synchronizeManagerCalendar(world, day);
  synchronizeDailyTasks(world, day);
}

export function facilityOffer(world, kind, index = null, steps = 1n) {
  if (!Object.hasOwn(facilityTypes, kind)) return null;
  const type = facilityTypes[kind];
  const facilities = world.facilities[kind];
  if (index === null) {
    const count = facilities.length;
    const { initial, limit } = lineBounds(world, kind);
    const atLimit = count >= limit;
    // Livestock, fish and mine sites need at least one unlocked variety of their kind before purchase.
    const varietyLocked = kind !== 'C' && !world.unlocked.some((id) => catalog.items[id]?.kind === kind);
    const base = geometric(facilityBuyBase, facilityGrowth, count - initial);
    const totalDiscount = discount(world, type.buy) + 100 * managerPassiveLevel(world, 'construction');
    const discountedCost = ceilDiv(base * BigInt(10000 - totalDiscount), 10000n);
    const cost = discountedCost > 1n ? discountedCost : 1n;
    return { cost, count, limit, atLimit, varietyLocked,
      affordable: !varietyLocked && !atLimit && world.coins >= cost,
      target: null, currentOutput: null, output: null, currentNextOutput: null, nextOutput: null, durationMs: null };
  }
  if (!Number.isInteger(index)) return null;
  const facility = facilities[index];
  if (!facility) return null;
  const level = BigInt(facility.level);
  const startingCost = facilityUpgradeTotal(world, type, level);
  const costFor = (count) => facilityUpgradeTotal(world, type, level + count) - startingCost;
  const count = upgradeSteps(world, steps, costFor);
  if (!count) return null;
  const target = level + count;
  const cost = costFor(count);
  const currentNextOutput = facilityOutput(world, kind, facility.recipe, level);
  const nextOutput = facilityOutput(world, kind, facility.recipe, target);
  return { cost, affordable: world.coins >= cost, target,
    currentOutput: facility.batch ? BigInt(facility.batch.amount) : currentNextOutput,
    output: facility.batch ? facilitySnapshotOutput(facility.batch, target) : nextOutput,
    currentNextOutput, nextOutput,
    durationMs: productionDurationMs(world, facility.recipe) };
}

export function stationOffer(world, kind) {
  if (!Object.hasOwn(stationTypes, kind)) return null;
  const { base } = stationTypes[kind];
  const { initial, limit } = lineBounds(world, kind);
  const count = world.stations[kind].length;
  const atLimit = count >= limit;
  const rawBase = geometric(base, stationGrowth, count - initial);
  const discountedCost = ceilDiv(rawBase * BigInt(100 - managerPassiveLevel(world, 'construction')), 100n);
  const cost = discountedCost > 1n ? discountedCost : 1n;
  return { cost, count, limit, atLimit, affordable: !atLimit && world.coins >= cost };
}

// Same shape as a single-facility facilityOffer quote; steps is a positive BigInt or 'max'.
export function stationUpgradeOffer(world, kind, index, steps = 1n) {
  if (!Object.hasOwn(stationTypes, kind) || !Number.isInteger(index)) return null;
  const type = stationTypes[kind];
  const station = world.stations[kind][index];
  if (!station) return null;
  const level = BigInt(station.level);
  const startingCost = stationUpgradeTotal(type, level);
  const costFor = (count) => stationUpgradeTotal(type, level + count) - startingCost;
  const count = upgradeSteps(world, steps, costFor);
  if (!count) return null;
  const target = level + count;
  const cost = costFor(count);
  return { cost, affordable: world.coins >= cost, target,
    currentOutput: stationOutput(station.recipe, level),
    output: stationOutput(station.recipe, target),
    durationMs: productionDurationMs(world, station.recipe) };
}

function productionSelection(world, kind, indices) {
  const station = Object.hasOwn(stationTypes, kind);
  if (!station && !Object.hasOwn(facilityTypes, kind)) return null;
  if (!Array.isArray(indices) || !indices.length) return null;
  const group = station ? world.stations[kind] : world.facilities[kind];
  const slots = [];
  const seen = new Set();
  for (const index of indices) {
    if (!Number.isInteger(index) || !group[index] || seen.has(index)) return null;
    seen.add(index);
    slots.push(group[index]);
  }
  return { slots, station };
}

// Even split: the same total levels (steps × slots) go one at a time to the currently lowest
// slot (ties in selection order), so low levels catch up first. Slots left at +0 are skipped.
function evenUpgradeSteps(slots, total) {
  const levels = slots.map((slot) => BigInt(slot.level));
  const added = slots.map(() => 0n);
  for (let left = total; left > 0n; left -= 1n) {
    let lowest = 0;
    for (let index = 1; index < levels.length; index += 1) if (levels[index] < levels[lowest]) lowest = index;
    levels[lowest] += 1n;
    added[lowest] += 1n;
  }
  return added;
}

function productionUpgradeBatchQuote(world, kind, indices, steps, even = false) {
  const count = asNatural(steps);
  if (count !== 1n && count !== 5n && count !== 10n) return null;
  const selection = productionSelection(world, kind, indices);
  if (!selection) return null;
  const offer = selection.station ? stationUpgradeOffer : facilityOffer;
  const added = even ? evenUpgradeSteps(selection.slots, count * BigInt(indices.length)) : indices.map(() => count);
  const chosen = indices.map((index, position) => ({ index, slot: selection.slots[position], steps: added[position] }))
    .filter(({ steps: slotSteps }) => slotSteps > 0n);
  const upgrades = chosen.map(({ index, steps: slotSteps }) => offer(world, kind, index, slotSteps));
  if (upgrades.some((quote) => !quote)) return null;
  const cost = upgrades.reduce((sum, quote) => sum + quote.cost, 0n);
  if (!even && cost > world.coins) {
    // Each slot takes the whole step or is skipped: cheapest first (ties in selection order)
    // while the running total fits, then keep the selection order.
    const order = upgrades.map((quote, position) => position)
      .sort((a, b) => (upgrades[a].cost < upgrades[b].cost ? -1 : upgrades[a].cost > upgrades[b].cost ? 1 : a - b));
    const included = new Set();
    let total = 0n;
    for (const position of order) {
      if (total + upgrades[position].cost > world.coins) break;
      total += upgrades[position].cost;
      included.add(position);
    }
    if (included.size) {
      const kept = chosen.map((entry, position) => position).filter((position) => included.has(position));
      return { station: selection.station, slots: kept.map((position) => chosen[position].slot),
        upgrades: kept.map((position) => upgrades[position]), cost: total, affordable: true };
    }
  }
  return { station: selection.station, slots: chosen.map(({ slot }) => slot), upgrades, cost, affordable: world.coins >= cost };
}

// `levels` lists every selected slot's level after the upgrade (+0 for slots an even split skips).
export function batchUpgradeOffer(world, kind, indices, steps, even = false) {
  const quote = productionUpgradeBatchQuote(world, kind, indices, steps, even);
  if (!quote) return null;
  const targets = new Map(quote.slots.map((slot, position) => [slot, quote.upgrades[position].target]));
  const group = quote.station ? world.stations[kind] : world.facilities[kind];
  const levels = indices.map((index) => targets.get(group[index]) ?? BigInt(group[index].level));
  return { cost: quote.cost, affordable: quote.affordable, levels, count: quote.slots.length };
}

function applyProductionUpgrade(slot, quote, station) {
  slot.level = String(quote.target);
  if (!station && slot.batch) {
    // Apply the upgraded yield to this harvest without restarting its growth clock.
    slot.batch.amount = String(quote.output);
  }
}

export function upgradeProductionBatch(world, kind, indices, steps, expectedCost, even = false) {
  if (typeof even !== 'boolean') return false;
  const quote = productionUpgradeBatchQuote(world, kind, indices, steps, even);
  if (!quote?.affordable || quote.cost !== expectedCost) return false;
  world.coins -= quote.cost;
  quote.slots.forEach((slot, index) => applyProductionUpgrade(slot, quote.upgrades[index], quote.station));
  settleProduction(world);
  recordOrderCapacity(world);
  recordDailyEvent(world, 'dailyUpgrade', 1);
  return true;
}

// Line upgrade across all six kinds (docs/tasks/2026-12-28-line-overview-upgrade.md).
export const upgradeLineKinds = ['C', 'L', 'F', 'M', 'I', 'P'];

// Whether `value` is a valid saved kind choice: a subset of the six kinds without repeats, possibly empty.
export function validLineUpgradeKinds(value) {
  return Array.isArray(value) && value.every((kind) => upgradeLineKinds.includes(kind)) && new Set(value).size === value.length;
}

// The saved kind choice in upgradeLineKinds order; missing or invalid reads as all six kinds.
export function lineUpgradeKinds(world) {
  const value = world.settings?.lineUpgradeKinds;
  return validLineUpgradeKinds(value) ? upgradeLineKinds.filter((kind) => value.includes(kind)) : [...upgradeLineKinds];
}

const lineSlots = (world, kind) => world.stations[kind] ?? world.facilities[kind] ?? [];

const lowestLevel = (levels) => levels.reduce((lowest, level) => (lowest === null || level < lowest ? level : lowest), null);

// The budget is `percent` of the coins held now, rounded down. The rule is one level at a time: among
// the lines whose next level fits the remaining budget, the lowest level goes first, ties by kind order
// and then line index. The plan reaches the same levels in two shortcuts.
//
// 1. While some line is below level N and the budget covers raising every such line to N, the lowest
//    line always fits, so the rule spends exactly that fill first. Costs along one line telescope, so
//    the fill costs its cumulative end points. N is the highest level whose fill fits.
// 2. A step costs more at every higher level of a kind, so a kind's lowest line is also its cheapest,
//    and a kind whose lowest line does not fit is finished because the remaining budget only shrinks.
//    The kind with the lowest level therefore keeps its turn through all its lines at that level.
function lineUpgradePlan(world, kinds, percent) {
  if (!validLineUpgradeKinds(kinds) || !Number.isInteger(percent) || percent < 0 || percent > 100) return null;
  const budget: bigint = world.coins * BigInt(percent) / 100n;
  const groups = upgradeLineKinds.filter((kind) => kinds.includes(kind)).map((kind) => {
    const station = Object.hasOwn(stationTypes, kind);
    const slots = lineSlots(world, kind);
    const costTo = (level): bigint => (station ? stationUpgradeTotal(stationTypes[kind], level)
      : facilityUpgradeTotal(world, facilityTypes[kind], level));
    const targets: bigint[] = slots.map((slot) => BigInt(slot.level));
    const order: number[] = slots.map((slot, index) => index)
      .sort((a, b) => (targets[a] < targets[b] ? -1 : targets[a] > targets[b] ? 1 : a - b));
    // paid[m] is the cumulative cost already behind the m lowest lines.
    const paid = [0n];
    let level = 0n;
    let total = 0n;
    for (const index of order) {
      if (targets[index] !== level) {
        level = targets[index];
        total = costTo(level);
      }
      paid.push(paid[paid.length - 1] + total);
    }
    return { station, slots, costTo, targets, order, paid };
  }).filter(({ slots }) => slots.length);
  if (!groups.length) return { budget, cost: 0n, nextCost: null, upgrades: [] };

  const lowest = groups.map(({ targets, order }) => targets[order[0]]);
  const nextCost = groups.map(({ costTo }, position) => costTo(lowest[position] + 1n) - costTo(lowest[position]))
    .reduce((least, cost) => (cost < least ? cost : least));

  const countBelow = ({ targets, order }, level) => {
    let lower = 0;
    let upper = order.length;
    while (lower < upper) {
      const middle = (lower + upper) >> 1;
      if (targets[order[middle]] < level) lower = middle + 1;
      else upper = middle;
    }
    return lower;
  };
  const fillCost = (level) => groups.reduce((sum, group) => {
    const count = countBelow(group, level);
    return count ? sum + BigInt(count) * group.costTo(level) - group.paid[count] : sum;
  }, 0n);
  let common: bigint = lowestLevel(lowest);
  let step = 1n;
  while (fillCost(common + step) <= budget) {
    common += step;
    step *= 2n;
  }
  let above = common + step;
  while (above - common > 1n) {
    const middle = (common + above) / 2n;
    if (fillCost(middle) <= budget) common = middle;
    else above = middle;
  }
  let remaining = budget - fillCost(common);

  // `queue` holds a kind's lines at its lowest level in index order; `next` points at the first line above it.
  const open = (turn) => {
    const { targets, order, costTo } = turn.group;
    while (turn.next < order.length && targets[order[turn.next]] === turn.level) turn.queue.push(order[turn.next++]);
    turn.queue.sort((a, b) => a - b);
    turn.stepCost = costTo(turn.level + 1n) - costTo(turn.level);
    return turn;
  };
  const turns = groups.map((group) => {
    const filled = countBelow(group, common);
    const queue = group.order.slice(0, filled);
    for (const index of queue) group.targets[index] = common;
    return open({ group, queue, next: filled, level: filled ? common : group.targets[group.order[0]], stepCost: 0n });
  });
  for (;;) {
    let turn = null;
    for (const candidate of turns) {
      if (candidate.stepCost <= remaining && (!turn || candidate.level < turn.level)) turn = candidate;
    }
    if (!turn) break;
    const { group, queue, level, stepCost } = turn;
    const fit = remaining / stepCost;
    const count = fit < BigInt(queue.length) ? Number(fit) : queue.length;
    for (let position = 0; position < count; position += 1) group.targets[queue[position]] = level + 1n;
    remaining -= stepCost * BigInt(count);
    // A partly raised queue leaves less than one step, so this kind gets no further turn.
    if (count < queue.length) continue;
    turn.level = level + 1n;
    open(turn);
  }

  const upgrades = groups.flatMap(({ station, slots, targets }) => slots
    .map((slot, index) => ({ slot, station, target: targets[index] }))
    .filter(({ slot, target }) => target > BigInt(slot.level)));
  return { budget, cost: budget - remaining, nextCost, upgrades };
}

// Preview of spending `percent` (0 to 100) of the coins held now on the lines of `kinds`, or null for
// malformed arguments. `count` is the number of raised lines, `nextCost` the cheapest single level now
// (null without lines), and `levels` each kind's lowest level before and after (null without lines).
export function lineUpgradeOffer(world, kinds, percent) {
  const plan = lineUpgradePlan(world, kinds, percent);
  if (!plan) return null;
  const targets = new Map(plan.upgrades.map(({ slot, target }) => [slot, target]));
  const levels = Object.fromEntries(upgradeLineKinds.map((kind) => {
    const slots = lineSlots(world, kind);
    if (!slots.length) return [kind, null];
    return [kind, { from: lowestLevel(slots.map((slot) => BigInt(slot.level))),
      to: lowestLevel(slots.map((slot) => targets.get(slot) ?? BigInt(slot.level))) }];
  }));
  return { budget: plan.budget, cost: plan.cost, count: plan.upgrades.length, nextCost: plan.nextCost, levels };
}

// The player chooses a share of the coins, not an amount: the plan is made anew from the coins held at
// execution, so coins gained or spent since the preview change how far lines rise and never refuse the
// upgrade. Returns the number of raised lines (0 leaves the world as it was), or false only for
// malformed arguments.
export function upgradeLines(world, kinds, percent) {
  const plan = lineUpgradePlan(world, kinds, percent);
  if (!plan) return false;
  if (!plan.upgrades.length) return 0;
  world.coins -= plan.cost;
  for (const { slot, station, target } of plan.upgrades) {
    const output = !station && slot.batch ? facilitySnapshotOutput(slot.batch, target) : null;
    applyProductionUpgrade(slot, { target, output }, station);
  }
  settleProduction(world);
  recordOrderCapacity(world);
  recordDailyEvent(world, 'dailyUpgrade', 1);
  return plan.upgrades.length;
}

// Only the level changes; a running batch keeps its paid inputs and its output.
export function upgradeStation(world, kind, index, steps) {
  const quote = stationUpgradeOffer(world, kind, index, steps);
  if (!quote?.affordable) return false;
  world.coins -= quote.cost;
  applyProductionUpgrade(world.stations[kind][index], quote, true);
  recordOrderCapacity(world);
  recordDailyEvent(world, 'dailyUpgrade', 1);
  return true;
}

export function buyFacility(world, kind) {
  const quote = facilityOffer(world, kind);
  if (!quote?.affordable) return false;
  world.coins -= quote.cost;
  appendLines(world, kind);
  const counter = { C: 'plots', L: 'boughtL', F: 'boughtF', M: 'boughtM' }[kind];
  world.stats[counter] += 1n;
  return true;
}

export function upgradeFacility(world, kind, index, steps) {
  const quote = facilityOffer(world, kind, index, steps);
  if (!quote?.affordable || quote.target === null) return false;
  world.coins -= quote.cost;
  applyProductionUpgrade(world.facilities[kind][index], quote, false);
  recordDailyEvent(world, 'dailyUpgrade', 1);
  return true;
}

export function assignProductionBatch(world, kind, indices, id) {
  const selection = productionSelection(world, kind, indices);
  if (!selection) return false;
  const itemKind = catalog.items[id]?.kind;
  if ((selection.station ? itemKind?.[0] : itemKind) !== kind || !world.unlocked.includes(id)) return false;
  for (const slot of selection.slots) {
    if (kind === 'M' && slot.recipe !== id) delete slot.mining;
    // A changed recipe ends every order plan binding of the slot (docs/tasks/2026-12-12-order-plan-binding.md rule 6.4).
    if (slot.recipe !== id) delete slot.plans;
    // A changed recipe also ends the smart plan mark (docs/tasks/2026-12-19-smart-production-plan.md §10.2).
    if (slot.recipe !== id) delete slot.auto;
    if (slot.batch && slot.batch.id !== id) {
      if (selection.station) cancelStationBatch(world, slot);
      else slot.batch = null;
    }
    slot.recipe = id;
  }
  settleProduction(world);
  recordOrderCapacity(world);
  return true;
}

export function clearProductionBatch(world, kind, indices) {
  const selection = productionSelection(world, kind, indices);
  if (!selection) return false;
  const { slots, station } = selection;
  const configured = slots.filter((slot) => slot.recipe || slot.batch || (!station && (slot.planting || slot.mining)));
  if (!configured.length) return false;
  for (const slot of configured) {
    slot.recipe = null;
    // A cleared slot has no recipe and so no order plan bindings (rule 1.3, rule 6.4).
    delete slot.plans;
    // Nor a smart plan mark (docs/tasks/2026-12-19-smart-production-plan.md §10.2).
    delete slot.auto;
    if (station) {
      if (slot.batch) cancelStationBatch(world, slot);
      slot.priority = false;
    } else {
      slot.batch = null;
      delete slot.planting;
      delete slot.mining;
    }
  }
  settleProduction(world);
  return true;
}

export function assignFacility(world, kind, index, id) {
  return Object.hasOwn(facilityTypes, kind) && assignProductionBatch(world, kind, [index], id);
}

export function clearFacility(world, kind, index) {
  return Object.hasOwn(facilityTypes, kind) && clearProductionBatch(world, kind, [index]);
}

export function buyStation(world, kind) {
  const quote = stationOffer(world, kind);
  if (!quote?.affordable) return false;
  world.coins -= quote.cost;
  appendLines(world, kind);
  return true;
}

export function arrangeStation(world, kind, index, id) {
  return Object.hasOwn(stationTypes, kind) && assignProductionBatch(world, kind, [index], id);
}

export function clearStation(world, kind, index) {
  return Object.hasOwn(stationTypes, kind) && clearProductionBatch(world, kind, [index]);
}

function cancelStationBatch(world, station) {
  for (const [material, count] of Object.entries(station.batch.inputs) as [string, any][]) {
    world.inventory[material] = quantity(world, material) + count;
    recordOrderAcquisition(world, material);
  }
  station.batch = null;
}

export function setStationPriority(world, kind, index, priority) {
  if (!Object.hasOwn(stationTypes, kind) || !Number.isInteger(index) || typeof priority !== 'boolean') return false;
  const station = world.stations[kind][index];
  if (!station) return false;
  station.priority = priority;
  settleProduction(world);
  return true;
}

const byOrderId = (a, b) => { const x = BigInt(a); const y = BigInt(b); return x < y ? -1 : x > y ? 1 : 0; };

// Ends the order plan bindings of `orderId` (docs/tasks/2026-12-12-order-plan-binding.md rule 5): the
// ID leaves every slot's bindings. A slot left without bindings whose recipe is in the chain (product
// and inputs, followed recursively) of another locked order is bound to the lowest such order ID
// instead; otherwise a slot without manual priority is cleared (clearProductionBatch: facility
// batches are dropped, station batches return their inputs) and a slot with manual priority keeps
// producing without bindings. Slots still bound to other orders keep producing.
export function releaseOrderLines(world, orderId) {
  const chains = world.orders.active.filter((order) => order.status === 'locked' && order.id !== orderId)
    .sort((a, b) => byOrderId(a.id, b.id))
    .map((order) => {
      const items = new Set();
      const pending = [order.item];
      while (pending.length) {
        const id = pending.pop();
        if (items.has(id) || !catalog.items[id]) continue;
        items.add(id);
        pending.push(...Object.keys(catalog.items[id].inputs ?? {}));
      }
      return { id: order.id, items };
    });
  const cleared = new Map();
  for (const [kind, group] of [...Object.keys(facilityTypes).map((key) => [key, world.facilities[key] ?? []]),
    ...Object.keys(stationTypes).map((key) => [key, world.stations[key] ?? []])]) {
    group.forEach((slot, index) => {
      if (!slot.plans?.includes(orderId)) return;
      const plans = slot.plans.filter((id) => id !== orderId);
      if (plans.length) {
        slot.plans = plans;
        return;
      }
      const heir = chains.find((chain) => chain.items.has(slot.recipe));
      if (heir) {
        slot.plans = [heir.id];
        return;
      }
      delete slot.plans;
      if (slot.priority === true) return;
      cleared.set(kind, [...(cleared.get(kind) ?? []), index]);
    });
  }
  for (const [kind, indices] of cleared) clearProductionBatch(world, kind, indices);
}

// Delivers a locked order (orders.ts deliverOrder) and then ends its order plan bindings in the same
// action; extra arguments (expectedResearch) pass through and the result is deliverOrder's.
export function deliverLockedOrder(world, id, ...rest) {
  const result = deliverOrder(world, id, ...rest);
  if (result) releaseOrderLines(world, id);
  return result;
}

// Abandons a locked order (orders.ts abandonOrder) and then ends its order plan bindings in the same
// action; the result is abandonOrder's.
export function abandonLockedOrder(world, id, ...rest: any[]) {
  const result = abandonOrder(world, id, ...(rest as []));
  if (result) releaseOrderLines(world, id);
  return result;
}

export function reserve(world, id, amount) {
  const count = asNatural(amount);
  if (!Object.hasOwn(catalog.items, id) || count === null) return false;
  if (count === 0n) delete world.reserves[id];
  else world.reserves[id] = count;
  settleProduction(world);
  return true;
}

export function tradeOffer(world, id, percent) {
  if (!Object.hasOwn(catalog.items, id) || !Number.isInteger(percent) || percent < 0 || percent > 100) return null;
  const inventory = quantity(world, id);
  const count = inventory * BigInt(percent) / 100n;
  const remaining = inventory - count;
  const price = marketUnitPrice(world, id);
  const gain = count * price;
  const reserved = world.reserves[id] ?? 0n;
  const held = inventory < reserved ? inventory : reserved;
  const reserveAffected = held > remaining ? held - remaining : 0n;
  return { id, percent, inventory, count, remaining, price, gain, reserveAffected, affordable: count > 0n };
}

// Inventory may change between confirmation and settlement; the sale settles the confirmed percent of current stock
// as long as the unit price is unchanged and no more reserved stock is touched than was confirmed.
function quoteMatches(actual, expected) {
  return actual.id === expected?.id && actual.percent === expected.percent && actual.price === expected.price &&
    actual.reserveAffected <= expected.reserveAffected;
}

export function sellBatch(world, selections) {
  if (!Array.isArray(selections) || selections.length === 0) return false;
  const quotes = [];
  const ids = new Set();
  for (const selection of selections) {
    if (!selection) return false;
    const { id, percent, expectedQuote } = selection;
    const actual = tradeOffer(world, id, percent);
    if (!actual || ids.has(id) || (expectedQuote !== undefined && !quoteMatches(actual, expectedQuote))) return false;
    ids.add(id);
    if (actual.affordable) quotes.push(actual);
  }
  if (!quotes.length) return false;
  const soldRising = quotes.some(({ id }) => marketRate(world, id) > 0);
  for (const { id, count, remaining, gain } of quotes) {
    world.inventory[id] = remaining;
    world.coins += gain;
    world.stats.sold += count;
    world.stats.revenue += gain;
    world.stats.warehouseRevenue += gain;
    world.stats.lifetimeRevenue += gain;
  }
  recordMerchantSales(world, quotes);
  recordDailyEvent(world, 'dailySell', 1);
  if (soldRising) {
    recordAchievementStat(world, 'marketSales', 1n);
    recordDailyEvent(world, 'dailyMarket', 1);
  }
  return true;
}

export function sell(world, id, percent, expectedQuote) {
  return sellBatch(world, [{ id, percent, expectedQuote }]);
}

export function farmSaleOffer(world) {
  const productionValue = world.productionValue;
  const multiplierBasisPoints = appraisalMultiplierBasisPoints(world);
  return {
    completedRuns: world.completedRuns, productionValue, multiplierBasisPoints,
    expeditionState: expeditionStatus(world).state,
    startingCoins: startingCoins * BigInt(100 + 10 * managerPassiveLevel(world, 'estate')) / 100n,
    stationCount: world.stations.I.length + world.stations.P.length,
    plotCount: world.facilities.C.length, livestockCount: world.facilities.L.length,
    pondCount: world.facilities.F.length,
    mineCount: world.facilities.M.length,
    openingCounts: Object.fromEntries(Object.keys(lineTechKeys).map((kind) => [kind, lineBounds(world, kind).initial])),
    ...prestigeLedgerOffer(world),
    guideLocked: activeGuideTask(world) !== null,
  };
}

export function sellFarm(world, expectedOffer, soldAt = world.wallAnchorMs) {
  if (!Number.isSafeInteger(soldAt) || soldAt < 0 || !Number.isSafeInteger(world.completedRuns + 1)) return false;
  const actual = farmSaleOffer(world);
  const check = ['completedRuns', 'productionValue', 'multiplierBasisPoints', 'reward',
    'stationCount', 'plotCount', 'livestockCount', 'pondCount', 'mineCount', 'prestigeLedgerVersion',
    'lifetimeProductionValue', 'prestigeCredit', 'expeditionState', 'startingCoins'];
  if (!expectedOffer || check.some((key) => actual[key] !== expectedOffer[key])) return false;
  if (Object.keys(lineTechKeys).some((kind) => expectedOffer.openingCounts?.[kind] !== actual.openingCounts[kind])) return false;
  if (actual.guideLocked) return false;
  settlePrestigeLedger(world);
  world.farmSaleHistory = [...(world.farmSaleHistory ?? []), {
    run: world.completedRuns + 1, soldAt, productionValue: world.productionValue,
  }];
  world.completedRuns += 1;
  world.coins = actual.startingCoins;
  world.productionValue = 0n;
  world.stats.revenue = 0n;
  world.stats.warehouseRevenue = 0n;
  world.stats.orderRevenue = 0n;
  world.stats.shopRevenue = 0n;
  resetOrderRun(world);
  resetMerchantRun(world);
  resetManagerRun(world);
  resetExpeditionRun(world);
  resetCommerceRun(world);
  resetMahjongRun(world);
  resetBoardGameRun(world);
  // The entertainment business clock, fraction and lifetime income stay with the account, as do platinum coins.
  // Estate surprise limits, cooldown and manor profile belong to the account across farm sales.
  world.inventory = {};
  world.reserves = {};
  resetProductionLines(world, true);
  settleProduction(world);
  return true;
}
