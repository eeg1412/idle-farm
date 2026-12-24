import { dailyTaskPool } from '../game/daily-task-pool.ts';
import { dailyCount, type settleDailyTasks } from '../game/daily-tasks.ts';
import { isDynamicCollectionTask, objectiveTargets, type settleTaskRewards } from '../game/objectives.ts';
import { dailyTaskTitle, itemName, objectiveTitle } from '../i18n/game-text.ts';
import { t } from '../i18n/index.ts';
import { compact } from './numbers.ts';
import type { RewardBatch } from './reward-notice.ts';

type TaskReceipt = ReturnType<typeof settleTaskRewards>;

const dailyTargets = new Map(dailyTaskPool.map(({ id, target }) => [id, target]));
dailyTargets.set('bonus', dailyCount);

// Task cards and notices share the catalog-derived collection tier entry.
export function objectiveEntryId(goal) {
  return isDynamicCollectionTask(goal.id) ? 'collectionTier' : goal.id;
}

function add(batch: RewardBatch, icon: string, value: bigint) {
  if (value > 0n) batch.items.push({ icon, value });
}

function objectiveSource(id: string, category: string) {
  const goal = { id, required: objectiveTargets[id] };
  return { key: id, category, description: () => objectiveTitle(goal, objectiveEntryId(goal)) };
}

function dailySource(id: string) {
  const goal = { id, target: dailyTargets.get(id) };
  return { key: 'daily:' + id, category: 'boot.toast.dailyRewards', description: () => dailyTaskTitle(goal) };
}

// Use only the IDs in this settlement, including branches still hidden on the task page.
// The task totals already include the achievement amounts.
export function settlementRewards(tasks: TaskReceipt, daily: ReturnType<typeof settleDailyTasks>): RewardBatch {
  const batch: RewardBatch = { sources: [], items: [] };
  for (const id of tasks.task.ids) batch.sources.push(objectiveSource(id, 'boot.toast.taskRewards'));
  for (const id of daily.ids) batch.sources.push(dailySource(id));
  if (daily.bonus) batch.sources.push(dailySource('bonus'));
  for (const id of tasks.achievement.ids) batch.sources.push(objectiveSource(id, 'boot.toast.achievementRewards'));
  add(batch, 'coin', tasks.coins);
  add(batch, 'research-point', tasks.researchPoints);
  add(batch, 'research-point-basic', tasks.basicResearchPoints + daily.basicResearchPoints);
  add(batch, 'decoration-shell', tasks.shells ?? 0n);
  add(batch, 'time-capsule', tasks.capsules + daily.capsules);
  return batch;
}

export function orderRewards({ id, item, count }, coins, basicResearchPoints, shells, capsules): RewardBatch {
  const batch: RewardBatch = { sources: [{
    key: 'order:' + id, category: 'boot.toast.orderRewards', description: () => itemName(item) + ' × ' + compact(count),
  }], items: [] };
  add(batch, 'coin', coins);
  add(batch, 'research-point-basic', basicResearchPoints);
  add(batch, 'decoration-shell', shells);
  add(batch, 'time-capsule', capsules);
  return batch;
}

export function expeditionRewards({ routeId, coinReward, researchReward, capsuleReward }): RewardBatch {
  // A rush spends capsules in the same action. The receipt reports the full payout.
  const route = `merchant.expedition.routes.${routeId}.name`;
  const batch: RewardBatch = { sources: [{
    key: route, category: 'nav.merchantExpedition', description: () => t(route),
  }], items: [] };
  add(batch, 'coin', coinReward);
  add(batch, 'research-point-basic', researchReward);
  add(batch, 'time-capsule', capsuleReward);
  return batch;
}
