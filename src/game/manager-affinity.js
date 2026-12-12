// Cumulative thresholds for levels 0–10 in 1/100 affinity points.
export const managerAffinityThresholds = Object.freeze([
  0n, 30n, 360n, 750n, 1_500n, 3_600n, 8_700n, 18_000n, 36_000n, 66_000n, 109_500n,
].map((points) => points * 100n));
const tableTopLevel = managerAffinityThresholds.length - 1;
const tableTopThreshold = managerAffinityThresholds[tableTopLevel];

// Level 10 and above share the level-10 return rate, capsule range and passive effects.
export const managerRewardLevelCap = 10;

// From level 10, R(L) = 43,500 + 7,500 × (L − 9) points for the next level.
export function managerAffinityThreshold(level) {
  if (level <= tableTopLevel) return managerAffinityThresholds[level];
  const n = BigInt(level - tableTopLevel);
  return tableTopThreshold + (43_500n * n + 3_750n * n * (n + 1n)) * 100n;
}

function integerSquareRoot(value) {
  if (value < 2n) return value;
  let root = 1n << BigInt(Math.ceil(value.toString(2).length / 2));
  for (;;) {
    const next = (root + value / root) >> 1n;
    if (next >= root) return root;
    root = next;
  }
}

export function managerAffinityLevel(affinity) {
  if (affinity < tableTopThreshold) {
    return managerAffinityThresholds.findLastIndex((threshold) => affinity >= threshold);
  }
  // Closed form: largest n with 3,750n² + 47,250n at most the whole points above level 10.
  const excess = affinity / 100n - tableTopThreshold / 100n;
  let n = (integerSquareRoot(47_250n * 47_250n + 15_000n * excess) - 47_250n) / 7_500n;
  const above = (k) => 3_750n * k * k + 47_250n * k;
  while (n > 0n && above(n) > excess) n -= 1n;
  while (above(n + 1n) <= excess) n += 1n;
  return tableTopLevel + Number(n);
}

export function managerPassiveLevel(world, roleId) {
  const roles = world?.managers?.roles;
  if (!roles || !Object.hasOwn(roles, roleId)) return 0;
  const affinity = roles[roleId]?.affinity;
  if (affinity == null || affinity < managerAffinityThresholds[1]) return 0;
  // All levels at or above the cap have the same effect, so no square root is needed.
  return affinity >= tableTopThreshold ? managerRewardLevelCap : managerAffinityLevel(affinity);
}

export function managerOrderDecayFloor(level) {
  return level < 4 ? 50 : level < 8 ? 60 : 70;
}
