import { unitPrice } from './advancement.ts';
import { grantCapsules } from './capsules.ts';
import { recordAchievementStat, recordCapsulesSpent, recordDailyEvent } from './daily-task-pool.ts';
import { managerPassiveLevel } from './managers.ts';
import { marketRate, validCalendarDay } from './market.ts';
import { merchantItemTier, merchantProductionGate } from './merchant.ts';
import { capsuleRushCostAt, orderItemTags } from './orders.ts';
import { settleProduction } from './world.ts';

export const expeditionDailyCap = 3;
const allTiers = Object.freeze([1, 2, 3]);
const routeConfigs = Object.freeze({
  suburb: Object.freeze({
    id: 'suburb', durationMs: 7_200_000, allowedTiers: allTiers,
    minFloor: 200_000n, minRateBp: 100n, coinRateBp: 13_000n,
    researchMin: 60n, researchMax: 100n, capsuleMin: 0n, capsuleMax: 0n,
  }),
  harbor: Object.freeze({
    id: 'harbor', durationMs: 14_400_000, allowedTiers: allTiers,
    minFloor: 500_000n, minRateBp: 200n, coinRateBp: 11_500n,
    researchMin: 160n, researchMax: 260n, capsuleMin: 60n, capsuleMax: 100n,
  }),
  capital: Object.freeze({
    id: 'capital', durationMs: 28_800_000, allowedTiers: allTiers,
    minFloor: 1_000_000n, minRateBp: 400n, coinRateBp: 11_000n,
    researchMin: 220n, researchMax: 360n, capsuleMin: 160n, capsuleMax: 260n,
  }),
});

const min = (a: bigint, b: bigint): bigint => a < b ? a : b;
const max = (a: bigint, b: bigint): bigint => a > b ? a : b;
export const validExpeditionRoute = (id) => typeof id === 'string' && Object.hasOwn(routeConfigs, id);
const routeFor = (id) => validExpeditionRoute(id) ? routeConfigs[id] : undefined;

export function newExpedition(day = null) {
  return { day, usedToday: 0, routeId: null, cargo: [], active: null };
}

function expeditionRecord(world) {
  return world.expedition ?? newExpedition(world.merchant?.day ?? null);
}

export function synchronizeExpedition(world, day) {
  const state = expeditionRecord(world);
  const changed = validCalendarDay(day) && (state.day === null || day > state.day);
  if (changed) world.expedition = { ...state, day, usedToday: 0 };
  else if (!world.expedition) world.expedition = state;
  return changed;
}

// Selling the farm clears the warehouse; goods on the cart go with it and are not returned.
export function resetExpeditionRun(world) {
  world.expedition = { ...expeditionRecord(world), cargo: [], active: null };
}

// Goods on the caravan's cart: already taken out of the warehouse, kept until departure or unloading.
export function stagedCargo(world) {
  return world.expedition?.cargo ?? [];
}

function stagedCount(world, id) {
  return stagedCargo(world).find((entry) => entry.id === id)?.count ?? 0n;
}

// What a cargo line may draw on: the warehouse stock plus the pieces of that item already on the cart.
function loadable(world, id) {
  return (world.inventory[id] ?? 0n) + stagedCount(world, id);
}

// P is the production value the expedition page fixed on entry; callers without one use the current value.
function valueBounds(route, productionValue: bigint) {
  const vMin = max(route.minFloor, productionValue * route.minRateBp / 10_000n);
  return { vMin, vCap: vMin * 3n };
}

function specialtyMultiplier(world) {
  return BigInt(100 + 3 * managerPassiveLevel(world, 'merchant'));
}

// Distinct tier 1 and 2 items really completed this run, as the merchant's production condition counts them.
function producedCount(world) {
  return Object.values(world.merchant?.produced ?? {}).filter((tier: any) => tier <= 2).length;
}

// Expeditions open on the production condition alone; warehouse sales do not count.
function expeditionUnlocked(world) {
  return producedCount(world) >= merchantProductionGate;
}

export function expeditionStatus(world, productionValue = world.productionValue) {
  const { day, usedToday, active } = expeditionRecord(world);
  const remainingMs = active ? Math.max(0, active.endMs - world.clockMs) : 0;
  const multiplier = specialtyMultiplier(world);
  return {
    unlocked: expeditionUnlocked(world), producedCount: producedCount(world), requiredProduced: merchantProductionGate,
    day, usedToday, cargo: stagedCargo(world),
    remainingToday: Math.max(0, expeditionDailyCap - usedToday), active,
    state: !active ? 'idle' : remainingMs > 0 ? 'active' : 'ready', remainingMs,
    routes: Object.values(routeConfigs).map((route) => ({
      ...route, ...valueBounds(route, productionValue),
      researchMin: route.researchMin * multiplier / 100n, researchMax: route.researchMax * multiplier / 100n,
      capsuleMin: route.capsuleMin * multiplier / 100n, capsuleMax: route.capsuleMax * multiplier / 100n,
    })),
  };
}

function cargoEntries(world, route, cargo) {
  if (!Array.isArray(cargo)) return { reason: 'cargo', entries: [] };
  const entries = [];
  const seen = new Set();
  for (const line of cargo) {
    const { id, count } = line ?? {};
    if (typeof id !== 'string' || typeof count !== 'bigint' || count <= 0n || seen.has(id)) {
      return { reason: 'cargo', entries: [] };
    }
    const tier = merchantItemTier(id);
    if (!route.allowedTiers.includes(tier)) return { reason: 'tier', entries: [] };
    seen.add(id);
    const inventory = loadable(world, id);
    const reserved = world.reserves[id] ?? 0n;
    const reserveAffected = min(inventory, reserved) - min(max(0n, inventory - count), reserved);
    const unit = unitPrice(world, id);
    entries.push({ id, count, tier, inventory, reserveAffected, unit, value: unit * count });
  }
  return { reason: null, entries };
}

function fitsValueCap(entries, cargoValue, vCap) {
  if (cargoValue <= vCap) return true;
  // Only the last piece may cross the cap. A single piece worth more than the cap travels alone.
  if (entries.some(({ unit }) => unit > vCap)) return entries.length === 1 && entries[0].count === 1n;
  return entries.some(({ unit }) => cargoValue - unit < vCap);
}

export function expeditionOffer(world, routeId, cargo = stagedCargo(world), productionValue = world.productionValue) {
  const route = routeFor(routeId);
  const { day, usedToday, active } = expeditionRecord(world);
  const { vMin, vCap } = route ? valueBounds(route, productionValue) : { vMin: 0n, vCap: 0n };
  const { reason: cargoReason, entries } = route ? cargoEntries(world, route, cargo) : { reason: 'route', entries: [] };
  const cargoValue = entries.reduce((sum, entry) => sum + entry.value, 0n);
  const effectiveValue = min(cargoValue, vCap);
  const reserveAffected = entries.filter((entry) => entry.reserveAffected > 0n)
    .map(({ id, reserveAffected: count }) => ({ id, count }));
  let reason = cargoReason;
  if (route && !reason) {
    if (!expeditionUnlocked(world)) reason = 'locked';
    else if (active) reason = 'busy';
    else if (usedToday >= expeditionDailyCap) reason = 'dailyLimit';
    else if (entries.some(({ count, inventory }) => count > inventory)) reason = 'stock';
    else if (!fitsValueCap(entries, cargoValue, vCap)) reason = 'cap';
    else if (cargoValue < vMin) reason = 'value';
  }
  let coinReward = 0n;
  let researchReward = 0n;
  let capsuleReward = 0n;
  if (route && effectiveValue >= vMin) {
    const span = vCap - vMin;
    const fill = effectiveValue - vMin;
    const multiplier = specialtyMultiplier(world);
    const specialty = (minimum: bigint, maximum: bigint) => (minimum + (maximum - minimum) * fill / span) * multiplier / 100n;
    coinReward = effectiveValue * route.coinRateBp / 10_000n;
    researchReward = specialty(route.researchMin, route.researchMax);
    capsuleReward = specialty(route.capsuleMin, route.capsuleMax);
  }

  return {
    valid: reason === null, reason, routeId, run: world.completedRuns, day, usedToday,
    cargo: entries.map(({ id, count }) => ({ id, count })), cargoValue, vMin, vCap,
    fillPercent: vCap > 0n ? Number(effectiveValue * 100n / vCap) : 0,
    coinReward, researchReward, capsuleReward, reserveAffected,
  };
}

export function expeditionOfferMatches(actual, expected) {
  return actual?.valid === true && expected?.valid === true &&
    ['routeId', 'run', 'day', 'usedToday', 'cargoValue', 'coinReward', 'researchReward', 'capsuleReward']
      .every((key) => actual[key] === expected[key]) &&
    Array.isArray(expected.cargo) && actual.cargo.length === expected.cargo.length &&
    actual.cargo.every(({ id, count }) => expected.cargo.some((entry) => entry?.id === id && entry.count === count)) &&
    Array.isArray(expected.reserveAffected) &&
    actual.reserveAffected.every(({ id, count }) =>
      expected.reserveAffected.some((entry) => entry?.id === id && typeof entry.count === 'bigint' && entry.count >= count));
}

function cargoMaximum(cargo, vCap, id, inventory, unit) {
  const other = cargo.filter((entry) => entry.id !== id);
  if (other.some((entry) => entry.unit > vCap)) return 0n;
  const remaining = vCap - other.reduce((sum, entry) => sum + entry.value, 0n);
  if (remaining <= 0n || unit <= 0n) return 0n;
  if (unit > vCap) return other.length ? 0n : min(inventory, 1n);
  return min(inventory, (remaining + unit - 1n) / unit);
}

export function expeditionCargoMaximum(world, routeId, cargo, id, productionValue = world.productionValue) {
  const route = routeFor(routeId);
  if (!route?.allowedTiers.includes(merchantItemTier(id))) return 0n;
  const { reason, entries } = cargoEntries(world, route, cargo);
  if (reason) return 0n;
  return cargoMaximum(entries, valueBounds(route, productionValue).vCap, id, loadable(world, id), unitPrice(world, id));
}

// Items in the warehouse or on the cart, each with its loadable count (warehouse plus cart).
function rankedCargo(world, route, available) {
  const ids = new Set([...Object.keys(world.inventory), ...stagedCargo(world).map(({ id }) => id)]);
  return [...ids].flatMap((id) => {
    const inventory = loadable(world, id);
    const tier = merchantItemTier(id);
    const quantity = available(id, inventory);
    if (quantity <= 0n || !route.allowedTiers.includes(tier)) return [];
    const unit = unitPrice(world, id);
    return [{ id, tier, inventory, quantity, unit, value: quantity * unit }];
  }).sort((a, b) => {
    if (a.value !== b.value) return a.value > b.value ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

export function expeditionCargoCandidates(world, routeId, cargo = stagedCargo(world),
  productionValue = world.productionValue) {
  const route = routeFor(routeId);
  if (!route) return [];
  const { reason, entries } = cargoEntries(world, route, cargo);
  if (reason) return [];
  const { vCap } = valueBounds(route, productionValue);
  return rankedCargo(world, route, (_id, inventory) => inventory)
    .map(({ id, tier, inventory, unit, value }) => ({
      id, tier, inventory, unit, value, maximum: cargoMaximum(entries, vCap, id, inventory, unit),
    }));
}

// Products of lines that carry an order plan binding (the "planned ×N" badge).
function plannedProducts(world) {
  const ids = new Set();
  for (const group of [world.facilities, world.stations]) {
    for (const slots of Object.values(group ?? {}) as any[]) {
      for (const slot of slots ?? []) if (slot?.plans?.length && slot.recipe) ids.add(slot.recipe);
    }
  }
  return ids;
}

// One-tap loading: unlocked items with stock above their reserve, leaving out products of accepted,
// undelivered orders and products of planned lines. Deepest fall first, highest rise last (a new item boost
// counts at its rate); ties by loadable value descending, then by ID. Each item fills what is left of the cap;
// a first item whose single piece exceeds the cap travels as one piece. A total under the minimum is still
// returned. Manual loading is not limited by these exclusions.
export function suggestExpeditionCargo(world, routeId, productionValue = world.productionValue) {
  const route = routeFor(routeId);
  if (!route) return [];
  const unlocked = new Set(world.unlocked);
  const ordered = orderItemTags(world).products;
  const planned = plannedProducts(world);
  const candidates = rankedCargo(world, route, (id, inventory: bigint) =>
    !unlocked.has(id) || ordered.has(id) || planned.has(id) ? 0n : max(0n, inventory - (world.reserves[id] ?? 0n)))
    .filter(({ unit }) => unit > 0n)
    .map((candidate) => ({ ...candidate, rate: marketRate(world, candidate.id) }))
    .sort((a, b) => {
      if (a.rate !== b.rate) return a.rate - b.rate;
      if (a.value !== b.value) return a.value > b.value ? -1 : 1;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
  const { vCap } = valueBounds(route, productionValue);
  const cargo = [];
  let loaded = 0n;
  for (const { id, unit, quantity } of candidates) {
    if (loaded >= vCap) break;
    let count = min(quantity, (vCap - loaded) / unit);
    if (count === 0n && cargo.length === 0) count = 1n;
    if (count === 0n) continue;
    cargo.push({ id, count });
    loaded += count * unit;
  }
  return cargo;
}

// The selected route is remembered (routeId; null means the first route): passing routeId also selects it.
// Replaces the whole cart: the goods on it go back to the warehouse, then the new list is taken out. An empty
// list unloads the cart. Each line may use the warehouse stock plus that item's pieces already on the cart; any
// malformed line, an item the caravan does not carry, a line over that amount, a travelling caravan or locked
// expeditions refuse the whole change and leave the world as it was.
export function loadExpeditionCargo(world, cargo, routeId) {
  if (routeId !== undefined && !validExpeditionRoute(routeId)) return false;
  if (!expeditionUnlocked(world) || expeditionRecord(world).active || !Array.isArray(cargo)) return false;
  // Once today's departures are used up nothing more is loaded; emptying the cart stays allowed.
  if (cargo.length && expeditionRecord(world).usedToday >= expeditionDailyCap) return false;
  const seen = new Set();
  for (const line of cargo) {
    const { id, count } = line ?? {};
    if (typeof id !== 'string' || typeof count !== 'bigint' || count <= 0n || seen.has(id) ||
        !allTiers.includes(merchantItemTier(id)) || count > loadable(world, id)) return false;
    seen.add(id);
  }
  for (const { id, count } of stagedCargo(world)) world.inventory[id] = (world.inventory[id] ?? 0n) + count;
  const loaded = cargo.map(({ id, count }) => ({ id, count }));
  for (const { id, count } of loaded) world.inventory[id] -= count;
  world.expedition = { ...expeditionRecord(world), cargo: loaded, ...(routeId !== undefined && { routeId }) };
  return true;
}

// Departs with the goods on the cart, valued against the production value P the page fixed on entry.
export function startExpedition(world, routeId, expectedOffer, productionValue) {
  if (typeof productionValue !== 'bigint' || productionValue < 0n ||
      productionValue > world.productionValue) return false;
  const offer = expeditionOffer(world, routeId, stagedCargo(world), productionValue);
  if (!expeditionOfferMatches(offer, expectedOffer)) return false;
  const startMs = world.clockMs;
  const endMs = startMs + routeFor(routeId).durationMs;
  if (!Number.isSafeInteger(startMs) || startMs < 0 || !Number.isSafeInteger(endMs)) return false;
  const { cargoValue, coinReward, researchReward, capsuleReward } = offer;
  world.expedition = {
    ...expeditionRecord(world), usedToday: offer.usedToday + 1, cargo: [],
    active: { routeId, startMs, endMs, cargoValue, coinReward, researchReward, capsuleReward },
  };
  settleProduction(world);
  recordDailyEvent(world, 'dailyExpedition', 1);
  return true;
}

// Pays the active caravan's fixed rewards and clears it; the caller has checked that one is active.
function payExpedition(world, state) {
  const { routeId, coinReward, researchReward, capsuleReward } = state.active;
  world.coins += coinReward;
  // Expedition proceeds are operating income; they stay out of production value, warehouse, order and
  // merchant sales.
  world.stats.revenue += coinReward;
  world.stats.lifetimeRevenue += coinReward;
  world.basicResearchPoints += researchReward;
  if (capsuleReward > 0n) grantCapsules(world, capsuleReward);
  world.expedition = { ...state, active: null };
  recordAchievementStat(world, 'expeditions', 1n);
  return { routeId, coinReward, researchReward, capsuleReward };
}

export function claimExpedition(world) {
  const state = expeditionRecord(world);
  if (!state.active || world.clockMs < state.active.endMs) return false;
  return payExpedition(world, state);
}

// Capsules to bring the travelling caravan back now: 100 per started minute left, the same price as the
// challenge cooldown rush. Returned even when the holding is short (rushExpedition refuses then); null while
// no caravan travels or it has already arrived.
export function expeditionRushCost(world) {
  const { active } = expeditionRecord(world);
  if (!active || world.clockMs >= active.endMs) return null;
  return capsuleRushCostAt(active.endMs, world.clockMs);
}

// Spend capsules to end the caravan's trip and pay its rewards in the same transaction. The world clock and
// today's departures do not move. expectedCost is the price the player confirmed; any other price, or a
// refusal, changes nothing.
export function rushExpedition(world, expectedCost) {
  const cost = expeditionRushCost(world);
  if (cost === null || cost !== expectedCost || (world.capsules ?? 0n) < cost) return false;
  world.capsules = (world.capsules ?? 0n) - cost;
  recordCapsulesSpent(world, cost);
  return { ...payExpedition(world, expeditionRecord(world)), capsulesUsed: cost };
}
