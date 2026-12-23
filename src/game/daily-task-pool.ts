// Pool order is part of the seeded draw. Progress is a bounded event count, rewards are account amounts.
const task = (id, category, target) => Object.freeze({
  id, category, target, basicResearchPoints: 150n, capsules: 200n,
});

export const dailyTaskPool = Object.freeze([
  task('dailyOrders', '订单', 2),
  task('dailySell', '仓库', 3),
  task('dailyMarket', '仓库', 1),
  task('dailyResearch', '研究', 5),
  task('dailyUpgrade', '升级', 3),
  task('dailyCapsules', '胶囊', 500),
  task('dailyGift', '角色', 3),
  task('dailyReturn', '角色', 1),
  task('dailyMerchant', '行脚商', 1),
  task('dailyExpedition', '行脚商', 1),
  task('dailySurprise', '拾遗', 2),
]);
export const dailyBonusReward = Object.freeze({ basicResearchPoints: 300n, capsules: 600n });
export const achievementStatKeys = Object.freeze([
  'expeditions', 'merchantTrades', 'marketSales', 'capsulesSpent', 'dailyClears', 'orderPlans', 'returnGifts',
  'shopRestocks', 'shopItemsSold',
]);

// Gift plans and foreground projections share nested records with the live world. Replace changed
// records on the caller's world only, so a discarded simulation cannot advance the real counters.
export function recordDailyEvent(world, id, amount) {
  const daily = world.dailyTasks;
  const entry = daily.tasks.find((item) => item.id === id);
  if (!entry) return;
  const { target } = dailyTaskPool.find((item) => item.id === id);
  if (entry.progress >= target) return;
  const progress = Math.min(target, entry.progress + amount);
  world.dailyTasks = { ...daily, tasks: daily.tasks.map((item) => item === entry ? { ...item, progress } : item) };
}

export function recordAchievementStat(world, key, amount) {
  world.achievementStats = { ...world.achievementStats, [key]: (world.achievementStats?.[key] ?? 0n) + amount };
}

export function recordCapsulesSpent(world, amount) {
  recordAchievementStat(world, 'capsulesSpent', amount);
  recordDailyEvent(world, 'dailyCapsules', Number(amount));
}
