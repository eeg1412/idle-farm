import assert from 'node:assert/strict';
import test from 'node:test';
import catalog from '../src/content/game-data.json' with { type: 'json' };
import { basicResearchRatePercent, unitPrice } from '../src/game/advancement.js';
import { managerGiftRemaining } from '../src/game/managers.js';
import { localCalendarDay } from '../src/game/market.js';
import { objectives, settleTaskRewards } from '../src/game/objectives.js';
import { drawQuality, qualityDrawOffer } from '../src/game/quality.js';
import {
  abandonOrder, acceptOrder, addUnlockChallenge, canDeliverOrder, canReplaceOrder, challengeCooldownMs, deliverOrder,
  hasDeliverableOrder,
  orderItemTags, orderRushCost, raiseOrderCapacity, replaceOrder, rushOrder, synchronizeOrders,
} from '../src/game/orders.js';
import {
  advanceWorld, arrangeStation, buyStation, farmSaleOffer, newWorld, orderStandardTime, productionDurationMs, sellFarm,
  stationMultiplier, updateWorldWallTime,
} from '../src/game/world.js';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.js';

const halfHour = 30 * 60_000;
const afternoon = new Date(2026, 10, 22, 15).getTime();
// Base hourly output at level 1 without technology, in hundredths per hour.
const baseHourly = (id) => {
  const duration = BigInt(catalog.items[id].durationMs);
  return (BigInt(catalog.items[id].output) * 360_000_000n + duration / 2n) / duration;
};
// ceil(count × 100 × 1 hour / C) for C hundredths per hour.
const standardMs = (count, hourly) => Number((count * 360_000_000n + hourly - 1n) / hourly);
const hourMs = 3_600_000;
// Basic research points of a delivered order: max(type minimum 50/100/300, floor(1000 × s × (8 + h) /
// 2,764,800) from its rewardMs), a quarter for unlock challenges, scaled by the basic research rate.
const orderPoints = (world, order) => {
  const seconds = BigInt(Math.floor(order.rewardMs / 1000));
  const time = 1000n * seconds * (8n + seconds / 3600n) / 2_764_800n;
  const floor = { normal: 50n, high: 100n, challenge: 300n }[order.type];
  const points = time > floor ? time : floor;
  const base = order.type === 'challenge' && order.origin === 'unlock' ? points / 4n : points;
  return base * BigInt(basicResearchRatePercent(world)) / 100n;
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
  // 7,831 × 5.5 rounds to 43,071 for each of the three pieces.
  assert.deepEqual([offer.type, offer.item, offer.count, offer.reward, offer.rewardRate],
    ['high', 'P02', 3n, 129_213n, 550]);
  assert.ok(acceptOrder(world, offer.id));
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
    [129_213n, 129_213n, 129_213n]);
  assert.deepEqual([restored.productionValue, restored.lifetimeProductionValue, restored.prestigeCredit],
    [before.value, before.lifetime, before.credit]);
  assert.equal(managerGiftRemaining(restored), 0n);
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
  assert.deepEqual([first.item, first.count, world.orders.generated, world.orders.replaced], ['P01', 3n, 1, 0]);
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
  assert.deepEqual([loaded.orders.challengeHoldUntilMs, loaded.orders.delivered, loaded.orders.boost], [null, {}, {}]);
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
  assert.ok(acceptOrder(loaded, replacement.id));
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
  assert.deepEqual([loaded.orders.generated, loaded.orders.replaced, loaded.orders.nextAttemptMs], [3, 1, null]);
  loaded.inventory.I01 = 2n;
  assert.ok(arrangeStation(loaded, 'P', 0, 'P01'));
  const end = loaded.stations.P[0].batch.end;
  advanceWorld(loaded, end);
  assert.deepEqual(loaded.orders.active, []);
  assert.equal(loaded.orders.nextAttemptMs, end + halfHour);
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
  // Before the first-order task pays out, high orders are capped at 10 pieces, below 3 hours of the peak.
  assert.ok((peak * 3n + 99n) / 100n > 10n);
  assert.equal(offer.count, 10n);
  // The reward time is the standard time of the capped count at the recorded peak (shorter than 3 hours).
  assert.ok(standardMs(10n, peak) < 3 * hourMs);
  assert.equal(offer.rewardMs, standardMs(10n, peak));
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
  const world = newWorld(afternoon);
  // P02 and P03 join the candidates below, so their recipes are researched as in real play; P04 stays a
  // researched product never made this run.
  world.unlocked.push('P01', 'I02', 'I03', 'P02', 'P03', 'P04');
  world.inventory = { I01: 2n };
  world.orders.generated = 3;
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  // The first product starts the timer but today's high orders are already used up.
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
  // Delivering a challenge pays its fixed coin reward, grants max(300, reward-time points) basic research
  // points scaled by the basic research rate, grants 2,000 capsules once per product and boosts high orders.
  const delivered = decodeWorldRecord(encodeWorldRecord(world));
  const [first] = challenges;
  assert.ok(acceptOrder(delivered, first.id));
  assert.deepEqual(delivered.orders.active.map(({ type }) => type), ['challenge', 'normal', 'normal']);
  delivered.inventory[first.item] = first.count;
  const before = { coins: delivered.coins, capsules: delivered.capsules, points: delivered.basicResearchPoints };
  assert.ok(deliverOrder(delivered, first.id));
  assert.deepEqual([delivered.coins - before.coins, delivered.capsules - before.capsules], [first.reward, 2000n]);
  assert.equal(delivered.basicResearchPoints - before.points, orderPoints(delivered, first));
  assert.deepEqual(delivered.challengeCapsuleItems, [first.item]);
  assert.deepEqual([delivered.orders.boost, delivered.orders.delivered], [{ [first.item]: 3 }, {}]);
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

test('high orders decay with repeated deliveries and spend a challenge boost', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  world.orders.delivered = { P01: 3 };
  world.orders.boost = { P01: 1 };
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  const [offer] = world.orders.active;
  assert.equal(offer.type, 'high');
  // k = 3 gives 0.7 times; the boost adds 2 times before the decay: floor((U × 70 × 7 + 50) / 100).
  assert.equal(offer.reward, offer.count * ((unitPrice(world, 'P01') * 70n * 7n + 50n) / 100n));
  assert.equal(offer.rewardRate, 490);
  assert.ok(!Object.hasOwn(offer, 'standardMs'));
  assert.deepEqual(world.orders.boost, {});
  // Without a boost, k = 3 is 0.5 × 0.7 = 3.5 times.
  const plain = newWorld(afternoon);
  plain.unlocked.push('P01');
  plain.inventory = { I01: 2n };
  plain.orders.delivered = { P01: 3 };
  assert.ok(arrangeStation(plain, 'P', 0, 'P01'));
  advanceWorld(plain, plain.stations.P[0].batch.end);
  const [plainOffer] = plain.orders.active;
  assert.equal(plainOffer.rewardRate, 350);
  assert.equal(plainOffer.reward, plainOffer.count * ((unitPrice(plain, 'P01') * 350n + 50n) / 100n));
  assert.ok(acceptOrder(world, offer.id));
  world.inventory.P01 = offer.count;
  assert.ok(deliverOrder(world, offer.id));
  assert.deepEqual(world.orders.delivered, { P01: 4 });
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders.delivered, { P01: 4 });
  restored.legacyGuideCompleted = true;
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  assert.deepEqual([restored.orders.delivered, restored.orders.boost], [{}, {}]);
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
  // With every candidate already asked for and a challenge on offer, the next checkpoint cannot generate
  // and cannot be rushed.
  assert.equal(orderRushCost(world), null);
  assert.equal(rushOrder(world), false);
  const restored = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(restored.orders, world.orders);
});

test('orders saved before order types load as high orders', () => {
  const world = newWorld(afternoon);
  world.unlocked.push('P01');
  world.inventory = { I01: 2n };
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  advanceWorld(world, world.stations.P[0].batch.end);
  const legacy = encodeWorldRecord(world);
  delete legacy.orders.challengeHoldUntilMs;
  delete legacy.orders.delivered;
  delete legacy.orders.boost;
  delete legacy.challengeCapsuleItems;
  // The old day-long flag migrates to no cooldown.
  legacy.orders.challengeHold = true;
  // Orders saved before reward times get one computed from the recorded peak, capped at 24 hours; a
  // stored standard time is dropped.
  for (const order of legacy.orders.active) {
    delete order.type;
    delete order.rewardMs;
    order.standardMs = 1_000;
  }
  const loaded = decodeWorldRecord(legacy);
  assert.deepEqual(loaded.orders.active.map(({ type, item }) => [type, item]), [['high', 'P01']]);
  const [migrated] = loaded.orders.active;
  assert.equal(migrated.rewardMs,
    Math.min(standardMs(migrated.count, loaded.orders.capacity.P01), 24 * hourMs));
  assert.ok(!Object.hasOwn(migrated, 'standardMs'));
  assert.deepEqual([loaded.orders.challengeHoldUntilMs, loaded.orders.delivered, loaded.orders.boost,
    loaded.challengeCapsuleItems], [null, {}, {}, []]);
  assert.ok(!Object.hasOwn(loaded.orders, 'challengeHold'));
});

test('the opening draws unlock bread then sugarcane and the bread unlock challenge outlives days and farm sales', () => {
  const world = newWorld(afternoon);
  world.basicResearchPoints = 200n;
  const offer = qualityDrawOffer(world);
  assert.equal(offer.unlockChanceBasisPoints, 1000);
  const first = drawQuality(world, 'single', offer);
  assert.deepEqual([first.count, first.gains, first.unlocked], [1n, {}, ['P01']]);
  assert.ok(world.unlocked.includes('P01'));
  // The unlock challenge takes the next order ID but no quota; with no run value it asks for one piece.
  const [challenge] = world.orders.active;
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
  // Delivering one grants a quarter of max(300, its reward-time points) basic research points, scaled, and
  // the first-completion capsules. One loaf's reward time is far below the minimum, so this is 75 scaled.
  assert.equal(orderPoints(restored, challenge), 75n * BigInt(basicResearchRatePercent(restored)) / 100n);
  const delivered = decodeWorldRecord(encodeWorldRecord(restored));
  delivered.inventory.P01 = 1n;
  const before = { points: delivered.basicResearchPoints, capsules: delivered.capsules };
  assert.ok(deliverOrder(delivered, challenge.id));
  assert.deepEqual([delivered.basicResearchPoints - before.points, delivered.capsules - before.capsules],
    [orderPoints(delivered, challenge), 2000n]);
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
