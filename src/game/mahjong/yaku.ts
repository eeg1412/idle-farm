import {
  TILE_TYPE_COUNT,
  TERMINAL_AND_HONOR_TYPES,
  doraFromIndicator,
  isDragon,
  isGreenTile,
  isHonor,
  isSimple,
  isTerminal,
  isTerminalOrHonor,
  isWind,
  tileRank,
  tileSuit,
  type MahjongMode,
  type TileInstance,
  type TileType,
} from './tiles.ts';
import {
  decomposeStandardHands,
  toCounts,
  type DecomposedGroup,
  type Meld,
  type StandardDecomposition,
} from './hand.ts';

export type YakuId =
  | 'riichi'
  | 'ippatsu'
  | 'menzenTsumo'
  | 'tanyao'
  | 'pinfu'
  | 'iipeikou'
  | 'yakuhaiRoundWind'
  | 'yakuhaiSeatWind'
  | 'yakuhaiHaku'
  | 'yakuhaiHatsu'
  | 'yakuhaiChun'
  | 'rinshan'
  | 'chankan'
  | 'haitei'
  | 'houtei'
  | 'doubleRiichi'
  | 'chiitoitsu'
  | 'toitoi'
  | 'sanankou'
  | 'sanshokuDoukou'
  | 'sankantsu'
  | 'chanta'
  | 'honroutou'
  | 'ittsu'
  | 'sanshokuDoujun'
  | 'shousangen'
  | 'honitsu'
  | 'junchan'
  | 'ryanpeikou'
  | 'chinitsu'
  | 'dora'
  | 'akaDora'
  | 'uraDora'
  | 'kitaDora'
  | 'tenhou'
  | 'chiihou'
  | 'kokushi'
  | 'suuankou'
  | 'daisangen'
  | 'shousuushii'
  | 'tsuuiisou'
  | 'ryuuiisou'
  | 'chinroutou'
  | 'chuuren'
  | 'suukantsu'
  | 'kazoeYakuman'
  | 'kokushi13'
  | 'suuankouTanki'
  | 'junseiChuuren'
  | 'daisuushii'
  | 'nagashiMangan';

export type YakuEntry = {
  readonly id: YakuId;
  readonly han: number;
  readonly yakuman?: number;
};

export type LimitTier =
  | 'none'
  | 'mangan'
  | 'haneman'
  | 'baiman'
  | 'sanbaiman'
  | 'yakuman'
  | 'doubleYakuman'
  | 'tripleYakuman';

export type WinContext = {
  mode: MahjongMode;
  hand: readonly TileInstance[];
  winTile: TileInstance;
  melds: readonly Meld[];
  kitaCount: number;
  isTsumo: boolean;
  isRiichi: boolean;
  isDoubleRiichi: boolean;
  isIppatsu: boolean;
  isRinshan: boolean;
  isChankan: boolean;
  isHaitei: boolean;
  isHoutei: boolean;
  isTenhou: boolean;
  isChiihou: boolean;
  roundWind: number; // 0=E, 1=S, 2=W, 3=N
  seatWind: number;  // 0=E, 1=S, 2=W, 3=N
  doraIndicators: readonly TileType[];
  uraDoraIndicators: readonly TileType[];
  isDealer: boolean;
  honba: number;
  riichiSticks: number;
};

export type ScoreResult = {
  valid: boolean;
  yaku: YakuEntry[];
  han: number;
  fu: number;
  yakumanCount: number;
  limitTier: LimitTier;
  basePoints: number;
  totalGain: number;
  ronPay: number;
  tsumoDealerPay: number;
  tsumoNonDealerPay: number;
  doraCount: number;
  akaCount: number;
  uraCount: number;
  kitaCount: number;
};

export type YakuCatalogGroup = 'g1' | 'g2' | 'g3' | 'g6' | 'gy' | 'g2y';

export type YakuCatalogEntry = {
  readonly id: YakuId;
  readonly group: YakuCatalogGroup;
  readonly closedOnly?: boolean;
  readonly openDrop?: boolean;
  readonly example: readonly TileType[];
};

const INVALID_SCORE: ScoreResult = Object.freeze({
  valid: false,
  yaku: [],
  han: 0,
  fu: 0,
  yakumanCount: 0,
  limitTier: 'none',
  basePoints: 0,
  totalGain: 0,
  ronPay: 0,
  tsumoDealerPay: 0,
  tsumoNonDealerPay: 0,
  doraCount: 0,
  akaCount: 0,
  uraCount: 0,
  kitaCount: 0,
});

function ceil100(value: number): number {
  return Math.ceil(value / 100) * 100;
}

function calcPayments(
  basePoints: number,
  ctx: WinContext,
): {
  totalGain: number;
  ronPay: number;
  tsumoDealerPay: number;
  tsumoNonDealerPay: number;
} {
  const riichiBonus = 1000 * ctx.riichiSticks;
  if (!ctx.isTsumo) {
    const honbaBonus = (ctx.mode === '3p' ? 200 : 300) * ctx.honba;
    const ronPay = ceil100(basePoints * (ctx.isDealer ? 6 : 4)) + honbaBonus;
    return {
      totalGain: ronPay + riichiBonus,
      ronPay,
      tsumoDealerPay: 0,
      tsumoNonDealerPay: 0,
    };
  }

  const perPlayerHonba = 100 * ctx.honba;
  if (ctx.isDealer) {
    const each = ceil100(basePoints * 2) + perPlayerHonba;
    const payers = ctx.mode === '3p' ? 2 : 3;
    return {
      totalGain: each * payers + riichiBonus,
      ronPay: 0,
      tsumoDealerPay: 0,
      tsumoNonDealerPay: each,
    };
  }

  const dealerPay = ceil100(basePoints * 2) + perPlayerHonba;
  const nonDealerPay = ceil100(basePoints) + perPlayerHonba;
  const nonDealerPayers = ctx.mode === '3p' ? 1 : 2;
  return {
    totalGain: dealerPay + nonDealerPay * nonDealerPayers + riichiBonus,
    ronPay: 0,
    tsumoDealerPay: dealerPay,
    tsumoNonDealerPay: nonDealerPay,
  };
}

function yakumanLimitTier(yakumanCount: number): LimitTier {
  if (yakumanCount >= 3) return 'tripleYakuman';
  if (yakumanCount === 2) return 'doubleYakuman';
  return 'yakuman';
}

function resolveClosedTiles(ctx: WinContext): {
  closedBeforeWin: TileInstance[];
  closedWithWin: TileInstance[];
} {
  const expectedWithWin = (4 - ctx.melds.length) * 3 + 2;
  const winIdIndex = ctx.hand.findIndex((t) => t.id === ctx.winTile.id);

  if (winIdIndex !== -1) {
    const closedWithWin = ctx.hand.slice();
    const closedBeforeWin = ctx.hand.slice();
    closedBeforeWin.splice(winIdIndex, 1);
    return { closedBeforeWin, closedWithWin };
  }

  if (ctx.hand.length === expectedWithWin) {
    const closedWithWin = ctx.hand.slice();
    const closedBeforeWin = ctx.hand.slice();
    let removeIdx = closedBeforeWin.findIndex(
      (t) => t.type === ctx.winTile.type && Boolean(t.red) === Boolean(ctx.winTile.red),
    );
    if (removeIdx === -1) {
      removeIdx = closedBeforeWin.findIndex((t) => t.type === ctx.winTile.type);
    }
    if (removeIdx !== -1) {
      closedBeforeWin.splice(removeIdx, 1);
    }
    return { closedBeforeWin, closedWithWin };
  }

  const closedBeforeWin = ctx.hand.slice();
  const closedWithWin = [...ctx.hand, ctx.winTile];
  return { closedBeforeWin, closedWithWin };
}

function isKokushiShape(counts: readonly number[]): boolean {
  let total = 0;
  for (let i = 0; i < TILE_TYPE_COUNT; i++) total += counts[i];
  if (total !== 14) return false;
  let hasPair = false;
  for (let i = 0; i < TERMINAL_AND_HONOR_TYPES.length; i++) {
    const c = counts[TERMINAL_AND_HONOR_TYPES[i]];
    if (c === 0) return false;
    if (c === 2) hasPair = true;
    else if (c > 2) return false;
  }
  return hasPair;
}

function isChiitoitsuShape(counts: readonly number[]): boolean {
  let pairs = 0;
  for (let i = 0; i < TILE_TYPE_COUNT; i++) {
    if (counts[i] === 2) pairs++;
    else if (counts[i] !== 0) return false;
  }
  return pairs === 7;
}

function checkChuuren(
  closedWithWin: readonly number[],
  closedBeforeWin: readonly number[],
): 'none' | 'chuuren' | 'junseiChuuren' {
  for (let suit = 0; suit < 3; suit++) {
    const off = suit * 9;
    let totalInSuit = 0;
    for (let i = 0; i < 9; i++) totalInSuit += closedWithWin[off + i];
    if (totalInSuit !== 14) continue;
    if (closedWithWin[off] < 3 || closedWithWin[off + 8] < 3) return 'none';
    for (let i = 1; i <= 7; i++) {
      if (closedWithWin[off + i] < 1) return 'none';
    }
    let isJunsei =
      closedBeforeWin[off] === 3 && closedBeforeWin[off + 8] === 3;
    if (isJunsei) {
      for (let i = 1; i <= 7; i++) {
        if (closedBeforeWin[off + i] !== 1) {
          isJunsei = false;
          break;
        }
      }
    }
    return isJunsei ? 'junseiChuuren' : 'chuuren';
  }
  return 'none';
}

function groupHasTerminal(g: DecomposedGroup): boolean {
  if (g.kind === 'triplet') return isTerminal(g.tile);
  const r = tileRank(g.tile);
  return r === 1 || r === 7;
}

function groupHasTerminalOrHonor(g: DecomposedGroup): boolean {
  if (g.kind === 'triplet') return isTerminalOrHonor(g.tile);
  const r = tileRank(g.tile);
  return r === 1 || r === 7;
}

function countDora(
  allTiles: readonly TileInstance[],
  ctx: WinContext,
): { doraCount: number; akaCount: number; uraCount: number; kitaCount: number } {
  let doraCount = 0;
  for (let i = 0; i < ctx.doraIndicators.length; i++) {
    const doraType = doraFromIndicator(ctx.doraIndicators[i], ctx.mode);
    for (let j = 0; j < allTiles.length; j++) {
      if (allTiles[j].type === doraType) doraCount++;
    }
    if (doraType === 30 && ctx.kitaCount > 0) {
      doraCount += ctx.kitaCount;
    }
  }

  let akaCount = 0;
  for (let i = 0; i < allTiles.length; i++) {
    if (allTiles[i].red) akaCount++;
  }

  let uraCount = 0;
  if (ctx.isRiichi || ctx.isDoubleRiichi) {
    for (let i = 0; i < ctx.uraDoraIndicators.length; i++) {
      const uraType = doraFromIndicator(ctx.uraDoraIndicators[i], ctx.mode);
      for (let j = 0; j < allTiles.length; j++) {
        if (allTiles[j].type === uraType) uraCount++;
      }
      if (uraType === 30 && ctx.kitaCount > 0) {
        uraCount += ctx.kitaCount;
      }
    }
  }

  return {
    doraCount,
    akaCount,
    uraCount,
    kitaCount: Math.max(0, ctx.kitaCount),
  };
}

function buildYakumanResult(yaku: YakuEntry[], ctx: WinContext): ScoreResult {
  let yakumanCount = 0;
  let han = 0;
  for (let i = 0; i < yaku.length; i++) {
    yakumanCount += yaku[i].yakuman ?? 1;
    han += yaku[i].han;
  }
  const basePoints = 8000 * yakumanCount;
  const payments = calcPayments(basePoints, ctx);
  return {
    valid: true,
    yaku,
    han,
    fu: 0,
    yakumanCount,
    limitTier: yakumanLimitTier(yakumanCount),
    basePoints,
    ...payments,
    doraCount: 0,
    akaCount: 0,
    uraCount: 0,
    kitaCount: 0,
  };
}

function finalizeRegularCandidate(
  yaku: YakuEntry[],
  fu: number,
  allTiles: readonly TileInstance[],
  ctx: WinContext,
): ScoreResult | null {
  if (yaku.length === 0) return null;

  const { doraCount, akaCount, uraCount, kitaCount } = countDora(allTiles, ctx);
  const fullYaku = yaku.slice();
  if (doraCount > 0) fullYaku.push({ id: 'dora', han: doraCount });
  if (akaCount > 0) fullYaku.push({ id: 'akaDora', han: akaCount });
  if (uraCount > 0) fullYaku.push({ id: 'uraDora', han: uraCount });
  if (kitaCount > 0) fullYaku.push({ id: 'kitaDora', han: kitaCount });

  let han = 0;
  for (let i = 0; i < fullYaku.length; i++) han += fullYaku[i].han;

  let basePoints: number;
  let limitTier: LimitTier;
  let yakumanCount = 0;

  if (han >= 13) {
    basePoints = 8000;
    limitTier = 'yakuman';
    yakumanCount = 1;
    fullYaku.push({ id: 'kazoeYakuman', han: 0, yakuman: 1 });
  } else if (han >= 11) {
    basePoints = 6000;
    limitTier = 'sanbaiman';
  } else if (han >= 8) {
    basePoints = 4000;
    limitTier = 'baiman';
  } else if (han >= 6) {
    basePoints = 3000;
    limitTier = 'haneman';
  } else if (han === 5) {
    basePoints = 2000;
    limitTier = 'mangan';
  } else {
    const rawBase = fu * Math.pow(2, 2 + han);
    if (rawBase >= 2000) {
      basePoints = 2000;
      limitTier = 'mangan';
    } else {
      basePoints = rawBase;
      limitTier = 'none';
    }
  }

  const payments = calcPayments(basePoints, ctx);
  return {
    valid: true,
    yaku: fullYaku,
    han,
    fu,
    yakumanCount,
    limitTier,
    basePoints,
    ...payments,
    doraCount,
    akaCount,
    uraCount,
    kitaCount,
  };
}

function addSituationalAndFlushYaku(
  yaku: YakuEntry[],
  allTiles: readonly TileInstance[],
  isClosed: boolean,
  ctx: WinContext,
): { hasHonroutou: boolean } {
  if (isClosed) {
    if (ctx.isDoubleRiichi) {
      yaku.push({ id: 'doubleRiichi', han: 2 });
    } else if (ctx.isRiichi) {
      yaku.push({ id: 'riichi', han: 1 });
    }
    if (ctx.isIppatsu && (ctx.isRiichi || ctx.isDoubleRiichi)) {
      yaku.push({ id: 'ippatsu', han: 1 });
    }
    if (ctx.isTsumo) {
      yaku.push({ id: 'menzenTsumo', han: 1 });
    }
  }

  if (ctx.isRinshan && ctx.isTsumo) {
    yaku.push({ id: 'rinshan', han: 1 });
  }
  if (ctx.isChankan && !ctx.isTsumo) {
    yaku.push({ id: 'chankan', han: 1 });
  }
  if (ctx.isHaitei && ctx.isTsumo && !ctx.isRinshan) {
    yaku.push({ id: 'haitei', han: 1 });
  }
  if (ctx.isHoutei && !ctx.isTsumo && !ctx.isChankan) {
    yaku.push({ id: 'houtei', han: 1 });
  }

  let allSimple = true;
  let allTermOrHonor = true;
  let hasHonorTile = false;
  let numberedSuit: 'm' | 'p' | 's' | null = null;
  let multipleNumberedSuits = false;

  for (let i = 0; i < allTiles.length; i++) {
    const t = allTiles[i].type;
    if (!isSimple(t)) allSimple = false;
    if (!isTerminalOrHonor(t)) allTermOrHonor = false;
    if (isHonor(t)) {
      hasHonorTile = true;
    } else {
      const s = tileSuit(t) as 'm' | 'p' | 's';
      if (numberedSuit === null) numberedSuit = s;
      else if (numberedSuit !== s) multipleNumberedSuits = true;
    }
  }

  if (allSimple) {
    yaku.push({ id: 'tanyao', han: 1 });
  }
  if (allTermOrHonor) {
    yaku.push({ id: 'honroutou', han: 2 });
  }
  if (!multipleNumberedSuits && numberedSuit !== null) {
    if (!hasHonorTile) {
      yaku.push({ id: 'chinitsu', han: isClosed ? 6 : 5 });
    } else {
      yaku.push({ id: 'honitsu', han: isClosed ? 3 : 2 });
    }
  }

  return { hasHonroutou: allTermOrHonor };
}

function calcStandardFu(
  decomp: StandardDecomposition,
  isClosed: boolean,
  hasPinfu: boolean,
  roundWindTile: TileType,
  seatWindTile: TileType,
  isTsumo: boolean,
): number {
  if (hasPinfu && isTsumo) return 20;
  if (hasPinfu && !isTsumo) return 30;

  let fu = 20;
  if (isClosed && !isTsumo) {
    fu += 10;
  } else if (isTsumo) {
    fu += 2;
  }

  for (let i = 0; i < decomp.groups.length; i++) {
    const g = decomp.groups[i];
    if (g.kind !== 'triplet') continue;
    const isYaochuu = isTerminalOrHonor(g.tile);
    if (g.isKan) {
      fu += g.open ? (isYaochuu ? 16 : 8) : (isYaochuu ? 32 : 16);
    } else {
      fu += g.open ? (isYaochuu ? 4 : 2) : (isYaochuu ? 8 : 4);
    }
  }

  if (decomp.pair === roundWindTile) fu += 2;
  if (decomp.pair === seatWindTile) fu += 2;
  if (isDragon(decomp.pair)) fu += 2;

  if (
    decomp.waitKind === 'kanchan' ||
    decomp.waitKind === 'penchan' ||
    decomp.waitKind === 'tanki'
  ) {
    fu += 2;
  }

  if (!isClosed && fu === 20) return 30;
  return Math.ceil(fu / 10) * 10;
}

function evaluateStandardCandidate(
  decomp: StandardDecomposition,
  allTiles: readonly TileInstance[],
  isClosed: boolean,
  ctx: WinContext,
): ScoreResult | null {
  const yaku: YakuEntry[] = [];
  const { hasHonroutou } = addSituationalAndFlushYaku(yaku, allTiles, isClosed, ctx);

  const roundWindTile = 27 + (((ctx.roundWind % 4) + 4) % 4);
  const seatWindTile = 27 + (((ctx.seatWind % 4) + 4) % 4);

  const seqs: DecomposedGroup[] = [];
  const triplets: DecomposedGroup[] = [];
  let closedTriplets = 0;
  let kanCount = 0;

  for (let i = 0; i < decomp.groups.length; i++) {
    const g = decomp.groups[i];
    if (g.kind === 'seq') {
      seqs.push(g);
    } else {
      triplets.push(g);
      if (!g.open) closedTriplets++;
      if (g.isKan) kanCount++;
    }
  }

  // Pinfu
  const isValuelessPair =
    decomp.pair !== roundWindTile &&
    decomp.pair !== seatWindTile &&
    !isDragon(decomp.pair);
  const hasPinfu =
    isClosed &&
    seqs.length === 4 &&
    decomp.waitKind === 'ryanmen' &&
    isValuelessPair;
  if (hasPinfu) {
    yaku.push({ id: 'pinfu', han: 1 });
  }

  // Iipeikou / Ryanpeikou (closed only)
  if (isClosed && seqs.length >= 2) {
    const seqCounts = new Map<TileType, number>();
    for (let i = 0; i < seqs.length; i++) {
      const t = seqs[i].tile;
      seqCounts.set(t, (seqCounts.get(t) ?? 0) + 1);
    }
    let identicalPairs = 0;
    for (const c of seqCounts.values()) {
      identicalPairs += Math.floor(c / 2);
    }
    if (identicalPairs === 2) {
      yaku.push({ id: 'ryanpeikou', han: 3 });
    } else if (identicalPairs === 1) {
      yaku.push({ id: 'iipeikou', han: 1 });
    }
  }

  // Yakuhai (double-wind awards both round wind and seat wind)
  for (let i = 0; i < triplets.length; i++) {
    const t = triplets[i].tile;
    if (t === roundWindTile) yaku.push({ id: 'yakuhaiRoundWind', han: 1 });
    if (t === seatWindTile) yaku.push({ id: 'yakuhaiSeatWind', han: 1 });
    if (t === 31) yaku.push({ id: 'yakuhaiHaku', han: 1 });
    if (t === 32) yaku.push({ id: 'yakuhaiHatsu', han: 1 });
    if (t === 33) yaku.push({ id: 'yakuhaiChun', han: 1 });
  }

  // Toitoi
  if (triplets.length === 4) {
    yaku.push({ id: 'toitoi', han: 2 });
  }

  // Sanankou
  if (closedTriplets === 3) {
    yaku.push({ id: 'sanankou', han: 2 });
  }

  // Sankantsu
  if (kanCount === 3) {
    yaku.push({ id: 'sankantsu', han: 2 });
  }

  // Sanshoku Doukou
  if (triplets.length >= 3) {
    const tripletSet = new Set<TileType>(triplets.map((g) => g.tile));
    for (let r = 0; r < 9; r++) {
      if (tripletSet.has(r) && tripletSet.has(9 + r) && tripletSet.has(18 + r)) {
        yaku.push({ id: 'sanshokuDoukou', han: 2 });
        break;
      }
    }
  }

  // Sanshoku Doujun
  if (seqs.length >= 3) {
    const seqSet = new Set<TileType>(seqs.map((g) => g.tile));
    for (let r = 0; r <= 6; r++) {
      if (seqSet.has(r) && seqSet.has(9 + r) && seqSet.has(18 + r)) {
        yaku.push({ id: 'sanshokuDoujun', han: isClosed ? 2 : 1 });
        break;
      }
    }
  }

  // Ittsu
  if (seqs.length >= 3) {
    const seqSet = new Set<TileType>(seqs.map((g) => g.tile));
    for (let suit = 0; suit < 3; suit++) {
      const off = suit * 9;
      if (seqSet.has(off) && seqSet.has(off + 3) && seqSet.has(off + 6)) {
        yaku.push({ id: 'ittsu', han: isClosed ? 2 : 1 });
        break;
      }
    }
  }

  // Shousangen
  let dragonTriplets = 0;
  for (let i = 0; i < triplets.length; i++) {
    if (isDragon(triplets[i].tile)) dragonTriplets++;
  }
  if (dragonTriplets === 2 && isDragon(decomp.pair)) {
    yaku.push({ id: 'shousangen', han: 2 });
  }

  // Junchan / Chanta (excluded by Honroutou)
  if (!hasHonroutou) {
    if (isTerminal(decomp.pair) && decomp.groups.every(groupHasTerminal)) {
      yaku.push({ id: 'junchan', han: isClosed ? 3 : 2 });
    } else if (
      isTerminalOrHonor(decomp.pair) &&
      decomp.groups.every(groupHasTerminalOrHonor)
    ) {
      yaku.push({ id: 'chanta', han: isClosed ? 2 : 1 });
    }
  }

  const fu = calcStandardFu(
    decomp,
    isClosed,
    hasPinfu,
    roundWindTile,
    seatWindTile,
    ctx.isTsumo,
  );
  return finalizeRegularCandidate(yaku, fu, allTiles, ctx);
}

function isBetterScore(candidate: ScoreResult, best: ScoreResult | null): boolean {
  if (best === null) return true;
  if (candidate.totalGain !== best.totalGain) {
    return candidate.totalGain > best.totalGain;
  }
  if (candidate.han !== best.han) {
    return candidate.han > best.han;
  }
  return candidate.fu > best.fu;
}

export function evaluateHand(ctx: WinContext): ScoreResult {
  const { closedBeforeWin, closedWithWin } = resolveClosedTiles(ctx);
  const expectedClosedWithWin = (4 - ctx.melds.length) * 3 + 2;
  if (closedWithWin.length !== expectedClosedWithWin) {
    return { ...INVALID_SCORE, yaku: [] };
  }

  const isClosed = ctx.melds.every((m) => m.kind === 'ankan');
  const closedCountsWithWin = toCounts(closedWithWin);
  const closedCountsBeforeWin = toCounts(closedBeforeWin);

  const allTiles: TileInstance[] = closedWithWin.slice();
  for (let i = 0; i < ctx.melds.length; i++) {
    const mTiles = ctx.melds[i].tiles;
    for (let j = 0; j < mTiles.length; j++) {
      allTiles.push(mTiles[j]);
    }
  }

  const isKokushi = ctx.melds.length === 0 && isKokushiShape(closedCountsWithWin);
  const isChiitoi = ctx.melds.length === 0 && isChiitoitsuShape(closedCountsWithWin);
  const decomps = isKokushi
    ? []
    : decomposeStandardHands(closedCountsWithWin, ctx.winTile.type, ctx.melds, ctx.isTsumo);

  if (!isKokushi && !isChiitoi && decomps.length === 0) {
    return { ...INVALID_SCORE, yaku: [] };
  }

  // Whole-hand yakuman properties
  const hasTenhou =
    ctx.isTenhou && ctx.isDealer && ctx.isTsumo && isClosed && ctx.melds.length === 0;
  const hasChiihou =
    ctx.isChiihou && !ctx.isDealer && ctx.isTsumo && isClosed && ctx.melds.length === 0;
  const allHonors = allTiles.every((t) => isHonor(t.type));
  const allGreen = allTiles.every((t) => isGreenTile(t.type));
  const allTerminals = allTiles.every((t) => isTerminal(t.type));
  const totalKans = ctx.melds.filter(
    (m) => m.kind === 'ankan' || m.kind === 'daiminkan' || m.kind === 'kakan',
  ).length;
  const chuurenKind =
    ctx.melds.length === 0
      ? checkChuuren(closedCountsWithWin, closedCountsBeforeWin)
      : 'none';

  // 1. Check Yakuman first (multiple yakuman stack; non-yakuman yaku & dora are ignored)
  let bestYakuman: ScoreResult | null = null;

  if (isKokushi) {
    const yaku: YakuEntry[] = [];
    if (hasTenhou) yaku.push({ id: 'tenhou', han: 13, yakuman: 1 });
    if (hasChiihou) yaku.push({ id: 'chiihou', han: 13, yakuman: 1 });
    const is13Wait = TERMINAL_AND_HONOR_TYPES.every(
      (t) => closedCountsBeforeWin[t] === 1,
    );
    if (is13Wait) {
      yaku.push({ id: 'kokushi13', han: 26, yakuman: 2 });
    } else {
      yaku.push({ id: 'kokushi', han: 13, yakuman: 1 });
    }
    return buildYakumanResult(yaku, ctx);
  }

  if (isChiitoi) {
    const yaku: YakuEntry[] = [];
    if (hasTenhou) yaku.push({ id: 'tenhou', han: 13, yakuman: 1 });
    if (hasChiihou) yaku.push({ id: 'chiihou', han: 13, yakuman: 1 });
    if (allHonors) yaku.push({ id: 'tsuuiisou', han: 13, yakuman: 1 });
    if (yaku.length > 0) {
      const res = buildYakumanResult(yaku, ctx);
      if (isBetterScore(res, bestYakuman)) bestYakuman = res;
    }
  }

  for (let i = 0; i < decomps.length; i++) {
    const d = decomps[i];
    const yaku: YakuEntry[] = [];
    if (hasTenhou) yaku.push({ id: 'tenhou', han: 13, yakuman: 1 });
    if (hasChiihou) yaku.push({ id: 'chiihou', han: 13, yakuman: 1 });

    // Suuankou / Suuankou Tanki
    let closedTriplets = 0;
    let dragonTriplets = 0;
    let windTriplets = 0;
    for (let j = 0; j < d.groups.length; j++) {
      const g = d.groups[j];
      if (g.kind === 'triplet') {
        if (!g.open) closedTriplets++;
        if (isDragon(g.tile)) dragonTriplets++;
        if (isWind(g.tile)) windTriplets++;
      }
    }

    if (closedTriplets === 4) {
      if (d.waitKind === 'tanki') {
        yaku.push({ id: 'suuankouTanki', han: 26, yakuman: 2 });
      } else {
        yaku.push({ id: 'suuankou', han: 13, yakuman: 1 });
      }
    }
    if (dragonTriplets === 3) {
      yaku.push({ id: 'daisangen', han: 13, yakuman: 1 });
    }
    if (windTriplets === 4) {
      yaku.push({ id: 'daisuushii', han: 26, yakuman: 2 });
    } else if (windTriplets === 3 && isWind(d.pair)) {
      yaku.push({ id: 'shousuushii', han: 13, yakuman: 1 });
    }
    if (allHonors) {
      yaku.push({ id: 'tsuuiisou', han: 13, yakuman: 1 });
    }
    if (allGreen) {
      yaku.push({ id: 'ryuuiisou', han: 13, yakuman: 1 });
    }
    if (allTerminals) {
      yaku.push({ id: 'chinroutou', han: 13, yakuman: 1 });
    }
    if (chuurenKind === 'junseiChuuren') {
      yaku.push({ id: 'junseiChuuren', han: 26, yakuman: 2 });
    } else if (chuurenKind === 'chuuren') {
      yaku.push({ id: 'chuuren', han: 13, yakuman: 1 });
    }
    if (totalKans === 4) {
      yaku.push({ id: 'suukantsu', han: 13, yakuman: 1 });
    }

    if (yaku.length > 0) {
      const res = buildYakumanResult(yaku, ctx);
      if (isBetterScore(res, bestYakuman)) bestYakuman = res;
    }
  }

  if (bestYakuman !== null) {
    return bestYakuman;
  }

  // 2. Non-yakuman: evaluate all standard decompositions and Chiitoitsu, pick highest (totalGain, han, fu)
  let bestRegular: ScoreResult | null = null;

  if (isChiitoi) {
    const yaku: YakuEntry[] = [];
    addSituationalAndFlushYaku(yaku, allTiles, true, ctx);
    yaku.push({ id: 'chiitoitsu', han: 2 });
    const res = finalizeRegularCandidate(yaku, 25, allTiles, ctx);
    if (res !== null && isBetterScore(res, bestRegular)) {
      bestRegular = res;
    }
  }

  for (let i = 0; i < decomps.length; i++) {
    const res = evaluateStandardCandidate(decomps[i], allTiles, isClosed, ctx);
    if (res !== null && isBetterScore(res, bestRegular)) {
      bestRegular = res;
    }
  }

  return bestRegular ?? { ...INVALID_SCORE, yaku: [] };
}

export function hasAnyYaku(ctx: WinContext): boolean {
  return evaluateHand(ctx).valid;
}

export const YAKU_CATALOG: readonly YakuCatalogEntry[] = Object.freeze([
  // 1 Han
  { id: 'riichi', group: 'g1', closedOnly: true, example: [0, 1, 2, 10, 11, 12, 19, 20, 21, 23, 24, 25, 13, 13] },
  { id: 'ippatsu', group: 'g1', closedOnly: true, example: [0, 1, 2, 10, 11, 12, 19, 20, 21, 23, 24, 25, 13, 13] },
  { id: 'menzenTsumo', group: 'g1', closedOnly: true, example: [1, 2, 3, 12, 13, 14, 21, 22, 23, 27, 27, 27, 16, 16] },
  { id: 'tanyao', group: 'g1', example: [1, 2, 3, 10, 11, 12, 13, 14, 15, 20, 21, 22, 24, 24] },
  { id: 'pinfu', group: 'g1', closedOnly: true, example: [0, 1, 2, 4, 5, 6, 10, 11, 12, 23, 24, 25, 14, 14] },
  { id: 'iipeikou', group: 'g1', closedOnly: true, example: [1, 2, 3, 1, 2, 3, 12, 13, 14, 23, 24, 25, 27, 27] },
  { id: 'yakuhaiRoundWind', group: 'g1', example: [27, 27, 27, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'yakuhaiSeatWind', group: 'g1', example: [28, 28, 28, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'yakuhaiHaku', group: 'g1', example: [31, 31, 31, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'yakuhaiHatsu', group: 'g1', example: [32, 32, 32, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'yakuhaiChun', group: 'g1', example: [33, 33, 33, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'rinshan', group: 'g1', example: [31, 31, 31, 1, 2, 3, 12, 13, 14, 23, 24, 25, 15, 15] },
  { id: 'chankan', group: 'g1', example: [1, 2, 3, 10, 11, 12, 21, 22, 23, 24, 25, 26, 13, 13] },
  { id: 'haitei', group: 'g1', example: [1, 2, 3, 10, 11, 12, 21, 22, 23, 24, 25, 26, 13, 13] },
  { id: 'houtei', group: 'g1', example: [1, 2, 3, 10, 11, 12, 21, 22, 23, 24, 25, 26, 13, 13] },

  // 2 Han
  { id: 'doubleRiichi', group: 'g2', closedOnly: true, example: [0, 1, 2, 10, 11, 12, 19, 20, 21, 23, 24, 25, 13, 13] },
  { id: 'chiitoitsu', group: 'g2', closedOnly: true, example: [0, 0, 4, 4, 10, 10, 16, 16, 19, 19, 25, 25, 31, 31] },
  { id: 'toitoi', group: 'g2', example: [1, 1, 1, 12, 12, 12, 22, 22, 22, 27, 27, 27, 16, 16] },
  { id: 'sanankou', group: 'g2', example: [1, 1, 1, 12, 12, 12, 22, 22, 22, 13, 14, 15, 27, 27] },
  { id: 'sanshokuDoukou', group: 'g2', example: [2, 2, 2, 11, 11, 11, 20, 20, 20, 13, 14, 15, 27, 27] },
  { id: 'sankantsu', group: 'g2', example: [0, 0, 0, 13, 13, 13, 26, 26, 26, 10, 11, 12, 31, 31] },
  { id: 'chanta', group: 'g2', openDrop: true, example: [0, 1, 2, 6, 7, 8, 9, 10, 11, 27, 27, 27, 26, 26] },
  { id: 'honroutou', group: 'g2', example: [0, 0, 0, 8, 8, 8, 9, 9, 9, 27, 27, 27, 31, 31] },
  { id: 'ittsu', group: 'g2', openDrop: true, example: [0, 1, 2, 3, 4, 5, 6, 7, 8, 13, 14, 15, 24, 24] },
  { id: 'sanshokuDoujun', group: 'g2', openDrop: true, example: [1, 2, 3, 10, 11, 12, 19, 20, 21, 24, 25, 26, 14, 14] },
  { id: 'shousangen', group: 'g2', example: [31, 31, 31, 32, 32, 32, 1, 2, 3, 13, 14, 15, 33, 33] },

  // 3 Han
  { id: 'honitsu', group: 'g3', openDrop: true, example: [0, 1, 2, 3, 4, 5, 7, 7, 7, 27, 27, 27, 31, 31] },
  { id: 'junchan', group: 'g3', openDrop: true, example: [0, 1, 2, 6, 7, 8, 9, 10, 11, 24, 25, 26, 17, 17] },
  { id: 'ryanpeikou', group: 'g3', closedOnly: true, example: [1, 2, 3, 1, 2, 3, 12, 13, 14, 12, 13, 14, 24, 24] },

  // 6 Han
  { id: 'chinitsu', group: 'g6', openDrop: true, example: [0, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8, 4, 4] },

  // Yakuman (1x)
  { id: 'tenhou', group: 'gy', closedOnly: true, example: [0, 1, 2, 10, 11, 12, 19, 20, 21, 23, 24, 25, 13, 13] },
  { id: 'chiihou', group: 'gy', closedOnly: true, example: [0, 1, 2, 10, 11, 12, 19, 20, 21, 23, 24, 25, 13, 13] },
  { id: 'kokushi', group: 'gy', closedOnly: true, example: [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33, 0] },
  { id: 'suuankou', group: 'gy', closedOnly: true, example: [1, 1, 1, 6, 6, 6, 13, 13, 13, 25, 25, 25, 31, 31] },
  { id: 'daisangen', group: 'gy', example: [31, 31, 31, 32, 32, 32, 33, 33, 33, 1, 2, 3, 13, 13] },
  { id: 'shousuushii', group: 'gy', example: [27, 27, 27, 28, 28, 28, 29, 29, 29, 1, 2, 3, 30, 30] },
  { id: 'tsuuiisou', group: 'gy', example: [27, 27, 27, 28, 28, 28, 31, 31, 31, 32, 32, 32, 33, 33] },
  { id: 'ryuuiisou', group: 'gy', example: [19, 20, 21, 19, 20, 21, 23, 23, 23, 25, 25, 25, 32, 32] },
  { id: 'chinroutou', group: 'gy', example: [0, 0, 0, 8, 8, 8, 9, 9, 9, 17, 17, 17, 26, 26] },
  { id: 'chuuren', group: 'gy', closedOnly: true, example: [0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 8, 4] },
  { id: 'suukantsu', group: 'gy', example: [0, 0, 0, 13, 13, 13, 22, 22, 22, 31, 31, 31, 27, 27] },
  { id: 'kazoeYakuman', group: 'gy', example: [0, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8, 4, 4] },

  // Double Yakuman (2x)
  { id: 'kokushi13', group: 'g2y', closedOnly: true, example: [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33, 33] },
  { id: 'suuankouTanki', group: 'g2y', closedOnly: true, example: [1, 1, 1, 6, 6, 6, 13, 13, 13, 25, 25, 25, 31, 31] },
  { id: 'junseiChuuren', group: 'g2y', closedOnly: true, example: [0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 8, 0] },
  { id: 'daisuushii', group: 'g2y', example: [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 13, 13] },
]);
