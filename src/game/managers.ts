import catalog from '../content/game-data.json' with { type: 'json' };
import { accountRandom } from './account-random.ts';
import { grantCapsules } from './capsules.ts';
import { recordAchievementStat, recordDailyEvent } from './daily-task-pool.ts';
import { managerCapsuleLimit, shareCapsules } from './house-capsules.ts';
import {
  managerAffinityLevel, managerAffinityThreshold, managerOrderDecayFloor, managerPassiveLevel, managerRewardLevelCap,
} from './manager-affinity.ts';
import { managerDefaultGenders, managerIds } from './manager-roster.ts';
import { marketUnitPrice, validCalendarDay } from './market.ts';
import { orderItemTags, recordOrderAcquisition } from './orders.ts';
import { availableToProduce, settleProduction } from './world.ts';

export {
  managerAffinityLevel, managerAffinityThreshold, managerAffinityThresholds, managerPassiveLevel, managerRewardLevelCap,
} from './manager-affinity.ts';

export { managerDefaultGenders, managerIds };

export const managerDailyCap = 30_000n;
export const managerWishUnlockCount = 10;
const affinityUnitCosts = [100n, 100n, 100n, 1_000n, 10_000n, 100_000n,
  1_000_000n, 10_000_000n, 50_000_000n, 300_000_000n].map((goldPerPoint) => goldPerPoint / 100n);
const capsuleRanges = [[0n, 100n], [0n, 200n], [50n, 300n], [150n, 450n], [250n, 600n], [400n, 850n],
  [600n, 1_100n], [800n, 1_400n], [1_100n, 1_800n], [1_400n, 2_200n], [1_800n, 2_700n]];
const giftQuoteTerms = ['day', 'run', 'spent', 'unitPrice', 'dailyCap', 'gain', 'affinityCharge', 'affinityRemainder', 'returnValue'];
const min = (a, b) => a < b ? a : b;

function newRelationship(gender) {
  return { gender, affinity: 0n, dailyGain: 0n, affinityRemainder: 0n, wants: [],
    currentReturn: 0n, readyReturn: 0n, sequence: 0n, readyCapsules: 0n };
}

export function newManagers(day = null, { legacyAllFemale = false } = {}) {
  return { day: validCalendarDay(day) ? day : null, spent: 0n, affinitySpent: 0n,
    roles: Object.fromEntries(managerIds.map((id) =>
      [id, newRelationship(legacyAllFemale && id !== 'orders' ? 'female' : managerDefaultGenders[id])])) };
}

export function managerDailyAffinityCap(world) {
  return managerDailyCap + BigInt(managerPassiveLevel(world, 'estate')) * 1_500n;
}

const passiveEffects = {
  field: (level) => ({ chanceBp: 200 * level }),
  livestock: (level) => ({ rateBp: 150 * level }),
  fish: (level) => ({ chanceBp: 100 * level }),
  mine: (level) => ({ rateBp: 150 * level }),
  processing: (level) => ({ chanceBp: 150 * level }),
  refining: (level) => ({ chanceBp: 150 * level }),
  warehouse: (level) => ({ slots: level }),
  merchant: (level) => ({ budgetPercent: 5 * level, slots: Math.floor(level / 3),
    wantedLowTickets: 10 - Math.floor(level / 2), wantedHighTickets: 10 + Math.floor(level / 2),
    expeditionBonusPercent: 3 * level }),
  orders: (level) => ({ researchBonusPercent: 2 * level, decayFloorPercent: managerOrderDecayFloor(level) }),
  research: (level) => ({ unlockChanceBp: 30 * level, doubleChanceBp: 200 * level }),
  estate: (level) => ({ dailyCapBonus: 15 * level, startingCoinsBonusPercent: 10 * level }),
  tasks: (level) => ({ stepMs: 60_000 + 3_000 * level }),
  construction: (level) => ({ lineDiscountPercent: level, decorDiscountPercent: level }),
  commerce: (level) => ({ markupBp: 500 * level }),
  entertainment: (level) => ({ incomeBp: 500 * level }),
  house: (level) => ({ capsuleLimitPercent: 2 * level }),
  robot: (level) => ({ rateBp: 100 * level }),
};

export function managerPassiveSummary(world, roleId) {
  if (!Object.hasOwn(passiveEffects, roleId)) return null;
  const level = managerPassiveLevel(world, roleId);
  const effect = passiveEffects[roleId];
  return { level, current: effect(level), next: level < managerRewardLevelCap ? effect(level + 1) : null };
}

const managerLevel = managerAffinityLevel;

export function managerAffinityUnitCost(level) {
  return affinityUnitCosts[Math.min(level, affinityUnitCosts.length - 1)];
}

function rewardLevel(level) {
  return Math.min(level, managerRewardLevelCap);
}

function affinityCeiling(affinity: bigint, dailyGain, dailyCap) {
  return affinity + dailyCap - dailyGain;
}

export function validManagerAffinityRemainder(affinity, dailyGain, remainder, dailyCap = managerDailyCap) {
  return dailyGain === dailyCap ? remainder === 0n
    : remainder < managerAffinityUnitCost(managerLevel(affinity));
}

function affinityFundingRemaining(world) {
  const remaining = world.productionValue - world.managers.affinitySpent;
  return remaining > 0n ? remaining : 0n;
}

function valueToDailyCap(world, id, dailyCap = managerDailyAffinityCap(world)) {
  let { affinity, dailyGain, affinityRemainder } = world.managers.roles[id];
  const limit = affinityCeiling(affinity, dailyGain, dailyCap);
  let value = 0n;
  for (let level = managerLevel(affinity); affinity < limit; level += 1) {
    const end: bigint = min(limit, managerAffinityThreshold(level + 1));
    value += (end - affinity) * managerAffinityUnitCost(level);
    affinity = end;
  }
  return value - affinityRemainder;
}

function affinityOffer(role, giftValue, multiplier, dailyCap) {
  const limit = affinityCeiling(role.affinity, role.dailyGain, dailyCap);
  if (limit === role.affinity) return { gain: 0n, affinityCharge: 0n, affinityRemainder: 0n };

  const weightedGift = giftValue * multiplier;
  let remaining = role.affinityRemainder + weightedGift;
  let affinity = role.affinity;
  for (let level = managerLevel(affinity); affinity < limit; level += 1) {
    const end = min(limit, managerAffinityThreshold(level + 1));
    const price = managerAffinityUnitCost(level);
    const gain = min(end - affinity, remaining / price);
    remaining -= gain * price;
    affinity += gain;
    if (affinity < end) break;
  }

  const capped = affinity === limit;
  // Only whole gifted gold is charged against production. Anything above the cap is an ordinary gift.
  const affinityCharge = capped ? (weightedGift - remaining + multiplier - 1n) / multiplier : giftValue;
  return { gain: affinity - role.affinity, affinityCharge, affinityRemainder: capped ? 0n : remaining };
}

function setRelationship(world, id, next) {
  const managers = world.managers;
  world.managers = { ...managers, roles: { ...managers.roles, [id]: next } };
}

function drawWants(world, id, day, candidates) {
  const random = accountRandom(world.accountSeed, `manager-wants:${id}:${day}`, world.completedRuns);
  const count = 1 + Number(random(3n));
  const pool = [...candidates];
  for (let index = 0; index < count; index += 1) {
    const swap = index + Number(random(BigInt(pool.length - index)));
    [pool[index], pool[swap]] = [pool[swap], pool[index]];
  }
  return pool.slice(0, count);
}

function drawCapsules(world, id, day, level) {
  const [low, high] = capsuleRanges[rewardLevel(level)];
  const random = accountRandom(world.accountSeed, `manager-capsule:${id}:${day}`, BigInt(world.completedRuns));
  return low + random(high - low + 1n);
}

// The calendar day after `day` (both YYYY-MM-DD, already validated).
function followingDay(day) {
  const date = new Date(day + 'T00:00:00.000Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function synchronizeManagerCalendar(world, day) {
  if (!validCalendarDay(day)) return;
  const previous = world.managers;
  const nextDay = previous.day === null || day > previous.day;
  const effectiveDay = nextDay ? day : previous.day;
  const pendingWishes = nextDay || managerIds.some((id) => previous.roles[id].wants.length === 0);
  const candidates = pendingWishes && world.accountSeed ? Object.keys(world.merchant.produced) : [];
  const draw = candidates.length > managerWishUnlockCount;
  if (!nextDay && !draw) return;
  candidates.sort();
  // A return gift is claimable only on the day after it was earned. Each settlement replaces the
  // unclaimed one; after a gap of more than one day the last earned return has already expired.
  const consecutive = nextDay && previous.day !== null && followingDay(previous.day) === day;
  const draws = managerIds.map((id) => {
    const role = previous.roles[id];
    return consecutive && world.accountSeed && role.dailyGain >= managerDailyCap
      ? drawCapsules(world, id, previous.day, managerLevel(role.affinity)) : 0n;
  });
  // All roles together stay within one daily limit, set by the houses and affinity at this moment.
  const capsules = draws.some((draw) => draw > 0n) ? shareCapsules(draws, managerCapsuleLimit(world).total) : draws;
  const roles = Object.fromEntries(managerIds.map((id, index) => {
    const role = previous.roles[id];
    const current = nextDay ? { ...role, dailyGain: 0n, affinityRemainder: 0n, wants: [],
      currentReturn: 0n, readyReturn: consecutive ? role.currentReturn : 0n,
      readyCapsules: capsules[index] } : role;
    return [id, draw && current.wants.length === 0
      ? { ...current, wants: drawWants(world, id, effectiveDay, candidates) } : current];
  }));
  world.managers = { ...previous, day: effectiveDay, roles };
}

export function resetManagerRun(world) {
  const managers = world.managers;
  const roles = Object.fromEntries(managerIds.map((id) => [id, { ...managers.roles[id], wants: [] }]));
  world.managers = { ...managers, spent: 0n, affinitySpent: 0n, roles };
}

export function managerGiftRemaining(world) {
  // Every operating income of the run funds gifts: warehouse sales, orders and expeditions.
  const balance = world.stats.revenue - (world.managers.spent as bigint);
  return balance > 0n ? balance : 0n;
}

export function managerGiftLimit(world, itemId) {
  const remaining = managerGiftRemaining(world);
  if (typeof itemId !== 'string' || !Object.hasOwn(catalog.items, itemId)) {
    return { available: 0n, maximum: 0n, unitPrice: 0n, remaining };
  }
  const available = availableToProduce(world, itemId);
  const unitPrice = marketUnitPrice(world, itemId);
  const maximum = unitPrice > 0n ? min(available, remaining / unitPrice) : 0n;
  return { available, maximum, unitPrice, remaining };
}

function returnCandidates(world, balance, firstOnly = false) {
  if (balance < 10n || !world.accountSeed) return [];
  const limit = balance / 10n;
  const candidates = [];
  const produced = Object.keys(world.merchant.produced);
  if (!firstOnly) produced.sort();
  for (const itemId of produced) {
    if (!Object.hasOwn(catalog.items, itemId)) continue;
    const price = marketUnitPrice(world, itemId);
    if (price <= 0n || price > limit) continue;
    candidates.push({ itemId, price });
    if (firstOnly) break;
  }
  return candidates;
}

export function managerStatus(world, id) {
  const { day, roles } = world.managers;
  if (typeof id !== 'string' || !Object.hasOwn(roles, id)) return null;
  const role = roles[id];
  const { gender, affinity, dailyGain, wants, currentReturn, readyReturn, sequence, readyCapsules } = role;
  const level = managerLevel(affinity);
  const dailyCap = managerDailyAffinityCap(world);
  const run = world.completedRuns;
  const claimable = readyCapsules > 0n || returnCandidates(world, readyReturn, true).length > 0;
  const claim = day && claimable ? { id, day, run, sequence } : null;
  return { id, day, run, gender, affinity, level, threshold: managerAffinityThreshold(level),
    nextThreshold: managerAffinityThreshold(level + 1),
    dailyGain, dailyCap, affinityFundingRemaining: affinityFundingRemaining(world),
    valueToDailyCap: valueToDailyCap(world, id, dailyCap), wants, currentReturn, readyReturn, readyCapsules,
    returnRate: 50 + 10 * rewardLevel(level), claim };
}

export function quoteManagerGift(world, id, itemId, count) {
  const { day, spent, roles } = world.managers;
  if (!day || typeof id !== 'string' || !Object.hasOwn(roles, id) || typeof count !== 'bigint' || count <= 0n) return null;
  const { maximum, unitPrice } = managerGiftLimit(world, itemId);
  if (count > maximum) return null;
  const role = roles[id];
  const value = count * unitPrice;
  const wanted = role.wants.includes(itemId);
  const dailyCap = managerDailyAffinityCap(world);
  const progress = affinityOffer(role, min(value, affinityFundingRemaining(world)), wanted ? 2n : 1n, dailyCap);
  const level = managerLevel(role.affinity + progress.gain);
  return { id, itemId, count, day, run: world.completedRuns, spent, unitPrice, dailyCap, value, ...progress,
    returnValue: value * BigInt(5 + rewardLevel(level)), level, wanted };
}

export function giftManager(world, expected) {
  const quote = quoteManagerGift(world, expected?.id, expected?.itemId, expected?.count);
  if (!quote || giftQuoteTerms.some((key) => quote[key] !== expected[key])) return false;
  const { id, itemId, count, value, gain, affinityCharge, affinityRemainder, returnValue } = quote;
  const role = world.managers.roles[id];
  world.inventory[itemId] -= count;
  setRelationship(world, id, { ...role, affinity: role.affinity + gain, dailyGain: role.dailyGain + gain,
    affinityRemainder, currentReturn: role.currentReturn + returnValue });
  world.managers.spent += value;
  world.managers.affinitySpent += affinityCharge;
  recordDailyEvent(world, 'dailyGift', 1);
  return quote;
}

// Items of accepted orders and every upstream material stay out of gifting to everyone.
export function giftAllProtectedItems(world) {
  const { products, materials } = orderItemTags(world);
  return new Set([...products, ...materials]);
}

// giftManager replaces `managers` before touching its totals and mutates only `inventory`,
// so a shallow copy with its own inventory keeps the original world untouched.
function giftAllWorld(world) {
  return { ...world, inventory: { ...world.inventory } };
}

// Roles still short of today's cap, largest shortfall first, then in managerIds order.
function rolesByShortfall(world, ids) {
  const dailyCap = managerDailyAffinityCap(world);
  return ids.map((id): any[] => [id, valueToDailyCap(world, id, dailyCap), managerIds.indexOf(id)])
    .filter(([, shortfall]) => shortfall > 0n)
    .sort(([, a, first], [, b, second]) => a > b ? -1 : a < b ? 1 : first - second)
    .map(([id]) => id);
}

// Unprotected items with stock to give, most available first, then by item ID.
function giftableItems(world, protectedItems) {
  return Object.keys(world.inventory).filter((itemId) => !protectedItems.has(itemId))
    .map((itemId): any[] => [itemId, managerGiftLimit(world, itemId).available])
    .filter(([, available]) => available > 0n)
    .sort(([first, a], [second, b]) => a > b ? -1 : a < b ? 1 : first < second ? -1 : first > second ? 1 : 0)
    .map(([itemId]) => itemId);
}

// The fewest pieces that yield the largest gain this item can still give the role
// (reaching the daily cap whenever stock, the shared quota and funding allow).
function leastGiftForMostGain(world, id, itemId) {
  const { maximum } = managerGiftLimit(world, itemId);
  if (maximum <= 0n) return null;
  let best = quoteManagerGift(world, id, itemId, maximum);
  if (!best || best.gain <= 0n) return null;
  const target = best.gain;
  let low = 1n;
  let high = maximum;
  while (low < high) {
    const middle = (low + high) / 2n;
    const quote = quoteManagerGift(world, id, itemId, middle);
    if (quote.gain >= target) {
      high = middle;
      best = quote;
    } else {
      low = middle + 1n;
    }
  }
  return best;
}

function addPlannedGift(plan, byKey, quote) {
  const key = quote.id + '\n' + quote.itemId;
  const previous = byKey.get(key);
  if (previous) {
    previous.count += quote.count;
    return;
  }
  const gift = { id: quote.id, itemId: quote.itemId, count: quote.count };
  plan.push(gift);
  byKey.set(key, gift);
}

// Splits what is left so every role's total gift value ends near one level: roles that received
// least are topped up first (water filling). Whole pieces only, so a little may stay unspent.
function evenGiftAll(simulation, items, received, give) {
  let pool = managerGiftRemaining(simulation);
  let stockValue = 0n;
  for (const itemId of items) {
    const { available, unitPrice } = managerGiftLimit(simulation, itemId);
    stockValue += available * unitPrice;
  }
  if (stockValue < pool) pool = stockValue;
  if (pool <= 0n) return;
  const order = managerIds.map((id, index): any[] => [id, received.get(id) ?? 0n, index])
    .sort(([, a, first], [, b, second]) => a < b ? -1 : a > b ? 1 : first - second);
  let level = 0n;
  let total = pool;
  for (let count = 1; count <= order.length; count += 1) {
    total += order[count - 1][1];
    level = total / BigInt(count);
    if (count === order.length || level <= order[count][1]) break;
  }
  for (const [id, value] of order) {
    let need = level - value;
    for (const itemId of items) {
      if (need <= 0n || managerGiftRemaining(simulation) <= 0n) break;
      const { maximum, unitPrice } = managerGiftLimit(simulation, itemId);
      if (maximum <= 0n || unitPrice <= 0n) continue;
      const count = need / unitPrice < maximum ? need / unitPrice : maximum;
      if (count <= 0n) continue;
      const quote = quoteManagerGift(simulation, id, itemId, count);
      if (!quote) continue;
      give(quote);
      need -= quote.value;
    }
  }
}

// Cap mode with an even split: when the allowance cannot fill everyone, the roles still short get
// the same spend level instead of the largest shortfall first. Each role still stops at its cap and
// uses its own wishes first; with enough allowance the result matches the normal cap plan.
function evenGiftAllToCap(simulation, protectedItems, give, capOpen) {
  const items = giftableItems(simulation, protectedItems);
  let pool = managerGiftRemaining(simulation);
  let stockValue = 0n;
  for (const itemId of items) {
    const { available, unitPrice } = managerGiftLimit(simulation, itemId);
    stockValue += available * unitPrice;
  }
  if (stockValue < pool) pool = stockValue;
  const dailyCap = managerDailyAffinityCap(simulation);
  const needs = managerIds.map((id): any[] => [id, valueToDailyCap(simulation, id, dailyCap)])
    .filter(([, need]) => need > 0n);
  const ascending = [...needs].sort(([, a], [, b]) => a < b ? -1 : a > b ? 1 : 0);
  let level = null;
  let rest = pool;
  for (let index = 0; index < ascending.length; index += 1) {
    const left = BigInt(ascending.length - index);
    const need = ascending[index][1];
    if (need * left > rest) {
      level = rest / left;
      break;
    }
    rest -= need;
  }
  for (const [id, need] of needs) {
    let budget = level === null || need < level ? need : level;
    const wishes = simulation.managers.roles[id].wants.filter((itemId) => !protectedItems.has(itemId));
    for (const itemId of [...wishes, ...items]) {
      if (budget <= 0n || !capOpen() || valueToDailyCap(simulation, id) <= 0n) break;
      const best = leastGiftForMostGain(simulation, id, itemId);
      if (!best) continue;
      const byBudget = budget / best.unitPrice;
      if (byBudget <= 0n) continue;
      const quote = byBudget < best.count ? quoteManagerGift(simulation, id, itemId, byBudget) : best;
      if (!quote) continue;
      give(quote);
      budget -= quote.value;
    }
  }
}

export function planGiftAll(world, mode, { even = false } = {}) {
  if ((mode !== 'cap' && mode !== 'all') || !world.managers.day) return [];
  const simulation = giftAllWorld(world);
  const protectedItems = giftAllProtectedItems(world);
  const plan = [];
  const byKey = new Map();
  const received = new Map();
  const give = (quote) => {
    giftManager(simulation, quote);
    const raisedCap = quote.dailyCap !== managerDailyAffinityCap(simulation);
    // A gift that changes the cap must retain its place relative to every other role's gifts.
    if (raisedCap) byKey.clear();
    addPlannedGift(plan, byKey, quote);
    if (raisedCap) byKey.clear();
    received.set(quote.id, (received.get(quote.id) ?? 0n) + quote.value);
  };
  const capOpen = () => affinityFundingRemaining(simulation) > 0n && managerGiftRemaining(simulation) > 0n;

  if (mode === 'cap' && even) {
    let dailyCap;
    do {
      dailyCap = managerDailyAffinityCap(simulation);
      evenGiftAllToCap(simulation, protectedItems, give, capOpen);
    } while (capOpen() && dailyCap < managerDailyAffinityCap(simulation));
    return plan;
  }

  // Wishes first: each wished item goes to the roles wanting it, largest shortfall first.
  const wishes = [...new Set(managerIds.flatMap((id) => simulation.managers.roles[id].wants))]
    .filter((itemId) => !protectedItems.has(itemId)).sort();
  let dailyCap;
  do {
    dailyCap = managerDailyAffinityCap(simulation);
    for (const itemId of wishes) {
      if (!capOpen()) break;
      const wanting = managerIds.filter((id) => simulation.managers.roles[id].wants.includes(itemId));
      for (const id of rolesByShortfall(simulation, wanting)) {
        const quote = leastGiftForMostGain(simulation, id, itemId);
        if (quote) give(quote);
      }
    }

    // Then top up every remaining shortfall from the other giftable stock.
    const items = giftableItems(simulation, protectedItems);
    for (const id of rolesByShortfall(simulation, managerIds)) {
      for (const itemId of items) {
        if (!capOpen() || valueToDailyCap(simulation, id) <= 0n) break;
        const quote = leastGiftForMostGain(simulation, id, itemId);
        if (quote) give(quote);
      }
    }
  } while (capOpen() && dailyCap < managerDailyAffinityCap(simulation));

  if (mode === 'all' && even) {
    evenGiftAll(simulation, giftableItems(simulation, protectedItems), received, give);
  } else if (mode === 'all') {
    // Spend what is left on the highest return rates, ties in managerIds order.
    const rates = managerIds.map((id, index): any[] =>
      [id, rewardLevel(managerLevel(simulation.managers.roles[id].affinity)), index])
      .sort(([, a, first], [, b, second]) => b - a || first - second);
    const rest = giftableItems(simulation, protectedItems);
    for (const [id] of rates) {
      for (const itemId of rest) {
        if (managerGiftRemaining(simulation) <= 0n) return plan;
        const { maximum } = managerGiftLimit(simulation, itemId);
        if (maximum <= 0n) continue;
        const quote = quoteManagerGift(simulation, id, itemId, maximum);
        if (quote) give(quote);
      }
    }
  }
  return plan;
}

export function quoteGiftAll(world, gifts) {
  if (!Array.isArray(gifts)) return null;
  const simulation = giftAllWorld(world);
  const roles = Object.fromEntries(managerIds.filter((id) => Object.hasOwn(world.managers.roles, id)).map((id) => {
    const dailyGain = world.managers.roles[id].dailyGain;
    return [id, { before: dailyGain, after: dailyGain, gain: 0n, value: 0n, returnValue: 0n, wanted: false }];
  }));
  const quotes = [];
  let value = 0n;
  for (const gift of gifts) {
    const quote: any = quoteManagerGift(simulation, gift?.id, gift?.itemId, gift?.count);
    if (!quote || !giftManager(simulation, quote) || !Object.hasOwn(roles, quote.id)) return null;
    quotes.push(quote);
    const role = roles[quote.id];
    role.after = simulation.managers.roles[quote.id].dailyGain;
    role.gain += quote.gain;
    role.value += quote.value;
    role.returnValue += quote.returnValue;
    role.wanted ||= quote.wanted;
    value += quote.value;
  }
  return { gifts: quotes, roles, value, dailyCap: managerDailyAffinityCap(simulation), remainingAfter: managerGiftRemaining(simulation) };
}

export function giftAllManagers(world, expected) {
  if (!Array.isArray(expected) || expected.length === 0) return false;
  // Every gift must still match its shown quote in sequence before any of them is committed.
  const simulation = giftAllWorld(world);
  for (const gift of expected) {
    if (!giftManager(simulation, gift)) return false;
  }
  const byRole = new Map();
  let value = 0n;
  for (const gift of expected) {
    const quote: any = giftManager(world, gift);
    const role = byRole.get(quote.id) ?? { id: quote.id, wanted: false, gain: 0n };
    role.wanted ||= quote.wanted;
    role.gain += quote.gain;
    byRole.set(quote.id, role);
    value += quote.value;
  }
  const roles = managerIds.filter((id) => byRole.has(id)).map((id) => byRole.get(id));
  return { roles, value };
}

export function claimManagerGift(world, expected) {
  const { day, roles } = world.managers;
  const id = expected?.id;
  if (!day || typeof id !== 'string' || !Object.hasOwn(roles, id) || expected.day !== day ||
    expected.run !== world.completedRuns || expected.sequence !== roles[id].sequence) return false;
  const role = roles[id];
  let candidates = returnCandidates(world, role.readyReturn);
  const readyCapsules = role.readyCapsules;
  if (!candidates.length && readyCapsules <= 0n) return false;
  let balance = role.readyReturn;
  let sequence = role.sequence;
  let value = 0n;
  const items = [];
  const byItem = new Map();
  // Keep one price snapshot, but use each legacy draw's own persistent sequence.
  while (candidates.length) {
    const random = accountRandom(world.accountSeed, `manager-return:${id}`, sequence);
    const { itemId, price } = candidates[Number(random(BigInt(candidates.length)))];
    const count = balance / (10n * price);
    const itemValue = count * 10n * price;
    const previous = byItem.get(itemId);
    if (previous) {
      previous.count += count;
      previous.value += itemValue;
    } else {
      const item = { itemId, count, value: itemValue };
      items.push(item);
      byItem.set(itemId, item);
    }
    balance -= itemValue;
    value += itemValue;
    sequence += 1n;
    candidates = candidates.filter(({ price: candidatePrice }) => 10n * candidatePrice <= balance);
  }

  const inventory = { ...world.inventory };
  for (const { itemId, count } of items) inventory[itemId] = (inventory[itemId] ?? 0n) + count;
  world.inventory = inventory;
  for (const { itemId } of items) recordOrderAcquisition(world, itemId);
  // Capsules beyond the holding cap stay ready on this role for a later claim.
  const capsules = readyCapsules > 0n ? grantCapsules(world, readyCapsules) : { added: 0n, remaining: 0n };
  setRelationship(world, id, { ...role, readyReturn: balance, sequence, readyCapsules: readyCapsules - capsules.added });
  settleProduction(world);
  recordAchievementStat(world, 'returnGifts', 1n);
  recordDailyEvent(world, 'dailyReturn', 1);
  return { id, items, value, capsules };
}

// Claims several ready returns in one transaction. `claims` are the `managerStatus(...).claim`
// receipts shown to the player; any stale receipt rejects the whole batch.
export function claimAllManagerGifts(world, claims) {
  if (!Array.isArray(claims) || claims.length === 0) return false;
  // A rejected action can still commit elapsed production. Keep all claim effects, including
  // production restarts and counters, private until the last receipt has been accepted.
  const draft = structuredClone(world);
  const items = [];
  const byItem = new Map();
  const capsules = { added: 0n, remaining: 0n };
  const roles = [];
  for (const claim of claims) {
    const result = claimManagerGift(draft, claim);
    if (!result) return false;
    roles.push(result.id);
    for (const { itemId, count, value } of result.items) {
      const previous = byItem.get(itemId);
      if (previous) {
        previous.count += count;
        previous.value += value;
      } else {
        const item = { itemId, count, value };
        items.push(item);
        byItem.set(itemId, item);
      }
    }
    capsules.added += result.capsules.added;
    capsules.remaining += result.capsules.remaining;
  }
  Object.assign(world, draft);
  return { roles, items, capsules };
}

export function switchManagerAppearance(world, id) {
  if (typeof id !== 'string' || !Object.hasOwn(world.managers.roles, id)) return false;
  const role = world.managers.roles[id];
  const gender = role.gender === 'female' ? 'male' : 'female';
  setRelationship(world, id, { ...role, gender });
  return gender;
}
