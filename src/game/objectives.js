import catalog from '../content/game-data.json' with { type: 'json' };
import generatedCoinCaps from '../content/task-coin-caps.json' with { type: 'json' };
import { purchasedTechLevels, techTotalLevels } from './advancement.js';
import { coinScale } from './coin-scale.js';
import { qualityDrawTaskTargets } from './quality-tasks.js';
import { grantCapsules } from './capsules.js';

const destination = (target, tab) => tab ? { target, tab } : { target };
const field = destination('庄园', '田地');
const livestock = destination('庄园', '畜牧');
const fish = destination('庄园', '鱼塘');
const mining = destination('庄园', '矿洞');
const processing = destination('工坊', '料坊');
const refining = destination('工坊', '工房');
const warehouse = destination('仓库');
const research = destination('研究');
const codex = destination('图鉴');
const farmSale = destination('出售庄园');

// Catalog collection series: one long-term task per 100 catalog items, derived from the catalog
// size, so a catalog that grows past another hundred gains its tier without a code change.
// Tiers 100–400 keep the fixed reward tables below; later tiers follow one shared rule.
export const collectionTaskStep = 100;
export const collectionTaskId = (tier) => `collection${tier}`;
export const collectionTaskTiers = Object.freeze(Array.from(
  { length: Math.floor(Object.keys(catalog.items).length / collectionTaskStep) },
  (_, index) => (index + 1) * collectionTaskStep,
));
export const fixedCollectionTaskTiers = Object.freeze([100, 200, 300, 400]);
export const dynamicCollectionTaskTiers = Object.freeze(
  collectionTaskTiers.filter((tier) => !fixedCollectionTaskTiers.includes(tier)));
const dynamicCollectionTaskIds = new Set(dynamicCollectionTaskTiers.map(collectionTaskId));
// True for a rule-driven tier (500 and up); the view uses it to pick the shared locale entry.
export const isDynamicCollectionTask = (id) => dynamicCollectionTaskIds.has(id);

// Rule for tiers of 500 and up: no coins (the ID stays in taskCoinRewards with 0 so saved
// receipts remain known tasks), 2,000 basic research points and no advanced points for every
// tier. Capsules start at 10,000 for tier 500 and add 1,000 per 100-item tier, capped at
// 20,000 from tier 1,500: min(20,000, 10,000 + 1,000 × (tier − 500) / 100).
export const dynamicCollectionCoinReward = 0n;
export const dynamicCollectionBasicResearchPointReward = 2_000n;
export const dynamicCollectionCapsuleRewardCap = 20_000n;
export const dynamicCollectionCapsuleReward = (tier) => {
  const reward = 10_000n + 1_000n * (BigInt(tier - 500) / BigInt(collectionTaskStep));
  return reward < dynamicCollectionCapsuleRewardCap ? reward : dynamicCollectionCapsuleRewardCap;
};
// Builds the reward entries of every rule-driven tier from a per-tier reward function.
const dynamicCollectionRewards = (rewardForTier) => Object.fromEntries(
  dynamicCollectionTaskTiers.map((tier) => [collectionTaskId(tier), rewardForTier(tier)]));
const sumRewards = (rewards) => Object.values(rewards).reduce((total, value) => total + value, 0n);

// The base rewards also cap the recalculated amounts after applying coinScale.
const baseCoinRewards = {
  firstHarvest: 340n,
  firstFlour: 390n,
  breadRecipe: 460n,
  firstBread: 570n,
  firstOrder: 570n,
  firstSale: 710n,
  firstPlot: 870n,
  firstUpgrade: 1_100n,
  firstSeed: 1_700n,
  firstSwitch: 2_100n,
  reserveStock: 2_600n,
  addProcessor: 2_700n,
  addRefinery: 2_900n,
  stationUpgrade: 3_100n,
  recipeTrio: 2_900n,
  fieldLevel10: 46_000n,
  codex20: 80_000n,
  livestockIntro: 14_000n,
  buildLivestock: 3_500n,
  collectLivestock: 3_500n,
  livestockUpgrade: 4_500n,
  fishIntro: 18_000n,
  buildFish: 4_500n,
  collectFish: 4_500n,
  fishUpgrade: 4_500n,
  firstLivestockProcessing: 20_000n,
  firstFishProcessing: 25_000n,
  miningIntro: 18_000n,
  buildMine: 4_500n,
  collectMining: 4_500n,
  miningUpgrade: 4_500n,
  firstMiningProcessing: 25_000n,
  firstMixedProduct: 70_000n,
  newFarm: 20_000_000_000n,
  firstTech: 10_000_000_000n,
  delegationTech: 10_000_000_000n,
  moreFields: 730_000_000n,
  farmIncome: 43_000_000_000n,
  recipeCollection: 14_000_000n,
  milleCrepe: 460_000_000_000_000n,
  threeSectorGift: 2_700_000_000_000_000n,
  collection100: 1_100_000_000n,
  collection200: 290_000_000_000n,
  collection300: 5_000_000_000_000n,
  collection400: 69_000_000_000_000n,
  facilityLevel50: 92_000_000n,
  facilityLevel100: 5_900_000_000n,
  facilityLevel200: 380_000_000_000n,
  facilityLevel400: 25_000_000_000_000n,
  stationLevel10: 110_000n,
  stationLevel50: 230_000_000n,
  stationLevel100: 14_000_000_000n,
  stationLevel200: 970_000_000_000n,
  techLevel25: 530_000_000_000n,
  techLevel100: 2_500_000_000_000n,
  techLevel300: 47_000_000_000_000n,
  techLevel600: 490_000_000_000_000n,
  techLevel900: 1_600_000_000_000_000n,
  techLevel1200: 11_000_000_000_000_000n,
  runs5: 1_900_000_000_000n,
  runs20: 47_000_000_000_000n,
  runs50: 760_000_000_000_000n,
  runs100: 3_700_000_000_000_000n,
  livestockTop: 45_000_000_000_000n,
  fishTop: 62_000_000_000_000n,
  miningTop: 62_000_000_000_000n,
  miningProduct: 2_700_000_000_000_000n,
};

// Fixed research-point rewards. They are committed with the task settlement and never
// enter T/credit or the appraisal multiplier.
export const taskResearchPointRewards = Object.freeze({
  collection200: 500n,
  runs5: 200n,
});

// Fixed basic research point rewards, committed in the same transaction as the task settlement.
// Starter main-line and industry-branch tasks pay the fixed amounts below (27,100 in total);
// long-term tasks outside the rule-driven collection tiers pay a fixed table (27,100 in total).
// Task rewards are granted as listed and never multiplied by the basic research point rate.
const fixedBasicResearchPointRewards = Object.freeze({
  firstFlour: 100n,
  firstOrder: 300n,
  firstSale: 300n,
  firstPlot: 500n,
  firstUpgrade: 500n,
  firstSeed: 1_000n,
  firstSwitch: 1_000n,
  reserveStock: 500n,
  addProcessor: 1_000n,
  addRefinery: 1_000n,
  stationUpgrade: 1_000n,
  recipeTrio: 1_500n,
  fieldLevel10: 2_000n,
  codex20: 3_000n,
  livestockIntro: 500n,
  collectLivestock: 500n,
  buildLivestock: 300n,
  livestockUpgrade: 500n,
  firstLivestockProcessing: 1_000n,
  fishIntro: 500n,
  collectFish: 500n,
  buildFish: 300n,
  fishUpgrade: 500n,
  firstFishProcessing: 1_000n,
  miningIntro: 500n,
  collectMining: 500n,
  buildMine: 300n,
  miningUpgrade: 500n,
  firstMiningProcessing: 1_000n,
  firstMixedProduct: 2_000n,
  newFarm: 2_000n,
  firstTech: 500n,
  delegationTech: 500n,
  moreFields: 300n,
  farmIncome: 500n,
  recipeCollection: 300n,
  qualityCollection: 300n,
  milleCrepe: 800n,
  qualityMaster: 500n,
  threeSectorGift: 1_000n,
  collection100: 300n,
  collection200: 500n,
  collection300: 1_500n,
  collection400: 2_000n,
  quality25: 300n,
  quality50: 500n,
  quality200: 800n,
  quality400: 1_000n,
  facilityLevel50: 300n,
  facilityLevel100: 500n,
  facilityLevel200: 800n,
  facilityLevel400: 1_000n,
  stationLevel10: 300n,
  stationLevel50: 500n,
  stationLevel100: 800n,
  stationLevel200: 1_000n,
  techLevel25: 300n,
  techLevel100: 500n,
  techLevel300: 500n,
  techLevel600: 800n,
  techLevel900: 800n,
  techLevel1200: 1_000n,
  runs5: 300n,
  runs20: 1_000n,
  runs50: 1_500n,
  runs100: 2_000n,
  livestockTop: 500n,
  fishTop: 500n,
  miningTop: 800n,
  miningProduct: 800n,
});
// The fixed part is pinned; the full total also counts the rule-driven collection tiers and
// follows the catalog size.
export const fixedTaskBasicResearchPointRewardTotal = sumRewards(fixedBasicResearchPointRewards);
if (fixedTaskBasicResearchPointRewardTotal !== 54_200n) {
  throw new Error('固定任务普通研发点奖励合计须为 54,200');
}
export const taskBasicResearchPointRewards = Object.freeze({
  ...fixedBasicResearchPointRewards,
  ...dynamicCollectionRewards(() => dynamicCollectionBasicResearchPointReward),
});
export const taskBasicResearchPointRewardTotal = sumRewards(taskBasicResearchPointRewards);

// Time-capsule rewards (expansion spec 10.6). Tasks not listed here grant none.
const fixedCapsuleRewards = Object.freeze({
  firstSale: 300n,
  collectLivestock: 500n,
  collectFish: 500n,
  collectMining: 1_000n,
  firstMixedProduct: 1_000n,
  newFarm: 1_000n,
  firstTech: 500n,
  moreFields: 1_000n,
  recipeCollection: 1_000n,
  farmIncome: 3_000n,
  facilityLevel50: 1_000n,
  facilityLevel100: 2_000n,
  facilityLevel200: 4_000n,
  facilityLevel400: 8_000n,
  stationLevel10: 500n,
  stationLevel50: 1_500n,
  stationLevel100: 3_000n,
  stationLevel200: 6_000n,
  techLevel25: 1_000n,
  techLevel100: 2_000n,
  techLevel300: 4_000n,
  techLevel600: 6_000n,
  techLevel900: 8_000n,
  techLevel1200: 20_000n,
  runs5: 2_000n,
  runs20: 6_000n,
  runs50: 12_000n,
  runs100: 24_000n,
  collection100: 1_000n,
  collection200: 2_000n,
  collection300: 4_000n,
  collection400: 8_000n,
  qualityCollection: 300n,
  quality25: 1_000n,
  quality50: 2_000n,
  qualityMaster: 3_000n,
  quality200: 5_000n,
  quality400: 8_000n,
  milleCrepe: 2_000n,
  threeSectorGift: 3_000n,
  miningProduct: 2_000n,
  livestockTop: 1_000n,
  fishTop: 1_000n,
  miningTop: 2_000n,
});
// As above: only the fixed part is pinned.
export const fixedTaskCapsuleRewardTotal = sumRewards(fixedCapsuleRewards);
if (fixedTaskCapsuleRewardTotal !== 166_100n) throw new Error('固定任务胶囊奖励合计须为 166,100');
export const taskCapsuleRewards = Object.freeze({
  ...fixedCapsuleRewards,
  ...dynamicCollectionRewards(dynamicCollectionCapsuleReward),
});
export const taskCapsuleRewardTotal = sumRewards(taskCapsuleRewards);

// Lifetime production value T (prestige ledger) each gated task needs before it counts as done.
export const taskProductionGates = Object.freeze({
  newFarm: 520_000n * coinScale,
  runs5: 8_000_000_000n * coinScale,
  runs20: 800_000_000_000n * coinScale,
  runs50: 32_000_000_000_000n * coinScale,
  runs100: 280_000_000_000_000n * coinScale,
});

const produced = (world, id) => world.stats.produced[id] ?? 0n;
const learned = (world, id) => BigInt(world.unlocked.includes(id));
const countWhere = (list, predicate) => BigInt(list.filter(predicate).length);
const maxLevel = (list) => list.reduce((highest, entry) => {
  const level = BigInt(entry.level ?? '1');
  return level > highest ? level : highest;
}, 0n);
const techTotal = (world) => BigInt(purchasedTechLevels(world));
const allStations = (world) => [...world.stations.I, ...world.stations.P];
const allFacilities = (world) => Object.values(world.facilities).flat();
const unlockedCount = (world) => BigInt(world.unlocked.length);
const runs = (world) => BigInt(world.completedRuns);
const sumProduced = (world, predicate) => Object.entries(world.stats.produced)
  .filter(([id]) => predicate(catalog.items[id]))
  .reduce((total, [, count]) => total + count, 0n);

const qualityDraws = (world) => world.qualityDraws;
const qualityTask = (id) => [id, research, qualityDraws, qualityDrawTaskTargets[id]];

// Tuples are [id, destination, count(world), required = 1n, branch]. Titles and conditions
// live in the locale (`game.objective.<id>`; rule-driven collection tiers share
// `game.objective.collectionTier`).
const mainGuide = [
  ['firstHarvest', field, (world) => produced(world, 'C01')],
  ['firstFlour', processing, (world) => produced(world, 'I01')],
  ['breadRecipe', research, (world) => learned(world, 'P01')],
  ['firstBread', refining, (world) => produced(world, 'P01')],
  ['firstOrder', destination('订单中心'), (world) => world.stats.ordersCompleted ?? 0n],
  ['firstSale', warehouse, (world) => world.stats.sold],
  ['firstPlot', field, (world) => world.stats.plots],
  ['firstUpgrade', field, (world) => maxLevel(world.facilities.C), 2n],
  ['firstSeed', research, (world) => learned(world, 'C02')],
  ['firstSwitch', field,
    (world) => countWhere(world.facilities.C, (slot) => slot.recipe && slot.recipe !== 'C01')],
  ['reserveStock', warehouse,
    (world) => BigInt(Object.keys(world.reserves).length)],
  ['addProcessor', processing, (world) => BigInt(world.stations.I.length), 2n],
  ['addRefinery', refining, (world) => BigInt(world.stations.P.length), 2n],
  ['stationUpgrade', processing, (world) => maxLevel(allStations(world)), 2n],
  ['recipeTrio', research, (world) => countWhere(world.unlocked, (id) => id.startsWith('P')), 3n],
  ['fieldLevel10', field, (world) => maxLevel(world.facilities.C), 10n],
  ['codex20', codex, unlockedCount, 20n],
];

// Displayed after the first sale. Tasks moved here keep their IDs, conditions and receipts.
const introductionBranches = [
  ['livestockIntro', livestock, (world) => world.stats.boughtL, 1n, '畜牧'],
  ['collectLivestock', livestock,
    (world) => sumProduced(world, (item) => item?.kind === 'L'), 1n, '畜牧'],
  ['buildLivestock', livestock, (world) => world.stats.boughtL, 2n, '畜牧'],
  ['livestockUpgrade', livestock,
    (world) => maxLevel(world.facilities.L), 5n, '畜牧'],
  ['firstLivestockProcessing', processing,
    (world) => sumProduced(world, (item) => item?.kind === 'IL'), 1n, '畜牧'],
  ['fishIntro', fish, (world) => world.stats.boughtF, 1n, '水产'],
  ['collectFish', fish,
    (world) => sumProduced(world, (item) => item?.kind === 'F'), 1n, '水产'],
  ['buildFish', fish, (world) => world.stats.boughtF, 2n, '水产'],
  ['fishUpgrade', fish, (world) => maxLevel(world.facilities.F), 5n, '水产'],
  ['firstFishProcessing', processing,
    (world) => sumProduced(world, (item) => item?.kind === 'IF'), 1n, '水产'],
  ['miningIntro', mining, (world) => world.stats.boughtM, 1n, '矿业'],
  ['collectMining', mining,
    (world) => sumProduced(world, (item) => item?.kind === 'M'), 1n, '矿业'],
  ['buildMine', mining, (world) => world.stats.boughtM, 2n, '矿业'],
  ['miningUpgrade', mining,
    (world) => maxLevel(world.facilities.M), 5n, '矿业'],
  ['firstMiningProcessing', processing,
    (world) => sumProduced(world, (item) => item?.kind === 'IM'), 1n, '矿业'],
  ['firstMixedProduct', refining,
    (world) => sumProduced(world, (item) => item?.kind.startsWith('P') && item.sources.length >= 2), 1n, '复合'],
  ['newFarm', farmSale, runs, 1n, '经营'],
  ['firstTech', research, techTotal, 1n, '经营'],
  ['delegationTech', research,
    (world) => BigInt(world.tech.delegation ?? 0), 1n, '经营'],
];

const longTerm = [
  ['moreFields', field,
    (world) => BigInt(Math.max(0, world.facilities.C.length - 2)), 10n],
  ['farmIncome', warehouse, (world) => world.stats.lifetimeRevenue, 1_000_000_000_000n * coinScale],
  ['recipeCollection', research,
    (world) => countWhere(world.unlocked, (id) => id.startsWith('P')), 25n],
  qualityTask('qualityCollection'),
  ['milleCrepe', refining, (world) => produced(world, 'P150')],
  qualityTask('qualityMaster'),
  ['threeSectorGift', refining, (world) => produced(world, 'PT50')],
  ['collection100', codex, unlockedCount, 100n],
  ['collection200', codex, unlockedCount, 200n],
  ['collection300', codex, unlockedCount, 300n],
  ['collection400', codex, unlockedCount, 400n],
  ...dynamicCollectionTaskTiers.map((tier) => [collectionTaskId(tier), codex, unlockedCount, BigInt(tier)]),
  qualityTask('quality25'),
  qualityTask('quality50'),
  qualityTask('quality200'),
  qualityTask('quality400'),
  ['facilityLevel50', field, (world) => maxLevel(allFacilities(world)), 50n],
  ['facilityLevel100', field, (world) => maxLevel(allFacilities(world)), 100n],
  ['facilityLevel200', field, (world) => maxLevel(allFacilities(world)), 200n],
  ['facilityLevel400', field, (world) => maxLevel(allFacilities(world)), 400n],
  ['stationLevel10', processing, (world) => maxLevel(allStations(world)), 10n],
  ['stationLevel50', processing, (world) => maxLevel(allStations(world)), 50n],
  ['stationLevel100', processing, (world) => maxLevel(allStations(world)), 100n],
  ['stationLevel200', processing, (world) => maxLevel(allStations(world)), 200n],
  ['techLevel25', research, techTotal, 25n],
  ['techLevel100', research, techTotal, 100n],
  ['techLevel300', research, techTotal, 300n],
  ['techLevel600', research, techTotal, 600n],
  ['techLevel900', research, techTotal, 900n],
  ['techLevel1200', research, techTotal, BigInt(techTotalLevels)],
  ['runs5', farmSale, runs, 5n],
  ['runs20', farmSale, runs, 20n],
  ['runs50', farmSale, runs, 50n],
  ['runs100', farmSale, runs, 100n],
  ['livestockTop', research, (world) => learned(world, 'L10')],
  ['fishTop', research, (world) => learned(world, 'F10')],
  ['miningTop', research, (world) => learned(world, 'M10')],
  ['miningProduct', refining, (world) => produced(world, 'PM14')],
];

function floorTwoSignificantDigits(value) {
  const places = value.toString().length - 2;
  if (places <= 0) return value;
  const scale = 10n ** BigInt(places);
  return value / scale * scale;
}

const coinCaps = { ...generatedCoinCaps, firstTech: 1250n * coinScale, delegationTech: 2500n * coinScale };
for (const [id, gate] of Object.entries(taskProductionGates)) coinCaps[id] = gate / 100n;
for (const [id, , , required] of longTerm) {
  if (id.startsWith('techLevel')) coinCaps[id] = 1250n * required * coinScale;
}
export const taskCoinRewards = Object.freeze({
  ...Object.fromEntries(Object.entries({
    ...baseCoinRewards, ...Object.fromEntries(Object.entries(qualityDrawTaskTargets).map(([id, target]) => [id, 100n * target])),
  }).map(([id, baseReward]) => {
    const reward = baseReward * coinScale;
    if (Object.hasOwn(qualityDrawTaskTargets, id)) return [id, BigInt(generatedCoinCaps[id])];
    if (!Object.hasOwn(coinCaps, id)) return [id, reward];
    const capped = floorTwoSignificantDigits(BigInt(coinCaps[id]));
    return [id, capped < reward ? capped : reward];
  })),
  ...dynamicCollectionRewards(() => dynamicCollectionCoinReward),
});

function progress(world, [id, location, count, required = 1n, branch]) {
  // A task whose reward has been issued stays complete forever: later drops in its count
  // (selling the farm resets facilities, stations and fields) never reopen it. Displayed
  // progress is clamped to the target so it never exceeds it.
  const raw = BigInt(count(world));
  const gate = taskProductionGates[id] ?? null;
  const gateMet = gate === null || (world.lifetimeProductionValue ?? 0n) >= gate;
  const rewarded = world.taskRewards?.includes(id) ?? false;
  const done = rewarded || raw >= required && gateMet;
  const current = rewarded || raw >= required ? required : raw;
  return { id, ...location, current,
    required, gate, gateMet, done,
    rewardCoins: taskCoinRewards[id], rewardResearchPoints: taskResearchPointRewards[id] ?? 0n,
    rewardBasicResearchPoints: taskBasicResearchPointRewards[id] ?? 0n,
    rewardCapsules: taskCapsuleRewards[id] ?? 0n, rewarded, ...(branch && { branch }) };
}

// Only the save migration calls this against a world predating orders.
export function legacyGuideCompleted(world) {
  return mainGuide.every((task) => task[0] === 'firstOrder' || progress(world, task).done);
}

export function objectives(world) {
  const guide = mainGuide.map((task) => progress(world, task));
  const active = !world.legacyGuideCompleted && guide.some((task) => !task.done);
  if (world.stats.sold > 0n) guide.push(...introductionBranches.map((task) => progress(world, task)));
  return { guide, active, long: longTerm.map((task) => progress(world, task)) };
}

// Same task as objectives(world): `active ? guide.find((task) => !task.done && !task.branch) : null`.
export function activeGuideTask(world) {
  if (world.legacyGuideCompleted) return null;
  for (const task of mainGuide) {
    const entry = progress(world, task);
    if (!entry.done) return entry;
  }
  return null;
}

// The caller settles a private draft and commits its coins, RP and receipt IDs together.
// Neither progress queries nor save decoding issue rewards. Branch tasks are settled even
// before they are displayed, so a task regrouped from the long-term list keeps its timing.
export function settleTaskRewards(world) {
  const tasks = [
    ...mainGuide.map((task) => progress(world, task)),
    ...introductionBranches.map((task) => progress(world, task)),
    ...longTerm.map((task) => progress(world, task)),
  ];
  const previous = world.taskRewards ?? [];
  const rewarded = new Set(previous);
  const ids = [];
  let coins = 0n;
  let researchPoints = 0n;
  let basicResearchPoints = 0n;
  let capsuleReward = 0n;
  for (const task of tasks) {
    if (!task.done || rewarded.has(task.id)) continue;
    rewarded.add(task.id);
    ids.push(task.id);
    coins += task.rewardCoins;
    researchPoints += task.rewardResearchPoints;
    basicResearchPoints += task.rewardBasicResearchPoints;
    capsuleReward += task.rewardCapsules;
  }
  world.taskRewards = [...previous, ...ids];
  world.coins += coins;
  world.researchPoints += researchPoints;
  world.basicResearchPoints = (world.basicResearchPoints ?? 0n) + basicResearchPoints;
  // Only receipts issued in this settlement grant capsules. Holdings have no cap, so overflow is
  // always 0n; pendingTaskCapsules only holds what older saves left waiting.
  let capsules = 0n;
  let capsuleOverflow = 0n;
  if (capsuleReward > 0n) {
    const granted = grantCapsules(world, capsuleReward);
    capsules = granted.added;
    capsuleOverflow = granted.remaining;
    if (capsuleOverflow > 0n) world.pendingTaskCapsules = (world.pendingTaskCapsules ?? 0n) + capsuleOverflow;
  }
  return { ids, coins, researchPoints, basicResearchPoints, capsules, capsuleOverflow };
}

// Moves capsules that older saves left pending into holdings (all of them; there is no cap).
// Returns false when nothing is pending.
export function claimTaskCapsules(world) {
  const pending = world.pendingTaskCapsules ?? 0n;
  if (pending <= 0n) return false;
  const granted = grantCapsules(world, pending);
  world.pendingTaskCapsules = pending - granted.added;
  return { added: granted.added, remaining: world.pendingTaskCapsules };
}
