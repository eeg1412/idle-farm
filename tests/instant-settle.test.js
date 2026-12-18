import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyTaskPool } from '../src/game/daily-task-pool.ts';
import { hasUnsettledDailyTasks, settleDailyTasks } from '../src/game/daily-tasks.ts';
import { hasUnsettledTaskRewards, settleTaskRewards } from '../src/game/objectives.ts';
import { advanceWorld, assignFacility, newWorld } from '../src/game/world.ts';

// Instant reward settlement checks (docs/tasks/2026-12-17-guided-play.md §10.3, §15.7).
const target = (id) => dailyTaskPool.find((entry) => entry.id === id).target;

// A new save with its starting receipts settled and the first field planted with C01.
function plantedWorld() {
  const world = newWorld(0);
  settleTaskRewards(world);
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  advanceWorld(world, world.clockMs);
  settleTaskRewards(world);
  return world;
}

test('a running batch leaves no task reward unsettled', () => {
  const world = plantedWorld();
  const { batch } = world.facilities.C[0];
  assert.ok(batch && batch.end > world.clockMs);
  assert.equal(hasUnsettledTaskRewards(world), false);
  advanceWorld(world, batch.end - 1);
  assert.equal(hasUnsettledTaskRewards(world), false);
});

test('the first harvest is unsettled until settleTaskRewards issues it', () => {
  const world = plantedWorld();
  advanceWorld(world, world.facilities.C[0].batch.end);
  assert.ok((world.stats.produced.C01 ?? 0n) > 0n);
  assert.equal(hasUnsettledTaskRewards(world), true);
  const result = settleTaskRewards(world);
  assert.ok(result.ids.includes('firstHarvest'));
  assert.equal(hasUnsettledTaskRewards(world), false);
});

test('a completed daily task or a due clear bonus is unsettled until settleDailyTasks pays it', () => {
  const world = newWorld(0);
  settleTaskRewards(world);
  world.dailyTasks = { day: '2026-12-14', bonusRewarded: false, tasks: [
    { id: 'dailySell', progress: 0, rewarded: false },
    { id: 'dailyGift', progress: 0, rewarded: false },
    { id: 'dailyUpgrade', progress: 0, rewarded: false },
  ] };
  assert.equal(hasUnsettledDailyTasks(world), false);
  world.dailyTasks.tasks[0].progress = target('dailySell');
  assert.equal(hasUnsettledDailyTasks(world), true);
  assert.deepEqual(settleDailyTasks(world).ids, ['dailySell']);
  assert.equal(hasUnsettledDailyTasks(world), false);
  // All tasks already rewarded but the clear bonus still unpaid.
  world.dailyTasks = { ...world.dailyTasks,
    tasks: world.dailyTasks.tasks.map((entry) => ({ ...entry, progress: target(entry.id), rewarded: true })) };
  assert.equal(hasUnsettledDailyTasks(world), true);
  const result = settleDailyTasks(world);
  assert.deepEqual([result.ids, result.bonus], [[], true]);
  assert.equal(hasUnsettledDailyTasks(world), false);
});

test('the checks never modify the world they read', () => {
  const world = plantedWorld();
  advanceWorld(world, world.facilities.C[0].batch.end);
  world.dailyTasks = { day: '2026-12-14', bonusRewarded: false, tasks: [
    { id: 'dailySell', progress: target('dailySell'), rewarded: false },
    { id: 'dailyGift', progress: target('dailyGift'), rewarded: true },
    { id: 'dailyUpgrade', progress: target('dailyUpgrade'), rewarded: false },
  ] };
  const before = structuredClone(world);
  assert.equal(hasUnsettledTaskRewards(world), true);
  assert.equal(hasUnsettledDailyTasks(world), true);
  assert.deepEqual(world, before);
});
