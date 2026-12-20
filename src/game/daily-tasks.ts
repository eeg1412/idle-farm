import { accountRandom } from './account-random.ts';
import { grantCapsules } from './capsules.ts';
import { dailyBonusReward, dailyTaskPool, recordAchievementStat } from './daily-task-pool.ts';
import { expeditionStatus } from './expedition.ts';
import { managerIds, managerStatus } from './managers.ts';
import { marketIsActive, validCalendarDay } from './market.ts';
import { merchantStatus } from './merchant.ts';
import { activeGuideTask } from './objectives.ts';

export const dailyCount = 3;
const byId = new Map(dailyTaskPool.map((entry) => [entry.id, entry]));

function eligible(world, id) {
  switch (id) {
    case 'dailyMarket': return marketIsActive(world);
    case 'dailyCapsules': return world.capsules >= 500n;
    case 'dailyReturn': return managerIds.some((role) => managerStatus(world, role)?.claim);
    case 'dailyMerchant': return merchantStatus(world).lockedReason === undefined;
    case 'dailyExpedition': return expeditionStatus(world).unlocked;
    default: return true;
  }
}

export function synchronizeDailyTasks(world, day) {
  if (!validCalendarDay(day) || activeGuideTask(world) !== null) return;
  if (world.dailyTasks.day !== null && day <= world.dailyTasks.day) return;
  settleDailyTasks(world);
  let candidates = dailyTaskPool.filter(({ id }) => eligible(world, id));
  const rng = accountRandom(world.accountSeed, 'daily-tasks:' + day, 0n);
  const tasks = [];
  while (tasks.length < dailyCount) {
    const { id, category } = candidates[Number(rng(BigInt(candidates.length)))];
    tasks.push({ id, progress: 0, rewarded: false });
    candidates = candidates.filter((entry) => entry.category !== category);
  }
  world.dailyTasks = { day, tasks, bonusRewarded: false };
}

export function dailyTaskStatus(world) {
  const { day, tasks, bonusRewarded } = world.dailyTasks;
  const entries = tasks.map(({ id, progress, rewarded }) => {
    const { target, basicResearchPoints, capsules } = byId.get(id);
    return { id, target, progress, rewarded, basicResearchPoints, capsules };
  });
  const progress = entries.filter((entry) => entry.progress === entry.target).length;
  return { day, tasks: entries,
    bonus: { id: 'bonus', target: dailyCount, progress, rewarded: bonusRewarded, ...dailyBonusReward } };
}

// The reward conditions shared by settleDailyTasks and hasUnsettledDailyTasks.
const dailyOpen = (daily) => daily.tasks.length > 0 && !daily.bonusRewarded;
const dailyTaskDue = (entry) => !entry.rewarded && entry.progress === byId.get(entry.id).target;
// The clear bonus pays once all of today's tasks are rewarded, counting those paid in the same settlement.
const dailyBonusDue = (tasks) => tasks.length === dailyCount && tasks.every((entry) => entry.rewarded || dailyTaskDue(entry));

// True when settleDailyTasks(world) would pay any daily task or the clear bonus right now.
// Read-only: it never writes to `world` (docs/tasks/2026-12-17-guided-play.md §10.3, §15.7).
export function hasUnsettledDailyTasks(world) {
  const daily = world.dailyTasks;
  return dailyOpen(daily) && (daily.tasks.some(dailyTaskDue) || dailyBonusDue(daily.tasks));
}

export function settleDailyTasks(world) {
  const result = { ids: [], bonus: false, basicResearchPoints: 0n, capsules: 0n };
  const daily = world.dailyTasks;
  if (!dailyOpen(daily)) return result;
  function pay(reward) {
    world.basicResearchPoints += reward.basicResearchPoints;
    result.basicResearchPoints += reward.basicResearchPoints;
    result.capsules += grantCapsules(world, reward.capsules).added;
  }
  const tasks = daily.tasks.map((entry) => {
    if (!dailyTaskDue(entry)) return entry;
    pay(byId.get(entry.id));
    result.ids.push(entry.id);
    return { ...entry, rewarded: true };
  });
  if (dailyBonusDue(tasks)) {
    pay(dailyBonusReward);
    result.bonus = true;
    recordAchievementStat(world, 'dailyClears', 1n);
  }
  if (result.ids.length || result.bonus) world.dailyTasks = { day: daily.day, tasks, bonusRewarded: result.bonus };
  return result;
}
