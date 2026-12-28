import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assignProductionBatch, facilityOffer, facilitySnapshotOutput, lineUpgradeKinds, lineUpgradeOffer, newWorld,
  stationUpgradeOffer, upgradeLineKinds, upgradeLines, validLineUpgradeKinds,
} from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const isStation = (kind) => kind === 'I' || kind === 'P';
const slotsOf = (world, kind) => isStation(kind) ? world.stations[kind] : world.facilities[kind];
const levelsOf = (world) => Object.fromEntries(upgradeLineKinds.map((kind) => [kind, slotsOf(world, kind).map(({ level }) => level)]));
const stepCost = (world, kind, index) =>
  (isStation(kind) ? stationUpgradeOffer(world, kind, index, 1n) : facilityOffer(world, kind, index, 1n)).cost;
const minimum = (values) => values.reduce((least, value) => value < least ? value : least);

// Replaces the lines of every kind with idle ones at the given levels; kinds left out have no lines.
function worldWithLevels(levels, tech = {}) {
  const world = newWorld(0);
  world.tech = { ...tech };
  let order = 0;
  for (const kind of upgradeLineKinds) {
    const lines = (levels[kind] ?? []).map((level) => ({ level: String(level), recipe: null, batch: null,
      ...(isStation(kind) && { order: order++, priority: false }) }));
    if (isStation(kind)) world.stations[kind] = lines;
    else world.facilities[kind] = lines;
  }
  return world;
}

// The written rule taken literally: one level at a time from the single-level quotes.
function upgradeOneByOne(world, kinds, budget) {
  const next = structuredClone(world);
  let remaining = budget;
  for (;;) {
    let chosen = null;
    for (const kind of upgradeLineKinds.filter((entry) => kinds.includes(entry))) {
      slotsOf(next, kind).forEach((slot, index) => {
        const cost = stepCost(next, kind, index);
        if (cost <= remaining && (!chosen || BigInt(slot.level) < BigInt(chosen.slot.level))) chosen = { slot, cost };
      });
    }
    if (!chosen) return { cost: budget - remaining, levels: levelsOf(next) };
    chosen.slot.level = String(BigInt(chosen.slot.level) + 1n);
    remaining -= chosen.cost;
  }
}

test('the plan reaches the same cost and levels as the one-level-at-a-time rule', () => {
  const layouts = [
    { C: [1, 1], I: [1], P: [1] },
    { C: [3, 1, 7, 3], L: [2, 9], F: [5], M: [1, 1, 4], I: [6, 2, 2], P: [1, 8] },
    { C: [12, 11, 12], M: [10], I: [11, 13], P: [12, 12, 10] },
    { L: [4, 4, 4, 4], P: [30] },
  ];
  const techs = [{}, { cropUpgrade: 50, livestockUpgrade: 7, fishUpgrade: 23, miningUpgrade: 1 }];
  const choices = [upgradeLineKinds, ['P', 'C'], ['I', 'P'], ['L', 'M', 'F'], ['P']];
  const spends = [[0n, 100], [1n, 100], [1_499n, 100], [1_500n, 100], [4_751n, 99], [23_456n, 100], [99_991n, 37],
    [345_678n, 100], [1_234_567n, 63], [8_000_003n, 0], [8_000_003n, 100]];
  for (const levels of layouts) {
    for (const tech of techs) {
      const world = worldWithLevels(levels, tech);
      for (const kinds of choices) {
        for (const [coins, percent] of spends) {
          const label = JSON.stringify([levels, tech, kinds, String(coins), percent]);
          world.coins = coins;
          const before = structuredClone(world);
          const budget = coins * BigInt(percent) / 100n;
          const expected = upgradeOneByOne(world, kinds, budget);
          const offer = lineUpgradeOffer(world, kinds, percent);
          assert.equal(offer.budget, budget, label);
          assert.equal(offer.cost, expected.cost, label);
          let count = 0;
          const nextCosts = [];
          for (const kind of upgradeLineKinds) {
            const from = slotsOf(world, kind).map(({ level }) => BigInt(level));
            const to = expected.levels[kind].map(BigInt);
            count += to.filter((level, index) => level > from[index]).length;
            assert.deepEqual(offer.levels[kind], from.length ? { from: minimum(from), to: minimum(to) } : null, label);
            if (kinds.includes(kind)) from.forEach((level, index) => nextCosts.push(stepCost(world, kind, index)));
          }
          assert.equal(offer.count, count, label);
          assert.equal(offer.nextCost, nextCosts.length ? minimum(nextCosts) : null, label);
          assert.deepEqual(world, before, label);

          const upgraded = structuredClone(world);
          assert.equal(upgradeLines(upgraded, kinds, percent), count, label);
          assert.deepEqual(levelsOf(upgraded), expected.levels, label);
          assert.equal(upgraded.coins, coins - offer.cost, label);
        }
      }
    }
  }
});

test('leftover coins that cannot raise the lowest line raise a cheaper one instead', () => {
  const world = worldWithLevels({ C: [4, 4], P: [3] });
  const cost = facilityOffer(world, 'C', 0, 1n).cost;
  assert.ok(cost < stationUpgradeOffer(world, 'P', 0, 1n).cost);
  world.coins = cost;
  assert.deepEqual(lineUpgradeOffer(world, ['C', 'P'], 100), { budget: cost, cost, count: 1, nextCost: cost, levels: {
    C: { from: 4n, to: 4n }, L: null, F: null, M: null, I: null, P: { from: 3n, to: 3n },
  } });
  assert.equal(upgradeLines(world, ['C', 'P'], 100), 1);
  assert.deepEqual(levelsOf(world), { C: ['5', '4'], L: [], F: [], M: [], I: [], P: ['3'] });
});

test('idle lines take part and kinds without lines or a zero share give an empty preview', () => {
  const world = newWorld(0);
  world.coins = 1_000_000n;
  assert.ok(assignProductionBatch(world, 'C', [0], 'C01'));
  assert.equal(world.facilities.C[1].recipe, null);
  assert.equal(lineUpgradeOffer(world, ['C'], 100).count, 2);
  assert.equal(upgradeLines(world, ['C'], 100), 2);
  assert.ok(world.facilities.C.every(({ level }) => BigInt(level) > 1n));
  assert.equal(world.facilities.C[1].recipe, null);
  assert.equal(world.facilities.C[1].batch, null);

  world.coins = 1_000_000n;
  const empty = lineUpgradeOffer(world, ['L'], 100);
  assert.deepEqual([empty.cost, empty.count, empty.nextCost, empty.levels.L], [0n, 0, null, null]);
  const unselected = lineUpgradeOffer(world, [], 100);
  assert.deepEqual([unselected.cost, unselected.count, unselected.nextCost], [0n, 0, null]);
  const unpaid = lineUpgradeOffer(world, ['C'], 0);
  assert.deepEqual([unpaid.budget, unpaid.cost, unpaid.count], [0n, 0n, 0]);
  assert.ok(unpaid.nextCost > 0n);
});

test('coins that change after the preview change the result and never refuse the upgrade', () => {
  const previewed = newWorld(0);
  previewed.coins = 100_000n;
  const preview = lineUpgradeOffer(previewed, upgradeLineKinds, 80);
  for (const [coins, compare] of [
    [1_000_000n, (cost) => cost > preview.cost],
    [30_000n, (cost) => cost > 0n && cost < preview.cost],
  ]) {
    const world = structuredClone(previewed);
    world.coins = coins;
    const offer = lineUpgradeOffer(world, upgradeLineKinds, 80);
    assert.ok(compare(offer.cost));
    const expected = upgradeOneByOne(world, upgradeLineKinds, coins * 80n / 100n);
    assert.equal(upgradeLines(world, upgradeLineKinds, 80), offer.count);
    assert.equal(world.coins, coins - offer.cost);
    assert.deepEqual(levelsOf(world), expected.levels);
  }
});

test('a share that buys no level returns 0 and leaves the world as it was', () => {
  const world = newWorld(0);
  world.dailyTasks.tasks = [{ id: 'dailyUpgrade', progress: 0 }];
  world.coins = 100_000n;
  const { nextCost } = lineUpgradeOffer(world, upgradeLineKinds, 100);
  for (const [coins, kinds, percent] of [
    [nextCost - 1n, upgradeLineKinds, 100],
    [nextCost, upgradeLineKinds, 99],
    [100_000n, upgradeLineKinds, 0],
    [100_000n, [], 100],
    [100_000n, ['L'], 100],
  ]) {
    world.coins = coins;
    const before = structuredClone(world);
    assert.equal(upgradeLines(world, kinds, percent), 0);
    assert.deepEqual(world, before);
  }
});

test('only malformed kinds or percents are refused', () => {
  const world = newWorld(0);
  world.coins = 100_000n;
  const before = structuredClone(world);
  for (const [kinds, percent] of [[['X'], 100], [['C', 'C'], 100], ['C', 100], [null, 100],
    [['C'], -1], [['C'], 101], [['C'], 50.5], [['C'], NaN], [['C'], '50'], [['C'], 50n], [['C'], undefined]]) {
    assert.equal(lineUpgradeOffer(world, kinds, percent), null);
    assert.equal(upgradeLines(world, kinds, percent), false);
    assert.deepEqual(world, before);
  }
});

test('running batches keep their clock and recipe while facility output follows the new level', () => {
  const world = newWorld(0);
  world.coins = 10_000_000n;
  world.inventory.C01 = 100n;
  assert.ok(assignProductionBatch(world, 'C', [0], 'C01'));
  assert.ok(assignProductionBatch(world, 'I', [0], 'I01'));
  const [field] = world.facilities.C;
  const [station] = world.stations.I;
  field.auto = true;
  station.plans = ['1'];
  station.priority = true;
  world.dailyTasks.tasks = [{ id: 'dailyUpgrade', progress: 0 }];
  const fieldBefore = structuredClone(field);
  const stationBefore = structuredClone(station);
  assert.ok(fieldBefore.batch && stationBefore.batch);
  const inventory = structuredClone(world.inventory);

  assert.equal(upgradeLines(world, upgradeLineKinds, 100), 4);
  assert.ok(BigInt(field.level) > 1n && BigInt(station.level) > 1n);
  const amount = String(facilitySnapshotOutput(fieldBefore.batch, BigInt(field.level)));
  assert.notEqual(amount, fieldBefore.batch.amount);
  assert.deepEqual(field, { ...fieldBefore, level: field.level, batch: { ...fieldBefore.batch, amount } });
  assert.deepEqual(station, { ...stationBefore, level: station.level });
  assert.deepEqual(world.inventory, inventory);
  assert.equal(world.dailyTasks.tasks[0].progress, 1);
});

test('the kind choice accepts subsets, is saved only when valid and otherwise reads as all six kinds', () => {
  for (const value of [[], ['C'], ['P', 'C'], upgradeLineKinds]) assert.equal(validLineUpgradeKinds(value), true);
  for (const value of [undefined, null, 'C', { 0: 'C' }, ['X'], ['C', 'C'], [undefined]]) assert.equal(validLineUpgradeKinds(value), false);

  const world = newWorld(0);
  assert.ok(!Object.hasOwn(world.settings, 'lineUpgradeKinds'));
  assert.deepEqual(lineUpgradeKinds(world), upgradeLineKinds);
  assert.ok(!Object.hasOwn(encodeWorldRecord(world).settings, 'lineUpgradeKinds'));

  world.settings.lineUpgradeKinds = ['P', 'C'];
  assert.deepEqual(lineUpgradeKinds(world), ['C', 'P']);
  const record = encodeWorldRecord(world);
  assert.deepEqual(lineUpgradeKinds(decodeWorldRecord(record)), ['C', 'P']);
  world.settings.lineUpgradeKinds = [];
  assert.deepEqual(lineUpgradeKinds(decodeWorldRecord(encodeWorldRecord(world))), []);

  record.settings.lineUpgradeKinds = ['C', 'X'];
  const restored = decodeWorldRecord(record);
  assert.ok(!Object.hasOwn(restored.settings, 'lineUpgradeKinds'));
  assert.deepEqual(lineUpgradeKinds(restored), upgradeLineKinds);
});
