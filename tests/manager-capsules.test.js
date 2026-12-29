import assert from 'node:assert/strict';
import test from 'node:test';
import { accountRandom } from '../src/game/account-random.ts';
import { houseCapsuleQuotas, houseRoomProgress, managerCapsuleLimit, shareCapsules } from '../src/game/house-capsules.ts';
import { houseLayouts, roomRects } from '../src/game/house-catalog.ts';
import { claimManagerGift, managerAffinityLevel, managerAffinityThreshold, managerAffinityThresholds,
  managerAffinityUnitCost, managerDailyCap, managerIds, managerStatus, quoteManagerGift,
  synchronizeManagerCalendar } from '../src/game/managers.ts';
import { newWorld } from '../src/game/world.ts';

const firstDay = new Date(2026, 10, 18, 12).getTime();
const legacyThresholds = [0n, 30n, 360n, 750n, 1_500n, 3_600n, 8_700n, 18_000n, 36_000n, 66_000n, 109_500n]
  .map((points) => points * 100n);
const legacyUnitCosts = [100n, 100n, 100n, 1_000n, 10_000n, 100_000n,
  1_000_000n, 10_000_000n, 50_000_000n, 300_000_000n].map((gold) => gold / 100n);
const legacyMaximum = legacyThresholds.at(-1);
const legacyLevel = (affinity) => legacyThresholds.findLastIndex((threshold) => affinity >= threshold);
const min = (a, b) => a < b ? a : b;

function legacyValueToDailyCap(affinity, dailyGain, remainder) {
  const limit = min(affinity + managerDailyCap - dailyGain, legacyMaximum);
  let value = 0n;
  for (let level = legacyLevel(affinity); affinity < limit; level += 1) {
    const end = min(limit, legacyThresholds[level + 1]);
    value += (end - affinity) * legacyUnitCosts[level];
    affinity = end;
  }
  return value - remainder;
}

function legacyGain(affinity, dailyGain, remainder, weightedGift) {
  const limit = min(affinity + managerDailyCap - dailyGain, legacyMaximum);
  if (limit === affinity) return 0n;
  let remaining = remainder + weightedGift;
  const start = affinity;
  for (let level = legacyLevel(affinity); affinity < limit; level += 1) {
    const end = min(limit, legacyThresholds[level + 1]);
    const price = legacyUnitCosts[level];
    const gain = min(end - affinity, remaining / price);
    remaining -= gain * price;
    affinity += gain;
    if (affinity < end) break;
  }
  return affinity - start;
}

const points = (value) => value * 100n;

function managerWorld() {
  const world = newWorld(firstDay);
  world.capsules = 0n;
  return world;
}

function setRole(world, id, fields) {
  const role = world.managers.roles[id];
  world.managers = { ...world.managers, roles: { ...world.managers.roles, [id]: { ...role, ...fields } } };
}

// One of each piece a qualified house needs; together with a lamp per room the house qualifies.
const essentials = ['bbOakSingle', 'tfClassicWhite', 'btFreeTub', 'kcGasStove', 'kdOakFour'];

function placeInRoom(furniture, room, ...ids) {
  const { x, z } = roomRects(room)[0];
  for (const id of ids) furniture.push({ uid: furniture.length + 1, id, x, z, turn: 0 });
}

// Adds a qualified house. The essentials go to different rooms where there are enough of them,
// and the first `furnishedRooms` rooms get two more pieces each.
function addHouse(world, kind, instanceId, furnishedRooms = houseLayouts[kind].rooms.length) {
  const { rooms } = houseLayouts[kind];
  const furniture = [];
  for (const room of rooms) placeInRoom(furniture, room, 'blPleatedFloor');
  essentials.forEach((id, index) => placeInRoom(furniture, rooms[index % rooms.length], id));
  for (const room of rooms.slice(0, furnishedRooms)) placeInRoom(furniture, room, 'bvOakNightstand', 'ltFireplaceTv');
  world.decorations = [...world.decorations, { kind, x: 0, z: 0, turn: 0, instanceId }];
  world.houseInteriors = { ...world.houseInteriors, [instanceId]: { rooms: {}, doors: {}, furniture } };
  return furniture;
}

function giftableWorld() {
  const world = managerWorld();
  world.stats.revenue = 10n ** 30n;
  world.productionValue = 10n ** 30n;
  world.inventory.C01 = 10n ** 20n;
  return world;
}

test('levels 0-10 keep the existing thresholds, unit costs and level lookup', () => {
  assert.deepEqual([...managerAffinityThresholds], legacyThresholds);
  for (let level = 0; level <= 10; level += 1) assert.equal(managerAffinityThreshold(level), legacyThresholds[level]);
  for (let level = 0; level <= 9; level += 1) assert.equal(managerAffinityUnitCost(level), legacyUnitCosts[level]);
  for (const threshold of legacyThresholds) {
    for (const affinity of [threshold - 1n, threshold, threshold + 1n]) {
      if (affinity < 0n) continue;
      assert.equal(managerAffinityLevel(affinity), legacyLevel(affinity), String(affinity));
    }
  }
});

test('levels above 10 follow T(L) = 109,500 + 43,500n + 3,750n(n+1)', () => {
  assert.equal(managerAffinityThreshold(11), points(160_500n));
  assert.equal(managerAffinityThreshold(12), points(219_000n));
  // Sum of R(10..14) and R(10..19) from the formula.
  assert.equal(managerAffinityThreshold(15), points(439_500n));
  assert.equal(managerAffinityThreshold(20), points(957_000n));
  for (let level = 10; level < 40; level += 1) {
    const step = managerAffinityThreshold(level + 1) - managerAffinityThreshold(level);
    assert.equal(step, points(43_500n + 7_500n * BigInt(level - 9)));
  }
  for (const level of [10, 11, 12, 15, 20, 37]) {
    const threshold = managerAffinityThreshold(level);
    assert.equal(managerAffinityLevel(threshold), level);
    assert.equal(managerAffinityLevel(threshold - 1n), level - 1);
    assert.equal(managerAffinityLevel(managerAffinityThreshold(level + 1) - 1n), level);
  }
});

test('very large affinity resolves its level without walking every level', () => {
  const level = 1_000_000;
  const threshold = managerAffinityThreshold(level);
  assert.equal(managerAffinityLevel(threshold), level);
  assert.equal(managerAffinityLevel(threshold - 1n), level - 1);
  const huge = 10n ** 30n;
  const hugeLevel = managerAffinityLevel(huge);
  assert.ok(managerAffinityThreshold(hugeLevel) <= huge);
  assert.ok(managerAffinityThreshold(hugeLevel + 1) > huge);
});

test('every level from 9 up costs 300M gold per point and a full day at level 10+ costs 90B', () => {
  for (const level of [9, 10, 11, 50, 1_000]) assert.equal(managerAffinityUnitCost(level), 3_000_000n);
  const world = managerWorld();
  setRole(world, 'field', { affinity: managerAffinityThreshold(10) });
  const status = managerStatus(world, 'field');
  assert.equal(status.level, 10);
  assert.equal(status.valueToDailyCap, 90_000_000_000n);
  assert.equal(status.nextThreshold, managerAffinityThreshold(11));
  assert.equal(status.threshold, managerAffinityThreshold(10));
});

test('daily-cap valuation and affinity gain match the legacy rules below the old maximum', () => {
  const world = giftableWorld();
  const samples = [0n, 1n, 2_999n, 3_000n, 35_999n, 74_000n, 149_000n, 359_000n, 869_000n, 1_799_000n,
    3_599_000n, 6_599_000n, 10_000_000n, legacyMaximum - managerDailyCap];
  for (const affinity of samples) {
    for (const dailyGain of [0n, 12_345n, managerDailyCap - 1n]) {
      const level = legacyLevel(affinity);
      const remainder = level < 3 ? 0n : legacyUnitCosts[level] - 1n;
      setRole(world, 'field', { affinity, dailyGain, affinityRemainder: remainder, wants: [] });
      assert.equal(managerStatus(world, 'field').valueToDailyCap, legacyValueToDailyCap(affinity, dailyGain, remainder));
      for (const count of [1n, 7n, 1_000n, 10n ** 12n]) {
        const quote = quoteManagerGift(world, 'field', 'C01', count);
        assert.equal(quote.gain, legacyGain(affinity, dailyGain, remainder, quote.value), `${affinity}/${dailyGain}/${count}`);
        assert.equal(quote.returnValue, quote.value * BigInt(5 + legacyLevel(affinity + quote.gain)));
      }
    }
  }
});

test('affinity keeps rising past level 10 while return rate stops at 150%', () => {
  const world = giftableWorld();
  setRole(world, 'field', { affinity: legacyMaximum, dailyGain: 0n });
  const quote = quoteManagerGift(world, 'field', 'C01', 10n ** 12n);
  assert.equal(quote.gain, managerDailyCap);
  setRole(world, 'field', { affinity: managerAffinityThreshold(12) });
  const status = managerStatus(world, 'field');
  assert.equal(status.level, 12);
  assert.equal(status.returnRate, 150);
  const small = quoteManagerGift(world, 'field', 'C01', 3n);
  assert.equal(small.returnValue, small.value * 15n);
});

test('a day that reached the affinity cap draws capsules from the level range on rollover', () => {
  const world = managerWorld();
  const day = world.managers.day;
  // A daily limit of 3,800 keeps both draws below whole.
  addHouse(world, 'villaPalace', 1);
  addHouse(world, 'villaPalace', 2);
  setRole(world, 'field', { affinity: managerAffinityThreshold(3), dailyGain: managerDailyCap });
  setRole(world, 'estate', { affinity: managerAffinityThreshold(12), dailyGain: managerDailyCap });
  setRole(world, 'mine', { affinity: managerAffinityThreshold(10), dailyGain: managerDailyCap - 1n });
  const copy = structuredClone(world);
  synchronizeManagerCalendar(world, '2026-11-19');
  synchronizeManagerCalendar(copy, '2026-11-19');

  const expected = (id, low, high) => low + accountRandom(world.accountSeed, `manager-capsule:${id}:${day}`, 0n)(high - low + 1n);
  const field = world.managers.roles.field.readyCapsules;
  const estate = world.managers.roles.estate.readyCapsules;
  assert.equal(field, expected('field', 150n, 450n));
  assert.ok(field >= 150n && field <= 450n);
  assert.equal(estate, expected('estate', 1_800n, 2_700n));
  assert.ok(estate >= 1_800n && estate <= 2_700n);
  assert.equal(world.managers.roles.mine.readyCapsules, 0n);
  assert.equal(world.managers.roles.field.dailyGain, 0n);
  assert.equal(copy.managers.roles.field.readyCapsules, field);
  assert.equal(copy.managers.roles.estate.readyCapsules, estate);
  assert.equal(managerStatus(world, 'field').readyCapsules, field);
  assert.ok(managerStatus(world, 'field').claim);
  assert.equal(managerStatus(world, 'mine').claim, null);
});

test('capsule draws replace the unclaimed ones the next day, clear over a gap and need an account seed', () => {
  const world = managerWorld();
  addHouse(world, 'villaPalace', 1);
  addHouse(world, 'villaPalace', 2);
  setRole(world, 'field', { affinity: managerAffinityThreshold(10), dailyGain: managerDailyCap,
    currentReturn: 1_000n, readyReturn: 77n });
  synchronizeManagerCalendar(world, '2026-11-19');
  const first = world.managers.roles.field.readyCapsules;
  assert.ok(first >= 1_800n && first <= 2_700n);
  assert.equal(world.managers.roles.field.readyReturn, 1_000n);
  synchronizeManagerCalendar(world, '2026-11-19');
  assert.equal(world.managers.roles.field.readyCapsules, first);

  // Next day: the new draw and return replace the unclaimed ones instead of adding to them.
  setRole(world, 'field', { dailyGain: managerDailyCap, currentReturn: 500n });
  synchronizeManagerCalendar(world, '2026-11-20');
  const second = accountRandom(world.accountSeed, 'manager-capsule:field:2026-11-19', 0n)(901n) + 1_800n;
  assert.equal(world.managers.roles.field.readyCapsules, second);
  assert.equal(world.managers.roles.field.readyReturn, 500n);

  // A day below the cap leaves nothing to claim the following day.
  synchronizeManagerCalendar(world, '2026-11-21');
  assert.equal(world.managers.roles.field.readyCapsules, 0n);
  assert.equal(world.managers.roles.field.readyReturn, 0n);

  // A gap of more than one day expires the last earned capsules and return.
  setRole(world, 'field', { dailyGain: managerDailyCap, currentReturn: 500n, readyCapsules: 300n });
  synchronizeManagerCalendar(world, '2026-11-24');
  assert.equal(world.managers.roles.field.readyCapsules, 0n);
  assert.equal(world.managers.roles.field.readyReturn, 0n);

  const unseeded = managerWorld();
  unseeded.accountSeed = '';
  setRole(unseeded, 'field', { affinity: managerAffinityThreshold(10), dailyGain: managerDailyCap });
  synchronizeManagerCalendar(unseeded, '2026-11-19');
  assert.equal(unseeded.managers.roles.field.readyCapsules, 0n);
});

test('without a qualified house the daily capsule limit is 1,200 and rises 2% per house manager level', () => {
  const world = managerWorld();
  assert.equal(managerCapsuleLimit(world).total, 1_200n);
  setRole(world, 'field', { affinity: managerAffinityThreshold(10), dailyGain: managerDailyCap });
  const raised = structuredClone(world);
  synchronizeManagerCalendar(world, '2026-11-19');
  // A level 10 draw is at least 1,800.
  assert.equal(world.managers.roles.field.readyCapsules, 1_200n);

  setRole(raised, 'house', { affinity: managerAffinityThreshold(10) });
  const limit = managerCapsuleLimit(raised);
  assert.deepEqual([limit.base, limit.houseTotal, limit.managerPercent, limit.total], [1_200n, 0n, 20, 1_440n]);
  synchronizeManagerCalendar(raised, '2026-11-19');
  assert.equal(raised.managers.roles.field.readyCapsules, 1_440n);
});

test('a qualified house gives 60% of its full quota and the rest by the share of furnished rooms', () => {
  for (const [furnishedRooms, quota] of [[0, 540n], [4, 828n], [5, 900n]]) {
    const world = managerWorld();
    addHouse(world, 'villa', 1, furnishedRooms);
    const { houses: [house], houseTotal, total } = managerCapsuleLimit(world);
    assert.equal(house.qualification.qualified, true);
    assert.equal(house.furnishedRooms, furnishedRooms);
    assert.deepEqual([house.quota, house.fullQuota, houseTotal, total], [quota, 900n, quota, 1_200n + quota]);
  }

  const unqualified = managerWorld();
  const furniture = addHouse(unqualified, 'villa', 1);
  furniture.splice(furniture.findIndex(({ id }) => id === 'bbOakSingle'), 1);
  const [house] = managerCapsuleLimit(unqualified).houses;
  assert.deepEqual([house.qualification.hasBed, house.furnishedRooms, house.quota], [false, 5, 0n]);

  const full = managerWorld();
  let instanceId = 0;
  for (const kind of Object.keys(houseCapsuleQuotas)) {
    for (let count = 0; count < 3; count += 1) addHouse(full, kind, instanceId += 1);
  }
  assert.equal(managerCapsuleLimit(full).total, 12_000n);
  setRole(full, 'house', { affinity: managerAffinityThreshold(12) });
  assert.equal(managerCapsuleLimit(full).total, 14_400n);
});

test('furnished rooms count different pieces, without lamps or repeats', () => {
  const layout = houseLayouts.villa;
  const progress = (...ids) => {
    const furniture = [];
    placeInRoom(furniture, layout.rooms[0], ...ids);
    const [first, ...others] = houseRoomProgress(layout, { rooms: {}, doors: {}, furniture });
    assert.ok(others.every(({ pieces, furnished }) => pieces === 0 && !furnished));
    return [first.pieces, first.furnished];
  };
  assert.deepEqual(progress('blPleatedFloor', 'blMoonNightLamp', 'bbOakSingle'), [1, false]);
  assert.deepEqual(progress('bbOakSingle', 'bbOakSingle', 'bbOakSingle'), [1, false]);
  // Furniture with a built-in light is not a lamp.
  assert.deepEqual(progress('bvOakNightstand', 'ltFireplaceTv'), [2, true]);
  assert.deepEqual(houseRoomProgress(layout, undefined).map(({ pieces }) => pieces), [0, 0, 0, 0, 0]);
});

test('capsules above the daily limit are shared in proportion and sum to exactly the limit', () => {
  assert.deepEqual(shareCapsules([100n, 200n, 300n], 600n), [100n, 200n, 300n]);
  assert.deepEqual(shareCapsules([100n, 200n, 300n], 599n), [100n, 200n, 299n]);
  assert.deepEqual(shareCapsules([0n, 10n, 10n], 5n), [0n, 3n, 2n]);

  const world = managerWorld();
  const day = world.managers.day;
  for (const id of managerIds) setRole(world, id, { affinity: managerAffinityThreshold(10), dailyGain: managerDailyCap });
  addHouse(world, 'villa', 1);
  const limit = managerCapsuleLimit(world).total;
  assert.equal(limit, 2_520n);
  synchronizeManagerCalendar(world, '2026-11-19');
  const given = managerIds.map((id) => world.managers.roles[id].readyCapsules);
  assert.equal(given.reduce((sum, count) => sum + count, 0n), limit);
  managerIds.forEach((id, index) => {
    const draw = 1_800n + accountRandom(world.accountSeed, `manager-capsule:${id}:${day}`, 0n)(901n);
    assert.ok(given[index] > 0n && given[index] <= draw);
  });
});

test('claiming capsules alone credits all of them because holdings have no cap', () => {
  const world = managerWorld();
  synchronizeManagerCalendar(world, '2026-11-19');
  setRole(world, 'field', { readyCapsules: 500n });
  world.capsules = 143_900n;
  const status = managerStatus(world, 'field');
  assert.equal(status.readyReturn, 0n);
  assert.ok(status.claim);
  const sequence = world.managers.roles.field.sequence;

  const result = claimManagerGift(world, status.claim);
  assert.deepEqual(result, { id: 'field', items: [], value: 0n, capsules: { added: 500n, remaining: 0n } });
  assert.equal(world.capsules, 144_400n);
  assert.equal(world.managers.roles.field.sequence, sequence);
  assert.equal(world.managers.roles.field.readyCapsules, 0n);
  assert.equal(managerStatus(world, 'field').claim, null);
  assert.equal(claimManagerGift(world, { id: 'field', day: world.managers.day, run: 0, sequence }), false);
});
