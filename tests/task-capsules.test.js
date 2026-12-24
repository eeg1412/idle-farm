import test from 'node:test';
import assert from 'node:assert/strict';
import { accelerateOrder, orderCapsuleQuote } from '../src/game/capsules.ts';
import { dailyTaskPool, recordDailyEvent } from '../src/game/daily-task-pool.ts';
import { dailyTaskStatus, settleDailyTasks, synchronizeDailyTasks } from '../src/game/daily-tasks.ts';
import { claimAllManagerGifts, managerStatus } from '../src/game/managers.ts';
import {
  claimTaskCapsules, objectives, settleTaskRewards, taskBasicResearchPointRewards, taskCapsuleRewards,
  taskCapsuleRewardTotal, taskCoinRewards, taskResearchPointRewards, taskShellRewards,
} from '../src/game/objectives.ts';
import {
  addUnlockChallenge, challengeCapsules, deliverOfferedOrder, orderCapsuleReward, orderDeliveryRewards,
} from '../src/game/orders.ts';
import { catalog, newWorld } from '../src/game/world.ts';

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
  assert.equal(fixedTotal, 297_600n);
  const total = sum(Object.values(taskCapsuleRewards));
  assert.equal(total, 297_600n + sum(ruleTiers.map(tierCapsules)));
  assert.equal(taskCapsuleRewardTotal, total);
  if (collectionTiers.at(-1) === 900) assert.equal(total, 357_600n);
  assert.equal(Object.hasOwn(taskCapsuleRewards, 'itemCollection'), false);
  assert.ok(Object.isFrozen(taskCapsuleRewards));
  const { guide, achievements } = objectives({ ...newWorld(0), stats: { ...newWorld(0).stats, sold: 1n } });
  const ids = new Set([...guide, ...achievements].map((task) => task.id));
  assert.deepEqual(new Set(Object.keys(taskCoinRewards)), ids);
  for (const id of Object.keys(taskCapsuleRewards)) assert.ok(ids.has(id), id);
  for (const task of [...guide, ...achievements]) assert.equal(task.rewardCapsules, taskCapsuleRewards[task.id] ?? 0n);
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

test('branch and achievement rewards have separate totals, with timestamps only for new achievements', () => {
  const world = settledWorld();
  world.wallAnchorMs = 1_800_000_000_000;
  world.taskRewards.push('orders10');
  world.achievementStats.expeditions = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.task, {
    ids: ['firstExpedition'], coins: 0n, researchPoints: 0n, basicResearchPoints: 500n, shells: 0n, capsules: 500n,
  });
  assert.deepEqual(result.achievement, {
    ids: ['expedition1'], coins: 0n, researchPoints: 0n, basicResearchPoints: 300n, shells: 0n, capsules: 1_000n,
  });
  for (const key of ['coins', 'researchPoints', 'basicResearchPoints', 'shells', 'capsules']) {
    assert.equal(result[key], result.task[key] + result.achievement[key]);
  }
  world.wallAnchorMs += 1000;
  assert.deepEqual(settleTaskRewards(world).ids, []);
  assert.deepEqual(world.achievementTimes, { expedition1: 1_800_000_000_000 });
});

test('daily draw waits for the guide, keeps the day on clock rollback, and settles before replacement', () => {
  const world = settledWorld();
  const day = '2026-12-14';
  synchronizeDailyTasks(world, day);
  assert.equal(world.dailyTasks.day, null);
  world.legacyGuideCompleted = true;
  synchronizeDailyTasks(world, day);
  const { tasks } = dailyTaskStatus(world);
  assert.equal(tasks.length, 3);
  assert.equal(new Set(tasks.map(({ id }) => dailyTaskPool.find((entry) => entry.id === id).category)).size, 3);
  const projection = { ...world };
  recordDailyEvent(projection, tasks[0].id, 100);
  assert.equal(world.dailyTasks.tasks[0].progress, 0);
  for (const task of tasks) recordDailyEvent(world, task.id, task.target + 1);
  synchronizeDailyTasks(world, '2026-12-13');
  synchronizeDailyTasks(world, day);
  assert.equal(dailyTaskStatus(world).bonus.progress, 3);
  assert.equal(world.capsules, 0n);
  synchronizeDailyTasks(world, '2026-12-20');
  assert.equal(world.dailyTasks.day, '2026-12-20');
  assert.ok(world.dailyTasks.tasks.every(({ progress, rewarded }) => progress === 0 && !rewarded));
  assert.equal(world.dailyTasks.bonusRewarded, false);
  assert.equal(world.achievementStats.dailyClears, 1n);
  assert.equal(world.capsules, 1_200n);
  assert.equal(world.basicResearchPoints, 750n);
});

test('a daily clear pays only remaining rewards and counts toward an achievement immediately', () => {
  const world = settledWorld();
  world.achievementStats.dailyClears = 6n;
  world.dailyTasks = { day: '2026-12-14', bonusRewarded: false, tasks: [
    { id: 'dailySell', progress: 3, rewarded: true },
    { id: 'dailyGift', progress: 3, rewarded: true },
    { id: 'dailyUpgrade', progress: 2, rewarded: false },
  ] };
  recordDailyEvent(world, 'dailyUpgrade', 1);
  assert.deepEqual(settleDailyTasks(world), {
    ids: ['dailyUpgrade'], bonus: true, basicResearchPoints: 450n, capsules: 800n,
  });
  assert.deepEqual(settleTaskRewards(world).achievement.ids, ['daily7']);
  assert.deepEqual(settleDailyTasks(world), { ids: [], bonus: false, basicResearchPoints: 0n, capsules: 0n });
  assert.equal(world.achievementStats.dailyClears, 7n);
  assert.equal(world.capsules, 1_800n);
});

test('a stale receipt at the end of a return batch leaves earlier rewards and counters untouched', () => {
  const world = settledWorld();
  world.managers.roles.estate.readyCapsules = 500n;
  const claim = managerStatus(world, 'estate').claim;
  const before = structuredClone(world);
  assert.equal(claimAllManagerGifts(world, [claim, claim]), false);
  assert.deepEqual(world, before);
  assert.equal(claimAllManagerGifts(world, [claim]).capsules.added, 500n);
  assert.equal(world.achievementStats.returnGifts, 1n);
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
    orderPlan: 500n, firstChallenge: 500n, firstExpedition: 500n, merchantTrade: 500n, marketSale: 500n,
    firstGift: 500n, firstReturnGift: 500n, firstCapsule: 500n, firstSurprise: 500n,
    orders10: 300n, orders100: 500n, orders500: 800n, orders2000: 1_000n,
    challenge5: 300n, challenge20: 500n, challenge50: 800n,
    expedition1: 300n, expedition10: 500n, expedition50: 800n, expedition200: 1_000n,
    merchant10: 300n, merchant100: 500n, merchant500: 800n,
    marketSale10: 300n, marketSale100: 500n, marketSale500: 800n,
    capsule10k: 300n, capsule100k: 500n, capsule1m: 800n,
    surprise10: 300n, surprise100: 500n, surprise500: 800n,
    affinityAny5: 300n, affinityAny10: 500n, affinityAll5: 800n, affinityAll10: 1_000n,
    daily7: 300n, daily30: 500n, daily100: 800n, daily365: 1_000n, fourSectorProduct: 1_000n,
    lineExpansion10: 300n, lineExpansion100: 500n, lineExpansion300: 800n, lineExpansion600: 1_000n,
    orderPlans10: 300n, orderPlans100: 500n, orderPlans500: 800n,
    returnGifts10: 300n, returnGifts100: 500n, returnGifts365: 800n,
    ...Object.fromEntries(ruleTiers.map((tier) => [collectionId(tier), 2_000n])),
  });
  const basicTotal = sum(Object.values(taskBasicResearchPointRewards));
  assert.equal(basicTotal, 83_900n + 2_000n * BigInt(ruleTiers.length));
  if (collectionTiers.at(-1) === 900) assert.equal(basicTotal, 93_900n);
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
  const { guide, achievements } = objectives(world);
  // The collection series is one ascending run, with no tier beyond the catalog.
  const ids = achievements.map(({ id }) => id);
  const start = ids.indexOf('collection100');
  assert.ok(start >= 0);
  assert.deepEqual(ids.slice(start, start + collectionTiers.length), collectionTiers.map(collectionId));
  assert.deepEqual(ids.filter((id) => /^collection\d+$/.test(id)), collectionTiers.map(collectionId));
  assert.equal(guide.some(({ id }) => /^collection\d+$/.test(id)), false);
  assert.equal(guide.length, 45);
  assert.equal(achievements.length, 75 + collectionTiers.length);
  assert.equal(new Set([...guide, ...achievements].map(({ id }) => id)).size, 120 + collectionTiers.length);

  const first = achievements[start];
  for (const tier of collectionTiers) {
    const task = achievements[start + tier / 100 - 1];
    assert.equal(task.series, 'collection');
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
    const task = achievements.find((entry) => entry.id === id);
    assert.equal(taskBasicResearchPointRewards[id], 2_000n, id);
    assert.equal(Object.hasOwn(taskResearchPointRewards, id), false, id);
    assert.equal(task.rewardResearchPoints, 0n, id);
    assert.equal(taskCapsuleRewards[id], tierCapsules(tier), id);
    assert.ok(Object.hasOwn(taskCoinRewards, id), id);
    assert.equal(taskCoinRewards[id], 0n, id);
    assert.equal(task.rewardCoins, 0n, id);
  }

  const achievementTotal = sum(achievements.map((task) => task.rewardBasicResearchPoints));
  assert.equal(sum(guide.map((task) => task.rewardBasicResearchPoints)), 31_600n);
  assert.equal(achievementTotal, 52_300n + 2_000n * BigInt(ruleTiers.length));
  if (collectionTiers.at(-1) === 900) {
    assert.deepEqual([achievements.length, guide.length + achievements.length, achievementTotal], [84, 129, 62_300n]);
    assert.deepEqual(ruleTiers.map((tier) => taskCapsuleRewards[collectionId(tier)]), [10_000n, 11_000n, 12_000n, 13_000n, 14_000n]);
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
    let task = objectives(world).achievements.find((entry) => entry.id === id);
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
    task = objectives(world).achievements.find((entry) => entry.id === id);
    assert.deepEqual([task.current, task.done, task.rewarded], [BigInt(tier), true, true]);
    const again = settleTaskRewards(world);
    assert.deepEqual([again.ids, again.coins, again.basicResearchPoints, again.capsules], [[], 0n, 0n, 0n]);
  }
});

test('firstShopBuild grants fixed 3,000 shells and 300 basic research points with no capsules regardless of build discount', () => {
  assert.ok(Object.isFrozen(taskShellRewards));
  assert.equal(taskShellRewards.firstShopBuild, 3_000n);
  assert.equal(taskCapsuleRewards.firstShopBuild, 0n);
  assert.equal(taskBasicResearchPointRewards.firstShopBuild, 300n);

  const world = settledWorld();
  world.stats.sold = 1n;
  world.managers.roles.construction.affinity = 100_000n;
  settleTaskRewards(world);
  world.basicResearchPoints = 0n;
  world.capsules = 0n;
  world.decorationShells = 150n;

  const beforeGoal = objectives(world).guide.find(({ id }) => id === 'firstShopBuild');
  assert.deepEqual(
    [beforeGoal.rewardBasicResearchPoints, beforeGoal.rewardShells, beforeGoal.rewardCapsules],
    [300n, 3_000n, 0n],
  );

  world.decorations.push({ kind: 'shopBakery', x: 0, y: 0 });
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstShopBuild']);
  assert.deepEqual(result.task, {
    ids: ['firstShopBuild'], coins: 0n, researchPoints: 0n, basicResearchPoints: 300n, shells: 3_000n, capsules: 0n,
  });
  assert.equal(result.shells, 3_000n);
  assert.equal(result.basicResearchPoints, 300n);
  assert.equal(result.capsules, 0n);
  assert.equal(world.decorationShells, 3_150n);
  assert.equal(world.basicResearchPoints, 300n);
  assert.equal(world.capsules, 0n);

  const again = settleTaskRewards(world);
  assert.deepEqual([again.ids, again.shells, again.basicResearchPoints, again.capsules], [[], 0n, 0n, 0n]);
  assert.equal(world.decorationShells, 3_150n);
});

test('challenge orders pay dual research and shells with 0 direct capsules while driving challenge tasks via challengeCapsuleItems', () => {
  const world = settledWorld();
  world.taskRewards.push('breadRecipe', 'firstOrder', 'firstSale');
  world.unlocked.push('P01');
  assert.ok(addUnlockChallenge(world, 'P01'));
  const [challenge] = world.orders.active;
  assert.equal(challengeCapsules, 0n);
  assert.equal(orderCapsuleReward(world, challenge), 0n);
  const expected = orderDeliveryRewards(world, challenge);
  assert.ok(expected.research > 0n && expected.shells > 0n);

  world.inventory.P01 = challenge.count;
  assert.ok(deliverOfferedOrder(world, challenge.id, expected));
  assert.equal(world.basicResearchPoints, expected.research);
  assert.equal(world.decorationShells, expected.shells);
  assert.equal(world.capsules, 0n);
  assert.deepEqual(world.challengeCapsuleItems, ['P01']);

  const firstChallenge = objectives(world).guide.find(({ id }) => id === 'firstChallenge');
  const challenge5 = objectives(world).achievements.find(({ id }) => id === 'challenge5');
  assert.deepEqual([firstChallenge.current, firstChallenge.done], [1n, true]);
  assert.deepEqual([challenge5.current, challenge5.done], [1n, false]);
  const settled = settleTaskRewards(world);
  assert.deepEqual(settled.ids, ['firstChallenge']);
  assert.equal(settled.basicResearchPoints, 500n);
  assert.equal(settled.capsules, 500n);
  assert.equal(world.capsules, 500n);

  // Repeating a challenge for the same product does not duplicate challengeCapsuleItems.
  assert.ok(addUnlockChallenge(world, 'P01'));
  const [repeat] = world.orders.active;
  world.inventory.P01 = repeat.count;
  assert.ok(deliverOfferedOrder(world, repeat.id));
  assert.deepEqual(world.challengeCapsuleItems, ['P01']);
  assert.equal(objectives(world).achievements.find(({ id }) => id === 'challenge5').current, 1n);
});

test('accelerateOrder records spent capsules for firstCapsule and dailyCapsules without granting challenge capsules', () => {
  const world = settledWorld();
  world.taskRewards.push('firstHarvest', 'firstFlour', 'breadRecipe', 'firstBread', 'firstOrder', 'firstSale', 'firstChallenge');
  world.unlocked.push('P01');
  world.dailyTasks = {
    day: '2026-12-24', bonusRewarded: false,
    tasks: [{ id: 'dailyCapsules', progress: 0, rewarded: false }],
  };
  assert.ok(addUnlockChallenge(world, 'P01'));
  const [challenge] = world.orders.active;
  const quote = orderCapsuleQuote(world, challenge.id);
  assert.equal(quote.status, 'ok');
  world.capsules = quote.capsules;

  const result = accelerateOrder(world, challenge.id, quote.capsules);
  assert.deepEqual(result, { capsulesUsed: quote.capsules, gap: challenge.count });
  assert.equal(world.capsules, 0n);
  assert.equal(world.achievementStats.capsulesSpent, quote.capsules);
  assert.equal(world.dailyTasks.tasks[0].progress, Math.min(500, Number(quote.capsules)));
  const settled = settleTaskRewards(world);
  assert.deepEqual(settled.ids, ['firstCapsule']);
  assert.equal(settled.capsules, 500n);
  assert.equal(world.capsules, 500n);
});
