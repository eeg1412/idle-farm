import catalog from '../content/game-data.json' with { type: 'json' };
import { managerPassiveLevel } from './manager-affinity.ts';
import { appendLines, lineTechKeys } from './production-lines.ts';

const discountPerLevel = 100;
const appraisalPerLevel = 200;
const stationSpeedPerLevel = 200;
const processingPerLevel = 50;
const cyclePerLevel = 100;
const yieldPerLevel = 200;

// Share of unlocked items drawn into each day's rising list, in percent: 10 plus 1 per market promotion level.
export const marketBaseRisingShare = 10;
export const marketRisingSharePerLevel = 1;
export const marketBaseMaximumIncrease = 90;
export const marketMaximumIncreasePerLevel = 11;
const merchantBaseMarkup = 200;
const merchantMarkupReduction = 5;

// The 15-level curve each of the five former research manuals used.
const researchManualCosts = [25n, 64n, 181n, 376n, 649n, 1_000n, 1_429n, 1_936n, 2_521n, 3_184n, 3_925n, 4_744n,
  5_641n, 6_616n, 7_709n];
// Recipe notes raise the recipe unlock chance of research draws over 75 levels: each former manual price
// repeated five times in a row (200,000 points in total).
const recipeNoteCosts = researchManualCosts.flatMap((cost) => Array(5).fill(cost));
const recipeNoteMaxLevel = recipeNoteCosts.length;
// Keys of the five former manuals that save migration merges into recipe notes.
const legacyResearchManualKeys = ['recipeDiscount', 'cropResearch', 'livestockResearch', 'fishResearch', 'miningResearch'];
// Unlock chance of a research draw in basis points: 1000 plus 20 per recipe note level (2500 at full level).
const researchUnlockBaseBasisPoints = 1000;
const researchUnlockPerLevel = 20;

// The zero-based price index is the number of permanent lines already granted.
const lineCosts = Array.from({ length: 100 }, (_, index) => 500n + 25n * BigInt(index) ** 2n);
function lineTechnology(lineKind, source, unit) {
  return { key: lineTechKeys[lineKind], lineKind, source, unit, costs: lineCosts };
}

function stationSpeedTechnology(key, source) {
  return { key, source, stationSpeed: true, curve: 'speed', frontBudget: 320_000n, baseCost: 75n };
}

// Levels 1 to 20 of every curved technology keep the prices of the former 50-level curve.
const legacyFrontLevels = 20;
// Cost curves from level 21 on, one per business role. Each segment runs through its last level `through`.
// A `ratio` segment multiplies the previous level's cost by ratio / 10000 and rounds down; a `flat` segment
// charges the same cost on every level.
const techCostCurves = {
  // Facility yield multiplies all output of one industry. 200 levels reach 5x, so the tail stays shallow.
  yield: [{ through: 50, ratio: 10700n }, { through: 200, ratio: 10160n }],
  // Appraisal multiplies the farm sale reward itself. 200 levels reach 5x on a slightly steeper tail.
  appraisal: [{ through: 50, ratio: 10800n }, { through: 200, ratio: 10180n }],
  // Cycle, processing, refining and workshop speed shorten batches under the combined speed ceiling.
  // The effect stays at 50 levels, so the last 15 levels climb fastest.
  speed: [{ through: 35, ratio: 11500n }, { through: 50, ratio: 12700n }],
  // Basic research rate and order premium raise income indirectly through research points and orders.
  indirect: [{ through: 35, ratio: 11500n }, { through: 50, ratio: 12500n }],
  // Purchase and upgrade discounts only lower coin prices; one steady ratio covers levels 21 to 50.
  discount: [{ through: 50, ratio: 11500n }],
  // Delegation extends the offline limit along fixed anchors at levels 35 and 50; each stretch has one price.
  delegation: [{ through: 35, flat: 5_000n }, { through: 50, flat: 20_000n }],
};

export const techDefinitions = [
  { key: 'recipeDiscount', costs: recipeNoteCosts, source: '通用' },
  { key: 'cropBuy', curve: 'discount', frontBudget: 125_000n, source: '农业' },
  { key: 'cropUpgrade', curve: 'discount', frontBudget: 125_000n, source: '农业' },
  { key: 'cropYield', curve: 'yield', frontBudget: 420_000n, baseCost: 150n, source: '农业' },
  { key: 'cropProcessing', curve: 'speed', frontBudget: 100_000n, source: '农业' },
  { key: 'cropCycle', curve: 'speed', frontBudget: 230_000n, baseCost: 50n, source: '农业', item: 'C05', prerequisite: 'cropYield', prerequisiteLevel: 20 },
  { key: 'cropRefining', curve: 'speed', frontBudget: 230_000n, source: '农业', item: 'P01', prerequisite: 'cropProcessing', prerequisiteLevel: 20 },
  { key: 'appraisal', curve: 'appraisal', frontBudget: 250_000n, baseCost: 50n, source: '通用' },
  { key: 'delegation', curve: 'delegation', frontBudget: 140_000n, baseCost: 50n, source: '通用' },
  { key: 'livestockBuy', curve: 'discount', frontBudget: 125_000n, source: '畜牧', item: 'L01' },
  { key: 'livestockUpgrade', curve: 'discount', frontBudget: 125_000n, source: '畜牧', item: 'L01' },
  { key: 'livestockYield', curve: 'yield', frontBudget: 420_000n, baseCost: 150n, source: '畜牧', item: 'L01' },
  { key: 'livestockProcessing', curve: 'speed', frontBudget: 100_000n, source: '畜牧', item: 'L01' },
  { key: 'livestockCycle', curve: 'speed', frontBudget: 230_000n, baseCost: 50n, source: '畜牧', item: 'L05', prerequisite: 'livestockYield', prerequisiteLevel: 20 },
  { key: 'livestockRefining', curve: 'speed', frontBudget: 230_000n, source: '畜牧', item: 'PL01', prerequisite: 'livestockProcessing', prerequisiteLevel: 20 },
  { key: 'fishBuy', curve: 'discount', frontBudget: 125_000n, source: '水产', item: 'F01' },
  { key: 'fishUpgrade', curve: 'discount', frontBudget: 125_000n, source: '水产', item: 'F01' },
  { key: 'fishYield', curve: 'yield', frontBudget: 420_000n, baseCost: 150n, source: '水产', item: 'F01' },
  { key: 'fishProcessing', curve: 'speed', frontBudget: 100_000n, source: '水产', item: 'F01' },
  { key: 'fishCycle', curve: 'speed', frontBudget: 230_000n, baseCost: 50n, source: '水产', item: 'F05', prerequisite: 'fishYield', prerequisiteLevel: 20 },
  { key: 'fishRefining', curve: 'speed', frontBudget: 230_000n, source: '水产', item: 'PF01', prerequisite: 'fishProcessing', prerequisiteLevel: 20 },
  { key: 'miningBuy', curve: 'discount', frontBudget: 125_000n, source: '矿业', item: 'M01' },
  { key: 'miningUpgrade', curve: 'discount', frontBudget: 125_000n, source: '矿业', item: 'M01' },
  { key: 'miningYield', curve: 'yield', frontBudget: 420_000n, baseCost: 150n, source: '矿业', item: 'M01' },
  { key: 'miningProcessing', curve: 'speed', frontBudget: 100_000n, source: '矿业', item: 'M01' },
  { key: 'miningCycle', curve: 'speed', frontBudget: 230_000n, baseCost: 50n, source: '矿业', item: 'M05', prerequisite: 'miningYield', prerequisiteLevel: 20 },
  { key: 'miningRefining', curve: 'speed', frontBudget: 230_000n, source: '矿业', item: 'PM01', prerequisite: 'miningProcessing', prerequisiteLevel: 20 },
  { key: 'basicResearchRate', source: '通用', curve: 'indirect', frontBudget: 200_000n },
  { key: 'marketForecast', source: '市场', costs: [60n] },
  { key: 'marketManipulation', source: '市场', costs: [50n, 450n, 2_500n] },
  { key: 'marketPromotion', source: '市场',
    costs: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n, 3_400n] },
  { key: 'premiumSales', source: '市场',
    costs: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n, 6_000n] },
  { key: 'merchantRestock', source: '行脚商',
    costs: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n, 3_400n] },
  { key: 'merchantBargaining', source: '行脚商',
    costs: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n, 6_000n] },
  { key: 'orderExpansion', source: '订单',
    costs: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n] },
  { key: 'orderNegotiation', source: '订单',
    costs: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n] },
  { key: 'orderPremium', source: '订单', curve: 'indirect', frontBudget: 200_000n },
  lineTechnology('C', '农业', 'plot'),
  lineTechnology('L', '畜牧', 'site'),
  lineTechnology('F', '水产', 'pond'),
  lineTechnology('M', '矿业', 'mine'),
  stationSpeedTechnology('processorSpeed', '料坊'),
  lineTechnology('I', '料坊', 'station'),
  stationSpeedTechnology('refinerySpeed', '工房'),
  lineTechnology('P', '工房', 'station'),
  { key: 'commerceMarkup', source: '商业', curve: 'indirect', frontBudget: 200_000n },
  { key: 'commerceMarketingDiscount', source: '商业', curve: 'discount', frontBudget: 125_000n },
  { key: 'commerceStorageDiscount', source: '商业', curve: 'discount', frontBudget: 125_000n },
].map((definition: any) => {
  const costs = definition.costs ?? techCosts(definition);
  // `budget` is the full price of the technology: the sum of all level costs.
  return { ...definition, costs, maxLevel: costs.length, budget: costs.reduce((a, b) => a + b, 0n) };
});

// Level costs of a curved technology: the first 20 levels of the former curve built from `frontBudget`,
// then the segments of its curve type, each level derived from the one before.
function techCosts({ key, curve, frontBudget, baseCost }) {
  if (!Object.hasOwn(techCostCurves, curve)) throw new Error('Technology has no cost curve: ' + key);
  const costs = legacyTechCostCurve({ key, budget: frontBudget, baseCost }).slice(0, legacyFrontLevels);
  for (const { through, ratio, flat } of techCostCurves[curve]) {
    while (costs.length < through) costs.push(flat ?? costs.at(-1) * ratio / 10000n);
  }
  return costs;
}

// The former 50-level curve. It still prices levels 1 to 20 and the research manual refunds of save migration.
function legacyTechCostCurve({ key, budget, baseCost = 25n }) {
  const costs = Array.from({ length: 10 }, (_, level) => {
    const k = BigInt(level);
    return baseCost / 25n * (25n + 5n * k + k * k);
  });
  if (key === 'delegation') costs[0] = 15n;
  const remainder = budget - costs.reduce((sum, cost) => sum + cost, 0n);
  const middle = remainder / 4n;
  for (const quota of [middle, remainder - middle]) {
    const previous = costs.at(-1);
    const rest = quota - 20n * previous - 210n;
    if (rest < 0n) throw new Error('Technology budget cannot supply an increasing cost curve: ' + key);
    const blocks = rest / 210n;
    const tail = rest % 210n;
    for (let i = 1n; i <= 20n; i += 1n) {
      costs.push(previous + i * (1n + blocks) + tail / 20n + BigInt(i > 20n - tail % 20n));
    }
  }
  return costs;
}

const techByKey = Object.fromEntries(techDefinitions.map((definition) => [definition.key, definition]));
export const techMaxLevels = Object.fromEntries(techDefinitions.map(({ key, maxLevel }) => [key, maxLevel]));
export const techTotalLevels = techDefinitions.reduce((sum, { maxLevel }) => sum + maxLevel, 0);
export const purchasedTechLevels = (world) => techDefinitions.reduce((sum, { key }) => sum + (world.tech[key] ?? 0), 0);
const yieldKeys = { C: 'cropYield', L: 'livestockYield', F: 'fishYield', M: 'miningYield' };
// Highest facility yield basis a batch can record: 10000 plus the yield step at the yield level cap (50000).
export const maxFacilityYieldBasis = 10000 +
  yieldPerLevel * Math.max(...Object.values(yieldKeys).map((key) => techMaxLevels[key]));

// Before research draws unlocked recipes, each manual had 50 levels on the default 125,000-point curve.
// Save migration refunds the levels above 15 at these prices.
const legacyResearchManualCosts = legacyTechCostCurve({ key: 'recipeDiscount', budget: 125_000n });
const legacyResearchManualMaxLevel = researchManualCosts.length;
const costPrefix = (costs, level) => costs.slice(0, level).reduce((sum, cost) => sum + cost, 0n);

// Migrates technology levels from records before the five manuals merged into recipe notes. Each manual
// above 15 levels first refunds its levels from 16 on at the old 50-level prices and drops to 15. The five
// levels then add up into recipe notes, and the 15-level prices paid beyond the 75-level prices of that sum
// return as high research points. Returns the refund and the migrated levels. A record holding a manual
// level that is not an integer from 0 to 50 returns unchanged with `invalid: true`, and the save rejects it.
export function mergeResearchManualLevels(tech) {
  const levels = legacyResearchManualKeys.map((key) => (Object.hasOwn(tech, key) ? tech[key] : 0));
  if (!levels.every((level) => Number.isSafeInteger(level) && level >= 0 && level <= legacyResearchManualCosts.length)) {
    return { tech, refund: 0n, invalid: true };
  }
  let refund = 0n;
  let total = 0;
  let paid = 0n;
  for (const level of levels) {
    const kept = Math.min(level, legacyResearchManualMaxLevel);
    for (let index = kept; index < level; index += 1) refund += legacyResearchManualCosts[index];
    total += kept;
    paid += costPrefix(researchManualCosts, kept);
  }
  refund += paid - costPrefix(recipeNoteCosts, total);
  const merged = { ...tech };
  for (const key of legacyResearchManualKeys) delete merged[key];
  if (total > 0) merged.recipeDiscount = total;
  return { tech: merged, refund };
}

// Each recipe note level adds 0.2% (shown as percent: level × 2 / 10).
const effectDefinitions = {
  recipeDiscount: ['unlockChance', 0, 2, 'percent', 10],
  cropYield: ['yield', 0, yieldPerLevel, 'percent', 100],
  livestockYield: ['yield', 0, yieldPerLevel, 'percent', 100],
  fishYield: ['yield', 0, yieldPerLevel, 'percent', 100],
  miningYield: ['yield', 0, yieldPerLevel, 'percent', 100],
  appraisal: ['appraisalRate', 10000, appraisalPerLevel, 'multiplier', 10000],
  cropProcessing: ['speed', 0, processingPerLevel, 'percent', 100],
  livestockProcessing: ['speed', 0, processingPerLevel, 'percent', 100],
  fishProcessing: ['speed', 0, processingPerLevel, 'percent', 100],
  miningProcessing: ['speed', 0, processingPerLevel, 'percent', 100],
  cropCycle: ['speed', 0, cyclePerLevel, 'percent', 100],
  livestockCycle: ['speed', 0, cyclePerLevel, 'percent', 100],
  fishCycle: ['speed', 0, cyclePerLevel, 'percent', 100],
  miningCycle: ['speed', 0, cyclePerLevel, 'percent', 100],
  cropRefining: ['speed', 0, processingPerLevel, 'percent', 100],
  livestockRefining: ['speed', 0, processingPerLevel, 'percent', 100],
  fishRefining: ['speed', 0, processingPerLevel, 'percent', 100],
  miningRefining: ['speed', 0, processingPerLevel, 'percent', 100],
  basicResearchRate: ['basicResearchRate', 100, 4, 'percent'],
  marketManipulation: ['marketResets', 0, 1, 'times'],
  marketForecast: ['marketForecast', 0, 1, 'none'],
  marketPromotion: ['risingShare', marketBaseRisingShare, marketRisingSharePerLevel, 'percent'],
  premiumSales: ['maxPriceRate', 100 + marketBaseMaximumIncrease, marketMaximumIncreasePerLevel, 'multiplier', 100],
  merchantRestock: ['merchantRestocks', 0, 1, 'times'],
  merchantBargaining: ['merchantPriceRate', merchantBaseMarkup, -merchantMarkupReduction, 'multiplier', 100],
  orderExpansion: ['orderCapacity', 3, 1, 'orders'],
  orderNegotiation: ['orderReplacements', 1, 1, 'times'],
  orderPremium: ['orderRewardRate', 50, 1, 'multiplier', 10],
  commerceMarkup: ['commerceMarkup', 50, 1, 'multiplier', 100],
};

const techLevel = (world, key) => world.tech[key] ?? 0;

export const discount = (world, key) => discountPerLevel * techLevel(world, key);
export const merchantRestockLimit = (world) => techLevel(world, 'merchantRestock');
export const merchantMarkup = (world) => BigInt(merchantBaseMarkup - merchantMarkupReduction * techLevel(world, 'merchantBargaining'));
export const appraisalLevel = (world) => techLevel(world, 'appraisal');
export const appraisalMultiplierBasisPoints = (world) => 10000 + appraisalPerLevel * appraisalLevel(world);
export const researchHourMs = 3_600_000;
const delegationAnchors = [[0, 6], [10, 12], [20, 24], [35, 48], [50, 72]];

function delegationTime(level) {
  const index = delegationAnchors.findIndex(([cap]) => cap >= level);
  const [upperLevel, upperHours] = delegationAnchors[index];
  const [lowerLevel, lowerHours] = delegationAnchors[Math.max(0, index - 1)];
  return upperLevel === lowerLevel ? upperHours * researchHourMs
    : lowerHours * researchHourMs +
      Math.floor((level - lowerLevel) * (upperHours - lowerHours) * researchHourMs / (upperLevel - lowerLevel));
}

export const delegationMilliseconds = (world) => delegationTime(techLevel(world, 'delegation'));
export const delegationHours = (world) => delegationMilliseconds(world) / researchHourMs;
export const basicResearchRatePercent = (world) => 100 + 4 * techLevel(world, 'basicResearchRate');
export const facilityYieldBasis = (world, kind) => 10000 + yieldPerLevel * techLevel(world, yieldKeys[kind]);

const processingKeys = { I: 'cropProcessing', IL: 'livestockProcessing', IF: 'fishProcessing', IM: 'miningProcessing' };

export function rate(world, id, atMs) {
  const item = catalog.items[id];
  if (!item) return 10000;
  const robotLevel = atMs === undefined ? 0 : managerPassiveLevel(world, 'robot');
  const localHour = robotLevel > 0 ? new Date(atMs).getHours() : NaN;
  const nightRate = localHour >= 22 || localHour < 6 ? 100 * robotLevel : 0;
  if (item.kind === 'C') return 10000 + cyclePerLevel * techLevel(world, 'cropCycle') + nightRate;
  if (item.kind === 'L') return 10000 + cyclePerLevel * techLevel(world, 'livestockCycle') +
    150 * managerPassiveLevel(world, 'livestock') + nightRate;
  if (item.kind === 'F') return 10000 + cyclePerLevel * techLevel(world, 'fishCycle') + nightRate;
  if (item.kind === 'M') return 10000 + cyclePerLevel * techLevel(world, 'miningCycle') +
    150 * managerPassiveLevel(world, 'mine') + nightRate;

  const processingKey = processingKeys[item.kind];
  if (processingKey) {
    return 10000 + stationSpeedPerLevel * techLevel(world, 'processorSpeed') +
      processingPerLevel * techLevel(world, processingKey) + nightRate;
  }

  const base = 10000 + stationSpeedPerLevel * techLevel(world, 'refinerySpeed');
  const crop = item.sources.includes('农业') ? techLevel(world, 'cropRefining') : 0;
  const livestock = item.sources.includes('畜牧') ? techLevel(world, 'livestockRefining') : 0;
  const fish = item.sources.includes('水产') ? techLevel(world, 'fishRefining') : 0;
  const mining = item.sources.includes('矿业') ? techLevel(world, 'miningRefining') : 0;
  // Four industry sources may coexist; keep the existing combined speed ceiling.
  return Math.min(25000, base + processingPerLevel * (crop + livestock + fish + mining)) + nightRate;
}

// Recipes unlock only through research draws; this reports prerequisite state for previews.
// `unlocked` is an optional Set built once from world.unlocked by callers that make many offers.
export function researchOffer(world, id, unlocked = null) {
  const isUnlocked = unlocked ? (key) => unlocked.has(key) : (key) => world.unlocked.includes(key);
  const node = catalog.research[id];
  if (!Object.hasOwn(catalog.research, id) || isUnlocked(id)) return null;
  const requires = node.requires.filter((required) => !isUnlocked(required));
  return { eligible: requires.length === 0, requires };
}

// Add the research manager's affinity bonus after the recipe note cap.
export function researchUnlockChanceBasisPoints(world) {
  return researchUnlockBaseBasisPoints +
    researchUnlockPerLevel * Math.min(techLevel(world, 'recipeDiscount'), recipeNoteMaxLevel) +
    30 * managerPassiveLevel(world, 'research');
}

// Each quality level above 1 adds 1% of the base price, rounded on the total.
const priceAtQuality = (base, level) => base + ((level - 1n) * base + 50n) / 100n;
const qualityLevel = (world, id) => BigInt(world.quality[id] ?? '1');

export function unitPrice(world, id) {
  const item = catalog.items[id];
  return Object.hasOwn(catalog.items, id) ? priceAtQuality(BigInt(item.price), qualityLevel(world, id)) : 0n;
}

// Cumulative effect of one tech at a given level; techOffer uses the same math for current/next.
export function techEffectAt(key, level) {
  if (!Object.hasOwn(techByKey, key)) return null;
  if (techByKey[key].lineKind) return { effectKey: key, unit: techByKey[key].unit, value: level };
  if (techByKey[key].stationSpeed) return { effectKey: key, unit: 'percent', value: level * stationSpeedPerLevel / 100 };
  if (key === 'delegation') return { effectKey: 'offlineLimit', unit: 'minutes', value: delegationTime(level) / 60000 };
  const [effectKey, initial, step, unit, divisor = 1] = effectDefinitions[key] ?? ['costDiscount', 0, discountPerLevel, 'percent', 100];
  return { effectKey, unit, value: (initial + level * step) / divisor };
}

export function techOffer(world, key) {
  if (!Object.hasOwn(techByKey, key)) return null;
  const definition = techByKey[key];
  const { maxLevel, prerequisiteLevel, lineKind } = definition;
  const level = techLevel(world, key);
  const requires = [];
  if (definition.prerequisite && techLevel(world, definition.prerequisite) < prerequisiteLevel) {
    requires.push({ tech: definition.prerequisite, level: prerequisiteLevel });
  }
  if (definition.item && !world.unlocked.includes(definition.item)) {
    requires.push({ item: definition.item });
  }
  if (['L', 'F', 'M'].includes(lineKind) && !world.unlocked.some((id) => catalog.items[id]?.kind === lineKind)) {
    requires.push({ kind: lineKind });
  }
  const maxed = level >= maxLevel;
  const cost = maxed ? 0n : definition.costs[level];
  const nextLevel = Math.min(maxLevel, level + 1);
  const { effectKey, unit, value: current } = techEffectAt(key, level);
  const effect = { effectKey, unit, current, next: techEffectAt(key, nextLevel).value };
  return { ...((lineKind || definition.stationSpeed) && { key, completedRuns: world.completedRuns, nextLevel }),
    level, maxLevel, maxed, cost, eligible: !maxed && requires.length === 0,
    affordable: !maxed && world.researchPoints >= cost, requires, effect };
}

export function upgradeTech(world, key, expectedOffer) {
  const offer = techOffer(world, key);
  if (!offer?.eligible || !offer.affordable) return false;
  const { lineKind } = techByKey[key];
  if ((offer.key || expectedOffer?.key) && ['completedRuns', 'key', 'level', 'nextLevel', 'cost']
    .some((field) => expectedOffer?.[field] !== offer[field])) return false;
  world.researchPoints -= offer.cost;
  world.tech[key] = offer.level + 1;
  if (lineKind) appendLines(world, lineKind);
  return true;
}
