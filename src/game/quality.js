import catalog from '../content/game-data.json' with { type: 'json' };
import { accountRandom } from './account-random.js';
import { researchUnlockChanceBasisPoints } from './advancement.js';
import { addUnlockChallenge } from './orders.js';

export const qualityDrawCost = 100n;

// Fixed unlocks by recipe state, in order: the first of these not yet unlocked is the fixed target.
const fixedUnlocks = ['P01', 'C02', 'I02', 'P02'];
const researchIds = Object.keys(catalog.research).filter((id) => Object.hasOwn(catalog.items, id)).sort();
const unlockChanceScale = 10000n;

export function qualityDrawOffer(world, mode = 'single') {
  if (mode !== 'single' && mode !== 'all') return null;
  const funded = world.basicResearchPoints / qualityDrawCost;
  const count = mode === 'all' ? funded : 1n;
  return { mode, count, cost: count * qualityDrawCost, sequence: world.qualityDraws,
    unlockChanceBasisPoints: researchUnlockChanceBasisPoints(world),
    affordable: count > 0n && count <= funded && world.unlocked.length > 0 && Boolean(world.accountSeed) };
}

// Unlockable pool: research nodes not unlocked whose prerequisites are all unlocked (sorted by ID).
const unlockable = (unlocked) => researchIds.filter((id) =>
  !unlocked.has(id) && catalog.research[id].requires.every((required) => unlocked.has(required)));

// The recipe one draw unlocks, or null for a quality draw. The first fixed unlock not yet unlocked is unlocked
// when it is in the pool; when it is not in the pool, or all fixed unlocks are unlocked, the draw unlocks with
// the given chance (basis points), uniformly from the pool.
function unlockTarget(world, unlocked, pool, chance, sequence) {
  if (!pool.length) return null;
  const fixed = fixedUnlocks.find((id) => !unlocked.has(id));
  if (fixed !== undefined && pool.includes(fixed)) return fixed;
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
    ['mode', 'count', 'cost', 'sequence'].some((key) => offer[key] !== expectedOffer?.[key]))) return false;

  const chance = BigInt(offer.unlockChanceBasisPoints);
  const unlocked = new Set(world.unlocked);
  const newlyUnlocked = [];
  const gains = {};
  let ids;
  let levels;
  let minimum;
  let minimumCount;
  let candidateCount;
  const rebuild = () => {
    ids = [...unlocked].sort();
    levels = ids.map((id) => BigInt(world.quality[id] ?? '1') + (gains[id] ?? 0n));
    minimum = levels.reduce((left, right) => left < right ? left : right);
    minimumCount = levels.filter((level) => level === minimum).length;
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
    levels[index] += 1n;
    gains[ids[index]] = (gains[ids[index]] ?? 0n) + 1n;
    if (previous === minimum && --minimumCount === 0) {
      minimum += 1n;
      minimumCount = levels.filter((level) => level === minimum).length;
    }
  }
  for (const id of Object.keys(gains)) world.quality[id] = (BigInt(world.quality[id] ?? '1') + gains[id]).toString();
  world.basicResearchPoints -= offer.cost;
  world.qualityDraws += offer.count;
  if (newlyUnlocked.length) {
    world.unlocked = [...world.unlocked, ...newlyUnlocked];
    for (const id of newlyUnlocked) addUnlockChallenge(world, id);
  }
  return { count: offer.count, gains, unlocked: newlyUnlocked };
}
