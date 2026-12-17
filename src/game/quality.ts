import catalog from '../content/game-data.json' with { type: 'json' };
import { accountRandom } from './account-random.ts';
import { researchUnlockChanceBasisPoints } from './advancement.ts';
import { recordDailyEvent } from './daily-task-pool.ts';
import { managerPassiveLevel } from './manager-affinity.ts';
import { grantNewItemBoosts } from './market.ts';
import { addUnlockChallenge } from './orders.ts';

export const qualityDrawCost = 100n;

// Fixed unlocks by recipe state, in order: the first of these not yet unlocked is the fixed target.
const fixedUnlocks = [
  'P01', 'C02', 'I02', 'P02',
  'L01', 'F01', 'M01',
  'L02', 'IL01', 'IL02', 'PL01',
  'F02', 'IF01', 'IF02', 'PF01',
  'M02', 'M03', 'IM01', 'IM03', 'PM05',
];
const researchIds = Object.keys(catalog.research).filter((id) => Object.hasOwn(catalog.items, id)).sort();
const unlockChanceScale = 10000n;
const qualityQuoteTerms = ['mode', 'count', 'cost', 'sequence', 'unlockChanceBasisPoints', 'doubleChanceBasisPoints'];

export function qualityDrawOffer(world, mode = 'single') {
  if (mode !== 'single' && mode !== 'all') return null;
  const funded = world.basicResearchPoints / qualityDrawCost;
  const count = mode === 'all' ? funded : 1n;
  return { mode, count, cost: count * qualityDrawCost, sequence: world.qualityDraws,
    unlockChanceBasisPoints: researchUnlockChanceBasisPoints(world),
    doubleChanceBasisPoints: 200 * managerPassiveLevel(world, 'research'),
    affordable: count > 0n && count <= funded && world.unlocked.length > 0 && Boolean(world.accountSeed) };
}

const canUnlock = (unlocked, id) =>
  !unlocked.has(id) && catalog.research[id].requires.every((required) => unlocked.has(required));
const unlockable = (unlocked) => researchIds.filter((id) => canUnlock(unlocked, id));

function fixedUnlockTarget(unlocked) {
  const fixed = fixedUnlocks.find((id) => !unlocked.has(id));
  return fixed !== undefined && canUnlock(unlocked, fixed) ? fixed : null;
}

// The next draw can be guaranteed even though later draws in the same offer use the regular chance.
export function nextUnlockChanceBasisPoints(world) {
  const unlocked = new Set(world.unlocked);
  if (fixedUnlockTarget(unlocked) !== null) return Number(unlockChanceScale);
  return researchIds.some((id) => canUnlock(unlocked, id)) ? researchUnlockChanceBasisPoints(world) : null;
}

// The recipe one draw unlocks, or null for a quality draw. The first fixed unlock not yet unlocked is unlocked
// when it is in the pool; when it is not in the pool, or all fixed unlocks are unlocked, the draw unlocks with
// the given chance (basis points), uniformly from the pool.
function unlockTarget(world, unlocked, pool, chance, sequence) {
  if (!pool.length) return null;
  const fixed = fixedUnlockTarget(unlocked);
  if (fixed !== null) return fixed;
  const uniformBelow = accountRandom(world.accountSeed, 'research-unlock', sequence);
  if (uniformBelow(unlockChanceScale) >= chance) return null;
  return pool[Number(uniformBelow(BigInt(pool.length)))];
}

// Each draw first decides whether it unlocks a recipe; otherwise it raises one unlocked item's quality.
// A recipe unlocked by one draw joins the unlockable pool's prerequisites at once and the quality list from
// the next draw. Each unlocked product gets its unlock challenge in the same transaction.
export function drawQuality(world, mode, expectedOffer) {
  const offer = qualityDrawOffer(world, mode);
  if (!offer?.affordable || (expectedOffer !== undefined &&
    qualityQuoteTerms.some((key) => offer[key] !== expectedOffer?.[key]))) return false;

  const chance = BigInt(offer.unlockChanceBasisPoints);
  const doubleChance = BigInt(offer.doubleChanceBasisPoints);
  const unlocked = new Set(world.unlocked);
  const newlyUnlocked = [];
  const gains = {};
  let ids;
  let levels;
  let minimum;
  let minimumCount;
  let candidateCount;
  const updateMinimum = () => {
    minimum = levels[0];
    minimumCount = 0;
    for (const level of levels) {
      if (level < minimum) {
        minimum = level;
        minimumCount = 1;
      } else if (level === minimum) {
        minimumCount += 1;
      }
    }
  };
  const rebuild = () => {
    ids = [...unlocked].sort();
    levels = ids.map((id) => BigInt(world.quality[id] ?? '1') + (gains[id] ?? 0n));
    updateMinimum();
    candidateCount = BigInt(ids.length);
  };
  rebuild();
  let pool = unlockable(unlocked);
  for (let draw = 0n; draw < offer.count; draw += 1n) {
    const sequence = offer.sequence + draw;
    const target = unlockTarget(world, unlocked, pool, chance, sequence);
    if (target !== null) {
      unlocked.add(target);
      newlyUnlocked.push(target);
      pool = unlockable(unlocked);
      rebuild();
      continue;
    }
    const uniformBelow = accountRandom(world.accountSeed, 'quality', sequence);
    let index;
    do {
      index = Number(uniformBelow(candidateCount));
    } while (uniformBelow(4n + levels[index] - minimum) >= 4n);
    const previous = levels[index];
    const doubled = doubleChance > 0n &&
      accountRandom(world.accountSeed, 'quality-double', sequence)(unlockChanceScale) < doubleChance;
    const gain = doubled ? 2n : 1n;
    levels[index] += gain;
    gains[ids[index]] = (gains[ids[index]] ?? 0n) + gain;
    if (previous === minimum && --minimumCount === 0) updateMinimum();
  }
  for (const id of Object.keys(gains)) world.quality[id] = (BigInt(world.quality[id] ?? '1') + gains[id]).toString();
  world.basicResearchPoints -= offer.cost;
  world.qualityDraws += offer.count;
  if (newlyUnlocked.length) {
    world.unlocked = [...world.unlocked, ...newlyUnlocked];
    for (const id of newlyUnlocked) addUnlockChallenge(world, id);
    // Every newly unlocked item, fixed unlocks included, sells at the new item boost today and tomorrow.
    grantNewItemBoosts(world, newlyUnlocked);
  }
  recordDailyEvent(world, 'dailyResearch', Number(offer.count));
  return { count: offer.count, gains, unlocked: newlyUnlocked };
}
