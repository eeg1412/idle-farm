import { accountRandom } from './account-random.js';
import { grantCapsules } from './capsules.js';
import { dailyBonusReward, dailyTaskPool, recordAchievementStat } from './daily-task-pool.js';
import { expeditionStatus } from './expedition.js';
import { managerIds, managerStatus } from './managers.js';
import { marketIsActive, validCalendarDay } from './market.js';
import { merchantStatus } from './merchant.js';
import { activeGuideTask } from './objectives.js';

const dailyCount = 3;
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

export function settleDailyTasks(world) {
  const result = { ids: [], bonus: false, basicResearchPoints: 0n, capsules: 0n };
  const daily = world.dailyTasks;
  if (!daily.tasks.length || daily.bonusRewarded) return result;
  function pay(reward) {
    world.basicResearchPoints += reward.basicResearchPoints;
    result.basicResearchPoints += reward.basicResearchPoints;
    result.capsules += grantCapsules(world, reward.capsules).added;
  }
  const tasks = daily.tasks.map((entry) => {
    const reward = byId.get(entry.id);
    if (entry.rewarded || entry.progress !== reward.target) return entry;
    pay(reward);
    result.ids.push(entry.id);
    return { ...entry, rewarded: true };
  });
  if (tasks.length === dailyCount && tasks.every((entry) => entry.rewarded)) {
    pay(dailyBonusReward);
    result.bonus = true;
    recordAchievementStat(world, 'dailyClears', 1n);
  }
  if (result.ids.length || result.bonus) world.dailyTasks = { day: daily.day, tasks, bonusRewarded: result.bonus };
  return result;
}
