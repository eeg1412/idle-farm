import {
  TILE_TYPE_COUNT,
  buildDeck,
  createStatefulRng,
  isTerminalOrHonor,
  isWind,
  sortTiles,
} from './tiles.ts';
import type { MahjongLength, MahjongMode, SeededRng, TileInstance, TileType } from './tiles.ts';
import {
  calcChiitoiShanten,
  calcKokushiShanten,
  calcShanten,
  decomposeStandardHands,
  getDiscardTenpaiMap,
  getWaitingTiles,
  toCounts,
} from './hand.ts';
import type { Meld } from './hand.ts';
import { evaluateHand } from './yaku.ts';
import type { LimitTier, ScoreResult, WinContext, YakuEntry } from './yaku.ts';
import type { MahjongCharacterProfile } from './characters.ts';
import { chooseAiReaction, chooseAiTurnAction } from './ai.ts';
import { cloneTally, countMahjongHand, emptyMahjongTally } from '../entertainment-stats.ts';
import type { MahjongTally } from '../entertainment-stats.ts';
import type {
  AiDiscardEntry,
  AiEngineView,
  AiReactionDecision,
  AiReactionOptions,
  AiTurnDecision,
  AiTurnOptions,
} from './ai.ts';

export type MahjongPhase =
  | 'playing'
  | 'awaiting_player_turn'
  | 'awaiting_player_reaction'
  | 'round_end'
  | 'match_end';

export type DiscardEntry = AiDiscardEntry;

export type SeatState = {
  readonly seat: number;
  readonly isHuman: boolean;
  readonly profile?: MahjongCharacterProfile;
  score: number;
  seatWind: number;
  hand: TileInstance[];
  drawnTile: TileInstance | null;
  melds: Meld[];
  discards: DiscardEntry[];
  kita: TileInstance[];
  isRiichi: boolean;
  isDoubleRiichi: boolean;
  ippatsuEligible: boolean;
  riichiTurnIndex: number;
  tempFuriten: boolean;
  riichiFuriten: boolean;
  isDiscardFuriten: boolean;
  furiten: boolean;
  kuikaeDisallowed: TileType[];
};

export type PlayerTurnActions = {
  readonly canTsumo: boolean;
  readonly tsumoScore?: ScoreResult;
  readonly riichiDiscards: readonly TileType[];
  readonly ankanTypes: readonly TileType[];
  readonly kakanTiles: readonly TileInstance[];
  readonly canKita: boolean;
  readonly canKyuushu: boolean;
  readonly kuikaeDisallowed: readonly TileType[];
};

export type PlayerReactionActions = {
  readonly targetTile: TileInstance;
  readonly fromSeat: number;
  readonly canRon: boolean;
  readonly ronScore?: ScoreResult;
  readonly canPon: boolean;
  readonly ponCombos: TileInstance[][];
  readonly canDaiminkan: boolean;
  readonly chiCombos: TileInstance[][];
};

export type WaitHint = {
  readonly tile: TileType;
  readonly remaining: number;
  readonly hasYaku: boolean;
  readonly furiten: boolean;
  readonly han: number;
  readonly limitTier: LimitTier;
  readonly yakumanCount: number;
};

export type MahjongEventKind =
  | 'round_start'
  | 'draw'
  | 'discard'
  | 'riichi'
  | 'chi'
  | 'pon'
  | 'kan'
  | 'kita'
  | 'tsumo'
  | 'ron'
  | 'draw_round'
  | 'match_end';

export type MahjongSpeechEvent =
  | 'greet'
  | 'riichi'
  | 'call'
  | 'calledChi'
  | 'calledPon'
  | 'calledKan'
  | 'reactAnkan'
  | 'reactKita'
  | 'reactRiichi'
  | 'win'
  | 'dealIn'
  | 'matchWin';

export type MahjongExpression = 'smile' | 'happy' | 'angry' | 'sad';

export type MahjongEvent = {
  readonly seq: number;
  readonly kind: MahjongEventKind;
  readonly seat: number;
  readonly fromSeat?: number;
  readonly tile?: TileInstance;
  readonly speechEvent?: MahjongSpeechEvent;
  readonly expression?: MahjongExpression;
};

export type RoundWinnerEntry = {
  readonly seat: number;
  readonly fromSeat: number;
  readonly isTsumo: boolean;
  readonly hand: TileInstance[];
  readonly winTile: TileInstance;
  readonly melds: Meld[];
  readonly kita: TileInstance[];
  readonly score: ScoreResult;
  readonly doraIndicators: TileType[];
  readonly uraDoraIndicators: TileType[];
};

export type DrawRoundKind =
  | 'exhaustive'
  | 'kyuushu'
  | 'suufon'
  | 'suuchaRiichi'
  | 'suukaikan';

export type RoundResult = {
  readonly kind: 'win' | 'draw';
  readonly roundWind: number;
  readonly roundNumber: number;
  readonly honba: number;
  readonly winners: RoundWinnerEntry[];
  readonly drawKind?: DrawRoundKind;
  readonly drawSeat?: number;
  readonly tenpaiSeats: number[];
  readonly nagashiSeats: number[];
  readonly scoreDeltas: number[];
  readonly scoresAfter: number[];
  readonly dealerContinues: boolean;
  readonly matchEndsAfterRound: boolean;
};

export type MatchRankingEntry = {
  readonly rank: number;
  readonly seat: number;
  readonly isHuman: boolean;
  readonly profile?: MahjongCharacterProfile;
  readonly score: number;
  readonly delta: number;
};

export type MatchResult = {
  readonly mode: MahjongMode;
  readonly length: MahjongLength;
  readonly rankings: MatchRankingEntry[];
};

export type MahjongMatchConfig = {
  readonly mode: MahjongMode;
  readonly length: MahjongLength;
  readonly opponents: readonly MahjongCharacterProfile[];
  readonly seed?: number;
  readonly initialDealerSeat?: number;
};

export type MahjongPendingWindowSnapshot = {
  readonly kind: 'discard' | 'chankan';
  readonly chankanSource?: 'kakan' | 'kita' | 'ankan';
  readonly fromSeat: number;
  readonly targetTile: TileInstance;
  readonly humanOptions: PlayerReactionActions | null;
  readonly aiDecisions: [number, AiReactionDecision][];
  readonly ronEligibleSeats: number[];
  readonly waitingTileSeats: number[];
};

export type MahjongNextRoundPlan = {
  readonly dealerSeat: number;
  readonly roundWind: number;
  readonly roundNumber: number;
  readonly honba: number;
  readonly matchEnds: boolean;
};

export type MahjongMatchSnapshot = {
  readonly mode: MahjongMode;
  readonly length: MahjongLength;
  readonly phase: MahjongPhase;
  readonly roundWind: number;
  readonly roundNumber: number;
  readonly dealerSeat: number;
  readonly honba: number;
  readonly riichiSticks: number;
  readonly turnSeat: number;
  readonly liveWallRemaining: number;
  readonly doraIndicators: TileType[];
  readonly uraDoraIndicators: TileType[];
  readonly totalKans: number;
  readonly seats: SeatState[];
  readonly lastEvent: MahjongEvent | null;
  readonly roundResult: RoundResult | null;
  readonly matchResult: MatchResult | null;
  readonly rngState: number;
  readonly eventSeq: number;
  readonly wall: TileInstance[];
  readonly wallFrontIdx: number;
  readonly wallBackIdx: number;
  readonly doraPool: TileType[];
  readonly uraPool: TileType[];
  readonly pendingDoraFlips: number;
  readonly kanOwners: number[];
  readonly isFirstGoAround: boolean[];
  readonly isRinshanTurn: boolean;
  readonly pendingRiichiSeat: number | null;
  readonly safeAgainstRiichi: TileType[][];
  readonly firstFourDiscards: TileType[];
  readonly anyCallMade: boolean;
  readonly pendingWindow: MahjongPendingWindowSnapshot | null;
  readonly nextRoundPlan: MahjongNextRoundPlan | null;
  /** The player's hands so far; absent in matches started before statistics existed. */
  readonly tally?: MahjongTally;
};

const DESERIALIZE_TAG = Symbol('MahjongMatch.deserialize');

type DeserializeArg = {
  readonly [DESERIALIZE_TAG]: true;
  readonly snapshot: MahjongMatchSnapshot;
};

function cloneTile(tile: TileInstance): TileInstance {
  return tile.red ? { id: tile.id, type: tile.type, red: true } : { id: tile.id, type: tile.type };
}

function cloneProfile(profile: MahjongCharacterProfile): MahjongCharacterProfile {
  return {
    role: profile.role,
    gender: profile.gender,
    style: profile.style,
    difficulty: profile.difficulty,
  };
}

function cloneMeld(meld: Meld): Meld {
  return {
    kind: meld.kind,
    tiles: meld.tiles.map(cloneTile),
    ...(meld.calledTile !== undefined ? { calledTile: cloneTile(meld.calledTile) } : {}),
    ...(meld.fromSeat !== undefined ? { fromSeat: meld.fromSeat } : {}),
  };
}

function cloneDiscard(entry: DiscardEntry): DiscardEntry {
  return {
    tile: cloneTile(entry.tile),
    tsumogiri: entry.tsumogiri,
    isRiichi: entry.isRiichi,
    ...(entry.called !== undefined ? { called: entry.called } : {}),
  };
}

function cloneSeat(seat: SeatState): SeatState {
  return {
    seat: seat.seat,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    score: seat.score,
    seatWind: seat.seatWind,
    hand: seat.hand.map(cloneTile),
    drawnTile: seat.drawnTile ? cloneTile(seat.drawnTile) : null,
    melds: seat.melds.map(cloneMeld),
    discards: seat.discards.map(cloneDiscard),
    kita: seat.kita.map(cloneTile),
    isRiichi: seat.isRiichi,
    isDoubleRiichi: seat.isDoubleRiichi,
    ippatsuEligible: seat.ippatsuEligible,
    riichiTurnIndex: seat.riichiTurnIndex,
    tempFuriten: seat.tempFuriten,
    riichiFuriten: seat.riichiFuriten,
    isDiscardFuriten: seat.isDiscardFuriten,
    furiten: seat.furiten,
    kuikaeDisallowed: seat.kuikaeDisallowed.slice(),
  };
}

function cloneYakuEntry(entry: YakuEntry): YakuEntry {
  return entry.yakuman !== undefined
    ? { id: entry.id, han: entry.han, yakuman: entry.yakuman }
    : { id: entry.id, han: entry.han };
}

function cloneScoreResult(score: ScoreResult): ScoreResult {
  return {
    valid: score.valid,
    yaku: score.yaku.map(cloneYakuEntry),
    han: score.han,
    fu: score.fu,
    yakumanCount: score.yakumanCount,
    limitTier: score.limitTier,
    basePoints: score.basePoints,
    totalGain: score.totalGain,
    ronPay: score.ronPay,
    tsumoDealerPay: score.tsumoDealerPay,
    tsumoNonDealerPay: score.tsumoNonDealerPay,
    doraCount: score.doraCount,
    akaCount: score.akaCount,
    uraCount: score.uraCount,
    kitaCount: score.kitaCount,
  };
}

function cloneEvent(event: MahjongEvent): MahjongEvent {
  return {
    seq: event.seq,
    kind: event.kind,
    seat: event.seat,
    ...(event.fromSeat !== undefined ? { fromSeat: event.fromSeat } : {}),
    ...(event.tile !== undefined ? { tile: cloneTile(event.tile) } : {}),
    ...(event.speechEvent !== undefined ? { speechEvent: event.speechEvent } : {}),
    ...(event.expression !== undefined ? { expression: event.expression } : {}),
  };
}

function cloneReactionActions(actions: PlayerReactionActions): PlayerReactionActions {
  return {
    targetTile: cloneTile(actions.targetTile),
    fromSeat: actions.fromSeat,
    canRon: actions.canRon,
    ...(actions.ronScore !== undefined ? { ronScore: cloneScoreResult(actions.ronScore) } : {}),
    canPon: actions.canPon,
    ponCombos: actions.ponCombos.map((combo) => combo.map(cloneTile)),
    canDaiminkan: actions.canDaiminkan,
    chiCombos: actions.chiCombos.map((combo) => combo.map(cloneTile)),
  };
}

function cloneAiReactionDecision(decision: AiReactionDecision): AiReactionDecision {
  if (decision.kind === 'pon' || decision.kind === 'chi') {
    return { kind: decision.kind, comboTileIds: decision.comboTileIds.slice() };
  }
  return { kind: decision.kind };
}

function cloneRoundWinner(winner: RoundWinnerEntry): RoundWinnerEntry {
  return {
    seat: winner.seat,
    fromSeat: winner.fromSeat,
    isTsumo: winner.isTsumo,
    hand: winner.hand.map(cloneTile),
    winTile: cloneTile(winner.winTile),
    melds: winner.melds.map(cloneMeld),
    kita: winner.kita.map(cloneTile),
    score: cloneScoreResult(winner.score),
    doraIndicators: winner.doraIndicators.slice(),
    uraDoraIndicators: winner.uraDoraIndicators.slice(),
  };
}

function cloneRoundResult(result: RoundResult): RoundResult {
  return {
    kind: result.kind,
    roundWind: result.roundWind,
    roundNumber: result.roundNumber,
    honba: result.honba,
    winners: result.winners.map(cloneRoundWinner),
    ...(result.drawKind !== undefined ? { drawKind: result.drawKind } : {}),
    ...(result.drawSeat !== undefined ? { drawSeat: result.drawSeat } : {}),
    tenpaiSeats: result.tenpaiSeats.slice(),
    nagashiSeats: result.nagashiSeats.slice(),
    scoreDeltas: result.scoreDeltas.slice(),
    scoresAfter: result.scoresAfter.slice(),
    dealerContinues: result.dealerContinues,
    matchEndsAfterRound: result.matchEndsAfterRound,
  };
}

function cloneMatchResult(result: MatchResult): MatchResult {
  return {
    mode: result.mode,
    length: result.length,
    rankings: result.rankings.map((entry) => ({
      rank: entry.rank,
      seat: entry.seat,
      isHuman: entry.isHuman,
      ...(entry.profile !== undefined ? { profile: cloneProfile(entry.profile) } : {}),
      score: entry.score,
      delta: entry.delta,
    })),
  };
}

function serializePendingWindow(win: PendingReactionWindow): MahjongPendingWindowSnapshot {
  return {
    kind: win.kind,
    ...(win.chankanSource !== undefined ? { chankanSource: win.chankanSource } : {}),
    fromSeat: win.fromSeat,
    targetTile: cloneTile(win.targetTile),
    humanOptions: win.humanOptions ? cloneReactionActions(win.humanOptions) : null,
    aiDecisions: Array.from(win.aiDecisions.entries(), ([seat, dec]) => [
      seat,
      cloneAiReactionDecision(dec),
    ]),
    ronEligibleSeats: Array.from(win.ronEligibleSeats),
    waitingTileSeats: Array.from(win.waitingTileSeats),
  };
}

function deserializePendingWindow(snap: MahjongPendingWindowSnapshot): PendingReactionWindow {
  return {
    kind: snap.kind,
    ...(snap.chankanSource !== undefined ? { chankanSource: snap.chankanSource } : {}),
    fromSeat: snap.fromSeat,
    targetTile: cloneTile(snap.targetTile),
    humanOptions: snap.humanOptions ? cloneReactionActions(snap.humanOptions) : null,
    aiDecisions: new Map(
      snap.aiDecisions.map(([seat, dec]) => [seat, cloneAiReactionDecision(dec)]),
    ),
    ronEligibleSeats: new Set(snap.ronEligibleSeats),
    waitingTileSeats: new Set(snap.waitingTileSeats),
  };
}

type PendingReactionWindow = {
  readonly kind: 'discard' | 'chankan';
  readonly chankanSource?: 'kakan' | 'kita' | 'ankan';
  readonly fromSeat: number;
  readonly targetTile: TileInstance;
  readonly humanOptions: PlayerReactionActions | null;
  readonly aiDecisions: Map<number, AiReactionDecision>;
  readonly ronEligibleSeats: Set<number>;
  readonly waitingTileSeats: Set<number>;
};

/** An AI turn worked out ahead of its beat, with the match state it was worked out for. */
type PreparedTurn = {
  readonly seat: number;
  readonly eventSeq: number;
  readonly liveWallRemaining: number;
  readonly rngState: number;
  readonly decision: AiTurnDecision;
  /** The random sequence after the decision; becomes the match's own when the turn is taken. */
  readonly rngAfter: SeededRng;
};

export class MahjongMatch implements AiEngineView {
  public readonly mode: MahjongMode;
  public readonly length: MahjongLength;
  public readonly playerCount: number;

  public phase: MahjongPhase = 'playing';
  public roundWind = 0;
  public roundNumber = 0;
  public dealerSeat = 0;
  public honba = 0;
  public riichiSticks = 0;
  public turnSeat = 0;
  public liveWallRemaining = 0;
  public doraIndicators: TileType[] = [];
  public uraDoraIndicators: TileType[] = [];
  public totalKans = 0;
  public seats: SeatState[] = [];
  public lastEvent: MahjongEvent | null = null;
  public roundResult: RoundResult | null = null;
  public matchResult: MatchResult | null = null;

  private rng: SeededRng;
  private eventSeq = 0;
  private wall: TileInstance[] = [];
  private wallFrontIdx = 0;
  private wallBackIdx = 0;
  private doraPool: TileType[] = [];
  private uraPool: TileType[] = [];
  private pendingDoraFlips = 0;
  private kanOwners: Set<number> = new Set();
  private isFirstGoAround: boolean[] = [];
  private isRinshanTurn = false;
  private pendingRiichiSeat: number | null = null;
  private safeAgainstRiichi: Set<TileType>[] = [];
  private firstFourDiscards: TileType[] = [];
  private anyCallMade = false;
  private pendingWindow: PendingReactionWindow | null = null;
  private nextRoundPlan: MahjongNextRoundPlan | null = null;
  private tally: MahjongTally | undefined = emptyMahjongTally();

  // Derived from the fields above; never part of a snapshot.
  private preparedTurn: PreparedTurn | null = null;
  private readonly derivedBySeat = new Map<number, { key: string; values: Map<string, unknown> }>();

  constructor(config: MahjongMatchConfig);
  constructor(config: MahjongMatchConfig | DeserializeArg) {
    if (DESERIALIZE_TAG in config) {
      const snap = config.snapshot;
      this.mode = snap.mode;
      this.length = snap.length;
      this.playerCount = snap.mode === '4p' ? 4 : 3;
      this.rng = createStatefulRng(snap.rngState);
      this.restoreSnapshot(snap);
      return;
    }

    this.mode = config.mode;
    this.length = config.length;
    this.playerCount = config.mode === '4p' ? 4 : 3;
    const expectedOpponents = this.playerCount - 1;
    if (config.opponents.length < expectedOpponents) {
      throw new Error(
        `MahjongMatch requires at least ${expectedOpponents} opponents for ${config.mode} mode`,
      );
    }
    const seed = config.seed ?? Math.floor(Math.random() * 0x7fffffff);
    this.rng = createStatefulRng(seed);

    if (config.initialDealerSeat !== undefined) {
      if (
        !Number.isInteger(config.initialDealerSeat) ||
        config.initialDealerSeat < 0 ||
        config.initialDealerSeat >= this.playerCount
      ) {
        throw new Error(
          `Invalid initialDealerSeat ${String(config.initialDealerSeat)} for ${config.mode} mode`,
        );
      }
      this.dealerSeat = config.initialDealerSeat;
    } else {
      this.dealerSeat = Math.floor(this.rng.next() * this.playerCount);
    }

    const startScore = this.mode === '4p' ? 25000 : 35000;
    this.seats = [];
    for (let s = 0; s < this.playerCount; s++) {
      this.seats.push({
        seat: s,
        isHuman: s === 0,
        ...(s === 0 ? {} : { profile: cloneProfile(config.opponents[s - 1]) }),
        score: startScore,
        seatWind: (s - this.dealerSeat + this.playerCount) % this.playerCount,
        hand: [],
        drawnTile: null,
        melds: [],
        discards: [],
        kita: [],
        isRiichi: false,
        isDoubleRiichi: false,
        ippatsuEligible: false,
        riichiTurnIndex: -1,
        tempFuriten: false,
        riichiFuriten: false,
        isDiscardFuriten: false,
        furiten: false,
        kuikaeDisallowed: [],
      });
    }

    this.startRound();
  }

  private restoreSnapshot(snap: MahjongMatchSnapshot): void {
    this.phase = snap.phase;
    this.roundWind = snap.roundWind;
    this.roundNumber = snap.roundNumber;
    this.dealerSeat = snap.dealerSeat;
    this.honba = snap.honba;
    this.riichiSticks = snap.riichiSticks;
    this.turnSeat = snap.turnSeat;
    this.liveWallRemaining = snap.liveWallRemaining;
    this.doraIndicators = snap.doraIndicators.slice();
    this.uraDoraIndicators = snap.uraDoraIndicators.slice();
    this.totalKans = snap.totalKans;
    this.seats = snap.seats.map(cloneSeat);
    this.lastEvent = snap.lastEvent ? cloneEvent(snap.lastEvent) : null;
    this.roundResult = snap.roundResult ? cloneRoundResult(snap.roundResult) : null;
    this.matchResult = snap.matchResult ? cloneMatchResult(snap.matchResult) : null;
    this.eventSeq = snap.eventSeq;
    this.wall = snap.wall.map(cloneTile);
    this.wallFrontIdx = snap.wallFrontIdx;
    this.wallBackIdx = snap.wallBackIdx;
    this.doraPool = snap.doraPool.slice();
    this.uraPool = snap.uraPool.slice();
    this.pendingDoraFlips = snap.pendingDoraFlips;
    this.kanOwners = new Set(snap.kanOwners);
    this.isFirstGoAround = snap.isFirstGoAround.slice();
    this.isRinshanTurn = snap.isRinshanTurn;
    this.pendingRiichiSeat = snap.pendingRiichiSeat;
    this.safeAgainstRiichi = snap.safeAgainstRiichi.map((arr) => new Set(arr));
    this.firstFourDiscards = snap.firstFourDiscards.slice();
    this.anyCallMade = snap.anyCallMade;
    this.pendingWindow = snap.pendingWindow ? deserializePendingWindow(snap.pendingWindow) : null;
    this.nextRoundPlan = snap.nextRoundPlan ? { ...snap.nextRoundPlan } : null;
    this.tally = snap.tally && cloneTally(snap.tally);
  }

  public serialize(): MahjongMatchSnapshot {
    return {
      mode: this.mode,
      length: this.length,
      phase: this.phase,
      roundWind: this.roundWind,
      roundNumber: this.roundNumber,
      dealerSeat: this.dealerSeat,
      honba: this.honba,
      riichiSticks: this.riichiSticks,
      turnSeat: this.turnSeat,
      liveWallRemaining: this.liveWallRemaining,
      doraIndicators: this.doraIndicators.slice(),
      uraDoraIndicators: this.uraDoraIndicators.slice(),
      totalKans: this.totalKans,
      seats: this.seats.map(cloneSeat),
      lastEvent: this.lastEvent ? cloneEvent(this.lastEvent) : null,
      roundResult: this.roundResult ? cloneRoundResult(this.roundResult) : null,
      matchResult: this.matchResult ? cloneMatchResult(this.matchResult) : null,
      rngState: this.rng.getState(),
      eventSeq: this.eventSeq,
      wall: this.wall.map(cloneTile),
      wallFrontIdx: this.wallFrontIdx,
      wallBackIdx: this.wallBackIdx,
      doraPool: this.doraPool.slice(),
      uraPool: this.uraPool.slice(),
      pendingDoraFlips: this.pendingDoraFlips,
      kanOwners: Array.from(this.kanOwners),
      isFirstGoAround: this.isFirstGoAround.slice(),
      isRinshanTurn: this.isRinshanTurn,
      pendingRiichiSeat: this.pendingRiichiSeat,
      safeAgainstRiichi: this.safeAgainstRiichi.map((s) => Array.from(s)),
      firstFourDiscards: this.firstFourDiscards.slice(),
      anyCallMade: this.anyCallMade,
      pendingWindow: this.pendingWindow ? serializePendingWindow(this.pendingWindow) : null,
      nextRoundPlan: this.nextRoundPlan ? { ...this.nextRoundPlan } : null,
      ...(this.tally && { tally: cloneTally(this.tally) }),
    };
  }

  public static deserialize(snapshot: MahjongMatchSnapshot): MahjongMatch {
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
      throw new Error('Invalid MahjongMatchSnapshot');
    }
    if (snapshot.mode !== '4p' && snapshot.mode !== '3p') {
      throw new Error(`Invalid mahjong mode in snapshot: ${String((snapshot as any).mode)}`);
    }
    if (snapshot.length !== 'east' && snapshot.length !== 'south') {
      throw new Error(`Invalid mahjong length in snapshot: ${String((snapshot as any).length)}`);
    }
    const expectedPlayers = snapshot.mode === '4p' ? 4 : 3;
    if (!Array.isArray(snapshot.seats) || snapshot.seats.length !== expectedPlayers) {
      throw new Error('Invalid seats in MahjongMatchSnapshot');
    }
    if (
      !Array.isArray(snapshot.wall) ||
      !Array.isArray(snapshot.doraIndicators) ||
      !Array.isArray(snapshot.uraDoraIndicators) ||
      !Array.isArray(snapshot.doraPool) ||
      !Array.isArray(snapshot.uraPool) ||
      !Array.isArray(snapshot.kanOwners) ||
      !Array.isArray(snapshot.isFirstGoAround) ||
      snapshot.isFirstGoAround.length !== expectedPlayers ||
      !Array.isArray(snapshot.safeAgainstRiichi) ||
      snapshot.safeAgainstRiichi.length !== expectedPlayers ||
      !Array.isArray(snapshot.firstFourDiscards)
    ) {
      throw new Error('Incomplete MahjongMatchSnapshot');
    }
    return new MahjongMatch({
      [DESERIALIZE_TAG]: true,
      snapshot,
    } as unknown as MahjongMatchConfig);
  }

  public nextRandom(): number {
    return this.rng.next();
  }

  private emit(
    kind: MahjongEventKind,
    seat: number,
    extra?: {
      fromSeat?: number;
      tile?: TileInstance;
      speechEvent?: MahjongSpeechEvent;
      expression?: MahjongExpression;
    },
  ): MahjongEvent {
    const ev: MahjongEvent = {
      seq: ++this.eventSeq,
      kind,
      seat,
      ...extra,
    };
    this.lastEvent = ev;
    return ev;
  }

  private startRound(): void {
    this.roundResult = null;
    this.nextRoundPlan = null;
    this.pendingWindow = null;
    this.pendingRiichiSeat = null;
    this.pendingDoraFlips = 0;
    this.totalKans = 0;
    this.kanOwners = new Set();
    this.isRinshanTurn = false;
    this.anyCallMade = false;
    this.firstFourDiscards = [];
    this.isFirstGoAround = new Array<boolean>(this.playerCount).fill(true);
    this.safeAgainstRiichi = [];

    const deck = buildDeck(this.mode, () => this.rng.next());
    let cursor = 0;

    // Reserve 5 dora indicators + 5 ura-dora indicators
    this.doraPool = [];
    this.uraPool = [];
    for (let i = 0; i < 5; i++) this.doraPool.push(deck[cursor++].type);
    for (let i = 0; i < 5; i++) this.uraPool.push(deck[cursor++].type);
    this.doraIndicators = [this.doraPool[0]];
    this.uraDoraIndicators = [this.uraPool[0]];

    for (let s = 0; s < this.playerCount; s++) {
      const seat = this.seats[s];
      seat.seatWind = (s - this.dealerSeat + this.playerCount) % this.playerCount;
      seat.hand = sortTiles(deck.slice(cursor, cursor + 13));
      cursor += 13;
      seat.drawnTile = null;
      seat.melds = [];
      seat.discards = [];
      seat.kita = [];
      seat.isRiichi = false;
      seat.isDoubleRiichi = false;
      seat.ippatsuEligible = false;
      seat.riichiTurnIndex = -1;
      seat.tempFuriten = false;
      seat.riichiFuriten = false;
      seat.isDiscardFuriten = false;
      seat.furiten = false;
      seat.kuikaeDisallowed = [];
      this.safeAgainstRiichi.push(new Set<TileType>());
    }

    // Remaining tiles form wall (4 tiles remain untouched dead-wall buffer -> 70 in 4p, 55 in 3p)
    this.wall = deck.slice(cursor);
    this.wallFrontIdx = 0;
    this.wallBackIdx = this.wall.length - 1;
    this.liveWallRemaining = this.wall.length - 4;

    this.turnSeat = this.dealerSeat;
    this.drawForSeat(this.dealerSeat, false);
    this.phase = this.dealerSeat === 0 ? 'awaiting_player_turn' : 'playing';
    this.emit('round_start', this.dealerSeat, {
      speechEvent: 'greet',
      expression: 'smile',
    });
  }

  private drawTileFromWall(isReplacement: boolean): TileInstance {
    if (this.liveWallRemaining <= 0) {
      throw new Error('Attempted to draw from empty live wall');
    }
    this.liveWallRemaining--;
    if (isReplacement) {
      return this.wall[this.wallBackIdx--];
    }
    return this.wall[this.wallFrontIdx++];
  }

  private drawForSeat(seatIdx: number, isReplacement: boolean): TileInstance {
    const seat = this.seats[seatIdx];
    const tile = this.drawTileFromWall(isReplacement);
    seat.drawnTile = tile;
    seat.tempFuriten = false;
    seat.kuikaeDisallowed = [];
    this.isRinshanTurn = isReplacement;
    this.recomputeFuriten(seatIdx);
    return tile;
  }

  private flipDoraIndicators(count: number): void {
    for (let i = 0; i < count; i++) {
      if (this.doraIndicators.length < this.doraPool.length) {
        const nextIdx = this.doraIndicators.length;
        this.doraIndicators.push(this.doraPool[nextIdx]);
        this.uraDoraIndicators.push(this.uraPool[nextIdx]);
      }
    }
  }

  private breakIppatsuAndFirstGoAround(): void {
    this.anyCallMade = true;
    for (let s = 0; s < this.playerCount; s++) {
      this.isFirstGoAround[s] = false;
      this.seats[s].ippatsuEligible = false;
    }
  }

  private recomputeFuriten(seatIdx: number): void {
    const seat = this.seats[seatIdx];
    const counts = toCounts(seat.hand);
    const waits = getWaitingTiles(counts, seat.melds.length, this.mode);
    if (waits.length === 0) {
      seat.isDiscardFuriten = false;
    } else {
      const discardedTypes = new Set<TileType>();
      for (let i = 0; i < seat.discards.length; i++) {
        discardedTypes.add(seat.discards[i].tile.type);
      }
      seat.isDiscardFuriten = waits.some((w) => discardedTypes.has(w));
    }
    seat.furiten = seat.isDiscardFuriten || seat.tempFuriten || seat.riichiFuriten;
  }

  private buildWinContext(
    seatIdx: number,
    closedWithoutWin: readonly TileInstance[],
    winTile: TileInstance,
    isTsumo: boolean,
    opts?: {
      isChankan?: boolean;
      isRinshan?: boolean;
      isLastTile?: boolean;
      includeRiichiSticks?: boolean;
      includeHonba?: boolean;
      overrideIsRiichi?: boolean;
      assumeRiichi?: boolean;
      includeUraDora?: boolean;
    },
  ): WinContext {
    const seat = this.seats[seatIdx];
    const isFirstUninterrupted = this.isFirstGoAround[seatIdx] && !this.anyCallMade;
    const useRiichi = opts?.assumeRiichi === true || (opts?.overrideIsRiichi ?? seat.isRiichi);
    const isDoubleRiichi = opts?.assumeRiichi === true
      ? (seat.isRiichi ? seat.isDoubleRiichi : isFirstUninterrupted)
      : (useRiichi && seat.isDoubleRiichi);
    const isIppatsu = useRiichi && seat.ippatsuEligible;
    const isRinshan = opts?.isRinshan ?? (isTsumo && this.isRinshanTurn);
    const isChankan = opts?.isChankan ?? false;
    const isLastTile = opts?.isLastTile ?? (this.liveWallRemaining === 0 && !isChankan && !isRinshan);
    return {
      mode: this.mode,
      hand: closedWithoutWin,
      winTile,
      melds: seat.melds,
      kitaCount: seat.kita.length,
      isTsumo,
      roundWind: this.roundWind,
      seatWind: seat.seatWind,
      isDealer: seat.seatWind === 0,
      isRiichi: useRiichi,
      isDoubleRiichi,
      isIppatsu,
      isRinshan,
      isChankan,
      isHaitei: isTsumo && isLastTile,
      isHoutei: !isTsumo && isLastTile,
      isTenhou: isTsumo && seat.seatWind === 0 && isFirstUninterrupted,
      isChiihou: isTsumo && seat.seatWind !== 0 && isFirstUninterrupted,
      doraIndicators: this.doraIndicators,
      uraDoraIndicators: opts?.includeUraDora === false ? [] : this.uraDoraIndicators,
      honba: opts?.includeHonba === false ? 0 : this.honba,
      riichiSticks: opts?.includeRiichiSticks === false ? 0 : this.riichiSticks,
    };
  }

  public evaluateSimulatedWin(
    seatIdx: number,
    closedWithoutWin: readonly TileInstance[],
    winTile: TileInstance,
    isTsumo: boolean,
  ): ScoreResult {
    const ctx = this.buildWinContext(seatIdx, closedWithoutWin, winTile, isTsumo, {
      isRinshan: false,
      isChankan: false,
      isLastTile: false,
    });
    return evaluateHand(ctx);
  }

  public getSafeTilesAgainstSeat(targetSeat: number): ReadonlySet<TileType> {
    const target = this.seats[targetSeat];
    if (target.isRiichi) {
      return this.safeAgainstRiichi[targetSeat];
    }
    const set = new Set<TileType>();
    for (let i = 0; i < target.discards.length; i++) {
      set.add(target.discards[i].tile.type);
    }
    return set;
  }

  public getVisibleTileCounts(forSeat: number): number[] {
    const counts = new Array<number>(TILE_TYPE_COUNT).fill(0);
    // Dora indicators
    for (let i = 0; i < this.doraIndicators.length; i++) {
      counts[this.doraIndicators[i]]++;
    }
    for (let s = 0; s < this.playerCount; s++) {
      const seat = this.seats[s];
      // Discards (skip called ones because they are already counted in the caller's meld!)
      for (let i = 0; i < seat.discards.length; i++) {
        if (!seat.discards[i].called) {
          counts[seat.discards[i].tile.type]++;
        }
      }
      // Melds (including Ankan of all seats — in Mahjong Soul Ankan tiles are visible to everyone!)
      for (let i = 0; i < seat.melds.length; i++) {
        for (let j = 0; j < seat.melds[i].tiles.length; j++) {
          counts[seat.melds[i].tiles[j].type]++;
        }
      }
      // Kita
      for (let i = 0; i < seat.kita.length; i++) {
        counts[seat.kita[i].type]++;
      }
      // Own hand & drawn tile
      if (s === forSeat) {
        for (let i = 0; i < seat.hand.length; i++) {
          counts[seat.hand[i].type]++;
        }
        if (seat.drawnTile) {
          counts[seat.drawnTile.type]++;
        }
      }
    }
    return counts;
  }

  private canAnkanDuringRiichi(seat: SeatState, ankanType: TileType): boolean {
    if (!seat.drawnTile || seat.drawnTile.type !== ankanType) return false;
    const beforeCounts = toCounts(seat.hand);
    if (beforeCounts[ankanType] !== 3) return false;
    if (calcChiitoiShanten(beforeCounts, seat.melds.length) === 0) return false;
    if (calcKokushiShanten(beforeCounts, seat.melds.length) === 0) return false;

    const waitsBefore = getWaitingTiles(beforeCounts, seat.melds.length, this.mode);
    if (waitsBefore.length === 0) return false;

    const afterCounts = beforeCounts.slice();
    afterCounts[ankanType] -= 3;
    const waitsAfter = getWaitingTiles(afterCounts, seat.melds.length + 1, this.mode);
    if (waitsBefore.length !== waitsAfter.length) return false;
    for (let i = 0; i < waitsBefore.length; i++) {
      if (waitsBefore[i] !== waitsAfter[i]) return false;
    }

    // Ensure every valid decomposition of (beforeCounts + w) uses ankanType strictly as a closed triplet
    for (let wi = 0; wi < waitsBefore.length; wi++) {
      const withWin = beforeCounts.slice();
      withWin[waitsBefore[wi]]++;
      const decomps = decomposeStandardHands(withWin, waitsBefore[wi], seat.melds, true);
      if (decomps.length === 0) return false;
      for (let di = 0; di < decomps.length; di++) {
        const hasTriplet = decomps[di].groups.some(
          (g) => g.kind === 'triplet' && !g.open && !g.isKan && g.tile === ankanType,
        );
        if (!hasTriplet) return false;
      }
    }

    return true;
  }

  /** Every input of a seat's legal turn actions and wait hints. */
  private seatInputsKey(seatIdx: number): string {
    const seat = this.seats[seatIdx];
    const tileKey = (t: TileInstance): string => `${t.id}.${t.type}${t.red ? 'r' : ''}`;
    const parts: unknown[] = [
      this.mode,
      this.roundWind,
      this.honba,
      this.riichiSticks,
      this.liveWallRemaining,
      this.totalKans,
      this.doraIndicators,
      this.uraDoraIndicators,
      this.isFirstGoAround[seatIdx],
      this.anyCallMade,
      this.isRinshanTurn,
      seat.score,
      seat.seatWind,
      seat.isRiichi,
      seat.isDoubleRiichi,
      seat.ippatsuEligible,
      seat.tempFuriten,
      seat.riichiFuriten,
      seat.kuikaeDisallowed,
      seat.hand.map(tileKey),
      seat.drawnTile ? tileKey(seat.drawnTile) : '',
    ];
    // The open tiles of every seat decide how many copies of a wait remain
    for (const s of this.seats) {
      parts.push(
        s.discards.map((d) => `${d.tile.type}${d.called ? 'c' : ''}`),
        s.melds.map((m) => `${m.kind}:${m.tiles.map(tileKey).join('+')}`),
        s.kita.map((t) => t.type),
      );
    }
    return parts.join('|');
  }

  /** The result of `compute` for the seat's current inputs. Results are shared: callers must not modify them. */
  private derived<V>(seatIdx: number, name: string, compute: () => V): V {
    const key = this.seatInputsKey(seatIdx);
    let entry = this.derivedBySeat.get(seatIdx);
    if (!entry || entry.key !== key) {
      entry = { key, values: new Map() };
      this.derivedBySeat.set(seatIdx, entry);
    }
    if (!entry.values.has(name)) entry.values.set(name, compute());
    return entry.values.get(name) as V;
  }

  public getLegalTurnActionsForSeat(seatIdx: number): AiTurnOptions & { tsumoScore?: ScoreResult } {
    return this.derived(seatIdx, 'legal', () => this.computeLegalTurnActions(seatIdx));
  }

  private computeLegalTurnActions(seatIdx: number): AiTurnOptions & { tsumoScore?: ScoreResult } {
    const seat = this.seats[seatIdx];
    const fullHand: TileInstance[] = seat.drawnTile
      ? seat.hand.concat(seat.drawnTile)
      : seat.hand.slice();
    const fullCounts = toCounts(fullHand);

    // 1. Tsumo
    let canTsumo = false;
    let tsumoScore: ScoreResult | undefined;
    if (seat.drawnTile && calcShanten(fullCounts, seat.melds.length) === -1) {
      const ctx = this.buildWinContext(seatIdx, seat.hand, seat.drawnTile, true);
      const res = evaluateHand(ctx);
      if (res.valid) {
        canTsumo = true;
        tsumoScore = res;
      }
    }

    // 2. Riichi discards
    const riichiDiscards: TileType[] = [];
    const isClosed = seat.melds.every((m) => m.kind === 'ankan');
    if (
      seat.drawnTile &&
      !seat.isRiichi &&
      isClosed &&
      seat.score >= 1000 &&
      this.liveWallRemaining >= 4
    ) {
      const tenpaiMap = getDiscardTenpaiMap(fullHand, seat.melds.length, this.mode);
      for (const discardType of tenpaiMap.keys()) {
        riichiDiscards.push(discardType);
      }
    }

    // 3. Ankan
    const ankanTypes: TileType[] = [];
    if (seat.drawnTile && this.liveWallRemaining > 0 && this.totalKans < 4) {
      for (let t = 0; t < TILE_TYPE_COUNT; t++) {
        if (fullCounts[t] === 4) {
          if (seat.isRiichi) {
            if (this.canAnkanDuringRiichi(seat, t)) {
              ankanTypes.push(t);
            }
          } else {
            ankanTypes.push(t);
          }
        }
      }
    }

    // 4. Kakan (only when not in Riichi, since Riichi requires closed hand)
    const kakanTiles: TileInstance[] = [];
    if (seat.drawnTile && !seat.isRiichi && this.liveWallRemaining > 0 && this.totalKans < 4) {
      for (let i = 0; i < seat.melds.length; i++) {
        const m = seat.melds[i];
        if (m.kind !== 'pon') continue;
        const ponType = m.tiles[0].type;
        const match = fullHand.find((t) => t.type === ponType);
        if (match) kakanTiles.push(match);
      }
    }

    // 5. Kita (3p only, North = 30)
    let canKita = false;
    if (this.mode === '3p' && seat.drawnTile && this.liveWallRemaining > 0) {
      if (seat.isRiichi) {
        canKita = seat.drawnTile.type === 30;
      } else {
        canKita = fullCounts[30] > 0;
      }
    }

    // 6. Kyuushu Kyuuhai (9+ distinct terminals/honors on first draw before any call)
    let canKyuushu = false;
    if (seat.drawnTile && this.isFirstGoAround[seatIdx] && !this.anyCallMade) {
      let distinctTH = 0;
      for (let t = 0; t < TILE_TYPE_COUNT; t++) {
        if (fullCounts[t] > 0 && isTerminalOrHonor(t)) distinctTH++;
      }
      if (distinctTH >= 9) canKyuushu = true;
    }

    return {
      canTsumo,
      tsumoScore,
      riichiDiscards,
      ankanTypes,
      kakanTiles,
      canKita,
      canKyuushu,
      kuikaeDisallowed: seat.kuikaeDisallowed.slice(),
    };
  }

  public getPlayerTurnActions(): PlayerTurnActions {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) {
      return {
        canTsumo: false,
        riichiDiscards: [],
        ankanTypes: [],
        kakanTiles: [],
        canKita: false,
        canKyuushu: false,
        kuikaeDisallowed: [],
      };
    }
    return this.getLegalTurnActionsForSeat(0);
  }

  public getPlayerReactionActions(): PlayerReactionActions | null {
    if (this.phase !== 'awaiting_player_reaction' || !this.pendingWindow) {
      return null;
    }
    return this.pendingWindow.humanOptions;
  }

  private computeWaitHints(
    seatIdx: number,
    closedTiles: readonly TileInstance[],
    extraVisibleTile?: TileInstance,
    assumeRiichi = false,
  ): WaitHint[] {
    const seat = this.seats[seatIdx];
    const counts = toCounts(closedTiles);
    const waits = getWaitingTiles(counts, seat.melds.length, this.mode);
    if (waits.length === 0) return [];

    const visibleCounts = this.getVisibleTileCounts(seatIdx);
    // Note: visibleCounts already includes the seat's current hand + drawnTile (including extraVisibleTile).
    void extraVisibleTile;

    const discardedTypes = new Set<TileType>();
    for (let i = 0; i < seat.discards.length; i++) {
      discardedTypes.add(seat.discards[i].tile.type);
    }
    if (extraVisibleTile) {
      discardedTypes.add(extraVisibleTile.type);
    }
    const isHandFuriten =
      seat.tempFuriten ||
      seat.riichiFuriten ||
      waits.some((w) => discardedTypes.has(w));

    const hints: WaitHint[] = [];
    for (let i = 0; i < waits.length; i++) {
      const w = waits[i];
      const fakeWin: TileInstance = { id: -1, type: w };
      const ctx = this.buildWinContext(seatIdx, closedTiles, fakeWin, false, {
        isLastTile: false,
        isChankan: false,
        isRinshan: false,
        assumeRiichi,
        includeUraDora: false,
      });
      const res = evaluateHand(ctx);
      hints.push({
        tile: w,
        remaining: Math.max(0, 4 - visibleCounts[w]),
        hasYaku: res.valid,
        furiten: isHandFuriten,
        han: res.valid ? res.han : 0,
        limitTier: res.valid ? res.limitTier : 'none',
        yakumanCount: res.valid ? res.yakumanCount : 0,
      });
    }
    return hints;
  }

  public getWaitHintsForDiscard(
    seatIdx: number,
    discardTileId: number,
    assumeRiichi = false,
  ): WaitHint[] {
    return this.derived(seatIdx, `discard:${discardTileId}:${assumeRiichi}`, () => {
      const seat = this.seats[seatIdx];
      const fullHand: TileInstance[] = seat.drawnTile
        ? seat.hand.concat(seat.drawnTile)
        : seat.hand.slice();
      const discardTile = fullHand.find((t) => t.id === discardTileId);
      if (!discardTile) return [];
      const remaining = fullHand.filter((t) => t.id !== discardTileId);
      return this.computeWaitHints(seatIdx, remaining, discardTile, assumeRiichi);
    });
  }

  public getDiscardTenpaiHints(
    seatIdx: number,
    assumeRiichi = false,
  ): Map<TileType, WaitHint[]> {
    return this.derived(seatIdx, `tenpai:${assumeRiichi}`, () =>
      this.computeDiscardTenpaiHints(seatIdx, assumeRiichi),
    );
  }

  private computeDiscardTenpaiHints(
    seatIdx: number,
    assumeRiichi: boolean,
  ): Map<TileType, WaitHint[]> {
    const seat = this.seats[seatIdx];
    const fullHand: TileInstance[] = seat.drawnTile
      ? seat.hand.concat(seat.drawnTile)
      : seat.hand.slice();
    const tenpaiMap = getDiscardTenpaiMap(fullHand, seat.melds.length, this.mode);
    const result = new Map<TileType, WaitHint[]>();
    for (const discardType of tenpaiMap.keys()) {
      const chosenDiscard =
        fullHand.find((t) => t.type === discardType && !t.red) ??
        fullHand.find((t) => t.type === discardType);
      if (!chosenDiscard) continue;
      const remaining = fullHand.filter((t) => t.id !== chosenDiscard.id);
      const hints = this.computeWaitHints(seatIdx, remaining, chosenDiscard, assumeRiichi);
      if (hints.length > 0) {
        result.set(discardType, hints);
      }
    }
    return result;
  }

  public getCurrentWaitHints(seatIdx: number): WaitHint[] {
    return this.derived(seatIdx, 'current', () =>
      this.computeWaitHints(seatIdx, this.seats[seatIdx].hand),
    );
  }

  private computePonCombos(seat: SeatState, targetTile: TileInstance): TileInstance[][] {
    const matching = seat.hand.filter((t) => t.type === targetTile.type);
    if (matching.length < 2) return [];
    // Ensure discarding after Pon has at least 1 non-kuikae tile
    const otherTiles = seat.hand.filter((t) => t.type !== targetTile.type);
    if (otherTiles.length === 0) return [];

    const normals = matching.filter((t) => !t.red);
    const reds = matching.filter((t) => t.red);
    const combos: TileInstance[][] = [];
    if (reds.length > 0 && normals.length > 0) {
      combos.push([reds[0], normals[0]]);
    }
    if (normals.length >= 2) {
      combos.push([normals[0], normals[1]]);
    }
    if (combos.length === 0) {
      combos.push([matching[0], matching[1]]);
    }
    return combos;
  }

  private computeChiKuikaeDisallowed(targetType: TileType, combo: readonly TileInstance[]): TileType[] {
    const types = [targetType, combo[0].type, combo[1].type].sort((a, b) => a - b);
    const disallowed: TileType[] = [targetType];
    const rank = targetType % 9;
    if (targetType === types[0]) {
      // Called low tile (e.g. called 3 with 4,5) -> also disallow 6
      if (rank + 3 <= 8) disallowed.push(targetType + 3);
    } else if (targetType === types[2]) {
      // Called high tile (e.g. called 6 with 4,5) -> also disallow 3
      if (rank - 3 >= 0) disallowed.push(targetType - 3);
    }
    return disallowed;
  }

  private computeChiCombos(seat: SeatState, targetTile: TileInstance): TileInstance[][] {
    if (this.mode !== '4p') return [];
    const t = targetTile.type;
    if (t >= 27) return [];
    const rank = t % 9;
    const patterns: Array<[TileType, TileType]> = [];
    if (rank >= 2) patterns.push([t - 2, t - 1]);
    if (rank >= 1 && rank <= 7) patterns.push([t - 1, t + 1]);
    if (rank <= 6) patterns.push([t + 1, t + 2]);

    const combos: TileInstance[][] = [];
    for (let pi = 0; pi < patterns.length; pi++) {
      const [aType, bType] = patterns[pi];
      const aTiles = seat.hand.filter((x) => x.type === aType);
      const bTiles = seat.hand.filter((x) => x.type === bType);
      if (aTiles.length === 0 || bTiles.length === 0) continue;

      // Distinct red/normal representatives for a and b
      const aReps: TileInstance[] = [];
      const aNormal = aTiles.find((x) => !x.red);
      const aRed = aTiles.find((x) => x.red);
      if (aNormal) aReps.push(aNormal);
      if (aRed) aReps.push(aRed);

      const bReps: TileInstance[] = [];
      const bNormal = bTiles.find((x) => !x.red);
      const bRed = bTiles.find((x) => x.red);
      if (bNormal) bReps.push(bNormal);
      if (bRed) bReps.push(bRed);

      for (let ai = 0; ai < aReps.length; ai++) {
        for (let bi = 0; bi < bReps.length; bi++) {
          const combo = [aReps[ai], bReps[bi]];
          const disallowed = new Set(this.computeChiKuikaeDisallowed(t, combo));
          const hasLegalDiscard = seat.hand.some(
            (x) => x.id !== combo[0].id && x.id !== combo[1].id && !disallowed.has(x.type),
          );
          if (hasLegalDiscard) {
            combos.push(combo);
          }
        }
      }
    }
    return combos;
  }

  private buildReactionOptionsForSeat(
    seatIdx: number,
    fromSeat: number,
    targetTile: TileInstance,
    kind: 'discard' | 'chankan',
    chankanSource?: 'kakan' | 'kita' | 'ankan',
  ): { options: PlayerReactionActions | null; isWaitingOnTile: boolean } {
    const seat = this.seats[seatIdx];
    const counts = toCounts(seat.hand);
    const waits = getWaitingTiles(counts, seat.melds.length, this.mode);
    const isWaitingOnTile = waits.includes(targetTile.type);

    // Ron check
    let canRon = false;
    let ronScore: ScoreResult | undefined;
    if (isWaitingOnTile && !seat.furiten) {
      let allowCheck = true;
      if (kind === 'chankan' && chankanSource === 'ankan') {
        // Ankan can ONLY be robbed for Kokushi Musou
        const testCounts = counts.slice();
        testCounts[targetTile.type]++;
        allowCheck = seat.melds.length === 0 && calcKokushiShanten(testCounts, 0) === -1;
      }
      if (allowCheck) {
        const ctx = this.buildWinContext(seatIdx, seat.hand, targetTile, false, {
          isChankan: kind === 'chankan',
          isRinshan: false,
        });
        const res = evaluateHand(ctx);
        if (res.valid) {
          canRon = true;
          ronScore = res;
        }
      }
    }

    if (kind === 'chankan') {
      if (!canRon) return { options: null, isWaitingOnTile: false };
      return {
        options: {
          targetTile,
          fromSeat,
          canRon: true,
          ronScore,
          canPon: false,
          ponCombos: [],
          canDaiminkan: false,
          chiCombos: [],
        },
        isWaitingOnTile: true,
      };
    }

    // Discard calls (Pon / Daiminkan / Chi)
    // If Suukaikan is pending (4 kans by 2+ players), only Ron may interrupt the abortive draw.
    let ponCombos: TileInstance[][] = [];
    let canDaiminkan = false;
    let chiCombos: TileInstance[][] = [];
    const suukaikanPending = this.totalKans >= 4 && this.kanOwners.size >= 2;

    if (!seat.isRiichi && this.liveWallRemaining > 0 && !suukaikanPending) {
      ponCombos = this.computePonCombos(seat, targetTile);
      if (
        this.totalKans < 4 &&
        counts[targetTile.type] === 3
      ) {
        canDaiminkan = true;
      }
      const isKamicha = (fromSeat + 1) % this.playerCount === seatIdx;
      if (this.mode === '4p' && isKamicha) {
        chiCombos = this.computeChiCombos(seat, targetTile);
      }
    }

    const hasAny = canRon || ponCombos.length > 0 || canDaiminkan || chiCombos.length > 0;
    if (!hasAny) {
      return { options: null, isWaitingOnTile };
    }

    return {
      options: {
        targetTile,
        fromSeat,
        canRon,
        ronScore,
        canPon: ponCombos.length > 0,
        ponCombos,
        canDaiminkan,
        chiCombos,
      },
      isWaitingOnTile,
    };
  }

  private openReactionWindow(
    kind: 'discard' | 'chankan',
    fromSeat: number,
    targetTile: TileInstance,
    chankanSource?: 'kakan' | 'kita' | 'ankan',
  ): void {
    const aiDecisions = new Map<number, AiReactionDecision>();
    const ronEligibleSeats = new Set<number>();
    const waitingTileSeats = new Set<number>();
    let humanOptions: PlayerReactionActions | null = null;
    let anyAiWantsRon = false;
    let anyAiWantsPonOrKan = false;

    for (let offset = 1; offset < this.playerCount; offset++) {
      const s = (fromSeat + offset) % this.playerCount;
      const { options, isWaitingOnTile } = this.buildReactionOptionsForSeat(
        s,
        fromSeat,
        targetTile,
        kind,
        chankanSource,
      );
      if (isWaitingOnTile) waitingTileSeats.add(s);
      if (!options) continue;
      if (options.canRon) ronEligibleSeats.add(s);

      if (s === 0) {
        humanOptions = options;
      } else {
        const profile = this.seats[s].profile!;
        const aiOpts: AiReactionOptions = {
          targetTile: options.targetTile,
          fromSeat: options.fromSeat,
          canRon: options.canRon,
          canPon: options.canPon,
          ponCombos: options.ponCombos,
          canDaiminkan: options.canDaiminkan,
          chiCombos: options.chiCombos,
        };
        const decision = chooseAiReaction(this, s, profile, aiOpts);
        if (decision.kind !== 'pass') {
          aiDecisions.set(s, decision);
          if (decision.kind === 'ron') anyAiWantsRon = true;
          if (decision.kind === 'pon' || decision.kind === 'daiminkan') anyAiWantsPonOrKan = true;
        }
      }
    }

    // Determine whether human should be prompted
    let promptHuman = false;
    if (humanOptions) {
      if (humanOptions.canRon) {
        promptHuman = true;
      } else if (!anyAiWantsRon) {
        if (humanOptions.canPon || humanOptions.canDaiminkan) {
          promptHuman = true;
        } else if (humanOptions.chiCombos.length > 0 && !anyAiWantsPonOrKan) {
          promptHuman = true;
        }
      }
    }

    if (promptHuman && humanOptions) {
      this.pendingWindow = {
        kind,
        chankanSource,
        fromSeat,
        targetTile,
        humanOptions,
        aiDecisions,
        ronEligibleSeats,
        waitingTileSeats,
      };
      this.phase = 'awaiting_player_reaction';
      return;
    }

    // If any AI wants to act, store window so next stepAi() executes that AI reaction cleanly
    if (aiDecisions.size > 0) {
      this.pendingWindow = {
        kind,
        chankanSource,
        fromSeat,
        targetTile,
        humanOptions: null,
        aiDecisions,
        ronEligibleSeats,
        waitingTileSeats,
      };
      this.phase = 'playing';
      return;
    }

    // Nobody reacts -> apply missed-win furiten and continue immediately!
    this.applyMissedWinFuriten(waitingTileSeats, new Set<number>());
    if (kind === 'chankan') {
      this.finishKanOrKitaAfterNoChankan(fromSeat, chankanSource!);
    } else {
      this.finishDiscardWithNoCall(fromSeat);
    }
  }

  private applyMissedWinFuriten(
    waitingSeats: ReadonlySet<number>,
    ronWinners: ReadonlySet<number>,
  ): void {
    for (const s of waitingSeats) {
      if (ronWinners.has(s)) continue;
      const seat = this.seats[s];
      seat.tempFuriten = true;
      if (seat.isRiichi) {
        seat.riichiFuriten = true;
      }
      seat.furiten = true;
    }
  }

  private finalizePendingRiichi(): void {
    if (this.pendingRiichiSeat !== null) {
      const seat = this.seats[this.pendingRiichiSeat];
      seat.score -= 1000;
      this.riichiSticks += 1;
      this.pendingRiichiSeat = null;
    }
  }

  private cancelPendingRiichi(): void {
    if (this.pendingRiichiSeat !== null) {
      const seat = this.seats[this.pendingRiichiSeat];
      seat.isRiichi = false;
      seat.isDoubleRiichi = false;
      seat.ippatsuEligible = false;
      seat.riichiTurnIndex = -1;
      this.safeAgainstRiichi[this.pendingRiichiSeat].clear();
      this.pendingRiichiSeat = null;
    }
  }

  private finishDiscardWithNoCall(fromSeat: number): void {
    this.finalizePendingRiichi();

    // Check abortive draws (4p rules + Suukaikan)
    if (this.mode === '4p') {
      // Suucha Riichi: all 4 players in Riichi
      if (this.seats.every((s) => s.isRiichi)) {
        this.settleAbortiveDraw('suuchaRiichi');
        return;
      }
      // Suufon Renda: first 4 discards with no calls are all the same wind
      if (!this.anyCallMade && this.firstFourDiscards.length === 4) {
        const first = this.firstFourDiscards[0];
        if (isWind(first) && this.firstFourDiscards.every((t) => t === first)) {
          this.settleAbortiveDraw('suufon');
          return;
        }
      }
    }

    // Suukaikan: 4 kans made by 2+ different players
    if (this.totalKans >= 4 && this.kanOwners.size >= 2) {
      this.settleAbortiveDraw('suukaikan');
      return;
    }

    // Exhaustive draw
    if (this.liveWallRemaining <= 0) {
      this.settleExhaustiveDraw();
      return;
    }

    // Advance turn to next seat and draw
    const nextSeat = (fromSeat + 1) % this.playerCount;
    this.turnSeat = nextSeat;
    this.drawForSeat(nextSeat, false);
    this.phase = nextSeat === 0 ? 'awaiting_player_turn' : 'playing';
  }

  private finishKanOrKitaAfterNoChankan(
    actorSeat: number,
    source: 'kakan' | 'kita' | 'ankan',
  ): void {
    // Ankan reveals dora immediately; kakan reveals after next discard
    if (source === 'ankan') {
      this.flipDoraIndicators(1);
    } else if (source === 'kakan') {
      this.pendingDoraFlips++;
    }
    this.drawForSeat(actorSeat, true);
    this.turnSeat = actorSeat;
    this.phase = actorSeat === 0 ? 'awaiting_player_turn' : 'playing';
  }

  private resolvePendingWindow(humanDecision: AiReactionDecision | null): MahjongEvent | null {
    const win = this.pendingWindow;
    if (!win) return null;
    this.pendingWindow = null;
    const prevEventSeq = this.lastEvent?.seq ?? -1;

    const decisions = new Map<number, AiReactionDecision>(win.aiDecisions);
    if (humanDecision && humanDecision.kind !== 'pass') {
      decisions.set(0, humanDecision);
    }

    // 1. Collect Ron winners in turn order starting after fromSeat
    const ronWinners: number[] = [];
    for (let offset = 1; offset < this.playerCount; offset++) {
      const s = (win.fromSeat + offset) % this.playerCount;
      if (decisions.get(s)?.kind === 'ron') {
        ronWinners.push(s);
      }
    }

    if (ronWinners.length > 0) {
      this.applyMissedWinFuriten(win.waitingTileSeats, new Set(ronWinners));
      if (win.kind === 'discard') {
        // Ron cancels pending Riichi stick from discarder
        this.cancelPendingRiichi();
      }
      return this.executeRon(ronWinners, win.fromSeat, win.targetTile, win.kind === 'chankan');
    }

    // No Ron -> apply missed-win furiten to anyone waiting on this tile
    this.applyMissedWinFuriten(win.waitingTileSeats, new Set<number>());

    if (win.kind === 'chankan') {
      this.finishKanOrKitaAfterNoChankan(win.fromSeat, win.chankanSource!);
      return this.lastEvent && this.lastEvent.seq !== prevEventSeq ? this.lastEvent : null;
    }

    // 2. Check Daiminkan / Pon (priority over Chi)
    for (let offset = 1; offset < this.playerCount; offset++) {
      const s = (win.fromSeat + offset) % this.playerCount;
      const dec = decisions.get(s);
      if (dec && (dec.kind === 'daiminkan' || dec.kind === 'pon')) {
        this.finalizePendingRiichi();
        if (dec.kind === 'daiminkan') {
          return this.executeDaiminkan(s, win.fromSeat, win.targetTile);
        }
        return this.executePon(s, win.fromSeat, win.targetTile, dec.comboTileIds);
      }
    }

    // 3. Check Chi (next seat only)
    const nextSeat = (win.fromSeat + 1) % this.playerCount;
    const chiDec = decisions.get(nextSeat);
    if (chiDec && chiDec.kind === 'chi') {
      this.finalizePendingRiichi();
      return this.executeChi(nextSeat, win.fromSeat, win.targetTile, chiDec.comboTileIds);
    }

    // 4. Everyone passed
    this.finishDiscardWithNoCall(win.fromSeat);
    return this.lastEvent && this.lastEvent.seq !== prevEventSeq ? this.lastEvent : null;
  }

  private performDiscard(seatIdx: number, tileId: number, declareRiichi: boolean): MahjongEvent {
    const seat = this.seats[seatIdx];
    const isTsumogiri = seat.drawnTile !== null && seat.drawnTile.id === tileId;

    let discarded: TileInstance | undefined;
    if (isTsumogiri && seat.drawnTile) {
      discarded = seat.drawnTile;
      seat.drawnTile = null;
    } else {
      const idx = seat.hand.findIndex((t) => t.id === tileId);
      if (idx < 0) {
        throw new Error(`Tile ${tileId} not found in seat ${seatIdx} hand`);
      }
      discarded = seat.hand[idx];
      seat.hand.splice(idx, 1);
      if (seat.drawnTile) {
        seat.hand.push(seat.drawnTile);
        seat.drawnTile = null;
      }
      seat.hand = sortTiles(seat.hand);
    }

    // Reveal any pending dora from Daiminkan/Kakan upon discard
    if (this.pendingDoraFlips > 0) {
      this.flipDoraIndicators(this.pendingDoraFlips);
      this.pendingDoraFlips = 0;
    }

    // Existing Riichi player loses Ippatsu after making their next discard
    if (seat.isRiichi) {
      seat.ippatsuEligible = false;
    }

    if (declareRiichi) {
      seat.isRiichi = true;
      seat.isDoubleRiichi = this.isFirstGoAround[seatIdx] && !this.anyCallMade;
      seat.ippatsuEligible = true;
      seat.riichiTurnIndex = seat.discards.length;
      this.pendingRiichiSeat = seatIdx;
      const safeSet = this.safeAgainstRiichi[seatIdx];
      safeSet.clear();
      for (let i = 0; i < seat.discards.length; i++) {
        safeSet.add(seat.discards[i].tile.type);
      }
      safeSet.add(discarded.type);
    }

    seat.discards.push({
      tile: discarded,
      tsumogiri: isTsumogiri,
      isRiichi: declareRiichi,
    });
    seat.kuikaeDisallowed = [];
    this.isFirstGoAround[seatIdx] = false;
    this.isRinshanTurn = false;

    if (!this.anyCallMade && this.firstFourDiscards.length < 4) {
      this.firstFourDiscards.push(discarded.type);
    }

    // Update genbutsu safe sets for all already-Riichi seats
    for (let s = 0; s < this.playerCount; s++) {
      if (this.seats[s].isRiichi) {
        this.safeAgainstRiichi[s].add(discarded.type);
      }
    }

    this.recomputeFuriten(seatIdx);

    const ev = this.emit(declareRiichi ? 'riichi' : 'discard', seatIdx, {
      tile: discarded,
      speechEvent: declareRiichi ? 'riichi' : undefined,
      expression: declareRiichi ? 'smile' : undefined,
    });

    this.openReactionWindow('discard', seatIdx, discarded);
    return ev;
  }

  private executePon(
    callerSeat: number,
    fromSeat: number,
    targetTile: TileInstance,
    comboTileIds: readonly number[],
  ): MahjongEvent {
    const caller = this.seats[callerSeat];
    const from = this.seats[fromSeat];
    if (from.discards.length > 0) {
      from.discards[from.discards.length - 1].called = true;
    }

    const used: TileInstance[] = [];
    const idSet = new Set(comboTileIds);
    const remaining: TileInstance[] = [];
    for (let i = 0; i < caller.hand.length; i++) {
      const t = caller.hand[i];
      if (idSet.has(t.id)) {
        used.push(t);
        idSet.delete(t.id);
      } else {
        remaining.push(t);
      }
    }
    if (used.length !== 2) {
      throw new Error(`Invalid Pon combo for seat ${callerSeat}`);
    }

    caller.hand = sortTiles(remaining);
    caller.drawnTile = null;
    caller.tempFuriten = false;
    caller.melds.push({
      kind: 'pon',
      tiles: [targetTile, used[0], used[1]],
      calledTile: targetTile,
      fromSeat,
    });
    caller.kuikaeDisallowed = [targetTile.type];

    this.breakIppatsuAndFirstGoAround();
    this.isRinshanTurn = false;
    this.turnSeat = callerSeat;
    this.recomputeFuriten(callerSeat);
    this.phase = callerSeat === 0 ? 'awaiting_player_turn' : 'playing';

    return this.emit('pon', callerSeat, {
      fromSeat,
      tile: targetTile,
      speechEvent: 'call',
      expression: 'smile',
    });
  }

  private executeChi(
    callerSeat: number,
    fromSeat: number,
    targetTile: TileInstance,
    comboTileIds: readonly number[],
  ): MahjongEvent {
    const caller = this.seats[callerSeat];
    const from = this.seats[fromSeat];
    if (from.discards.length > 0) {
      from.discards[from.discards.length - 1].called = true;
    }

    const used: TileInstance[] = [];
    const idSet = new Set(comboTileIds);
    const remaining: TileInstance[] = [];
    for (let i = 0; i < caller.hand.length; i++) {
      const t = caller.hand[i];
      if (idSet.has(t.id)) {
        used.push(t);
        idSet.delete(t.id);
      } else {
        remaining.push(t);
      }
    }
    if (used.length !== 2) {
      throw new Error(`Invalid Chi combo for seat ${callerSeat}`);
    }

    const meldTiles = sortTiles([targetTile, used[0], used[1]]);
    caller.hand = sortTiles(remaining);
    caller.drawnTile = null;
    caller.tempFuriten = false;
    caller.melds.push({
      kind: 'chi',
      tiles: meldTiles,
      calledTile: targetTile,
      fromSeat,
    });
    caller.kuikaeDisallowed = this.computeChiKuikaeDisallowed(targetTile.type, used);

    this.breakIppatsuAndFirstGoAround();
    this.isRinshanTurn = false;
    this.turnSeat = callerSeat;
    this.recomputeFuriten(callerSeat);
    this.phase = callerSeat === 0 ? 'awaiting_player_turn' : 'playing';

    return this.emit('chi', callerSeat, {
      fromSeat,
      tile: targetTile,
      speechEvent: 'call',
      expression: 'smile',
    });
  }

  private executeDaiminkan(
    callerSeat: number,
    fromSeat: number,
    targetTile: TileInstance,
  ): MahjongEvent {
    const caller = this.seats[callerSeat];
    const from = this.seats[fromSeat];
    if (from.discards.length > 0) {
      from.discards[from.discards.length - 1].called = true;
    }

    const used: TileInstance[] = [];
    const remaining: TileInstance[] = [];
    for (let i = 0; i < caller.hand.length; i++) {
      const t = caller.hand[i];
      if (t.type === targetTile.type && used.length < 3) {
        used.push(t);
      } else {
        remaining.push(t);
      }
    }
    if (used.length !== 3) {
      throw new Error(`Invalid Daiminkan for seat ${callerSeat}`);
    }

    caller.hand = sortTiles(remaining);
    caller.drawnTile = null;
    caller.tempFuriten = false;
    caller.melds.push({
      kind: 'daiminkan',
      tiles: [targetTile, ...used],
      calledTile: targetTile,
      fromSeat,
    });
    caller.kuikaeDisallowed = [];
    this.totalKans++;
    this.kanOwners.add(callerSeat);
    this.pendingDoraFlips++;

    this.breakIppatsuAndFirstGoAround();
    this.drawForSeat(callerSeat, true);
    this.turnSeat = callerSeat;
    this.phase = callerSeat === 0 ? 'awaiting_player_turn' : 'playing';

    return this.emit('kan', callerSeat, {
      fromSeat,
      tile: targetTile,
      speechEvent: 'call',
      expression: 'happy',
    });
  }

  private performAnkan(seatIdx: number, ankanType: TileType): MahjongEvent {
    const seat = this.seats[seatIdx];
    const full = seat.drawnTile ? seat.hand.concat(seat.drawnTile) : seat.hand.slice();
    const used: TileInstance[] = [];
    const remaining: TileInstance[] = [];
    for (let i = 0; i < full.length; i++) {
      if (full[i].type === ankanType) used.push(full[i]);
      else remaining.push(full[i]);
    }
    if (used.length !== 4) {
      throw new Error(`Invalid Ankan of type ${ankanType} for seat ${seatIdx}`);
    }

    seat.hand = sortTiles(remaining);
    seat.drawnTile = null;
    seat.melds.push({
      kind: 'ankan',
      tiles: used,
    });
    this.totalKans++;
    this.kanOwners.add(seatIdx);
    this.breakIppatsuAndFirstGoAround();

    const ev = this.emit('kan', seatIdx, {
      tile: used[0],
      speechEvent: 'call',
      expression: 'happy',
    });

    // Check Kokushi Chankan on Ankan
    this.openReactionWindow('chankan', seatIdx, used[0], 'ankan');
    return ev;
  }

  private performKakan(seatIdx: number, tileId: number): MahjongEvent {
    const seat = this.seats[seatIdx];
    const full = seat.drawnTile ? seat.hand.concat(seat.drawnTile) : seat.hand.slice();
    const addedTile = full.find((t) => t.id === tileId);
    if (!addedTile) {
      throw new Error(`Invalid Kakan tile ${tileId} for seat ${seatIdx}`);
    }
    const meldIdx = seat.melds.findIndex((m) => m.kind === 'pon' && m.tiles[0].type === addedTile.type);
    if (meldIdx < 0) {
      throw new Error(`No matching Pon meld for Kakan tile ${tileId}`);
    }

    const meld = seat.melds[meldIdx];
    seat.hand = sortTiles(full.filter((t) => t.id !== tileId));
    seat.drawnTile = null;
    seat.melds[meldIdx] = {
      ...meld,
      kind: 'kakan',
      tiles: [...meld.tiles, addedTile],
    };
    this.totalKans++;
    this.kanOwners.add(seatIdx);
    this.breakIppatsuAndFirstGoAround();

    const ev = this.emit('kan', seatIdx, {
      tile: addedTile,
      speechEvent: 'call',
      expression: 'happy',
    });

    // Check Chankan on Kakan
    this.openReactionWindow('chankan', seatIdx, addedTile, 'kakan');
    return ev;
  }

  private performKita(seatIdx: number): MahjongEvent {
    const seat = this.seats[seatIdx];
    let northTile: TileInstance | undefined;
    if (seat.drawnTile && seat.drawnTile.type === 30) {
      northTile = seat.drawnTile;
      seat.drawnTile = null;
    } else {
      const idx = seat.hand.findIndex((t) => t.type === 30);
      if (idx < 0) {
        throw new Error(`No North tile available for Kita on seat ${seatIdx}`);
      }
      northTile = seat.hand[idx];
      seat.hand.splice(idx, 1);
      if (seat.drawnTile) {
        seat.hand.push(seat.drawnTile);
        seat.drawnTile = null;
      }
      seat.hand = sortTiles(seat.hand);
    }

    seat.kita.push(northTile);
    this.breakIppatsuAndFirstGoAround();

    const ev = this.emit('kita', seatIdx, {
      tile: northTile,
      speechEvent: 'call',
      expression: 'smile',
    });

    // In 3P Mahjong Soul, Kita can be robbed by Chankan!
    this.openReactionWindow('chankan', seatIdx, northTile, 'kita');
    return ev;
  }

  private computeNextRoundPlan(
    dealerContinues: boolean,
    isDraw: boolean,
    isAbortiveDraw: boolean,
  ): {
    dealerSeat: number;
    roundWind: number;
    roundNumber: number;
    honba: number;
    matchEnds: boolean;
  } {
    const targetScore = this.mode === '4p' ? 30000 : 40000;
    const maxWind = this.length === 'east' ? 0 : 1;

    // 1. Tobi (any player < 0) immediately ends the match
    const anyTobi = this.seats.some((s) => s.score < 0);
    if (anyTobi) {
      return {
        dealerSeat: this.dealerSeat,
        roundWind: this.roundWind,
        roundNumber: this.roundNumber,
        honba: this.honba,
        matchEnds: true,
      };
    }

    const inAllLast =
      this.roundWind === maxWind && this.roundNumber === this.playerCount - 1;
    const inSuddenDeath = this.roundWind > maxWind;

    // 2. Agari-yame / Tenpai-yame for dealer in All-Last or Sudden Death (not abortive draw)
    if (dealerContinues && !isAbortiveDraw && (inAllLast || inSuddenDeath)) {
      const dealerScore = this.seats[this.dealerSeat].score;
      const dealerIsFirst = this.seats.every(
        (s) =>
          s.seat === this.dealerSeat ||
          dealerScore > s.score ||
          (dealerScore === s.score &&
            this.startingSeatOrder(this.dealerSeat) < this.startingSeatOrder(s.seat)),
      );
      if (dealerIsFirst && dealerScore >= targetScore) {
        return {
          dealerSeat: this.dealerSeat,
          roundWind: this.roundWind,
          roundNumber: this.roundNumber,
          honba: this.honba,
          matchEnds: true,
        };
      }
    }

    // 3. Sudden Death end: if any player >= targetScore (and not abortive draw), match ends!
    if (inSuddenDeath && !isAbortiveDraw && this.seats.some((s) => s.score >= targetScore)) {
      return {
        dealerSeat: this.dealerSeat,
        roundWind: this.roundWind,
        roundNumber: this.roundNumber,
        honba: this.honba,
        matchEnds: true,
      };
    }

    // 4. Compute next dealer / round / honba
    if (dealerContinues) {
      return {
        dealerSeat: this.dealerSeat,
        roundWind: this.roundWind,
        roundNumber: this.roundNumber,
        honba: this.honba + 1,
        matchEnds: false,
      };
    }

    const nextDealer = (this.dealerSeat + 1) % this.playerCount;
    let nextRoundNum = this.roundNumber + 1;
    let nextWind = this.roundWind;
    if (nextRoundNum >= this.playerCount) {
      nextRoundNum = 0;
      nextWind += 1;
    }
    const nextHonba = isDraw ? this.honba + 1 : 0;

    // 5. Check end after All-Last (entering Sudden Death or ending)
    if (nextWind === maxWind + 1 && nextRoundNum === 0) {
      if (this.seats.some((s) => s.score >= targetScore)) {
        return {
          dealerSeat: nextDealer,
          roundWind: nextWind,
          roundNumber: nextRoundNum,
          honba: nextHonba,
          matchEnds: true,
        };
      }
      // Continue into Sudden Death (South in East game, West in South game)
      return {
        dealerSeat: nextDealer,
        roundWind: nextWind,
        roundNumber: nextRoundNum,
        honba: nextHonba,
        matchEnds: false,
      };
    }

    // 6. End after full Sudden Death wind completes
    if (nextWind >= maxWind + 2) {
      return {
        dealerSeat: nextDealer,
        roundWind: nextWind,
        roundNumber: nextRoundNum,
        honba: nextHonba,
        matchEnds: true,
      };
    }

    return {
      dealerSeat: nextDealer,
      roundWind: nextWind,
      roundNumber: nextRoundNum,
      honba: nextHonba,
      matchEnds: false,
    };
  }

  private executeTsumo(winnerSeat: number): MahjongEvent {
    const seat = this.seats[winnerSeat];
    if (!seat.drawnTile) {
      throw new Error(`Seat ${winnerSeat} cannot Tsumo without drawnTile`);
    }
    const winTile = seat.drawnTile;
    const ctx = this.buildWinContext(winnerSeat, seat.hand, winTile, true);
    const score = evaluateHand(ctx);
    if (!score.valid) {
      throw new Error(`Invalid Tsumo on seat ${winnerSeat}`);
    }

    const deltas = new Array<number>(this.playerCount).fill(0);
    const isDealer = seat.seatWind === 0;
    for (let s = 0; s < this.playerCount; s++) {
      if (s === winnerSeat) continue;
      const pay = isDealer
        ? score.tsumoNonDealerPay
        : this.seats[s].seatWind === 0
          ? score.tsumoDealerPay
          : score.tsumoNonDealerPay;
      deltas[s] -= pay;
      deltas[winnerSeat] += pay;
    }
    deltas[winnerSeat] += this.riichiSticks * 1000;
    this.riichiSticks = 0;

    for (let s = 0; s < this.playerCount; s++) {
      this.seats[s].score += deltas[s];
    }

    const dealerContinues = winnerSeat === this.dealerSeat;
    const plan = this.computeNextRoundPlan(dealerContinues, false, false);
    this.nextRoundPlan = plan;

    this.roundResult = {
      kind: 'win',
      roundWind: this.roundWind,
      roundNumber: this.roundNumber,
      honba: this.honba,
      winners: [
        {
          seat: winnerSeat,
          fromSeat: winnerSeat,
          isTsumo: true,
          hand: seat.hand.slice(),
          winTile,
          melds: seat.melds.map((m) => ({ ...m, tiles: m.tiles.slice() })),
          kita: seat.kita.slice(),
          score,
          doraIndicators: this.doraIndicators.slice(),
          uraDoraIndicators: seat.isRiichi ? this.uraDoraIndicators.slice() : [],
        },
      ],
      tenpaiSeats: [winnerSeat],
      nagashiSeats: [],
      scoreDeltas: deltas,
      scoresAfter: this.seats.map((s) => s.score),
      dealerContinues,
      matchEndsAfterRound: plan.matchEnds,
    };

    if (this.tally) countMahjongHand(this.tally, this.roundResult, this.seats[0]);
    this.phase = 'round_end';
    return this.emit('tsumo', winnerSeat, {
      fromSeat: winnerSeat,
      tile: winTile,
      speechEvent: 'win',
      expression: 'happy',
    });
  }

  private executeRon(
    winnerSeats: readonly number[],
    fromSeat: number,
    winTile: TileInstance,
    isChankan: boolean,
  ): MahjongEvent {
    const deltas = new Array<number>(this.playerCount).fill(0);
    const winners: RoundWinnerEntry[] = [];

    // Winner closest in turn order receives riichi sticks & honba (Atamahane for bonuses only)
    for (let i = 0; i < winnerSeats.length; i++) {
      const wSeat = winnerSeats[i];
      const seat = this.seats[wSeat];
      const getsBonus = i === 0;
      const ctx = this.buildWinContext(wSeat, seat.hand, winTile, false, {
        isChankan,
        isRinshan: false,
        includeHonba: getsBonus,
        includeRiichiSticks: getsBonus,
      });
      const score = evaluateHand(ctx);
      if (!score.valid) {
        throw new Error(`Invalid Ron on seat ${wSeat}`);
      }
      deltas[fromSeat] -= score.ronPay;
      deltas[wSeat] += score.totalGain;

      winners.push({
        seat: wSeat,
        fromSeat,
        isTsumo: false,
        hand: seat.hand.slice(),
        winTile,
        melds: seat.melds.map((m) => ({ ...m, tiles: m.tiles.slice() })),
        kita: seat.kita.slice(),
        score,
        doraIndicators: this.doraIndicators.slice(),
        uraDoraIndicators: seat.isRiichi ? this.uraDoraIndicators.slice() : [],
      });
    }

    this.riichiSticks = 0;
    for (let s = 0; s < this.playerCount; s++) {
      this.seats[s].score += deltas[s];
    }

    const dealerContinues = winnerSeats.includes(this.dealerSeat);
    const plan = this.computeNextRoundPlan(dealerContinues, false, false);
    this.nextRoundPlan = plan;

    this.roundResult = {
      kind: 'win',
      roundWind: this.roundWind,
      roundNumber: this.roundNumber,
      honba: this.honba,
      winners,
      tenpaiSeats: winnerSeats.slice(),
      nagashiSeats: [],
      scoreDeltas: deltas,
      scoresAfter: this.seats.map((s) => s.score),
      dealerContinues,
      matchEndsAfterRound: plan.matchEnds,
    };

    if (this.tally) countMahjongHand(this.tally, this.roundResult, this.seats[0]);
    this.phase = 'round_end';
    const primaryWinner = winnerSeats[0];
    return this.emit('ron', primaryWinner, {
      fromSeat,
      tile: winTile,
      speechEvent: fromSeat === 0 ? 'win' : primaryWinner === 0 ? 'dealIn' : 'win',
      expression: primaryWinner === 0 ? 'sad' : 'happy',
    });
  }

  private settleAbortiveDraw(drawKind: Exclude<DrawRoundKind, 'exhaustive'>): MahjongEvent {
    const deltas = new Array<number>(this.playerCount).fill(0);
    const plan = this.computeNextRoundPlan(true, true, true);
    this.nextRoundPlan = plan;

    this.roundResult = {
      kind: 'draw',
      roundWind: this.roundWind,
      roundNumber: this.roundNumber,
      honba: this.honba,
      winners: [],
      drawKind,
      ...(drawKind === 'kyuushu' ? { drawSeat: this.turnSeat } : {}),
      tenpaiSeats: [],
      nagashiSeats: [],
      scoreDeltas: deltas,
      scoresAfter: this.seats.map((s) => s.score),
      dealerContinues: true,
      matchEndsAfterRound: plan.matchEnds,
    };

    if (this.tally) countMahjongHand(this.tally, this.roundResult, this.seats[0]);
    this.phase = 'round_end';
    return this.emit('draw_round', this.turnSeat);
  }

  private settleExhaustiveDraw(): MahjongEvent {
    const tenpaiSeats: number[] = [];
    const nagashiSeats: number[] = [];

    for (let s = 0; s < this.playerCount; s++) {
      const seat = this.seats[s];
      const waits = getWaitingTiles(toCounts(seat.hand), seat.melds.length, this.mode);
      if (waits.length > 0) {
        tenpaiSeats.push(s);
      }
      if (
        seat.discards.length > 0 &&
        seat.discards.every((d) => !d.called && isTerminalOrHonor(d.tile.type))
      ) {
        nagashiSeats.push(s);
      }
    }

    const deltas = new Array<number>(this.playerCount).fill(0);

    if (nagashiSeats.length > 0) {
      // Nagashi Mangan replaces normal noten payments
      for (let i = 0; i < nagashiSeats.length; i++) {
        const ns = nagashiSeats[i];
        const isDealer = this.seats[ns].seatWind === 0;
        for (let other = 0; other < this.playerCount; other++) {
          if (other === ns) continue;
          const pay = isDealer
            ? 4000
            : this.seats[other].seatWind === 0
              ? 4000
              : 2000;
          deltas[other] -= pay;
          deltas[ns] += pay;
        }
      }
    } else if (tenpaiSeats.length > 0 && tenpaiSeats.length < this.playerCount) {
      const pool = this.mode === '4p' ? 3000 : 2000;
      const notenCount = this.playerCount - tenpaiSeats.length;
      const gainPerTenpai = pool / tenpaiSeats.length;
      const lossPerNoten = pool / notenCount;
      for (let s = 0; s < this.playerCount; s++) {
        if (tenpaiSeats.includes(s)) {
          deltas[s] += gainPerTenpai;
        } else {
          deltas[s] -= lossPerNoten;
        }
      }
    }

    for (let s = 0; s < this.playerCount; s++) {
      this.seats[s].score += deltas[s];
    }

    const dealerContinues = tenpaiSeats.includes(this.dealerSeat);
    const plan = this.computeNextRoundPlan(dealerContinues, true, false);
    this.nextRoundPlan = plan;

    this.roundResult = {
      kind: 'draw',
      roundWind: this.roundWind,
      roundNumber: this.roundNumber,
      honba: this.honba,
      winners: [],
      drawKind: 'exhaustive',
      tenpaiSeats,
      nagashiSeats,
      scoreDeltas: deltas,
      scoresAfter: this.seats.map((s) => s.score),
      dealerContinues,
      matchEndsAfterRound: plan.matchEnds,
    };

    if (this.tally) countMahjongHand(this.tally, this.roundResult, this.seats[0]);
    this.phase = 'round_end';
    return this.emit('draw_round', this.dealerSeat);
  }

  private get startingDealerSeat(): number {
    return (
      (((this.dealerSeat - this.roundNumber) % this.playerCount) + this.playerCount) %
      this.playerCount
    );
  }

  private startingSeatOrder(seat: number): number {
    return (seat - this.startingDealerSeat + this.playerCount) % this.playerCount;
  }

  private finalizeMatch(): MahjongEvent {
    // Award any remaining riichi sticks to 1st place
    const sortedSeats = this.seats.slice().sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return this.startingSeatOrder(a.seat) - this.startingSeatOrder(b.seat);
    });

    if (this.riichiSticks > 0 && sortedSeats.length > 0) {
      sortedSeats[0].score += this.riichiSticks * 1000;
      this.riichiSticks = 0;
    }

    const returnScore = this.mode === '4p' ? 30000 : 40000;
    const oka = this.mode === '4p' ? 20 : 15;
    const uma = this.mode === '4p' ? [15, 5, -5, -15] : [15, 0, -15];

    const rankings: MatchRankingEntry[] = sortedSeats.map((s, idx) => {
      const raw = (s.score - returnScore) / 1000 + uma[idx] + (idx === 0 ? oka : 0);
      const delta = Math.round(raw * 10) / 10;
      return {
        rank: idx + 1,
        seat: s.seat,
        isHuman: s.isHuman,
        profile: s.profile,
        score: s.score,
        delta,
      };
    });

    this.matchResult = {
      mode: this.mode,
      length: this.length,
      rankings,
    };
    this.phase = 'match_end';
    const topSeat = rankings[0].seat;
    return this.emit('match_end', topSeat, {
      speechEvent: 'matchWin',
      expression: 'happy',
    });
  }

  private hasPreparedTurn(): boolean {
    const p = this.preparedTurn;
    return (
      p !== null &&
      p.seat === this.turnSeat &&
      p.eventSeq === this.eventSeq &&
      p.liveWallRemaining === this.liveWallRemaining &&
      p.rngState === this.rng.getState()
    );
  }

  private decideAiTurn(): PreparedTurn {
    const seat = this.turnSeat;
    const live = this.rng;
    const rngAfter = live.fork();
    // chooseAiTurnAction changes nothing but the random sequence, so it draws from the copy
    this.rng = rngAfter;
    try {
      return {
        seat,
        eventSeq: this.eventSeq,
        liveWallRemaining: this.liveWallRemaining,
        rngState: live.getState(),
        decision: chooseAiTurnAction(this, seat, this.seats[seat].profile!),
        rngAfter,
      };
    } finally {
      this.rng = live;
    }
  }

  /**
   * Works out the coming AI turn without taking it, so that stepAi() only has to carry it out.
   * The match, its random state and its snapshot are unchanged, and stepAi() acts the same without it.
   */
  public prepareAiTurn(): void {
    if (this.phase !== 'playing' || this.pendingWindow || this.turnSeat === 0) return;
    if (this.hasPreparedTurn()) return;
    const turn = this.decideAiTurn();
    this.preparedTurn = turn;
    if (turn.decision.kind !== 'discard' && turn.decision.kind !== 'riichi') return;

    // The other seats judge the discard inside stepAi(). Judging it once now fills the suit tables they need.
    const { tileId } = turn.decision;
    const actor = this.seats[turn.seat];
    const tile =
      actor.drawnTile?.id === tileId ? actor.drawnTile : actor.hand.find((t) => t.id === tileId)!;
    for (let offset = 1; offset < this.playerCount; offset++) {
      const s = (turn.seat + offset) % this.playerCount;
      const { options } = this.buildReactionOptionsForSeat(s, turn.seat, tile, 'discard');
      if (options && s !== 0) chooseAiReaction(this, s, this.seats[s].profile!, options);
    }
  }

  public stepAi(): MahjongEvent | null {
    if (this.phase !== 'playing') return null;

    // 1. Resolve queued AI reaction window (Ron / Pon / Chi / Daiminkan / Chankan)
    if (this.pendingWindow) {
      return this.resolvePendingWindow(null);
    }

    // 2. Execute current AI seat's turn action
    const seatIdx = this.turnSeat;
    if (seatIdx === 0) {
      this.phase = 'awaiting_player_turn';
      return null;
    }
    const { decision, rngAfter } = this.hasPreparedTurn() ? this.preparedTurn! : this.decideAiTurn();
    this.preparedTurn = null;
    this.rng = rngAfter;

    switch (decision.kind) {
      case 'tsumo':
        return this.executeTsumo(seatIdx);
      case 'kyuushu':
        return this.settleAbortiveDraw('kyuushu');
      case 'kita':
        return this.performKita(seatIdx);
      case 'ankan':
        return this.performAnkan(seatIdx, decision.type);
      case 'kakan':
        return this.performKakan(seatIdx, decision.tileId);
      case 'riichi':
        return this.performDiscard(seatIdx, decision.tileId, true);
      case 'discard':
        return this.performDiscard(seatIdx, decision.tileId, false);
    }
  }

  public playerDiscard(tileId: number): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const seat = this.seats[0];
    if (seat.isRiichi) {
      if (!seat.drawnTile || seat.drawnTile.id !== tileId) return null;
    } else {
      const full = seat.drawnTile ? seat.hand.concat(seat.drawnTile) : seat.hand;
      const tile = full.find((t) => t.id === tileId);
      if (!tile) return null;
      if (seat.kuikaeDisallowed.includes(tile.type)) return null;
    }
    return this.performDiscard(0, tileId, false);
  }

  public playerRiichi(tileId: number): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    const seat = this.seats[0];
    const full = seat.drawnTile ? seat.hand.concat(seat.drawnTile) : seat.hand;
    const tile = full.find((t) => t.id === tileId);
    if (!tile || !legal.riichiDiscards.includes(tile.type)) return null;
    return this.performDiscard(0, tileId, true);
  }

  public playerTsumo(): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    if (!legal.canTsumo) return null;
    return this.executeTsumo(0);
  }

  public playerAnkan(type: TileType): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    if (!legal.ankanTypes.includes(type)) return null;
    return this.performAnkan(0, type);
  }

  public playerKakan(tileId: number): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    if (!legal.kakanTiles.some((t) => t.id === tileId)) return null;
    return this.performKakan(0, tileId);
  }

  public playerKita(): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    if (!legal.canKita) return null;
    return this.performKita(0);
  }

  public playerKyuushu(): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_turn' || this.turnSeat !== 0) return null;
    const legal = this.getLegalTurnActionsForSeat(0);
    if (!legal.canKyuushu) return null;
    return this.settleAbortiveDraw('kyuushu');
  }

  public playerRon(): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_reaction' || !this.pendingWindow?.humanOptions?.canRon) {
      return null;
    }
    return this.resolvePendingWindow({ kind: 'ron' });
  }

  public playerPon(comboTileIds?: number[]): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_reaction' || !this.pendingWindow?.humanOptions?.canPon) {
      return null;
    }
    const combos = this.pendingWindow.humanOptions.ponCombos;
    let chosen: TileInstance[] | undefined;
    if (comboTileIds && comboTileIds.length === 2) {
      const targetSet = new Set(comboTileIds);
      chosen = combos.find((c) => c.every((t) => targetSet.has(t.id)));
      if (!chosen) {
        // Also allow matching any 2 valid copies of targetTile.type in human hand
        const targetType = this.pendingWindow.humanOptions.targetTile.type;
        const matched = this.seats[0].hand.filter(
          (t) => targetSet.has(t.id) && t.type === targetType,
        );
        if (matched.length === 2) chosen = matched;
      }
    } else {
      chosen = combos[0];
    }
    if (!chosen) return null;
    return this.resolvePendingWindow({ kind: 'pon', comboTileIds: chosen.map((t) => t.id) });
  }

  public playerChi(comboTileIds: number[]): MahjongEvent | null {
    if (
      this.phase !== 'awaiting_player_reaction' ||
      !this.pendingWindow?.humanOptions ||
      this.pendingWindow.humanOptions.chiCombos.length === 0
    ) {
      return null;
    }
    const combos = this.pendingWindow.humanOptions.chiCombos;
    const targetSet = new Set(comboTileIds);
    const chosen = combos.find((c) => c.length === 2 && c.every((t) => targetSet.has(t.id)));
    if (!chosen) return null;
    return this.resolvePendingWindow({ kind: 'chi', comboTileIds: chosen.map((t) => t.id) });
  }

  public playerDaiminkan(): MahjongEvent | null {
    if (
      this.phase !== 'awaiting_player_reaction' ||
      !this.pendingWindow?.humanOptions?.canDaiminkan
    ) {
      return null;
    }
    return this.resolvePendingWindow({ kind: 'daiminkan' });
  }

  public playerPassReaction(): MahjongEvent | null {
    if (this.phase !== 'awaiting_player_reaction' || !this.pendingWindow) {
      return null;
    }
    return this.resolvePendingWindow({ kind: 'pass' });
  }

  public advanceNextRound(): MahjongEvent | null {
    if (this.phase !== 'round_end' || !this.nextRoundPlan) {
      return null;
    }
    const plan = this.nextRoundPlan;
    this.nextRoundPlan = null;

    if (plan.matchEnds) {
      return this.finalizeMatch();
    }

    this.dealerSeat = plan.dealerSeat;
    this.roundWind = plan.roundWind;
    this.roundNumber = plan.roundNumber;
    this.honba = plan.honba;
    this.startRound();
    return this.lastEvent;
  }
}

export function createMahjongMatch(config: MahjongMatchConfig): MahjongMatch {
  return new MahjongMatch(config);
}

export function deserializeMahjongMatch(snapshot: MahjongMatchSnapshot): MahjongMatch {
  return MahjongMatch.deserialize(snapshot);
}
