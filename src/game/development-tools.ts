import catalog from '../content/game-data.json' with { type: 'json' };
import { techDefinitions } from './advancement.ts';
import { managerIds } from './manager-roster.ts';
import { appendLines, lineTechKeys } from './production-lines.ts';

const coinGrant = 1_000_000_000_000n;

export function resetAllWishes(world): boolean {
  const { managers } = world;
  const roles = Object.fromEntries(managerIds.map((id) => [
    id, { ...managers.roles[id], dailyGain: 0n, affinityRemainder: 0n },
  ]));
  world.managers = { ...managers, roles };
  return true;
}

export function grantDevelopmentTools(world) {
  const previous = { ...world.tech };
  world.unlocked = [...new Set([...world.unlocked, ...Object.keys(catalog.items)])];
  for (const { key, maxLevel } of techDefinitions) world.tech[key] = maxLevel;
  for (const [kind, key] of Object.entries(lineTechKeys)) {
    appendLines(world, kind, world.tech[key] - (previous[key] ?? 0));
  }
  world.coins += coinGrant;
  world.decorationShells += 10_000_000n;
  // Development grant: a fixed stock of 144,000 capsules (holdings have no cap).
  world.capsules = 144_000n;
  return true;
}
