import catalog from '../content/game-data.json' with { type: 'json' };
import generatedCoinCaps from '../content/task-coin-caps.json' with { type: 'json' };
import { purchasedTechLevels, techTotalLevels } from './advancement.ts';
import { coinScale } from './coin-scale.ts';
import { commerceTrafficBonus, isShopPlaced } from './commerce.ts';
import {
  HOUSE_COURSE_COMPLETE_SHELLS, HOUSE_COURSE_GRANT_SHELLS,
  countPlacedHouses, houseFurnishTaskProgress, houseSurfaceTaskProgress,
} from './house-course.ts';
import { managerAffinityLevel } from './manager-affinity.ts';
import { managerIds } from './manager-roster.ts';
import { lineTechKeys } from './production-lines.ts';
import { qualityDrawTaskTargets } from './quality-tasks.ts';
import { shopKinds } from './shop-catalog.ts';
import { grantCapsules } from './capsules.ts';

const destination = (target, tab?) => tab ? { target, tab } : { target };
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
const orders = destination('订单中心');
const expedition = destination('行脚商', '远征');
const merchant = destination('行脚商', '买入');
const managers = destination('角色管理');
const estate = destination('庄园');
const commerce = destination('商业');

// Catalog collection series: one achievement per 100 catalog items, derived from the catalog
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
const sumRewards = (rewards) => (Object.values(rewards) as any[]).reduce((total, value) => total + value, 0n);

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
// enter T/credit or the appraisal multiplier. delegationTech pays 15, the cost of delegation level 1
// (docs/tasks/2026-12-17-guided-play.md §10.1).
export const taskResearchPointRewards = Object.freeze({
  collection200: 500n,
  runs5: 200n,
  delegationTech: 15n,
});

// New branches and achievements have no coin cap. Register each ID for all three reward
// tables, including the zero coin entries used to validate saved receipts.
const additionalRewards: any[] = [
  [500n, 500n, ['orderPlan', 'firstChallenge', 'firstExpedition', 'merchantTrade', 'marketSale',
    'firstGift', 'firstReturnGift', 'firstCapsule', 'firstSurprise']],
  [300n, 1_000n, ['orders10', 'challenge5', 'expedition1', 'merchant10', 'marketSale10', 'capsule10k',
    'surprise10', 'affinityAny5', 'daily7', 'lineExpansion10', 'orderPlans10', 'returnGifts10']],
  [500n, 2_000n, ['orders100', 'challenge20', 'expedition10', 'merchant100', 'marketSale100', 'capsule100k',
    'surprise100', 'affinityAny10', 'daily30', 'lineExpansion100', 'orderPlans100', 'returnGifts100']],
  [800n, 4_000n, ['orders500', 'challenge50', 'expedition50', 'merchant500', 'marketSale500', 'capsule1m',
    'surprise500', 'affinityAll5', 'daily100', 'lineExpansion300', 'orderPlans500', 'returnGifts365']],
  [1_000n, 8_000n, ['orders2000', 'expedition200', 'affinityAll10', 'daily365', 'lineExpansion600']],
  [1_000n, 3_000n, ['fourSectorProduct']],
  [300n, 0n, ['firstShopBuild']],
  [500n, 300n, ['firstShopRestock']],
  [500n, 500n, ['firstShopSale']],
  [800n, 500n, ['firstShopUpgrade']],
  [500n, 1_000n, ['shopsBuilt4']],
  [1_500n, 3_000n, ['shopsBuilt8']],
  [300n, 500n, ['shopSold100', 'shopUpgrade10']],
  [800n, 2_000n, ['shopSold1k', 'shopUpgrade50', 'shopTraffic50']],
  [1_500n, 4_000n, ['shopSold10k', 'shopUpgrade200', 'shopTraffic150']],
  [2_000n, 8_000n, ['shopSold100k']],
];
const additionalRewardEntries = (amount) => Object.fromEntries(additionalRewards.flatMap(
  ([basic, capsules, ids]) => ids.map((id) => [id, amount(basic, capsules)])));

// Starter main-line and industry-branch tasks pay 31,600 in total. Achievements outside the
// rule-driven collection tiers pay a fixed table (52,300 in total).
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
  ...additionalRewardEntries((basic) => basic),
});
// The fixed part is pinned; the full total also counts the rule-driven collection tiers and
// follows the catalog size.
export const fixedTaskBasicResearchPointRewardTotal = sumRewards(fixedBasicResearchPointRewards);
if (fixedTaskBasicResearchPointRewardTotal !== 97_500n) {
  throw new Error('固定任务普通研发点奖励合计须为 97,500');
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
  ...additionalRewardEntries((basic, capsules) => capsules),
});
// As above: only the fixed part is pinned.
export const fixedTaskCapsuleRewardTotal = sumRewards(fixedCapsuleRewards);
if (fixedTaskCapsuleRewardTotal !== 329_900n) throw new Error('固定任务胶囊奖励合计须为 329,900');
export const taskCapsuleRewards = Object.freeze({
  ...fixedCapsuleRewards,
  ...dynamicCollectionRewards(dynamicCollectionCapsuleReward),
});
export const taskCapsuleRewardTotal = sumRewards(taskCapsuleRewards);

// Fixed decoration-shell rewards (hardcoded regardless of any build-cost discount).
export const taskShellRewards = Object.freeze({
  firstShopBuild: 3_000n,
  firstHouseBuild: HOUSE_COURSE_GRANT_SHELLS,
  firstHouseComplete: HOUSE_COURSE_COMPLETE_SHELLS,
});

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
  .reduce((total: bigint, [, count]: [string, any]) => total + count, 0n);

const qualityDraws = (world) => world.qualityDraws;
const qualityTask = (id) => [id, research, qualityDraws, qualityDrawTaskTargets[id], undefined, 'qualityDraws'];
const stat = (key) => (world) => world.achievementStats?.[key] ?? 0n;
const countPlacedShops = (world) => countWhere(shopKinds, (kind) => isShopPlaced(world, kind));
const shopUpgradeLevels = (world) => shopKinds.reduce((total, kind) => {
  const shop = world.commerce?.shops?.[kind];
  return total + BigInt(shop?.storageLevel ?? 0) + BigInt(shop?.marketingLevel ?? 0);
}, 0n);
const shopTrafficPercent = (world) => BigInt(Math.round(commerceTrafficBonus(world).bonusBp / 100));
const challenges = (world) => BigInt(world.challengeCapsuleItems.length);
const surprises = (world) => BigInt(world.estateSurprise.sequence);
const affinity = (world, id) => world.managers.roles[id].affinity;
const highestAffinity = (world) => BigInt(Math.max(...managerIds.map((id) => managerAffinityLevel(affinity(world, id)))));
const affinityCount = (level) => (world) => countWhere(managerIds,
  (id) => managerAffinityLevel(affinity(world, id)) >= level);
const lineExpansion = (world) => Object.values(lineTechKeys).reduce((total, key) => total + BigInt(world.tech[key] ?? 0), 0n);

// Tuples are [id, destination, count(world), required = 1n, branch, series]. Titles and conditions
// live in the locale (`game.objective.<id>`; rule-driven collection tiers share
// `game.objective.collectionTier`).
const mainGuide: any[] = [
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
const introductionBranches: any[] = [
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
  ['orderPlan', orders, stat('orderPlans'), 1n, '订单'],
  ['firstChallenge', orders, challenges, 1n, '订单'],
  ['firstExpedition', expedition, stat('expeditions'), 1n, '行商'],
  ['merchantTrade', merchant, stat('merchantTrades'), 1n, '行商'],
  ['marketSale', warehouse, stat('marketSales'), 1n, '行商'],
  ['firstGift', managers, (world) => BigInt(managerIds.some((id) => affinity(world, id) > 0n)), 1n, '角色'],
  ['firstReturnGift', managers, stat('returnGifts'), 1n, '角色'],
  ['firstCapsule', field, stat('capsulesSpent'), 1n, '角色'],
  ['firstSurprise', estate, surprises, 1n, '角色'],
  ['newFarm', farmSale, runs, 1n, '经营'],
  ['firstTech', research, techTotal, 1n, '经营'],
  ['delegationTech', research,
    (world) => BigInt(world.tech.delegation ?? 0), 1n, '经营'],
  ['firstShopBuild', commerce, countPlacedShops, 1n, '商业'],
  ['firstShopRestock', commerce, stat('shopRestocks'), 1n, '商业'],
  ['firstShopSale', commerce, stat('shopItemsSold'), 10n, '商业'],
  ['firstShopUpgrade', commerce, shopUpgradeLevels, 1n, '商业'],
  ['firstHouseBuild', estate, countPlacedHouses, 1n, '房屋'],
  ['firstHouseSurface', estate, houseSurfaceTaskProgress, 3n, '房屋'],
  ['firstHouseFurnish', estate, houseFurnishTaskProgress, 8n, '房屋'],
  ['firstHouseComplete', estate, (world) => {
    const r = world.taskRewards ?? [];
    const doneBuild = r.includes('firstHouseBuild') || countPlacedHouses(world) >= 1n;
    const doneSurface = r.includes('firstHouseSurface') || houseSurfaceTaskProgress(world) >= 3n;
    const doneFurnish = r.includes('firstHouseFurnish') || houseFurnishTaskProgress(world) >= 8n;
    return BigInt(Number(doneBuild) + Number(doneSurface) + Number(doneFurnish));
  }, 3n, '房屋'],
];

const tiers = (series, location, count, targets, prefix = series) =>
  targets.map((target) => [prefix + target, location, count, target, undefined, series]);
const single = (id, location, count, required = 1n) => [id, location, count, required, undefined, id];

const achievements = [
  single('moreFields', field, (world) => BigInt(Math.max(0, world.facilities.C.length - 2)), 10n),
  single('farmIncome', warehouse, (world) => world.stats.lifetimeRevenue, 1_000_000_000_000n * coinScale),
  single('recipeCollection', research, (world) => countWhere(world.unlocked, (id) => id.startsWith('P')), 25n),
  qualityTask('qualityCollection'),
  single('milleCrepe', refining, (world) => produced(world, 'P150')),
  single('threeSectorGift', refining, (world) => produced(world, 'PT50')),
  ...collectionTaskTiers.map((tier) => [collectionTaskId(tier), codex, unlockedCount, BigInt(tier), undefined, 'collection']),
  qualityTask('quality25'),
  qualityTask('quality50'),
  qualityTask('qualityMaster'),
  qualityTask('quality200'),
  qualityTask('quality400'),
  ...tiers('facilityLevel', field, (world) => maxLevel(allFacilities(world)), [50n, 100n, 200n, 400n]),
  ...tiers('stationLevel', processing, (world) => maxLevel(allStations(world)), [10n, 50n, 100n, 200n]),
  ...tiers('techLevel', research, techTotal, [25n, 100n, 300n, 600n, 900n]),
  ['techLevel1200', research, techTotal, BigInt(techTotalLevels), undefined, 'techLevel'],
  ...tiers('runs', farmSale, runs, [5n, 20n, 50n, 100n]),
  single('livestockTop', research, (world) => learned(world, 'L10')),
  single('fishTop', research, (world) => learned(world, 'F10')),
  single('miningTop', research, (world) => learned(world, 'M10')),
  single('miningProduct', refining, (world) => produced(world, 'PM14')),
  ...tiers('orders', orders, (world) => world.stats.ordersCompleted ?? 0n, [10n, 100n, 500n, 2_000n]),
  ...tiers('challenges', orders, challenges, [5n, 20n, 50n], 'challenge'),
  ...tiers('expeditions', expedition, stat('expeditions'), [1n, 10n, 50n, 200n], 'expedition'),
  ...tiers('merchantTrades', merchant, stat('merchantTrades'), [10n, 100n, 500n], 'merchant'),
  ...tiers('marketSales', warehouse, stat('marketSales'), [10n, 100n, 500n], 'marketSale'),
  ['capsule10k', field, stat('capsulesSpent'), 10_000n, undefined, 'capsulesSpent'],
  ['capsule100k', field, stat('capsulesSpent'), 100_000n, undefined, 'capsulesSpent'],
  ['capsule1m', field, stat('capsulesSpent'), 1_000_000n, undefined, 'capsulesSpent'],
  ...tiers('surprises', estate, surprises, [10n, 100n, 500n], 'surprise'),
  ...tiers('affinityAny', managers, highestAffinity, [5n, 10n]),
  ['affinityAll5', managers, affinityCount(5), BigInt(managerIds.length), undefined, 'affinityAll'],
  ['affinityAll10', managers, affinityCount(10), BigInt(managerIds.length), undefined, 'affinityAll'],
  ...tiers('dailyClears', destination('任务'), stat('dailyClears'), [7n, 30n, 100n, 365n], 'daily'),
  single('fourSectorProduct', refining,
    (world) => sumProduced(world, (item) => item?.kind.startsWith('P') && item.sources.length >= 4)),
  ...tiers('lineExpansion', research, lineExpansion, [10n, 100n, 300n, 600n]),
  ...tiers('orderPlans', orders, stat('orderPlans'), [10n, 100n, 500n]),
  ...tiers('returnGifts', managers, stat('returnGifts'), [10n, 100n, 365n]),
  ...tiers('shopsBuilt', commerce, countPlacedShops, [4n, 8n]),
  ['shopSold100', commerce, stat('shopItemsSold'), 100n, undefined, 'shopItemsSold'],
  ['shopSold1k', commerce, stat('shopItemsSold'), 1_000n, undefined, 'shopItemsSold'],
  ['shopSold10k', commerce, stat('shopItemsSold'), 10_000n, undefined, 'shopItemsSold'],
  ['shopSold100k', commerce, stat('shopItemsSold'), 100_000n, undefined, 'shopItemsSold'],
  ...tiers('shopUpgradeLevel', commerce, shopUpgradeLevels, [10n, 50n, 200n], 'shopUpgrade'),
  ...tiers('shopTraffic', commerce, shopTrafficPercent, [50n, 150n]),
];
export const achievementIds = Object.freeze(achievements.map(([id]) => id));

function floorTwoSignificantDigits(value) {
  const places = value.toString().length - 2;
  if (places <= 0) return value;
  const scale = 10n ** BigInt(places);
  return value / scale * scale;
}

const coinCaps = { ...generatedCoinCaps, firstTech: 1250n * coinScale, delegationTech: 2500n * coinScale };
for (const [id, gate] of Object.entries(taskProductionGates)) coinCaps[id] = gate / 100n;
for (const [id, , , required] of achievements) {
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
  ...additionalRewardEntries(() => 0n),
  firstHouseBuild: 0n,
  firstHouseSurface: 0n,
  firstHouseFurnish: 0n,
  firstHouseComplete: 0n,
});

function progress(world, [id, location, count, required = 1n, branch, series]) {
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
    rewardShells: taskShellRewards[id] ?? 0n,
    rewardCapsules: taskCapsuleRewards[id] ?? 0n, rewarded, ...(branch && { branch }), ...(series && { series }) };
}

// Only the save migration calls this against a world predating orders.
export function legacyGuideCompleted(world) {
  return mainGuide.every((task) => task[0] === 'firstOrder' || progress(world, task).done);
}

export function objectives(world) {
  const guide = mainGuide.map((task) => progress(world, task));
  const active = !world.legacyGuideCompleted && guide.some((task) => !task.done);
  if (world.stats.sold > 0n) guide.push(...introductionBranches.map((task) => progress(world, task)));
  return { guide, active, achievements: achievements.map((task) => progress(world, task)) };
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

// Settlement order: introduction tasks (main guide, then branches), then achievements.
const settledTaskGroups = [[...mainGuide, ...introductionBranches], achievements];
export const objectiveTargets = Object.freeze(Object.fromEntries(
  settledTaskGroups.flat().map(([id, , , required = 1n]) => [id, required])
));

// The one reward condition shared by settleTaskRewards and hasUnsettledTaskRewards.
// Returns the progress entry when the task is complete and has no receipt in `rewarded`, otherwise null.
function unsettledTask(world, rewarded, entry) {
  if (rewarded.has(entry[0])) return null;
  const item = progress(world, entry);
  return item.done ? item : null;
}

// True when settleTaskRewards(world) would issue any task or achievement receipt right now.
// Read-only: it never writes to `world` (docs/tasks/2026-12-17-guided-play.md §10.3, §15.7).
export function hasUnsettledTaskRewards(world) {
  const rewarded = new Set(world.taskRewards ?? []);
  return settledTaskGroups.some((entries) => entries.some((entry) => unsettledTask(world, rewarded, entry) !== null));
}

// The caller settles a private draft and commits its coins, RP and receipt IDs together.
// Neither progress queries nor save decoding issue rewards. Branches can settle before display.
export function settleTaskRewards(world) {
  const previous = world.taskRewards ?? [];
  const rewarded = new Set(previous);
  function settle(entries) {
    const group = { ids: [], coins: 0n, researchPoints: 0n, basicResearchPoints: 0n, shells: 0n, capsules: 0n };
    for (const entry of entries) {
      const item = unsettledTask(world, rewarded, entry);
      if (item === null) continue;
      rewarded.add(item.id);
      group.ids.push(item.id);
      group.coins += item.rewardCoins;
      group.researchPoints += item.rewardResearchPoints;
      group.basicResearchPoints += item.rewardBasicResearchPoints;
      group.shells += item.rewardShells;
      group.capsules += item.rewardCapsules;
    }
    return group;
  }
  const [introductionTasks, achievementTasks] = settledTaskGroups;
  const task = settle(introductionTasks);
  const achievement = settle(achievementTasks);
  const ids = [...task.ids, ...achievement.ids];
  const coins = task.coins + achievement.coins;
  const researchPoints = task.researchPoints + achievement.researchPoints;
  const basicResearchPoints = task.basicResearchPoints + achievement.basicResearchPoints;
  const shells = task.shells + achievement.shells;
  const capsuleReward = task.capsules + achievement.capsules;
  world.taskRewards = [...previous, ...ids];
  if (achievement.ids.length) {
    world.achievementTimes = { ...world.achievementTimes,
      ...Object.fromEntries(achievement.ids.map((id) => [id, world.wallAnchorMs])) };
  }
  world.coins += coins;
  world.researchPoints += researchPoints;
  world.basicResearchPoints = (world.basicResearchPoints ?? 0n) + basicResearchPoints;
  if (shells > 0n) world.decorationShells = (world.decorationShells ?? 0n) + shells;
  // Only new receipts grant capsules. Holdings have no cap, so overflow is always 0n.
  const { added: capsules, remaining: capsuleOverflow } = grantCapsules(world, capsuleReward);
  if (capsuleOverflow > 0n) world.pendingTaskCapsules = (world.pendingTaskCapsules ?? 0n) + capsuleOverflow;
  return { ids, coins, researchPoints, basicResearchPoints, shells, capsules, capsuleOverflow, task, achievement };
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
