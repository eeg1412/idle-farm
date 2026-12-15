import test from 'node:test';
import assert from 'node:assert/strict';
import { accountRandom } from '../src/game/account-random.js';
import {
  purchasedTechLevels, researchHourMs as hour, researchUnlockChanceBasisPoints, techDefinitions, techOffer, unitPrice, upgradeTech,
} from '../src/game/advancement.js';
import {
  localCalendarDay, marketForecast, marketIsActive, marketRate, marketResetsRemaining, marketUnitPrice, resetMarket,
  synchronizeMarket,
} from '../src/game/market.js';
import { objectives, settleTaskRewards } from '../src/game/objectives.js';
import { resetProductionLines } from '../src/game/production-lines.js';
import { drawQuality } from '../src/game/quality.js';
import { qualityDrawTaskTargets } from '../src/game/quality-tasks.js';
import {
  advanceWorld, assignFacility, catalog, farmSaleOffer, newWorld, sellBatch, sellFarm, tradeOffer, updateWorldWallTime,
} from '../src/game/world.js';
import { decodeWorldRecord, encodeWorldRecord, initializeAccountSeed } from '../src/platform/world-save.js';

const seed = '0123456789abcdef0123456789abcdef';
const day = '2026-11-17';
const wall = new Date(2026, 10, 17, 12).getTime();

test('online and offline time grant no basic research points and farm sales keep the balance', () => {
  const world = newWorld(wall, seed);
  advanceWorld(world, hour);
  assert.equal(world.basicResearchPoints, 0n);
  world.basicResearchPoints = 7n;
  world.researchPoints = techOffer(world, 'basicResearchRate').cost;
  assert.ok(upgradeTech(world, 'basicResearchRate'));
  advanceWorld(world, 3 * hour);
  assert.equal(world.basicResearchPoints, 7n);
  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(world.basicResearchPoints, 7n);
  updateWorldWallTime(world, wall + 50 * hour);
  assert.equal(world.basicResearchPoints, 7n);
});

test('old records keep previous receipts and qualities while market and ordinary progress migrate from defaults', () => {
  const world = newWorld(wall, seed);
  world.quality.C01 = '400';
  world.researchPoints = 190n;
  world.tech = Object.fromEntries(techDefinitions.filter(({ lineKind, key }) => !lineKind && key !== 'refinerySpeed').slice(0, 21)
    .map(({ key, maxLevel }) => [key, Math.min(50, maxLevel)]));
  const completed = [...Object.keys(qualityDrawTaskTargets), 'techLevel1200'];
  world.taskRewards = completed;
  const old = encodeWorldRecord(world);
  for (const key of ['accountSeed', 'market', 'basicResearchPoints', 'qualityDraws']) {
    delete old[key];
  }

  const imported = decodeWorldRecord(old);
  assert.deepEqual([imported.quality, imported.researchPoints, imported.tech], [world.quality, world.researchPoints, world.tech]);
  assert.deepEqual([imported.basicResearchPoints, imported.qualityDraws, imported.accountSeed, imported.market],
    [0n, 0n, null, null]);
  imported.wallAnchorMs = wall + 2 * hour;
  assert.equal(updateWorldWallTime(imported, wall + 2 * hour), 0);
  assert.equal(imported.basicResearchPoints, 0n);
  const { achievements } = objectives(imported);
  for (const receipt of completed) {
    const goal = achievements.find(({ id }) => id === receipt);
    assert.deepEqual([goal.done, goal.rewarded, goal.current >= goal.required], [true, true, true], receipt);
  }
  assert.ok(settleTaskRewards(imported).ids.every((id) => !completed.includes(id)));
  const assigned = initializeAccountSeed(imported);
  assert.match(assigned, /^[a-f0-9]{32}$/);
  assert.equal(initializeAccountSeed(imported), assigned);
  assert.equal(decodeWorldRecord(encodeWorldRecord(imported)).accountSeed, assigned);
  for (const change of [
    { qualityDraws: 2 },
    { accountSeed: 'invalid' }, { tech: { marketManipulation: 4 } }, { tech: { marketForecast: 2 } },
    { market: { day: '2026-11-31', sequence: 0, used: 0, rates: null } },
  ]) assert.throws(() => decodeWorldRecord({ ...old, ...change }), { code: 'corrupt-transfer' });
});

test('full technology pays at 2987 only once and preserves an older receipt', () => {
  const fullTechId = 'techLevel1200';
  const world = newWorld(wall, seed);
  world.tech = Object.fromEntries(techDefinitions.map(({ key, maxLevel }) => [key, maxLevel]));
  world.tech.cropLines -= 1;
  resetProductionLines(world);
  assert.equal(purchasedTechLevels(world), 2_986);
  const offer = techOffer(world, 'cropLines');
  world.researchPoints = offer.cost;
  assert.ok(!settleTaskRewards(world).ids.includes(fullTechId));
  const before = world.coins;
  const claimed = structuredClone(world);
  claimed.taskRewards.push(fullTechId);
  assert.ok(upgradeTech(claimed, 'cropLines', offer));
  // The final line level also completes a separate achievement, even with an old full-tech receipt.
  assert.deepEqual(settleTaskRewards(claimed).ids, ['lineExpansion600']);
  assert.deepEqual(settleTaskRewards(claimed).ids, []);
  assert.equal(claimed.coins, before);
  assert.ok(upgradeTech(world, 'cropLines', offer));
  const achievement = { ids: [fullTechId, 'lineExpansion600'], coins: 18_000_000n, researchPoints: 0n,
    basicResearchPoints: 1_000n + 1_000n, capsules: 20_000n + 8_000n };
  assert.deepEqual(settleTaskRewards(world), { ...achievement, capsuleOverflow: 0n, achievement,
    task: { ids: [], coins: 0n, researchPoints: 0n, basicResearchPoints: 0n, capsules: 0n } });
  assert.equal(world.coins - before, 18_000_000n);
  assert.equal(settleTaskRewards(world).coins, 0n);

  delete world.tech.refinerySpeed;
  for (const { key, lineKind } of techDefinitions) if (lineKind) delete world.tech[key];
  resetProductionLines(world);
  const old = encodeWorldRecord(world);
  old.tech.workshopSpeed = old.tech.processorSpeed;
  delete old.tech.processorSpeed;
  const previous = decodeWorldRecord(old);
  assert.equal(purchasedTechLevels(previous), 2_337);
  assert.deepEqual(previous.facilities, world.facilities);
  assert.deepEqual(previous.stations, world.stations);
  assert.ok(previous.taskRewards.includes(fullTechId));
  assert.deepEqual(settleTaskRewards(previous).ids, []);
  old.tech = { ...old.tech };
  delete old.tech.merchantRestock;
  delete old.tech.merchantBargaining;
  delete old.tech.orderExpansion;
  delete old.tech.orderNegotiation;
  delete old.tech.orderPremium;
  old.coins = String(before + 6_900_000n);
  const imported = decodeWorldRecord(old);
  const goal = objectives(imported).achievements.find(({ id }) => id === fullTechId);
  assert.deepEqual([goal.done, goal.rewarded], [true, true]);
  assert.equal(settleTaskRewards(imported).coins, 0n);
  assert.equal(imported.coins, before + 6_900_000n);
});

test('quality selection has its own stream and ignores candidate unlock order', () => {
  const left = newWorld(wall, seed);
  left.basicResearchPoints = 300n;
  left.unlocked.push('P01', 'C02');
  left.quality = { C01: '6', I01: '3' };
  const right = structuredClone(left);
  right.unlocked.reverse();
  right.productionValue = 100_000n;
  right.tech.marketManipulation = 1;
  synchronizeMarket(right, day);
  assert.ok(resetMarket(right, day, 0));
  assert.deepEqual(drawQuality(left, 'all'), drawQuality(right, 'all'));
  assert.deepEqual(left.quality, right.quality);
});

test('a market snapshot uses three full random rounds and distinct uniformly sampled item slots', () => {
  const world = newWorld(wall, seed);
  world.productionValue = 100_000n;
  world.unlocked = Object.keys(catalog.items).slice(0, 100).reverse();
  synchronizeMarket(world, day);
  const sorted = [...world.unlocked].sort();
  const random = accountRandom(seed, 'market:' + day, 0);
  const picked = [];
  for (let i = 0; i < 10; i += 1) {
    const from = i + Number(random(BigInt(sorted.length - i)));
    [sorted[i], sorted[from]] = [sorted[from], sorted[i]];
    picked.push(sorted[i]);
  }
  const directions = picked.map(() => random(10_000n));
  const magnitudes = picked.map(() => {
    const ticket = Number(random(19n));
    return ticket === 0 ? 0 : (Math.floor((ticket - 1) / 2) + 1) * 10;
  });
  const expected = (threshold, scale) => Object.fromEntries(picked.map((id, i) => {
    const magnitude = magnitudes[i];
    if (magnitude === 0) return [id, 0];
    return [id, directions[i] < threshold ? Math.round(magnitude * scale / 90) : -magnitude];
  }));
  assert.deepEqual(world.market.rates, expected(5_000n, 90));
  assert.equal(new Set(Object.keys(world.market.rates)).size, 10);
  for (const [tech, threshold, scale] of [
    [{ marketPromotion: 10 }, 6_000n, 90],
    [{ premiumSales: 10 }, 5_000n, 200],
    [{ marketPromotion: 10, premiumSales: 10 }, 6_000n, 200],
  ]) {
    const modified = { ...world, market: null, tech };
    synchronizeMarket(modified, day);
    assert.deepEqual(modified.market.rates, expected(threshold, scale));
  }
  const interleaved = accountRandom(seed, 'market:' + day, 0);
  const oldOrder = [...world.unlocked].sort();
  const old = {};
  for (let i = 0; i < 10; i += 1) {
    const j = i + Number(interleaved(BigInt(oldOrder.length - i)));
    [oldOrder[i], oldOrder[j]] = [oldOrder[j], oldOrder[i]];
    const direction = interleaved(10_000n) < 5_000n ? 1 : -1;
    old[oldOrder[i]] = direction * Math.ceil(Number(interleaved(19n)) / 2) * 10 || 0;
  }
  assert.notDeepEqual(world.market.rates, old);
});

test('market upgrades preserve the first board through handover and affect only future boards', () => {
  const world = newWorld(wall, seed);
  world.unlocked = Object.keys(catalog.items);
  world.productionValue = 99_700n;
  world.tech = { marketForecast: 1, marketManipulation: 1, marketPromotion: 9, premiumSales: 9 };
  world.researchPoints = techOffer(world, 'marketPromotion').cost + techOffer(world, 'premiumSales').cost;
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  const fullyUpgraded = structuredClone(world);
  assert.ok(upgradeTech(fullyUpgraded, 'marketPromotion'));
  assert.ok(upgradeTech(fullyUpgraded, 'premiumSales'));
  const finishedAt = wall + 12_000;
  updateWorldWallTime(fullyUpgraded, finishedAt);

  // The action boundary advances and snapshots before mutating technology.
  updateWorldWallTime(world, finishedAt);
  assert.equal(world.productionValue, 100_000n);
  const first = world.market;
  assert.notDeepEqual(first.rates, fullyUpgraded.market.rates);
  assert.ok(upgradeTech(world, 'marketPromotion'));
  const prices = Object.keys(first.rates).map((id) => marketUnitPrice(world, id));
  const premiumCost = techOffer(world, 'premiumSales').cost;
  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(marketIsActive(world), false);
  assert.equal(world.market, first);
  assert.ok(world.researchPoints >= premiumCost);
  assert.ok(upgradeTech(world, 'premiumSales'));
  world.productionValue = 100_000n;
  synchronizeMarket(world, day);
  assert.equal(world.market, first);
  assert.deepEqual(Object.keys(first.rates).map((id) => marketUnitPrice(world, id)), prices);

  assert.ok(resetMarket(world, day, 0));
  assert.ok(resetMarket(fullyUpgraded, day, 0));
  assert.deepEqual(world.market, fullyUpgraded.market);
  const reset = world.market;
  const forecast = marketForecast(world);
  assert.equal(world.market, reset);
  assert.equal(marketResetsRemaining(world), 0);
  updateWorldWallTime(world, new Date(2026, 10, 18, 12).getTime());
  assert.deepEqual(world.market, { ...forecast, sequence: 0, used: 0 });
  assert.equal(marketResetsRemaining(world), 1);
});

test('market activates at the gate, keeps same-day resets through handover, previews the next day, and ignores day rollback', () => {
  const world = newWorld(wall, seed);
  world.productionValue = 99_999n;
  synchronizeMarket(world, day);
  assert.equal(marketIsActive(world), false);
  assert.equal(world.market.rates, null);
  world.productionValue = 99_700n;
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  assert.equal(updateWorldWallTime(world, wall + 12_000), 12_000);
  assert.equal(world.productionValue, 100_000n);
  assert.equal(marketIsActive(world), true);
  assert.equal(Object.keys(world.market.rates).length, 1);
  assert.equal(resetMarket(world), false);
  world.researchPoints = 500n;
  assert.ok(upgradeTech(world, 'marketManipulation'));
  assert.equal(marketResetsRemaining(world), 1);
  assert.ok(resetMarket(world, day, 0));
  assert.equal(marketResetsRemaining(world), 0);
  assert.ok(upgradeTech(world, 'marketManipulation'));
  assert.equal(resetMarket(world, day, 0), false);
  assert.ok(resetMarket(world, day, 1));
  const record = structuredClone(world.market);
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(world)).market, record);

  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(marketIsActive(world), false);
  assert.deepEqual(world.market, record);
  assert.equal(resetMarket(world), false);
  world.productionValue = 100_000n;
  synchronizeMarket(world, day);
  assert.deepEqual(world.market, record);
  world.tech.marketForecast = 1;
  const forecast = marketForecast(world);
  const nextWall = new Date(2026, 10, 18, 12).getTime();
  assert.equal(forecast.day, localCalendarDay(nextWall));
  updateWorldWallTime(world, nextWall);
  assert.deepEqual(world.market, { ...forecast, sequence: 0, used: 0 });
  assert.equal(marketResetsRemaining(world), 2);
  updateWorldWallTime(world, wall);
  assert.deepEqual(world.market, { ...forecast, sequence: 0, used: 0 });
});

test('market trade prices round each unit and invalidate an entire stale batch without contributing to T', () => {
  const world = newWorld(wall, seed);
  world.productionValue = 100_000n;
  world.quality.C01 = '2';
  world.inventory = { C01: 2n, I01: 2n };
  world.market = { day, sequence: 0, used: 0, rates: { C01: 0 } };
  const plain = tradeOffer(world, 'C01', 100);
  const flour = tradeOffer(world, 'I01', 100);
  assert.equal(marketRate(world, 'C01'), 0);
  assert.equal(plain.price, 152n);
  world.market = { ...world.market, rates: { C01: -90, I01: 90 } };
  const before = structuredClone(world);
  assert.equal(marketUnitPrice(world, 'C01'), 15n);
  assert.equal(marketUnitPrice(world, 'I01'), (unitPrice(world, 'I01') * 190n + 50n) / 100n);
  const quotes = [plain, flour].map((expectedQuote) => ({ id: expectedQuote.id, percent: 100, expectedQuote }));
  assert.equal(sellBatch(world, quotes), false);
  assert.deepEqual(world, before);
  const current = quotes.map(({ id, percent }) => ({ id, percent, expectedQuote: tradeOffer(world, id, percent) }));
  assert.ok(sellBatch(world, current));
  const actual = current.reduce((sum, { expectedQuote }) => sum + expectedQuote.gain, 0n);
  assert.deepEqual([world.stats.revenue, world.stats.lifetimeRevenue], [actual, actual]);
  assert.deepEqual([world.productionValue, world.lifetimeProductionValue, world.prestigeCredit],
    [before.productionValue, before.lifetimeProductionValue, before.prestigeCredit]);
  // The first-shipment task pays coins only.
  assert.equal(settleTaskRewards(world).researchPoints, 0n);
});

test('old records merge the five research manuals into the recipe notes and refund the price difference', () => {
  const sum = (values) => values.reduce((a, b) => a + b, 0n);
  // Former 15-level manual curve; the recipe notes repeat each step five times for 75 levels.
  const manualCosts = [25n, 64n, 181n, 376n, 649n, 1_000n, 1_429n, 1_936n, 2_521n, 3_184n, 3_925n, 4_744n,
    5_641n, 6_616n, 7_709n];
  const notesCosts = manualCosts.flatMap((cost) => Array(5).fill(cost));
  const world = newWorld(wall, seed);
  assert.equal(world.researchManualsMerged, true);
  world.researchPoints = 10n;
  world.tech = { appraisal: 30 };
  const old = encodeWorldRecord(world);
  delete old.researchManualsMerged;
  old.tech = { ...old.tech, recipeDiscount: 20, cropResearch: 15, livestockResearch: 3, miningResearch: 50 };
  const imported = decodeWorldRecord(old);
  // Levels 20 and 50 first fold back to 15 at the old 50-level prices:
  // old levels 16-20 cost 954 + 1,087 + 1,220 + 1,353 + 1,486 = 6,100; old levels 16-50 cost 125,000 - 3,535 = 121,465.
  // Then S = 15 + 15 + 3 + 15 = 48 merges into the recipe notes.
  assert.deepEqual(imported.tech, { appraisal: 30, recipeDiscount: 48 });
  assert.equal(imported.researchManualsMerged, true);
  // paid = 3 × 40,000 + (25 + 64 + 181) = 120,270; cost = 5 × 8,181 + 3 × 3,184 = 50,457; refund 69,813.
  const paid = 3n * sum(manualCosts) + sum(manualCosts.slice(0, 3));
  const cost = sum(notesCosts.slice(0, 48));
  assert.deepEqual([paid, cost], [120_270n, 50_457n]);
  assert.equal(imported.researchPoints, 10n + 6_100n + 121_465n + (paid - cost));
  assert.equal(imported.researchPoints, 197_388n);
  // The unlock chance is the same before and after the merge: 1000 + 20 × 48.
  assert.equal(researchUnlockChanceBasisPoints(imported), 1960);
  // Reading the same old record again gives the same result; saving keeps the receipt and the merged level.
  assert.equal(decodeWorldRecord(old).researchPoints, 197_388n);
  const resaved = decodeWorldRecord(encodeWorldRecord(imported));
  assert.deepEqual([resaved.tech, resaved.researchPoints, resaved.researchManualsMerged],
    [{ appraisal: 30, recipeDiscount: 48 }, 197_388n, true]);
  assert.deepEqual(techOffer(world, 'recipeDiscount').effect,
    { effectKey: 'unlockChance', unit: 'percent', current: 0, next: 0.2 });
});

test('records with the merged-manual receipt load recipe notes above 15 unchanged and reject deleted manuals', () => {
  const world = newWorld(wall, seed);
  world.researchPoints = 10n;
  world.tech = { recipeDiscount: 40, appraisal: 30 };
  const record = encodeWorldRecord(world);
  assert.equal(record.researchManualsMerged, true);
  const loaded = decodeWorldRecord(record);
  assert.deepEqual([loaded.tech, loaded.researchPoints], [{ recipeDiscount: 40, appraisal: 30 }, 10n]);
  assert.equal(researchUnlockChanceBasisPoints(loaded), 1000 + 20 * 40);
  assert.equal(techOffer(loaded, 'recipeDiscount').effect.current, 8);
  for (const tech of [
    { recipeDiscount: 40, cropResearch: 1 }, { livestockResearch: 15 }, { fishResearch: 3 }, { miningResearch: 15 },
    { recipeDiscount: 76 },
  ]) assert.throws(() => decodeWorldRecord({ ...record, tech }), { code: 'corrupt-transfer' });
  assert.throws(() => decodeWorldRecord({ ...record, researchManualsMerged: false }), { code: 'corrupt-transfer' });
});

test('records from before research draws get 500 basic research points once and new farms get none', () => {
  const world = newWorld(wall, seed);
  world.basicResearchPoints = 30n;
  assert.equal(world.researchDrawGrant, true);
  const current = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual([current.basicResearchPoints, current.researchDrawGrant], [30n, true]);
  const old = encodeWorldRecord(world);
  delete old.researchDrawGrant;
  const imported = decodeWorldRecord(old);
  assert.deepEqual([imported.basicResearchPoints, imported.researchDrawGrant], [530n, true]);
  // Reading the same old record again gives the same result; saving keeps the receipt.
  assert.equal(decodeWorldRecord(old).basicResearchPoints, 530n);
  assert.equal(decodeWorldRecord(encodeWorldRecord(imported)).basicResearchPoints, 530n);
  imported.legacyGuideCompleted = true;
  assert.ok(sellFarm(imported, farmSaleOffer(imported)));
  assert.equal(decodeWorldRecord(encodeWorldRecord(imported)).basicResearchPoints, 530n);
  assert.throws(() => decodeWorldRecord({ ...old, researchDrawGrant: false }), { code: 'corrupt-transfer' });
});
