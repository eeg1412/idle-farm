import test from 'node:test';
import assert from 'node:assert/strict';
import economyScale from '../src/content/economy-scale.json' with { type: 'json' };
import {
  appraisalMultiplierBasisPoints, facilityYieldBasis, researchOffer, researchUnlockChanceBasisPoints, techDefinitions,
  techTotalLevels, techOffer, unitPrice, upgradeTech,
} from '../src/game/advancement.ts';
import { drawQuality, qualityDrawOffer } from '../src/game/quality.ts';
import { objectives, settleTaskRewards, taskResearchPointRewards } from '../src/game/objectives.ts';
import { integerSquareRoot } from '../src/game/prestige-ledger.ts';
import { localCalendarDay } from '../src/game/market.ts';
import {
  advanceWorld, arrangeStation, assignFacility, buyFacility, buyStation, catalog, clearStation, facilityOffer, farmSaleOffer,
  forecastHourlyProduction, newWorld, sell, sellFarm, stationRequirements, stationUpgradeOffer, tradeOffer, updateWorldWallTime,
  synchronizeWorldCalendar, upgradeFacility, upgradeStation,
} from '../src/game/world.ts';

const coinScale = BigInt(economyScale.coinScale);
const wheatPrice = 30n * coinScale;
// Quality 2 adds 1% of the base price, rounded on the total.
const qualityTwoWheatPrice = wheatPrice + (wheatPrice + 50n) / 100n;
const pointCost = integerSquareRoot(1_000_000n ** 2n * coinScale);
const activityRoot = (value) => integerSquareRoot(49n * value);

function beginWheat() {
  const world = newWorld(0);
  for (const index of [0, 1]) assert.ok(assignFacility(world, 'C', index, 'C01'));
  return world;
}

function beginFlour() {
  const world = beginWheat();
  advanceWorld(world, 12_000);
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  advanceWorld(world, 26_000);
  assert.deepEqual(settleTaskRewards(world).ids, ['firstHarvest', 'firstFlour']);
  // The first flour pays for the opening research draw.
  assert.equal(world.basicResearchPoints, 100n);
  return world;
}

// Recipes unlock through research draws; these setups unlock a recipe whose prerequisites are met directly.
function unlockRecipe(world, id) {
  if (!researchOffer(world, id)?.eligible) return false;
  world.unlocked.push(id);
  return true;
}

// The firstSale task pays fixed basic research points (300 普通研发点) and never advanced research points (高级研发点).
test('the first warehouse sale grants task coins, capsules and 300 basic research points but no advanced research points', () => {
  const world = beginWheat();
  advanceWorld(world, 12_000);
  assert.equal(world.inventory.C01, 4n);
  assert.equal(world.productionValue, 4n * wheatPrice);
  settleTaskRewards(world);
  assert.equal(world.coins, 940n * coinScale);
  assert.equal(world.researchPoints, 0n);
  const quote = tradeOffer(world, 'C01', 25);
  assert.deepEqual([quote.count, quote.gain], [1n, wheatPrice]);
  assert.equal(sell(world, 'C01', 25, { ...quote, price: wheatPrice + 1n }), false);
  assert.deepEqual(settleTaskRewards(world).ids, []);
  assert.ok(sell(world, 'C01', 25, quote));
  assert.equal(world.researchPoints, 0n);
  const empty = { ids: [], coins: 0n, researchPoints: 0n, basicResearchPoints: 0n, shells: 0n, capsules: 0n };
  const task = { ...empty, ids: ['firstSale'], coins: 710n * coinScale, basicResearchPoints: 300n, capsules: 300n };
  assert.deepEqual(settleTaskRewards(world), { ...task, capsuleOverflow: 0n, task, achievement: empty });
  assert.equal(world.coins, 1_680n * coinScale);
  assert.equal(world.researchPoints, 0n);
  assert.equal(world.lifetimeProductionValue, 4n * wheatPrice);
  assert.equal(world.prestigeCredit, activityRoot(4n * wheatPrice) * 10_000n);
  assert.deepEqual(settleTaskRewards(world), { ...empty, capsuleOverflow: 0n, task: empty, achievement: empty });

  assert.equal(world.basicResearchPoints, 300n);
  assert.equal(qualityDrawOffer(world).affordable, true);
  const staleSale = tradeOffer(world, 'C01', 100);
  world.quality.C01 = '2';
  assert.equal(unitPrice(world, 'C01'), qualityTwoWheatPrice);
  assert.equal(world.facilities.C[0].batch.amount, '2');
  assert.equal(facilityOffer(world, 'C', 0).currentNextOutput, 2n);
  const afterQuality = structuredClone(world);
  assert.equal(sell(world, 'C01', 100, staleSale), false);
  assert.deepEqual(world, afterQuality);
  assert.equal(world.productionValue, 4n * wheatPrice);
  const latest = tradeOffer(world, 'C01', 100);
  assert.ok(sell(world, 'C01', 100, latest));
  assert.equal(world.stats.lifetimeRevenue, wheatPrice + 3n * qualityTwoWheatPrice);
  assert.equal(settleTaskRewards(world).researchPoints, 0n);
  assert.deepEqual(world.taskRewards, ['firstHarvest', 'firstSale']);
});

test('six draws are deterministic when submitted together and stale or unavailable quotes make no changes', () => {
  const world = newWorld(0, '0123456789abcdef0123456789abcdef');
  world.basicResearchPoints = 650n;
  // All opening recipes are known, even though the saved draw counter is zero.
  world.unlocked.push('P01', 'C02', 'I02', 'P02', 'L01', 'F01', 'M01', 'L02', 'IL01', 'IL02',
    'PL01', 'F02', 'IF01', 'IF02', 'PF01', 'M02', 'M03', 'IM01', 'IM03', 'PM05');
  world.quality = { C01: '7', I01: '3' };
  world.inventory = { C01: 5n, I01: 8n };
  const all = qualityDrawOffer(world, 'all');
  // The research manager is level 0, so no draw is doubled.
  assert.deepEqual(all, { mode: 'all', count: 6n, cost: 600n, sequence: 0n, unlockChanceBasisPoints: 1000,
    doubleChanceBasisPoints: 0, affordable: true });
  const before = structuredClone(world);
  for (const mode of [0n, -1n, 1, '3', 'C01']) {
    assert.equal(qualityDrawOffer(world, mode), null);
    assert.equal(drawQuality(world, mode), false);
  }
  assert.equal(drawQuality(world, 'all', { ...all, cost: 700n }), false);
  assert.deepEqual(world, before);
  const sequential = structuredClone(world);
  for (let step = 0; step < 6; step += 1) assert.ok(drawQuality(sequential));
  assert.equal(drawQuality(sequential, 'all', all), false);
  const result = drawQuality(world, 'all', all);
  assert.equal(result.count, 6n);
  assert.ok(Object.keys(result.gains).length > 0);
  assert.equal(Object.values(result.gains).reduce((sum, n) => sum + n, 0n) + BigInt(result.unlocked.length), 6n);
  assert.deepEqual(world, sequential);
  assert.deepEqual([world.basicResearchPoints, world.qualityDraws, world.coins, world.researchPoints],
    [50n, 6n, before.coins, before.researchPoints]);
  assert.deepEqual(world.inventory, before.inventory);
  assert.equal(drawQuality(world), false);
  assert.equal(qualityDrawOffer({ ...before, unlocked: [] }).affordable, false);
  assert.ok(settleTaskRewards(world).ids.includes('qualityCollection'));
  assert.equal(settleTaskRewards(world).ids.includes('qualityCollection'), false);
});

test('a facility-level upgrade applies only its multiplier to the current batch snapshot', () => {
  const world = newWorld(0);
  world.coins = 30_000_000n * coinScale;
  world.researchPoints = 200_000n;
  world.tech.cropYield = 12;
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  advanceWorld(world, 1_000);
  assert.ok(upgradeTech(world, 'cropYield'));
  world.quality.C01 = '2';
  const slot = world.facilities.C[0];
  const early = { id: 'C01', amount: '2', yieldBase: '2', facilityYieldBasis: 12_400, start: 0, end: 12_000 };
  assert.deepEqual(slot.batch, early);
  const quote = facilityOffer(world, 'C', 0);
  assert.deepEqual([quote.currentOutput, quote.output, quote.currentNextOutput, quote.nextOutput], [2n, 4n, 2n, 5n]);
  assert.ok(upgradeFacility(world, 'C', 0));
  assert.deepEqual(slot.batch, { ...early, amount: '4' });
  assert.ok(upgradeFacility(world, 'C', 0, 7n));
  assert.deepEqual(slot.batch, { ...early, amount: '24' });
  advanceWorld(world, early.end);
  assert.equal(world.stats.produced.C01, 24n);
  assert.equal(world.productionValue, 24n * qualityTwoWheatPrice);
  assert.equal(world.lifetimeProductionValue, 24n * qualityTwoWheatPrice);
  assert.deepEqual(slot.batch, { id: 'C01', amount: '25', yieldBase: '2', facilityYieldBasis: 12_600, start: 12_000, end: 24_000 });
  assert.deepEqual(slot.planting, { id: 'C01', start: 0, duration: 12_000 });
});

test('workshop upgrades affect the forecast and next batch while preserving the running batch', () => {
  const world = newWorld(0);
  world.coins = 1_000_000n * coinScale;
  world.researchPoints = 1_000n;
  world.inventory.C01 = 20n;
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  const original = { id: 'I01', amount: '12', start: 0, end: 14_000, inputs: { C01: 2n } };
  const slot = world.stations.I[0];
  assert.deepEqual(slot.batch, original);
  assert.ok(upgradeTech(world, 'processorSpeed', techOffer(world, 'processorSpeed')));
  world.quality.I01 = '2';
  const quote = stationUpgradeOffer(world, 'I', 0);
  assert.deepEqual([quote.currentOutput, quote.output, quote.durationMs], [12n, 24n, 13_726]);
  assert.ok(upgradeStation(world, 'I', 0));
  const duration = 13_726n;
  const hourly = (count) => (count * 360_000_000n + duration / 2n) / duration;
  assert.deepEqual(forecastHourlyProduction(world), [
    { id: 'I01', produced: hourly(24n), consumed: 0n, net: hourly(24n) },
    { id: 'C01', produced: 0n, consumed: hourly(4n), net: -hourly(4n) },
  ]);
  assert.deepEqual(stationRequirements(world, 'I01', 2n), [{ id: 'C01', owned: 18n, needed: 4n }]);
  assert.deepEqual(slot.batch, original);
  const canceled = structuredClone(world);
  assert.ok(clearStation(canceled, 'I', 0));
  assert.equal(canceled.inventory.C01, 20n);
  assert.equal(canceled.stations.I[0].batch, null);
  assert.equal(canceled.productionValue, 0n);
  advanceWorld(world, original.end);
  assert.equal(world.inventory.I01, 12n);
  assert.equal(world.inventory.C01, 14n);
  assert.deepEqual(slot.batch, { id: 'I01', amount: '24', start: 14_000, end: 27_726, inputs: { C01: 4n } });
});

test('starting resources fund bread, the first barn, and the first pond at the expected times', () => {
  const bread = beginFlour();
  assert.equal(bread.coins, 1_330n * coinScale);
  assert.equal(bread.inventory.I01, 12n);
  assert.equal(bread.inventory.C01, 4n);
  assert.ok(unlockRecipe(bread, 'P01'));
  assert.ok(arrangeStation(bread, 'P', 0, 'P01'));
  advanceWorld(bread, 56_999);
  assert.equal(bread.stats.produced.P01, undefined);
  advanceWorld(bread, 57_000);
  assert.equal(bread.stats.produced.P01, 1n);
  assert.deepEqual(settleTaskRewards(bread).ids, ['breadRecipe', 'firstBread']);

  for (const [kind, id, researchAt, collectionAt, receipt] of [
    ['L', 'L01', 26_000, 56_000, 'collectLivestock'],
    ['F', 'F01', 36_000, 78_000, 'collectFish'],
  ]) {
    const world = beginFlour();
    assert.ok(clearStation(world, 'I', 0));
    advanceWorld(world, researchAt);
    assert.ok(unlockRecipe(world, id));
    assert.ok(buyFacility(world, kind));
    assert.ok(assignFacility(world, kind, 0, id));
    advanceWorld(world, collectionAt - 1);
    assert.equal(world.stats.produced[id], undefined);
    advanceWorld(world, collectionAt);
    assert.equal(world.stats.produced[id], BigInt(catalog.items[id].output));
    assert.ok(settleTaskRewards(world).ids.includes(receipt));
  }
});

test('the first cross-sector product can be supplied from the starter farm within ten minutes', () => {
  const world = beginFlour();
  assert.ok(clearStation(world, 'I', 0));
  assert.ok(unlockRecipe(world, 'L01'));
  assert.ok(buyFacility(world, 'L'));
  assert.ok(assignFacility(world, 'L', 0, 'L01'));
  advanceWorld(world, 56_000);
  assert.ok(settleTaskRewards(world).ids.includes('collectLivestock'));
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  advanceWorld(world, 60_000);
  assert.ok(unlockRecipe(world, 'L02'));
  assert.ok(buyFacility(world, 'L'));
  assert.ok(assignFacility(world, 'L', 1, 'L02'));
  advanceWorld(world, 116_000);
  assert.ok(unlockRecipe(world, 'IL01'));
  assert.ok(buyStation(world, 'I'));
  assert.ok(arrangeStation(world, 'I', 1, 'IL01'));
  advanceWorld(world, 146_000);
  assert.ok(unlockRecipe(world, 'IL02'));
  advanceWorld(world, 212_000);
  assert.ok(settleTaskRewards(world).ids.includes('firstLivestockProcessing'));
  advanceWorld(world, 224_000);
  assert.equal(world.inventory.I01, 156n);
  assert.ok(arrangeStation(world, 'I', 0, 'IL02'));
  advanceWorld(world, 319_000);
  assert.ok(unlockRecipe(world, 'PD01'));
  assert.ok(arrangeStation(world, 'P', 0, 'PD01'));
  assert.deepEqual(world.stations.P[0].batch.inputs, { I01: 2n, IL01: 2n, IL02: 2n });
  advanceWorld(world, 550_000);
  assert.equal(world.stats.produced.PD01, 1n);
  assert.ok(settleTaskRewards(world).ids.includes('firstMixedProduct'));
  assert.ok(world.coins > 0n && Object.values(world.inventory).every((amount) => amount >= 0n));
});

test('6, 12, 24, 48 and 72-hour offline caps match repeated live ticks with wheat, flour and bread moving through the chain', () => {
  const start = beginFlour();
  assert.ok(unlockRecipe(start, 'P01'));
  assert.ok(arrangeStation(start, 'P', 0, 'P01'));
  for (const [level, hours] of [[0, 6], [10, 12], [20, 24], [35, 48], [50, 72]]) {
    const online = structuredClone(start);
    const offline = structuredClone(start);
    online.tech.delegation = offline.tech.delegation = level;
    const limit = hours * 3_600_000;
    const late = limit * 2;
    // Offline effective time runs on the wall clock from the anchor; the capped excess
    // produces nothing and the calendar catches up on return.
    for (let hour = 1; hour <= hours; hour += 1) {
      advanceWorld(online, online.clockMs + 3_600_000);
      online.wallAnchorMs = hour * 3_600_000;
      synchronizeWorldCalendar(online, online.wallAnchorMs);
    }
    online.wallAnchorMs = late;
    synchronizeWorldCalendar(online, late);
    assert.equal(updateWorldWallTime(offline, late), limit);
    assert.equal(offline.wallAnchorMs, late);
    assert.equal(updateWorldWallTime(offline, late), 0);
    assert.equal(offline.merchant.day, localCalendarDay(late));
    assert.deepEqual({ ...offline, market: null }, { ...online, market: null });
    // Offline time grants no basic research points; only the first-flour reward remains.
    assert.equal(offline.basicResearchPoints, start.basicResearchPoints);
    const produced = offline.stats.produced;
    const wheat = 4n * BigInt(Math.floor(offline.clockMs / 12_000));
    const flourBatches = BigInt(Math.floor((offline.clockMs - 12_000) / 14_000));
    const bread = BigInt(Math.floor((offline.clockMs - 26_000) / 31_000));
    assert.deepEqual(produced, { C01: wheat, I01: 12n * flourBatches, P01: bread });
    // Unlocking P01 consumes no stock, so the stock is the production balance alone.
    assert.equal(offline.inventory.C01, wheat - 2n * (flourBatches + 1n));
    assert.equal(offline.inventory.I01, 12n * flourBatches - 2n * (bread + 1n));
    assert.equal(offline.inventory.P01, bread);
  }
});

test('activity credits settle once at farm sale, keep their remainder and carry quality across runs', () => {
  const world = beginWheat();
  world.legacyGuideCompleted = true;
  advanceWorld(world, 7_200_000);
  const productionValue = 2_400n * wheatPrice;
  const credit = activityRoot(productionValue) * 10_000n;
  const remainder = credit - 18n * pointCost;
  assert.equal(world.lifetimeProductionValue, productionValue);
  assert.equal(world.prestigeCredit, credit);
  assert.equal(world.researchPoints, 0n);
  const offer = farmSaleOffer(world);
  assert.equal(offer.reward, 18n);
  assert.ok(sellFarm(world, offer));
  assert.equal(world.researchPoints, 18n);
  assert.equal(world.prestigeCredit, remainder);
  assert.equal(sellFarm(world, offer), false);
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(world.researchPoints, 18n);
  assert.equal(world.prestigeCredit, remainder);
  assert.equal(world.lifetimeProductionValue, productionValue);

  // Basic research points come only from order deliveries; fund two draws directly.
  assert.equal(world.basicResearchPoints, 0n);
  world.basicResearchPoints = 200n;
  assert.ok(drawQuality(world));
  const quality = { ...world.quality };
  assert.equal(world.basicResearchPoints, 100n);
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.deepEqual(world.quality, quality);
  assert.equal(world.qualityDraws, 1n);
  assert.equal(world.basicResearchPoints, 100n);
  assert.equal(world.researchPoints, 18n);
  assert.deepEqual(world.facilities.C, [
    { level: '1', recipe: null, batch: null },
    { level: '1', recipe: null, batch: null },
  ]);
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  assert.equal(world.facilities.C[0].batch.amount, '2');
});

test('later completions use the current price and appraisal without revaluing earlier contributions', () => {
  const world = newWorld(0);
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  const originalValue = 2n * wheatPrice;
  const originalCredit = activityRoot(originalValue) * 10_000n;
  advanceWorld(world, 12_000);
  assert.deepEqual([world.productionValue, world.lifetimeProductionValue, world.prestigeCredit], [originalValue, originalValue, originalCredit]);
  world.coins = 1_000n * coinScale;
  world.researchPoints = 51n;
  world.quality.C01 = '2';
  assert.ok(upgradeTech(world, 'appraisal'));
  assert.deepEqual([world.productionValue, world.lifetimeProductionValue, world.prestigeCredit], [originalValue, originalValue, originalCredit]);
  const creditAt = (value) => originalCredit + (activityRoot(value) - activityRoot(originalValue)) * 10_200n;
  advanceWorld(world, 24_000);
  const valueAt24 = originalValue + 2n * qualityTwoWheatPrice;
  assert.deepEqual([world.productionValue, world.lifetimeProductionValue, world.prestigeCredit], [valueAt24, valueAt24, creditAt(valueAt24)]);
  advanceWorld(world, 48_000);
  const valueAt48 = originalValue + 6n * qualityTwoWheatPrice;
  assert.deepEqual([world.productionValue, world.lifetimeProductionValue, world.prestigeCredit], [valueAt48, valueAt48, creditAt(valueAt48)]);
  assert.equal(world.researchPoints, 1n);
  assert.equal(farmSaleOffer(world).reward, 1n);
});

test('research quotes report prerequisites only and the recipe notes raise the unlock chance', () => {
  const world = newWorld(0);
  assert.deepEqual(researchOffer(world, 'P01'), { eligible: true, requires: [] });
  assert.deepEqual(researchOffer(world, 'C03'), { eligible: false, requires: ['C02'] });
  assert.equal(researchOffer(world, 'constructor'), null);
  assert.equal(researchOffer(world, 'C01'), null);
  assert.equal(researchUnlockChanceBasisPoints(world), 1000);
  world.tech.recipeDiscount = 15;
  assert.equal(researchUnlockChanceBasisPoints(world), 1300);
  // Each recipe-notes level adds 20 basis points; 75 levels reach 25%.
  world.tech.recipeDiscount = 40;
  assert.equal(researchUnlockChanceBasisPoints(world), 1800);
  world.tech.recipeDiscount = 75;
  assert.equal(researchUnlockChanceBasisPoints(world), 2500);
});

// Frozen cost curves of the 30 curved technologies. Levels 1 to 20 keep the former 50-level curve built from
// `frontBudget` and `baseCost`; from level 21 a `ratio` segment multiplies the previous level's cost by
// ratio / 10000 rounded down and a `flat` segment charges one price, each through its last level `through`.
// `anchors` lists single-level costs by level, `firstFifty` the sum of levels 1 to 50, `total` the full price.
const techSectors = ['crop', 'livestock', 'fish', 'mining'];
const sectorTechKeys = (suffix) => techSectors.map((sector) => sector + suffix);
const speedSegments = [{ through: 35, ratio: 11500n }, { through: 50, ratio: 12700n }];
const frozenTechCurves = [
  { keys: sectorTechKeys('Yield'), frontBudget: 420_000n, baseCost: 150n, maxLevel: 200,
    segments: [{ through: 50, ratio: 10700n }, { through: 200, ratio: 10160n }],
    anchors: { 20: 4_989n, 21: 5_338n, 30: 9_806n, 35: 13_750n, 50: 37_924n, 51: 38_530n, 100: 83_834n,
      150: 185_361n, 200: 409_888n },
    firstFifty: 539_751n, total: 24_163_963n },
  { keys: ['appraisal'], frontBudget: 250_000n, baseCost: 50n, maxLevel: 200,
    segments: [{ through: 50, ratio: 10800n }, { through: 200, ratio: 10180n }],
    anchors: { 20: 2_972n, 21: 3_209n, 35: 9_415n, 50: 29_852n, 51: 30_389n, 100: 72_800n, 150: 177_594n,
      200: 433_285n },
    firstFifty: 382_293n, total: 23_202_776n },
  { keys: sectorTechKeys('Processing'), frontBudget: 100_000n, baseCost: 25n, maxLevel: 50, segments: speedSegments,
    anchors: { 20: 1_189n, 21: 1_367n, 35: 9_656n, 36: 12_263n, 50: 348_165n }, total: 1_665_243n },
  { keys: sectorTechKeys('Refining'), frontBudget: 230_000n, baseCost: 25n, maxLevel: 50, segments: speedSegments,
    anchors: { 20: 2_736n, 21: 3_146n, 35: 22_237n, 36: 28_240n, 50: 801_831n }, total: 3_833_078n },
  { keys: sectorTechKeys('Cycle'), frontBudget: 230_000n, baseCost: 50n, maxLevel: 50, segments: speedSegments,
    anchors: { 20: 2_734n, 21: 3_144n, 35: 22_228n, 36: 28_229n, 50: 801_510n }, total: 3_832_971n },
  { keys: ['processorSpeed', 'refinerySpeed'], frontBudget: 320_000n, baseCost: 75n, maxLevel: 50, segments: speedSegments,
    anchors: { 1: 75n, 10: 453n, 20: 3_804n, 21: 4_374n, 35: 30_935n, 36: 39_287n, 50: 1_115_533n }, total: 5_334_940n },
  { keys: ['basicResearchRate', 'orderPremium'], frontBudget: 200_000n, baseCost: 25n, maxLevel: 50,
    segments: [{ through: 35, ratio: 11500n }, { through: 50, ratio: 12500n }],
    anchors: { 20: 2_379n, 21: 2_735n, 35: 19_336n, 36: 24_170n, 50: 549_531n }, total: 2_795_593n },
  { keys: [...sectorTechKeys('Buy'), ...sectorTechKeys('Upgrade')], frontBudget: 125_000n, baseCost: 25n, maxLevel: 50,
    segments: [{ through: 50, ratio: 11500n }],
    anchors: { 20: 1_486n, 21: 1_708n, 35: 12_062n, 50: 98_127n }, total: 750_658n },
  { keys: ['delegation'], frontBudget: 140_000n, baseCost: 50n, maxLevel: 50,
    segments: [{ through: 35, flat: 5_000n }, { through: 50, flat: 20_000n }],
    anchors: { 20: 1_663n, 21: 5_000n, 35: 5_000n, 36: 20_000n, 50: 20_000n }, total: 386_995n },
];
const frozenTechCurveByKey = Object.fromEntries(frozenTechCurves.flatMap((curve) => curve.keys.map((key) => [key, curve])));
const sumCosts = (values) => values.reduce((a, b) => a + b, 0n);

// The former 50-level curve, written out here independently of the game module: ten quadratic levels, then
// two 20-level arithmetic segments that spend a quarter and the rest of the remaining budget.
function formerTechCostCurve({ key, budget, baseCost }) {
  const costs = Array.from({ length: 10 }, (_, i) =>
    key === 'delegation' && i === 0 ? 15n : baseCost / 25n * BigInt(25 + 5 * i + i * i));
  const remainder = budget - sumCosts(costs);
  const middle = remainder / 4n;
  for (const quota of [middle, remainder - middle]) {
    const previous = costs.at(-1);
    const extra = quota - 20n * previous - 210n;
    const tail = extra % 210n;
    for (let i = 1n; i <= 20n; i += 1n) {
      costs.push(previous + i + i * (extra / 210n) + tail / 20n + (i > 20n - tail % 20n ? 1n : 0n));
    }
  }
  return costs;
}

function frozenTechCosts(curve, key) {
  const costs = formerTechCostCurve({ key, budget: curve.frontBudget, baseCost: curve.baseCost }).slice(0, 20);
  for (const { through, ratio, flat } of curve.segments) {
    while (costs.length < through) costs.push(flat ?? costs.at(-1) * ratio / 10000n);
  }
  return costs;
}

const lineKeys = ['cropLines', 'livestockLines', 'fishLines', 'miningLines', 'processorLines', 'refineryLines'];

test('per-technology costs use exact segment quotas, prerequisites and task scope', () => {
  const world = newWorld(0);
  world.researchPoints = 229_658_281n;
  assert.equal(techDefinitions.length, 45);
  for (const key of ['cropResearch', 'livestockResearch', 'fishResearch', 'miningResearch']) {
    assert.ok(!techDefinitions.some((definition) => definition.key === key), key);
  }
  assert.equal(techTotalLevels, 2_987);
  assert.equal(techOffer(world, 'qualityDiscount'), null);
  assert.equal(upgradeTech(world, 'fishQuality'), false);
  assert.equal(upgradeTech(world, 'livestockYield'), false);
  assert.equal(upgradeTech(world, 'fishYield'), false);
  assert.equal(upgradeTech(world, 'miningYield'), false);
  assert.equal(upgradeTech(world, 'livestockCycle'), false);
  assert.equal(upgradeTech(world, 'fishRefining'), false);
  assert.equal(upgradeTech(world, 'miningCycle'), false);
  assert.equal(upgradeTech(world, 'miningRefining'), false);
  assert.equal(researchOffer(world, 'P01').eligible, true);
  for (const id of ['C02', 'C05', 'P01', 'L01', 'L05', 'PL01', 'F01', 'F05', 'PF01', 'M01', 'M05', 'PM01']) world.unlocked.push(id);
  world.quality.C01 = '400';
  world.tech.livestockQuality = 50;
  assert.equal(objectives(world).achievements.find(({ id }) => id === 'techLevel1200').current, 0n);
  for (const key of ['cropYield', 'livestockYield', 'fishYield', 'miningYield']) {
    const offer = techOffer(world, key);
    assert.equal(offer.eligible, true);
    assert.equal(offer.cost, 150n);
    assert.deepEqual([offer.effect.current, offer.effect.next], [0, 2]);
  }
  for (const [key, prerequisite, item] of [
    ['cropCycle', 'cropYield', 'C05'], ['cropRefining', 'cropProcessing', 'P01'],
    ['livestockCycle', 'livestockYield', 'L05'], ['livestockRefining', 'livestockProcessing', 'PL01'],
    ['fishCycle', 'fishYield', 'F05'], ['fishRefining', 'fishProcessing', 'PF01'],
    ['miningCycle', 'miningYield', 'M05'], ['miningRefining', 'miningProcessing', 'PM01'],
  ]) {
    world.tech[prerequisite] = 19;
    assert.equal(techOffer(world, key).eligible, false);
    world.tech[prerequisite] = 20;
    assert.equal(techOffer(world, key).eligible, true);
    world.unlocked = world.unlocked.filter((id) => id !== item);
    assert.equal(techOffer(world, key).eligible, false);
    world.unlocked.push(item);
    delete world.tech[prerequisite];
  }
  const sum = (values) => values.reduce((a, b) => a + b, 0n);
  const fixedCosts = {
    marketForecast: [60n],
    marketManipulation: [50n, 450n, 2_500n],
    marketPromotion: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n, 3_400n],
    premiumSales: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n, 6_000n],
    merchantRestock: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n, 3_400n],
    merchantBargaining: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n, 6_000n],
    orderExpansion: [30n, 50n, 80n, 160n, 300n, 580n, 1_100n, 1_800n, 2_500n],
    orderNegotiation: [40n, 60n, 90n, 210n, 400n, 800n, 1_500n, 2_400n, 3_500n],
  };
  // The recipe notes repeat each step of the former 15-level manual curve five times: 75 levels, 200,000 points.
  const manualCosts = [25n, 64n, 181n, 376n, 649n, 1_000n, 1_429n, 1_936n, 2_521n, 3_184n, 3_925n, 4_744n,
    5_641n, 6_616n, 7_709n];
  assert.equal(sum(manualCosts), 40_000n);
  fixedCosts.recipeDiscount = manualCosts.flatMap((cost) => Array(5).fill(cost));
  assert.equal(fixedCosts.recipeDiscount.length, 75);
  assert.equal(sum(fixedCosts.recipeDiscount), 200_000n);
  assert.equal(techDefinitions.find(({ key }) => key === 'recipeDiscount').maxLevel, 75);
  for (const { key, maxLevel, budget, costs } of techDefinitions) {
    const curve = frozenTechCurveByKey[key];
    // `budget` is the full price of the technology.
    assert.equal(sum(costs), budget, key);
    // Recipe-notes prices repeat in runs of five and delegation charges one price per stretch from level 21;
    // every other curve rises strictly.
    for (let index = 1; index < costs.length; index += 1) {
      const flat = key === 'recipeDiscount' || (key === 'delegation' && index > 20);
      assert.ok(flat ? costs[index] >= costs[index - 1] : costs[index] > costs[index - 1], key + ' ' + (index + 1));
    }
    if (lineKeys.includes(key)) {
      assert.equal(maxLevel, 100, key);
      assert.equal(budget, 8_258_750n, key);
      assert.deepEqual(costs, Array.from({ length: 100 }, (_, i) => 500n + 25n * BigInt(i) ** 2n), key);
    } else if (curve) {
      assert.equal(maxLevel, curve.maxLevel, key);
      assert.equal(budget, curve.total, key);
      const firstTen = Array.from({ length: 10 }, (_, i) =>
        key === 'delegation' && i === 0 ? 15n : curve.baseCost / 25n * BigInt(25 + 5 * i + i * i));
      assert.deepEqual(costs.slice(0, 10), firstTen, key);
      // Levels 1 to 20 keep the former curve; later levels follow the segments of the technology's role.
      const former = formerTechCostCurve({ key, budget: curve.frontBudget, baseCost: curve.baseCost });
      assert.equal(sum(former), curve.frontBudget, key);
      assert.deepEqual(costs.slice(0, 20), former.slice(0, 20), key);
      assert.deepEqual(costs, frozenTechCosts(curve, key), key);
    } else {
      assert.ok(Object.hasOwn(fixedCosts, key), key);
      assert.deepEqual(costs, fixedCosts[key], key);
    }
    for (let level = 0; level < maxLevel; level += 1) {
      const before = world.researchPoints;
      assert.ok(upgradeTech(world, key, techOffer(world, key)), key);
      assert.equal(world.researchPoints, before - costs[level], key);
    }
    assert.equal(techOffer(world, key).maxed, true);
    assert.equal(upgradeTech(world, key, techOffer(world, key)), false);
  }
  assert.equal(world.researchPoints, 0n);
  const { guide, achievements } = objectives(world);
  assert.equal(guide.length, 17);
  // 33 original and 42 new achievements, plus one collection tier per 100 catalog items.
  const collectionTierCount = Math.floor(Object.keys(catalog.items).length / 100);
  assert.equal(achievements.length, 75 + collectionTierCount);
  assert.equal(achievements.filter(({ id }) => /^collection\d+$/.test(id)).length, collectionTierCount);
  if (collectionTierCount === 9) assert.equal(achievements.length, 84);
  assert.equal(achievements.some(({ id }) => id === 'itemCollection'), false);
  assert.equal(achievements.find(({ id }) => id === 'techLevel1200').current, 2_987n);
  assert.equal(achievements.find(({ id }) => id === 'techLevel1200').done, true);
  world.stats.sold = 1n;
  const afterSale = objectives(world).guide;
  assert.equal(afterSale.length, 45);
  assert.equal(afterSale.filter(({ branch }) => branch).length, 28);
  assert.deepEqual({ ...taskResearchPointRewards }, { collection200: 500n, runs5: 200n, delegationTech: 15n });
  assert.equal(Object.values(taskResearchPointRewards).reduce((total, amount) => total + amount, 0n), 715n);
});

test('category cost curves keep levels 1 to 20 and match the frozen anchors, totals and group sums', () => {
  const byKey = Object.fromEntries(techDefinitions.map((definition) => [definition.key, definition]));
  let curved = 0;
  for (const curve of frozenTechCurves) {
    for (const key of curve.keys) {
      const { costs, maxLevel } = byKey[key];
      curved += 1;
      assert.equal(maxLevel, curve.maxLevel, key);
      assert.equal(costs.length, curve.maxLevel, key);
      for (const [level, cost] of Object.entries(curve.anchors)) assert.equal(costs[level - 1], cost, key + ' ' + level);
      // Levels 1 to 20 cost the same as on the former 50-level curve.
      const former = formerTechCostCurve({ key, budget: curve.frontBudget, baseCost: curve.baseCost });
      assert.equal(former.length, 50, key);
      assert.equal(sumCosts(former), curve.frontBudget, key);
      assert.deepEqual(costs.slice(0, 20), former.slice(0, 20), key);
      if (curve.firstFifty !== undefined) assert.equal(sumCosts(costs.slice(0, 50)), curve.firstFifty, key);
      assert.equal(sumCosts(costs), curve.total, key);
    }
  }
  assert.equal(curved, 30);
  assert.equal(techDefinitions.filter(({ curve }) => curve === 'speed').length, 14);
  // Delegation charges 5,000 on each of levels 21 to 35 and 20,000 on each of levels 36 to 50.
  assert.deepEqual(byKey.delegation.costs.slice(20), [...Array(15).fill(5_000n), ...Array(15).fill(20_000n)]);
  // Recipe notes and the eight short technologies keep their fixed tables.
  assert.deepEqual([byKey.recipeDiscount.maxLevel, sumCosts(byKey.recipeDiscount.costs)], [75, 200_000n]);
  const original = techDefinitions.filter(({ key }) => !lineKeys.includes(key) && key !== 'refinerySpeed');
  assert.deepEqual(original.filter(({ key }) => !Object.hasOwn(frozenTechCurveByKey, key)).map(({ key, maxLevel }) => [key, maxLevel]), [
    ['recipeDiscount', 75], ['marketForecast', 1], ['marketManipulation', 3], ['marketPromotion', 10], ['premiumSales', 10],
    ['merchantRestock', 10], ['merchantBargaining', 10], ['orderExpansion', 9], ['orderNegotiation', 9],
  ]);

  assert.equal(original.length, 38);
  assert.equal(original.reduce((sum, { maxLevel }) => sum + maxLevel, 0), 2_337);
  assert.equal(sumCosts(original.flatMap(({ costs }) => costs)), 174_770_841n);
  for (const [source, keys] of Object.entries({
    料坊: ['processorSpeed', 'processorLines'], 工房: ['refinerySpeed', 'refineryLines'],
    农业: ['cropLines'], 畜牧: ['livestockLines'],
    水产: ['fishLines'], 矿业: ['miningLines'],
  })) {
    assert.deepEqual(techDefinitions.filter((item) => item.source === source).slice(-keys.length).map(({ key }) => key), keys);
  }
  const groups = {};
  for (const { source, maxLevel, costs } of techDefinitions) {
    groups[source] ??= { levels: 0, points: 0n };
    groups[source].levels += maxLevel;
    groups[source].points += sumCosts(costs);
  }
  // Each industry keeps its original 450 levels and adds 100 expansion levels.
  assert.deepEqual(groups, {
    通用: { levels: 375, points: 26_585_364n },
    农业: { levels: 550, points: 43_255_321n },
    畜牧: { levels: 550, points: 43_255_321n },
    水产: { levels: 550, points: 43_255_321n },
    矿业: { levels: 550, points: 43_255_321n },
    料坊: { levels: 150, points: 13_593_690n },
    工房: { levels: 150, points: 13_593_690n },
    市场: { levels: 24, points: 28_060n },
    行脚商: { levels: 20, points: 25_000n },
    订单: { levels: 68, points: 2_811_193n },
  });

  // Yield and appraisal keep 200 basis points per level and reach 5x at level 200.
  const world = newWorld(0);
  for (const [kind, key] of [['C', 'cropYield'], ['L', 'livestockYield'], ['F', 'fishYield'], ['M', 'miningYield']]) {
    world.tech[key] = 50;
    assert.equal(facilityYieldBasis(world, kind), 20_000, key);
    world.tech[key] = 200;
    assert.equal(facilityYieldBasis(world, kind), 50_000, key);
  }
  world.tech.appraisal = 200;
  assert.equal(appraisalMultiplierBasisPoints(world), 50_000);
});
