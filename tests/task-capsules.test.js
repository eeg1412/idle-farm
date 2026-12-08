import test from 'node:test';
import assert from 'node:assert/strict';
import {
  claimTaskCapsules, objectives, settleTaskRewards, taskBasicResearchPointRewards, taskCapsuleRewards,
  taskCapsuleRewardTotal,
} from '../src/game/objectives.js';
import { newWorld } from '../src/game/world.js';

function settledWorld() {
  const world = newWorld(0);
  settleTaskRewards(world);
  world.capsules = 0n;
  world.pendingTaskCapsules = 0n;
  return world;
}

test('task capsule table matches spec 10.6 and every id is a real task', () => {
  assert.equal(taskCapsuleRewardTotal, 186_100n);
  assert.equal(Object.values(taskCapsuleRewards).reduce((sum, value) => sum + value, 0n), 186_100n);
  assert.ok(Object.isFrozen(taskCapsuleRewards));
  const { guide, long } = objectives({ ...newWorld(0), stats: { ...newWorld(0).stats, sold: 1n } });
  const ids = new Set([...guide, ...long].map((task) => task.id));
  for (const id of Object.keys(taskCapsuleRewards)) assert.ok(ids.has(id), id);
  for (const task of [...guide, ...long]) assert.equal(task.rewardCapsules, taskCapsuleRewards[task.id] ?? 0n);
});

test('a newly receipted task grants its capsules in the same settlement', () => {
  const world = settledWorld();
  world.stats.sold = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstSale']);
  assert.equal(result.capsules, 300n);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 300n);
  assert.equal(world.pendingTaskCapsules, 0n);
});

test('tasks without a capsule reward grant none', () => {
  const world = settledWorld();
  world.stats.plots = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstPlot']);
  assert.equal(result.capsules, 0n);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 0n);
});

test('task capsules never overflow, and pending ones from older saves claim in full', () => {
  const world = settledWorld();
  world.capsules = 143_900n;
  world.stats.sold = 1n;
  const result = settleTaskRewards(world);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 143_900n + result.capsules);
  assert.equal(world.pendingTaskCapsules, 0n);

  world.pendingTaskCapsules = 200n;
  const before = world.capsules;
  assert.deepEqual(claimTaskCapsules(world), { added: 200n, remaining: 0n });
  assert.equal(world.capsules, before + 200n);
  assert.equal(world.pendingTaskCapsules, 0n);
  assert.equal(claimTaskCapsules(world), false);
});

test('missing pending field claims nothing', () => {
  const world = settledWorld();
  delete world.pendingTaskCapsules;
  assert.equal(claimTaskCapsules(world), false);
});

test('receipts issued before the update are not re-granted', () => {
  const world = settledWorld();
  world.taskRewards = [...world.taskRewards, 'firstSale'];
  world.stats.sold = 1n;
  world.stats.plots = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstPlot']);
  assert.equal(result.capsules, 0n);
  assert.equal(world.capsules, 0n);
  assert.equal(world.pendingTaskCapsules, 0n);
});

test('the first flour grants 100 basic research points once in the same settlement', () => {
  assert.deepEqual(taskBasicResearchPointRewards, {
    firstFlour: 100n, firstOrder: 300n, firstSale: 300n, firstPlot: 500n, firstUpgrade: 500n,
    firstSeed: 1_000n, firstSwitch: 1_000n, reserveStock: 500n, addProcessor: 1_000n, addRefinery: 1_000n,
    stationUpgrade: 1_000n, recipeTrio: 1_500n, fieldLevel10: 2_000n, codex20: 3_000n,
    livestockIntro: 500n, collectLivestock: 500n, buildLivestock: 300n, livestockUpgrade: 500n,
    firstLivestockProcessing: 1_000n,
    fishIntro: 500n, collectFish: 500n, buildFish: 300n, fishUpgrade: 500n, firstFishProcessing: 1_000n,
    miningIntro: 500n, collectMining: 500n, buildMine: 300n, miningUpgrade: 500n, firstMiningProcessing: 1_000n,
    firstMixedProduct: 2_000n, newFarm: 2_000n, firstTech: 500n, delegationTech: 500n,
    moreFields: 300n, farmIncome: 500n, recipeCollection: 300n, qualityCollection: 300n,
    milleCrepe: 800n, itemCollection: 20_000n, qualityMaster: 500n, threeSectorGift: 1_000n,
    collection100: 300n, collection200: 500n, collection300: 3_000n, collection400: 5_000n,
    quality25: 300n, quality50: 500n, quality200: 800n, quality400: 1_000n,
    facilityLevel50: 300n, facilityLevel100: 500n, facilityLevel200: 800n, facilityLevel400: 1_000n,
    stationLevel10: 300n, stationLevel50: 500n, stationLevel100: 800n, stationLevel200: 1_000n,
    techLevel25: 300n, techLevel100: 500n, techLevel300: 500n, techLevel600: 800n, techLevel900: 800n, techLevel1200: 1_000n,
    runs5: 300n, runs20: 2_000n, runs50: 4_000n, runs100: 8_000n,
    livestockTop: 500n, fishTop: 500n, miningTop: 800n, miningProduct: 800n,
  });
  assert.equal(Object.values(taskBasicResearchPointRewards).reduce((sum, value) => sum + value, 0n), 88_200n);
  const world = settledWorld();
  world.basicResearchPoints = 7n;
  world.stats.produced = { C01: 1n, I01: 1n };
  const result = settleTaskRewards(world);
  assert.deepEqual([result.ids, result.basicResearchPoints, result.researchPoints], [['firstHarvest', 'firstFlour'], 100n, 0n]);
  assert.equal(world.basicResearchPoints, 107n);
  assert.equal(settleTaskRewards(world).basicResearchPoints, 0n);
  assert.equal(world.basicResearchPoints, 107n);
  const flour = objectives(world).guide.find(({ id }) => id === 'firstFlour');
  assert.equal(flour.rewardBasicResearchPoints, 100n);
});
