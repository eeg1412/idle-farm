import test from 'node:test';
import assert from 'node:assert/strict';
import {
  claimTaskCapsules, objectives, settleTaskRewards, taskBasicResearchPointRewards, taskCapsuleRewards,
  taskCapsuleRewardTotal, taskCoinRewards, taskResearchPointRewards,
} from '../src/game/objectives.js';
import { catalog, newWorld } from '../src/game/world.js';

// Collection tasks come one per 100 catalog items. Tiers 100 to 400 keep a fixed reward table;
// tiers from 500 follow one rule and appear as the catalog grows.
const catalogItemIds = Object.keys(catalog.items);
const collectionTiers = Array.from({ length: Math.floor(catalogItemIds.length / 100) }, (_, index) => (index + 1) * 100);
const ruleTiers = collectionTiers.filter((tier) => tier >= 500);
const collectionId = (tier) => 'collection' + tier;
// Every tier from 500 grants no coins and min(20,000, 10,000 + 1,000 per 100-item tier above 500) capsules.
const tierCapsules = (tier) => {
  const reward = 10_000n + 1_000n * BigInt((tier - 500) / 100);
  return reward < 20_000n ? reward : 20_000n;
};
const sum = (values) => values.reduce((total, value) => total + value, 0n);

function settledWorld() {
  const world = newWorld(0);
  settleTaskRewards(world);
  world.capsules = 0n;
  world.pendingTaskCapsules = 0n;
  return world;
}

test('task capsule table matches spec 10.6 and every id is a real task', () => {
  const tierIds = new Set(ruleTiers.map(collectionId));
  const fixedTotal = sum(Object.entries(taskCapsuleRewards).filter(([id]) => !tierIds.has(id)).map(([, value]) => value));
  assert.equal(fixedTotal, 166_100n);
  const total = sum(Object.values(taskCapsuleRewards));
  assert.equal(total, 166_100n + sum(ruleTiers.map(tierCapsules)));
  assert.equal(taskCapsuleRewardTotal, total);
  // The catalog of 839 items gives tiers 100 to 800.
  if (collectionTiers.at(-1) === 800) assert.equal(total, 212_100n);
  assert.equal(Object.hasOwn(taskCapsuleRewards, 'itemCollection'), false);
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
    milleCrepe: 800n, qualityMaster: 500n, threeSectorGift: 1_000n,
    collection100: 300n, collection200: 500n, collection300: 1_500n, collection400: 2_000n,
    quality25: 300n, quality50: 500n, quality200: 800n, quality400: 1_000n,
    facilityLevel50: 300n, facilityLevel100: 500n, facilityLevel200: 800n, facilityLevel400: 1_000n,
    stationLevel10: 300n, stationLevel50: 500n, stationLevel100: 800n, stationLevel200: 1_000n,
    techLevel25: 300n, techLevel100: 500n, techLevel300: 500n, techLevel600: 800n, techLevel900: 800n, techLevel1200: 1_000n,
    runs5: 300n, runs20: 1_000n, runs50: 1_500n, runs100: 2_000n,
    livestockTop: 500n, fishTop: 500n, miningTop: 800n, miningProduct: 800n,
    ...Object.fromEntries(ruleTiers.map((tier) => [collectionId(tier), 2_000n])),
  });
  const basicTotal = sum(Object.values(taskBasicResearchPointRewards));
  assert.equal(basicTotal, 54_200n + 2_000n * BigInt(ruleTiers.length));
  if (collectionTiers.at(-1) === 800) assert.equal(basicTotal, 62_200n);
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

test('collection tasks come one per 100 catalog items and tiers from 500 follow the reward rule', () => {
  assert.ok(collectionTiers.length >= 8);
  assert.equal(collectionTiers.at(-1), Math.floor(catalogItemIds.length / 100) * 100);
  const world = { ...newWorld(0), stats: { ...newWorld(0).stats, sold: 1n } };
  const { guide, long } = objectives(world);
  // The series sits in the long-term list as one ascending run, with no tier beyond the catalog.
  const ids = long.map(({ id }) => id);
  const start = ids.indexOf('collection100');
  assert.ok(start >= 0);
  assert.deepEqual(ids.slice(start, start + collectionTiers.length), collectionTiers.map(collectionId));
  assert.deepEqual(ids.filter((id) => /^collection\d+$/.test(id)), collectionTiers.map(collectionId));
  assert.equal(guide.some(({ id }) => /^collection\d+$/.test(id)), false);
  assert.equal(long.length, 33 + collectionTiers.length);
  assert.equal(guide.length + long.length, 69 + collectionTiers.length);
  assert.equal(new Set([...guide, ...long].map(({ id }) => id)).size, guide.length + long.length);

  const first = long[start];
  for (const tier of collectionTiers) {
    const task = long[start + tier / 100 - 1];
    assert.equal(task.required, BigInt(tier));
    assert.equal(task.current, BigInt(world.unlocked.length));
    assert.equal(task.done, false);
    assert.equal(task.gate, null);
    assert.equal(task.target, first.target);
    assert.equal(task.tab, first.tab);
    assert.equal(task.rewardCoins, taskCoinRewards[task.id]);
    assert.equal(task.rewardBasicResearchPoints, taskBasicResearchPointRewards[task.id]);
    assert.equal(task.rewardCapsules, taskCapsuleRewards[task.id]);
  }
  // Tiers 100 to 400 keep the fixed table.
  assert.deepEqual(collectionTiers.slice(0, 4).map((tier) => [
    taskBasicResearchPointRewards[collectionId(tier)], taskCapsuleRewards[collectionId(tier)],
    taskResearchPointRewards[collectionId(tier)] ?? 0n,
  ]), [[300n, 1_000n, 0n], [500n, 2_000n, 500n], [1_500n, 4_000n, 0n], [2_000n, 8_000n, 0n]]);
  for (const tier of ruleTiers) {
    const id = collectionId(tier);
    const task = long.find((entry) => entry.id === id);
    assert.equal(taskBasicResearchPointRewards[id], 2_000n, id);
    assert.equal(Object.hasOwn(taskResearchPointRewards, id), false, id);
    assert.equal(task.rewardResearchPoints, 0n, id);
    assert.equal(taskCapsuleRewards[id], tierCapsules(tier), id);
    assert.ok(Object.hasOwn(taskCoinRewards, id), id);
    assert.equal(taskCoinRewards[id], 0n, id);
    assert.equal(task.rewardCoins, 0n, id);
  }

  const longBasicTotal = sum(long.map((task) => task.rewardBasicResearchPoints));
  assert.equal(longBasicTotal, 27_100n + 2_000n * BigInt(ruleTiers.length));
  if (collectionTiers.at(-1) === 800) {
    assert.deepEqual([long.length, guide.length + long.length, longBasicTotal], [41, 77, 35_100n]);
    assert.deepEqual(ruleTiers.map((tier) => taskCapsuleRewards[collectionId(tier)]), [10_000n, 11_000n, 12_000n, 13_000n]);
  }
  // The rule keeps adding 1,000 per tier and holds at 20,000 from tier 1,500.
  assert.deepEqual([900, 1_400, 1_500, 2_000].map(tierCapsules), [14_000n, 19_000n, 20_000n, 20_000n]);
  for (const tier of ruleTiers) assert.equal(tierCapsules(tier), taskCapsuleRewards[collectionId(tier)], collectionId(tier));
});

test('each collection tier from 500 settles once when the unlocked count reaches it', () => {
  const world = settledWorld();
  const unlockOrder = [...new Set([...world.unlocked, ...catalogItemIds])];
  for (const tier of ruleTiers) {
    const id = collectionId(tier);
    // One item short: every other task this many unlocks completes settles here, the tier does not.
    world.unlocked = unlockOrder.slice(0, tier - 1);
    let result = settleTaskRewards(world);
    assert.ok(!result.ids.includes(id), id);
    assert.ok(!world.taskRewards.includes(id), id);
    let task = objectives(world).long.find((entry) => entry.id === id);
    assert.deepEqual([task.current, task.required, task.done, task.rewarded], [BigInt(tier - 1), BigInt(tier), false, false]);

    world.unlocked = unlockOrder.slice(0, tier);
    const before = {
      coins: world.coins, researchPoints: world.researchPoints, basicResearchPoints: world.basicResearchPoints,
      capsules: world.capsules, receipts: world.taskRewards.length,
    };
    result = settleTaskRewards(world);
    assert.ok(result.ids.includes(id), id);
    assert.ok(!result.ids.includes(collectionId(tier + 100)), id);
    assert.equal(world.taskRewards.filter((entry) => entry === id).length, 1, id);
    assert.equal(world.taskRewards.length, before.receipts + result.ids.length, id);
    // The settlement pays exactly the table amounts of the receipts it wrote.
    assert.equal(result.coins, sum(result.ids.map((entry) => taskCoinRewards[entry])), id);
    assert.equal(result.researchPoints, sum(result.ids.map((entry) => taskResearchPointRewards[entry] ?? 0n)), id);
    assert.equal(result.basicResearchPoints, sum(result.ids.map((entry) => taskBasicResearchPointRewards[entry] ?? 0n)), id);
    assert.equal(result.capsules, sum(result.ids.map((entry) => taskCapsuleRewards[entry] ?? 0n)), id);
    assert.ok(result.coins >= taskCoinRewards[id], id);
    assert.ok(result.basicResearchPoints >= 2_000n, id);
    assert.ok(result.capsules >= tierCapsules(tier), id);
    assert.equal(result.capsuleOverflow, 0n, id);
    assert.equal(world.coins, before.coins + result.coins, id);
    assert.equal(world.researchPoints, before.researchPoints + result.researchPoints, id);
    assert.equal(world.basicResearchPoints, before.basicResearchPoints + result.basicResearchPoints, id);
    assert.equal(world.capsules, before.capsules + result.capsules, id);
    assert.equal(world.pendingTaskCapsules, 0n, id);

    // The receipt keeps the tier complete and a second settlement pays nothing.
    task = objectives(world).long.find((entry) => entry.id === id);
    assert.deepEqual([task.current, task.done, task.rewarded], [BigInt(tier), true, true]);
    const again = settleTaskRewards(world);
    assert.deepEqual([again.ids, again.coins, again.basicResearchPoints, again.capsules], [[], 0n, 0n, 0n]);
  }
});
