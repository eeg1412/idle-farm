import test from 'node:test';
import assert from 'node:assert/strict';
import { researchOffer, techDefinitions, techOffer, upgradeTech } from '../src/game/advancement.ts';
import { grantDevelopmentTools, resetAllWishes } from '../src/game/development-tools.ts';
import { giftManager, managerAffinityThreshold, managerDailyAffinityCap, managerIds, quoteManagerGift,
  synchronizeManagerCalendar } from '../src/game/managers.ts';
import { layoutOf, validPlacement } from '../src/game/production-lines.ts';
import { advanceWorld, arrangeStation, buyStation, catalog, newWorld, stationOffer } from '../src/game/world.ts';

test('resetting all wishes clears only daily gain and fractional credit for every role, including on repeat', () => {
  const world = newWorld(0);
  world.inventory.C01 = 100n;
  world.stats.revenue = world.productionValue = 500n;
  world.merchant.produced.C01 = 1n;
  world.managers.spent = 500n;
  world.managers.affinitySpent = 400n;
  for (const id of managerIds) Object.assign(world.managers.roles[id], {
    affinity: managerAffinityThreshold(3) + 20n, dailyGain: 20n, affinityRemainder: 3n, wants: ['C01'],
    currentReturn: 400n, readyReturn: 250n, readyCapsules: 75n, sequence: 2n,
  });
  const previous = world.managers;
  const expected = structuredClone(world);
  for (const role of Object.values(expected.managers.roles)) {
    Object.assign(role, { dailyGain: 0n, affinityRemainder: 0n });
  }

  assert.equal(resetAllWishes(world), true);
  for (const role of Object.values(previous.roles)) {
    assert.equal(role.dailyGain, 20n);
    assert.equal(role.affinityRemainder, 3n);
  }
  assert.deepEqual(world, expected);
  assert.equal(resetAllWishes(world), true);
  assert.deepEqual(world, expected);
});

test('each role qualifies for next-day capsules independently after resetting all wishes', () => {
  const world = newWorld(0);
  synchronizeManagerCalendar(world, '2026-12-22');
  world.stats.revenue = world.productionValue = 10n ** 20n;
  world.inventory.C01 = 300_000n;
  // Level two has a strictly positive minimum capsule reward.
  const recipients = ['field', 'robot'];
  for (const id of recipients) world.managers.roles[id].affinity = managerAffinityThreshold(2);
  const cap = managerDailyAffinityCap(world);
  const sendGift = (state, id) => giftManager(state, quoteManagerGift(state, id, 'C01', 100_000n));
  for (const id of recipients) assert.equal(sendGift(world, id).gain, cap);
  assert.equal(resetAllWishes(world), true);
  for (const recipient of recipients) {
    const branch = structuredClone(world);
    assert.equal(sendGift(branch, recipient).gain, cap);
    assert.equal(branch.managers.roles[recipient].affinity, managerAffinityThreshold(2) + 2n * cap);
    synchronizeManagerCalendar(branch, '2026-12-23');
    for (const id of recipients) {
      const role = branch.managers.roles[id];
      assert.equal(role.readyCapsules > 0n, id === recipient);
      if (id !== recipient) assert.equal(role.readyReturn, world.managers.roles[id].currentReturn);
    }
  }
});

test('development tools unlock every item and complete every technology without losing a large balance', () => {
  const world = newWorld(0);
  const existingCoins = 10n ** 120n + 17n;
  world.coins = existingCoins;
  const existingShells = 10n ** 90n + 3n;
  world.decorationShells = existingShells;
  world.unlocked.push('C02');
  world.tech.cropYield = 2;

  assert.equal(grantDevelopmentTools(world), true);

  assert.equal(world.coins, existingCoins + 1_000_000_000_000n);
  assert.equal(world.decorationShells, existingShells + 10_000_000n);
  assert.deepEqual(new Set(world.unlocked), new Set(Object.keys(catalog.items)));
  assert.equal(world.unlocked.length, new Set(world.unlocked).size);
  for (const id of Object.keys(catalog.research)) assert.equal(researchOffer(world, id), null);
  // Unlocking everything adds no unlock challenges.
  assert.deepEqual(world.orders.active, []);
  assert.equal(techDefinitions.length, 45);
  assert.equal(world.tech.processorSpeed, 50);
  assert.equal(world.tech.refinerySpeed, 50);
  assert.ok(!Object.hasOwn(world.tech, 'workshopSpeed'));
  for (const { key, maxLevel } of techDefinitions) {
    const offer = techOffer(world, key);
    assert.equal(offer.maxed, true, key);
    assert.equal(offer.level, maxLevel, key);
    assert.equal(offer.eligible, false, key);
  }
});

test('development tools preserve production batches, quality, inventory and recorded business events', () => {
  const world = newWorld(0);
  world.inventory = { C01: 12n, I01: 3n };
  assert.equal(arrangeStation(world, 'I', 0, 'I01'), true);
  advanceWorld(world, 1000);
  world.reserves = { C01: 4n };
  world.quality = { C01: '1000000000000000000000', I01: '7' };
  world.researchPoints = 9n;
  world.productionValue = 77n;
  world.stats = {
    produced: { C01: 7n, I01: 2n }, sold: 3n, plots: 4n,
    revenue: 9n, lifetimeRevenue: 16n, boughtL: 2n, boughtF: 1n,
  };
  const before = structuredClone(world);

  grantDevelopmentTools(world);

  // The granted lines are placed on the harbor map; existing lines keep their places.
  const { coins: beforeCoins, unlocked: beforeUnlocked, tech: beforeTech, capsules: beforeCapsules,
    bricks: beforeBricks, pendingLines: beforePending, ...beforeBusiness } = before;
  const { coins, unlocked, tech, capsules, bricks, pendingLines, ...afterBusiness } = structuredClone(world);
  assert.deepEqual(pendingLines, beforePending);
  const lineCount = Object.values({ ...world.facilities, ...world.stations }).reduce((sum, lines) => sum + lines.length, 0);
  assert.equal(bricks.length, lineCount);
  assert.equal(new Set(bricks.map(({ kind, index }) => kind + index)).size, lineCount);
  assert.equal(new Set(bricks.map(({ x, z }) => x + ',' + z)).size, lineCount);
  assert.ok(bricks.every(({ kind, index, x, z, turn }) =>
    index < (world.facilities[kind] ?? world.stations[kind]).length && validPlacement(x, z, turn)));
  for (const placed of layoutOf(before)) assert.ok(bricks.some((brick) => JSON.stringify(brick) === JSON.stringify(placed)));
  assert.deepEqual(beforeBricks, []);
  for (const group of ['facilities', 'stations']) {
    for (const [kind, lines] of Object.entries(afterBusiness[group])) {
      const added = lines.splice(beforeBusiness[group][kind].length);
      assert.equal(added.length, 100);
      assert.ok(added.every(({ level, batch, recipe }) => level === '1' && batch === null && recipe === null));
    }
  }
  assert.deepEqual(afterBusiness, { ...beforeBusiness, decorationShells: beforeBusiness.decorationShells + 10_000_000n });
});

test('repeated development grants add coins and shells again while leaving completed unlocks and business state unchanged', () => {
  const world = newWorld(0);
  world.coins = 10_000n;
  assert.ok(buyStation(world, 'P'));
  world.researchPoints = 32_875n;
  for (let i = 0; i < 15; i++) assert.ok(upgradeTech(world, 'processorLines', techOffer(world, 'processorLines')));
  const existing = structuredClone(world.stations);
  grantDevelopmentTools(world);
  assert.equal(world.capsules, 144_000n);
  assert.equal(world.decorationShells, 10_000_000n);
  assert.deepEqual(world.stations.I.slice(0, 16), existing.I);
  assert.deepEqual(world.stations.P.slice(0, 2), existing.P);
  assert.deepEqual(world.stations.I.slice(16).map(({ order }) => order), Array.from({ length: 85 }, (_, i) => i + 18));
  assert.deepEqual(world.stations.P.slice(2).map(({ order }) => order), Array.from({ length: 100 }, (_, i) => i + 103));
  assert.equal(stationOffer(world, 'P').cost, 118_750n);
  const firstGrant = structuredClone(world);
  world.capsules = 0n;

  assert.equal(grantDevelopmentTools(world), true);

  assert.deepEqual(world, { ...firstGrant, coins: firstGrant.coins + 1_000_000_000_000n, decorationShells: 20_000_000n });
});
