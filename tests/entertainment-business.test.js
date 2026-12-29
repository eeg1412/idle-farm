import assert from 'node:assert/strict';
import test from 'node:test';
import { entertainmentIncome, newEntertainmentBusiness, settleEntertainmentElapsed } from '../src/game/entertainment-business.ts';
import { managerAffinityThreshold } from '../src/game/managers.ts';
import { advanceWorld, newWorld } from '../src/game/world.ts';

const hour = 3_600_000;

function worldWith(...kinds) {
  const world = newWorld(0);
  world.decorations = kinds.map((kind, index) => ({ kind, x: index, z: 0, turn: 0 }));
  return world;
}

test('each placed entertainment building earns 3 platinum coins per full hour', () => {
  const world = worldWith('mahjongParlor');
  assert.deepEqual(settleEntertainmentElapsed(world, hour - 1), { shells: 0n });
  assert.equal(entertainmentIncome(world).nextSettleMs, 1);
  assert.deepEqual(settleEntertainmentElapsed(world, 1), { shells: 3n });
  assert.equal(world.decorationShells, 3n);
  assert.deepEqual(world.entertainmentBusiness, { clockRemainderMs: 0, shellFractionBp: 0, lifetimeShells: 3n });

  const both = worldWith('boardGameClub', 'mahjongParlor');
  assert.deepEqual(entertainmentIncome(both).placed, ['mahjongParlor', 'boardGameClub']);
  assert.deepEqual(settleEntertainmentElapsed(both, 24 * hour), { shells: 144n });
});

test('the fraction carries over, and many hours at once equal the same hours one by one', () => {
  // One tent adds 1%: 3.03 coins an hour.
  const hourly = worldWith('mahjongParlor', 'tent');
  for (let count = 0; count < 33; count += 1) settleEntertainmentElapsed(hourly, hour);
  assert.equal(hourly.decorationShells, 99n);
  assert.equal(hourly.entertainmentBusiness.shellFractionBp, 9_900);
  settleEntertainmentElapsed(hourly, hour);
  assert.equal(hourly.decorationShells, 103n);
  assert.equal(hourly.entertainmentBusiness.shellFractionBp, 200);

  const once = worldWith('mahjongParlor', 'tent');
  settleEntertainmentElapsed(once, 34 * hour);
  assert.equal(once.decorationShells, hourly.decorationShells);
  assert.deepEqual(once.entertainmentBusiness, hourly.entertainmentBusiness);
});

test('manager and tourism bonuses add up', () => {
  const world = worldWith('mahjongParlor', 'boardGameClub', 'parking', 'parking', 'tavern', 'tent', 'tent', 'tent');
  world.managers.roles.entertainment.affinity = managerAffinityThreshold(12);
  assert.deepEqual(entertainmentIncome(world), {
    placed: ['mahjongParlor', 'boardGameClub'], managerBp: 5_000, trafficBp: 1_800, parking: 2, tavern: 1, tent: 3,
    bonusBp: 6_800, hourlyBpEach: 50_400n, hourlyBpTotal: 100_800n, dailyBpEach: 1_209_600n, dailyBpTotal: 2_419_200n,
    nextSettleMs: hour,
  });
  assert.deepEqual(settleEntertainmentElapsed(world, hour), { shells: 10n });
  assert.equal(world.entertainmentBusiness.shellFractionBp, 800);
});

test('without entertainment buildings the clock runs and nothing is paid', () => {
  const world = worldWith('parking', 'tavern');
  assert.deepEqual(settleEntertainmentElapsed(world, 5.5 * hour), { shells: 0n });
  assert.equal(world.decorationShells, 0n);
  assert.deepEqual(world.entertainmentBusiness, { ...newEntertainmentBusiness(), clockRemainderMs: hour / 2 });
});

test('the operating clock pays income without touching the source state or the farm revenue', () => {
  const world = worldWith('mahjongParlor');
  const before = world.entertainmentBusiness;
  advanceWorld(world, 25 * hour);
  assert.equal(world.decorationShells, 75n);
  assert.deepEqual(before, newEntertainmentBusiness());
  assert.equal(world.stats.revenue, 0n);
  assert.equal(world.productionValue, 0n);
});
