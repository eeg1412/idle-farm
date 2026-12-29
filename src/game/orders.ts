import catalog from '../content/game-data.json' with { type: 'json' };
import { accountRandom } from './account-random.ts';
import { basicResearchRatePercent, unitPrice } from './advancement.ts';
import { recordCapsulesSpent, recordDailyEvent } from './daily-task-pool.ts';
import { managerOrderDecayFloor, managerPassiveLevel } from './manager-affinity.ts';
import { localCalendarDay, validCalendarDay } from './market.ts';
import { chainHourlyOutput } from './order-capacity.ts';

const intervalMs = 30 * 60 * 1000;
// A high order asks for at most H hours of the product's order output (orderOutput). H comes from one of
// three tiers: rush 1 or 2, regular 6 or 12, large 24 (see highOrderHours).
const highTiers = [[1, 2], [6, 12], [24]];
const tierHourValues = new Set(highTiers.flat());
const tierIndex = (tierHours) => highTiers.findIndex((values) => values.includes(tierHours));
// Accepting a high order uses its hours of the daily budget; one budget hour is one hour of the product's
// order output, not clock time.
export const highBudgetHours = (world) => 12 * (3 + (world.tech.orderExpansion ?? 0));
const remainingHours = (world) => highBudgetHours(world) - world.orders.acceptedHours;
// Budget hours an order of rewardMs takes: ceil(rewardMs / 1 h), at least 1 and at most its tier hours.
const budgetHours = (rewardMs, tierHours) => Math.min(tierHours, Math.max(1, Math.ceil(rewardMs / 3_600_000)));
// High-order decay drops one tenth per 12 hours of reward time delivered for the product this run.
const decayStepMs = 43_200_000;
// A challenge asks for at most 8–24 whole hours (inclusive, drawn per order) of the target's base output; a
// timed one for at least one hour of its chain output when the run value allows.
const challengeHours = [8n, 24n];
// A normal order asks for 1–4 whole hours of the product's order output.
const normalHours = [1n, 4n];
const decimal = /^(0|[1-9]\d*)$/;
export const isProduct = (id) => typeof id === 'string' && Object.hasOwn(catalog.items, id) &&
  catalog.items[id].kind.startsWith('P');
const products = Object.keys(catalog.items).filter(isProduct).sort();
const orderTypes = new Set(['high', 'normal', 'challenge']);

export const orderLimit = (world) => 3 + (world.tech.orderExpansion ?? 0);
export const orderReplacementLimit = (world) => 1 + (world.tech.orderNegotiation ?? 0);
export const normalOrderLimit = 6;
// Restore limit for timed challenges: saves from before single challenges may hold up to three offered
// timed challenges until they expire. Unlock challenges have no limit.
export const challengeOrderLimit = 3;
// Abandoning an accepted timed challenge stops new timed challenges for two hours of operating time.
export const challengeCooldownMs = 7_200_000;
const hourMs = 3_600_000n;
// Basic research points by type: fixed + perHour × s / 3600 with s = floor(rewardMs / 1000).
const researchTerms = { normal: [40n, 5n], high: [100n, 30n], challenge: [240n, 20n] };
// Delivery points of an order: its linear base, a quarter (rounded down) for unlock challenges, at least
// legacyResearch for orders saved before the linear formula, then scaled by the basic research rate tech and
// the order manager at delivery.
export function orderResearchReward(world, order) {
  const [fixed, perHour] = researchTerms[order.type];
  const raw = fixed + perHour * BigInt(Math.floor(order.rewardMs / 1000)) / 3600n;
  const points = isUnlockChallenge(order) ? raw / 4n : raw;
  const legacy = order.legacyResearch ?? 0n;
  const base = legacy > points ? legacy : points;
  const withTech = base * BigInt(basicResearchRatePercent(world)) / 100n;
  return withTech * BigInt(100 + 2 * managerPassiveLevel(world, 'orders')) / 100n;
}

// Decoration shells use the fixed reward time in milliseconds. Apply the unlock discount before rounding.
const shellTerms = { normal: [85n, 15n], high: [225n, 75n], challenge: [600n, 50n] };
const shellRewardPercent = 20n;

export function orderShellReward(order): bigint {
  const [fixed, perHour] = shellTerms[order.type];
  return (fixed * hourMs + perHour * BigInt(order.rewardMs)) / (isUnlockChallenge(order) ? 4n * hourMs : hourMs);
}

export function orderDeliveryRewards(world, order): { research: bigint; shells: bigint } {
  if (order.type === 'challenge') {
    return { research: orderResearchReward(world, order), shells: orderShellReward(order) };
  }
  if (order.shellReward) {
    return { research: 0n, shells: orderShellReward(order) };
  }
  return { research: orderResearchReward(world, order), shells: 0n };
}

export function orderSelectedReward(world, order): bigint {
  return order.shellReward ? orderShellReward(order) : orderResearchReward(world, order);
}

function matchesOrderReward(world, order, expectedReward, rewards?) {
  if (expectedReward === undefined) return true;
  if (typeof expectedReward === 'bigint') return orderSelectedReward(world, order) === expectedReward;
  if (expectedReward && typeof expectedReward === 'object') {
    const actual = rewards ?? orderDeliveryRewards(world, order);
    return actual.research === expectedReward.research && actual.shells === expectedReward.shells;
  }
  return false;
}

// Base points of the formula before 2026-12-11 (type minimum or the convex reward-time function, a quarter
// for unlock challenges); only used to give migrated orders their legacyResearch.
function legacyResearchPoints(type, origin, rewardMs) {
  const seconds = BigInt(Math.floor(rewardMs / 1000));
  const time = 1000n * seconds * (8n + seconds / 3600n) / 2_764_800n;
  const floor = { normal: 50n, high: 100n, challenge: 300n }[type];
  const points = time > floor ? time : floor;
  return origin === 'unlock' ? points / 4n : points;
}
// A delivered challenge boosts the next three delivered high orders for its product by 2 times.
const challengeBoostOrders = 3;
// Challenge deliveries no longer grant time capsules; kept for export compatibility.
export const challengeCapsules = 0n;
export const orderCapsuleReward = (_world, _order) => 0n;
// Challenge origins: 'unlock' follows a research draw unlocking the product; 'timed' comes from checkpoints.
const challengeOrigins = new Set(['unlock', 'timed']);
const isTimedChallenge = (order) => order.type === 'challenge' && order.origin !== 'unlock';
const isUnlockChallenge = (order) => order.type === 'challenge' && order.origin === 'unlock';

// generated counts today's generated high orders (rotations included, replacements not); it only decides
// when normal orders start. acceptedHours is today's used high-order budget.
export function newOrders(day = null) {
  return { day, generated: 0, replaced: 0, acceptedHours: 0, sequence: 0n, candidates: [], capacity: {},
    nextAttemptMs: null, active: [], deliveredMs: {}, boost: {}, challengeHoldUntilMs: null };
}

// Selling the farm clears this run's orders, delivered reward times and boosts; today's used budget,
// generated and replaced counts, the challenge cooldown and every unlock challenge (status, count and reward
// unchanged) stay. Cleared orders return no budget.
export function resetOrderRun(world) {
  const { day, generated, replaced, acceptedHours, sequence, challengeHoldUntilMs, active } = world.orders;
  world.orders = { ...newOrders(day), generated, replaced, acceptedHours, sequence, challengeHoldUntilMs,
    active: active.filter(isUnlockChallenge) };
}

// Raise each product's recorded peak full-load output (hundredths per hour) for this run from an
// hourly forecast; peaks never fall. A product becomes an order candidate once its peak is positive.
export function raiseOrderCapacity(world, forecast) {
  const orders = world.orders;
  let capacity;
  for (const { id, produced } of forecast) {
    if (!isProduct(id) || produced <= (orders.capacity[id] ?? 0n)) continue;
    capacity ??= { ...orders.capacity };
    capacity[id] = produced;
  }
  if (!capacity) return false;
  const candidates = [...new Set([...orders.candidates, ...Object.keys(capacity)])].sort();
  world.orders = { ...orders, capacity, candidates };
  return true;
}

export function synchronizeOrders(world, day) {
  const orders = world.orders;
  if (!validCalendarDay(day) || (orders.day !== null && day <= orders.day)) return;
  // Offered orders expire at the day change; unlock challenges never expire. Accepted orders stay and use no
  // budget of the new day.
  world.orders = { ...orders, day, generated: 0, replaced: 0, acceptedHours: 0,
    active: orders.active.filter((order) => order.status === 'locked' || isUnlockChallenge(order)) };
}

// Candidates come from recorded capacity (raiseOrderCapacity); an acquisition only tells the
// order timeline that a product entered stock.
export function recordOrderAcquisition(world, id) {
  return isProduct(id);
}

// Products with a positive recorded peak. Older saves may still list candidates without one.
const eligibleCandidates = (orders) => orders.candidates.filter((item) => (orders.capacity[item] ?? 0n) > 0n);

const ofType = (orders, type) => orders.active.filter((order) => order.type === type);

// High and normal orders only exclude products already asked for by orders of the same type.
function unusedCandidates(orders, type) {
  const occupied = new Set(ofType(orders, type).map((order) => order.item));
  return eligibleCandidates(orders).filter((item) => !occupied.has(item));
}

const durationOf = (id) => catalog.items[id].durationMs;

// Base: the longest candidate (positive recorded peak), ties to the smallest ID. Pool: researched products
// (sorted by ID) with no recorded capacity this run that no current unlock challenge asks for.
function challengePlan(world) {
  const eligible = eligibleCandidates(world.orders).sort();
  if (!eligible.length) return null;
  let base = eligible[0];
  for (const id of eligible) if (durationOf(id) > durationOf(base)) base = id;
  const known = new Set(eligible);
  const reserved = new Set(world.orders.active.filter(isUnlockChallenge).map((order) => order.item));
  const unlocked = new Set(world.unlocked);
  return { base, pool: products.filter((id) => unlocked.has(id) && !known.has(id) && !reserved.has(id)) };
}

// R(S): the shortest product at least as long as the base, otherwise the longest shorter one.
// Ties take the smallest ID (ids are sorted).
function pickTarget(ids, floor) {
  let longer = null;
  let shorter = null;
  for (const id of ids) {
    const duration = durationOf(id);
    if (duration >= floor) {
      if (longer === null || duration < durationOf(longer)) longer = id;
    } else if (shorter === null || duration > durationOf(shorter)) shorter = id;
  }
  return longer ?? shorter;
}

// T1 = R(U); null when the pool is empty.
function challengeTarget(world) {
  const plan = challengePlan(world);
  if (!plan) return null;
  return pickTarget(plan.pool, durationOf(plan.base));
}

const challengeHeld = (orders, atMs) => orders.challengeHoldUntilMs !== null && atMs < orders.challengeHoldUntilMs;
const timedChallenges = (orders) => orders.active.filter(isTimedChallenge);
// Timed challenges need at least one candidate this run, no timed challenge order, no running cooldown and
// a target; unlock challenges do not count.
const canGenerateChallenge = (world, atMs) => eligibleCandidates(world.orders).length >= 1 &&
  !challengeHeld(world.orders, atMs) && timedChallenges(world.orders).length === 0 &&
  challengeTarget(world) !== null;
const canGenerateNormal = (orders) => ofType(orders, 'normal').length < normalOrderLimit &&
  unusedCandidates(orders, 'normal').length > 0;

function chooseItem(world, candidates) {
  const draw = accountRandom(world.accountSeed, 'orders', world.orders.sequence + 1n);
  return candidates[Number(draw(BigInt(candidates.length)))];
}

// H of a high order (a Number), or null below one budget hour left. Each tier keeps its values within the
// remaining budget and tiers without one drop out; T is the tiers with the fewest offered high orders
// (by tierHours, `offered` excludes a replaced order) in rush, regular, large order. With n drawn from 0–11,
// the tier is T[n mod |T|] and H its value V[floor(n / |T|) mod |V|].
function highOrderHours(world, sequence, offered) {
  const remaining = remainingHours(world);
  const tiers = highTiers.map((values, tier) => ({ tier, values: values.filter((hours) => hours <= remaining) }))
    .filter(({ values }) => values.length > 0);
  if (!tiers.length) return null;
  const counts = tiers.map(({ tier }) => offered.filter((order) => tierIndex(order.tierHours) === tier).length);
  const fewest = Math.min(...counts);
  const fewestTiers = tiers.filter((_, index) => counts[index] === fewest);
  const draw = accountRandom(world.accountSeed, 'order-hours', sequence)(12n);
  const size = BigInt(fewestTiers.length);
  const { values } = fewestTiers[Number(draw % size)];
  return values[Number((draw / size) % BigInt(values.length))];
}

function challengeOrderHours(world, sequence) {
  const [fewestHours, mostHours] = challengeHours;
  return fewestHours + accountRandom(world.accountSeed, 'order-hours', sequence)(mostHours - fewestHours + 1n);
}

function normalOrderHours(world, sequence) {
  const [fewestHours, mostHours] = normalHours;
  return fewestHours + accountRandom(world.accountSeed, 'normal-hours', sequence)(mostHours - fewestHours + 1n);
}

const ceilDiv = (numerator, denominator) => (numerator + denominator - 1n) / denominator;
const atLeastOne = (count) => count > 0n ? count : 1n;
const orderCount = (byValue, byCapacity) => atLeastOne(byValue < byCapacity ? byValue : byCapacity);
const premiumLevel = (world) => BigInt(world.tech.orderPremium ?? 0);

// Reward time in ms: min(ceil(count × 100 × 3,600,000 / hourly), hours × 3,600,000), hourly in hundredths
// per hour. Written when an order is generated or replaced and never changed afterwards.
function rewardTime(count, hourly, hours) {
  const cap = hours * hourMs;
  if (hourly <= 0n) return Number(cap);
  const standard = ceilDiv(count * 100n * hourMs, hourly);
  return Number(standard < cap ? standard : cap);
}

// Rush fee in rate points by the order's budget hours: up to 2 → 10, 3–12 → 5, 13 or more → 0.
const rushBonus = (hours) => hours <= 2 ? 10n : hours <= 12 ? 5n : 0n;

// High orders: per piece floor((U × (50 + L + B + R) × d + 50) / 100) with d = max(floor, 10 − k) tenths,
// k = floor(reward time delivered for the product this run / 12 h). The manager sets the floor, B = 20 while
// the product has a challenge boost left and R is the rush fee. The rate is (50 + L + B + R) × d in
// hundredths of the unit price.
function highRate(world, item, hours) {
  const orders = world.orders;
  const steps = BigInt(Math.floor((orders.deliveredMs[item] ?? 0) / decayStepMs));
  const floor = BigInt(managerOrderDecayFloor(managerPassiveLevel(world, 'orders')) / 10);
  const decay = 10n - steps < floor ? floor : 10n - steps;
  const boost = (orders.boost[item] ?? 0) > 0 ? 20n : 0n;
  return (50n + premiumLevel(world) + boost + rushBonus(hours)) * decay;
}

// Delivering a boosted high order uses up one of its product's boosts.
function spendBoost(orders, item) {
  const left = orders.boost[item] ?? 0;
  if (left <= 0) return orders.boost;
  const boost = { ...orders.boost };
  if (left > 1) boost[item] = left - 1;
  else delete boost[item];
  return boost;
}

// Until the first-order task reward has been issued, a high order holds at most 10 pieces.
const firstOrderCap = 10n;
const firstOrderCount = (world, count) =>
  (world.taskRewards ?? []).includes('firstOrder') || count <= firstOrderCap ? count : firstOrderCap;

const offeredHigh = (orders, except = null) => orders.active.filter((order) =>
  order.type === 'high' && order.status === 'offered' && order !== except);

// Draw once per new order ID on a stream independent of product and duration draws.
function newOffer(world, sequence, drawShellReward = true) {
  const shells = drawShellReward &&
    accountRandom(world.accountSeed, 'order-reward', sequence)(100n) < shellRewardPercent;
  return { id: sequence.toString(), status: 'offered', ...(shells && { shellReward: true }) };
}

// Order output C of a product, in hundredths per hour: the larger of its recorded peak and its chain output
// with every line of the farm serving it. The recorded peak alone can be far below what the farm can make.
function orderOutput(world, item) {
  const peak = world.orders.capacity[item] ?? 0n;
  const chain = chainHourlyOutput(world, item);
  return chain > peak ? chain : peak;
}

// High: count = max(1, min(ceil(V / 2U), ceil(C × H / 100))), H from highOrderHours (`replaced` is the order
// being replaced, left out of the tier counts); capped at 10 while the first-order task reward is unissued.
// tierHours records H and hours the budget hours; boosted marks an order priced with a boost.
// Normal: count = max(1, ceil(C × H / 100)), H drawn from 1–4 whole hours; each piece pays 2U.
// rewardRate records the per-piece multiplier in hundredths for display; rewardMs uses C and H.
function makeOffer(world, item, sequence, type = 'high', replaced = null) {
  const price = unitPrice(world, item);
  const hourly = orderOutput(world, item);
  if (type === 'normal') {
    const hours = normalOrderHours(world, sequence);
    const count = atLeastOne(ceilDiv(hourly * hours, 100n));
    return { ...newOffer(world, sequence), type, item, count, reward: count * 2n * price,
      rewardRate: 200, rewardMs: rewardTime(count, hourly, hours) };
  }
  const tierHours = highOrderHours(world, sequence, offeredHigh(world.orders, replaced));
  const byValue = ceilDiv(world.productionValue, 2n * price);
  const byCapacity = ceilDiv(hourly * BigInt(tierHours), 100n);
  const count = firstOrderCount(world, orderCount(byValue, byCapacity));
  const rewardMs = rewardTime(count, hourly, BigInt(tierHours));
  const hours = budgetHours(rewardMs, tierHours);
  const rate = highRate(world, item, hours);
  return { ...newOffer(world, sequence), type, item, count, reward: count * ((price * rate + 50n) / 100n),
    rewardRate: Number(rate), rewardMs, tierHours, hours,
    ...((world.orders.boost[item] ?? 0) > 0 && { boosted: true }) };
}

// One level-1 station without technology, in hundredths per hour, rounded like forecastHourlyProduction.
export function baseHourlyOutput(id) {
  const duration = BigInt(catalog.items[id].durationMs);
  return (BigInt(catalog.items[id].output) * 360_000_000n + duration / 2n) / duration;
}

// The target is priced at quality 1. Count = max(1, min(ceil(V / 2U), ceil(C0 × H / 100))) with C0 its base
// output and H drawn from 8–24 whole hours (no first-order cap); for a timed challenge the second bound is at
// least one hour of its chain output. An unlock challenge outlives farm sales, so it does not grow with the
// farm. rate = 130 + L tenths; reward = count × floor((U × rate + 5) / 10); rewardMs uses C0 and H.
function makeChallenge(world, target, sequence, origin = 'timed') {
  const price = BigInt(catalog.items[target].price);
  const byValue = ceilDiv(world.productionValue, 2n * price);
  const hourly = baseHourlyOutput(target);
  const hours = challengeOrderHours(world, sequence);
  const byHours = ceilDiv(hourly * hours, 100n);
  const oneHour = origin === 'timed' ? ceilDiv(chainHourlyOutput(world, target), 100n) : 0n;
  const count = orderCount(byValue, oneHour > byHours ? oneHour : byHours);
  const rate = 130n + premiumLevel(world);
  return { ...newOffer(world, sequence, false), type: 'challenge', origin, item: target, count,
    reward: count * ((price * rate + 5n) / 10n), rewardRate: Number(rate * 10n), bonus: 0n,
    rewardMs: rewardTime(count, hourly, hours) };
}

// A research draw that unlocks a product adds its unlock challenge in the same transaction. It takes no
// budget, limit or slot, never expires and cannot be replaced. Returns false (nothing added) for a non-product or a
// product another challenge already asks for.
export function addUnlockChallenge(world, item) {
  if (!isProduct(item) || world.orders.active.some((order) => order.type === 'challenge' && order.item === item)) {
    return false;
  }
  addOrder(world, makeChallenge(world, item, world.orders.sequence + 1n, 'unlock'));
  return true;
}

function addOrder(world, order, changes = {}) {
  const orders = world.orders;
  world.orders = { ...orders, ...changes, sequence: BigInt(order.id), active: [...orders.active, order] };
}

// The high order a timed checkpoint would add, or null: none below one budget hour left; with a free high
// slot and an unused candidate a new order; otherwise the offered high order with the smallest ID is withdrawn
// (`withdrawn`) and a new one drawn from the candidates unused without it. Nothing when every high order is
// accepted or no candidate remains.
function highPlan(world) {
  const orders = world.orders;
  if (remainingHours(world) < 1) return null;
  const unused = unusedCandidates(orders, 'high');
  if (ofType(orders, 'high').length < orderLimit(world) && unused.length) return { withdrawn: null, candidates: unused };
  const offered = offeredHigh(orders);
  if (!offered.length) return null;
  const withdrawn = offered.reduce((oldest, order) => BigInt(order.id) < BigInt(oldest.id) ? order : oldest);
  const candidates = unusedCandidates({ ...orders, active: orders.active.filter((order) => order !== withdrawn) }, 'high');
  return candidates.length ? { withdrawn, candidates } : null;
}

const addHighOrder = (world, item) =>
  addOrder(world, makeOffer(world, item, world.orders.sequence + 1n), { generated: world.orders.generated + 1 });

// The first product's order: one high order for that product while budget and a free slot remain.
function generateFirstOrder(world, item) {
  const orders = world.orders;
  if (remainingHours(world) < 1 || ofType(orders, 'high').length >= orderLimit(world) ||
    !unusedCandidates(orders, 'high').includes(item)) return false;
  addHighOrder(world, item);
  return true;
}

// A withdrawn or rotated order returns nothing and spends no boost.
function generateHighOrder(world) {
  const plan = highPlan(world);
  if (!plan) return false;
  if (plan.withdrawn) {
    const orders = world.orders;
    world.orders = { ...orders, active: orders.active.filter((order) => order !== plan.withdrawn) };
  }
  addHighOrder(world, chooseItem(world, plan.candidates));
  return true;
}

// Each timed checkpoint: (1) a new or rotated high order (highPlan); (2) one challenge (T1) when allowed;
// (3) a normal order only if today's generated high orders had reached orderLimit when the checkpoint began.
// Products of different types do not exclude each other.
function generateOrder(world, atMs = world.clockMs) {
  const normalReady = world.orders.generated >= orderLimit(world);
  let generated = generateHighOrder(world);
  if (canGenerateChallenge(world, atMs)) {
    addOrder(world, makeChallenge(world, challengeTarget(world), world.orders.sequence + 1n));
    generated = true;
  }
  if (normalReady && canGenerateNormal(world.orders)) {
    const item = chooseItem(world, unusedCandidates(world.orders, 'normal'));
    addOrder(world, makeOffer(world, item, world.orders.sequence + 1n, 'normal'));
    generated = true;
  }
  return generated;
}

// The timeline calls this once all simultaneous completions are in stock and valued.
export function recordOrderProduction(world, id, atMs = world.clockMs) {
  if (!recordOrderAcquisition(world, id) || world.orders.nextAttemptMs !== null) return false;
  world.orders = { ...world.orders, nextAttemptMs: atMs + intervalMs };
  return generateFirstOrder(world, id);
}

export function attemptScheduledOrder(world, atMs = world.clockMs) {
  const due = world.orders.nextAttemptMs;
  if (due === null || atMs !== due) return false;
  world.orders = { ...world.orders, nextAttemptMs: due + intervalMs };
  return generateOrder(world, atMs);
}

const capsulesPerRushMinute = 100n;
const rushMinuteMs = 60_000;
// dayEndMs may be passed as a number or as { dayEndMs }; anything else skips the day-end check.
const rushDayEnd = (value) => typeof value === 'number' ? value
  : typeof value?.dayEndMs === 'number' ? value.dayEndMs : undefined;

// The pending checkpoint may be rushed when the timer runs, it falls before the local day ends (when the
// caller supplies dayEndMs, the operating-clock time of the next local midnight) and generating at the
// current clock would add an order: a new or rotated high order, a challenge, or (once today's generated
// high orders reached orderLimit) a normal order. Challenge cooldown is checked at clockMs.
function rushDueMs(world, dayEndMs) {
  const orders = world.orders;
  const due = orders.nextAttemptMs;
  if (due === null || due <= world.clockMs || (dayEndMs !== undefined && due >= dayEndMs)) return null;
  const ready = highPlan(world) !== null || canGenerateChallenge(world, world.clockMs) ||
    (orders.generated >= orderLimit(world) && canGenerateNormal(orders));
  return ready ? due : null;
}

// Capsule price to reach dueMs from clockMs now: 100 per started minute left, at least one minute.
export const capsuleRushCostAt = (dueMs, clockMs) =>
  BigInt(Math.max(1, Math.ceil((dueMs - clockMs) / rushMinuteMs))) * capsulesPerRushMinute;

// Capsules to bring the next checkpoint forward: 100 per started minute left. Returned even when the
// holding is short (rushOrder refuses then); null when the checkpoint cannot be rushed.
export function orderRushCost(world, dayEndMs) {
  const due = rushDueMs(world, rushDayEnd(dayEndMs));
  if (due === null) return null;
  return capsuleRushCostAt(due, world.clockMs);
}

// Spend capsules to run the next checkpoint now; later checkpoints follow 30 minutes after the clock.
// The world clock, production and day changes do not move. A refusal changes nothing.
export function rushOrder(world, dayEndMs) {
  const cost = orderRushCost(world, dayEndMs);
  if (cost === null || (world.capsules ?? 0n) < cost) return false;
  const before = { orders: world.orders, capsules: world.capsules };
  world.capsules = (world.capsules ?? 0n) - cost;
  world.orders = { ...world.orders, nextAttemptMs: world.clockMs + intervalMs };
  if (generateOrder(world, world.clockMs)) {
    recordCapsulesSpent(world, cost);
    return true;
  }
  world.orders = before.orders;
  world.capsules = before.capsules;
  return false;
}

// Capsules to end the challenge cooldown now: 100 per started minute left; null while there is no
// running cooldown or a timed challenge order exists.
export function challengeCooldownRushCost(world) {
  const orders = world.orders;
  if (!challengeHeld(orders, world.clockMs) || timedChallenges(orders).length > 0) return null;
  return capsuleRushCostAt(orders.challengeHoldUntilMs, world.clockMs);
}

// Spend capsules to end the challenge cooldown; when a challenge is allowed right now, one is added as at a
// checkpoint. The next checkpoint, world clock, production and day changes do not move. expectedCost is the
// price the player confirmed; any other price, or a refusal, changes nothing.
export function rushChallengeCooldown(world, expectedCost) {
  const cost = challengeCooldownRushCost(world);
  if (cost === null || cost !== expectedCost || (world.capsules ?? 0n) < cost) return false;
  world.capsules = (world.capsules ?? 0n) - cost;
  world.orders = { ...world.orders, challengeHoldUntilMs: null };
  if (canGenerateChallenge(world, world.clockMs)) {
    addOrder(world, makeChallenge(world, challengeTarget(world), world.orders.sequence + 1n));
  }
  recordCapsulesSpent(world, cost);
  return true;
}

// The running product batch that ends first, with its slot location ({ type, kind, index }).
function earliestProductBatch(world) {
  let found = null;
  const scan = (groups, type) => {
    for (const [kind, slots] of Object.entries(groups ?? {}) as [string, any][]) {
      slots.forEach((slot, index) => {
        const batch = slot?.batch;
        if (batch && isProduct(batch.id) && (!found || batch.end < found.batch.end)) {
          found = { batch, source: { type, kind, index } };
        }
      });
    }
  };
  scan(world.stations, 'station');
  scan(world.facilities, 'facility');
  return found;
}

// Read-only forecast of today's remaining order slots, one entry each, in generation order.
// dayEndMs is the next local midnight mapped onto the operating clock (supplied by the view).
// Below one budget hour left: the day's limit, then what the next checkpoint brings (challenge or normal).
// Before the first product: the first order and the free high slots after it. Otherwise one entry per free
// high slot; with none free, the next rotation while a high order is offered, else slotsFull.
export function orderPlaceholders(world, dayEndMs) {
  const orders = world.orders;
  const limit = orderLimit(world);
  if (remainingHours(world) < 1) {
    const placeholders = [{ kind: 'dailyLimit', dueMs: dayEndMs }];
    const dueMs = orders.nextAttemptMs;
    if (dueMs === null || dueMs >= dayEndMs) return placeholders;
    // Normal orders only come once today's generated high orders reached orderLimit; without that only a
    // challenge can come.
    const normalReady = orders.generated >= limit;
    let kind = 'noCandidate';
    if (canGenerateChallenge(world, dueMs) || (normalReady && canGenerateNormal(orders))) kind = 'scheduled';
    else if (!normalReady) return placeholders;
    else if (ofType(orders, 'normal').length >= normalOrderLimit) kind = 'slotsFull';
    placeholders.push({ kind, dueMs });
    return placeholders;
  }
  const free = limit - ofType(orders, 'high').length;
  const placeholders = [];
  if (orders.nextAttemptMs === null) {
    const found = earliestProductBatch(world);
    placeholders.push({ kind: 'firstProduct', batch: found?.batch ?? null, source: found?.source ?? null });
    for (let i = 1; i < free; i += 1) placeholders.push({ kind: 'afterFirst', afterMinutes: i * intervalMs / 60000 });
    return placeholders;
  }
  if (free <= 0) {
    const dueMs = orders.nextAttemptMs;
    if (!offeredHigh(orders).length) return [{ kind: 'slotsFull', dueMs }];
    return [{ kind: dueMs >= dayEndMs ? 'tomorrow' : 'scheduled', dueMs }];
  }
  const unused = unusedCandidates(orders, 'high').length;
  for (let i = 0; i < free; i += 1) {
    const dueMs = orders.nextAttemptMs + i * intervalMs;
    if (unused <= i) placeholders.push({ kind: 'noCandidate', dueMs });
    else if (dueMs >= dayEndMs) placeholders.push({ kind: 'tomorrow', dueMs });
    else placeholders.push({ kind: 'scheduled', dueMs });
  }
  return placeholders;
}

const lookup = (world, id) => world.orders.active.find((order) => order.id === id);

export function activeMerchantHoldQuantity(world, item) {
  const hold = world.merchantHold;
  const batch = world.merchant?.batch;
  return hold && batch && hold.id === item && hold.run === world.completedRuns &&
    hold.batchId === batch.id && batch.wanted?.id === item ? hold.count : 0n;
}

function deliverable(world, order) {
  return order?.status === 'locked' &&
    (world.inventory[order.item] ?? 0n) - activeMerchantHoldQuantity(world, order.item) >= order.count;
}

export const canDeliverOrder = (world, id) => deliverable(world, lookup(world, id));
export const hasDeliverableOrder = (world) => world.orders.active.some((order) => deliverable(world, order));

function updateOffer(world, previous, next, changes = {}) {
  const orders = world.orders;
  world.orders = { ...orders, ...changes, active: orders.active.map((order) => order === previous ? next : order) };
}

// A high order needs its hours within the remaining budget. Accepting it uses them, records the day in
// acceptDay and withdraws every offered high order that no longer fits the budget left.
export function acceptOrder(world, id) {
  const order = lookup(world, id);
  if (order?.status !== 'offered') return false;
  if (order.type === 'high') {
    if (order.hours > remainingHours(world)) return false;
    const { day, acceptedHours } = world.orders;
    updateOffer(world, order, { ...order, status: 'locked', ...(day !== null && { acceptDay: day }) },
      { acceptedHours: acceptedHours + order.hours });
    const left = remainingHours(world);
    const orders = world.orders;
    world.orders = { ...orders, active: orders.active.filter((entry) =>
      entry.type !== 'high' || entry.status !== 'offered' || entry.hours <= left) };
    return true;
  }
  updateOffer(world, order, { ...order, status: 'locked' });
  // Accepting a timed challenge withdraws other offered timed challenges (older saves may hold several);
  // unlock challenges stay.
  if (isTimedChallenge(order)) {
    const orders = world.orders;
    world.orders = { ...orders, active: orders.active.filter((entry) =>
      !isTimedChallenge(entry) || entry.status !== 'offered') };
  }
  return true;
}

function endOrder(world, order) {
  const orders = world.orders;
  world.orders = { ...orders, active: orders.active.filter((entry) => entry !== order) };
}

export function abandonOrder(world, id) {
  const order = lookup(world, id);
  if (order?.status !== 'locked') return false;
  endOrder(world, order);
  // A high order accepted today returns its budget hours; one accepted on an earlier day returns nothing.
  if (order.type === 'high' && order.acceptDay !== undefined && order.acceptDay === world.orders.day) {
    world.orders = { ...world.orders, acceptedHours: world.orders.acceptedHours - order.hours };
  }
  // An abandoned timed challenge stops timed challenges for two hours; day changes and farm sales keep it.
  // An abandoned unlock challenge is simply removed; its product returns to the timed challenge pool.
  if (isTimedChallenge(order)) {
    world.orders = { ...world.orders, challengeHoldUntilMs: world.clockMs + challengeCooldownMs };
  }
  return true;
}

export function deliverOrder(world, id, expectedReward?) {
  const order = lookup(world, id);
  if (!deliverable(world, order)) return false;
  const rewards = orderDeliveryRewards(world, order);
  if (!matchesOrderReward(world, order, expectedReward, rewards)) return false;
  const { item, count, reward } = order;
  world.inventory[item] -= count;
  world.coins += reward;
  world.stats.sold += count;
  world.stats.revenue += reward;
  world.stats.lifetimeRevenue += reward;
  world.stats.ordersCompleted += 1n;
  world.stats.orderRevenue = (world.stats.orderRevenue ?? 0n) + reward;
  world.stats.lifetimeOrderRevenue = (world.stats.lifetimeOrderRevenue ?? 0n) + reward;
  if (rewards.research > 0n) world.basicResearchPoints += rewards.research;
  if (rewards.shells > 0n) world.decorationShells += rewards.shells;
  endOrder(world, order);
  const orders = world.orders;
  if (order.type === 'high') {
    // Delivered reward time drives the product's decay; a boosted order spends one boost.
    world.orders = { ...orders, deliveredMs: { ...orders.deliveredMs, [item]: (orders.deliveredMs[item] ?? 0) + order.rewardMs },
      ...(order.boosted && { boost: spendBoost(orders, item) }) };
  } else if (order.type === 'challenge') {
    world.orders = { ...orders, boost: { ...orders.boost, [item]: challengeBoostOrders } };
    // Record each product's first completed challenge (either origin) for achievement counts and save compatibility.
    const claimed = world.challengeCapsuleItems ?? [];
    if (!claimed.includes(item)) {
      world.challengeCapsuleItems = [...claimed, item];
    }
  }
  recordDailyEvent(world, 'dailyOrders', 1);
  return true;
}

// An offered order whose free stock (minus the merchant hold) covers its count can be accepted and
// delivered in one action with the same settlement as accepting and then delivering it; a high order also
// needs its hours within the remaining budget.
export function canDeliverOffered(world, id) {
  const order = lookup(world, id);
  return order?.status === 'offered' && (order.type !== 'high' || order.hours <= remainingHours(world)) &&
    (world.inventory[order.item] ?? 0n) - activeMerchantHoldQuantity(world, order.item) >= order.count;
}

export function deliverOfferedOrder(world, id, expectedReward?) {
  if (!canDeliverOffered(world, id)) return false;
  const order = lookup(world, id);
  if (!matchesOrderReward(world, order, expectedReward)) return false;
  acceptOrder(world, id);
  return deliverOrder(world, id, expectedReward);
}

// Challenges (either origin) cannot be replaced; a high order needs at least one budget hour left to draw
// its new hours.
function replacementCandidates(world, order) {
  const orders = world.orders;
  if (order?.status !== 'offered' || order.type === 'challenge' ||
    orders.replaced >= orderReplacementLimit(world) || (order.type === 'high' && remainingHours(world) < 1)) return [];
  if (eligibleCandidates(orders).length < 3) return [];
  return unusedCandidates(orders, order.type);
}

export const canReplaceOrder = (world, id) => replacementCandidates(world, lookup(world, id)).length > 0;

export function replaceOrder(world, id) {
  const previous = lookup(world, id);
  const candidates = replacementCandidates(world, previous);
  if (!candidates.length) return false;
  const sequence = world.orders.sequence + 1n;
  const item = chooseItem(world, candidates);
  // The replaced order is left out of the tier counts; generated and acceptedHours stay.
  const next = makeOffer(world, item, sequence, previous.type, previous);
  updateOffer(world, previous, next, { sequence, replaced: world.orders.replaced + 1 });
  return true;
}

export function orderItemTags(world) {
  const products = new Set();
  const materials = new Set();
  const counts = new Map();
  for (const order of world.orders.active) {
    if (order.status !== 'locked' || !catalog.items[order.item]) continue;
    products.add(order.item);
    const seen = new Set([order.item]);
    const pending = [order.item];
    while (pending.length) {
      const inputs = catalog.items[pending.pop()]?.inputs;
      for (const item of Object.keys(inputs ?? {})) {
        materials.add(item);
        if (seen.has(item)) continue;
        seen.add(item);
        pending.push(item);
      }
    }
    for (const item of seen) counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  return { products, materials, counts };
}

function requireField(condition, field) {
  if (!condition) throw new TypeError('Invalid order record: ' + field);
}

function orderAmount(value, field, minimum) {
  requireField(typeof value === 'bigint' || (typeof value === 'string' && decimal.test(value)), field);
  const amount = BigInt(value);
  requireField(amount >= minimum, field);
  return amount;
}

export function restoreOrders(raw, world, parseAmount = orderAmount) {
  if (raw === undefined) {
    const days = [localCalendarDay(world.wallAnchorMs), world.merchant?.day, world.market?.day, world.managers?.day];
    const day = days.filter(validCalendarDay).sort().at(-1) ?? null;
    const evidence = new Set([...Object.keys(world.inventory), ...Object.keys(world.merchant?.produced ?? {})]);
    return { ...newOrders(day), candidates: [...evidence].filter(isProduct).sort() };
  }
  requireField(raw !== null && typeof raw === 'object' && !Array.isArray(raw), 'orders');
  const { day, generated, replaced, nextAttemptMs, candidates, active } = raw;
  // The old day-long challengeHold flag (any value) migrates to no cooldown.
  const challengeHoldUntilMs = Object.hasOwn(raw, 'challengeHoldUntilMs') ? raw.challengeHoldUntilMs : null;
  requireField(challengeHoldUntilMs === null || Number.isSafeInteger(challengeHoldUntilMs), 'challengeHoldUntilMs');
  // Saves from before the order budget (no acceptedHours) start with none used today; their delivery counts
  // become 12 hours of delivered reward time each, keeping the decay step. Saves from before order balancing
  // start with no deliveries or boosts.
  const legacy = !Object.hasOwn(raw, 'acceptedHours');
  const acceptedHours = legacy ? 0 : raw.acceptedHours;
  requireField(Number.isInteger(acceptedHours) && acceptedHours >= 0 && acceptedHours <= highBudgetHours(world),
    'acceptedHours');
  const deliveredMs = legacy
    ? Object.fromEntries(Object.entries(productCounts(Object.hasOwn(raw, 'delivered') ? raw.delivered : {}, 'delivered'))
      .map(([item, count]: [string, any]) => [item, count * decayStepMs]))
    : productCounts(raw.deliveredMs, 'deliveredMs');
  requireField(Object.values(deliveredMs).every(Number.isSafeInteger), 'deliveredMs');
  const boost = productCounts(Object.hasOwn(raw, 'boost') ? raw.boost : {}, 'boost');
  // Saves from before order capacity start empty; the app records current capacity on load.
  const rawCapacity = Object.hasOwn(raw, 'capacity') ? raw.capacity : {};
  requireField(rawCapacity !== null && typeof rawCapacity === 'object' && !Array.isArray(rawCapacity), 'capacity');
  requireField(Array.isArray(candidates), 'candidates');
  const capacity = Object.fromEntries(Object.entries(rawCapacity).map(([item, peak]) => {
    requireField(isProduct(item) && candidates.includes(item), 'capacity.' + item);
    return [item, parseAmount(peak, 'orders.capacity.' + item, 0n)];
  }));
  requireField(day === null || validCalendarDay(day), 'day');
  requireField(Number.isSafeInteger(generated) && generated >= 0, 'generated');
  requireField(Number.isInteger(replaced) && replaced >= 0 && replaced <= orderReplacementLimit(world), 'replaced');
  const sequence = parseAmount(raw.sequence, 'orders.sequence', 0n);
  requireField(sequence >= BigInt(generated + replaced), 'sequence');
  requireField(Array.isArray(candidates) && Array.from(candidates).every(isProduct), 'candidates');
  const eligible = new Set(candidates);
  requireField(eligible.size === candidates.length, 'candidates');
  requireField(nextAttemptMs === null || (Number.isSafeInteger(nextAttemptMs) && nextAttemptMs > world.clockMs &&
    nextAttemptMs - world.clockMs <= intervalMs && eligible.size > 0), 'nextAttemptMs');
  // Before this run's first order checkpoint only unlock challenges (kept across farm sales) can exist.
  const unlockRecord = (order) => order !== null && typeof order === 'object' && order.type === 'challenge' &&
    order.origin === 'unlock';
  requireField(Array.isArray(active) && (nextAttemptMs !== null || active.every(unlockRecord)), 'active');
  // Timed challenges keep the old restore limit; unlock challenges have none.
  const limits = { high: orderLimit(world), normal: normalOrderLimit, timed: challengeOrderLimit, unlock: Infinity };
  const ids = new Set();
  const items = { high: new Set(), normal: new Set(), timed: new Set(), unlock: new Set() };
  const restored = Array.from(active, (order: any, index) => {
    const field = 'orders.active.' + index;
    requireField(order !== null && typeof order === 'object' && !Array.isArray(order), field);
    const { id, item, status } = order;
    const type = Object.hasOwn(order, 'type') ? order.type : 'high';
    requireField(orderTypes.has(type), field + '.type');
    // Challenges saved before origins are timed challenges.
    const origin = type !== 'challenge' ? null : Object.hasOwn(order, 'origin') ? order.origin : 'timed';
    requireField(origin === null || challengeOrigins.has(origin), field + '.origin');
    const bucket = origin ?? type;
    requireField(items[bucket].size < limits[bucket], field + '.type');
    requireField(typeof id === 'string' && decimal.test(id) && id !== '0' &&
      BigInt(id) <= sequence && !ids.has(id), field + '.id');
    // Challenge targets may be any catalog product here; ones not researched are removed below.
    requireField((type === 'challenge' ? isProduct(item) : eligible.has(item)) && !items[bucket].has(item),
      field + '.item');
    requireField(status === 'offered' || status === 'locked', field + '.status');
    ids.add(id);
    items[bucket].add(item);
    const restoredOrder: any = { id, type, item, status, count: parseAmount(order.count, field + '.count', 1n),
      reward: parseAmount(order.reward, field + '.reward', 1n) };
    if (Object.hasOwn(order, 'shellReward')) {
      requireField(order.shellReward === true, field + '.shellReward');
      restoredOrder.shellReward = true;
    }
    // Orders saved before reward rates have none; it is not reconstructed.
    if (Object.hasOwn(order, 'rewardRate')) {
      requireField(Number.isSafeInteger(order.rewardRate) && order.rewardRate >= 100, field + '.rewardRate');
      restoredOrder.rewardRate = order.rewardRate;
    }
    // A legacy stored standard time is checked and dropped.
    if (Object.hasOwn(order, 'standardMs')) {
      requireField(Number.isSafeInteger(order.standardMs) && order.standardMs > 0, field + '.standardMs');
    }
    // Orders saved before reward times get one computed once: hourly output from the recorded peak (the
    // product's base output for challenges or without a positive peak), capped at 24 h (normal 4 h).
    if (Object.hasOwn(order, 'rewardMs')) {
      requireField(Number.isSafeInteger(order.rewardMs) && order.rewardMs > 0, field + '.rewardMs');
      restoredOrder.rewardMs = order.rewardMs;
    } else {
      const peak = type === 'challenge' ? 0n : capacity[item] ?? 0n;
      restoredOrder.rewardMs = rewardTime(restoredOrder.count, peak > 0n ? peak : baseHourlyOutput(item),
        type === 'normal' ? normalHours[1] : 24n);
    }
    // Orders saved before the order budget keep at least their old base research points.
    if (legacy) restoredOrder.legacyResearch = legacyResearchPoints(type, origin, restoredOrder.rewardMs);
    else if (Object.hasOwn(order, 'legacyResearch')) {
      restoredOrder.legacyResearch = parseAmount(order.legacyResearch, field + '.legacyResearch', 0n);
    }
    if (type === 'high') {
      if (legacy) {
        // Their budget hours come from the reward time (at most 24); the tier is the smallest that holds them.
        // They get no acceptDay (abandoning returns nothing) and no boosted mark (the boost was spent).
        restoredOrder.hours = budgetHours(restoredOrder.rewardMs, 24);
        restoredOrder.tierHours = highTiers.flat().find((hours) => hours >= restoredOrder.hours);
        return restoredOrder;
      }
      const { tierHours, hours } = order;
      requireField(tierHourValues.has(tierHours), field + '.tierHours');
      requireField(Number.isInteger(hours) && hours >= 1 && hours <= tierHours, field + '.hours');
      Object.assign(restoredOrder, { tierHours, hours });
      if (Object.hasOwn(order, 'acceptDay')) {
        requireField(status === 'locked' && validCalendarDay(order.acceptDay), field + '.acceptDay');
        restoredOrder.acceptDay = order.acceptDay;
      }
      if (Object.hasOwn(order, 'boosted')) {
        requireField(order.boosted === true, field + '.boosted');
        restoredOrder.boosted = true;
      }
      return restoredOrder;
    }
    if (type !== 'challenge') return restoredOrder;
    // Challenges saved before order balancing have no coin bonus; a legacy coin bonus stays included in the
    // saved reward. Legacy pioneer rewards and stored capsules are checked and dropped.
    parseAmount(Object.hasOwn(order, 'pioneer') ? order.pioneer : '0', field + '.pioneer', 0n);
    parseAmount(Object.hasOwn(order, 'capsules') ? order.capsules : '0', field + '.capsules', 0n);
    return { ...restoredOrder, origin,
      bonus: parseAmount(Object.hasOwn(order, 'bonus') ? order.bonus : '0', field + '.bonus', 0n) };
  });
  // An accepted timed challenge never coexists with another timed challenge order.
  const timed = restored.filter(isTimedChallenge);
  requireField(!timed.some((order) => order.status === 'locked') || timed.length === 1, 'active.challenge');
  // Challenges for products not researched are removed; older saves get no unlock challenges.
  const researched = new Set(world.unlocked ?? []);
  return { day, generated, replaced, acceptedHours, sequence, candidates: [...candidates].sort(), capacity,
    nextAttemptMs, active: restored.filter((order) => order.type !== 'challenge' || researched.has(order.item)),
    deliveredMs, boost, challengeHoldUntilMs };
}

// Product ID → positive integer.
function productCounts(value, field) {
  requireField(value !== null && typeof value === 'object' && !Array.isArray(value), field);
  return Object.fromEntries(Object.entries(value).map(([item, count]: [string, any]) => {
    requireField(isProduct(item) && Number.isSafeInteger(count) && count > 0, field + '.' + item);
    return [item, count];
  }));
}
