import test from 'node:test';
import assert from 'node:assert/strict';
import { expeditionDailyCap } from '../src/game/expedition.ts';
import { placeDecoration } from '../src/game/harbor.ts';
import {
  HOUSE_COURSE_COMPLETE_SHELLS, HOUSE_COURSE_GRANT_SHELLS, HOUSE_COURSE_KIND, HOUSE_COURSE_TRIGGER_SHELLS,
  findCourseHouse, houseCourseNeedsLock, houseCourseSteps, isActionAllowedDuringHouseCourseLock,
  nextHouseCourseStep,
} from '../src/game/house-course.ts';
import { applyHouseSurface, placeHouseFurniture } from '../src/game/house-interior.ts';
import { localCalendarDay } from '../src/game/market.ts';
import { objectives, settleTaskRewards, taskShellRewards } from '../src/game/objectives.ts';
import { highBudgetHours } from '../src/game/orders.ts';
import { layoutOf, nearestEmptyPlot, plots } from '../src/game/production-lines.ts';
import {
  acceptPlayGuide, declinePlayGuide, emptyPlayGuides, finishPlayGuide, orderGuideTarget, playGuideCandidates,
  playGuideCompleted, playGuideLessonIds, playGuideTarget,
} from '../src/game/play-guides.ts';
import {
  assignFacility, buyFacility, catalog, farmSaleOffer, newWorld, sellFarm, stationRequirements,
} from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

// Play guide game layer (docs/tasks/2026-12-17-guided-play.md §3, §5.4, §8, §10.1).
const wall = new Date(2026, 11, 17, 12).getTime();
const seed = '0123456789abcdef0123456789abcdef';
const itemIds = Object.keys(catalog.items);
const firstOfKind = (kind) => itemIds.find((id) => catalog.items[id].kind === kind);
const plenty = 10n ** 15n;

function stockFor(world, id) {
  for (const { id: input, needed } of stationRequirements(world, id, 1n)) world.inventory[input] = needed;
}

// Ten tier-1 items count as really produced this run, which opens expeditions.
function openExpeditions(world) {
  const produced = Object.fromEntries(itemIds.filter((id) => catalog.items[id].kind === 'C').slice(0, 10)
    .map((id) => [id, 1]));
  world.merchant = { ...world.merchant, produced };
}

test('lesson IDs follow the §3.1 priority order', () => {
  assert.deepEqual([...playGuideLessonIds], ['field', 'processing', 'research', 'refining', 'orders', 'upgrade', 'livestock',
    'fish', 'mine', 'capsule', 'expedition', 'merchantTrade', 'market', 'commerce', 'house', 'tech', 'sellFarm']);
  assert.deepEqual(newWorld(0).playGuides, emptyPlayGuides());
});

test('field lesson: an empty field with nothing grown yet, until the first harvest', () => {
  const world = newWorld(0);
  assert.deepEqual(playGuideTarget(world, 'field'), { kind: 'C', slot: 0, item: 'C01' });
  assert.equal(playGuideCandidates(world)[0].id, 'field');
  assert.equal(playGuideCompleted(world, 'field'), false);
  // A running field batch stops the lesson.
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  assert.equal(playGuideTarget(world, 'field'), null);
  world.stats.produced.C01 = 1n;
  assert.equal(playGuideCompleted(world, 'field'), true);
});

test('processing lesson needs one batch of free materials at the empty station', () => {
  const world = newWorld(0);
  assert.equal(playGuideTarget(world, 'processing'), null);
  stockFor(world, 'I01');
  assert.deepEqual(playGuideTarget(world, 'processing'), { kind: 'I', slot: 0, item: 'I01' });
  // Reserved stock is not free.
  for (const { id, needed } of stationRequirements(world, 'I01', 1n)) world.reserves[id] = needed;
  assert.equal(playGuideTarget(world, 'processing'), null);
  world.reserves = {};
  world.stats.produced.I01 = 1n;
  assert.equal(playGuideTarget(world, 'processing'), null);
  assert.equal(playGuideCompleted(world, 'processing'), true);
});

test('research lesson: 研究一次 is affordable and no draw was made yet', () => {
  const world = newWorld(wall, seed);
  world.basicResearchPoints = 99n;
  assert.equal(playGuideTarget(world, 'research'), null);
  world.basicResearchPoints = 100n;
  assert.deepEqual(playGuideTarget(world, 'research'), {});
  assert.equal(playGuideCompleted(world, 'research'), false);
  world.qualityDraws = 1n;
  assert.equal(playGuideTarget(world, 'research'), null);
  assert.equal(playGuideCompleted(world, 'research'), true);

  // Older records may hold the breadRecipe receipt with no draw counted.
  const legacy = newWorld(wall, seed);
  legacy.basicResearchPoints = 100n;
  legacy.taskRewards = ['breadRecipe'];
  assert.equal(playGuideCompleted(legacy, 'research'), true);
  assert.equal(playGuideCandidates(legacy).some(({ id }) => id === 'research'), false);
});

test('refining lesson uses the studio and an unlocked product recipe', () => {
  const world = newWorld(0);
  world.unlocked.push('P01');
  assert.equal(playGuideTarget(world, 'refining'), null);
  stockFor(world, 'P01');
  assert.deepEqual(playGuideTarget(world, 'refining'), { kind: 'P', slot: 0, item: 'P01' });
  world.stats.produced.P01 = 1n;
  assert.equal(playGuideTarget(world, 'refining'), null);
  assert.equal(playGuideCompleted(world, 'refining'), true);
});

test('order targets follow deliver now, deliver, new-recipe challenge accept, then any accept', () => {
  const world = newWorld(0);
  assert.equal(playGuideTarget(world, 'orders'), null);
  const high = { id: '1', type: 'high', status: 'offered', item: 'C01', count: 5n, hours: 1 };
  const locked = { id: '2', type: 'normal', status: 'locked', item: 'C01', count: 3n };
  const unlock = { id: '3', type: 'challenge', origin: 'unlock', status: 'offered', item: 'P01', count: 2n };
  const normal = { id: '4', type: 'normal', status: 'offered', item: 'I01', count: 9n };
  world.orders = { ...world.orders, active: [high, locked, unlock, normal] };
  world.inventory.C01 = 5n;
  assert.deepEqual(orderGuideTarget(world), { orderId: '1', step: 'deliverNow' });
  world.inventory.C01 = 3n;
  assert.deepEqual(orderGuideTarget(world), { orderId: '2', step: 'deliver' });
  world.inventory.C01 = 0n;
  assert.deepEqual(orderGuideTarget(world), { orderId: '3', step: 'accept' });
  assert.deepEqual(playGuideTarget(world, 'orders'), { orderId: '3', step: 'accept' });
  world.orders = { ...world.orders, active: [high, locked, normal] };
  assert.deepEqual(orderGuideTarget(world), { orderId: '1', step: 'accept' });
  // A high order over today's remaining budget cannot be accepted.
  world.orders = { ...world.orders, acceptedHours: highBudgetHours(world) };
  assert.deepEqual(orderGuideTarget(world), { orderId: '4', step: 'accept' });
  // firstChallenge only takes challenge orders, timed ones included.
  assert.equal(orderGuideTarget(world, true), null);
  const timed = { id: '5', type: 'challenge', status: 'offered', item: 'P02', count: 1n };
  world.orders = { ...world.orders, active: [high, locked, normal, timed] };
  assert.deepEqual(orderGuideTarget(world, true), { orderId: '5', step: 'accept' });
  world.orders = { ...world.orders, active: [high] };
  assert.equal(playGuideTarget(world, 'orders'), null);
  world.stats.ordersCompleted = 1n;
  assert.equal(playGuideCompleted(world, 'orders'), true);
});

test('upgrade lesson waits for the first sale and an affordable level-1 field', () => {
  const world = newWorld(0);
  world.coins = plenty;
  assert.equal(playGuideTarget(world, 'upgrade'), null);
  world.stats.sold = 1n;
  // Without a planted field the first empty field is the target.
  assert.deepEqual(playGuideTarget(world, 'upgrade'), { kind: 'C', slot: 0 });
  // A planted field comes before empty ones.
  assert.ok(assignFacility(world, 'C', 1, 'C01'));
  assert.deepEqual(playGuideTarget(world, 'upgrade'), { kind: 'C', slot: 1 });
  world.coins = 0n;
  assert.equal(playGuideTarget(world, 'upgrade'), null);
  world.coins = plenty;
  world.facilities.C[1].level = '2';
  assert.equal(playGuideTarget(world, 'upgrade'), null);
  assert.equal(playGuideCompleted(world, 'upgrade'), true);
});

test('livestock, fish and mine lessons buy a line first when none exists', () => {
  for (const [lesson, kind] of [['livestock', 'L'], ['fish', 'F'], ['mine', 'M']]) {
    const world = newWorld(0);
    const item = firstOfKind(kind);
    world.coins = plenty;
    assert.equal(playGuideTarget(world, lesson), null, lesson);
    world.unlocked.push(item);
    assert.deepEqual(playGuideTarget(world, lesson), { kind, slot: null, item }, lesson);
    assert.ok(buyFacility(world, kind));
    assert.deepEqual(playGuideTarget(world, lesson), { kind, slot: 0, item }, lesson);
    world.stats.produced[item] = 1n;
    assert.equal(playGuideTarget(world, lesson), null, lesson);
    assert.equal(playGuideCompleted(world, lesson), true, lesson);

    const poor = newWorld(0);
    poor.unlocked.push(item);
    poor.coins = 0n;
    assert.equal(playGuideTarget(poor, lesson), null, lesson);
  }
});

// Plots ordered by distance from the town base at (0, -10), ties by plot order.
const byTownDistance = () => plots.map((plot, index) => ({ ...plot, index })).sort((a, b) =>
  (a.x * a.x + (a.z + 10) ** 2) - (b.x * b.x + (b.z + 10) ** 2) || a.index - b.index);
const coverAllPlots = () => plots.map(({ x, z }) => ({ kind: 'bench', x, z, turn: 0 }));

test('nearestEmptyPlot skips lines, remembered sites and decorations and takes the plot nearest town', () => {
  const world = newWorld(0);
  const lines = new Set(layoutOf(world).map(({ x, z }) => `${x},${z}`));
  const free = byTownDistance().filter(({ x, z }) => !lines.has(`${x},${z}`));
  assert.ok(free.length >= 3);
  const [decorated, remembered, expected] = free;
  world.decorations = [{ kind: 'bench', x: decorated.x, z: decorated.z, turn: 0 }];
  world.lineGhosts = [{ kind: 'L', x: remembered.x, z: remembered.z, turn: 0 }];
  assert.deepEqual(nearestEmptyPlot(world), { x: expected.x, z: expected.z });
  world.lineGhosts = [];
  world.decorations = [];
  assert.deepEqual(nearestEmptyPlot(world), { x: decorated.x, z: decorated.z });
  world.decorations = coverAllPlots();
  assert.equal(nearestEmptyPlot(world), null);
});

test('a lesson that buys its first line does not start without an empty plot', () => {
  const world = newWorld(0);
  const item = firstOfKind('L');
  world.unlocked.push(item);
  world.coins = plenty;
  world.lineGhosts = [];
  world.decorations = coverAllPlots();
  assert.equal(playGuideTarget(world, 'livestock'), null);
  world.decorations = [];
  assert.deepEqual(playGuideTarget(world, 'livestock'), { kind: 'L', slot: null, item });
});

test('capsule lesson lists the categories whose 加速 is usable', () => {
  const world = newWorld(0);
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  world.capsules = 99n;
  assert.equal(playGuideTarget(world, 'capsule'), null);
  world.capsules = 100n;
  assert.deepEqual(playGuideTarget(world, 'capsule'), { kinds: ['C'] });
  world.achievementStats = { ...world.achievementStats, capsulesSpent: 100n };
  assert.equal(playGuideCompleted(world, 'capsule'), true);
});

test('expedition lesson claims a returned caravan or starts one to 近郊集市', () => {
  const world = newWorld(0);
  world.inventory.C01 = 10n ** 9n;
  assert.equal(playGuideTarget(world, 'expedition'), null);
  openExpeditions(world);
  assert.deepEqual(playGuideTarget(world, 'expedition'), { step: 'start', route: 'suburb' });
  world.expedition = { ...world.expedition, usedToday: expeditionDailyCap };
  assert.equal(playGuideTarget(world, 'expedition'), null);
  const active = { routeId: 'suburb', startMs: 0, endMs: 1_000, cargoValue: 0n, coinReward: 0n,
    researchReward: 0n, capsuleReward: 0n };
  world.expedition = { ...world.expedition, active };
  assert.equal(playGuideTarget(world, 'expedition'), null);
  world.expedition = { ...world.expedition, active: { ...active, endMs: 0 } };
  assert.deepEqual(playGuideTarget(world, 'expedition'), { step: 'claim', route: 'suburb' });
  world.achievementStats = { ...world.achievementStats, expeditions: 1n };
  assert.equal(playGuideCompleted(world, 'expedition'), true);
});

test('merchant trade lesson needs the wanted item in stock with pieces still wanted', () => {
  const world = newWorld(0);
  assert.equal(playGuideTarget(world, 'merchantTrade'), null);
  openExpeditions(world);
  const wanted = { id: 'C01', capacity: 5n, remaining: 5n, multiplier: 150 };
  const batch = { id: 1n, stock: {}, wanted, baseline: 0n, initialCost: 0n, initialCostIsUpperBound: false,
    spent: 0n, pending: [], trades: 0n };
  world.merchant = { ...world.merchant, sales: { 1: 2_000_000n, 2: 0n, 3: 0n }, batch };
  assert.equal(playGuideTarget(world, 'merchantTrade'), null);
  world.inventory.C01 = 3n;
  assert.deepEqual(playGuideTarget(world, 'merchantTrade'), { item: 'C01' });
  world.merchant = { ...world.merchant, batch: { ...batch, wanted: { ...wanted, remaining: 0n } } };
  assert.equal(playGuideTarget(world, 'merchantTrade'), null);
  world.achievementStats = { ...world.achievementStats, merchantTrades: 1n };
  assert.equal(playGuideCompleted(world, 'merchantTrade'), true);
});

test('market lesson lists rising items in stock once today\'s market is live', () => {
  const world = newWorld(0);
  world.inventory.C01 = 5n;
  world.inventory.C02 = 7n;
  world.market = { day: localCalendarDay(0), sequence: 0, used: 0, rates: null };
  assert.equal(playGuideTarget(world, 'market'), null);
  world.productionValue = 100_000n;
  world.market = { ...world.market, rates: { C01: 30, C02: 20 } };
  assert.deepEqual(playGuideTarget(world, 'market'), { items: ['C01', 'C02'] });
  world.inventory.C01 = 0n;
  assert.deepEqual(playGuideTarget(world, 'market'), { items: ['C02'] });
  world.achievementStats = { ...world.achievementStats, marketSales: 1n };
  assert.equal(playGuideCompleted(world, 'market'), true);
});

test('tech lesson waits for a farm sale and 15 research points with no technology bought', () => {
  const world = newWorld(0);
  world.researchPoints = 15n;
  assert.equal(playGuideTarget(world, 'tech'), null);
  world.completedRuns = 1;
  assert.deepEqual(playGuideTarget(world, 'tech'), { key: 'delegation' });
  world.researchPoints = 14n;
  assert.equal(playGuideTarget(world, 'tech'), null);
  world.researchPoints = 15n;
  world.tech.delegation = 1;
  assert.equal(playGuideTarget(world, 'tech'), null);
  assert.equal(playGuideCompleted(world, 'tech'), true);
});

test('sell farm lesson needs the finished main line and a research point payout; done completes it', () => {
  const world = newWorld(0);
  world.prestigeCredit = 10n ** 30n;
  assert.equal(playGuideTarget(world, 'sellFarm'), null);
  world.legacyGuideCompleted = true;
  assert.deepEqual(playGuideTarget(world, 'sellFarm'), {});
  assert.equal(playGuideCompleted(world, 'sellFarm'), false);
  assert.equal(finishPlayGuide(world, 'field'), false);
  assert.ok(finishPlayGuide(world, 'sellFarm'));
  assert.ok(finishPlayGuide(world, 'sellFarm'));
  assert.deepEqual(world.playGuides.done, ['sellFarm']);
  assert.equal(playGuideCompleted(world, 'sellFarm'), true);
});

test('a matching task receipt completes the lesson when the statistic is missing (PG25)', () => {
  const world = newWorld(0);
  world.inventory.C01 = 10n ** 9n;
  openExpeditions(world);
  assert.equal(world.achievementStats.expeditions, 0n);
  assert.ok(playGuideCandidates(world).some(({ id }) => id === 'expedition'));
  world.taskRewards = [...world.taskRewards, 'firstExpedition'];
  assert.equal(playGuideCompleted(world, 'expedition'), true);
  assert.equal(playGuideCandidates(world).some(({ id }) => id === 'expedition'), false);
  // Fields reset by a farm sale do not bring the upgrade lesson back once firstUpgrade is held.
  world.taskRewards = [...world.taskRewards, 'firstUpgrade'];
  assert.equal(playGuideCompleted(world, 'upgrade'), true);
});

test('accept re-checks the target; decline and finish record each lesson once', () => {
  const world = newWorld(0);
  assert.equal(acceptPlayGuide(world, 'tech'), false);
  assert.equal(acceptPlayGuide(world, 'unknown'), false);
  assert.deepEqual(world.playGuides.accepted, []);
  assert.ok(acceptPlayGuide(world, 'field'));
  assert.ok(acceptPlayGuide(world, 'field'));
  assert.deepEqual(world.playGuides.accepted, ['field']);
  // A completed lesson is not accepted.
  world.stats.produced.C01 = 1n;
  assert.equal(acceptPlayGuide(world, 'field'), false);

  assert.equal(declinePlayGuide(world, 'unknown'), false);
  assert.ok(declinePlayGuide(world, 'market'));
  assert.ok(declinePlayGuide(world, 'market'));
  assert.deepEqual(world.playGuides.declined, ['market']);

  const fresh = newWorld(0);
  assert.ok(declinePlayGuide(fresh, 'field'));
  assert.equal(playGuideCandidates(fresh).some(({ id }) => id === 'field'), false);
  assert.ok(playGuideTarget(fresh, 'field'));
});

test('saves keep play guides; older records read three empty lists and unknown IDs are dropped', () => {
  const world = newWorld(wall, seed);
  world.playGuides = { accepted: ['orders'], declined: ['market'], done: ['sellFarm'] };
  const record = encodeWorldRecord(world);
  assert.deepEqual(decodeWorldRecord(record).playGuides, world.playGuides);

  const legacy = encodeWorldRecord(world);
  delete legacy.playGuides;
  assert.deepEqual(decodeWorldRecord(legacy).playGuides, emptyPlayGuides());
  assert.equal(decodeWorldRecord(legacy).schemaVersion, 3);

  const messy = { ...record, playGuides: { accepted: ['field', 'retired', 'field'], declined: ['market'],
    done: ['sellFarm', 'field'] } };
  assert.deepEqual(decodeWorldRecord(messy).playGuides,
    { accepted: ['field'], declined: ['market'], done: ['sellFarm'] });

  for (const playGuides of [[], 'field', { accepted: [1] }, { declined: 'market' }]) {
    assert.throws(() => decodeWorldRecord({ ...record, playGuides }), { code: 'corrupt-transfer' });
  }
});

test('selling the farm keeps play guide records', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.playGuides = { accepted: ['field'], declined: ['market'], done: [] };
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.deepEqual(world.playGuides, { accepted: ['field'], declined: ['market'], done: [] });
});

test('delegationTech pays 15 advanced research points once', () => {
  const world = newWorld(0);
  world.stats.sold = 1n;
  assert.equal(objectives(world).guide.find(({ id }) => id === 'delegationTech').rewardResearchPoints, 15n);
  world.tech.delegation = 1;
  const result = settleTaskRewards(world);
  assert.ok(result.ids.includes('delegationTech'));
  assert.equal(result.researchPoints, 15n);
  assert.equal(world.researchPoints, 15n);
  assert.equal(settleTaskRewards(world).researchPoints, 0n);

  const claimed = newWorld(0);
  claimed.tech.delegation = 1;
  claimed.taskRewards = ['delegationTech'];
  assert.equal(settleTaskRewards(claimed).researchPoints, 0n);
});

function setupAcceptedCourseHouse(world) {
  world.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS;
  assert.ok(acceptPlayGuide(world, 'house'));
  const plot = nearestEmptyPlot(world);
  assert.ok(plot);
  assert.ok(placeDecoration(world, HOUSE_COURSE_KIND, plot.x, plot.z, 0));
  const reward = settleTaskRewards(world);
  assert.deepEqual(reward.ids, ['firstHouseBuild']);
  assert.equal(reward.shells, HOUSE_COURSE_GRANT_SHELLS);
  const house = findCourseHouse(world);
  assert.ok(house);
  return { house, plot };
}

function performHouseCourseStep(world, instanceId, step) {
  if (step.kind === 'surface') {
    return applyHouseSurface(world, instanceId, step.surfaceKind, step.styleId, step.targetId);
  }
  return placeHouseFurniture(world, instanceId, step.furnitureId, step.x, step.z, step.turn);
}

test('house lesson trigger requires 1,000 shells, an empty plot, and no owned or placed house', () => {
  assert.equal(HOUSE_COURSE_TRIGGER_SHELLS, 1000n);
  assert.equal(HOUSE_COURSE_GRANT_SHELLS, 2200n);
  assert.equal(HOUSE_COURSE_COMPLETE_SHELLS, 1000n);
  assert.equal(HOUSE_COURSE_KIND, 'studioCabin');

  const world = newWorld(wall, seed);
  world.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS - 1n;
  assert.equal(playGuideTarget(world, 'house'), null);
  assert.equal(playGuideCandidates(world).some(({ id }) => id === 'house'), false);

  world.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS;
  assert.deepEqual(playGuideTarget(world, 'house'), { mode: 'buy', kind: HOUSE_COURSE_KIND });
  assert.equal(playGuideCandidates(world).some(({ id }) => id === 'house'), true);

  // Without an empty plot the guided house purchase cannot start.
  const initialDecorations = world.decorations;
  world.decorations = coverAllPlots();
  assert.equal(playGuideTarget(world, 'house'), null);
  world.decorations = initialDecorations;

  // Owning a house in stock suppresses the first-house buy prompt.
  const owned = newWorld(wall, seed);
  owned.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS;
  owned.decorationOwned = { ...owned.decorationOwned, [HOUSE_COURSE_KIND]: 1n };
  assert.equal(playGuideTarget(owned, 'house'), null);

  // Buying a house without accepting the house lesson does not enter decorate continuation.
  const unaccepted = newWorld(wall, seed);
  unaccepted.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS;
  const plot = nearestEmptyPlot(unaccepted);
  assert.ok(placeDecoration(unaccepted, HOUSE_COURSE_KIND, plot.x, plot.z, 0));
  settleTaskRewards(unaccepted);
  assert.equal(playGuideTarget(unaccepted, 'house'), null);
  assert.equal(houseCourseNeedsLock(unaccepted), false);
});

test('house lesson continuation walks through all 11 course steps on the 2,200-shell grant', () => {
  const world = newWorld(wall, seed);
  const { house } = setupAcceptedCourseHouse(world);
  assert.equal(world.decorationShells, HOUSE_COURSE_GRANT_SHELLS);
  assert.equal(houseCourseSteps.length, 11);

  for (let index = 0; index < houseCourseSteps.length; index++) {
    const step = houseCourseSteps[index];
    const target = playGuideTarget(world, 'house');
    assert.ok(target);
    assert.equal(target.mode, 'decorate');
    assert.equal(target.instanceId, house.instanceId);
    assert.equal(target.stepIndex, index);
    assert.deepEqual(target.step, step);
    assert.ok(target.cost > 0n);
    assert.equal(houseCourseNeedsLock(world), true);
    assert.ok(performHouseCourseStep(world, house.instanceId, step), step.id);
  }

  assert.equal(world.decorationShells, 0n);
  assert.equal(nextHouseCourseStep(world, house.instanceId), null);
  assert.equal(playGuideTarget(world, 'house'), null);
  assert.equal(houseCourseNeedsLock(world), false);

  const completion = settleTaskRewards(world);
  assert.deepEqual(completion.ids, ['firstHouseSurface', 'firstHouseFurnish', 'firstHouseComplete']);
  assert.equal(completion.shells, HOUSE_COURSE_COMPLETE_SHELLS);
  assert.equal(world.decorationShells, HOUSE_COURSE_COMPLETE_SHELLS);
  assert.equal(playGuideCompleted(world, 'house'), true);
});

test('house course lock blocks unrelated shell spending and allows only the current step', () => {
  const world = newWorld(wall, seed);
  const { house } = setupAcceptedCourseHouse(world);
  assert.equal(houseCourseNeedsLock(world), true);

  // Step 0: surface:floor:ceramicTile on washroom.
  for (const blocked of ['placeDecoration', 'upgradeShopStorage', 'upgradeShopMarketing', 'removeHouseFurniture']) {
    assert.equal(isActionAllowedDuringHouseCourseLock(world, blocked, []), false, blocked);
  }
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId, 'btFreeTub', 3, 0, 0]), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'herringbone', 'washroom']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', 'studioRoom']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', 'all']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', ['washroom', 'studioRoom']]), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'wall', 'ceramicTile', 'washroom']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId + 1, 'floor', 'ceramicTile', 'washroom']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', 'washroom']), true);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', ['washroom']]), true);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'assignFacility', ['C', 0, 'C01']), true);

  // Complete the 3 surface steps to reach step 3 (furniture:btFreeTub).
  for (let i = 0; i < 3; i++) {
    assert.ok(performHouseCourseStep(world, house.instanceId, houseCourseSteps[i]));
  }
  assert.equal(playGuideTarget(world, 'house').stepIndex, 3);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'applyHouseSurface',
    [house.instanceId, 'floor', 'ceramicTile', 'washroom']), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId, 'tfCreamRound', 5, 0, 0]), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId + 1, 'btFreeTub', 3, 0, 0]), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId, 'btFreeTub', 3, 0, 0, 1]), false);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId, 'btFreeTub', 3, 0, 0]), true);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeHouseFurniture',
    [house.instanceId, 'btFreeTub', 3, 0, 0, null]), true);
});

test('house course circuit breakers and finishPlayGuide("house") release the lock', () => {
  // Insufficient shells for the next step pauses the target and opens the lock.
  const world = newWorld(wall, seed);
  const { house } = setupAcceptedCourseHouse(world);
  const step0Cost = nextHouseCourseStep(world, house.instanceId).cost;
  world.decorationShells = step0Cost - 1n;
  assert.equal(houseCourseNeedsLock(world), false);
  assert.equal(playGuideTarget(world, 'house'), null);
  assert.equal(isActionAllowedDuringHouseCourseLock(world, 'placeDecoration', []), true);

  // Regaining shells resumes the step and lock.
  world.decorationShells = step0Cost;
  assert.equal(houseCourseNeedsLock(world), true);
  assert.equal(playGuideTarget(world, 'house').stepIndex, 0);

  // finishPlayGuide accepts 'house' (and rejects other non-done lessons like 'commerce').
  assert.equal(finishPlayGuide(world, 'commerce'), false);
  assert.ok(finishPlayGuide(world, 'house'));
  assert.ok(finishPlayGuide(world, 'house'));
  assert.deepEqual(world.playGuides.done, ['house']);
  assert.equal(playGuideCompleted(world, 'house'), true);
  assert.equal(playGuideTarget(world, 'house'), null);
  assert.equal(houseCourseNeedsLock(world), false);
  assert.equal(playGuideCandidates(world).some(({ id }) => id === 'house'), false);

  // Declining the lesson releases the lock and clears the target.
  const declined = newWorld(wall, seed);
  setupAcceptedCourseHouse(declined);
  assert.ok(declinePlayGuide(declined, 'house'));
  assert.equal(houseCourseNeedsLock(declined), false);
  assert.equal(playGuideTarget(declined, 'house'), null);

  // Retrieving the course house releases the lock and clears the target.
  const retrieved = newWorld(wall, seed);
  const { house: placed, plot } = setupAcceptedCourseHouse(retrieved);
  assert.ok(placeDecoration(retrieved, null, plot.x, plot.z, 0, placed));
  assert.equal(findCourseHouse(retrieved), null);
  assert.equal(houseCourseNeedsLock(retrieved), false);
  assert.equal(playGuideTarget(retrieved, 'house'), null);
});

test('house play guide state, in-progress course and task receipts persist through saves and farm sales', () => {
  const world = newWorld(wall, seed);
  const { house } = setupAcceptedCourseHouse(world);
  assert.ok(performHouseCourseStep(world, house.instanceId, houseCourseSteps[0]));

  const saved = encodeWorldRecord(world);
  const restored = decodeWorldRecord(saved);
  assert.deepEqual(restored.playGuides, { accepted: ['house'], declined: [], done: [] });
  assert.ok(restored.taskRewards.includes('firstHouseBuild'));
  assert.equal(restored.decorationShells, HOUSE_COURSE_GRANT_SHELLS - 300n);
  assert.equal(playGuideTarget(restored, 'house').stepIndex, 1);
  assert.equal(houseCourseNeedsLock(restored), true);

  // done keeps both 'sellFarm' and 'house' while dropping other lesson IDs.
  const doneRecord = encodeWorldRecord(newWorld(wall, seed));
  const messy = {
    ...doneRecord,
    playGuides: {
      accepted: ['house', 'commerce'],
      declined: ['commerce'],
      done: ['sellFarm', 'house', 'field', 'house'],
    },
    taskRewards: ['firstHouseBuild', 'firstHouseSurface', 'firstHouseFurnish', 'firstHouseComplete'],
  };
  const decoded = decodeWorldRecord(messy);
  assert.deepEqual(decoded.playGuides, {
    accepted: ['house', 'commerce'],
    declined: ['commerce'],
    done: ['sellFarm', 'house'],
  });
  assert.deepEqual(decoded.taskRewards,
    ['firstHouseBuild', 'firstHouseSurface', 'firstHouseFurnish', 'firstHouseComplete']);
  assert.equal(playGuideCompleted(decoded, 'house'), true);

  // Selling the farm preserves house and commerce play guide records.
  const saleWorld = newWorld(wall, seed);
  saleWorld.legacyGuideCompleted = true;
  saleWorld.playGuides = { accepted: ['house'], declined: ['commerce'], done: ['house'] };
  assert.ok(sellFarm(saleWorld, farmSaleOffer(saleWorld)));
  assert.deepEqual(saleWorld.playGuides, { accepted: ['house'], declined: ['commerce'], done: ['house'] });
});

test('house branch tasks track build, surfaces, furnishings and settle rewardShells once', () => {
  assert.equal(taskShellRewards.firstHouseBuild, HOUSE_COURSE_GRANT_SHELLS);
  assert.equal(taskShellRewards.firstHouseComplete, HOUSE_COURSE_COMPLETE_SHELLS);

  const world = newWorld(wall, seed);
  world.stats.sold = 1n;
  world.taskRewards = ['firstSale'];
  world.decorationShells = 10_000n;

  const taskOf = (id) => objectives(world).guide.find((entry) => entry.id === id);
  for (const [id, required, rewardShells] of [
    ['firstHouseBuild', 1n, HOUSE_COURSE_GRANT_SHELLS],
    ['firstHouseSurface', 3n, 0n],
    ['firstHouseFurnish', 8n, 0n],
    ['firstHouseComplete', 3n, HOUSE_COURSE_COMPLETE_SHELLS],
  ]) {
    const task = taskOf(id);
    assert.ok(task, id);
    assert.equal(task.branch, '房屋', id);
    assert.equal(task.current, 0n, id);
    assert.equal(task.required, required, id);
    assert.equal(task.rewardCoins, 0n, id);
    assert.equal(task.rewardShells, rewardShells, id);
    assert.equal(task.done, false, id);
  }

  // 1) Build first house -> settles firstHouseBuild and grants 2,200 shells once.
  const plot = nearestEmptyPlot(world);
  assert.ok(placeDecoration(world, HOUSE_COURSE_KIND, plot.x, plot.z, 0));
  const house = findCourseHouse(world);
  assert.ok(house);
  assert.equal(world.decorationShells, 9_000n);

  const buildSettle = settleTaskRewards(world);
  assert.deepEqual(buildSettle.ids, ['firstHouseBuild']);
  assert.equal(buildSettle.shells, HOUSE_COURSE_GRANT_SHELLS);
  assert.equal(buildSettle.task.shells, HOUSE_COURSE_GRANT_SHELLS);
  assert.equal(world.decorationShells, 9_000n + HOUSE_COURSE_GRANT_SHELLS);
  assert.equal(settleTaskRewards(world).shells, 0n);

  // 2) Surfaces: distinct unlocked non-default floor, wall and door count up to 3.
  assert.ok(applyHouseSurface(world, house.instanceId, 'floor', 'ceramicTile', 'washroom'));
  assert.equal(taskOf('firstHouseSurface').current, 1n);
  // A second non-default floor does not double-count the floor category.
  assert.ok(applyHouseSurface(world, house.instanceId, 'floor', 'herringbone', 'studioRoom'));
  assert.equal(taskOf('firstHouseSurface').current, 1n);
  assert.ok(applyHouseSurface(world, house.instanceId, 'wall', 'sageWainscot', 'studioRoom'));
  assert.equal(taskOf('firstHouseSurface').current, 2n);
  assert.ok(applyHouseSurface(world, house.instanceId, 'door', 'frostedBathDoor', 'x:4,3'));
  assert.equal(taskOf('firstHouseSurface').current, 3n);
  assert.equal(taskOf('firstHouseSurface').done, true);

  // 3) Furnishings: 8 pieces without all essentials (only 1 lamp) cap progress at 7/8.
  for (let i = 3; i <= 9; i++) {
    assert.ok(performHouseCourseStep(world, house.instanceId, houseCourseSteps[i]));
  }
  assert.ok(placeHouseFurniture(world, house.instanceId, 'ldGeoRug', 1, 3, 0));
  assert.equal(taskOf('firstHouseFurnish').current, 7n);
  assert.equal(taskOf('firstHouseFurnish').done, false);
  assert.equal(taskOf('firstHouseComplete').current, 2n);
  assert.equal(taskOf('firstHouseComplete').done, false);

  // Adding the 2nd lamp fulfills all essentials and completes both furnish and complete tasks.
  assert.ok(performHouseCourseStep(world, house.instanceId, houseCourseSteps[10]));
  assert.equal(taskOf('firstHouseFurnish').current, 8n);
  assert.equal(taskOf('firstHouseFurnish').done, true);
  assert.equal(taskOf('firstHouseComplete').current, 3n);
  assert.equal(taskOf('firstHouseComplete').done, true);

  // 4) Final settlement pays 1,000 shells for firstHouseComplete once.
  const shellsBeforeComplete = world.decorationShells;
  const finalSettle = settleTaskRewards(world);
  assert.deepEqual(finalSettle.ids, ['firstHouseSurface', 'firstHouseFurnish', 'firstHouseComplete']);
  assert.equal(finalSettle.shells, HOUSE_COURSE_COMPLETE_SHELLS);
  assert.equal(finalSettle.task.shells, HOUSE_COURSE_COMPLETE_SHELLS);
  assert.equal(world.decorationShells, shellsBeforeComplete + HOUSE_COURSE_COMPLETE_SHELLS);
  assert.equal(settleTaskRewards(world).shells, 0n);

  // Already-claimed receipts never pay shells again.
  const claimed = newWorld(wall, seed);
  claimed.decorationShells = HOUSE_COURSE_TRIGGER_SHELLS;
  claimed.taskRewards = ['firstHouseBuild', 'firstHouseComplete'];
  const claimedPlot = nearestEmptyPlot(claimed);
  assert.ok(placeDecoration(claimed, HOUSE_COURSE_KIND, claimedPlot.x, claimedPlot.z, 0));
  assert.equal(settleTaskRewards(claimed).shells, 0n);
  assert.equal(claimed.decorationShells, 0n);
});
