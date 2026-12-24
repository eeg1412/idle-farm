import assert from 'node:assert/strict';
import test from 'node:test';
import { managerPassiveSummary, switchManagerAppearance } from '../src/game/managers.ts';
import { discount } from '../src/game/advancement.ts';
import { coinScale } from '../src/game/coin-scale.ts';
import { decorationPrices, decorationQuote, decorationUnitPrice } from '../src/game/decoration-economy.ts';
import { layoutOf, placeBrick, placeDecoration, plots } from '../src/game/harbor.ts';
import { managerAffinityLevel, managerAffinityThreshold, managerRewardLevelCap } from '../src/game/manager-affinity.ts';
import {
  buyFacility, buyStation, facilityOffer, farmSaleOffer, newWorld, sellFarm, stationOffer, stationUpgradeOffer,
} from '../src/game/world.ts';

const facilityBuyBase = 600n * coinScale;
const facilityGrowth = 5n;
const facilityConfigs = [
  { kind: 'C', buyKey: 'cropBuy', upgradeKey: 'cropUpgrade', unlock: null },
  { kind: 'L', buyKey: 'livestockBuy', upgradeKey: 'livestockUpgrade', unlock: 'L01' },
  { kind: 'F', buyKey: 'fishBuy', upgradeKey: 'fishUpgrade', unlock: 'F01' },
  { kind: 'M', buyKey: 'miningBuy', upgradeKey: 'miningUpgrade', unlock: 'M01' },
];
const stationConfigs = [
  { kind: 'I', base: 750n * coinScale },
  { kind: 'P', base: 950n * coinScale },
];
const stationGrowth = 25n;

const decorTiers = [
  ['path', 100n],
  ['garden', 150n],
  ['cherry', 200n],
  ['bench', 300n],
  ['trellis', 500n],
  ['fountain', 800n],
  ['farmField', 1000n],
];

const ceilDiv = (value, divisor) => (value + divisor - 1n) / divisor;
const max1 = (value) => (value > 0n ? value : 1n);

function setConstructionLevel(world, level) {
  world.managers.roles.construction.affinity = managerAffinityThreshold(level);
}

function expectedDiscountedBp(base, totalDiscountBp) {
  return max1(ceilDiv(base * BigInt(10000 - totalDiscountBp), 10000n));
}

function expectedPercentDiscount(base, affinityLevel) {
  const effective = Math.min(affinityLevel, managerRewardLevelCap);
  return max1(ceilDiv(base * BigInt(100 - effective), 100n));
}

function freePlots(world, count) {
  const taken = new Set([...layoutOf(world), ...world.decorations].map(({ x, z }) => `${x},${z}`));
  const result = plots.filter(({ x, z }) => !taken.has(`${x},${z}`)).slice(0, count);
  assert.equal(result.length, count);
  return result;
}

const placeDecor = (world, kind, plot, cost, target = null, turn = 0) =>
  placeDecoration(world, kind, plot.x, plot.z, turn, null, null, undefined, { cost, target });

test('managerPassiveSummary reports construction discount levels and caps level 15 at level 10', () => {
  const world = newWorld(0);
  for (const level of [0, 1, 5, 10, 15]) {
    setConstructionLevel(world, level);
    assert.equal(managerAffinityLevel(world.managers.roles.construction.affinity), level);
    const effective = Math.min(level, managerRewardLevelCap);
    const expectedNext = effective < managerRewardLevelCap
      ? { lineDiscountPercent: effective + 1, decorDiscountPercent: effective + 1 }
      : null;
    assert.deepEqual(managerPassiveSummary(world, 'construction'), {
      level: effective,
      current: { lineDiscountPercent: effective, decorDiscountPercent: effective },
      next: expectedNext,
    });
  }
  setConstructionLevel(world, 15);
  assert.equal(managerPassiveSummary(world, 'construction').level, 10);
  assert.equal(managerPassiveSummary(world, 'construction').next, null);
});

test('facility purchase discounts add linearly with buy tech across all four kinds while upgrades are unaffected', () => {
  for (const { kind, buyKey, upgradeKey, unlock } of facilityConfigs) {
    for (const techLevel of [0, 25, 50]) {
      for (const affinityLevel of [0, 1, 10, 15]) {
        const world = newWorld(0);
        if (unlock) world.unlocked.push(unlock);
        world.tech[buyKey] = techLevel;
        setConstructionLevel(world, affinityLevel);

        const techBp = discount(world, buyKey);
        const effective = Math.min(affinityLevel, managerRewardLevelCap);
        const firstBase = facilityBuyBase;
        const expectedFirst = expectedDiscountedBp(firstBase, techBp + 100 * effective);
        const offer = facilityOffer(world, kind);
        assert.equal(offer.cost, expectedFirst, `${kind} tech=${techLevel} aff=${affinityLevel}`);

        if (affinityLevel === 0) {
          assert.equal(offer.cost, ceilDiv(firstBase * BigInt(10000 - techBp), 10000n));
        }
        if (techLevel === 50 && effective === 10) {
          assert.equal(offer.cost, ceilDiv(firstBase * 4000n, 10000n));
        }

        // Verify the same additive discount on the second purchased line (growth factor 5).
        world.coins = offer.cost;
        assert.equal(buyFacility(world, kind), true);
        const secondBase = facilityBuyBase * facilityGrowth;
        const expectedSecond = expectedDiscountedBp(secondBase, techBp + 100 * effective);
        assert.equal(facilityOffer(world, kind).cost, expectedSecond);
      }
    }

    // Facility upgrades must ignore construction affinity regardless of upgrade discount tech.
    for (const upgradeTechLevel of [0, 25]) {
      const world = newWorld(0);
      if (unlock) {
        world.unlocked.push(unlock);
        world.coins = facilityOffer(world, kind).cost;
        assert.equal(buyFacility(world, kind), true);
      }
      world.tech[upgradeKey] = upgradeTechLevel;
      setConstructionLevel(world, 0);
      const baseStep1 = facilityOffer(world, kind, 0, 1n).cost;
      const baseStep5 = facilityOffer(world, kind, 0, 5n).cost;
      for (const affinityLevel of [1, 10, 15]) {
        setConstructionLevel(world, affinityLevel);
        assert.equal(facilityOffer(world, kind, 0, 1n).cost, baseStep1);
        assert.equal(facilityOffer(world, kind, 0, 5n).cost, baseStep5);
      }
    }
  }
});

test('station purchase discounts apply to I and P while station upgrades are unaffected', () => {
  for (const { kind, base } of stationConfigs) {
    for (const affinityLevel of [0, 1, 10, 15]) {
      const world = newWorld(0);
      setConstructionLevel(world, affinityLevel);
      const expectedFirst = expectedPercentDiscount(base, affinityLevel);
      const offer = stationOffer(world, kind);
      assert.equal(offer.cost, expectedFirst, `${kind} aff=${affinityLevel}`);
      if (affinityLevel === 0) assert.equal(offer.cost, base);
      if (affinityLevel >= 10) assert.equal(offer.cost, ceilDiv(base * 90n, 100n));

      world.coins = offer.cost;
      assert.equal(buyStation(world, kind), true);
      const secondBase = base * stationGrowth;
      assert.equal(stationOffer(world, kind).cost, expectedPercentDiscount(secondBase, affinityLevel));
    }

    const world = newWorld(0);
    setConstructionLevel(world, 0);
    const baseStep1 = stationUpgradeOffer(world, kind, 0, 1n).cost;
    const baseStep5 = stationUpgradeOffer(world, kind, 0, 5n).cost;
    for (const affinityLevel of [1, 10, 15]) {
      setConstructionLevel(world, affinityLevel);
      assert.equal(stationUpgradeOffer(world, kind, 0, 1n).cost, baseStep1);
      assert.equal(stationUpgradeOffer(world, kind, 0, 5n).cost, baseStep5);
    }
  }
});

test('buyFacility, buyStation and placeBrick charge discounted costs and reject stale original prices', () => {
  // buyFacility deducts exact discounted cost and rejects 1 coin short.
  for (const { kind, buyKey, unlock } of facilityConfigs) {
    const world = newWorld(0);
    if (unlock) world.unlocked.push(unlock);
    world.tech[buyKey] = 20;
    setConstructionLevel(world, 7);
    const { cost } = facilityOffer(world, kind);
    world.coins = cost - 1n;
    const shortSnapshot = structuredClone(world);
    assert.equal(buyFacility(world, kind), false);
    assert.deepEqual(world, shortSnapshot);

    const extra = 123n;
    world.coins = cost + extra;
    assert.equal(buyFacility(world, kind), true);
    assert.equal(world.coins, extra);
  }

  // buyStation deducts exact discounted cost and rejects 1 coin short.
  for (const { kind } of stationConfigs) {
    const world = newWorld(0);
    setConstructionLevel(world, 9);
    const { cost } = stationOffer(world, kind);
    world.coins = cost - 1n;
    const shortSnapshot = structuredClone(world);
    assert.equal(buyStation(world, kind), false);
    assert.deepEqual(world, shortSnapshot);

    const extra = 45n;
    world.coins = cost + extra;
    assert.equal(buyStation(world, kind), true);
    assert.equal(world.coins, extra);
  }

  // placeBrick rejects stale undiscounted expectedCost without deducting coins, then accepts discounted cost.
  const world = newWorld(0);
  world.unlocked.push('L01');
  world.tech.cropBuy = 30;
  const targets = [
    { kind: 'C', isStation: false },
    { kind: 'L', isStation: false },
    { kind: 'I', isStation: true },
    { kind: 'P', isStation: true },
  ];
  const plotsToUse = freePlots(world, targets.length);

  targets.forEach(({ kind, isStation }, i) => {
    setConstructionLevel(world, 0);
    const originalCost = (isStation ? stationOffer : facilityOffer)(world, kind).cost;
    setConstructionLevel(world, 10);
    const quote = (isStation ? stationOffer : facilityOffer)(world, kind);
    assert.ok(quote.cost < originalCost);

    world.coins = originalCost;
    const before = structuredClone(world);
    const { x, z } = plotsToUse[i];
    assert.equal(placeBrick(world, kind, -1, x, z, i % 4, null, originalCost), false);
    assert.deepEqual(world, before);

    assert.equal(placeBrick(world, kind, -1, x, z, i % 4, null, quote.cost), true);
    assert.equal(world.coins, originalCost - quote.cost);
    assert.ok(layoutOf(world).some((brick) => brick.kind === kind && brick.index === quote.count &&
      brick.x === x && brick.z === z && brick.turn === i % 4));
  });
});

test('decoration discounts preserve decorationPrices, match all seven tiers and 150-shell progression, and keep reuse free', () => {
  const world = newWorld(0);
  const originalPrices = Object.fromEntries(decorTiers.map(([kind]) => [kind, decorationPrices[kind]]));
  assert.deepEqual(originalPrices, Object.fromEntries(decorTiers));

  // Verify all 7 price tiers at levels 0, 1, 10 and 15.
  for (const affinityLevel of [0, 1, 10, 15]) {
    setConstructionLevel(world, affinityLevel);
    for (const [kind, basePrice] of decorTiers) {
      assert.equal(decorationPrices[kind], basePrice);
      const expected = expectedPercentDiscount(basePrice, affinityLevel);
      assert.equal(decorationUnitPrice(world, kind), expected, `${kind} aff=${affinityLevel}`);
      assert.deepEqual(decorationQuote(world, kind), { stock: 0n, cost: expected }, `${kind} aff=${affinityLevel}`);
    }
  }

  // Verify exact level-by-level rounding for 150-shell decorations across levels 0..10.
  const expected150 = [150n, 149n, 147n, 146n, 144n, 143n, 141n, 140n, 138n, 137n, 135n];
  for (let level = 0; level <= 10; level += 1) {
    setConstructionLevel(world, level);
    assert.equal(decorationUnitPrice(world, 'garden'), expected150[level], `garden level=${level}`);
    assert.deepEqual(decorationQuote(world, 'garden'), { stock: 0n, cost: expected150[level] });
  }

  // Verify placeDecoration charges discounted shells, rejects stale expected.cost, and keeps stock/reuse/move/retrieve free.
  const [a, b, c] = freePlots(world, 3);
  setConstructionLevel(world, 10);
  const discountedGarden = 135n;
  const discountedFountain = 720n;
  assert.equal(decorationUnitPrice(world, 'garden'), discountedGarden);
  assert.equal(decorationUnitPrice(world, 'fountain'), discountedFountain);

  // Stale original price rejected even when player has enough shells.
  world.decorationShells = 150n;
  const beforeStale = structuredClone(world);
  assert.equal(placeDecor(world, 'garden', a, 150n), false);
  assert.deepEqual(world, beforeStale);

  // One shell short of discounted price is also rejected.
  world.decorationShells = discountedGarden - 1n;
  const beforeShort = structuredClone(world);
  assert.equal(placeDecor(world, 'garden', a, discountedGarden), false);
  assert.deepEqual(world, beforeShort);

  // Exact discounted purchase succeeds.
  world.decorationShells = 150n;
  const ownedBefore = world.decorationOwned.garden ?? 0n;
  assert.equal(placeDecor(world, 'garden', a, discountedGarden), true);
  assert.equal(world.decorationShells, 15n);
  assert.equal(world.decorationOwned.garden, ownedBefore + 1n);

  // Same-plot same-kind reuse (in-place rotation) quotes and costs 0n.
  const placed = world.decorations.at(-1);
  assert.deepEqual(decorationQuote(world, 'garden', placed), { stock: 0n, cost: 0n });
  assert.equal(placeDecor(world, 'garden', a, 0n, placed, 1), true);
  assert.equal(world.decorationShells, 15n);

  // Moving to another plot costs 0n.
  const rotated = world.decorations.find((d) => d.x === a.x && d.z === a.z);
  assert.equal(placeDecoration(world, 'garden', b.x, b.z, 2, rotated, null, undefined, { cost: 0n, target: null }), true);
  assert.equal(world.decorationShells, 15n);

  // Retrieving returns to stock for 0n, and placing from stock quotes and costs 0n.
  const moved = world.decorations.find((d) => d.x === b.x && d.z === b.z);
  assert.equal(placeDecoration(world, null, b.x, b.z, 0, moved, null, undefined, { cost: 0n, target: moved }), true);
  assert.equal(world.decorationShells, 15n);
  assert.deepEqual(decorationQuote(world, 'garden'), { stock: 1n, cost: 0n });
  assert.equal(placeDecor(world, 'garden', c, 0n), true);
  assert.equal(world.decorationShells, 15n);

  // Replacing with a different decoration rejects stale original price and charges discounted price.
  const onC = world.decorations.find((d) => d.x === c.x && d.z === c.z);
  assert.deepEqual(decorationQuote(world, 'fountain', onC), { stock: 0n, cost: discountedFountain });
  world.decorationShells = 800n;
  const beforeReplace = structuredClone(world);
  assert.equal(placeDecor(world, 'fountain', c, 800n, onC), false);
  assert.deepEqual(world, beforeReplace);
  assert.equal(placeDecor(world, 'fountain', c, discountedFountain, onC), true);
  assert.equal(world.decorationShells, 80n);
  assert.deepEqual(decorationQuote(world, 'garden'), { stock: 1n, cost: 0n });
});

test('construction passive persists across sellFarm and is invariant to switching manager appearance', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.unlocked.push('L01', 'F01', 'M01');
  world.tech.cropBuy = 20;
  setConstructionLevel(world, 7);

  const snapshotQuotes = (w) => ({
    summary: managerPassiveSummary(w, 'construction'),
    facilities: Object.fromEntries(facilityConfigs.map(({ kind }) => [kind, facilityOffer(w, kind).cost])),
    stations: Object.fromEntries(stationConfigs.map(({ kind }) => [kind, stationOffer(w, kind).cost])),
    decorUnit: Object.fromEntries(decorTiers.map(([kind]) => [kind, decorationUnitPrice(w, kind)])),
    decorQuote: Object.fromEntries(decorTiers.map(([kind]) => [kind, decorationQuote(w, kind).cost])),
  });

  const beforeSale = snapshotQuotes(world);
  assert.equal(beforeSale.summary.level, 7);
  assert.equal(beforeSale.decorUnit.garden, 140n);
  assert.equal(beforeSale.facilities.C, expectedDiscountedBp(facilityBuyBase, 2000 + 700));
  assert.equal(beforeSale.stations.I, expectedPercentDiscount(750n * coinScale, 7));

  // Prestige via sellFarm keeps the construction affinity and all discounted quotes.
  assert.equal(sellFarm(world, farmSaleOffer(world)), true);
  const afterSale = snapshotQuotes(world);
  assert.deepEqual(afterSale, beforeSale);

  // Purchases after sellFarm still deduct the discounted amounts.
  world.coins = afterSale.facilities.C;
  assert.equal(buyFacility(world, 'C'), true);
  assert.equal(world.coins, 0n);

  world.coins = afterSale.stations.P;
  assert.equal(buyStation(world, 'P'), true);
  assert.equal(world.coins, 0n);

  const [plot] = freePlots(world, 1);
  world.decorationShells = afterSale.decorUnit.garden;
  assert.equal(placeDecor(world, 'garden', plot, afterSale.decorUnit.garden), true);
  assert.equal(world.decorationShells, 0n);

  // Switching appearance between female and male does not alter passive summary or any discounted quote.
  const beforeSwitch = snapshotQuotes(world);
  assert.equal(switchManagerAppearance(world, 'construction'), 'male');
  assert.deepEqual(snapshotQuotes(world), beforeSwitch);
  assert.equal(switchManagerAppearance(world, 'construction'), 'female');
  assert.deepEqual(snapshotQuotes(world), beforeSwitch);
});

test('house purchase scaling doubles per owned copy before applying construction passive discount', () => {
  const houseTiers = [
    ['studioCabin', 1000n],
    ['villa', 50000n],
    ['villaLuxury', 100000n],
    ['villaPalace', 200000n],
  ];

  // Verify scaled prices with construction discount across all 4 house kinds, owned counts 0..2, and affinity levels.
  for (const [kind, base] of houseTiers) {
    for (const owned of [0n, 1n, 2n]) {
      const scaled = base * (1n << owned);
      for (const affinityLevel of [0, 1, 7, 10, 15]) {
        const world = newWorld(0);
        if (owned > 0n) world.decorationOwned[kind] = owned;
        setConstructionLevel(world, affinityLevel);
        assert.equal(decorationPrices[kind], base);
        const expected = expectedPercentDiscount(scaled, affinityLevel);
        assert.equal(decorationUnitPrice(world, kind), expected, `${kind} owned=${owned} aff=${affinityLevel}`);
        assert.deepEqual(
          decorationQuote(world, kind, null, { [kind]: owned }),
          { stock: 0n, cost: expected },
          `${kind} owned=${owned} aff=${affinityLevel}`,
        );
      }
    }
  }

  // End-to-end placement charges scaled discounted shells, rejects stale undiscounted/prior-tier quotes,
  // and keeps retrieving/re-placing from stock free.
  const world = newWorld(0);
  const [p1, p2, p3] = freePlots(world, 3);
  setConstructionLevel(world, 7);

  const firstCost = 46500n; // 50000n * 93 / 100
  world.decorationShells = 50000n;
  const beforeStale1 = structuredClone(world);
  assert.equal(placeDecor(world, 'villa', p1, 50000n), false);
  assert.deepEqual(world, beforeStale1);
  assert.equal(placeDecor(world, 'villa', p1, firstCost), true);
  assert.equal(world.decorationShells, 3500n);
  assert.equal(world.decorationOwned.villa, 1n);

  const secondCost = 93000n; // 100000n * 93 / 100
  world.decorationShells = 100000n;
  const beforeStale2 = structuredClone(world);
  assert.equal(placeDecor(world, 'villa', p2, firstCost), false);
  assert.equal(placeDecor(world, 'villa', p2, 100000n), false);
  assert.deepEqual(world, beforeStale2);
  assert.equal(placeDecor(world, 'villa', p2, secondCost), true);
  assert.equal(world.decorationShells, 7000n);
  assert.equal(world.decorationOwned.villa, 2n);

  // Level 15 caps at level 10 (10% discount) on the 3rd copy (x4 base = 200000n -> 180000n).
  setConstructionLevel(world, 15);
  const thirdCost = 180000n;
  world.decorationShells = 200000n;
  const beforeStale3 = structuredClone(world);
  assert.equal(placeDecor(world, 'villa', p3, 200000n), false);
  assert.deepEqual(world, beforeStale3);
  assert.equal(placeDecor(world, 'villa', p3, thirdCost), true);
  assert.equal(world.decorationShells, 20000n);
  assert.equal(world.decorationOwned.villa, 3n);

  // Retrieving and placing back from stock remains free while unit price stays scaled & discounted.
  const firstPlaced = world.decorations.find((d) => d.x === p1.x && d.z === p1.z);
  assert.equal(placeDecor(world, null, p1, 0n, firstPlaced), true);
  assert.equal(decorationUnitPrice(world, 'villa'), 360000n);
  assert.deepEqual(decorationQuote(world, 'villa'), { stock: 1n, cost: 0n });
  assert.equal(placeDecor(world, 'villa', p1, 0n), true);
  assert.equal(world.decorationShells, 20000n);
});
