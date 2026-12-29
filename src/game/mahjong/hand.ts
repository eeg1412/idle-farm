import {
  TILE_TYPE_COUNT,
  TERMINAL_AND_HONOR_TYPES,
  isTileActiveInMode,
  tileRank,
  type MahjongMode,
  type TileInstance,
  type TileType,
} from './tiles.ts';

export type MeldKind = 'chi' | 'pon' | 'ankan' | 'daiminkan' | 'kakan';

export type Meld = {
  readonly kind: MeldKind;
  readonly tiles: readonly TileInstance[];
  readonly calledTile?: TileInstance;
  readonly fromSeat?: number;
};

export type WaitKind = 'ryanmen' | 'kanchan' | 'penchan' | 'shanpon' | 'tanki';

export type DecomposedGroup = {
  readonly kind: 'seq' | 'triplet';
  readonly tile: TileType;
  readonly open: boolean;
  readonly isKan?: boolean;
};

export type StandardDecomposition = {
  readonly pair: TileType;
  readonly groups: readonly DecomposedGroup[];
  readonly winGroupIndex: number;
  readonly waitKind: WaitKind;
};

export function toCounts(tiles: readonly TileInstance[]): number[] {
  const counts = new Array<number>(TILE_TYPE_COUNT).fill(0);
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i].type;
    if (t >= 0 && t < TILE_TYPE_COUNT) {
      counts[t]++;
    }
  }
  return counts;
}

/**
 * Computes maximum taatsu (proto-melds: pair, adjacent, or 1-gap) achievable
 * from the remaining tiles of a single 9-tile suit.
 * Disallows forming a pair-taatsu on a tile type that already has 4 copies
 * in the original hand (since a 5th copy cannot be drawn).
 */
function calcSuitMaxTaatsu(
  c: number[],
  origSuitCounts: number[],
  cap: number,
): number {
  if (cap <= 0) return 0;
  let rem = 0;
  for (let i = 0; i < 9; i++) rem += c[i];
  if (rem < 2) return 0;

  let best = 0;

  function dfs(idx: number, current: number, left: number): void {
    if (current > best) best = current;
    if (best >= cap) return;
    if (current + (left >> 1) <= best) return;

    while (idx < 9 && c[idx] === 0) idx++;
    if (idx >= 9) return;

    // 1. Pair taatsu (only if a 3rd copy can still be drawn)
    if (c[idx] >= 2 && origSuitCounts[idx] < 4) {
      c[idx] -= 2;
      dfs(idx, current + 1, left - 2);
      c[idx] += 2;
      if (best >= cap) return;
    }

    // 2. Adjacent taatsu (ryanmen / penchan)
    if (idx <= 7 && c[idx + 1] >= 1) {
      c[idx]--;
      c[idx + 1]--;
      dfs(idx, current + 1, left - 2);
      c[idx]++;
      c[idx + 1]++;
      if (best >= cap) return;
    }

    // 3. Gap taatsu (kanchan)
    if (idx <= 6 && c[idx + 2] >= 1) {
      c[idx]--;
      c[idx + 2]--;
      dfs(idx, current + 1, left - 2);
      c[idx]++;
      c[idx + 2]++;
      if (best >= cap) return;
    }

    // 4. Skip all remaining copies of c[idx]
    const skipped = c[idx];
    dfs(idx + 1, current, left - skipped);
  }

  dfs(0, 0, rem);
  return best;
}

// One turn analyses hundreds of hands that differ in one or two tiles, so most suits repeat.
const SUIT_TABLE_LIMIT = 16384;
const suitTables = new Map<number, readonly number[]>();

/**
 * For a single 9-tile suit, computes `maxT[m]` = maximum taatsu count achievable
 * alongside `m` extracted melds (`m = 0..4`), or `-1` if `m` melds cannot be formed.
 */
function solveSuit(
  counts: readonly number[],
  origCounts: readonly number[],
  offset: number,
  maxNeeded: number,
): readonly number[] {
  // `origCounts` only matters where all four copies are held. That is visible in `counts` except
  // for the rank the head was taken from, of which there is at most one.
  let code = 0;
  let headRank = 0;
  for (let i = 0; i < 9; i++) {
    const c = counts[offset + i];
    // Five copies do not fit the base-5 code
    if (c > 4) return computeSuitTable(counts, origCounts, offset, maxNeeded);
    if (c < 4 && origCounts[offset + i] >= 4) headRank = i + 1;
    code = code * 5 + c;
  }
  const key = (code * 10 + headRank) * 5 + maxNeeded;
  let table = suitTables.get(key);
  if (table === undefined) {
    table = computeSuitTable(counts, origCounts, offset, maxNeeded);
    if (suitTables.size >= SUIT_TABLE_LIMIT) suitTables.clear();
    suitTables.set(key, table);
  }
  return table;
}

function computeSuitTable(
  counts: readonly number[],
  origCounts: readonly number[],
  offset: number,
  maxNeeded: number,
): number[] {
  const c = [
    counts[offset],
    counts[offset + 1],
    counts[offset + 2],
    counts[offset + 3],
    counts[offset + 4],
    counts[offset + 5],
    counts[offset + 6],
    counts[offset + 7],
    counts[offset + 8],
  ];
  const orig = [
    origCounts[offset],
    origCounts[offset + 1],
    origCounts[offset + 2],
    origCounts[offset + 3],
    origCounts[offset + 4],
    origCounts[offset + 5],
    origCounts[offset + 6],
    origCounts[offset + 7],
    origCounts[offset + 8],
  ];
  const maxT = [-1, -1, -1, -1, -1];

  function searchMelds(idx: number, melds: number, onlySeqAtIdx: boolean): void {
    while (idx < 9 && c[idx] === 0) {
      idx++;
      onlySeqAtIdx = false;
    }
    if (idx >= 9 || melds >= maxNeeded) {
      const cap = maxNeeded - melds;
      if (maxT[melds] < cap) {
        const t = cap > 0 ? calcSuitMaxTaatsu(c, orig, cap) : 0;
        if (t > maxT[melds]) maxT[melds] = t;
      }
      return;
    }

    // Try triplet at idx (before sequences at idx to avoid duplicate multisets)
    if (!onlySeqAtIdx && c[idx] >= 3) {
      c[idx] -= 3;
      searchMelds(idx, melds + 1, false);
      c[idx] += 3;
    }

    // Try sequence starting at idx
    if (idx <= 6 && c[idx + 1] >= 1 && c[idx + 2] >= 1) {
      c[idx]--;
      c[idx + 1]--;
      c[idx + 2]--;
      searchMelds(idx, melds + 1, true);
      c[idx]++;
      c[idx + 1]++;
      c[idx + 2]++;
    }

    // Try leaving idx without extracting further melds at idx
    searchMelds(idx + 1, melds, false);
  }

  searchMelds(0, 0, false);
  return maxT;
}

function solveHonors(counts: readonly number[], origCounts: readonly number[]): [number, number] {
  let melds = 0;
  let taatsu = 0;
  for (let i = 27; i < TILE_TYPE_COUNT; i++) {
    const c = counts[i];
    if (c >= 3) {
      melds++;
    } else if (c === 2 && origCounts[i] < 4) {
      taatsu++;
    }
  }
  return [melds, taatsu];
}

function combineSuitTables(
  s0: readonly number[],
  s1: readonly number[],
  s2: readonly number[],
  hm: number,
  ht: number,
  needed: number,
  hasHead: boolean,
): number {
  let best = 8;
  const headBonus = hasHead ? 1 : 0;
  for (let m0 = 0; m0 <= needed; m0++) {
    const t0 = s0[m0];
    if (t0 < 0) continue;
    for (let m1 = 0; m1 <= needed - m0; m1++) {
      const t1 = s1[m1];
      if (t1 < 0) continue;
      for (let m2 = 0; m2 <= needed - m0 - m1; m2++) {
        const t2 = s2[m2];
        if (t2 < 0) continue;
        const m = Math.min(needed, m0 + m1 + m2 + hm);
        const t = Math.min(needed - m, t0 + t1 + t2 + ht);
        const shanten = (needed - m) * 2 - t - headBonus;
        if (shanten < best) best = shanten;
      }
    }
  }
  return best;
}

function canFormAllMelds(counts: readonly number[], needed: number): boolean {
  let remaining = needed;
  for (let i = 27; i < TILE_TYPE_COUNT; i++) {
    if (counts[i] === 3) {
      remaining--;
    } else if (counts[i] !== 0) {
      return false;
    }
  }
  for (let suit = 0; suit < 3; suit++) {
    const off = suit * 9;
    const c = [
      counts[off],
      counts[off + 1],
      counts[off + 2],
      counts[off + 3],
      counts[off + 4],
      counts[off + 5],
      counts[off + 6],
      counts[off + 7],
      counts[off + 8],
    ];
    let suitSum = 0;
    for (let i = 0; i < 9; i++) suitSum += c[i];
    if (suitSum % 3 !== 0) return false;
    const suitMelds = suitSum / 3;
    if (!canDecomposeSuitExact(c, 0)) return false;
    remaining -= suitMelds;
  }
  return remaining === 0;
}

function canDecomposeSuitExact(c: number[], idx: number): boolean {
  while (idx < 9 && c[idx] === 0) idx++;
  if (idx >= 9) return true;
  if (c[idx] >= 3) {
    c[idx] -= 3;
    const ok = canDecomposeSuitExact(c, idx);
    c[idx] += 3;
    if (ok) return true;
  }
  if (idx <= 6 && c[idx + 1] >= 1 && c[idx + 2] >= 1) {
    c[idx]--;
    c[idx + 1]--;
    c[idx + 2]--;
    const ok = canDecomposeSuitExact(c, idx);
    c[idx]++;
    c[idx + 1]++;
    c[idx + 2]++;
    if (ok) return true;
  }
  return false;
}

function isStandardComplete(counts: number[], needed: number): boolean {
  for (let p = 0; p < TILE_TYPE_COUNT; p++) {
    if (counts[p] < 2) continue;
    counts[p] -= 2;
    const ok = canFormAllMelds(counts, needed);
    counts[p] += 2;
    if (ok) return true;
  }
  return false;
}

export function calcStandardShanten(
  counts: readonly number[],
  openMeldCount: number,
): number {
  const needed = Math.max(0, 4 - openMeldCount);
  const work = counts.slice(0, TILE_TYPE_COUNT);
  while (work.length < TILE_TYPE_COUNT) work.push(0);
  const origCounts = work.slice();

  let totalTiles = 0;
  let hasFour = false;
  for (let i = 0; i < TILE_TYPE_COUNT; i++) {
    totalTiles += work[i];
    if (work[i] >= 4) hasFour = true;
  }

  const base0 = solveSuit(work, origCounts, 0, needed);
  const base1 = solveSuit(work, origCounts, 9, needed);
  const base2 = solveSuit(work, origCounts, 18, needed);
  const [baseHm, baseHt] = solveHonors(work, origCounts);

  let best = combineSuitTables(base0, base1, base2, baseHm, baseHt, needed, false);

  for (let p = 0; p < TILE_TYPE_COUNT; p++) {
    if (work[p] < 2) continue;
    work[p] -= 2;
    let s0 = base0;
    let s1 = base1;
    let s2 = base2;
    let hm = baseHm;
    let ht = baseHt;
    if (p < 9) {
      s0 = solveSuit(work, origCounts, 0, needed);
    } else if (p < 18) {
      s1 = solveSuit(work, origCounts, 9, needed);
    } else if (p < 27) {
      s2 = solveSuit(work, origCounts, 18, needed);
    } else {
      [hm, ht] = solveHonors(work, origCounts);
    }
    const candidate = combineSuitTables(s0, s1, s2, hm, ht, needed, true);
    if (candidate < best) best = candidate;
    work[p] += 2;
    if (best === -1) return -1;
  }

  // Guard against dead 4-of-a-kind tanki (e.g., 1111m + 3 triplets where no 5th 1m exists)
  if (best === 0 && hasFour && totalTiles === needed * 3 + 1) {
    let hasPlayableWait = false;
    for (let t = 0; t < TILE_TYPE_COUNT; t++) {
      if (work[t] >= 4) continue;
      work[t]++;
      if (isStandardComplete(work, needed)) {
        hasPlayableWait = true;
      }
      work[t]--;
      if (hasPlayableWait) break;
    }
    if (!hasPlayableWait) return 1;
  }

  return best;
}

export function calcChiitoiShanten(
  counts: readonly number[],
  openMeldCount: number,
): number {
  if (openMeldCount > 0) return 99;
  let pairs = 0;
  let kinds = 0;
  for (let i = 0; i < TILE_TYPE_COUNT; i++) {
    const c = counts[i] ?? 0;
    if (c >= 1) kinds++;
    if (c >= 2) pairs++;
  }
  return 6 - pairs + Math.max(0, 7 - kinds);
}

export function calcKokushiShanten(
  counts: readonly number[],
  openMeldCount: number,
): number {
  if (openMeldCount > 0) return 99;
  let unique = 0;
  let hasPair = false;
  for (let i = 0; i < TERMINAL_AND_HONOR_TYPES.length; i++) {
    const c = counts[TERMINAL_AND_HONOR_TYPES[i]] ?? 0;
    if (c >= 1) unique++;
    if (c >= 2) hasPair = true;
  }
  return 13 - unique - (hasPair ? 1 : 0);
}

export function calcShanten(
  counts: readonly number[],
  openMeldCount: number,
): number {
  const std = calcStandardShanten(counts, openMeldCount);
  if (openMeldCount > 0) return std;
  const chiitoi = calcChiitoiShanten(counts, 0);
  const kokushi = calcKokushiShanten(counts, 0);
  return Math.min(std, chiitoi, kokushi);
}

export function getWaitingTiles(
  counts: readonly number[],
  openMeldCount: number,
  mode: MahjongMode,
): TileType[] {
  const work = counts.slice(0, TILE_TYPE_COUNT);
  while (work.length < TILE_TYPE_COUNT) work.push(0);

  // Taking any tile out of a complete hand leaves shanten 0 or less, so no draw completes a hand above 0.
  if (calcShanten(work, openMeldCount) > 0) return [];

  const waits: TileType[] = [];
  for (let t = 0; t < TILE_TYPE_COUNT; t++) {
    if (!isTileActiveInMode(t, mode) || work[t] >= 4) continue;
    work[t]++;
    if (calcShanten(work, openMeldCount) === -1) {
      waits.push(t);
    }
    work[t]--;
  }
  return waits;
}

export function getDiscardTenpaiMap(
  hand: readonly TileInstance[],
  openMeldCount: number,
  mode: MahjongMode,
): Map<TileType, TileType[]> {
  const counts = toCounts(hand);
  const result = new Map<TileType, TileType[]>();

  for (let t = 0; t < TILE_TYPE_COUNT; t++) {
    if (counts[t] === 0) continue;
    counts[t]--;
    const waits = getWaitingTiles(counts, openMeldCount, mode);
    counts[t]++;
    if (waits.length > 0) {
      result.set(t, waits);
    }
  }
  return result;
}

function meldToDecomposedGroup(meld: Meld): DecomposedGroup {
  if (meld.kind === 'chi') {
    let minTile = meld.tiles[0].type;
    for (let i = 1; i < meld.tiles.length; i++) {
      if (meld.tiles[i].type < minTile) minTile = meld.tiles[i].type;
    }
    return { kind: 'seq', tile: minTile, open: true };
  }
  const tile = meld.tiles[0].type;
  if (meld.kind === 'ankan') {
    return { kind: 'triplet', tile, open: false, isKan: true };
  }
  if (meld.kind === 'daiminkan' || meld.kind === 'kakan') {
    return { kind: 'triplet', tile, open: true, isKan: true };
  }
  return { kind: 'triplet', tile, open: true };
}

export function decomposeStandardHands(
  closedCountsWithWin: readonly number[],
  winTile: TileType,
  openMelds: readonly Meld[],
  isTsumo: boolean,
): StandardDecomposition[] {
  const neededClosed = 4 - openMelds.length;
  if (neededClosed < 0) return [];

  const work = closedCountsWithWin.slice(0, TILE_TYPE_COUNT);
  while (work.length < TILE_TYPE_COUNT) work.push(0);

  let totalClosed = 0;
  for (let i = 0; i < TILE_TYPE_COUNT; i++) totalClosed += work[i];
  if (totalClosed !== neededClosed * 3 + 2) return [];
  if (winTile < 0 || winTile >= TILE_TYPE_COUNT || work[winTile] <= 0) return [];

  const openGroups: DecomposedGroup[] = openMelds.map(meldToDecomposedGroup);
  const results: StandardDecomposition[] = [];
  const currentClosed: DecomposedGroup[] = [];

  function emitCompletions(pair: TileType): void {
    // 1. Tanki wait on the pair
    if (pair === winTile) {
      results.push({
        pair,
        groups: [...currentClosed, ...openGroups],
        winGroupIndex: -1,
        waitKind: 'tanki',
      });
    }

    // 2. Completing one of the closed groups containing winTile
    const seenKeys = new Set<string>();
    for (let i = 0; i < currentClosed.length; i++) {
      const g = currentClosed[i];
      if (g.kind === 'triplet') {
        if (g.tile !== winTile) continue;
        const key = `t:${g.tile}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);

        const groups: DecomposedGroup[] = currentClosed.slice();
        if (!isTsumo) {
          groups[i] = { kind: 'triplet', tile: g.tile, open: true };
        }
        groups.push(...openGroups);
        results.push({
          pair,
          groups,
          winGroupIndex: i,
          waitKind: 'shanpon',
        });
      } else {
        const s = g.tile;
        if (winTile < s || winTile > s + 2) continue;
        const key = `s:${s}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);

        let waitKind: WaitKind;
        const sRank = tileRank(s);
        if (winTile === s + 1) {
          waitKind = 'kanchan';
        } else if ((sRank === 1 && winTile === s + 2) || (sRank === 7 && winTile === s)) {
          waitKind = 'penchan';
        } else {
          waitKind = 'ryanmen';
        }
        results.push({
          pair,
          groups: [...currentClosed, ...openGroups],
          winGroupIndex: i,
          waitKind,
        });
      }
    }
  }

  function extractGroups(
    pair: TileType,
    startIdx: number,
    onlySeqAtStart: boolean,
  ): void {
    let idx = startIdx;
    let onlySeq = onlySeqAtStart;
    while (idx < TILE_TYPE_COUNT && work[idx] === 0) {
      idx++;
      onlySeq = false;
    }
    if (idx >= TILE_TYPE_COUNT) {
      if (currentClosed.length === neededClosed) {
        emitCompletions(pair);
      }
      return;
    }

    // Try triplet at idx (ordered before sequence at idx to prevent duplicate multisets)
    if (!onlySeq && work[idx] >= 3) {
      work[idx] -= 3;
      currentClosed.push({ kind: 'triplet', tile: idx, open: false });
      extractGroups(pair, idx, false);
      currentClosed.pop();
      work[idx] += 3;
    }

    // Try sequence starting at idx
    if (idx < 27 && idx % 9 <= 6 && work[idx + 1] >= 1 && work[idx + 2] >= 1) {
      work[idx]--;
      work[idx + 1]--;
      work[idx + 2]--;
      currentClosed.push({ kind: 'seq', tile: idx, open: false });
      extractGroups(pair, idx, true);
      currentClosed.pop();
      work[idx]++;
      work[idx + 1]++;
      work[idx + 2]++;
    }
  }

  for (let pair = 0; pair < TILE_TYPE_COUNT; pair++) {
    if (work[pair] < 2) continue;
    work[pair] -= 2;
    extractGroups(pair, 0, false);
    work[pair] += 2;
  }

  return results;
}
