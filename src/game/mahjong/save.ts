import { TILE_TYPE_COUNT, isTileActiveInMode } from './tiles.ts';
import type { MahjongLength, MahjongMode, TileInstance, TileType } from './tiles.ts';
import type { Meld, MeldKind } from './hand.ts';
import type { LimitTier, ScoreResult, YakuEntry, YakuId } from './yaku.ts';
import { MAHJONG_CHARACTER_PROFILES } from './characters.ts';
import type { MahjongCharacterProfile, MahjongDifficulty, MahjongStyleId } from './characters.ts';
import type { ManagerRoleId } from '../manager-roster.ts';
import { readMahjongTally, recordMahjongMatch } from '../entertainment-stats.ts';
import type { AiReactionDecision } from './ai.ts';
import { MahjongMatch } from './engine.ts';
import type {
  DiscardEntry,
  DrawRoundKind,
  MahjongEvent,
  MahjongEventKind,
  MahjongExpression,
  MahjongMatchConfig,
  MahjongMatchSnapshot,
  MahjongNextRoundPlan,
  MahjongPendingWindowSnapshot,
  MahjongPhase,
  MahjongSpeechEvent,
  MatchRankingEntry,
  MatchResult,
  PlayerReactionActions,
  RoundResult,
  RoundWinnerEntry,
  SeatState,
} from './engine.ts';

export const MAHJONG_BUY_IN_4P = 25_000n;
export const MAHJONG_BUY_IN_3P = 35_000n;

export type MahjongActiveMatchRecord = {
  buyIn: bigint;
  snapshot: MahjongMatchSnapshot;
};

export type MahjongWorldState = {
  debt: bigint;
  activeMatch?: MahjongActiveMatchRecord;
};

export type MahjongEntryCost = {
  readonly buyIn: bigint;
  readonly debt: bigint;
  readonly total: bigint;
  readonly affordable: boolean;
};

export type MahjongSettlementSummary = {
  readonly kind: 'completed' | 'abandoned';
  readonly mode: MahjongMode;
  readonly length: MahjongLength;
  readonly buyIn: bigint;
  readonly finalScore: number;
  readonly payout: bigint;
  readonly penaltyPaid: bigint;
  readonly debtAdded: bigint;
  readonly netCoins: bigint;
};

const VALID_PHASES: ReadonlySet<string> = new Set<MahjongPhase>([
  'playing',
  'awaiting_player_turn',
  'awaiting_player_reaction',
  'round_end',
  'match_end',
]);

const VALID_MELD_KINDS: ReadonlySet<string> = new Set<MeldKind>([
  'chi',
  'pon',
  'ankan',
  'daiminkan',
  'kakan',
]);

const VALID_STYLES: ReadonlySet<string> = new Set<MahjongStyleId>([
  'riichiAttack',
  'openSpeed',
  'ironDefense',
  'bigHand',
  'balanced',
  'scientific',
]);

const VALID_EVENT_KINDS: ReadonlySet<string> = new Set<MahjongEventKind>([
  'round_start',
  'draw',
  'discard',
  'riichi',
  'chi',
  'pon',
  'kan',
  'kita',
  'tsumo',
  'ron',
  'draw_round',
  'match_end',
]);

const VALID_SPEECH_EVENTS: ReadonlySet<string> = new Set<MahjongSpeechEvent>([
  'greet',
  'riichi',
  'call',
  'calledChi',
  'calledPon',
  'calledKan',
  'reactAnkan',
  'reactKita',
  'reactRiichi',
  'win',
  'dealIn',
  'matchWin',
]);

const VALID_EXPRESSIONS: ReadonlySet<string> = new Set<MahjongExpression>([
  'smile',
  'happy',
  'angry',
  'sad',
]);

const VALID_DRAW_KINDS: ReadonlySet<string> = new Set<DrawRoundKind>([
  'exhaustive',
  'kyuushu',
  'suufon',
  'suuchaRiichi',
  'suukaikan',
]);

const VALID_LIMIT_TIERS: ReadonlySet<string> = new Set<LimitTier>([
  'none',
  'mangan',
  'haneman',
  'baiman',
  'sanbaiman',
  'yakuman',
  'doubleYakuman',
  'tripleYakuman',
]);

const VALID_YAKU_IDS: ReadonlySet<string> = new Set<YakuId>([
  'riichi',
  'ippatsu',
  'menzenTsumo',
  'tanyao',
  'pinfu',
  'iipeikou',
  'yakuhaiRoundWind',
  'yakuhaiSeatWind',
  'yakuhaiHaku',
  'yakuhaiHatsu',
  'yakuhaiChun',
  'rinshan',
  'chankan',
  'haitei',
  'houtei',
  'doubleRiichi',
  'chiitoitsu',
  'toitoi',
  'sanankou',
  'sanshokuDoukou',
  'sankantsu',
  'chanta',
  'honroutou',
  'ittsu',
  'sanshokuDoujun',
  'shousangen',
  'honitsu',
  'junchan',
  'ryanpeikou',
  'chinitsu',
  'dora',
  'akaDora',
  'uraDora',
  'kitaDora',
  'tenhou',
  'chiihou',
  'kokushi',
  'suuankou',
  'daisangen',
  'shousuushii',
  'tsuuiisou',
  'ryuuiisou',
  'chinroutou',
  'chuuren',
  'suukantsu',
  'kazoeYakuman',
  'kokushi13',
  'suuankouTanki',
  'junseiChuuren',
  'daisuushii',
  'nagashiMangan',
]);

function assertValid(condition: unknown, field: string): asserts condition {
  if (!condition) throw new Error(`Invalid mahjong snapshot field: ${field}`);
}

function asObject(value: unknown, field: string): Record<string, any> {
  assertValid(value !== null && typeof value === 'object' && !Array.isArray(value), field);
  return value as Record<string, any>;
}

function asSafeInt(value: unknown, field: string, min?: number, max?: number): number {
  assertValid(typeof value === 'number' && Number.isSafeInteger(value), field);
  if (min !== undefined) assertValid((value as number) >= min, field);
  if (max !== undefined) assertValid((value as number) <= max, field);
  return value as number;
}

function asBoolean(value: unknown, field: string): boolean {
  assertValid(typeof value === 'boolean', field);
  return value as boolean;
}

function asTileType(value: unknown, mode: MahjongMode, field: string): TileType {
  const type = asSafeInt(value, field, 0, TILE_TYPE_COUNT - 1);
  assertValid(isTileActiveInMode(type, mode), field);
  return type;
}

function asTile(value: unknown, mode: MahjongMode, field: string): TileInstance {
  const obj = asObject(value, field);
  const maxId = mode === '4p' ? 135 : 107;
  const id = asSafeInt(obj.id, `${field}.id`, 0, maxId);
  const type = asTileType(obj.type, mode, `${field}.type`);
  if (Object.hasOwn(obj, 'red') && obj.red !== undefined) {
    const red = asBoolean(obj.red, `${field}.red`);
    return red ? { id, type, red: true } : { id, type };
  }
  return { id, type };
}

function asProfile(value: unknown, field: string): MahjongCharacterProfile {
  const obj = asObject(value, field);
  assertValid(
    typeof obj.role === 'string' && Object.hasOwn(MAHJONG_CHARACTER_PROFILES, obj.role),
    `${field}.role`,
  );
  assertValid(obj.gender === 'female' || obj.gender === 'male', `${field}.gender`);
  assertValid(typeof obj.style === 'string' && VALID_STYLES.has(obj.style), `${field}.style`);
  assertValid(
    obj.difficulty === 1 || obj.difficulty === 2 || obj.difficulty === 3 || obj.difficulty === 4,
    `${field}.difficulty`,
  );
  return {
    role: obj.role as ManagerRoleId,
    gender: obj.gender,
    style: obj.style as MahjongStyleId,
    difficulty: obj.difficulty as MahjongDifficulty,
  };
}

function asMeld(value: unknown, mode: MahjongMode, playerCount: number, field: string): Meld {
  const obj = asObject(value, field);
  assertValid(typeof obj.kind === 'string' && VALID_MELD_KINDS.has(obj.kind), `${field}.kind`);
  const kind = obj.kind as MeldKind;
  assertValid(Array.isArray(obj.tiles), `${field}.tiles`);
  const expectedLen = kind === 'chi' || kind === 'pon' ? 3 : 4;
  assertValid(obj.tiles.length === expectedLen, `${field}.tiles`);
  const tiles = obj.tiles.map((tile: unknown, idx: number) => asTile(tile, mode, `${field}.tiles.${idx}`));
  let calledTile: TileInstance | undefined;
  if (Object.hasOwn(obj, 'calledTile') && obj.calledTile !== undefined) {
    calledTile = asTile(obj.calledTile, mode, `${field}.calledTile`);
  }
  let fromSeat: number | undefined;
  if (Object.hasOwn(obj, 'fromSeat') && obj.fromSeat !== undefined) {
    fromSeat = asSafeInt(obj.fromSeat, `${field}.fromSeat`, 0, playerCount - 1);
  }
  return {
    kind,
    tiles,
    ...(calledTile !== undefined ? { calledTile } : {}),
    ...(fromSeat !== undefined ? { fromSeat } : {}),
  };
}

function asDiscard(value: unknown, mode: MahjongMode, field: string): DiscardEntry {
  const obj = asObject(value, field);
  const tile = asTile(obj.tile, mode, `${field}.tile`);
  const tsumogiri = asBoolean(obj.tsumogiri, `${field}.tsumogiri`);
  const isRiichi = asBoolean(obj.isRiichi, `${field}.isRiichi`);
  let called: boolean | undefined;
  if (Object.hasOwn(obj, 'called') && obj.called !== undefined) {
    called = asBoolean(obj.called, `${field}.called`);
  }
  return {
    tile,
    tsumogiri,
    isRiichi,
    ...(called !== undefined ? { called } : {}),
  };
}

function asYakuEntry(value: unknown, field: string): YakuEntry {
  const obj = asObject(value, field);
  assertValid(typeof obj.id === 'string' && VALID_YAKU_IDS.has(obj.id), `${field}.id`);
  const han = asSafeInt(obj.han, `${field}.han`, 0);
  let yakuman: number | undefined;
  if (Object.hasOwn(obj, 'yakuman') && obj.yakuman !== undefined) {
    yakuman = asSafeInt(obj.yakuman, `${field}.yakuman`, 0);
  }
  return {
    id: obj.id as YakuId,
    han,
    ...(yakuman !== undefined ? { yakuman } : {}),
  };
}

function asScoreResult(value: unknown, field: string): ScoreResult {
  const obj = asObject(value, field);
  const valid = asBoolean(obj.valid, `${field}.valid`);
  assertValid(Array.isArray(obj.yaku), `${field}.yaku`);
  const yaku = obj.yaku.map((entry: unknown, idx: number) => asYakuEntry(entry, `${field}.yaku.${idx}`));
  assertValid(typeof obj.limitTier === 'string' && VALID_LIMIT_TIERS.has(obj.limitTier), `${field}.limitTier`);
  return {
    valid,
    yaku,
    han: asSafeInt(obj.han, `${field}.han`, 0),
    fu: asSafeInt(obj.fu, `${field}.fu`, 0),
    yakumanCount: asSafeInt(obj.yakumanCount, `${field}.yakumanCount`, 0),
    limitTier: obj.limitTier as LimitTier,
    basePoints: asSafeInt(obj.basePoints, `${field}.basePoints`, 0),
    totalGain: asSafeInt(obj.totalGain, `${field}.totalGain`, 0),
    ronPay: asSafeInt(obj.ronPay, `${field}.ronPay`, 0),
    tsumoDealerPay: asSafeInt(obj.tsumoDealerPay, `${field}.tsumoDealerPay`, 0),
    tsumoNonDealerPay: asSafeInt(obj.tsumoNonDealerPay, `${field}.tsumoNonDealerPay`, 0),
    doraCount: asSafeInt(obj.doraCount, `${field}.doraCount`, 0),
    akaCount: asSafeInt(obj.akaCount, `${field}.akaCount`, 0),
    uraCount: asSafeInt(obj.uraCount, `${field}.uraCount`, 0),
    kitaCount: asSafeInt(obj.kitaCount, `${field}.kitaCount`, 0),
  };
}

function asSeat(value: unknown, expectedSeat: number, mode: MahjongMode, playerCount: number, field: string): SeatState {
  const obj = asObject(value, field);
  assertValid(obj.seat === expectedSeat, `${field}.seat`);
  const isHuman = expectedSeat === 0;
  assertValid(obj.isHuman === isHuman, `${field}.isHuman`);
  let profile: MahjongCharacterProfile | undefined;
  if (isHuman) {
    assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${field}.profile`);
  } else {
    profile = asProfile(obj.profile, `${field}.profile`);
  }
  const score = asSafeInt(obj.score, `${field}.score`);
  const seatWind = asSafeInt(obj.seatWind, `${field}.seatWind`, 0, playerCount - 1);
  assertValid(Array.isArray(obj.hand) && obj.hand.length <= 14, `${field}.hand`);
  const hand = obj.hand.map((tile: unknown, idx: number) => asTile(tile, mode, `${field}.hand.${idx}`));
  const drawnTile = obj.drawnTile === null ? null : asTile(obj.drawnTile, mode, `${field}.drawnTile`);
  assertValid(Array.isArray(obj.melds) && obj.melds.length <= 4, `${field}.melds`);
  const melds = obj.melds.map((meld: unknown, idx: number) => asMeld(meld, mode, playerCount, `${field}.melds.${idx}`));
  assertValid(Array.isArray(obj.discards) && obj.discards.length <= 80, `${field}.discards`);
  const discards = obj.discards.map((d: unknown, idx: number) => asDiscard(d, mode, `${field}.discards.${idx}`));
  assertValid(Array.isArray(obj.kita) && obj.kita.length <= 4, `${field}.kita`);
  const kita = obj.kita.map((tile: unknown, idx: number) => asTile(tile, mode, `${field}.kita.${idx}`));
  const isRiichi = asBoolean(obj.isRiichi, `${field}.isRiichi`);
  const isDoubleRiichi = asBoolean(obj.isDoubleRiichi, `${field}.isDoubleRiichi`);
  const ippatsuEligible = asBoolean(obj.ippatsuEligible, `${field}.ippatsuEligible`);
  const riichiTurnIndex = asSafeInt(obj.riichiTurnIndex, `${field}.riichiTurnIndex`, -1, 80);
  const tempFuriten = asBoolean(obj.tempFuriten, `${field}.tempFuriten`);
  const riichiFuriten = asBoolean(obj.riichiFuriten, `${field}.riichiFuriten`);
  const isDiscardFuriten = asBoolean(obj.isDiscardFuriten, `${field}.isDiscardFuriten`);
  const furiten = asBoolean(obj.furiten, `${field}.furiten`);
  assertValid(Array.isArray(obj.kuikaeDisallowed), `${field}.kuikaeDisallowed`);
  const kuikaeDisallowed = obj.kuikaeDisallowed.map((t: unknown, idx: number) =>
    asTileType(t, mode, `${field}.kuikaeDisallowed.${idx}`),
  );
  return {
    seat: expectedSeat,
    isHuman,
    ...(profile !== undefined ? { profile } : {}),
    score,
    seatWind,
    hand,
    drawnTile,
    melds,
    discards,
    kita,
    isRiichi,
    isDoubleRiichi,
    ippatsuEligible,
    riichiTurnIndex,
    tempFuriten,
    riichiFuriten,
    isDiscardFuriten,
    furiten,
    kuikaeDisallowed,
  };
}

function asEvent(value: unknown, mode: MahjongMode, playerCount: number, field: string): MahjongEvent {
  const obj = asObject(value, field);
  const seq = asSafeInt(obj.seq, `${field}.seq`, 0);
  assertValid(typeof obj.kind === 'string' && VALID_EVENT_KINDS.has(obj.kind), `${field}.kind`);
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
  let fromSeat: number | undefined;
  if (Object.hasOwn(obj, 'fromSeat') && obj.fromSeat !== undefined) {
    fromSeat = asSafeInt(obj.fromSeat, `${field}.fromSeat`, 0, playerCount - 1);
  }
  let tile: TileInstance | undefined;
  if (Object.hasOwn(obj, 'tile') && obj.tile !== undefined) {
    tile = asTile(obj.tile, mode, `${field}.tile`);
  }
  let speechEvent: MahjongSpeechEvent | undefined;
  if (Object.hasOwn(obj, 'speechEvent') && obj.speechEvent !== undefined) {
    assertValid(
      typeof obj.speechEvent === 'string' && VALID_SPEECH_EVENTS.has(obj.speechEvent),
      `${field}.speechEvent`,
    );
    speechEvent = obj.speechEvent as MahjongSpeechEvent;
  }
  let expression: MahjongExpression | undefined;
  if (Object.hasOwn(obj, 'expression') && obj.expression !== undefined) {
    assertValid(
      typeof obj.expression === 'string' && VALID_EXPRESSIONS.has(obj.expression),
      `${field}.expression`,
    );
    expression = obj.expression as MahjongExpression;
  }
  return {
    seq,
    kind: obj.kind as MahjongEventKind,
    seat,
    ...(fromSeat !== undefined ? { fromSeat } : {}),
    ...(tile !== undefined ? { tile } : {}),
    ...(speechEvent !== undefined ? { speechEvent } : {}),
    ...(expression !== undefined ? { expression } : {}),
  };
}

function asReactionActions(
  value: unknown,
  mode: MahjongMode,
  playerCount: number,
  field: string,
): PlayerReactionActions {
  const obj = asObject(value, field);
  const targetTile = asTile(obj.targetTile, mode, `${field}.targetTile`);
  const fromSeat = asSafeInt(obj.fromSeat, `${field}.fromSeat`, 0, playerCount - 1);
  const canRon = asBoolean(obj.canRon, `${field}.canRon`);
  let ronScore: ScoreResult | undefined;
  if (Object.hasOwn(obj, 'ronScore') && obj.ronScore !== undefined) {
    ronScore = asScoreResult(obj.ronScore, `${field}.ronScore`);
  }
  const canPon = asBoolean(obj.canPon, `${field}.canPon`);
  assertValid(Array.isArray(obj.ponCombos), `${field}.ponCombos`);
  const ponCombos = obj.ponCombos.map((combo: unknown, cIdx: number) => {
    assertValid(Array.isArray(combo) && combo.length === 2, `${field}.ponCombos.${cIdx}`);
    return combo.map((t: unknown, tIdx: number) => asTile(t, mode, `${field}.ponCombos.${cIdx}.${tIdx}`));
  });
  const canDaiminkan = asBoolean(obj.canDaiminkan, `${field}.canDaiminkan`);
  assertValid(Array.isArray(obj.chiCombos), `${field}.chiCombos`);
  const chiCombos = obj.chiCombos.map((combo: unknown, cIdx: number) => {
    assertValid(Array.isArray(combo) && combo.length === 2, `${field}.chiCombos.${cIdx}`);
    return combo.map((t: unknown, tIdx: number) => asTile(t, mode, `${field}.chiCombos.${cIdx}.${tIdx}`));
  });
  return {
    targetTile,
    fromSeat,
    canRon,
    ...(ronScore !== undefined ? { ronScore } : {}),
    canPon,
    ponCombos,
    canDaiminkan,
    chiCombos,
  };
}

function asAiReactionDecision(value: unknown, mode: MahjongMode, field: string): AiReactionDecision {
  const obj = asObject(value, field);
  const maxId = mode === '4p' ? 135 : 107;
  if (obj.kind === 'ron' || obj.kind === 'daiminkan' || obj.kind === 'pass') {
    return { kind: obj.kind };
  }
  if (obj.kind === 'pon' || obj.kind === 'chi') {
    assertValid(Array.isArray(obj.comboTileIds) && obj.comboTileIds.length === 2, `${field}.comboTileIds`);
    const comboTileIds = obj.comboTileIds.map((id: unknown, idx: number) =>
      asSafeInt(id, `${field}.comboTileIds.${idx}`, 0, maxId),
    );
    return { kind: obj.kind, comboTileIds };
  }
  throw new Error(`Invalid mahjong snapshot field: ${field}.kind`);
}

function asPendingWindow(
  value: unknown,
  mode: MahjongMode,
  playerCount: number,
  field: string,
): MahjongPendingWindowSnapshot {
  const obj = asObject(value, field);
  assertValid(obj.kind === 'discard' || obj.kind === 'chankan', `${field}.kind`);
  let chankanSource: 'kakan' | 'kita' | 'ankan' | undefined;
  if (Object.hasOwn(obj, 'chankanSource') && obj.chankanSource !== undefined) {
    assertValid(
      obj.chankanSource === 'kakan' || obj.chankanSource === 'kita' || obj.chankanSource === 'ankan',
      `${field}.chankanSource`,
    );
    chankanSource = obj.chankanSource;
  }
  if (obj.kind === 'chankan') {
    assertValid(chankanSource !== undefined, `${field}.chankanSource`);
  }
  const fromSeat = asSafeInt(obj.fromSeat, `${field}.fromSeat`, 0, playerCount - 1);
  const targetTile = asTile(obj.targetTile, mode, `${field}.targetTile`);
  const humanOptions = obj.humanOptions === null
    ? null
    : asReactionActions(obj.humanOptions, mode, playerCount, `${field}.humanOptions`);
  assertValid(Array.isArray(obj.aiDecisions), `${field}.aiDecisions`);
  const seenDecisionSeats = new Set<number>();
  const aiDecisions: [number, AiReactionDecision][] = obj.aiDecisions.map((entry: unknown, idx: number) => {
    assertValid(Array.isArray(entry) && entry.length === 2, `${field}.aiDecisions.${idx}`);
    const seat = asSafeInt(entry[0], `${field}.aiDecisions.${idx}.0`, 0, playerCount - 1);
    assertValid(!seenDecisionSeats.has(seat), `${field}.aiDecisions.${idx}.0`);
    seenDecisionSeats.add(seat);
    const dec = asAiReactionDecision(entry[1], mode, `${field}.aiDecisions.${idx}.1`);
    return [seat, dec];
  });
  const asUniqueSeatList = (rawList: unknown, listField: string): number[] => {
    assertValid(Array.isArray(rawList), listField);
    const seen = new Set<number>();
    return rawList.map((s: unknown, idx: number) => {
      const seat = asSafeInt(s, `${listField}.${idx}`, 0, playerCount - 1);
      assertValid(!seen.has(seat), `${listField}.${idx}`);
      seen.add(seat);
      return seat;
    });
  };
  return {
    kind: obj.kind,
    ...(chankanSource !== undefined ? { chankanSource } : {}),
    fromSeat,
    targetTile,
    humanOptions,
    aiDecisions,
    ronEligibleSeats: asUniqueSeatList(obj.ronEligibleSeats, `${field}.ronEligibleSeats`),
    waitingTileSeats: asUniqueSeatList(obj.waitingTileSeats, `${field}.waitingTileSeats`),
  };
}

function asRoundWinner(
  value: unknown,
  mode: MahjongMode,
  playerCount: number,
  field: string,
): RoundWinnerEntry {
  const obj = asObject(value, field);
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
  const fromSeat = asSafeInt(obj.fromSeat, `${field}.fromSeat`, 0, playerCount - 1);
  const isTsumo = asBoolean(obj.isTsumo, `${field}.isTsumo`);
  assertValid(Array.isArray(obj.hand) && obj.hand.length <= 14, `${field}.hand`);
  const hand = obj.hand.map((tile: unknown, idx: number) => asTile(tile, mode, `${field}.hand.${idx}`));
  const winTile = asTile(obj.winTile, mode, `${field}.winTile`);
  assertValid(Array.isArray(obj.melds) && obj.melds.length <= 4, `${field}.melds`);
  const melds = obj.melds.map((meld: unknown, idx: number) => asMeld(meld, mode, playerCount, `${field}.melds.${idx}`));
  assertValid(Array.isArray(obj.kita) && obj.kita.length <= 4, `${field}.kita`);
  const kita = obj.kita.map((tile: unknown, idx: number) => asTile(tile, mode, `${field}.kita.${idx}`));
  const score = asScoreResult(obj.score, `${field}.score`);
  assertValid(Array.isArray(obj.doraIndicators) && obj.doraIndicators.length >= 1 && obj.doraIndicators.length <= 5, `${field}.doraIndicators`);
  const doraIndicators = obj.doraIndicators.map((t: unknown, idx: number) =>
    asTileType(t, mode, `${field}.doraIndicators.${idx}`),
  );
  assertValid(Array.isArray(obj.uraDoraIndicators) && obj.uraDoraIndicators.length <= 5, `${field}.uraDoraIndicators`);
  const uraDoraIndicators = obj.uraDoraIndicators.map((t: unknown, idx: number) =>
    asTileType(t, mode, `${field}.uraDoraIndicators.${idx}`),
  );
  return {
    seat,
    fromSeat,
    isTsumo,
    hand,
    winTile,
    melds,
    kita,
    score,
    doraIndicators,
    uraDoraIndicators,
  };
}

function asRoundResult(
  value: unknown,
  mode: MahjongMode,
  playerCount: number,
  field: string,
): RoundResult {
  const obj = asObject(value, field);
  assertValid(obj.kind === 'win' || obj.kind === 'draw', `${field}.kind`);
  const roundWind = asSafeInt(obj.roundWind, `${field}.roundWind`, 0, 3);
  const roundNumber = asSafeInt(obj.roundNumber, `${field}.roundNumber`, 0, playerCount - 1);
  const honba = asSafeInt(obj.honba, `${field}.honba`, 0);
  assertValid(Array.isArray(obj.winners), `${field}.winners`);
  const winners = obj.winners.map((w: unknown, idx: number) =>
    asRoundWinner(w, mode, playerCount, `${field}.winners.${idx}`),
  );
  let drawKind: DrawRoundKind | undefined;
  if (Object.hasOwn(obj, 'drawKind') && obj.drawKind !== undefined) {
    assertValid(typeof obj.drawKind === 'string' && VALID_DRAW_KINDS.has(obj.drawKind), `${field}.drawKind`);
    drawKind = obj.drawKind as DrawRoundKind;
  }
  let drawSeat: number | undefined;
  if (Object.hasOwn(obj, 'drawSeat') && obj.drawSeat !== undefined) {
    drawSeat = asSafeInt(obj.drawSeat, `${field}.drawSeat`, 0, playerCount - 1);
  }
  assertValid(Array.isArray(obj.tenpaiSeats), `${field}.tenpaiSeats`);
  const tenpaiSeats = obj.tenpaiSeats.map((s: unknown, idx: number) =>
    asSafeInt(s, `${field}.tenpaiSeats.${idx}`, 0, playerCount - 1),
  );
  assertValid(Array.isArray(obj.nagashiSeats), `${field}.nagashiSeats`);
  const nagashiSeats = obj.nagashiSeats.map((s: unknown, idx: number) =>
    asSafeInt(s, `${field}.nagashiSeats.${idx}`, 0, playerCount - 1),
  );
  assertValid(Array.isArray(obj.scoreDeltas) && obj.scoreDeltas.length === playerCount, `${field}.scoreDeltas`);
  const scoreDeltas = obj.scoreDeltas.map((v: unknown, idx: number) => asSafeInt(v, `${field}.scoreDeltas.${idx}`));
  assertValid(Array.isArray(obj.scoresAfter) && obj.scoresAfter.length === playerCount, `${field}.scoresAfter`);
  const scoresAfter = obj.scoresAfter.map((v: unknown, idx: number) => asSafeInt(v, `${field}.scoresAfter.${idx}`));
  const dealerContinues = asBoolean(obj.dealerContinues, `${field}.dealerContinues`);
  const matchEndsAfterRound = asBoolean(obj.matchEndsAfterRound, `${field}.matchEndsAfterRound`);
  return {
    kind: obj.kind,
    roundWind,
    roundNumber,
    honba,
    winners,
    ...(drawKind !== undefined ? { drawKind } : {}),
    ...(drawSeat !== undefined ? { drawSeat } : {}),
    tenpaiSeats,
    nagashiSeats,
    scoreDeltas,
    scoresAfter,
    dealerContinues,
    matchEndsAfterRound,
  };
}

function asMatchResult(
  value: unknown,
  mode: MahjongMode,
  length: MahjongLength,
  playerCount: number,
  field: string,
): MatchResult {
  const obj = asObject(value, field);
  assertValid(obj.mode === mode, `${field}.mode`);
  assertValid(obj.length === length, `${field}.length`);
  assertValid(Array.isArray(obj.rankings) && obj.rankings.length === playerCount, `${field}.rankings`);
  const seenSeats = new Set<number>();
  const rankings: MatchRankingEntry[] = obj.rankings.map((entry: unknown, idx: number) => {
    const itemField = `${field}.rankings.${idx}`;
    const item = asObject(entry, itemField);
    const rank = asSafeInt(item.rank, `${itemField}.rank`, 1, playerCount);
    assertValid(rank === idx + 1, `${itemField}.rank`);
    const seat = asSafeInt(item.seat, `${itemField}.seat`, 0, playerCount - 1);
    assertValid(!seenSeats.has(seat), `${itemField}.seat`);
    seenSeats.add(seat);
    const isHuman = seat === 0;
    assertValid(item.isHuman === isHuman, `${itemField}.isHuman`);
    let profile: MahjongCharacterProfile | undefined;
    if (isHuman) {
      assertValid(!Object.hasOwn(item, 'profile') || item.profile === undefined, `${itemField}.profile`);
    } else {
      profile = asProfile(item.profile, `${itemField}.profile`);
    }
    const score = asSafeInt(item.score, `${itemField}.score`);
    assertValid(typeof item.delta === 'number' && Number.isFinite(item.delta), `${itemField}.delta`);
    return {
      rank,
      seat,
      isHuman,
      ...(profile !== undefined ? { profile } : {}),
      score,
      delta: item.delta,
    };
  });
  return { mode, length, rankings };
}

function asNextRoundPlan(value: unknown, playerCount: number, field: string): MahjongNextRoundPlan {
  const obj = asObject(value, field);
  return {
    dealerSeat: asSafeInt(obj.dealerSeat, `${field}.dealerSeat`, 0, playerCount - 1),
    roundWind: asSafeInt(obj.roundWind, `${field}.roundWind`, 0, 3),
    roundNumber: asSafeInt(obj.roundNumber, `${field}.roundNumber`, 0, playerCount - 1),
    honba: asSafeInt(obj.honba, `${field}.honba`, 0),
    matchEnds: asBoolean(obj.matchEnds, `${field}.matchEnds`),
  };
}

export function validateMahjongSnapshot(raw: unknown): MahjongMatchSnapshot {
  const obj = asObject(raw, 'snapshot');
  assertValid(obj.mode === '4p' || obj.mode === '3p', 'snapshot.mode');
  const mode: MahjongMode = obj.mode;
  assertValid(obj.length === 'east' || obj.length === 'south', 'snapshot.length');
  const length: MahjongLength = obj.length;
  const playerCount = mode === '4p' ? 4 : 3;
  assertValid(typeof obj.phase === 'string' && VALID_PHASES.has(obj.phase), 'snapshot.phase');
  const phase = obj.phase as MahjongPhase;

  const roundWind = asSafeInt(obj.roundWind, 'snapshot.roundWind', 0, 3);
  const roundNumber = asSafeInt(obj.roundNumber, 'snapshot.roundNumber', 0, playerCount - 1);
  const dealerSeat = asSafeInt(obj.dealerSeat, 'snapshot.dealerSeat', 0, playerCount - 1);
  const honba = asSafeInt(obj.honba, 'snapshot.honba', 0);
  const riichiSticks = asSafeInt(obj.riichiSticks, 'snapshot.riichiSticks', 0);
  const turnSeat = asSafeInt(obj.turnSeat, 'snapshot.turnSeat', 0, playerCount - 1);
  const expectedWallLength = mode === '4p' ? 74 : 59;
  const maxLiveWall = expectedWallLength - 4;
  const liveWallRemaining = asSafeInt(obj.liveWallRemaining, 'snapshot.liveWallRemaining', 0, maxLiveWall);

  assertValid(
    Array.isArray(obj.doraIndicators) && obj.doraIndicators.length >= 1 && obj.doraIndicators.length <= 5,
    'snapshot.doraIndicators',
  );
  const doraIndicators = obj.doraIndicators.map((t: unknown, idx: number) =>
    asTileType(t, mode, `snapshot.doraIndicators.${idx}`),
  );
  assertValid(
    Array.isArray(obj.uraDoraIndicators) && obj.uraDoraIndicators.length >= 1 && obj.uraDoraIndicators.length <= 5,
    'snapshot.uraDoraIndicators',
  );
  const uraDoraIndicators = obj.uraDoraIndicators.map((t: unknown, idx: number) =>
    asTileType(t, mode, `snapshot.uraDoraIndicators.${idx}`),
  );
  const totalKans = asSafeInt(obj.totalKans, 'snapshot.totalKans', 0, 4);

  assertValid(Array.isArray(obj.seats) && obj.seats.length === playerCount, 'snapshot.seats');
  const seats = obj.seats.map((seat: unknown, idx: number) =>
    asSeat(seat, idx, mode, playerCount, `snapshot.seats.${idx}`),
  );

  const lastEvent = obj.lastEvent === null
    ? null
    : asEvent(obj.lastEvent, mode, playerCount, 'snapshot.lastEvent');
  const roundResult = obj.roundResult === null
    ? null
    : asRoundResult(obj.roundResult, mode, playerCount, 'snapshot.roundResult');
  const matchResult = obj.matchResult === null
    ? null
    : asMatchResult(obj.matchResult, mode, length, playerCount, 'snapshot.matchResult');
  if (phase === 'match_end') {
    assertValid(matchResult !== null, 'snapshot.matchResult');
  }

  const rngState = asSafeInt(obj.rngState, 'snapshot.rngState', 0, 0xffffffff);
  const eventSeq = asSafeInt(obj.eventSeq, 'snapshot.eventSeq', 0);

  assertValid(Array.isArray(obj.wall) && obj.wall.length === expectedWallLength, 'snapshot.wall');
  const wall = obj.wall.map((tile: unknown, idx: number) => asTile(tile, mode, `snapshot.wall.${idx}`));
  const wallFrontIdx = asSafeInt(obj.wallFrontIdx, 'snapshot.wallFrontIdx', 0, expectedWallLength);
  const wallBackIdx = asSafeInt(obj.wallBackIdx, 'snapshot.wallBackIdx', 0, expectedWallLength - 1);
  assertValid(wallBackIdx - wallFrontIdx + 1 - 4 === liveWallRemaining, 'snapshot.liveWallRemaining');

  assertValid(Array.isArray(obj.doraPool) && obj.doraPool.length === 5, 'snapshot.doraPool');
  const doraPool = obj.doraPool.map((t: unknown, idx: number) => asTileType(t, mode, `snapshot.doraPool.${idx}`));
  assertValid(Array.isArray(obj.uraPool) && obj.uraPool.length === 5, 'snapshot.uraPool');
  const uraPool = obj.uraPool.map((t: unknown, idx: number) => asTileType(t, mode, `snapshot.uraPool.${idx}`));
  const pendingDoraFlips = asSafeInt(obj.pendingDoraFlips, 'snapshot.pendingDoraFlips', 0, 4);

  assertValid(Array.isArray(obj.kanOwners), 'snapshot.kanOwners');
  const seenKanOwners = new Set<number>();
  const kanOwners = obj.kanOwners.map((s: unknown, idx: number) => {
    const seat = asSafeInt(s, `snapshot.kanOwners.${idx}`, 0, playerCount - 1);
    assertValid(!seenKanOwners.has(seat), `snapshot.kanOwners.${idx}`);
    seenKanOwners.add(seat);
    return seat;
  });

  assertValid(Array.isArray(obj.isFirstGoAround) && obj.isFirstGoAround.length === playerCount, 'snapshot.isFirstGoAround');
  const isFirstGoAround = obj.isFirstGoAround.map((v: unknown, idx: number) =>
    asBoolean(v, `snapshot.isFirstGoAround.${idx}`),
  );
  const isRinshanTurn = asBoolean(obj.isRinshanTurn, 'snapshot.isRinshanTurn');
  const pendingRiichiSeat = obj.pendingRiichiSeat === null
    ? null
    : asSafeInt(obj.pendingRiichiSeat, 'snapshot.pendingRiichiSeat', 0, playerCount - 1);

  assertValid(
    Array.isArray(obj.safeAgainstRiichi) && obj.safeAgainstRiichi.length === playerCount,
    'snapshot.safeAgainstRiichi',
  );
  const safeAgainstRiichi: TileType[][] = obj.safeAgainstRiichi.map((arr: unknown, sIdx: number) => {
    const listField = `snapshot.safeAgainstRiichi.${sIdx}`;
    assertValid(Array.isArray(arr), listField);
    const seen = new Set<TileType>();
    return arr.map((t: unknown, tIdx: number) => {
      const tileType = asTileType(t, mode, `${listField}.${tIdx}`);
      assertValid(!seen.has(tileType), `${listField}.${tIdx}`);
      seen.add(tileType);
      return tileType;
    });
  });

  assertValid(Array.isArray(obj.firstFourDiscards) && obj.firstFourDiscards.length <= 4, 'snapshot.firstFourDiscards');
  const firstFourDiscards = obj.firstFourDiscards.map((t: unknown, idx: number) =>
    asTileType(t, mode, `snapshot.firstFourDiscards.${idx}`),
  );
  const anyCallMade = asBoolean(obj.anyCallMade, 'snapshot.anyCallMade');
  const pendingWindow = obj.pendingWindow === null
    ? null
    : asPendingWindow(obj.pendingWindow, mode, playerCount, 'snapshot.pendingWindow');
  const nextRoundPlan = obj.nextRoundPlan === null
    ? null
    : asNextRoundPlan(obj.nextRoundPlan, playerCount, 'snapshot.nextRoundPlan');

  const copy: MahjongMatchSnapshot = {
    mode,
    length,
    phase,
    roundWind,
    roundNumber,
    dealerSeat,
    honba,
    riichiSticks,
    turnSeat,
    liveWallRemaining,
    doraIndicators,
    uraDoraIndicators,
    totalKans,
    seats,
    lastEvent,
    roundResult,
    matchResult,
    rngState,
    eventSeq,
    wall,
    wallFrontIdx,
    wallBackIdx,
    doraPool,
    uraPool,
    pendingDoraFlips,
    kanOwners,
    isFirstGoAround,
    isRinshanTurn,
    pendingRiichiSeat,
    safeAgainstRiichi,
    firstFourDiscards,
    anyCallMade,
    pendingWindow,
    nextRoundPlan,
    ...(obj.tally !== undefined && { tally: readMahjongTally(obj.tally, 'snapshot.tally') }),
  };

  // Confirm full round-trip restoration succeeds without error.
  MahjongMatch.deserialize(copy);
  return copy;
}

export function mahjongBuyIn(mode: MahjongMode): bigint {
  if (mode === '4p') return MAHJONG_BUY_IN_4P;
  if (mode === '3p') return MAHJONG_BUY_IN_3P;
  throw new Error(`Invalid mahjong mode: ${String(mode)}`);
}

export function mahjongDebt(world: any): bigint {
  const debt = world?.mahjong?.debt;
  return typeof debt === 'bigint' && debt > 0n ? debt : 0n;
}

export function mahjongActiveMatch(world: any): MahjongActiveMatchRecord | undefined {
  return world?.mahjong?.activeMatch;
}

export function mahjongEntryCost(world: any, mode: MahjongMode): MahjongEntryCost {
  const buyIn = mahjongBuyIn(mode);
  const debt = mahjongDebt(world);
  const total = buyIn + debt;
  const coins = typeof world?.coins === 'bigint' ? world.coins : 0n;
  return {
    buyIn,
    debt,
    total,
    affordable: coins >= total,
  };
}

export function computeMahjongSettlementPreview(
  worldCoins: bigint,
  buyIn: bigint,
  finalScore: number,
  kind: 'completed' | 'abandoned',
  mode: MahjongMode,
  length: MahjongLength,
): MahjongSettlementSummary {
  if (!Number.isSafeInteger(finalScore)) {
    throw new Error(`Invalid mahjong finalScore: ${String(finalScore)}`);
  }
  const availableCoins = worldCoins > 0n ? worldCoins : 0n;
  let payout = 0n;
  let penaltyPaid = 0n;
  let debtAdded = 0n;

  if (finalScore < 0) {
    const extra = BigInt(-finalScore);
    penaltyPaid = availableCoins >= extra ? extra : availableCoins;
    debtAdded = extra - penaltyPaid;
  } else if (kind === 'completed') {
    payout = BigInt(finalScore);
  }

  const netCoins = payout - buyIn - penaltyPaid;
  return {
    kind,
    mode,
    length,
    buyIn,
    finalScore,
    payout,
    penaltyPaid,
    debtAdded,
    netCoins,
  };
}

function hasPlacedMahjongParlor(world: any): boolean {
  return Array.isArray(world?.decorations) &&
    world.decorations.some((item: any) => item && item.kind === 'mahjongParlor');
}

function defaultMahjongSeed(world: any): number {
  const rev = Number.isSafeInteger(world?.revision) ? world.revision : 0;
  const clock = Number.isSafeInteger(world?.clockMs) ? world.clockMs : 0;
  const mixed = (Math.imul(rev, 2654435761) + (clock & 0x7fffffff)) >>> 0;
  return mixed || 1;
}

export function startMahjongMatch(world: any, config: MahjongMatchConfig): boolean {
  if (!world || typeof world !== 'object' || typeof world.coins !== 'bigint') return false;
  if (!hasPlacedMahjongParlor(world)) return false;
  if (mahjongActiveMatch(world)) return false;
  if (!config || typeof config !== 'object' || Array.isArray(config)) return false;
  if (config.mode !== '4p' && config.mode !== '3p') return false;
  if (config.length !== 'east' && config.length !== 'south') return false;

  const expectedOpponents = config.mode === '4p' ? 3 : 2;
  const playerCount = config.mode === '4p' ? 4 : 3;
  if (!Array.isArray(config.opponents) || config.opponents.length !== expectedOpponents) return false;

  let opponents: MahjongCharacterProfile[];
  try {
    opponents = config.opponents.map((opp, idx) => asProfile(opp, `config.opponents.${idx}`));
  } catch {
    return false;
  }

  let seed: number;
  if (config.seed !== undefined) {
    if (typeof config.seed !== 'number' || !Number.isFinite(config.seed)) return false;
    seed = config.seed;
  } else {
    seed = defaultMahjongSeed(world);
  }

  let initialDealerSeat: number | undefined;
  if (config.initialDealerSeat !== undefined) {
    if (
      typeof config.initialDealerSeat !== 'number' ||
      !Number.isSafeInteger(config.initialDealerSeat) ||
      config.initialDealerSeat < 0 ||
      config.initialDealerSeat >= playerCount
    ) {
      return false;
    }
    initialDealerSeat = config.initialDealerSeat;
  }

  const cost = mahjongEntryCost(world, config.mode);
  if (!cost.affordable) return false;

  const match = new MahjongMatch({
    mode: config.mode,
    length: config.length,
    opponents,
    seed,
    ...(initialDealerSeat !== undefined ? { initialDealerSeat } : {}),
  });
  const snapshot = match.serialize();

  world.coins -= cost.total;
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: cost.buyIn,
      snapshot,
    },
  };
  return true;
}

export function saveMahjongMatch(world: any, snapshot: MahjongMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = mahjongActiveMatch(world);
  if (!active) return false;

  let checked: MahjongMatchSnapshot;
  try {
    checked = validateMahjongSnapshot(snapshot);
  } catch {
    return false;
  }

  if (
    checked.mode !== active.snapshot.mode ||
    checked.length !== active.snapshot.length ||
    checked.phase === 'match_end'
  ) {
    return false;
  }

  world.mahjong = {
    debt: mahjongDebt(world),
    activeMatch: {
      buyIn: active.buyIn,
      snapshot: checked,
    },
  };
  return true;
}

export function completeMahjongMatch(world: any, snapshot: MahjongMatchSnapshot): boolean {
  if (!world || typeof world !== 'object' || typeof world.coins !== 'bigint') return false;
  const active = mahjongActiveMatch(world);
  if (!active) return false;

  let checked: MahjongMatchSnapshot;
  try {
    checked = validateMahjongSnapshot(snapshot);
  } catch {
    return false;
  }

  if (
    checked.phase !== 'match_end' ||
    checked.matchResult === null ||
    checked.mode !== active.snapshot.mode ||
    checked.length !== active.snapshot.length
  ) {
    return false;
  }

  const humanSeat = checked.seats[0];
  if (!humanSeat || !humanSeat.isHuman) return false;

  const summary = computeMahjongSettlementPreview(
    world.coins,
    active.buyIn,
    humanSeat.score,
    'completed',
    checked.mode,
    checked.length,
  );

  world.coins = world.coins + summary.payout - summary.penaltyPaid;
  recordMahjongMatch(world, checked, 'completed', summary.netCoins - summary.debtAdded);
  const nextDebt = mahjongDebt(world) + summary.debtAdded;
  if (nextDebt === 0n) {
    delete world.mahjong;
  } else {
    world.mahjong = { debt: nextDebt };
  }
  return true;
}

export function abandonMahjongMatch(world: any, snapshot?: MahjongMatchSnapshot): boolean {
  if (!world || typeof world !== 'object' || typeof world.coins !== 'bigint') return false;
  const active = mahjongActiveMatch(world);
  if (!active) return false;

  let targetSnapshot: MahjongMatchSnapshot;
  if (snapshot !== undefined) {
    let checked: MahjongMatchSnapshot;
    try {
      checked = validateMahjongSnapshot(snapshot);
    } catch {
      return false;
    }
    if (
      checked.mode !== active.snapshot.mode ||
      checked.length !== active.snapshot.length
    ) {
      return false;
    }
    targetSnapshot = checked;
  } else {
    targetSnapshot = active.snapshot;
  }

  const humanSeat = targetSnapshot?.seats?.[0];
  if (!humanSeat || !humanSeat.isHuman || !Number.isSafeInteger(humanSeat.score)) return false;

  const summary = computeMahjongSettlementPreview(
    world.coins,
    active.buyIn,
    humanSeat.score,
    'abandoned',
    active.snapshot.mode,
    active.snapshot.length,
  );

  world.coins -= summary.penaltyPaid;
  recordMahjongMatch(world, targetSnapshot, 'abandoned', summary.netCoins - summary.debtAdded);
  const nextDebt = mahjongDebt(world) + summary.debtAdded;
  if (nextDebt === 0n) {
    delete world.mahjong;
  } else {
    world.mahjong = { debt: nextDebt };
  }
  return true;
}

export function resetMahjongRun(world: any): void {
  if (!world || typeof world !== 'object') return;
  const active = mahjongActiveMatch(world);
  if (active) recordMahjongMatch(world, active.snapshot, 'abandoned', -active.buyIn);
  const debt = mahjongDebt(world);
  if (debt > 0n) {
    world.mahjong = { debt };
  } else {
    delete world.mahjong;
  }
}
