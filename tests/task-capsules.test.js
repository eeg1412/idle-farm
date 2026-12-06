import test from 'node:test';
import assert from 'node:assert/strict';
import {
  claimTaskCapsules, objectives, settleTaskRewards, taskBasicResearchPointRewards, taskCapsuleRewards,
  taskCapsuleRewardTotal,
} from '../src/game/objectives.js';
import { newWorld } from '../src/game/world.js';

function settledWorld() {
  const world = newWorld(0);
  settleTaskRewards(world);
  world.capsules = 0n;
  world.pendingTaskCapsules = 0n;
  return world;
}

test('task capsule table matches spec 10.6 and every id is a real task', () => {
  assert.equal(taskCapsuleRewardTotal, 186_100n);
  assert.equal(Object.values(taskCapsuleRewards).reduce((sum, value) => sum + value, 0n), 186_100n);
  assert.ok(Object.isFrozen(taskCapsuleRewards));
  const { guide, long } = objectives({ ...newWorld(0), stats: { ...newWorld(0).stats, sold: 1n } });
  const ids = new Set([...guide, ...long].map((task) => task.id));
  for (const id of Object.keys(taskCapsuleRewards)) assert.ok(ids.has(id), id);
  for (const task of [...guide, ...long]) assert.equal(task.rewardCapsules, taskCapsuleRewards[task.id] ?? 0n);
});

test('a newly receipted task grants its capsules in the same settlement', () => {
  const world = settledWorld();
  world.stats.sold = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstSale']);
  assert.equal(result.capsules, 300n);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 300n);
  assert.equal(world.pendingTaskCapsules, 0n);
});

test('tasks without a capsule reward grant none', () => {
  const world = settledWorld();
  world.stats.plots = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstPlot']);
  assert.equal(result.capsules, 0n);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 0n);
});

test('task capsules never overflow, and pending ones from older saves claim in full', () => {
  const world = settledWorld();
  world.capsules = 143_900n;
  world.stats.sold = 1n;
  const result = settleTaskRewards(world);
  assert.equal(result.capsuleOverflow, 0n);
  assert.equal(world.capsules, 143_900n + result.capsules);
  assert.equal(world.pendingTaskCapsules, 0n);

  world.pendingTaskCapsules = 200n;
  const before = world.capsules;
  assert.deepEqual(claimTaskCapsules(world), { added: 200n, remaining: 0n });
  assert.equal(world.capsules, before + 200n);
  assert.equal(world.pendingTaskCapsules, 0n);
  assert.equal(claimTaskCapsules(world), false);
});

test('missing pending field claims nothing', () => {
  const world = settledWorld();
  delete world.pendingTaskCapsules;
  assert.equal(claimTaskCapsules(world), false);
});

test('receipts issued before the update are not re-granted', () => {
  const world = settledWorld();
  world.taskRewards = [...world.taskRewards, 'firstSale'];
  world.stats.sold = 1n;
  world.stats.plots = 1n;
  const result = settleTaskRewards(world);
  assert.deepEqual(result.ids, ['firstPlot']);
  assert.equal(result.capsules, 0n);
  assert.equal(world.capsules, 0n);
  assert.equal(world.pendingTaskCapsules, 0n);
});

test('the first flour grants 100 basic research points once in the same settlement', () => {
  assert.deepEqual(taskBasicResearchPointRewards, { firstFlour: 100n });
  const world = settledWorld();
  world.basicResearchPoints = 7n;
  world.stats.produced = { C01: 1n, I01: 1n };
  const result = settleTaskRewards(world);
  assert.deepEqual([result.ids, result.basicResearchPoints, result.researchPoints], [['firstHarvest', 'firstFlour'], 100n, 0n]);
  assert.equal(world.basicResearchPoints, 107n);
  assert.equal(settleTaskRewards(world).basicResearchPoints, 0n);
  assert.equal(world.basicResearchPoints, 107n);
  const flour = objectives(world).guide.find(({ id }) => id === 'firstFlour');
  assert.equal(flour.rewardBasicResearchPoints, 100n);
});
