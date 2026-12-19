import assert from 'node:assert/strict';
import test from 'node:test';
import catalog from '../src/content/game-data.json' with { type: 'json' };
import { accountRandom } from '../src/game/account-random.ts';
import { basicResearchRatePercent, unitPrice } from '../src/game/advancement.ts';
import { managerGiftRemaining } from '../src/game/managers.ts';
import { localCalendarDay } from '../src/game/market.ts';
import { objectives, settleTaskRewards } from '../src/game/objectives.ts';
import { drawQuality, qualityDrawOffer } from '../src/game/quality.ts';
import {
  abandonOrder, acceptOrder, addUnlockChallenge, canDeliverOffered, canDeliverOrder, canReplaceOrder, challengeCooldownMs,
  deliverOfferedOrder, deliverOrder, hasDeliverableOrder, highBudgetHours, orderPlaceholders,
  orderItemTags, orderRushCost, orderSelectedReward, orderShellReward, raiseOrderCapacity, replaceOrder,
  rushOrder, synchronizeOrders,
} from '../src/game/orders.ts';
import {
  advanceWorld, arrangeStation, buyStation, deliverLockedOrder, farmSaleOffer, newWorld, orderStandardTime, productionDurationMs, sellFarm,
  stationMultiplier, updateWorldWallTime,
} from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const halfHour = 30 * 60_000;
const afternoon = new Date(2026, 10, 22, 15).getTime();
// Select deterministic account seeds independently of the order generator, including both sides of 20%.
function rewardSeed(matches) {
  for (let i = 0; i < 10_000; i++) {
    const seed = i.toString(16).padStart(32, '0');
    if (matches(id => accountRandom(seed, 'order-reward', id)(100n))) return seed;
  }
  assert.fail('No fixture seed for the requested order reward draws');
}
const researchFirst = rewardSeed(draw => draw(1n) === 20n && draw(2n) < 20n);
const shellsFirst = rewardSeed(draw => draw(1n) === 19n && draw(2n) >= 20n);
// Base hourly output at level 1 without technology, in hundredths per hour.
const baseHourly = (id) => {
  const duration = BigInt(catalog.items[id].durationMs);
  return (BigInt(catalog.items[id].output) * 360_000_000n + duration / 2n) / duration;
};
// ceil(count × 100 × 1 hour / C) for C hundredths per hour.
const standardMs = (count, hourly) => Number((count * 360_000_000n + hourly - 1n) / hourly);
const hourMs = 3_600_000;
// Basic research points of a delivered order: fixed + perHour × s / 3600 (normal 40 + 5, high 100 + 30,
// challenge 240 + 20) from s = floor(rewardMs / 1000), a quarter for unlock challenges, at least
// legacyResearch, scaled by the basic research rate (the order manager is level 0 in these tests).
const orderPoints = (world, order) => {
  const seconds = BigInt(Math.floor(order.rewardMs / 1000));
  const [fixed, perHour] = { normal: [40n, 5n], high: [100n, 30n], challenge: [240n, 20n] }[order.type];
  const raw = fixed + perHour * seconds / 3600n;
  const points = order.type === 'challenge' && order.origin === 'unlock' ? raw / 4n : raw;
  const base = (order.legacyResearch ?? 0n) > points ? order.legacyResearch : points;
  return base * BigInt(basicResearchRatePercent(world)) / 100n;
};
// Base points of the formula before the order budget, written into migrated orders as legacyResearch.
const legacyPoints = (order) => {
  const seconds = BigInt(Math.floor(order.rewardMs / 1000));
  const time = 1000n * seconds * (8n + seconds / 3600n) / 2_764_800n;
  const floor = { normal: 50n, high: 100n, challenge: 300n }[order.type];
  const points = time > floor ? time : floor;
  return order.type === 'challenge' && order.origin === 'unlock' ? points / 4n : points;
};
const tierHourValues = [1, 2, 6, 12, 24];
// A high order's hours: ceil(rewardMs / 1 h), at least 1 and at most its tier hours.
const assertHighHours = (order) => {
  assert.ok(tierHourValues.includes(order.tierHours));
  assert.equal(order.hours, Math.min(order.tierHours, Math.max(1, Math.ceil(order.rewardMs / hourMs))));
};
// Every refining station making the product at full speed, each rounded to hundredths per hour.
const refiningHourly = (world, id) => {
  const duration = BigInt(productionDurationMs(world, id));
  return world.stations.P.reduce((sum, { level = '1' }) => {
    const amount = BigInt(catalog.items[id].output) * stationMultiplier(level);
    return sum + (amount * 360_000_000n + duration / 2n) / duration;
  }, 0n);
};

test('the first delivery pays the fixed per-piece rounded price and both tasks once', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('I02', 'P02');
  world.productionValue = world.lifetimeProductionValue = 4n * 7_831n;
  world.inventory = { I01: 1n, I02: 1n };
  world.tech.orderPremium = 5;
  assert.ok(arrangeStation(world, 'P', 0, 'P02'));
  advanceWorld(world, world.stations.P[0].batch.end);
  const [offer] = world.orders.active;
  // Three pieces take far less than an hour, so the order uses one budget hour and earns the 10-point rush
  // fee: 7,831 × 6.5 rounds to 50,902 for each of the three pieces.
  assert.deepEqual([offer.type, offer.item, offer.count, offer.reward, offer.rewardRate, offer.hours],
    ['high', 'P02', 3n, 152_706n, 650, 1]);
  assertHighHours(offer);
  assert.ok(acceptOrder(world, offer.id));
  assert.deepEqual([world.orders.acceptedHours, world.orders.active[0].acceptDay], [1, world.orders.day]);
  assert.equal(world.inventory.P02, 1n);
  assert.equal(canDeliverOrder(world, offer.id), false);
  assert.equal(deliverOrder(world, offer.id), false);
  world.tech.orderPremium = 50;
  world.quality.P02 = '5';
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  restored.inventory.P02 = restored.reserves.P02 = 3n;
  const tagged = orderItemTags(restored);
  assert.deepEqual([...tagged.products], ['P02']);
  assert.ok(tagged.materials.has('C01') && tagged.materials.has('I01'));
  settleTaskRewards(restored);
  const before = { coins: restored.coins, value: restored.productionValue,
    lifetime: restored.lifetimeProductionValue, credit: restored.prestigeCredit };
  assert.ok(hasDeliverableOrder(restored));
  assert.ok(deliverOrder(restored, offer.id));
  assert.deepEqual([restored.inventory.P02, restored.stats.sold, restored.stats.ordersCompleted], [0n, 3n, 1n]);
  assert.deepEqual([restored.coins - before.coins, restored.stats.revenue, restored.stats.lifetimeRevenue],
    [152_706n, 152_706n, 152_706n]);
  // Delivery adds the reward time to the product's delivered total and returns no budget.
  assert.deepEqual([restored.orders.deliveredMs, restored.orders.acceptedHours], [{ P02: offer.rewardMs }, 1]);
  assert.deepEqual([restored.productionValue, restored.lifetimeProductionValue, restored.prestigeCredit],
    [before.value, before.lifetime, before.credit]);
  // Order income is run revenue, so the whole reward joins the shared gift quota.
  assert.equal(managerGiftRemaining(restored), 152_706n);
  assert.equal(hasDeliverableOrder(restored), false);
  assert.equal(orderItemTags(restored).materials.size, 0);
  const reward = settleTaskRewards(restored);
  assert.ok(reward.ids.includes('firstOrder') && reward.ids.includes('firstSale'));
  assert.equal(reward.researchPoints, 0n);
  const reloaded = decodeWorldRecord(encodeWorldRecord(restored));
  assert.equal(deliverOrder(reloaded, offer.id), false);
  assert.deepEqual(settleTaskRewards(reloaded).ids, []);
});

test('midnight resets quotas before simultaneous completions price the first stable refining slot', () => {
  const start = new Date(2026, 10, 22, 23, 58, 56).getTime();
  const world = newWorld(start);
  world.orders.generated = 3;
  world.orders.replaced = 1;
  world.orders.acceptedHours = highBudgetHours(world);
  world.orders.sequence = 4n;
  world.coins = 1_000_000n;
  world.unlocked.push('I02', 'P01', 'P02', 'P03');
  world.inventory = { I01: 3n, I02: 1n };
  assert.ok(buyStation(world, 'P'));
  assert.ok(arrangeStation(world, 'P', 1, 'P02'));
  updateWorldWallTime(world, start + 33_000);
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  const offline = structuredClone(world);
  updateWorldWallTime(world, start + 63_999);
  assert.deepEqual(world.orders.active, []);
  updateWorldWallTime(world, start + 64_000);
  const [first] = world.orders.active;
  assert.deepEqual([first.item, first.count, world.orders.generated, world.orders.replaced, world.orders.acceptedHours],
    ['P01', 3n, 1, 0, 0]);
  assert.equal(world.productionValue, 9_811n);
  updateWorldWallTime(world, start + 64_000 + halfHour);
  updateWorldWallTime(offline, start + 64_000 + halfHour);
  assert.deepEqual(offline.orders, world.orders);
  // The timed checkpoint adds the second high order, then a timed challenge for the researched product
  // not made this run.
  assert.deepEqual(world.orders.active.map(({ type }) => type), ['high', 'high', 'challenge']);
  assert.deepEqual(world.orders.active.filter(({ type }) => type === 'high').map(({ item }) => item), ['P01', 'P02']);
  assert.deepEqual(world.orders.active.filter(({ type }) => type === 'challenge').map(({ item, origin }) => [item, origin]),
    [['P03', 'timed']]);
});

test('an offline half-hour offer cannot see a later pending completion in the same catch-up', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('I02', 'I03', 'P01', 'P02', 'P03');
  world.inventory = { I01: 2n, I02: 1n, I03: 1n, P01: 0n };
  // P01 was produced earlier this run and is out of stock; its recorded peak keeps it a candidate.
  raiseOrderCapacity(world, [{ id: 'P01', produced: 10_000n }]);
  assert.ok(arrangeStation(world, 'P', 0, 'P02'));
  updateWorldWallTime(world, afternoon + 64_000);
  const due = world.orders.nextAttemptMs;
  updateWorldWallTime(world, afternoon + due - 30_000);
  assert.ok(arrangeStation(world, 'P', 0, 'P03'));
  const done = world.stations.P[0].batch.end;
  assert.ok(done > due);
  const offline = structuredClone(world);
  updateWorldWallTime(world, afternoon + due);
  // A challenge also joins the timed checkpoint; only high orders are checked here.
  const highOrders = (target) => target.orders.active.filter(({ type }) => type === 'high');
  assert.deepEqual(highOrders(world).map(({ item, count }) => [item, count]), [['P02', 1n], ['P01', 2n]]);
  updateWorldWallTime(world, afternoon + done);
  updateWorldWallTime(offline, afternoon + done);
  assert.equal(offline.productionValue, 19_997n);
  assert.deepEqual(offline.orders, world.orders);
  assert.equal(highOrders(offline)[1].count, 2n);
});

test('migration keeps zero-stock products and long tasks without starting the timer or refunding quota on handover', () => {
  const world = newWorld(afternoon);
  world.inventory = { P02: 0n, P03: 2n, I01: 4n };
  world.unlocked.push('P01', 'P02', 'P03', 'P04');
  world.taskRewards = objectives(world).guide.filter(({ id }) => id !== 'firstOrder').map(({ id }) => id);
  const legacy = encodeWorldRecord(world);
  delete legacy.orders;
  delete legacy.legacyGuideCompleted;
  delete legacy.managers.roles.orders;
  delete legacy.stats.warehouseRevenue;
  delete legacy.stats.ordersCompleted;
  const loaded = decodeWorldRecord(legacy);
  assert.equal(objectives(loaded).active, false);
  assert.equal(objectives(loaded).guide.find(({ id }) => id === 'firstOrder').done, false);
  assert.deepEqual(loaded.orders.candidates, ['P02', 'P03']);
  assert.deepEqual(loaded.orders.capacity, {});
  assert.equal(loaded.orders.nextAttemptMs, null);
  assert.deepEqual([loaded.orders.challengeHoldUntilMs, loaded.orders.deliveredMs, loaded.orders.boost,
    loaded.orders.acceptedHours], [null, {}, {}, 0]);
  assert.ok(!Object.hasOwn(loaded.orders, 'delivered'));
  // Legacy candidates only become eligible once a peak is recorded for them.
  raiseOrderCapacity(loaded, [{ id: 'P02', produced: 10_000n }, { id: 'P03', produced: 10_000n }]);
  assert.ok(arrangeStation(loaded, 'P', 0, 'P01'));
  advanceWorld(loaded, 31_000);
  // The first order is only a high order even with three candidates.
  assert.deepEqual(loaded.orders.active.map(({ type }) => type), ['high']);
  const [first] = loaded.orders.active;
  assert.equal(first.item, 'P01');
  assert.ok(replaceOrder(loaded, first.id));
  const [replacement] = loaded.orders.active;
  assert.notEqual(replacement.item, 'P01');
  assertHighHours(replacement);
  assert.ok(acceptOrder(loaded, replacement.id));
  assert.equal(loaded.orders.acceptedHours, replacement.hours);
  assert.equal(canReplaceOrder(loaded, replacement.id), false);
  advanceWorld(loaded, 31_000 + 2 * halfHour);
  // The first timed checkpoint adds a high order and one timed challenge (the researched product P04 not
  // made this run); the second only a high order.
  const types = loaded.orders.active.map(({ type }) => type);
  assert.deepEqual(types, ['high', 'high', 'challenge', 'high']);
  assert.equal(loaded.orders.active[2].item, 'P04');
  assert.ok(sellFarm(loaded, farmSaleOffer(loaded)));
  assert.deepEqual(loaded.orders.active, []);
  assert.deepEqual(loaded.orders.candidates, []);
  // Selling keeps today's generated and replaced counts and the used budget; cleared orders return nothing.
  assert.deepEqual([loaded.orders.generated, loaded.orders.replaced, loaded.orders.nextAttemptMs,
    loaded.orders.acceptedHours, loaded.orders.deliveredMs], [3, 1, null, replacement.hours, {}]);
  loaded.inventory.I01 = 2n;
  assert.ok(arrangeStation(loaded, 'P', 0, 'P01'));
  const end = loaded.stations.P[0].batch.end;
  advanceWorld(loaded, end);
  // With budget left, the new run's first product still gets its first order.
  assert.deepEqual(loaded.orders.active.map(({ type, item }) => [type, item]), [['high', 'P01']]);
  assert.equal(loaded.orders.generated, 4);
  assert.equal(loaded.orders.nextAttemptMs, end + halfHour);
});

test('the first order of a new run needs at least one budget hour left', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  world.orders.acceptedHours = highBudgetHours(world);
  assert.equal(highBudgetHours(world), 36);
  world.tech.orderExpansion = 9;
  assert.equal(highBudgetHours(world), 144);
  world.tech.orderExpansion = 0;
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  const end = world.stations.P[0].batch.end;
  advanceWorld(world, end);
  assert.deepEqual([world.orders.active, world.orders.generated, world.orders.nextAttemptMs], [[], 0, end + halfHour]);
  // The day's budget is used up and no high order was generated today, so no normal order can start and
  // the only researched product has no challenge: only the day limit is shown.
  assert.deepEqual(orderPlaceholders(world, end + 4 * halfHour), [{ kind: 'dailyLimit', dueMs: end + 4 * halfHour }]);
});

test('order size is the smaller of half the run value and the drawn hours of the peak output', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  // A huge run value would ask for millions of loaves without the capacity cap.
  world.productionValue = world.lifetimeProductionValue = 10n ** 15n;
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  const peak = world.orders.capacity.P01;
  // The running batch counts as in stock, so its full real output is recorded on arrangement.
  assert.equal(peak, baseHourly('P01'));
  assert.deepEqual(world.orders.candidates, ['P01']);
  // The standard time switches every refining station to the product, arranged or not and researched or not.
  assert.equal(orderStandardTime(world, { item: 'P01', count: 3n }), standardMs(3n, refiningHourly(world, 'P01')));
  assert.equal(orderStandardTime(world, { item: 'P02', count: 3n }), standardMs(3n, refiningHourly(world, 'P02')));
  assert.equal(refiningHourly(world, 'P01'), baseHourly('P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  // The first product's order is only a high order, even though one candidate allows challenges later.
  assert.deepEqual(world.orders.active.map(({ type }) => type), ['high']);
  const [offer] = world.orders.active;
  assert.equal(offer.item, 'P01');
  // Before the first-order task pays out, high orders are capped at 10 pieces, below 1 hour of the peak.
  assert.ok((peak + 99n) / 100n > 10n);
  assert.equal(offer.count, 10n);
  // The reward time is the standard time of the capped count at the recorded peak (shorter than 1 hour), so
  // the order uses one budget hour whatever tier it drew.
  assert.ok(standardMs(10n, peak) < hourMs);
  assert.equal(offer.rewardMs, standardMs(10n, peak));
  assertHighHours(offer);
  assert.equal(offer.hours, 1);
  // The recorded peak survives a save round trip and is cleared by selling the farm.
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.equal(restored.orders.capacity.P01, peak);
  restored.legacyGuideCompleted = true;
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  assert.deepEqual(restored.orders.capacity, {});
});

// Timed challenge targets are researched products with no recorded capacity this run.
function assertChallengeTargets(world, targets, candidates) {
  for (const item of targets) {
    assert.ok(!candidates.includes(item));
    assert.ok(world.unlocked.includes(item));
  }
}

test("after today's high orders a checkpoint adds one challenge and a small normal order", () => {
  const world = newWorld(afternoon, researchFirst);
  // P02 and P03 join the candidates below, so their recipes are researched as in real play; P04 stays a
  // researched product never made this run.
  world.unlocked.push('P01', 'I02', 'I03', 'P02', 'P03', 'P04');
  world.inventory = { I01: 2n };
  world.orders.generated = 3;
  world.orders.acceptedHours = highBudgetHours(world);
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  // The first product starts the timer but today's budget is used up; three high orders were generated today.
  assert.deepEqual(world.orders.active, []);
  assert.deepEqual(world.orders.candidates, ['P01']);
  const due = world.orders.nextAttemptMs;
  advanceWorld(world, due);
  // A single candidate is enough: the checkpoint adds a challenge, then a normal order.
  assert.deepEqual(world.orders.active.map(({ type }) => type), ['challenge', 'normal']);
  const challenges = world.orders.active.filter(({ type }) => type === 'challenge');
  const targets = challenges.map(({ item }) => item);
  // The target is chosen against the candidates at generation time.
  assertChallengeTargets(world, targets, ['P01']);
  raiseOrderCapacity(world, [{ id: 'P02', produced: 10_000n }, { id: 'P03', produced: 10_000n }]);
  advanceWorld(world, due + halfHour);
  // With a challenge already on offer, the next checkpoint only adds a normal order.
  assert.deepEqual(world.orders.active.map(({ type }) => type), ['challenge', 'normal', 'normal']);
  const normal = world.orders.active.find(({ type }) => type === 'normal');
  for (const challenge of challenges) {
    assert.equal(Object.hasOwn(challenge, 'shellReward'), false);
    // Thirteen times plus the order premium level, without a coin bonus or pioneer reward.
    const price = BigInt(catalog.items[challenge.item].price);
    assert.equal(challenge.origin, 'timed');
    assert.equal(challenge.bonus, 0n);
    assert.ok(!Object.hasOwn(challenge, 'pioneer'));
    assert.equal(challenge.reward, challenge.count * ((price * 130n + 5n) / 10n));
    assert.ok(!Object.hasOwn(challenge, 'capsules'));
    assert.equal(challenge.rewardRate, 1300);
    assert.ok(!Object.hasOwn(challenge, 'standardMs'));
    // Reward time: the standard time at the target's base output, capped at the drawn 8–24 hours.
    const standard = standardMs(challenge.count, baseHourly(challenge.item));
    assert.ok(challenge.rewardMs <= standard && challenge.rewardMs >= Math.min(standard, 8 * hourMs));
  }
  // A normal order asks for 1-4 hours of the recorded peak and pays twice the unit price.
  const peak = world.orders.capacity.P01;
  assert.equal(normal.item, 'P01');
  assert.ok(normal.count >= (peak + 99n) / 100n && normal.count <= (peak * 4n + 99n) / 100n);
  assert.equal(normal.reward, normal.count * 2n * unitPrice(world, 'P01'));
  assert.equal(normal.rewardRate, 200);
  assert.ok(!Object.hasOwn(normal, 'standardMs'));
  // Reward time: the standard time at the recorded peak, capped at the drawn 1–4 hours.
  assert.ok([1n, 2n, 3n, 4n].some((hours) => normal.count === (peak * hours + 99n) / 100n &&
    normal.rewardMs === Math.min(standardMs(normal.count, peak), Number(hours) * hourMs)));
  assert.equal(world.orders.generated, 3);
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders, world.orders);
  // Challenges cannot be replaced; a refusal changes nothing.
  assert.equal(canReplaceOrder(world, challenges[0].id), false);
  const replaced = decodeWorldRecord(encodeWorldRecord(world));
  assert.equal(replaceOrder(replaced, challenges[0].id), false);
  assert.deepEqual(replaced.orders, restored.orders);
  assert.equal(replaced.orders.replaced, 0);
  // Delivering a challenge pays its fixed coin reward, grants 240 + 20 per reward hour basic research points
  // scaled by the basic research rate, grants 2,000 capsules once per product and boosts high orders.
  const delivered = decodeWorldRecord(encodeWorldRecord(world));
  const [first] = challenges;
  assert.ok(acceptOrder(delivered, first.id));
  assert.deepEqual(delivered.orders.active.map(({ type }) => type), ['challenge', 'normal', 'normal']);
  delivered.inventory[first.item] = first.count;
  const before = { coins: delivered.coins, capsules: delivered.capsules, points: delivered.basicResearchPoints };
  assert.ok(deliverOrder(delivered, first.id));
  assert.deepEqual([delivered.coins - before.coins, delivered.capsules - before.capsules], [first.reward, 2000n]);
  assert.equal(delivered.basicResearchPoints - before.points, orderPoints(delivered, first));
  assert.equal(delivered.decorationShells, 0n);
  assert.deepEqual(delivered.challengeCapsuleItems, [first.item]);
  // Challenges neither use budget nor add delivered reward time.
  assert.deepEqual([delivered.orders.boost, delivered.orders.deliveredMs, delivered.orders.acceptedHours],
    [{ [first.item]: 3 }, {}, highBudgetHours(delivered)]);
  const reloaded = decodeWorldRecord(encodeWorldRecord(delivered));
  assert.deepEqual(reloaded.challengeCapsuleItems, [first.item]);
  reloaded.legacyGuideCompleted = true;
  assert.ok(sellFarm(reloaded, farmSaleOffer(reloaded)));
  assert.deepEqual([reloaded.challengeCapsuleItems, reloaded.orders.boost], [[first.item], {}]);
  // Abandoning an accepted challenge holds new challenges for two hours of operating time.
  assert.ok(acceptOrder(world, first.id));
  const abandonedAt = world.clockMs;
  assert.ok(abandonOrder(world, first.id));
  assert.equal(world.orders.challengeHoldUntilMs, abandonedAt + challengeCooldownMs);
  const challengeCount = () => world.orders.active.filter(({ type }) => type === 'challenge').length;
  advanceWorld(world, abandonedAt + 3 * halfHour);
  assert.equal(challengeCount(), 0);
  advanceWorld(world, abandonedAt + 4 * halfHour);
  assert.equal(challengeCount(), 1);
  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.deepEqual([world.orders.active, world.orders.candidates, world.orders.challengeHoldUntilMs],
    [[], [], abandonedAt + challengeCooldownMs]);
});

test('high orders decay with delivered reward time and spend a challenge boost on delivery', () => {
  const twelveHours = 43_200_000;
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  world.orders.deliveredMs = { P01: 3 * twelveHours };
  world.orders.boost = { P01: 1 };
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  const [offer] = world.orders.active;
  assert.equal(offer.type, 'high');
  // The capped first order uses one budget hour (rush fee 10). k = 3 gives 0.7 times; the boost adds
  // 2 times before the decay: floor((U × (50 + 20 + 10) × 7 + 50) / 100).
  assert.equal(offer.hours, 1);
  assert.equal(offer.reward, offer.count * ((unitPrice(world, 'P01') * 80n * 7n + 50n) / 100n));
  assert.equal(offer.rewardRate, 560);
  assert.ok(!Object.hasOwn(offer, 'standardMs'));
  // Generating the boosted order marks it without spending the boost.
  assert.equal(offer.boosted, true);
  assert.deepEqual(world.orders.boost, { P01: 1 });
  // Without a boost, k = 3 is 0.6 × 0.7 = 4.2 times; one millisecond short of 36 hours is k = 2 (0.8).
  const plainOffer = (deliveredMs) => {
    const plain = newWorld(afternoon);
    plain.unlocked.push('P01');
    plain.inventory = { I01: 2n };
    plain.orders.deliveredMs = { P01: deliveredMs };
    assert.ok(arrangeStation(plain, 'P', 0, 'P01'));
    advanceWorld(plain, plain.stations.P[0].batch.end);
    const [order] = plain.orders.active;
    assert.ok(!Object.hasOwn(order, 'boosted'));
    assert.equal(order.reward, order.count * ((unitPrice(plain, 'P01') * BigInt(order.rewardRate) + 50n) / 100n));
    return order.rewardRate;
  };
  assert.equal(plainOffer(3 * twelveHours), 420);
  assert.equal(plainOffer(3 * twelveHours - 1), 480);
  // The decay never drops below the order manager's floor (0.5 at level 0).
  assert.equal(plainOffer(9 * twelveHours), 300);
  assert.ok(acceptOrder(world, offer.id));
  world.inventory.P01 = offer.count;
  assert.ok(deliverOrder(world, offer.id));
  // Delivering the boosted order adds its reward time and spends the boost.
  assert.deepEqual([world.orders.deliveredMs, world.orders.boost], [{ P01: 3 * twelveHours + offer.rewardMs }, {}]);
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders.deliveredMs, { P01: 3 * twelveHours + offer.rewardMs });
  restored.legacyGuideCompleted = true;
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  assert.deepEqual([restored.orders.deliveredMs, restored.orders.boost], [{}, {}]);
});

test('a boost stays until a boosted high order is delivered', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  world.orders.boost = { P01: 3 };
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  const [offer] = world.orders.active;
  assert.equal(offer.boosted, true);
  // Abandoning the accepted boosted order spends nothing and returns today's budget.
  assert.ok(acceptOrder(world, offer.id));
  assert.equal(world.orders.acceptedHours, offer.hours);
  assert.ok(abandonOrder(world, offer.id));
  assert.deepEqual([world.orders.boost, world.orders.acceptedHours, world.orders.challengeHoldUntilMs],
    [{ P01: 3 }, 0, null]);
});

test('time capsules bring the next order checkpoint forward', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01', 'P03');
  world.inventory = { I01: 2n };
  // Before the first product there is no timer to rush.
  assert.equal(orderRushCost(world), null);
  raiseOrderCapacity(world, [{ id: 'P02', produced: 10_000n }]);
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  assert.equal(world.orders.active.length, 1);
  const due = world.orders.nextAttemptMs;
  assert.equal(due - world.clockMs, halfHour);
  // 30 minutes left cost 100 capsules each; a checkpoint at or after the day's end cannot be rushed.
  assert.equal(orderRushCost(world), 3_000n);
  assert.equal(orderRushCost(world, due), null);
  assert.equal(orderRushCost(world, { dayEndMs: due + 1 }), 3_000n);
  const unchanged = structuredClone(world);
  assert.equal(rushOrder(world), false);
  assert.deepEqual(world, unchanged);
  world.capsules = 5_000n;
  const rushedAt = world.clockMs;
  assert.ok(rushOrder(world));
  assert.deepEqual([world.capsules, world.clockMs, world.orders.generated, world.orders.nextAttemptMs],
    [2_000n, rushedAt, 2, rushedAt + halfHour]);
  // The rushed checkpoint adds the second high order and a timed challenge for the researched P03.
  assert.deepEqual(world.orders.active.map(({ type }) => type), ['high', 'high', 'challenge']);
  assert.deepEqual(world.orders.active.filter(({ type }) => type === 'high').map(({ item }) => item), ['P01', 'P02']);
  for (const order of world.orders.active.filter(({ type }) => type === 'high')) assertHighHours(order);
  // Every candidate is already asked for and a challenge is on offer, but the next checkpoint rotates the
  // offered high order with the smallest ID, so it can still be rushed.
  assert.equal(orderRushCost(world), 3_000n);
  const [oldest, newer] = world.orders.active.filter(({ type }) => type === 'high');
  world.capsules = 3_000n;
  assert.ok(rushOrder(world));
  const highs = world.orders.active.filter(({ type }) => type === 'high');
  // P01 is the only candidate free once its order is withdrawn; the board keeps two high orders.
  assert.deepEqual(highs.map(({ id, item }) => [id, item]), [[newer.id, 'P02'], [world.orders.sequence.toString(), 'P01']]);
  assert.ok(!world.orders.active.includes(oldest));
  assert.deepEqual([world.capsules, world.orders.generated], [0n, 3]);
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders, world.orders);
  // Once every high order is accepted nothing rotates: the free high slot has no candidate left. With three
  // high orders generated today a normal order can come, so the checkpoint can still be rushed.
  for (const { id } of highs) assert.ok(acceptOrder(world, id));
  assert.equal(world.orders.acceptedHours, highs.reduce((sum, { hours }) => sum + hours, 0));
  assert.deepEqual(orderPlaceholders(world, world.clockMs + 4 * halfHour),
    [{ kind: 'noCandidate', dueMs: world.orders.nextAttemptMs }]);
  assert.equal(orderRushCost(world), 3_000n);
});

test('orders saved before order types load as high orders', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  // A save from the current format rejects a high order without its budget hours.
  const broken = encodeWorldRecord(world);
  delete broken.orders.active[0].hours;
  assert.throws(() => decodeWorldRecord(broken), { code: 'corrupt-transfer' });
  const legacy = encodeWorldRecord(world);
  delete legacy.orders.challengeHoldUntilMs;
  delete legacy.orders.acceptedHours;
  delete legacy.orders.deliveredMs;
  delete legacy.orders.boost;
  delete legacy.challengeCapsuleItems;
  // The old day-long flag migrates to no cooldown.
  legacy.orders.challengeHold = true;
  // Orders saved before reward times get one computed from the recorded peak, capped at 24 hours; a
  // stored standard time is dropped.
  for (const order of legacy.orders.active) {
    delete order.type;
    delete order.shellReward;
    delete order.rewardMs;
    delete order.hours;
    delete order.tierHours;
    order.standardMs = 1_000;
  }
  const loaded = decodeWorldRecord(legacy);
  assert.deepEqual(loaded.orders.active.map(({ type, item }) => [type, item]), [['high', 'P01']]);
  const [migrated] = loaded.orders.active;
  assert.equal(migrated.rewardMs,
    Math.min(standardMs(migrated.count, loaded.orders.capacity.P01), 24 * hourMs));
  assert.ok(!Object.hasOwn(migrated, 'standardMs'));
  // Saves from before the order budget: no budget used, budget hours from the reward time, the smallest
  // tier holding them, no acceptDay or boosted mark, and the old base research points kept as a minimum.
  const hours = Math.min(24, Math.max(1, Math.ceil(migrated.rewardMs / hourMs)));
  assert.deepEqual([migrated.hours, migrated.tierHours], [hours, tierHourValues.find((value) => value >= hours)]);
  assert.ok(!Object.hasOwn(migrated, 'acceptDay') && !Object.hasOwn(migrated, 'boosted'));
  assert.equal(migrated.legacyResearch, legacyPoints(migrated));
  assert.deepEqual([loaded.orders.challengeHoldUntilMs, loaded.orders.deliveredMs, loaded.orders.boost,
    loaded.orders.acceptedHours, loaded.challengeCapsuleItems], [null, {}, {}, 0, []]);
  assert.ok(!Object.hasOwn(loaded.orders, 'challengeHold') && !Object.hasOwn(loaded.orders, 'delivered'));
  // legacyResearch is saved as a decimal string and survives the round trip.
  const saved = encodeWorldRecord(loaded);
  assert.equal(saved.orders.active[0].legacyResearch, migrated.legacyResearch.toString());
  assert.deepEqual(decodeWorldRecord(saved).orders, loaded.orders);
});

test('delivery counts saved before the order budget become 12 hours of delivered reward time each', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01', 'P02');
  raiseOrderCapacity(world, [{ id: 'P01', produced: 10_000n }, { id: 'P02', produced: 10_000n }]);
  const legacy = encodeWorldRecord(world);
  delete legacy.orders.acceptedHours;
  delete legacy.orders.deliveredMs;
  legacy.orders.delivered = { P01: 2, P02: 5 };
  const loaded = decodeWorldRecord(legacy);
  assert.deepEqual(loaded.orders.deliveredMs, { P01: 2 * 43_200_000, P02: 5 * 43_200_000 });
  assert.ok(!Object.hasOwn(loaded.orders, 'delivered'));
  // The old counts are still checked.
  legacy.orders.delivered = { P01: 0 };
  assert.throws(() => decodeWorldRecord(legacy), { code: 'corrupt-transfer' });
  // A current save checks the used budget against today's budget.
  const over = encodeWorldRecord(world);
  over.orders.acceptedHours = highBudgetHours(world) + 1;
  assert.throws(() => decodeWorldRecord(over), { code: 'corrupt-transfer' });
});

test('accepting high orders uses the daily budget and withdraws offers that no longer fit', () => {
  const world = newWorld(afternoon);
  const day = world.orders.day;
  raiseOrderCapacity(world, ['P01', 'P02', 'P03'].map((id) => ({ id, produced: 10_000n })));
  const high = (id, item, hours) => ({ id, type: 'high', item, status: 'offered', count: 1n, reward: 1_000n,
    rewardRate: 500, rewardMs: hours * hourMs, tierHours: hours, hours });
  world.orders = { ...world.orders, sequence: 3n, nextAttemptMs: world.clockMs + halfHour,
    active: [high('1', 'P01', 24), high('2', 'P02', 12), high('3', 'P03', 2)] };
  assert.equal(highBudgetHours(world), 36);
  // An order larger than the remaining budget can neither be accepted nor delivered at once.
  world.orders.acceptedHours = 30;
  world.inventory.P02 = 1n;
  assert.equal(canDeliverOffered(world, '2'), false);
  assert.equal(deliverOfferedOrder(world, '2'), false);
  assert.equal(acceptOrder(world, '2'), false);
  world.orders.acceptedHours = 0;
  assert.ok(acceptOrder(world, '1'));
  // 12 left: the 12-hour and 2-hour offers still fit.
  assert.deepEqual([world.orders.acceptedHours, world.orders.active.map(({ id, status }) => [id, status])],
    [24, [['1', 'locked'], ['2', 'offered'], ['3', 'offered']]]);
  assert.equal(world.orders.active[0].acceptDay, day);
  assert.ok(acceptOrder(world, '3'));
  // 10 left: the 12-hour offer is withdrawn.
  assert.deepEqual([world.orders.acceptedHours, world.orders.active.map(({ id, status }) => [id, status])],
    [26, [['1', 'locked'], ['3', 'locked']]]);
  // Accepting again changes nothing.
  assert.equal(acceptOrder(world, '3'), false);
  assert.equal(world.orders.acceptedHours, 26);
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(world)).orders, world.orders);
  // One high slot is free and P02 is an unused candidate again, so one placeholder shows the next checkpoint.
  assert.deepEqual(orderPlaceholders(world, world.clockMs + 4 * halfHour),
    [{ kind: 'scheduled', dueMs: world.orders.nextAttemptMs }]);
  // Abandoning an order accepted today returns its hours.
  assert.ok(abandonOrder(world, '3'));
  assert.equal(world.orders.acceptedHours, 24);
  // The day change restarts the budget; an order accepted on an earlier day returns nothing.
  synchronizeOrders(world, localCalendarDay(afternoon + 86_400_000));
  assert.equal(world.orders.acceptedHours, 0);
  assert.deepEqual(world.orders.active.map(({ id }) => id), ['1']);
  assert.ok(abandonOrder(world, '1'));
  assert.equal(world.orders.acceptedHours, 0);
});

test('delivering an offered high order at once uses its budget and withdraws offers that no longer fit', () => {
  const world = newWorld(afternoon);
  raiseOrderCapacity(world, ['P01', 'P02'].map((id) => ({ id, produced: 10_000n })));
  const high = (id, item, hours) => ({ id, type: 'high', item, status: 'offered', count: 1n, reward: 1_000n,
    rewardRate: 500, rewardMs: hours * hourMs, tierHours: hours, hours });
  world.orders = { ...world.orders, sequence: 2n, nextAttemptMs: world.clockMs + halfHour,
    active: [high('1', 'P01', 24), high('2', 'P02', 24)] };
  world.inventory.P01 = 1n;
  assert.ok(canDeliverOffered(world, '1'));
  const points = world.basicResearchPoints;
  assert.ok(deliverOfferedOrder(world, '1'));
  // A 24-hour high order grants 100 + 30 × 24 = 820 basic research points before the rate.
  assert.equal(world.basicResearchPoints - points, 820n * BigInt(basicResearchRatePercent(world)) / 100n);
  // 12 left: the other 24-hour offer is withdrawn; the delivered order counts its reward time.
  assert.deepEqual([world.orders.acceptedHours, world.orders.active, world.orders.deliveredMs],
    [24, [], { P01: 24 * hourMs }]);
});

test('shell payouts use fixed reward time, independent of budget hours, legacy research and bonuses', () => {
  const world = newWorld(afternoon);
  world.tech.basicResearchRate = 50;
  world.managers.roles.orders.affinity = 10_950_000n;
  for (const [type, origin, rewardMs, expected] of [
    ['normal', undefined, 239_999, 85n], ['normal', undefined, 240_000, 86n],
    ['normal', undefined, 4 * hourMs, 145n], ['high', undefined, halfHour, 262n],
    ['high', undefined, 24 * hourMs, 2025n], ['challenge', 'timed', 71_999, 600n],
    ['challenge', 'timed', 72_000, 601n], ['challenge', 'timed', 24 * hourMs, 1800n],
    ['challenge', 'unlock', 287_999, 150n], ['challenge', 'unlock', 288_000, 151n],
    ['challenge', 'unlock', hourMs, 162n], ['challenge', 'unlock', 24 * hourMs, 450n],
  ]) {
    const order = { type, origin, rewardMs, hours: 1, legacyResearch: 10_000n };
    assert.equal(orderSelectedReward(world, order), 36_000n);
    assert.equal(orderShellReward(order), expected);
    assert.equal(orderSelectedReward(world, { ...order, shellReward: true }), expected);
  }
});

function firstHighOffer(seed) {
  const world = newWorld(afternoon, seed);
  world.unlocked.push('P01', 'I02', 'P02', 'I03', 'P03');
  world.inventory.I01 = 2n;
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  return world;
}

test('a replacement rolls its own reward from the next order ID in both directions', () => {
  for (const [seed, firstShells] of [[shellsFirst, true], [researchFirst, false]]) {
    const world = firstHighOffer(seed);
    const [first] = world.orders.active;
    assert.equal(Object.hasOwn(first, 'shellReward'), firstShells);
    raiseOrderCapacity(world, ['P02', 'P03'].map(id => ({ id, produced: 10_000n })));
    const restored = decodeWorldRecord(encodeWorldRecord(world));
    for (const draft of [world, restored]) {
      assert.ok(replaceOrder(draft, first.id));
      const [next] = draft.orders.active;
      assert.equal(next.id, '2');
      assert.equal(next.shellReward, firstShells ? undefined : true);
      assert.equal(draft.decorationShells, 0n);
      assert.equal(draft.basicResearchPoints, 0n);
    }
    assert.deepEqual(restored.orders, world.orders);
  }
});

test('the first high offer rolls shells at generation and an old unmarked order stays research', () => {
  const world = firstHighOffer(shellsFirst);
  const [order] = world.orders.active;
  assert.deepEqual([order.id, order.type, order.shellReward], ['1', 'high', true]);
  const shells = 225n + BigInt(order.rewardMs) / 48_000n;
  assert.equal(orderSelectedReward(world, order), shells);
  const record = encodeWorldRecord(world);
  assert.equal(record.orders.active[0].shellReward, true);
  const restored = decodeWorldRecord(record);
  assert.deepEqual(restored, world);
  record.orders.active[0].shellReward = 'true';
  assert.throws(() => decodeWorldRecord(record), { code: 'corrupt-transfer' });
  delete record.orders.active[0].shellReward;
  delete record.decorationOwned;
  delete record.decorationShells;
  const legacy = decodeWorldRecord(record);
  assert.equal(Object.hasOwn(legacy.orders.active[0], 'shellReward'), false);
  const points = orderPoints(legacy, order);
  assert.equal(orderSelectedReward(legacy, legacy.orders.active[0]), points);

  restored.inventory[order.item] = order.count;
  const before = structuredClone(restored);
  assert.equal(deliverOfferedOrder(restored, order.id, points), false);
  assert.deepEqual(restored, before);
  assert.ok(deliverOfferedOrder(restored, order.id, shells));
  assert.equal(deliverOfferedOrder(restored, order.id, shells), false);
  assert.equal(restored.decorationShells, shells);
  assert.equal(restored.basicResearchPoints, before.basicResearchPoints);
  assert.equal(restored.coins, before.coins + order.reward);
  assert.equal(restored.inventory[order.item], 0n);
  assert.equal(restored.stats.ordersCompleted, 1n);
  assert.equal(restored.orders.acceptedHours, order.hours);
  assert.equal(restored.orders.deliveredMs[order.item], order.rewardMs);
  legacy.inventory[order.item] = order.count;
  assert.ok(deliverOfferedOrder(legacy, order.id, points));
  assert.deepEqual(legacy, { ...restored, basicResearchPoints: restored.basicResearchPoints + points, decorationShells: 0n });
});

test('timed and normal offers keep their generated shells through acceptance and reload, with challenge capsules and boost', () => {
  const world = newWorld(afternoon, rewardSeed(draw => draw(4n) < 20n && draw(5n) < 20n));
  world.unlocked.push('P01', 'I02', 'P02');
  world.inventory.I01 = 2n;
  world.orders.generated = 3;
  world.orders.sequence = 3n;
  world.orders.acceptedHours = highBudgetHours(world);
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  advanceWorld(world, world.orders.nextAttemptMs);
  const [timed, normal] = world.orders.active;
  assert.deepEqual([timed.origin, normal.type], ['timed', 'normal']);
  assert.deepEqual([timed.id, timed.shellReward, normal.id, normal.shellReward], ['4', true, '5', true]);
  assert.ok(acceptOrder(world, normal.id));
  assert.ok(acceptOrder(world, timed.id));
  assert.deepEqual(world.orders.active, [timed, normal].map(order => ({ ...order, status: 'locked' })));
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders, world.orders);
  const before = structuredClone(restored);
  const challengeShells = 600n + BigInt(timed.rewardMs) / 72_000n;
  assert.equal(deliverLockedOrder(restored, timed.id, challengeShells), false);
  assert.deepEqual(restored, before);
  restored.inventory[timed.item] = timed.count;
  restored.inventory[normal.item] = normal.count;
  assert.equal(deliverLockedOrder(restored, timed.id, challengeShells + 1n), false);
  assert.ok(deliverLockedOrder(restored, timed.id, challengeShells));
  assert.equal(restored.decorationShells, challengeShells);
  assert.equal(restored.capsules, before.capsules + 2000n);
  assert.deepEqual(restored.challengeCapsuleItems, [timed.item]);
  assert.equal(restored.orders.boost[timed.item], 3);
  const normalShells = 85n + BigInt(normal.rewardMs) / 240_000n;
  assert.ok(deliverLockedOrder(restored, normal.id, normalShells));
  assert.equal(restored.decorationShells, challengeShells + normalShells);
  assert.equal(restored.basicResearchPoints, before.basicResearchPoints);
  assert.equal(restored.coins, before.coins + timed.reward + normal.reward);
  assert.equal(restored.orders.acceptedHours, highBudgetHours(restored));
});

test('an unlock challenge retains its generated shells through sale and reload, with a quarter of the payout', () => {
  const world = newWorld(afternoon, shellsFirst);
  world.legacyGuideCompleted = true;
  world.unlocked.push('P01');
  assert.ok(addUnlockChallenge(world, 'P01'));
  const [order] = world.orders.active;
  assert.equal(order.shellReward, true);
  assert.ok(acceptOrder(world, order.id));
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders.active, [{ ...order, status: 'locked', shellReward: true }]);
  const before = structuredClone(restored);
  restored.inventory.P01 = order.count;
  const shells = 150n + BigInt(order.rewardMs) / 288_000n;
  assert.ok(deliverLockedOrder(restored, order.id, shells));
  assert.equal(restored.decorationShells, shells);
  assert.equal(restored.basicResearchPoints, before.basicResearchPoints);
  assert.equal(restored.capsules, before.capsules + 2000n);
  assert.equal(restored.coins, before.coins + order.reward);
  assert.equal(deliverLockedOrder(restored, order.id, shells), false);
});

test('the opening draws unlock bread then sugarcane and the bread unlock challenge outlives days and farm sales', () => {
  const world = newWorld(afternoon, researchFirst);
  world.basicResearchPoints = 200n;
  const offer = qualityDrawOffer(world);
  assert.equal(offer.unlockChanceBasisPoints, 1000);
  const first = drawQuality(world, 'single', offer);
  assert.deepEqual([first.count, first.gains, first.unlocked], [1n, {}, ['P01']]);
  assert.ok(world.unlocked.includes('P01'));
  // The unlock challenge takes the next order ID but no quota; with no run value it asks for one piece.
  const [challenge] = world.orders.active;
  assert.equal(Object.hasOwn(challenge, 'shellReward'), false);
  const price = BigInt(catalog.items.P01.price);
  assert.deepEqual([challenge.id, challenge.type, challenge.origin, challenge.item, challenge.status, challenge.count],
    ['1', 'challenge', 'unlock', 'P01', 'offered', 1n]);
  // One loaf takes far less than 8 hours, so the reward time is its standard time at the base output.
  assert.deepEqual([challenge.reward, challenge.rewardRate, challenge.bonus, challenge.rewardMs],
    [(price * 130n + 5n) / 10n, 1300, 0n, standardMs(1n, baseHourly('P01'))]);
  assert.ok(!Object.hasOwn(challenge, 'capsules'));
  assert.ok(!Object.hasOwn(challenge, 'pioneer'));
  assert.deepEqual([world.orders.sequence, world.orders.generated, world.orders.nextAttemptMs], [1n, 0, null]);
  assert.equal(canReplaceOrder(world, challenge.id), false);
  assert.equal(replaceOrder(world, challenge.id), false);
  // The second draw unlocks sugarcane, which is not a product and adds no order.
  const second = drawQuality(world, 'single');
  assert.deepEqual(second.unlocked, ['C02']);
  assert.deepEqual([world.orders.active.length, world.basicResearchPoints, world.qualityDraws], [1, 0n, 2n]);
  // An unlock challenge saved before this run's first checkpoint loads back unchanged.
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders, world.orders);
  // A day change keeps the offered unlock challenge.
  synchronizeOrders(restored, localCalendarDay(afternoon + 86_400_000));
  assert.deepEqual(restored.orders.active, [challenge]);
  // Selling the farm keeps it with its status, count and reward.
  assert.ok(acceptOrder(restored, challenge.id));
  restored.legacyGuideCompleted = true;
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  assert.deepEqual(restored.orders.active, [{ ...challenge, status: 'locked' }]);
  assert.deepEqual([restored.orders.candidates, restored.orders.nextAttemptMs], [[], null]);
  const sold = decodeWorldRecord(encodeWorldRecord(restored));
  assert.deepEqual(sold.orders, restored.orders);
  // Abandoning an unlock challenge removes it without a cooldown.
  assert.ok(abandonOrder(sold, challenge.id));
  assert.deepEqual([sold.orders.active, sold.orders.challengeHoldUntilMs], [[], null]);
  // Delivering one grants a quarter of 240 + 20 per reward hour basic research points, scaled, and the
  // first-completion capsules. One loaf takes well under an hour, so this is 240 / 4 = 60 scaled.
  assert.equal(orderPoints(restored, challenge), 60n * BigInt(basicResearchRatePercent(restored)) / 100n);
  const delivered = decodeWorldRecord(encodeWorldRecord(restored));
  delivered.inventory.P01 = 1n;
  const before = { points: delivered.basicResearchPoints, capsules: delivered.capsules };
  assert.ok(deliverOrder(delivered, challenge.id));
  assert.deepEqual([delivered.basicResearchPoints - before.points, delivered.capsules - before.capsules],
    [orderPoints(delivered, challenge), 2000n]);
  assert.equal(delivered.decorationShells, 0n);
  assert.deepEqual(delivered.challengeCapsuleItems, ['P01']);
});

test('timed challenges skip unlock challenge products and count only timed challenges', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01', 'I02', 'P02');
  world.inventory = { I01: 2n };
  assert.ok(addUnlockChallenge(world, 'P02'));
  assert.equal(addUnlockChallenge(world, 'P02'), false);
  assert.equal(addUnlockChallenge(world, 'C01'), false);
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  assert.deepEqual(world.orders.active.map(({ type, item }) => [type, item]), [['challenge', 'P02'], ['high', 'P01']]);
  const due = world.orders.nextAttemptMs;
  // The only researched product not made this run already has an unlock challenge.
  advanceWorld(world, due);
  assert.equal(world.orders.active.length, 2);
  world.unlocked.push('P03');
  advanceWorld(world, due + halfHour);
  const timed = world.orders.active.at(-1);
  assert.deepEqual([timed.type, timed.origin, timed.item], ['challenge', 'timed', 'P03']);
  // Accepting the timed challenge keeps the offered unlock challenge.
  assert.ok(acceptOrder(world, timed.id));
  assert.deepEqual(world.orders.active.map(({ origin, status }) => [origin ?? null, status]),
    [['unlock', 'offered'], [null, 'offered'], ['timed', 'locked']]);
  // Older challenges load as timed challenges without their pioneer reward; challenges for products not
  // researched are removed.
  const legacy = encodeWorldRecord(world);
  const saved = legacy.orders.active.find(({ id }) => id === timed.id);
  delete saved.origin;
  saved.pioneer = '300';
  saved.capsules = '1000';
  const loaded = decodeWorldRecord(legacy);
  const migrated = loaded.orders.active.find(({ id }) => id === timed.id);
  assert.deepEqual([migrated.origin, Object.hasOwn(migrated, 'capsules'), Object.hasOwn(migrated, 'pioneer'),
    migrated.rewardMs], ['timed', false, false, timed.rewardMs]);
  legacy.unlocked = legacy.unlocked.filter((id) => id !== 'P03');
  const pruned = decodeWorldRecord(legacy);
  assert.deepEqual(pruned.orders.active.map(({ type, item }) => [type, item]), [['challenge', 'P02'], ['high', 'P01']]);
});

test('research draws follow the unlockable pool draw by draw and replay from the saved sequence', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01', 'C02');
  world.tech.recipeDiscount = 75;
  world.basicResearchPoints = 100n * 60n;
  const offer = qualityDrawOffer(world, 'all');
  assert.equal(offer.unlockChanceBasisPoints, 2500);
  const replay = structuredClone(world);
  const before = new Set(world.unlocked);
  const result = drawQuality(world, 'all', offer);
  assert.deepEqual(drawQuality(replay, 'all', offer), result);
  assert.deepEqual(replay.orders, world.orders);
  const qualityGains = Object.values(result.gains).reduce((sum, gain) => sum + gain, 0n);
  assert.equal(qualityGains + BigInt(result.unlocked.length), 60n);
  // Each unlocked recipe had every prerequisite unlocked when it was drawn.
  const known = new Set(before);
  for (const id of result.unlocked) {
    assert.ok(!known.has(id) && catalog.research[id].requires.every((required) => known.has(required)));
    known.add(id);
  }
  assert.deepEqual(world.unlocked, [...before, ...result.unlocked]);
  // Quality gains only go to recipes unlocked before the draw that raised them.
  for (const id of Object.keys(result.gains)) assert.ok(known.has(id));
  // Every unlocked product got its unlock challenge in unlock order.
  const products = result.unlocked.filter((id) => catalog.items[id].kind.startsWith('P'));
  assert.deepEqual(world.orders.active.map(({ item, origin }) => [item, origin]), products.map((id) => [id, 'unlock']));
});
