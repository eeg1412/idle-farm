import test from 'node:test';
import assert from 'node:assert/strict';
import { purchasedTechLevels, techOffer, upgradeTech } from '../src/game/advancement.js';
import { settleTaskRewards } from '../src/game/objectives.js';
import {
  arrangeStation, assignFacility, buyFacility, buyStation, facilityOffer, farmSaleOffer, newWorld,
  sellFarm, setStationPriority, settleProduction, stationOffer, stationRequirements, upgradeFacility,
} from '../src/game/world.js';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.js';

const keys = ['cropLines', 'livestockLines', 'fishLines', 'miningLines', 'processorLines', 'refineryLines'];
const expand = (world, key) => assert.ok(upgradeTech(world, key, techOffer(world, key)), key);
const idle = { level: '1', recipe: null, batch: null };
const funded = () => {
  const world = newWorld(0);
  world.coins = 10n ** 100n;
  world.researchPoints = 49_552_500n;
  world.unlocked.push('L01', 'F01', 'M01');
  world.legacyGuideCompleted = true;
  return world;
};

test('expansion requires a current quote and current funds, but no coins or fixed balance', () => {
  const world = newWorld(0);
  world.coins = 0n;
  world.researchPoints = 499n;
  const quote = techOffer(world, 'cropLines');
  const before = structuredClone(world);
  assert.equal(upgradeTech(world, 'cropLines', quote), false);
  assert.deepEqual(world, before);
  world.researchPoints = 500n;
  const ready = structuredClone(world);
  for (const change of [null, { key: 'fishLines' }, { level: 1 }, { nextLevel: 2 }, { completedRuns: 1 }, { cost: 499n }]) {
    assert.equal(upgradeTech(world, 'cropLines', change && { ...quote, ...change }), false);
    assert.deepEqual(world, ready);
  }
  assert.ok(upgradeTech(world, 'cropLines', quote));
  assert.deepEqual([world.coins, world.researchPoints, world.stats.plots], [0n, 0n, 0n]);
  assert.deepEqual(world.facilities.C[2], idle);
  assert.equal(facilityOffer(world, 'C').limit, 41);
  world.researchPoints = 525n;
  const saved = structuredClone(world);
  assert.equal(upgradeTech(world, 'cropLines', quote), false);
  assert.deepEqual(world, saved);
  assert.ok(assignFacility(world, 'C', 2, 'C01'));
  assert.ok(world.facilities.C[2].batch);
});

test('only raw varieties open their own industry and station grants settle hidden tasks once', () => {
  const world = newWorld(0);
  world.researchPoints = 2_000n;
  world.unlocked.push('PL01', 'PF01', 'PM01');
  const eligible = () => keys.filter((key) => techOffer(world, key).eligible);
  assert.deepEqual(eligible(), ['cropLines', 'processorLines', 'refineryLines']);
  world.unlocked.push('F02');
  assert.deepEqual(eligible(), ['cropLines', 'fishLines', 'processorLines', 'refineryLines']);
  const quote = techOffer(world, 'fishLines');
  world.unlocked.pop();
  assert.equal(upgradeTech(world, 'fishLines', quote), false);
  world.unlocked.push('L02');
  for (const [key, task] of [['livestockLines', 'firstTech'], ['refineryLines', 'addRefinery'], ['processorLines', 'addProcessor']]) {
    expand(world, key);
    assert.ok(settleTaskRewards(world).ids.includes(task));
    assert.deepEqual(settleTaskRewards(world).ids, []);
  }
  assert.equal(purchasedTechLevels(world), 3);
  assert.equal(world.stats.boughtL, 0n);
  assert.deepEqual(world.stations.P[1], { ...idle, order: 2, priority: false });
  assert.deepEqual(world.stations.I[1], { ...idle, order: 3, priority: false });
});

test('coin and research additions retain purchase order through save; sale rebuilds only inherited lines', () => {
  const world = funded();
  assert.ok(buyFacility(world, 'L'));
  assert.ok(upgradeFacility(world, 'L', 0, 1n));
  const stale = farmSaleOffer(world);
  expand(world, 'livestockLines');
  assert.equal(sellFarm(world, stale), false);
  assert.equal(facilityOffer(world, 'L').cost, 15_000n);
  assert.ok(assignFacility(world, 'L', 1, 'L01'));
  assert.ok(buyFacility(world, 'L'));
  const loaded = decodeWorldRecord(encodeWorldRecord(world));
  assert.deepEqual(loaded.facilities.L, world.facilities.L);
  assert.equal(loaded.stats.boughtL, 2n);
  const offer = farmSaleOffer(loaded);
  const previous = techOffer(loaded, 'livestockLines');
  assert.equal(sellFarm(loaded, { ...offer, openingCounts: stale.openingCounts }), false);
  assert.ok(sellFarm(loaded, offer));
  assert.equal(sellFarm(loaded, offer), false);
  assert.equal(upgradeTech(loaded, 'livestockLines', previous), false);
  assert.deepEqual(loaded.facilities.L, [idle]);
  assert.equal(facilityOffer(loaded, 'L').cost, 3_000n);
  assert.ok(buyFacility(loaded, 'L'));
  assert.equal(loaded.stats.boughtL, 3n);
  loaded.tech.livestockBuy = 1;
  assert.equal(facilityOffer(loaded, 'L').cost, 14_850n);
});

test('inherited and purchased stations compete by priority then shared order', () => {
  for (const priority of [false, true]) {
    const world = funded();
    expand(world, 'processorLines');
    assert.ok(sellFarm(world, farmSaleOffer(world)));
    world.coins = 3_750n;
    assert.ok(buyStation(world, 'I'));
    for (const index of [1, 2]) assert.ok(arrangeStation(world, 'I', index, 'I01'));
    if (priority) assert.ok(setStationPriority(world, 'I', 2, true));
    for (const { id, needed } of stationRequirements(world, 'I01', 1n)) world.inventory[id] = needed;
    settleProduction(world);
    assert.deepEqual(world.stations.I.map(({ batch }) => !!batch), [false, !priority, priority]);
  }
});

test('the last expansion remains available after exhausting coin purchases', () => {
  const world = funded();
  for (let i = 0; i < 40; i++) assert.ok(buyFacility(world, 'L'));
  for (let i = 0; i < 99; i++) expand(world, 'livestockLines');
  assert.equal(techOffer(world, 'livestockLines').cost, 245_525n);
  expand(world, 'livestockLines');
  assert.equal(world.facilities.L.length, 140);
  assert.equal(world.stats.boughtL, 40n);
  assert.equal(buyFacility(world, 'L'), false);
  assert.equal(upgradeTech(world, 'livestockLines', techOffer(world, 'livestockLines')), false);
});

test('604 inherited and base lines leave all 236 purchases available and save bounds enforce both ends', () => {
  const world = funded();
  for (const key of keys) for (let i = 0; i < 100; i++) expand(world, key);
  assert.equal(world.researchPoints, 0n);
  const sale = farmSaleOffer(world);
  assert.deepEqual(sale.openingCounts, { C: 102, L: 100, F: 100, M: 100, I: 101, P: 101 });
  assert.ok(sellFarm(world, sale));
  assert.deepEqual(world.stations.I.map(({ order }) => order), [0, ...Array.from({ length: 100 }, (_, i) => i + 2)]);
  assert.deepEqual(world.stations.P.map(({ order }) => order), [1, ...Array.from({ length: 100 }, (_, i) => i + 102)]);
  const opening = encodeWorldRecord(world);
  world.coins = 10n ** 100n;
  for (const [kind, limit] of Object.entries({ C: 140, L: 140, F: 140, M: 140, I: 148, P: 132 })) {
    const station = !!world.stations[kind];
    const group = station ? 'stations' : 'facilities';
    const buy = station ? buyStation : buyFacility;
    const offer = station ? stationOffer : facilityOffer;
    const initial = sale.openingCounts[kind];
    assert.equal(world[group][kind].length, initial);
    const missing = structuredClone(opening);
    missing[group][kind].pop();
    assert.throws(() => decodeWorldRecord(missing), { code: 'corrupt-transfer' });
    const first = ({ I: 3_750n, P: 4_750n })[kind] ?? 3_000n;
    assert.equal(offer(world, kind).cost, first);
    assert.equal(offer(world, kind).limit, limit);
    for (let i = initial; i < limit; i++) {
      assert.ok(buy(world, kind));
      if (i === initial) assert.equal(offer(world, kind).cost, first * (station ? 25n : 5n));
    }
    assert.equal(buy(world, kind), false);
    assert.equal(world[group][kind].length, limit);
    const overflow = encodeWorldRecord(world);
    overflow[group][kind].push(station ? { ...idle, order: 999, priority: false } : { ...idle });
    assert.throws(() => decodeWorldRecord(overflow), { code: 'corrupt-transfer' });
  }
  const full = encodeWorldRecord(world);
  for (const level of [-1, 1.5, 101, '100']) {
    assert.throws(() => decodeWorldRecord({ ...full, tech: { ...full.tech, cropLines: level } }), { code: 'corrupt-transfer' });
  }
  const loaded = decodeWorldRecord(encodeWorldRecord(decodeWorldRecord(full)));
  assert.deepEqual(loaded.facilities, world.facilities);
  assert.deepEqual(loaded.stations, world.stations);
});
