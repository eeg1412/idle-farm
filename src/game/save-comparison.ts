import { purchasedTechLevels } from './advancement.ts';
import { achievementIds } from './objectives.ts';
import { catalog } from './world.ts';

// Compares two saves of one player when both went on separately (docs/tasks/2026-12-28-cloud-save.md#选择存档).

export type SaveProgress = {
  // Lasting progress: never falls, whatever the player spends or sells.
  runs: number;
  techLevels: number;
  unlocked: number;
  lifetimeRevenue: bigint;
  achievements: number;
  // What the estate holds now. Spending lowers it, so it takes no part in the recommendation.
  coins: bigint;
  lines: number;
  basicResearchPoints: bigint;
  researchPoints: bigint;
};

export type SaveSideId = 'local' | 'cloud';

export const lastingProgressKeys = ['runs', 'techLevels', 'unlocked', 'lifetimeRevenue', 'achievements'] as const;

export function saveProgress(world): SaveProgress {
  const rewarded = new Set(world.taskRewards ?? []);
  const slots = [...Object.values(world.facilities), ...Object.values(world.stations)] as any[][];
  return {
    runs: world.completedRuns,
    techLevels: purchasedTechLevels(world),
    unlocked: world.unlocked.filter((id) => catalog.items[id]).length,
    lifetimeRevenue: world.stats.lifetimeRevenue,
    achievements: achievementIds.filter((id) => rewarded.has(id)).length,
    coins: world.coins,
    lines: slots.reduce((sum, list) => sum + list.length, 0),
    basicResearchPoints: world.basicResearchPoints ?? 0n,
    researchPoints: world.researchPoints,
  };
}

/** The side ahead in one kind of lasting progress. Revenue counts from 1% on: a smaller gap is a few sales. */
export function progressLeader(key: typeof lastingProgressKeys[number], local: SaveProgress, cloud: SaveProgress): SaveSideId | undefined {
  if (key === 'lifetimeRevenue') {
    const [a, b] = [local.lifetimeRevenue, cloud.lifetimeRevenue];
    const gap = a > b ? a - b : b - a;
    if (gap === 0n || gap * 100n < (a > b ? b : a)) return undefined;
    return a > b ? 'local' : 'cloud';
  }
  return local[key] === cloud[key] ? undefined : local[key] > cloud[key] ? 'local' : 'cloud';
}

export type SaveRecommendation = { side: SaveSideId; reason: 'progress' | 'time' };

/**
 * Recommends the save ahead in more kinds of lasting progress; with equal counts, the one played last.
 * Returns undefined when neither tells them apart.
 */
export function recommendSave(local: SaveProgress & { at?: number }, cloud: SaveProgress & { at?: number }): SaveRecommendation | undefined {
  let lead = 0;
  for (const key of lastingProgressKeys) {
    const side = progressLeader(key, local, cloud);
    if (side) lead += side === 'local' ? 1 : -1;
  }
  if (lead) return { side: lead > 0 ? 'local' : 'cloud', reason: 'progress' };
  if (local.at === undefined || cloud.at === undefined || local.at === cloud.at) return undefined;
  return { side: local.at > cloud.at ? 'local' : 'cloud', reason: 'time' };
}
