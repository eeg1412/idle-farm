import { accountRandom } from './account-random.ts';
import {
  marketBaseMaximumIncrease, marketBaseRisingShare, marketMaximumIncreasePerLevel, marketRisingSharePerLevel,
  techMaxLevels, unitPrice,
} from './advancement.ts';
import { managerPassiveLevel } from './manager-affinity.ts';

export const marketProductionGate = 100_000n;

function positiveRate(magnitude, level) {
  return Math.floor((magnitude * (marketBaseMaximumIncrease + marketMaximumIncreasePerLevel * level) +
    marketBaseMaximumIncrease / 2) / marketBaseMaximumIncrease);
}

const positiveRates = new Set();
for (let level = 0; level <= techMaxLevels.premiumSales; level += 1) {
  for (let magnitude = 10; magnitude <= marketBaseMaximumIncrease; magnitude += 10) {
    positiveRates.add(positiveRate(magnitude, level));
  }
}

// Accepts every rate an older save may hold (0 and falling rates included) so it can still be read;
// loading keeps only the rising ones (restoreMarketRates).
export function validMarketRate(rate) {
  return Number.isInteger(rate) && (rate > 0 ? positiveRates.has(rate) : rate >= -90 && rate % 10 === 0);
}

const dateText = (year, month, day) => [String(year).padStart(4, '0'), String(month).padStart(2, '0'),
  String(day).padStart(2, '0')].join('-');

export function localCalendarDay(wallMs) {
  const date = new Date(wallMs);
  if (!Number.isFinite(date.getTime())) return null;
  return dateText(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

function utcFromDay(day) {
  const date = new Date(day + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) ? date : null;
}

export function validCalendarDay(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = utcFromDay(day);
  return Boolean(date && date.toISOString().startsWith(day + 'T'));
}

function nextCalendarDay(day) {
  const date = utcFromDay(day);
  date.setUTCDate(date.getUTCDate() + 1);
  return dateText(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

export function marketIsActive(world) {
  return world.productionValue >= marketProductionGate && world.market?.rates != null;
}

// Number of rising slots: at least 1, at most every unlocked item, otherwise floor(n × (10 + P) / 100).
export function marketRisingSlots(unlockedCount, promotionLevel) {
  const share = marketBaseRisingShare + marketRisingSharePerLevel * promotionLevel;
  return Math.min(unlockedCount, Math.max(1, Math.floor(unlockedCount * share / 100)));
}

// The local day the market reads: the day of the current market snapshot. The snapshot carries the day
// before the production gate too (its rates are null then); a world not yet synchronized falls back to the
// merchant's day, which the same calendar update sets.
function marketDay(world) {
  return world.market?.day ?? world.merchant?.day ?? null;
}

// New item boosts last for the unlock day and the next local day.
function boostActiveOn(boost, day) {
  return Boolean(boost && day && (boost.day === day || nextCalendarDay(boost.day) === day));
}

function boostedIds(world, day) {
  const boosts = world.newItemBoosts ?? {};
  return new Set(Object.keys(boosts).filter((id) => boostActiveOn(boosts[id], day)));
}

// Rising rates: count items drawn without replacement, each 10%–90% in nine equal steps, stretched by
// premium sales.
function sampleRising(available, count, premiumLevel, uniformBelow) {
  for (let index = 0; index < count; index += 1) {
    const swap = index + Number(uniformBelow(BigInt(available.length - index)));
    [available[index], available[swap]] = [available[swap], available[index]];
  }
  const selected = available.slice(0, count);
  const magnitudes = selected.map(() => 10 * (Number(uniformBelow(9n)) + 1));
  return Object.fromEntries(selected.map((id, index) => [id, positiveRate(magnitudes[index], premiumLevel)]));
}

function generateRates(world, day, sequence) {
  const { accountSeed, unlocked, tech, inventory } = world;
  const all = [...unlocked].sort();
  const boosted = boostedIds(world, day);
  const available = all.filter((id) => !boosted.has(id));
  const premiumLevel = tech.premiumSales ?? 0;
  const count = Math.min(available.length, marketRisingSlots(all.length, tech.marketPromotion ?? 0));
  const rates = sampleRising(available, count, premiumLevel, accountRandom(accountSeed, 'market:' + day, sequence));
  const level = managerPassiveLevel(world, 'warehouse');
  if (level === 0) return rates;
  const stocked = all.filter((id) => !boosted.has(id) && !Object.hasOwn(rates, id) &&
    (inventory?.[id] ?? 0n) > 0n);
  if (stocked.length === 0) return rates;
  const extra = sampleRising(stocked, Math.min(level, stocked.length), premiumLevel,
    accountRandom(accountSeed, 'market-warehouse:' + day, sequence));
  return { ...rates, ...extra };
}

// Falling rates are derived, never saved: −10% to −90% in nine equal steps from the account seed, the day,
// the reset sequence and the item ID. A few recent day/sequence tables are cached.
const fallingCache = new Map();
const fallingCacheLimit = 4;

function fallingRate(seed, day, sequence, id) {
  const key = seed + '|' + day + '|' + sequence;
  let table = fallingCache.get(key);
  if (!table) {
    if (fallingCache.size >= fallingCacheLimit) fallingCache.delete(fallingCache.keys().next().value);
    table = new Map();
    fallingCache.set(key, table);
  }
  let rate = table.get(id);
  if (rate === undefined) {
    rate = -10 * (Number(accountRandom(seed, 'market-fall:' + day + ':' + id, sequence)(9n)) + 1);
    table.set(id, rate);
  }
  return rate;
}

// Unlocked lookups reuse one Set per unlocked array while its length is unchanged.
const unlockedSets = new WeakMap();
function unlockedSet(world) {
  const list = world.unlocked;
  const cached = unlockedSets.get(list);
  if (cached && cached.length === list.length) return cached.set;
  const set = new Set(list);
  unlockedSets.set(list, { length: list.length, set });
  return set;
}

// The rate of one item on a market day: a live new item boost first, then the rising list, then the
// derived fall for any other unlocked item.
function rateOn(world, id, day, sequence, rates) {
  const boost = world.newItemBoosts?.[id];
  if (boostActiveOn(boost, day)) return boost.rate;
  const rate = rates[id];
  if (rate > 0) return rate;
  return unlockedSet(world).has(id) ? fallingRate(world.accountSeed, day, sequence, id) : 0;
}

export function synchronizeMarket(world, day) {
  let market = world.market;
  if (validCalendarDay(day) && (!market || day > market.day)) {
    market = { day, sequence: 0, used: 0, rates: null };
  }
  if (market && market.rates === null && world.productionValue >= marketProductionGate && world.accountSeed) {
    market = { ...market, rates: generateRates(world, market.day, market.sequence) };
  }
  world.market = market;
  pruneNewItemBoosts(world);
}

// Drops boosts whose two days have both passed on the market day.
function pruneNewItemBoosts(world) {
  const boosts = world.newItemBoosts;
  const day = marketDay(world);
  if (!boosts || !day) return;
  const kept = Object.entries(boosts).filter(([, boost]: [string, any]) => day <= nextCalendarDay(boost.day));
  if (kept.length !== Object.keys(boosts).length) world.newItemBoosts = Object.fromEntries(kept);
}

// Records the new item boost for items a research draw just unlocked (recipe-state fixed unlocks included):
// the highest rise at the current premium sales level, on the current market day and the next.
export function grantNewItemBoosts(world, ids) {
  const day = marketDay(world);
  if (!ids.length || !validCalendarDay(day)) return;
  const rate = positiveRate(marketBaseMaximumIncrease, world.tech.premiumSales ?? 0);
  world.newItemBoosts = { ...(world.newItemBoosts ?? {}), ...Object.fromEntries(ids.map((id) => [id, { day, rate }])) };
}

export function marketResetsRemaining(world) {
  return Math.max(0, (world.tech.marketManipulation ?? 0) - (world.market?.used ?? 0));
}

export function resetMarket(world, expectedDay, expectedSequence) {
  if (!marketIsActive(world) || marketResetsRemaining(world) < 1 ||
    (expectedDay !== undefined && world.market.day !== expectedDay) ||
    (expectedSequence !== undefined && world.market.sequence !== expectedSequence)) return false;
  const { day, sequence, used } = world.market;
  world.market = { day, sequence: sequence + 1, used: used + 1,
    rates: generateRates(world, day, sequence + 1) };
  return true;
}

// Rising (rate descending) and falling (deepest fall first) lists of every unlocked item, ties by ID.
function board(world, day, sequence, rates) {
  const rising = [];
  const falling = [];
  for (const id of [...world.unlocked].sort()) {
    const rate = rateOn(world, id, day, sequence, rates);
    if (rate > 0) rising.push({ id, rate });
    else if (rate < 0) falling.push({ id, rate });
  }
  rising.sort((a, b) => b.rate - a.rate || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  falling.sort((a, b) => a.rate - b.rate || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return { day, rising, falling };
}

export function marketBoard(world) {
  if (!marketIsActive(world)) return null;
  const { day, sequence, rates } = world.market;
  return board(world, day, sequence, rates);
}

export function marketForecast(world) {
  if (!marketIsActive(world) || !world.tech.marketForecast) return null;
  const day = nextCalendarDay(world.market.day);
  return board(world, day, 0, generateRates(world, day, 0));
}

export function marketRate(world, id) {
  const day = marketDay(world);
  const boost = world.newItemBoosts?.[id];
  if (boostActiveOn(boost, day)) return boost.rate;
  if (!marketIsActive(world)) return 0;
  const { sequence, rates } = world.market;
  return rateOn(world, id, world.market.day, sequence, rates);
}

export function marketUnitPrice(world, id) {
  const price = unitPrice(world, id);
  if (price === 0n) return 0n;
  const rounded = (price * BigInt(100 + marketRate(world, id)) + 50n) / 100n;
  return rounded > 0n ? rounded : 1n;
}

// Save restoration helpers: they validate nothing beyond their own fields and never throw.

// Keeps only the rising rates of a saved market snapshot; falling ones are derived on read.
export function restoreMarketRates(rates) {
  return Object.fromEntries(Object.entries(rates).filter(([, rate]: [string, any]) => rate > 0));
}

// Keeps the saved new item boosts whose item is unlocked, day is a calendar day and rate is a rising step;
// a missing or malformed field reads as no boosts.
export function restoreNewItemBoosts(value, unlocked) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return {};
  const ids = new Set(unlocked);
  return Object.fromEntries(Object.entries(value).flatMap(([id, boost]: [string, any]) => {
    if (!ids.has(id) || boost === null || typeof boost !== 'object') return [];
    const { day, rate } = boost;
    return validCalendarDay(day) && Number.isInteger(rate) && positiveRates.has(rate) ? [[id, { day, rate }]] : [];
  }));
}
