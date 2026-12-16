import test from 'node:test';
import assert from 'node:assert/strict';
import { purchasedTechLevels, rate, techDefinitions, techOffer, upgradeTech } from '../src/game/advancement.ts';
import { managerAffinityThreshold } from '../src/game/manager-affinity.ts';
import { settleTaskRewards } from '../src/game/objectives.ts';
import { resetProductionLines } from '../src/game/production-lines.ts';
import {
  advanceWorld, arrangeStation, catalog, farmSaleOffer, newWorld, productionDurationMs, sellFarm, settleProduction,
  updateWorldWallTime,
} from '../src/game/world.ts';
import { createSaveTransfer } from '../src/platform/save-transfer.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const speeds = ['processorSpeed', 'refinerySpeed'];

test('station speed purchases require a fresh quote for the exact technology and run', () => {
  for (const key of speeds) {
    const world = newWorld(0);
    assert.equal(techOffer(world, 'workshopSpeed'), null);
    world.researchPoints = 300n;
    const offer = techOffer(world, key);
    assert.equal(offer.effect.effectKey, key);
    assert.equal(offer.cost, 75n);
    const before = structuredClone(world);
    for (const change of [{ level: 1 }, { nextLevel: 2 }, { cost: 74n }, { completedRuns: 1 }]) {
      assert.equal(upgradeTech(world, key, { ...offer, ...change }), false);
    }
    const other = speeds.find((name) => name !== key);
    assert.equal(upgradeTech(world, other, offer), false);
    assert.equal(upgradeTech(world, key), false);
    assert.deepEqual(world, before);
    world.researchPoints = 74n;
    assert.equal(upgradeTech(world, key, offer), false);
    world.researchPoints = 300n;
    assert.ok(upgradeTech(world, key, offer));
    assert.equal(upgradeTech(world, key, offer), false);
    assert.deepEqual([world.researchPoints, world.tech[key], techOffer(world, other).level], [225n, 1, 0]);
    assert.ok(settleTaskRewards(world).ids.includes('firstTech'));
    const next = techOffer(world, key);
    assert.equal(next.cost, 93n);
    assert.ok(upgradeTech(world, key, next));
    assert.equal(world.researchPoints, 132n);
    assert.deepEqual(world.stations, before.stations);
    world.legacyGuideCompleted = true;
    const previous = techOffer(world, key);
    assert.ok(sellFarm(world, farmSaleOffer(world)));
    assert.equal(upgradeTech(world, key, previous), false);
    assert.equal(world.tech[key], 2);
  }
});

test('each maxed speed halves only its own catalog durations and preserves raw facilities', () => {
  for (const [key, kind] of [['processorSpeed', 'I'], ['refinerySpeed', 'P']]) {
    const world = newWorld(0);
    world.researchPoints = 5_334_940n;
    for (let i = 0; i < 50; i++) assert.ok(upgradeTech(world, key, techOffer(world, key)));
    assert.equal(world.researchPoints, 0n);
    world.researchPoints = 5_334_940n;
    assert.equal(upgradeTech(world, key, techOffer(world, key)), false);
    for (const [id, item] of Object.entries(catalog.items)) {
      const factor = item.kind.startsWith(kind) ? 2 : 1;
      assert.equal(productionDurationMs(world, id), Math.ceil(item.durationMs / factor), id);
    }
  }
});

test('the refinery cap is applied before the night shift, with local 22:00 and 06:00 boundaries', () => {
  const world = newWorld(0);
  world.managers.roles.robot.affinity = managerAffinityThreshold(10);
  world.tech = { refinerySpeed: 50, cropRefining: 50, livestockRefining: 50, fishRefining: 50, miningRefining: 50 };
  const at = (hour) => new Date(2026, 11, 14, hour).getTime();
  const original = catalog.items.P01.sources;
  try {
    catalog.items.P01.sources = ['农业', '畜牧', '水产'];
    assert.equal(rate(world, 'P01'), 25_000);
    assert.equal(rate(world, 'P01', at(22) - 1), 25_000);
    assert.equal(rate(world, 'P01', at(22)), 26_000);
    assert.equal(rate(world, 'P01', at(6) - 1), 26_000);
    assert.equal(rate(world, 'P01', at(6)), 25_000);
  } finally {
    catalog.items.P01.sources = original;
  }
});

test('same-time renewal keeps the old duration while a waiting refinery uses its new speed', () => {
  const world = newWorld(0);
  world.unlocked.push('P01');
  world.researchPoints = 150n;
  world.inventory.C01 = 100n;
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  const mill = world.stations.I[0];
  advanceWorld(world, mill.batch.end);
  const renewed = structuredClone(mill.batch);
  assert.ok(upgradeTech(world, 'processorSpeed', techOffer(world, 'processorSpeed')));
  assert.deepEqual(mill.batch, renewed);
  world.inventory.I01 = 0n;
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  const kiln = world.stations.P[0];
  assert.equal(kiln.batch, null);
  assert.ok(upgradeTech(world, 'refinerySpeed', techOffer(world, 'refinerySpeed')));
  world.inventory.I01 = 100n;
  settleProduction(world);
  assert.equal(kiln.batch.end - kiln.batch.start, Math.ceil(catalog.items.P01.durationMs * 10000 / 10200));
  advanceWorld(world, renewed.end);
  assert.equal(mill.batch.end - mill.batch.start, Math.ceil(catalog.items.I01.durationMs * 10000 / 10200));
});

test('legacy speed conversion rejects conflicts and invalid values before merging and keeps sparse levels', () => {
  const record = encodeWorldRecord(newWorld(0));
  const read = (tech) => decodeWorldRecord({ ...record, tech });
  for (const [source, expected] of [
    [{}, {}],
    [{ workshopSpeed: 0 }, { processorSpeed: 0 }],
    [{ refinerySpeed: 7 }, { refinerySpeed: 7 }],
    [{ workshopSpeed: 20, refinerySpeed: 7 }, { processorSpeed: 20, refinerySpeed: 7 }],
    [{ workshopSpeed: 20, processorSpeed: 20, refinerySpeed: 7 }, { processorSpeed: 20, refinerySpeed: 7 }],
  ]) {
    assert.deepEqual(read(source).tech, expected);
    assert.deepEqual(read(source).tech, expected);
  }
  assert.throws(() => read({ workshopSpeed: 20, processorSpeed: 21 }), { code: 'corrupt-transfer' });
  for (const key of ['workshopSpeed', ...speeds]) {
    for (const invalid of [null, '20', 1.5, -1, 51]) {
      assert.throws(() => read({ workshopSpeed: 20, processorSpeed: 20, refinerySpeed: 7, [key]: invalid }),
        { code: 'corrupt-transfer' });
    }
  }
});

test('legacy in-flight batches keep both snapshots, then offline renewals and transfers use split speeds', () => {
  const world = newWorld(0);
  world.unlocked.push('P01');
  world.tech = { processorSpeed: 20, refinerySpeed: 20 };
  world.inventory = { C01: 100n, I01: 100n };
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  assert.ok(arrangeStation(world, 'P', 0, 'P01'));
  const record = encodeWorldRecord(world);
  record.tech = { workshopSpeed: 20 };
  const loaded = decodeWorldRecord(record);
  assert.deepEqual(loaded.tech, { processorSpeed: 20 });
  assert.deepEqual(loaded.stations, world.stations);
  assert.equal(purchasedTechLevels(loaded), 20);
  for (const key of ['researchPoints', 'stats', 'taskRewards', 'prestigeCredit']) assert.deepEqual(loaded[key], world[key]);
  for (const [kind, speed] of [['I', 14_000], ['P', 10_000]]) {
    const copy = structuredClone(loaded);
    const { id, end } = copy.stations[kind][0].batch;
    updateWorldWallTime(copy, end - 1);
    assert.deepEqual(copy.stations[kind][0].batch, world.stations[kind][0].batch);
    updateWorldWallTime(copy, end);
    const batch = copy.stations[kind][0].batch;
    assert.equal(batch.start, end);
    assert.equal(batch.end - end, Math.ceil(catalog.items[id].durationMs * 10000 / speed));
    const transfer = createSaveTransfer({ browser: {} });
    const restored = transfer.resolveCandidate(transfer.inspectSave(transfer.exportWorld(copy).text));
    assert.deepEqual(restored.tech, loaded.tech);
    assert.deepEqual(restored.stations, copy.stations);
  }
});

test('a previously maxed farm must buy all 50 refinery levels and cannot claim its receipt twice', () => {
  const world = newWorld(0);
  world.tech = Object.fromEntries(techDefinitions.map(({ key, maxLevel }) => [key, maxLevel]));
  delete world.tech.refinerySpeed;
  resetProductionLines(world);
  settleTaskRewards(world);
  world.researchPoints = 5_334_940n;
  const old = encodeWorldRecord(world);
  old.tech.workshopSpeed = old.tech.processorSpeed;
  delete old.tech.processorSpeed;
  for (const claimed of [false, true]) {
    const loaded = decodeWorldRecord(claimed ? { ...old, taskRewards: [...old.taskRewards, 'techLevel1200'] } : old);
    assert.equal(purchasedTechLevels(loaded), 2_937);
    for (let level = 1; level <= 50; level++) {
      assert.ok(upgradeTech(loaded, 'refinerySpeed', techOffer(loaded, 'refinerySpeed')));
      const rewards = settleTaskRewards(loaded);
      const earned = level === 50 && !claimed;
      assert.deepEqual(rewards.ids, earned ? ['techLevel1200'] : []);
      assert.equal(rewards.coins, earned ? 18_000_000n : 0n);
      assert.equal(rewards.capsules, earned ? 20_000n : 0n);
      assert.equal(rewards.basicResearchPoints, earned ? 1_000n : 0n);
    }
    assert.equal(purchasedTechLevels(loaded), 2_987);
    assert.equal(loaded.researchPoints, 0n);
    assert.deepEqual(loaded.stations, world.stations);
    loaded.legacyGuideCompleted = true;
    assert.ok(sellFarm(loaded, farmSaleOffer(loaded)));
    assert.deepEqual(loaded.stations, world.stations);
    assert.equal(purchasedTechLevels(loaded), 2_987);
  }
});
