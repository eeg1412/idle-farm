import { unitPrice } from './advancement.js';
import { grantCapsules } from './capsules.js';
import { managerPassiveLevel } from './managers.js';
import { validCalendarDay } from './market.js';
import { merchantItemTier, merchantStatus } from './merchant.js';
import { capsuleRushCostAt } from './orders.js';
import { settleProduction } from './world.js';

export const expeditionDailyCap = 3;
const cargoLimit = 3;
const allTiers = Object.freeze([1, 2, 3]);
const routeConfigs = Object.freeze({
  suburb: Object.freeze({
    id: 'suburb', durationMs: 7_200_000, allowedTiers: allTiers, requireHighTier: false,
    minFloor: 200_000n, minRateBp: 100n, coinRateBp: 13_000n,
    researchMin: 60n, researchMax: 100n, capsuleMin: 0n, capsuleMax: 0n,
  }),
  harbor: Object.freeze({
    id: 'harbor', durationMs: 14_400_000, allowedTiers: allTiers, requireHighTier: true,
    minFloor: 500_000n, minRateBp: 200n, coinRateBp: 11_500n,
    researchMin: 160n, researchMax: 260n, capsuleMin: 60n, capsuleMax: 100n,
  }),
  capital: Object.freeze({
    id: 'capital', durationMs: 28_800_000, allowedTiers: Object.freeze([3]), requireHighTier: false,
    minFloor: 1_000_000n, minRateBp: 400n, coinRateBp: 11_000n,
    researchMin: 220n, researchMax: 360n, capsuleMin: 160n, capsuleMax: 260n,
  }),
});

const min = (a, b) => a < b ? a : b;
const max = (a, b) => a > b ? a : b;
export const validExpeditionRoute = (id) => typeof id === 'string' && Object.hasOwn(routeConfigs, id);
const routeFor = (id) => validExpeditionRoute(id) ? routeConfigs[id] : undefined;

export function newExpedition(day = null) {
  return { day, usedToday: 0, active: null };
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

export function resetExpeditionRun(world) {
  world.expedition = { ...expeditionRecord(world), active: null };
}

function valueBounds(world, route) {
  const vMin = max(route.minFloor, world.productionValue * route.minRateBp / 10_000n);
  return { vMin, vCap: vMin * 3n };
}

function specialtyMultiplier(world) {
  return BigInt(100 + 3 * managerPassiveLevel(world, 'merchant'));
}

export function expeditionStatus(world) {
  const { day, usedToday, active } = expeditionRecord(world);
  const remainingMs = active ? Math.max(0, active.endMs - world.clockMs) : 0;
  const multiplier = specialtyMultiplier(world);
  return {
    unlocked: Boolean(world.merchant && merchantStatus(world).unlocked), day, usedToday,
    remainingToday: Math.max(0, expeditionDailyCap - usedToday), active,
    state: !active ? 'idle' : remainingMs > 0 ? 'active' : 'ready', remainingMs,
    routes: Object.values(routeConfigs).map((route) => ({
      ...route, ...valueBounds(world, route),
      researchMin: route.researchMin * multiplier / 100n, researchMax: route.researchMax * multiplier / 100n,
      capsuleMin: route.capsuleMin * multiplier / 100n, capsuleMax: route.capsuleMax * multiplier / 100n,
    })),
  };
}

function cargoEntries(world, route, cargo) {
  if (!Array.isArray(cargo) || cargo.length > cargoLimit) return { reason: 'cargo', entries: [] };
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
    const inventory = world.inventory[id] ?? 0n;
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

export function expeditionOffer(world, routeId, cargo) {
  const route = routeFor(routeId);
  const { day, usedToday, active } = expeditionRecord(world);
  const { vMin, vCap } = route ? valueBounds(world, route) : { vMin: 0n, vCap: 0n };
  const { reason: cargoReason, entries } = route ? cargoEntries(world, route, cargo) : { reason: 'route', entries: [] };
  const cargoValue = entries.reduce((sum, entry) => sum + entry.value, 0n);
  const effectiveValue = min(cargoValue, vCap);
  const reserveAffected = entries.filter((entry) => entry.reserveAffected > 0n)
    .map(({ id, reserveAffected: count }) => ({ id, count }));
  let reason = cargoReason;
  if (route && !reason) {
    if (!world.merchant || !merchantStatus(world).unlocked) reason = 'locked';
    else if (active) reason = 'busy';
    else if (usedToday >= expeditionDailyCap) reason = 'dailyLimit';
    else if (entries.some(({ count, inventory }) => count > inventory)) reason = 'stock';
    else if (!fitsValueCap(entries, cargoValue, vCap)) reason = 'cap';
    else if (entries.length && route.requireHighTier && !entries.some(({ tier }) => tier >= 2)) reason = 'highTier';
    else if (cargoValue < vMin) reason = 'value';
  }
  let coinReward = 0n;
  let researchReward = 0n;
  let capsuleReward = 0n;
  if (route && effectiveValue >= vMin) {
    const span = vCap - vMin;
    const fill = effectiveValue - vMin;
    const multiplier = specialtyMultiplier(world);
    const specialty = (minimum, maximum) => (minimum + (maximum - minimum) * fill / span) * multiplier / 100n;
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
  if (other.length >= cargoLimit || other.some((entry) => entry.unit > vCap)) return 0n;
  const remaining = vCap - other.reduce((sum, entry) => sum + entry.value, 0n);
  if (remaining <= 0n || unit <= 0n) return 0n;
  if (unit > vCap) return other.length ? 0n : min(inventory, 1n);
  return min(inventory, (remaining + unit - 1n) / unit);
}

export function expeditionCargoMaximum(world, routeId, cargo, id) {
  const route = routeFor(routeId);
  if (!route?.allowedTiers.includes(merchantItemTier(id))) return 0n;
  const { reason, entries } = cargoEntries(world, route, cargo);
  if (reason) return 0n;
  return cargoMaximum(entries, valueBounds(world, route).vCap, id, world.inventory[id] ?? 0n, unitPrice(world, id));
}

function rankedCargo(world, route, available) {
  return Object.entries(world.inventory).flatMap(([id, inventory]) => {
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

export function expeditionCargoCandidates(world, routeId, cargo = []) {
  const route = routeFor(routeId);
  if (!route) return [];
  const { reason, entries } = cargoEntries(world, route, cargo);
  if (reason) return [];
  const { vCap } = valueBounds(world, route);
  return rankedCargo(world, route, (_id, inventory) => inventory)
    .map(({ id, tier, inventory, unit, value }) => ({
      id, tier, inventory, unit, value, maximum: cargoMaximum(entries, vCap, id, inventory, unit),
    }));
}

export function suggestExpeditionCargo(world, routeId) {
  const route = routeFor(routeId);
  if (!route) return [];
  const candidates = rankedCargo(world, route, (id, inventory) => max(0n, inventory - (world.reserves[id] ?? 0n)));
  const required = route.requireHighTier ? candidates.find((candidate) => candidate.tier >= 2) : null;
  if (route.requireHighTier && !required) return [];
  const selected = (required ? [required, ...candidates.filter((candidate) => candidate !== required)] : candidates)
    .slice(0, cargoLimit);
  const { vCap } = valueBounds(world, route);
  const cargo = [];
  let remaining = vCap;
  for (const { id, unit, quantity } of selected) {
    if (remaining <= 0n) break;
    let count = min(quantity, remaining / unit);
    if (count === 0n && remaining === vCap) count = 1n;
    if (count === 0n) continue;
    cargo.push({ id, count });
    remaining -= count * unit;
  }
  return cargo;
}

export function startExpedition(world, routeId, cargo, expectedOffer) {
  const offer = expeditionOffer(world, routeId, cargo);
  if (!expeditionOfferMatches(offer, expectedOffer)) return false;
  const startMs = world.clockMs;
  const endMs = startMs + routeFor(routeId).durationMs;
  if (!Number.isSafeInteger(startMs) || startMs < 0 || !Number.isSafeInteger(endMs)) return false;
  for (const { id, count } of offer.cargo) world.inventory[id] -= count;
  const { cargoValue, coinReward, researchReward, capsuleReward } = offer;
  world.expedition = {
    ...expeditionRecord(world), usedToday: offer.usedToday + 1,
    active: { routeId, startMs, endMs, cargoValue, coinReward, researchReward, capsuleReward },
  };
  settleProduction(world);
  return true;
}

// Pays the active caravan's fixed rewards and clears it; the caller has checked that one is active.
function payExpedition(world, state) {
  const { routeId, coinReward, researchReward, capsuleReward } = state.active;
  world.coins += coinReward;
  world.basicResearchPoints += researchReward;
  if (capsuleReward > 0n) grantCapsules(world, capsuleReward);
  world.expedition = { ...state, active: null };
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
  return { ...payExpedition(world, expeditionRecord(world)), capsulesUsed: cost };
}
