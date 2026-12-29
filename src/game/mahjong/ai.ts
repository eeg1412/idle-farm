import {
  TILE_TYPE_COUNT,
  doraFromIndicator,
  isDragon,
  isHonor,
  isSimple,
  isTerminal,
  isTileActiveInMode,
  tileSuit,
} from './tiles.ts';
import type { MahjongLength, MahjongMode, TileInstance, TileType } from './tiles.ts';
import {
  calcChiitoiShanten,
  calcKokushiShanten,
  calcShanten,
  calcStandardShanten,
  getWaitingTiles,
  toCounts,
} from './hand.ts';
import type { Meld } from './hand.ts';
import type { ScoreResult } from './yaku.ts';
import type { MahjongCharacterProfile, MahjongDifficulty, MahjongStyleId } from './characters.ts';

export type AiDiscardEntry = {
  readonly tile: TileInstance;
  readonly tsumogiri: boolean;
  readonly isRiichi: boolean;
  called?: boolean;
};

export type AiSeatView = {
  readonly seat: number;
  readonly isHuman: boolean;
  readonly score: number;
  readonly seatWind: number;
  readonly hand: readonly TileInstance[];
  readonly drawnTile: TileInstance | null;
  readonly melds: readonly Meld[];
  readonly discards: readonly AiDiscardEntry[];
  readonly kita: readonly TileInstance[];
  readonly isRiichi: boolean;
  readonly isDoubleRiichi: boolean;
  readonly ippatsuEligible: boolean;
  readonly riichiTurnIndex: number;
  readonly furiten: boolean;
  readonly kuikaeDisallowed: readonly TileType[];
};

export type AiTurnOptions = {
  readonly canTsumo: boolean;
  readonly riichiDiscards: readonly TileType[];
  readonly ankanTypes: readonly TileType[];
  readonly kakanTiles: readonly TileInstance[];
  readonly canKita: boolean;
  readonly canKyuushu: boolean;
  readonly kuikaeDisallowed: readonly TileType[];
};

export type AiReactionOptions = {
  readonly targetTile: TileInstance;
  readonly fromSeat: number;
  readonly canRon: boolean;
  readonly canPon: boolean;
  readonly ponCombos: readonly (readonly TileInstance[])[];
  readonly canDaiminkan: boolean;
  readonly chiCombos: readonly (readonly TileInstance[])[];
};

export type AiEngineView = {
  readonly mode: MahjongMode;
  readonly length: MahjongLength;
  readonly playerCount: number;
  readonly roundWind: number;
  readonly roundNumber: number;
  readonly dealerSeat: number;
  readonly honba: number;
  readonly riichiSticks: number;
  readonly liveWallRemaining: number;
  readonly doraIndicators: readonly TileType[];
  readonly totalKans: number;
  readonly seats: readonly AiSeatView[];
  getSafeTilesAgainstSeat(targetSeat: number): ReadonlySet<TileType>;
  getVisibleTileCounts(forSeat: number): number[];
  getLegalTurnActionsForSeat(seat: number): AiTurnOptions;
  evaluateSimulatedWin(
    seat: number,
    closedWithoutWin: readonly TileInstance[],
    winTile: TileInstance,
    isTsumo: boolean,
  ): ScoreResult;
  nextRandom(): number;
};

export type AiTurnDecision =
  | { readonly kind: 'tsumo' }
  | { readonly kind: 'kyuushu' }
  | { readonly kind: 'kita' }
  | { readonly kind: 'ankan'; readonly type: TileType }
  | { readonly kind: 'kakan'; readonly tileId: number }
  | { readonly kind: 'riichi'; readonly tileId: number }
  | { readonly kind: 'discard'; readonly tileId: number };

export type AiReactionDecision =
  | { readonly kind: 'ron' }
  | { readonly kind: 'daiminkan' }
  | { readonly kind: 'pon'; readonly comboTileIds: number[] }
  | { readonly kind: 'chi'; readonly comboTileIds: number[] }
  | { readonly kind: 'pass' };

function getDoraTypes(state: AiEngineView): Set<TileType> {
  const set = new Set<TileType>();
  for (let i = 0; i < state.doraIndicators.length; i++) {
    set.add(doraFromIndicator(state.doraIndicators[i], state.mode));
  }
  return set;
}

function countHandDora(
  tiles: readonly TileInstance[],
  melds: readonly Meld[],
  kita: readonly TileInstance[],
  state: AiEngineView,
): number {
  const doraList: TileType[] = [];
  for (let i = 0; i < state.doraIndicators.length; i++) {
    doraList.push(doraFromIndicator(state.doraIndicators[i], state.mode));
  }
  let count = kita.length;
  const check = (t: TileInstance): void => {
    if (t.red) count++;
    for (let i = 0; i < doraList.length; i++) {
      if (t.type === doraList[i]) count++;
    }
  };
  for (let i = 0; i < tiles.length; i++) check(tiles[i]);
  for (let i = 0; i < melds.length; i++) {
    for (let j = 0; j < melds[i].tiles.length; j++) check(melds[i].tiles[j]);
  }
  for (let i = 0; i < kita.length; i++) {
    for (let j = 0; j < doraList.length; j++) {
      if (kita[i].type === doraList[j]) count++;
    }
  }
  return count;
}

function getSeatRank(state: AiEngineView, seat: number): number {
  const myScore = state.seats[seat].score;
  let rank = 1;
  for (let i = 0; i < state.playerCount; i++) {
    if (i === seat) continue;
    const other = state.seats[i].score;
    if (other > myScore || (other === myScore && i < seat)) {
      rank++;
    }
  }
  return rank;
}

function isAllLast(state: AiEngineView): boolean {
  const maxWind = state.length === 'east' ? 0 : 1;
  return (
    state.roundWind > maxWind ||
    (state.roundWind === maxWind && state.roundNumber === state.playerCount - 1)
  );
}

function isYakuhaiTile(type: TileType, roundWind: number, seatWind: number): boolean {
  return isDragon(type) || type === 27 + roundWind || type === 27 + seatWind;
}

function computeUkeire(
  counts: number[],
  openMeldCount: number,
  shanten: number,
  visibleCounts: readonly number[],
  mode: MahjongMode,
): { tiles: number; waitTypes: TileType[] } {
  let total = 0;
  const waitTypes: TileType[] = [];
  for (let t = 0; t < TILE_TYPE_COUNT; t++) {
    if (!isTileActiveInMode(t, mode)) continue;
    if (counts[t] >= 4) continue;
    const remaining = Math.max(0, 4 - visibleCounts[t]);
    if (remaining <= 0 && shanten > 0) continue;
    counts[t]++;
    const next = calcShanten(counts, openMeldCount);
    counts[t]--;
    if (next < shanten) {
      total += remaining;
      waitTypes.push(t);
    }
  }
  return { tiles: total, waitTypes };
}

function computeThreatLevel(state: AiEngineView, seat: number): {
  anyRiichi: boolean;
  dealerRiichi: boolean;
  maxThreat: number;
  threats: Array<{ seat: number; weight: number; isRiichi: boolean }>;
} {
  let anyRiichi = false;
  let dealerRiichi = false;
  let maxThreat = 0;
  const threats: Array<{ seat: number; weight: number; isRiichi: boolean }> = [];

  for (let i = 0; i < state.playerCount; i++) {
    if (i === seat) continue;
    const opp = state.seats[i];
    if (opp.isRiichi) {
      anyRiichi = true;
      const w = opp.seatWind === 0 ? 1.25 : 1.0;
      if (opp.seatWind === 0) dealerRiichi = true;
      threats.push({ seat: i, weight: w, isRiichi: true });
      if (w > maxThreat) maxThreat = w;
    } else if (opp.melds.length >= 2) {
      const w = opp.melds.length >= 3 ? 0.85 : state.liveWallRemaining < 30 ? 0.65 : 0.4;
      threats.push({ seat: i, weight: w, isRiichi: false });
      if (w > maxThreat) maxThreat = w;
    } else if (opp.melds.length === 1 && state.liveWallRemaining < 18) {
      threats.push({ seat: i, weight: 0.35, isRiichi: false });
      if (0.35 > maxThreat) maxThreat = 0.35;
    }
  }

  return { anyRiichi, dealerRiichi, maxThreat, threats };
}

function computeTileDanger(
  tile: TileInstance,
  state: AiEngineView,
  threats: readonly { seat: number; weight: number; isRiichi: boolean }[],
  visibleCounts: readonly number[],
  doraSet: ReadonlySet<TileType>,
  difficulty: MahjongDifficulty,
  style: MahjongStyleId,
): number {
  if (threats.length === 0) return 0;
  const t = tile.type;
  const useSuji = difficulty >= 3 || (style === 'ironDefense' && difficulty >= 2);
  const useKabe = difficulty >= 4 || (style === 'ironDefense' && difficulty >= 3);
  let totalDanger = 0;

  for (let i = 0; i < threats.length; i++) {
    const th = threats[i];
    const safeSet = state.getSafeTilesAgainstSeat(th.seat);
    if (safeSet.has(t)) continue;

    let d: number;
    if (difficulty === 1) {
      d = isHonor(t) ? 24 : isTerminal(t) ? 30 : 44;
    } else if (isHonor(t)) {
      const unseen = Math.max(0, 4 - visibleCounts[t]);
      if (unseen === 0) d = 0;
      else if (unseen === 1) d = 8;
      else if (unseen === 2) d = 20;
      else d = 36;
    } else {
      const suitBase = Math.floor(t / 9) * 9;
      const rank = t % 9;
      if (rank === 0 || rank === 8) d = 30;
      else if (rank === 1 || rank === 7) d = 44;
      else if (rank === 2 || rank === 6) d = 55;
      else d = 64;

      if (useSuji) {
        if (rank === 0 && safeSet.has(suitBase + 3)) d = Math.min(d, 14);
        else if (rank === 8 && safeSet.has(suitBase + 5)) d = Math.min(d, 14);
        else if (rank === 1 && safeSet.has(suitBase + 4)) d = Math.min(d, 22);
        else if (rank === 7 && safeSet.has(suitBase + 4)) d = Math.min(d, 22);
        else if (rank === 2 && safeSet.has(suitBase + 5)) d = Math.min(d, 28);
        else if (rank === 6 && safeSet.has(suitBase + 3)) d = Math.min(d, 28);
        else if (rank === 3 && safeSet.has(suitBase + 0) && safeSet.has(suitBase + 6)) d = Math.min(d, 24);
        else if (rank === 4 && safeSet.has(suitBase + 1) && safeSet.has(suitBase + 7)) d = Math.min(d, 24);
        else if (rank === 5 && safeSet.has(suitBase + 2) && safeSet.has(suitBase + 8)) d = Math.min(d, 24);
      }

      if (useKabe) {
        if (rank === 0 && visibleCounts[suitBase + 1] >= 4) d = Math.min(d, 8);
        else if (rank === 0 && visibleCounts[suitBase + 2] >= 4) d = Math.min(d, 14);
        else if (rank === 1 && visibleCounts[suitBase + 2] >= 4) d = Math.min(d, 16);
        else if (rank === 8 && visibleCounts[suitBase + 7] >= 4) d = Math.min(d, 8);
        else if (rank === 8 && visibleCounts[suitBase + 6] >= 4) d = Math.min(d, 14);
        else if (rank === 7 && visibleCounts[suitBase + 6] >= 4) d = Math.min(d, 16);
      }
    }

    if (d > 0) {
      if (doraSet.has(t)) d += 16;
      if (tile.red) d += 12;
    }
    totalDanger += d * th.weight;
  }

  return totalDanger;
}

function evaluateShapeQuality(
  counts: readonly number[],
  tiles: readonly TileInstance[],
  melds: readonly Meld[],
  seatView: AiSeatView,
  state: AiEngineView,
  doraSet: ReadonlySet<TileType>,
  profile: MahjongCharacterProfile,
): number {
  let score = 0;

  // Count suit distribution and yakuhai / dora / tanyao
  let mCount = 0;
  let pCount = 0;
  let sCount = 0;
  let zCount = 0;
  let simpleCount = 0;
  let pairCount = 0;
  let ryanmenCount = 0;
  let doraHeld = 0;

  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    if (t.red) doraHeld++;
    if (doraSet.has(t.type)) doraHeld++;
  }
  for (let t = 0; t < TILE_TYPE_COUNT; t++) {
    const c = counts[t];
    if (c === 0) continue;
    if (t < 9) mCount += c;
    else if (t < 18) pCount += c;
    else if (t < 27) sCount += c;
    else zCount += c;
    if (isSimple(t)) simpleCount += c;
    if (c >= 2) {
      pairCount++;
      if (isYakuhaiTile(t, state.roundWind, seatView.seatWind)) {
        score += c >= 3 ? 35 : 16;
      }
    }
  }
  for (let i = 0; i < melds.length; i++) {
    const first = melds[i].tiles[0].type;
    if (first < 9) mCount += 3;
    else if (first < 18) pCount += 3;
    else if (first < 27) sCount += 3;
    else zCount += 3;
  }

  // Ryanmen & middle-tile connectivity
  for (let suit = 0; suit < 3; suit++) {
    const base = suit * 9;
    for (let r = 1; r <= 6; r++) {
      if (counts[base + r] >= 1 && counts[base + r + 1] >= 1) {
        ryanmenCount++;
      }
    }
  }

  const maxSuit = Math.max(mCount, pCount, sCount);
  const flushConcentration = maxSuit + zCount;
  const totalTiles = mCount + pCount + sCount + zCount;

  // Base universal value
  score += doraHeld * (profile.style === 'bigHand' ? 36 : 24);
  score += ryanmenCount * (profile.difficulty >= 3 ? 11 : 6);

  // Style-specific shaping
  switch (profile.style) {
    case 'riichiAttack':
      score += ryanmenCount * 8;
      if (simpleCount >= totalTiles - 1) score += 16;
      break;
    case 'openSpeed':
      if (simpleCount >= totalTiles - 1) score += 26;
      if (melds.length > 0 && simpleCount === totalTiles) score += 20;
      break;
    case 'ironDefense':
      // Slightly favors keeping safe honors early until needed
      score += ryanmenCount * 5;
      break;
    case 'bigHand':
      if (flushConcentration >= totalTiles - 2) score += 45;
      if (flushConcentration >= totalTiles - 1) score += 40;
      if (melds.length === 0 && calcChiitoiShanten(counts, 0) <= 2) score += 32;
      else if (pairCount >= 4 && melds.length === 0) score += 20;
      if (melds.length === 0 && calcKokushiShanten(counts, 0) <= 3) score += 55;
      break;
    case 'balanced':
      if (flushConcentration >= totalTiles - 1) score += 25;
      if (simpleCount >= totalTiles - 1) score += 14;
      break;
    case 'scientific':
      score += ryanmenCount * 10;
      if (flushConcentration >= totalTiles - 1) score += 32;
      if (simpleCount >= totalTiles - 1) score += 16;
      break;
  }

  return score;
}

function shouldFold(
  ownShanten: number,
  ownDora: number,
  threat: ReturnType<typeof computeThreatLevel>,
  state: AiEngineView,
  seat: number,
  profile: MahjongCharacterProfile,
): boolean {
  if (threat.maxThreat <= 0) return false;
  if (!threat.anyRiichi && threat.maxThreat < 0.7) return false;

  const rank = getSeatRank(state, seat);
  const allLast = isAllLast(state);

  // Lv.1 rarely folds properly
  if (profile.difficulty === 1) {
    return threat.anyRiichi && ownShanten >= 3 && state.liveWallRemaining < 25;
  }

  // All-Last special awareness at Lv.4
  if (profile.difficulty >= 4 && allLast) {
    if (rank === 1 && state.seats[seat].score >= (state.mode === '4p' ? 30000 : 40000)) {
      if (threat.anyRiichi && ownShanten >= 1) return true;
    }
    if (rank === state.playerCount) {
      // Last place in All-Last: push unless hopeless
      if (ownShanten <= 1) return false;
    }
  }

  switch (profile.style) {
    case 'ironDefense':
      if (threat.anyRiichi) {
        if (ownShanten >= 1) return true;
        if (ownShanten === 0 && ownDora === 0 && threat.dealerRiichi) return true;
      }
      return threat.maxThreat >= 0.8 && ownShanten >= 2;
    case 'riichiAttack':
      if (threat.anyRiichi && ownShanten >= 2 && state.liveWallRemaining < 32) return true;
      return threat.anyRiichi && ownShanten >= 3;
    case 'openSpeed':
      if (threat.anyRiichi && ownShanten >= 2) return true;
      if (threat.anyRiichi && ownShanten === 1 && ownDora === 0 && state.liveWallRemaining < 20) return true;
      return false;
    case 'bigHand':
      if (threat.anyRiichi && ownShanten >= 2 && ownDora < 3) return true;
      if (threat.anyRiichi && ownShanten === 1 && ownDora < 1 && state.liveWallRemaining < 22) return true;
      return false;
    case 'balanced':
      if (threat.anyRiichi && ownShanten >= 2) return true;
      if (threat.anyRiichi && ownShanten === 1 && ownDora < 2 && state.liveWallRemaining < 24) return true;
      return false;
    case 'scientific':
      if (threat.anyRiichi && ownShanten >= 2) return true;
      if (threat.anyRiichi && ownShanten === 1 && ownDora < 2 && state.liveWallRemaining < 28) return true;
      if (threat.maxThreat >= 0.85 && ownShanten >= 2 && state.liveWallRemaining < 20) return true;
      return false;
  }
}

function shouldDeclareRiichi(
  seat: number,
  discardTile: TileInstance,
  remainingHand: readonly TileInstance[],
  waits: readonly TileType[],
  state: AiEngineView,
  profile: MahjongCharacterProfile,
): boolean {
  if (waits.length === 0) return false;

  // Tactical damaten check for Lv.4 or scientific/ironDefense Lv.3+
  const canConsiderDamaten =
    profile.difficulty >= 4 ||
    (profile.difficulty >= 3 && (profile.style === 'scientific' || profile.style === 'ironDefense'));

  if (!canConsiderDamaten) {
    return true;
  }

  let minNonRiichiHan = 99;
  let allHaveYaku = true;
  for (let i = 0; i < waits.length; i++) {
    const fakeTile: TileInstance = { id: -1, type: waits[i] };
    const res = state.evaluateSimulatedWin(seat, remainingHand, fakeTile, false);
    if (!res.valid) {
      allHaveYaku = false;
      minNonRiichiHan = 0;
      break;
    }
    if (res.han < minNonRiichiHan) minNonRiichiHan = res.han;
  }

  if (!allHaveYaku) {
    // Must Riichi to guarantee yaku on Ron
    return true;
  }

  // Already Mangan+ without Riichi -> Damaten is strictly strong!
  if (minNonRiichiHan >= 4 && waits.length >= 2) {
    return false;
  }
  if (minNonRiichiHan >= 5) {
    return false;
  }

  // Protecting 1st place in All-Last with a valid non-Riichi hand
  const rank = getSeatRank(state, seat);
  if (
    isAllLast(state) &&
    rank === 1 &&
    state.seats[seat].score >= (state.mode === '4p' ? 30000 : 40000) &&
    minNonRiichiHan >= 1
  ) {
    return false;
  }

  // Suppress unused variable warning while keeping signature clean
  void discardTile;
  return true;
}

export function chooseAiTurnAction(
  engineState: AiEngineView,
  seat: number,
  profile: MahjongCharacterProfile,
): AiTurnDecision {
  const seatView = engineState.seats[seat];
  const legal = engineState.getLegalTurnActionsForSeat(seat);

  // 1. Always Tsumo when legal
  if (legal.canTsumo) {
    return { kind: 'tsumo' };
  }

  const fullHand: TileInstance[] = seatView.drawnTile
    ? seatView.hand.concat(seatView.drawnTile)
    : seatView.hand.slice();
  const fullCounts = toCounts(fullHand);

  // 2. Kyuushu Kyuuhai
  if (legal.canKyuushu) {
    const kokuShanten = calcKokushiShanten(fullCounts, 0);
    // Keep if 3-shanten or closer to Kokushi (10+ unique terminals/honors)
    if (kokuShanten > 3) {
      return { kind: 'kyuushu' };
    }
  }

  // 3. 3P Kita
  if (legal.canKita) {
    const kokuShanten = calcKokushiShanten(fullCounts, seatView.melds.length);
    const keepForKokushi = seatView.melds.length === 0 && kokuShanten <= 3 && fullCounts[30] === 1;
    if (!keepForKokushi) {
      return { kind: 'kita' };
    }
  }

  const threat = computeThreatLevel(engineState, seat);

  // 4. Ankan
  if (legal.ankanTypes.length > 0) {
    const currentShanten = calcShanten(fullCounts, seatView.melds.length);
    for (let i = 0; i < legal.ankanTypes.length; i++) {
      const t = legal.ankanTypes[i];
      if (seatView.isRiichi) {
        return { kind: 'ankan', type: t };
      }
      if (threat.anyRiichi && profile.style === 'ironDefense') continue;
      const testCounts = fullCounts.slice();
      testCounts[t] -= 4;
      const afterShanten = calcStandardShanten(testCounts, seatView.melds.length + 1);
      if (afterShanten <= currentShanten) {
        if (!threat.anyRiichi || currentShanten <= 0 || profile.style === 'riichiAttack' || profile.style === 'bigHand') {
          return { kind: 'ankan', type: t };
        }
      }
    }
  }

  // 5. Kakan
  if (legal.kakanTiles.length > 0) {
    if (!threat.anyRiichi || profile.style === 'riichiAttack' || profile.style === 'bigHand') {
      return { kind: 'kakan', tileId: legal.kakanTiles[0].id };
    }
  }

  // 6. If already in Riichi, must discard drawnTile
  if (seatView.isRiichi && seatView.drawnTile) {
    return { kind: 'discard', tileId: seatView.drawnTile.id };
  }

  // 7. Choose best legal discard
  const visibleCounts = engineState.getVisibleTileCounts(seat);
  const doraSet = getDoraTypes(engineState);
  const ownDora = countHandDora(fullHand, seatView.melds, seatView.kita, engineState);
  const disallowed = new Set<TileType>(legal.kuikaeDisallowed);
  const riichiDiscardSet = new Set<TileType>(legal.riichiDiscards);
  const ownDiscardSet = new Set<TileType>(seatView.discards.map((d) => d.tile.type));

  // Filter legal discards (deduplicate by tile type + red flag, preferring non-red when discarding)
  const legalTiles = fullHand.filter((t) => !disallowed.has(t.type));
  const candidates = legalTiles.length > 0 ? legalTiles : fullHand;

  // Compute current best achievable shanten across discards
  let minShanten = 8;
  const candidateMetrics: Array<{
    tile: TileInstance;
    shanten: number;
    ukeire: number;
    waits: TileType[];
    danger: number;
    shapeScore: number;
    remainingHand: TileInstance[];
  }> = [];

  const seenKey = new Set<string>();
  // A red five and a plain five leave the same tile counts behind
  const shapeByType = new Map<TileType, { shanten: number; ukeire: ReturnType<typeof computeUkeire> }>();
  // Sort so non-red copies are considered before red copies of the same type
  const orderedCandidates = candidates.slice().sort((a, b) => {
    if (a.type !== b.type) return a.type - b.type;
    return (a.red ? 1 : 0) - (b.red ? 1 : 0);
  });

  for (let i = 0; i < orderedCandidates.length; i++) {
    const tile = orderedCandidates[i];
    const key = `${tile.type}:${tile.red ? 1 : 0}`;
    if (seenKey.has(key)) continue;
    seenKey.add(key);

    const remainingHand = fullHand.filter((x) => x.id !== tile.id);
    const counts = toCounts(remainingHand);
    let shape = shapeByType.get(tile.type);
    if (!shape) {
      const s = calcShanten(counts, seatView.melds.length);
      shape = {
        shanten: s,
        ukeire: computeUkeire(counts, seatView.melds.length, s, visibleCounts, engineState.mode),
      };
      shapeByType.set(tile.type, shape);
    }
    const { shanten, ukeire: uke } = shape;
    if (shanten < minShanten) minShanten = shanten;

    const danger = computeTileDanger(
      tile,
      engineState,
      threat.threats,
      visibleCounts,
      doraSet,
      profile.difficulty,
      profile.style,
    );
    const shapeScore = evaluateShapeQuality(
      counts,
      remainingHand,
      seatView.melds,
      seatView,
      engineState,
      doraSet,
      profile,
    );

    candidateMetrics.push({
      tile,
      shanten,
      ukeire: uke.tiles,
      waits: uke.waitTypes,
      danger,
      shapeScore,
      remainingHand,
    });
  }

  const folding = shouldFold(minShanten, ownDora, threat, engineState, seat, profile);

  let bestMetric = candidateMetrics[0];
  let bestScore = -1e9;

  for (let i = 0; i < candidateMetrics.length; i++) {
    const m = candidateMetrics[i];
    let evalScore: number;

    if (folding) {
      // Betaori: minimize danger first, break ties by preserving hand shape / avoiding breaking pairs
      evalScore = -m.danger * 100 - m.shanten * 8 + m.shapeScore * 0.2;
      if (m.tile.red) evalScore -= 10;
      if (doraSet.has(m.tile.type)) evalScore -= 8;
    } else {
      const shantenWeight =
        profile.style === 'bigHand' && engineState.liveWallRemaining > 30 ? 780 : 1000;
      const ukeWeight = profile.difficulty >= 3 ? 18 : 12;
      const dangerWeight =
        profile.style === 'ironDefense'
          ? 8.5
          : profile.style === 'scientific'
            ? 5.5
            : profile.style === 'balanced'
              ? 4.5
              : profile.style === 'riichiAttack'
                ? 1.8
                : 3.0;

      evalScore =
        -m.shanten * shantenWeight +
        m.ukeire * ukeWeight +
        m.shapeScore -
        m.danger * dangerWeight;

      // Penalize discarding dora/red 5 slightly when equal
      if (m.tile.red) evalScore -= 24;
      if (doraSet.has(m.tile.type)) evalScore -= 18;

      // If tenpai, verify wait quality (furiten & yaku check for open hands)
      if (m.shanten === 0) {
        const isFuriten = m.waits.some((w) => ownDiscardSet.has(w));
        if (isFuriten) evalScore -= 160;

        if (seatView.melds.some((ml) => ml.kind !== 'ankan')) {
          let validYakuWaits = 0;
          for (let wi = 0; wi < m.waits.length; wi++) {
            const fakeWin: TileInstance = { id: -1, type: m.waits[wi] };
            const sim = engineState.evaluateSimulatedWin(seat, m.remainingHand, fakeWin, false);
            if (sim.valid) {
              validYakuWaits += Math.max(1, 4 - visibleCounts[m.waits[wi]]);
            }
          }
          if (validYakuWaits === 0) {
            evalScore -= 450;
          } else {
            evalScore += validYakuWaits * 14;
          }
        }
      }

      // Add difficulty-scaled soft jitter for Lv.1 and Lv.2
      if (profile.difficulty === 1) {
        evalScore += (engineState.nextRandom() - 0.5) * 160;
      } else if (profile.difficulty === 2) {
        evalScore += (engineState.nextRandom() - 0.5) * 55;
      }
    }

    if (evalScore > bestScore) {
      bestScore = evalScore;
      bestMetric = m;
    }
  }

  // Decide Riichi vs regular discard
  if (!folding && riichiDiscardSet.has(bestMetric.tile.type)) {
    const waits = getWaitingTiles(
      toCounts(bestMetric.remainingHand),
      seatView.melds.length,
      engineState.mode,
    );
    if (shouldDeclareRiichi(seat, bestMetric.tile, bestMetric.remainingHand, waits, engineState, profile)) {
      return { kind: 'riichi', tileId: bestMetric.tile.id };
    }
  }

  return { kind: 'discard', tileId: bestMetric.tile.id };
}

function hasOpenYakuPotential(
  countsAfterCall: readonly number[],
  meldsAfterCall: readonly Meld[],
  seatView: AiSeatView,
  state: AiEngineView,
): { hasGuaranteedYaku: boolean; yakuScore: number } {
  let hasGuaranteedYaku = false;
  let yakuScore = 0;

  // Check yakuhai in melds or closed triplet
  for (let i = 0; i < meldsAfterCall.length; i++) {
    const m = meldsAfterCall[i];
    if (m.kind !== 'chi') {
      const t = m.tiles[0].type;
      if (isYakuhaiTile(t, state.roundWind, seatView.seatWind)) {
        hasGuaranteedYaku = true;
        yakuScore += 45;
        if (t === 27 + state.roundWind && t === 27 + seatView.seatWind) {
          yakuScore += 35;
        }
      }
    }
  }
  for (let t = 27; t < 34; t++) {
    if (countsAfterCall[t] >= 3 && isYakuhaiTile(t, state.roundWind, seatView.seatWind)) {
      hasGuaranteedYaku = true;
      yakuScore += 40;
    } else if (countsAfterCall[t] === 2 && isYakuhaiTile(t, state.roundWind, seatView.seatWind)) {
      yakuScore += 18;
    }
  }

  // Check Tanyao potential
  let nonSimpleInMelds = false;
  let nonSimpleInHand = 0;
  for (let i = 0; i < meldsAfterCall.length; i++) {
    for (let j = 0; j < meldsAfterCall[i].tiles.length; j++) {
      if (!isSimple(meldsAfterCall[i].tiles[j].type)) nonSimpleInMelds = true;
    }
  }
  if (!nonSimpleInMelds) {
    for (let t = 0; t < TILE_TYPE_COUNT; t++) {
      if (countsAfterCall[t] > 0 && !isSimple(t)) nonSimpleInHand += countsAfterCall[t];
    }
    if (nonSimpleInHand === 0) {
      hasGuaranteedYaku = true;
      yakuScore += 38;
    } else if (nonSimpleInHand <= 2) {
      yakuScore += 22;
    }
  }

  // Check Honitsu / Chinitsu potential
  const suitCounts = [0, 0, 0, 0];
  for (let i = 0; i < meldsAfterCall.length; i++) {
    const s = tileSuit(meldsAfterCall[i].tiles[0].type);
    const idx = s === 'm' ? 0 : s === 'p' ? 1 : s === 's' ? 2 : 3;
    suitCounts[idx] += 3;
  }
  for (let t = 0; t < TILE_TYPE_COUNT; t++) {
    if (countsAfterCall[t] === 0) continue;
    const idx = t < 9 ? 0 : t < 18 ? 1 : t < 27 ? 2 : 3;
    suitCounts[idx] += countsAfterCall[t];
  }
  const numberSuitsPresent =
    (suitCounts[0] > 0 ? 1 : 0) + (suitCounts[1] > 0 ? 1 : 0) + (suitCounts[2] > 0 ? 1 : 0);
  const maxNumSuit = Math.max(suitCounts[0], suitCounts[1], suitCounts[2]);
  const total = suitCounts[0] + suitCounts[1] + suitCounts[2] + suitCounts[3];
  if (numberSuitsPresent === 1) {
    hasGuaranteedYaku = true;
    yakuScore += suitCounts[3] === 0 ? 95 : 65;
  } else if (maxNumSuit + suitCounts[3] >= total - 2) {
    yakuScore += 36;
  }

  // Check Toitoi potential
  const allMeldsTriplet = meldsAfterCall.every((m) => m.kind !== 'chi');
  if (allMeldsTriplet) {
    let pairsOrTrips = meldsAfterCall.length;
    for (let t = 0; t < TILE_TYPE_COUNT; t++) {
      if (countsAfterCall[t] >= 2) pairsOrTrips++;
    }
    if (pairsOrTrips >= 4) {
      yakuScore += 32;
    }
  }

  return { hasGuaranteedYaku, yakuScore };
}

export function chooseAiReaction(
  engineState: AiEngineView,
  seat: number,
  profile: MahjongCharacterProfile,
  legalOptions: AiReactionOptions,
): AiReactionDecision {
  // 1. Always Ron when legal
  if (legalOptions.canRon) {
    return { kind: 'ron' };
  }

  const seatView = engineState.seats[seat];
  if (seatView.isRiichi) return { kind: 'pass' };

  const threat = computeThreatLevel(engineState, seat);
  const currentCounts = toCounts(seatView.hand);
  const currentShanten = calcShanten(currentCounts, seatView.melds.length);
  const isAlreadyOpen = seatView.melds.some((m) => m.kind !== 'ankan');
  const doraCount = countHandDora(seatView.hand, seatView.melds, seatView.kita, engineState);

  // If folding hard against Riichi, don't open unless reaching tenpai late
  if (
    threat.anyRiichi &&
    profile.style === 'ironDefense' &&
    currentShanten >= 2
  ) {
    return { kind: 'pass' };
  }

  // 2. Daiminkan (rarely optimal except for bigHand / Lv.1 or when already open & safe)
  if (legalOptions.canDaiminkan) {
    if (
      !threat.anyRiichi &&
      (profile.style === 'bigHand' || profile.difficulty === 1) &&
      (isAlreadyOpen || isYakuhaiTile(legalOptions.targetTile.type, engineState.roundWind, seatView.seatWind))
    ) {
      return { kind: 'daiminkan' };
    }
  }

  // Evaluate calling thresholds by style
  const callThreshold =
    profile.style === 'openSpeed'
      ? 18
      : profile.style === 'balanced'
        ? 36
        : profile.style === 'scientific'
          ? 38
          : profile.style === 'bigHand'
            ? 42
            : profile.style === 'ironDefense'
              ? 48
              : 54; // riichiAttack

  // 3. Evaluate Pon
  if (legalOptions.canPon && legalOptions.ponCombos.length > 0) {
    const combo = legalOptions.ponCombos[0];
    const usedIds = new Set(combo.map((t) => t.id));
    const afterHand = seatView.hand.filter((t) => !usedIds.has(t.id));
    const afterCounts = toCounts(afterHand);
    const newMeld: Meld = {
      kind: 'pon',
      tiles: [legalOptions.targetTile, ...combo],
      calledTile: legalOptions.targetTile,
      fromSeat: legalOptions.fromSeat,
    };
    const nextMelds = seatView.melds.concat(newMeld);

    // Find best post-call shanten after discarding 1 non-kuikae tile
    let bestAfterShanten = 8;
    for (let t = 0; t < TILE_TYPE_COUNT; t++) {
      if (afterCounts[t] <= 0 || t === legalOptions.targetTile.type) continue;
      afterCounts[t]--;
      const s = calcStandardShanten(afterCounts, nextMelds.length);
      afterCounts[t]++;
      if (s < bestAfterShanten) bestAfterShanten = s;
    }

    const improves = bestAfterShanten < currentShanten;
    const { hasGuaranteedYaku, yakuScore } = hasOpenYakuPotential(
      afterCounts,
      nextMelds,
      seatView,
      engineState,
    );
    const isYakuhaiCall = isYakuhaiTile(
      legalOptions.targetTile.type,
      engineState.roundWind,
      seatView.seatWind,
    );
    const reachTenpai = bestAfterShanten === 0 && hasGuaranteedYaku;

    let callScore = yakuScore + doraCount * 14;
    if (improves) callScore += 22;
    if (isAlreadyOpen) callScore += 20;
    if (isYakuhaiCall) callScore += 20;
    if (reachTenpai) callScore += 40;
    if (engineState.liveWallRemaining < 20 && bestAfterShanten === 0) callScore += 30;
    if (threat.anyRiichi && bestAfterShanten >= 1) callScore -= 35;

    // Never open a closed hand without real yaku potential or late tenpai
    const validOpen = isAlreadyOpen || hasGuaranteedYaku || yakuScore >= 32;
    if (validOpen && (improves || isYakuhaiCall || reachTenpai) && callScore >= callThreshold) {
      return { kind: 'pon', comboTileIds: combo.map((t) => t.id) };
    }
  }

  // 4. Evaluate Chi (4p only)
  if (legalOptions.chiCombos.length > 0) {
    let bestChi: { combo: readonly TileInstance[]; score: number } | null = null;
    for (let ci = 0; ci < legalOptions.chiCombos.length; ci++) {
      const combo = legalOptions.chiCombos[ci];
      const usedIds = new Set(combo.map((t) => t.id));
      const afterHand = seatView.hand.filter((t) => !usedIds.has(t.id));
      const afterCounts = toCounts(afterHand);
      const newMeld: Meld = {
        kind: 'chi',
        tiles: [legalOptions.targetTile, ...combo],
        calledTile: legalOptions.targetTile,
        fromSeat: legalOptions.fromSeat,
      };
      const nextMelds = seatView.melds.concat(newMeld);

      let bestAfterShanten = 8;
      for (let t = 0; t < TILE_TYPE_COUNT; t++) {
        if (afterCounts[t] <= 0 || t === legalOptions.targetTile.type) continue;
        afterCounts[t]--;
        const s = calcStandardShanten(afterCounts, nextMelds.length);
        afterCounts[t]++;
        if (s < bestAfterShanten) bestAfterShanten = s;
      }

      if (bestAfterShanten >= currentShanten && !(bestAfterShanten === 0 && currentShanten === 0)) {
        continue;
      }

      const { hasGuaranteedYaku, yakuScore } = hasOpenYakuPotential(
        afterCounts,
        nextMelds,
        seatView,
        engineState,
      );
      if (!isAlreadyOpen && !hasGuaranteedYaku && yakuScore < 34) continue;

      let callScore = yakuScore + doraCount * 14 + (bestAfterShanten < currentShanten ? 18 : 0);
      if (isAlreadyOpen) callScore += 22;
      if (bestAfterShanten === 0 && hasGuaranteedYaku) callScore += 42;
      if (combo.some((t) => t.red) || legalOptions.targetTile.red) callScore += 10;
      if (threat.anyRiichi && bestAfterShanten >= 1) callScore -= 40;

      if (callScore >= callThreshold + 6 && (!bestChi || callScore > bestChi.score)) {
        bestChi = { combo, score: callScore };
      }
    }

    if (bestChi) {
      return { kind: 'chi', comboTileIds: bestChi.combo.map((t) => t.id) };
    }
  }

  return { kind: 'pass' };
}
