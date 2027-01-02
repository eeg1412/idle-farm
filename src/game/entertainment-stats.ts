import { SUGOROKU_ALL_EVENTS, SUGOROKU_ALL_ITEMS } from './boardgame/sugoroku-board.ts';
import type {
  LudoCharacterProfile,
  LudoEvent,
  LudoMatchSnapshot,
  LudoTakeoffRule,
  OldMaidEvent,
  OldMaidMatchSnapshot,
  ReversiDifficultyVariant,
  ReversiEvent,
  ReversiFirstMove,
  ReversiMatchSnapshot,
  SugorokuCourseLength,
  SugorokuEvent,
  SugorokuFinishRule,
  SugorokuItemId,
  SugorokuMatchSnapshot,
  SugorokuSurpriseEventId,
} from './boardgame/types.ts';
import type { MahjongMatchSnapshot, RoundResult, SeatState } from './mahjong/engine.ts';
import type { MahjongLength, MahjongMode } from './mahjong/tiles.ts';
import { YAKU_CATALOG } from './mahjong/yaku.ts';
import type { LimitTier, YakuId } from './mahjong/yaku.ts';
import { managerIds } from './manager-roster.ts';

// Lifetime results of the Mahjong Parlor and the Board Game Club. They belong to the account and
// survive selling the farm. A match counts its own play in `tally` inside the match snapshot, and the
// transaction that ends the match adds it here once.

export type MahjongBestHand = {
  points: number;
  han: number;
  fu: number;
  limitTier: LimitTier;
  yakumanCount: number;
  yaku: YakuId[];
};

/** The player's finished hands. */
export type MahjongTally = {
  hands: number;
  wins: number;
  tsumoWins: number;
  winPoints: number;
  dealIns: number;
  dealInPoints: number;
  biggestDealIn: number;
  riichiHands: number;
  riichiWins: number;
  riichiDealIns: number;
  riichiWinPoints: number;
  /** Sum of the turns riichi was declared on. */
  riichiTurns: number;
  /** Hands opened with a chi, pon or open kan. */
  callHands: number;
  callWins: number;
  callDealIns: number;
  callWinPoints: number;
  /** Hands another player won by self-draw. */
  tsumoLosses: number;
  dealerHands: number;
  dealerWins: number;
  exhaustiveDraws: number;
  tenpaiDraws: number;
  abortiveDraws: number;
  /** Sum of the turns the wins came on. */
  winTurns: number;
  /** Han from every kind of dora in the wins. */
  doraHan: number;
  /** Points gained minus points lost over all hands; may be negative. */
  netPoints: number;
  chis: number;
  pons: number;
  kans: number;
  kitas: number;
  yakumans: number;
  /** By seat: what the player did to each opponent, and what each opponent did to the player. */
  hits: number[];
  hitsTaken: number[];
  /** Wins at each limit; `none` is below mangan. */
  tiers: Partial<Record<LimitTier, number>>;
  /** Wins with each yaku or kind of dora, and hands ended by nagashi mangan. */
  yaku: Partial<Record<YakuId, number>>;
  best: MahjongBestHand | null;
};

export type LudoTally = {
  rolls: number;
  /** Rolls of 1 to 6. */
  dice: number[];
  tripleSixes: number;
  noMoves: number;
  takeoffs: number;
  jumps: number;
  shortcuts: number;
  bumps: number;
  shortcutBumps: number;
  bumped: number;
  arrivals: number;
  /** By seat: what the player did to each opponent, and what each opponent did to the player. */
  hits: number[];
  hitsTaken: number[];
};

export type SugorokuTally = {
  rolls: number;
  /** Dice showing 1 to 6; both dice of a double roll and the chosen remote die count. */
  dice: number[];
  itemsGained: Partial<Record<SugorokuItemId, number>>;
  itemsUsed: Partial<Record<SugorokuItemId, number>>;
  events: Partial<Record<SugorokuSurpriseEventId, number>>;
  boosts: number;
  bumpBoosts: number;
  slips: number;
  rests: number;
  bonusRolls: number;
  swaps: number;
  shieldBlocks: number;
  /** Opponents who slipped on the player's banana, and bananas the player slipped on. */
  bananaHits: number;
  bananaTaken: number;
  /** Tiles moved forward and back by walking, boosts and slips; swaps are left out. */
  tilesForward: number;
  tilesBack: number;
  /** By seat: what the player did to each opponent, and what each opponent did to the player. */
  hits: number[];
  hitsTaken: number[];
};

export type ReversiTally = {
  /** Discs the player turned over, and the most in one placement. */
  flips: number;
  bestFlip: number;
  corners: number;
  passes: number;
  /** By seat: discs the player turned over, and discs each opponent turned over. */
  hits: number[];
  hitsTaken: number[];
};

export type OldMaidTally = {
  /** Times the player drew the ghost, and times it was drawn from the player. */
  ghostsDrawn: number;
  ghostsGiven: number;
  /** Pairs laid down, including those from the deal. */
  pairs: number;
  /** Offers made with a raised card, and how many of those raised cards were drawn. */
  raises: number;
  raisesTaken: number;
  /** By seat: the ghosts each opponent took from the player, and the player took from each opponent. */
  hits: number[];
  hitsTaken: number[];
};

/**
 * Completed matches shared with one opponent, and how many the player ranked above them. `hits` and
 * `hitsTaken` add up the tallies: wins off their discards and deal-ins to them, bumps, bananas, discs turned
 * over, or ghosts handed on.
 */
export type OpponentRecord = { matches: number; ahead: number; hits: number; hitsTaken: number };

/**
 * One completed match; the newest is last and at most `recentMatchLimit` are kept. `draw` is only present in a
 * drawn match, where both seats rank first.
 */
export type RecentMatch = { rank: number; players: number; draw?: true };

/** Keyed by `${role}:${gender}`. */
export type OpponentRecords = Record<string, OpponentRecord>;

/** Completed matches under one rule choice. */
export type VariantRecord = { matches: number; firsts: number; rankTotal: number };

/** The matches that are neither `firsts` nor `draws` were lost. */
export type ReversiVariantRecord = VariantRecord & { draws: number };

/** Keyed by the lobby choices: match length, takeoff rule, course length or finish rule. */
export type VariantRecords<Key extends string> = Partial<Record<Key, VariantRecord>>;

export type MahjongStats = {
  completed: number;
  abandoned: number;
  /** Matches finished at each rank, first to last. */
  ranks: number[];
  variants: VariantRecords<MahjongLength>;
  streak: number;
  bestStreak: number;
  netCoins: bigint;
  bestScore: number | null;
  worstScore: number | null;
  /** Sum of the final scores of completed matches; may be negative. */
  scoreTotal: number;
  /** Completed matches with a final score below zero. */
  busts: number;
  tally: MahjongTally;
  recent: RecentMatch[];
  opponents: OpponentRecords;
};

export type BoardGameStats<Tally, Variant extends string = string> = {
  completed: number;
  abandoned: number;
  ranks2: number[];
  ranks4: number[];
  variants: VariantRecords<Variant>;
  streak: number;
  bestStreak: number;
  tally: Tally;
  recent: RecentMatch[];
  opponents: OpponentRecords;
};

/** `fastestWin` is the fewest rolls the player needed to win, `mostBumps` the most bumps in one ended match. */
export type LudoStats = BoardGameStats<LudoTally, LudoTakeoffRule> & {
  fastestWin: number | null;
  mostBumps: number;
};
export type SugorokuStats = BoardGameStats<SugorokuTally, SugorokuCourseLength | SugorokuFinishRule> & {
  fastestWin: Record<SugorokuCourseLength, number | null>;
};
/** `ranks2` holds wins and losses and leaves out the draws. `bestMargin` is the most discs the player won by. */
export type ReversiStats = Omit<BoardGameStats<ReversiTally>, 'variants'> & {
  variants: Partial<Record<ReversiFirstMove | ReversiDifficultyVariant, ReversiVariantRecord>>;
  draws: number;
  bestMargin: number | null;
};
/** No rule choice is told apart, so `variants` stays empty. */
export type OldMaidStats = BoardGameStats<OldMaidTally, never>;

export type EntertainmentStats = {
  mahjong?: Partial<Record<MahjongMode, MahjongStats>>;
  ludo?: LudoStats;
  sugoroku?: SugorokuStats;
  reversi?: ReversiStats;
  oldMaid?: OldMaidStats;
};

export const recentMatchLimit = 20;

const playerSeat = 0;
const rocketTiles = 4;
const reversiCorners: ReadonlySet<number> = new Set([0, 7, 56, 63]);
// The catalog leaves out the dora bonuses, which are not yaku, and nagashi mangan, which is not a win.
const catalogYaku: ReadonlySet<string> = new Set(YAKU_CATALOG.map((entry) => entry.id));
const doraIds: ReadonlySet<string> = new Set<YakuId>(['dora', 'akaDora', 'uraDora', 'kitaDora']);
const countedYaku: ReadonlySet<string> = new Set([...catalogYaku, ...doraIds, 'nagashiMangan']);
const itemIds: ReadonlySet<string> = new Set(SUGOROKU_ALL_ITEMS);
const eventIds: ReadonlySet<string> = new Set(SUGOROKU_ALL_EVENTS);
const opponentKeys: ReadonlySet<string> = new Set(
  managerIds.flatMap((role) => [`${role}:female`, `${role}:male`]),
);
const limitTiers: ReadonlySet<string> = new Set<LimitTier>([
  'none', 'mangan', 'haneman', 'baiman', 'sanbaiman', 'yakuman', 'doubleYakuman', 'tripleYakuman',
]);

// ── Empty records ────────────────────────────────────────────────────────────

export function emptyMahjongTally(): MahjongTally {
  return {
    hands: 0, wins: 0, tsumoWins: 0, winPoints: 0, dealIns: 0, dealInPoints: 0, biggestDealIn: 0,
    riichiHands: 0, riichiWins: 0, riichiDealIns: 0, riichiWinPoints: 0, riichiTurns: 0,
    callHands: 0, callWins: 0, callDealIns: 0, callWinPoints: 0,
    tsumoLosses: 0, dealerHands: 0, dealerWins: 0, exhaustiveDraws: 0, tenpaiDraws: 0, abortiveDraws: 0,
    winTurns: 0, doraHan: 0, netPoints: 0, chis: 0, pons: 0, kans: 0, kitas: 0, yakumans: 0,
    hits: [], hitsTaken: [], tiers: {}, yaku: {}, best: null,
  };
}

export function emptyLudoTally(): LudoTally {
  return {
    rolls: 0, dice: [0, 0, 0, 0, 0, 0], tripleSixes: 0, noMoves: 0, takeoffs: 0, jumps: 0, shortcuts: 0,
    bumps: 0, shortcutBumps: 0, bumped: 0, arrivals: 0, hits: [], hitsTaken: [],
  };
}

export function emptySugorokuTally(): SugorokuTally {
  return {
    rolls: 0, dice: [0, 0, 0, 0, 0, 0], itemsGained: {}, itemsUsed: {}, events: {}, boosts: 0, bumpBoosts: 0,
    slips: 0, rests: 0, bonusRolls: 0, swaps: 0, shieldBlocks: 0, bananaHits: 0, bananaTaken: 0,
    tilesForward: 0, tilesBack: 0, hits: [], hitsTaken: [],
  };
}

export function emptyReversiTally(): ReversiTally {
  return { flips: 0, bestFlip: 0, corners: 0, passes: 0, hits: [], hitsTaken: [] };
}

export function emptyOldMaidTally(): OldMaidTally {
  return { ghostsDrawn: 0, ghostsGiven: 0, pairs: 0, raises: 0, raisesTaken: 0, hits: [], hitsTaken: [] };
}

function emptyMahjongStats(mode: MahjongMode): MahjongStats {
  return {
    completed: 0, abandoned: 0, ranks: new Array(mode === '4p' ? 4 : 3).fill(0), variants: {}, streak: 0,
    bestStreak: 0, netCoins: 0n, bestScore: null, worstScore: null, scoreTotal: 0, busts: 0,
    tally: emptyMahjongTally(), recent: [], opponents: {},
  };
}

function emptyBoardGameStats<Tally>(tally: Tally): BoardGameStats<Tally, any> {
  return {
    completed: 0, abandoned: 0, ranks2: [0, 0], ranks4: [0, 0, 0, 0], variants: {}, streak: 0, bestStreak: 0,
    tally, recent: [], opponents: {},
  };
}

function emptyLudoStats(): LudoStats {
  return { ...emptyBoardGameStats(emptyLudoTally()), fastestWin: null, mostBumps: 0 };
}

function emptySugorokuStats(): SugorokuStats {
  return { ...emptyBoardGameStats(emptySugorokuTally()), fastestWin: { short: null, standard: null } };
}

function emptyReversiStats(): ReversiStats {
  return { ...emptyBoardGameStats(emptyReversiTally()), variants: {}, draws: 0, bestMargin: null };
}

function emptyOldMaidStats(): OldMaidStats {
  return emptyBoardGameStats(emptyOldMaidTally());
}

// ── Reading ──────────────────────────────────────────────────────────────────

export function mahjongStats(world: any, mode: MahjongMode): MahjongStats {
  return world?.entertainmentStats?.mahjong?.[mode] ?? emptyMahjongStats(mode);
}

export function ludoStats(world: any): LudoStats {
  return world?.entertainmentStats?.ludo ?? emptyLudoStats();
}

export function sugorokuStats(world: any): SugorokuStats {
  return world?.entertainmentStats?.sugoroku ?? emptySugorokuStats();
}

export function reversiStats(world: any): ReversiStats {
  return world?.entertainmentStats?.reversi ?? emptyReversiStats();
}

export function oldMaidStats(world: any): OldMaidStats {
  return world?.entertainmentStats?.oldMaid ?? emptyOldMaidStats();
}

// ── Counting inside a match ──────────────────────────────────────────────────

/** Copies a tally with its nested lists and maps. */
export function cloneTally<Tally extends object>(tally: Tally): Tally {
  const copy: any = { ...tally };
  for (const [key, value] of Object.entries(copy)) {
    if (Array.isArray(value)) copy[key] = value.slice();
    else if (value !== null && typeof value === 'object') copy[key] = cloneTally(value);
  }
  return copy;
}

function countId(counts: Record<string, number>, id: string): void {
  counts[id] = (counts[id] ?? 0) + 1;
}

function countSeat(counts: number[], seat: number, amount = 1): void {
  while (counts.length <= seat) counts.push(0);
  counts[seat] += amount;
}

/** Counts one finished hand for the player, before the seats are dealt again. */
export function countMahjongHand(tally: MahjongTally, result: RoundResult, player: SeatState): void {
  const riichi = player.isRiichi;
  const called = player.melds.some((meld) => meld.kind !== 'ankan');
  const dealer = player.seatWind === 0;
  tally.hands += 1;
  tally.netPoints += result.scoreDeltas[player.seat];
  if (dealer) tally.dealerHands += 1;
  if (riichi) {
    tally.riichiHands += 1;
    tally.riichiTurns += player.riichiTurnIndex + 1;
  }
  if (called) tally.callHands += 1;
  for (const { kind } of player.melds) {
    if (kind === 'chi') tally.chis += 1;
    else if (kind === 'pon') tally.pons += 1;
    else tally.kans += 1;
  }
  tally.kitas += player.kita.length;

  if (result.kind === 'draw') {
    if (result.drawKind !== 'exhaustive') {
      tally.abortiveDraws += 1;
      return;
    }
    tally.exhaustiveDraws += 1;
    if (result.tenpaiSeats.includes(player.seat)) tally.tenpaiDraws += 1;
    if (result.nagashiSeats.includes(player.seat)) countId(tally.yaku, 'nagashiMangan');
    return;
  }

  const win = result.winners.find((winner) => winner.seat === player.seat);
  if (win) {
    const { score } = win;
    tally.wins += 1;
    tally.winPoints += score.totalGain;
    tally.winTurns += player.discards.length + (win.isTsumo ? 1 : 0);
    if (win.isTsumo) tally.tsumoWins += 1;
    else countSeat(tally.hits, win.fromSeat);
    if (dealer) tally.dealerWins += 1;
    if (riichi) {
      tally.riichiWins += 1;
      tally.riichiWinPoints += score.totalGain;
    }
    if (called) {
      tally.callWins += 1;
      tally.callWinPoints += score.totalGain;
    }
    if (score.yakumanCount > 0) tally.yakumans += 1;
    countId(tally.tiers, score.limitTier);
    for (const { id, han } of score.yaku) {
      countId(tally.yaku, id);
      if (doraIds.has(id)) tally.doraHan += han;
    }
    if (!tally.best || score.totalGain > tally.best.points) {
      tally.best = {
        points: score.totalGain, han: score.han, fu: score.fu, limitTier: score.limitTier,
        yakumanCount: score.yakumanCount,
        yaku: score.yaku.map((entry) => entry.id).filter((id) => catalogYaku.has(id)),
      };
    }
    return;
  }

  if (result.winners.some((winner) => winner.isTsumo)) {
    tally.tsumoLosses += 1;
    return;
  }
  if (!result.winners.some((winner) => winner.fromSeat === player.seat)) return;
  // A double or triple ron is one deal-in that pays every winner.
  let paid = 0;
  for (const winner of result.winners) {
    paid += winner.score.ronPay;
    countSeat(tally.hitsTaken, winner.seat);
  }
  tally.dealIns += 1;
  tally.dealInPoints += paid;
  tally.biggestDealIn = Math.max(tally.biggestDealIn, paid);
  if (riichi) tally.riichiDealIns += 1;
  if (called) tally.callDealIns += 1;
}

/** Every roll and every move emits one event, so counting events counts each of them once. */
export function countLudoEvent(tally: LudoTally, event: Omit<LudoEvent, 'seq'>): void {
  const { seat, dice, move } = event;
  if (seat !== playerSeat) {
    for (const target of move?.bumpedTargets ?? []) {
      if (target.seat !== playerSeat) continue;
      tally.bumped += 1;
      countSeat(tally.hitsTaken, seat);
    }
    return;
  }
  if (move) {
    if (move.isTakeoff) tally.takeoffs += 1;
    if (move.isArrival) tally.arrivals += 1;
    if (move.jumpToStep !== undefined) tally.jumps += 1;
    if (move.shortcutToStep !== undefined) tally.shortcuts += 1;
    for (const target of move.bumpedTargets) {
      tally.bumps += 1;
      if (target.viaShortcut) tally.shortcutBumps += 1;
      countSeat(tally.hits, target.seat);
    }
  } else if (dice !== undefined) {
    tally.rolls += 1;
    tally.dice[dice - 1] += 1;
    if (event.kind === 'triple_six') tally.tripleSixes += 1;
    else if (event.kind === 'no_move') tally.noMoves += 1;
  }
}

function countTiles(tally: SugorokuTally, from: number, to: number): void {
  if (to > from) tally.tilesForward += to - from;
  else tally.tilesBack += from - to;
}

/** Every roll, item and finish emits one event, so counting events counts each of them once. */
export function countSugorokuEvent(tally: SugorokuTally, event: Omit<SugorokuEvent, 'seq'>): void {
  if (event.seat === playerSeat) {
    if (event.dice !== undefined) {
      tally.rolls += 1;
      for (const die of event.dice) tally.dice[die - 1] += 1;
    }
    if (event.usedItem !== undefined) countId(tally.itemsUsed, event.usedItem);
    if (event.surpriseEvent !== undefined) countId(tally.events, event.surpriseEvent);
  }
  for (const step of event.steps) {
    if (step.kind === 'swap') {
      if (step.moves.some((move) => move.seat === playerSeat && move.fromTile !== move.toTile)) tally.swaps += 1;
      continue;
    }
    if (step.seat !== playerSeat) {
      if (step.kind === 'slip' && step.reason === 'banana' && event.seat === playerSeat) {
        tally.bananaHits += 1;
        countSeat(tally.hits, step.seat);
      }
      continue;
    }
    switch (step.kind) {
      case 'walk':
        // The first tile is always ahead; a bounce off the goal turns the rest of the path around.
        step.path.forEach((tile, index) => countTiles(tally, index === 0 ? tile - 1 : step.path[index - 1], tile));
        break;
      case 'boost': {
        const { fromTile, toTile, reason } = step;
        tally.boosts += 1;
        if (reason === 'bumpBoost') tally.bumpBoosts += 1;
        if (reason === 'rocket' && toTile - fromTile < rocketTiles && event.landedTileKind !== 'goal') {
          // The rocket bounced off the goal, which lies halfway along the missing tiles.
          const goal = (fromTile + rocketTiles + toTile) / 2;
          countTiles(tally, fromTile, goal);
          countTiles(tally, goal, toTile);
        } else {
          countTiles(tally, fromTile, toTile);
        }
        break;
      }
      case 'slip':
        tally.slips += 1;
        countTiles(tally, step.fromTile, step.toTile);
        if (step.reason === 'banana') {
          tally.bananaTaken += 1;
          countSeat(tally.hitsTaken, event.seat);
        }
        break;
      case 'shieldBlock':
        tally.shieldBlocks += 1;
        break;
      case 'gainItem':
        countId(tally.itemsGained, step.item);
        break;
      case 'restSet':
        tally.rests += 1;
        break;
      case 'bonusRoll':
        tally.bonusRolls += 1;
        break;
    }
  }
}

/** Every placement and every pass emits one event, so counting events counts each of them once. */
export function countReversiEvent(tally: ReversiTally, event: Omit<ReversiEvent, 'seq'>): void {
  const { seat, cell, flipped } = event;
  if (event.kind === 'pass') {
    if (seat === playerSeat) tally.passes += 1;
    return;
  }
  if (cell === undefined || flipped === undefined) return;
  if (seat !== playerSeat) {
    countSeat(tally.hitsTaken, seat, flipped.length);
    return;
  }
  tally.flips += flipped.length;
  tally.bestFlip = Math.max(tally.bestFlip, flipped.length);
  if (reversiCorners.has(cell)) tally.corners += 1;
  countSeat(tally.hits, 1 - playerSeat, flipped.length);
}

/** The deal, every offer and every draw emit one event, so counting events counts each of them once. */
export function countOldMaidEvent(tally: OldMaidTally, event: Omit<OldMaidEvent, 'seq'>): void {
  const { kind, seat, targetSeat, card } = event;
  if (kind === 'match_start') {
    tally.pairs += event.initialPairs?.[playerSeat]?.length ?? 0;
    return;
  }
  if (kind === 'offer') {
    if (seat === playerSeat && card !== undefined) tally.raises += 1;
    return;
  }
  const ghost = card?.kind === 'ghost';
  if (seat === playerSeat) {
    if (event.pairedWith !== undefined) tally.pairs += 1;
    if (ghost) {
      tally.ghostsDrawn += 1;
      countSeat(tally.hitsTaken, targetSeat);
    }
  } else if (targetSeat === playerSeat) {
    if (event.wasRaised) tally.raisesTaken += 1;
    if (ghost) {
      tally.ghostsGiven += 1;
      countSeat(tally.hits, seat);
    }
  }
}

// ── Adding an ended match ────────────────────────────────────────────────────

type EndedRanking = {
  rank: number;
  seat: number;
  isHuman: boolean;
  profile?: Pick<LudoCharacterProfile, 'role' | 'gender'>;
};

/** Adds counts, dice and maps. Seat lists only have a meaning inside one match and stay empty in the totals. */
function addTally(total: any, added: object): void {
  for (const [key, value] of Object.entries(added)) {
    if (key === 'hits' || key === 'hitsTaken' || key === 'best') continue;
    if (typeof value === 'number') total[key] = (total[key] ?? 0) + value;
    else addTally(total[key], value);
  }
}

/**
 * Adds what every completed match keeps: rank by rule choice, streak, recent matches and opponents. A draw is
 * neither a win nor a loss and leaves the streak as it was.
 */
function addResult(
  stats: MahjongStats | LudoStats | SugorokuStats | ReversiStats | OldMaidStats,
  rankings: readonly EndedRanking[],
  playerRank: number,
  variants: readonly string[],
  tally: { hits: number[]; hitsTaken: number[] } | undefined,
  draw = false,
): void {
  stats.completed += 1;
  if (!draw) stats.streak = playerRank === 1 ? stats.streak + 1 : 0;
  stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
  const byVariant = stats.variants as Record<string, VariantRecord>;
  for (const key of variants) {
    const record = (byVariant[key] ??= { matches: 0, firsts: 0, rankTotal: 0 });
    record.matches += 1;
    if (playerRank === 1 && !draw) record.firsts += 1;
    record.rankTotal += playerRank;
  }
  const match: RecentMatch = { rank: playerRank, players: rankings.length, ...(draw && { draw: true as const }) };
  stats.recent = [...stats.recent, match].slice(-recentMatchLimit);
  for (const { rank, seat, isHuman, profile } of rankings) {
    if (isHuman || !profile) continue;
    const record = (stats.opponents[`${profile.role}:${profile.gender}`] ??=
      { matches: 0, ahead: 0, hits: 0, hitsTaken: 0 });
    record.matches += 1;
    if (playerRank < rank) record.ahead += 1;
    record.hits += tally?.hits[seat] ?? 0;
    record.hitsTaken += tally?.hitsTaken[seat] ?? 0;
  }
}

/** Adds a mahjong match that was played to the end or given up; `netCoins` is its whole gain or loss. */
export function recordMahjongMatch(
  world: any,
  snapshot: MahjongMatchSnapshot,
  outcome: 'completed' | 'abandoned',
  netCoins: bigint,
): void {
  const byMode = ((world.entertainmentStats ??= {}).mahjong ??= {});
  const stats: MahjongStats = (byMode[snapshot.mode] ??= emptyMahjongStats(snapshot.mode));
  const { tally } = snapshot;
  stats.netCoins += netCoins;
  if (tally) {
    const biggestDealIn = Math.max(stats.tally.biggestDealIn, tally.biggestDealIn);
    addTally(stats.tally, tally);
    stats.tally.biggestDealIn = biggestDealIn;
    if (tally.best && (!stats.tally.best || tally.best.points > stats.tally.best.points)) {
      stats.tally.best = cloneTally(tally.best);
    }
  }

  const rankings = snapshot.matchResult?.rankings ?? [];
  const player = rankings.find((entry) => entry.isHuman);
  if (outcome === 'abandoned' || !player) {
    stats.abandoned += 1;
    stats.streak = 0;
    return;
  }
  stats.ranks[player.rank - 1] += 1;
  stats.bestScore = Math.max(stats.bestScore ?? player.score, player.score);
  stats.worstScore = Math.min(stats.worstScore ?? player.score, player.score);
  stats.scoreTotal += player.score;
  if (player.score < 0) stats.busts += 1;
  addResult(stats, rankings, player.rank, [snapshot.length], tally);
}

/** Adds a board game match that was played to the end or given up. Giving up ends the winning streak. */
export function recordBoardGameMatch(
  world: any,
  snapshot: LudoMatchSnapshot | SugorokuMatchSnapshot | ReversiMatchSnapshot | OldMaidMatchSnapshot,
  outcome: 'completed' | 'abandoned',
): void {
  if (snapshot.gameId === 'reversi') {
    recordReversiMatch(world, snapshot, outcome);
    return;
  }
  if (snapshot.gameId === 'oldMaid') {
    recordOldMaidMatch(world, snapshot, outcome);
    return;
  }
  const all: EntertainmentStats = (world.entertainmentStats ??= {});
  const stats: LudoStats | SugorokuStats = snapshot.gameId === 'ludo'
    ? (all.ludo ??= emptyLudoStats()) : (all.sugoroku ??= emptySugorokuStats());
  if (snapshot.tally) addTally(stats.tally, snapshot.tally);
  if (snapshot.gameId === 'ludo' && snapshot.tally) {
    all.ludo.mostBumps = Math.max(all.ludo.mostBumps, snapshot.tally.bumps);
  }

  const rankings: readonly EndedRanking[] = snapshot.rankings ?? [];
  const player = rankings.find((entry) => entry.isHuman);
  if (outcome === 'abandoned' || !player) {
    stats.abandoned += 1;
    stats.streak = 0;
    return;
  }
  (snapshot.playerCount === 2 ? stats.ranks2 : stats.ranks4)[player.rank - 1] += 1;
  addResult(stats, rankings, player.rank,
    snapshot.gameId === 'ludo' ? [snapshot.takeoffRule] : [snapshot.courseLength, snapshot.finishRule],
    snapshot.tally);
  if (player.rank !== 1 || !snapshot.tally) return;
  const { rolls } = snapshot.tally;
  if (snapshot.gameId === 'ludo') {
    all.ludo.fastestWin = Math.min(all.ludo.fastestWin ?? rolls, rolls);
  } else {
    const { fastestWin } = all.sugoroku;
    fastestWin[snapshot.courseLength] = Math.min(fastestWin[snapshot.courseLength] ?? rolls, rolls);
  }
}

function recordReversiMatch(world: any, snapshot: ReversiMatchSnapshot, outcome: 'completed' | 'abandoned'): void {
  const stats: ReversiStats = ((world.entertainmentStats ??= {}).reversi ??= emptyReversiStats());
  const { tally } = snapshot;
  if (tally) {
    const bestFlip = Math.max(stats.tally.bestFlip, tally.bestFlip);
    addTally(stats.tally, tally);
    stats.tally.bestFlip = bestFlip;
  }

  const rankings = snapshot.rankings ?? [];
  const player = rankings.find((entry) => entry.isHuman);
  const opponent = rankings.find((entry) => !entry.isHuman);
  if (outcome === 'abandoned' || !player || !opponent) {
    stats.abandoned += 1;
    stats.streak = 0;
    return;
  }
  const { isDraw, firstMove, difficulty } = snapshot;
  const diffKey: ReversiDifficultyVariant = `d${difficulty}`;
  if (isDraw) stats.draws += 1;
  else stats.ranks2[player.rank - 1] += 1;
  addResult(stats, rankings, player.rank, [firstMove, diffKey], tally, isDraw);
  for (const key of [firstMove, diffKey] as const) {
    stats.variants[key].draws = (stats.variants[key].draws ?? 0) + (isDraw ? 1 : 0);
  }
  const margin = player.discCount - opponent.discCount;
  if (margin > 0) stats.bestMargin = Math.max(stats.bestMargin ?? margin, margin);
}

function recordOldMaidMatch(world: any, snapshot: OldMaidMatchSnapshot, outcome: 'completed' | 'abandoned'): void {
  const stats: OldMaidStats = ((world.entertainmentStats ??= {}).oldMaid ??= emptyOldMaidStats());
  if (snapshot.tally) addTally(stats.tally, snapshot.tally);

  const rankings = snapshot.rankings ?? [];
  const player = rankings.find((entry) => entry.isHuman);
  if (outcome === 'abandoned' || !player) {
    stats.abandoned += 1;
    stats.streak = 0;
    return;
  }
  (snapshot.playerCount === 2 ? stats.ranks2 : stats.ranks4)[player.rank - 1] += 1;
  addResult(stats, rankings, player.rank, [], snapshot.tally);
}

// ── Save records ─────────────────────────────────────────────────────────────
// These copy a saved value field by field. A missing field reads as empty, so statistics can gain fields without
// a schema bump; ids that no longer exist are dropped; any other malformed value throws.

function check(condition: unknown, field: string): asserts condition {
  if (!condition) throw new Error(`Invalid entertainment stats field: ${field}`);
}

function readObject(value: unknown, field: string): Record<string, any> {
  if (value === undefined) return {};
  check(value !== null && typeof value === 'object' && !Array.isArray(value), field);
  return value as Record<string, any>;
}

function readSigned(value: unknown, field: string): number {
  if (value === undefined) return 0;
  check(Number.isSafeInteger(value), field);
  return value as number;
}

function readCount(value: unknown, field: string): number {
  const amount = readSigned(value, field);
  check(amount >= 0, field);
  return amount;
}

/** A record that may not exist yet, such as a fastest win or a best score. */
function readOptional(value: unknown, field: string, read = readCount): number | null {
  return value === undefined || value === null ? null : read(value, field);
}

function readCounts<Key extends string>(source: any, keys: readonly Key[], field: string): Record<Key, number> {
  return Object.fromEntries(keys.map((key) => [key, readCount(source[key], `${field}.${key}`)])) as Record<Key, number>;
}

function readById<Value>(
  value: unknown,
  known: ReadonlySet<string>,
  field: string,
  read: (value: unknown, field: string) => Value,
): Record<string, Value> {
  return Object.fromEntries(Object.entries(readObject(value, field))
    .filter(([id]) => known.has(id))
    .map(([id, entry]) => [id, read(entry, `${field}.${id}`)]));
}

function readList(value: unknown, length: number, field: string): number[] {
  if (value === undefined) return new Array(length).fill(0);
  check(Array.isArray(value) && value.length === length, field);
  return (value as unknown[]).map((amount, index) => readCount(amount, `${field}.${index}`));
}

function readSeats(value: unknown, field: string): number[] {
  if (value === undefined) return [];
  check(Array.isArray(value) && value.length <= 4, field);
  return (value as unknown[]).map((amount, index) => readCount(amount, `${field}.${index}`));
}

function readBestHand(value: unknown, field: string): MahjongBestHand | null {
  if (value === undefined || value === null) return null;
  const source = readObject(value, field);
  check(limitTiers.has(source.limitTier), `${field}.limitTier`);
  check(Array.isArray(source.yaku), `${field}.yaku`);
  return {
    ...readCounts(source, ['points', 'han', 'fu', 'yakumanCount'], field),
    limitTier: source.limitTier,
    yaku: source.yaku.filter((id: unknown) => catalogYaku.has(id as string)),
  };
}

export function readMahjongTally(value: unknown, field: string): MahjongTally {
  const source = readObject(value, field);
  return {
    ...readCounts(source, ['hands', 'wins', 'tsumoWins', 'winPoints', 'dealIns', 'dealInPoints', 'biggestDealIn',
      'riichiHands', 'riichiWins', 'riichiDealIns', 'riichiWinPoints', 'riichiTurns', 'callHands', 'callWins',
      'callDealIns', 'callWinPoints', 'tsumoLosses', 'dealerHands', 'dealerWins', 'exhaustiveDraws', 'tenpaiDraws',
      'abortiveDraws', 'winTurns', 'doraHan', 'chis', 'pons', 'kans', 'kitas', 'yakumans'], field),
    netPoints: readSigned(source.netPoints, `${field}.netPoints`),
    hits: readSeats(source.hits, `${field}.hits`),
    hitsTaken: readSeats(source.hitsTaken, `${field}.hitsTaken`),
    tiers: readById(source.tiers, limitTiers, `${field}.tiers`, readCount),
    yaku: readById(source.yaku, countedYaku, `${field}.yaku`, readCount),
    best: readBestHand(source.best, `${field}.best`),
  };
}

export function readLudoTally(value: unknown, field: string): LudoTally {
  const source = readObject(value, field);
  return {
    ...readCounts(source, ['rolls', 'tripleSixes', 'noMoves', 'takeoffs', 'jumps', 'shortcuts', 'bumps',
      'shortcutBumps', 'bumped', 'arrivals'], field),
    dice: readList(source.dice, 6, `${field}.dice`),
    hits: readSeats(source.hits, `${field}.hits`),
    hitsTaken: readSeats(source.hitsTaken, `${field}.hitsTaken`),
  };
}

export function readSugorokuTally(value: unknown, field: string): SugorokuTally {
  const source = readObject(value, field);
  // The first version counted these two as plain totals, which cannot be split by id.
  const byId = (key: 'itemsGained' | 'events', known: ReadonlySet<string>) =>
    typeof source[key] === 'number' ? {} : readById(source[key], known, `${field}.${key}`, readCount);
  return {
    ...readCounts(source, ['rolls', 'boosts', 'bumpBoosts', 'slips', 'rests', 'bonusRolls', 'swaps', 'shieldBlocks',
      'bananaHits', 'bananaTaken', 'tilesForward', 'tilesBack'], field),
    dice: readList(source.dice, 6, `${field}.dice`),
    itemsGained: byId('itemsGained', itemIds),
    itemsUsed: readById(source.itemsUsed, itemIds, `${field}.itemsUsed`, readCount),
    events: byId('events', eventIds),
    hits: readSeats(source.hits, `${field}.hits`),
    hitsTaken: readSeats(source.hitsTaken, `${field}.hitsTaken`),
  };
}

export function readReversiTally(value: unknown, field: string): ReversiTally {
  const source = readObject(value, field);
  return {
    ...readCounts(source, ['flips', 'bestFlip', 'corners', 'passes'], field),
    hits: readSeats(source.hits, `${field}.hits`),
    hitsTaken: readSeats(source.hitsTaken, `${field}.hitsTaken`),
  };
}

export function readOldMaidTally(value: unknown, field: string): OldMaidTally {
  const source = readObject(value, field);
  return {
    ...readCounts(source, ['ghostsDrawn', 'ghostsGiven', 'pairs', 'raises', 'raisesTaken'], field),
    hits: readSeats(source.hits, `${field}.hits`),
    hitsTaken: readSeats(source.hitsTaken, `${field}.hitsTaken`),
  };
}

function readRecent(value: unknown, field: string): RecentMatch[] {
  if (value === undefined) return [];
  check(Array.isArray(value), field);
  return (value as unknown[]).slice(-recentMatchLimit).map((entry, index) => {
    const source = readObject(entry, `${field}.${index}`);
    const { rank, players } = readCounts(source, ['rank', 'players'], `${field}.${index}`);
    check(players >= 2 && players <= 4 && rank >= 1 && rank <= players, `${field}.${index}`);
    check(source.draw === undefined || source.draw === true, `${field}.${index}.draw`);
    return { rank, players, ...(source.draw && { draw: true as const }) };
  });
}

/** The fields shared by all games. */
function readResults(source: any, variants: readonly string[], field: string) {
  return {
    ...readCounts(source, ['completed', 'abandoned', 'streak', 'bestStreak'], field),
    variants: readById(source.variants, new Set(variants), `${field}.variants`, (record, path) =>
      readCounts(readObject(record, path), ['matches', 'firsts', 'rankTotal'], path)),
    recent: readRecent(source.recent, `${field}.recent`),
    opponents: readById(source.opponents, opponentKeys, `${field}.opponents`, (record, path) =>
      readCounts(readObject(record, path), ['matches', 'ahead', 'hits', 'hitsTaken'], path)),
  };
}

/** `convertCoins` turns the signed coin total into a BigInt or its saved text. Returns undefined without records. */
export function readEntertainmentStats(
  value: unknown,
  convertCoins: (value: unknown, field: string) => any,
): EntertainmentStats | undefined {
  const root = 'entertainmentStats';
  const source = readObject(value, root);
  const result: EntertainmentStats = {};

  const byMode = readObject(source.mahjong, `${root}.mahjong`);
  for (const mode of ['4p', '3p'] as const) {
    if (byMode[mode] === undefined) continue;
    const field = `${root}.mahjong.${mode}`;
    const stats = readObject(byMode[mode], field);
    (result.mahjong ??= {})[mode] = {
      ...readResults(stats, ['east', 'south'], field),
      ranks: readList(stats.ranks, mode === '4p' ? 4 : 3, `${field}.ranks`),
      netCoins: convertCoins(stats.netCoins === undefined ? '0' : stats.netCoins, `${field}.netCoins`),
      bestScore: readOptional(stats.bestScore, `${field}.bestScore`, readSigned),
      worstScore: readOptional(stats.worstScore, `${field}.worstScore`, readSigned),
      scoreTotal: readSigned(stats.scoreTotal, `${field}.scoreTotal`),
      busts: readCount(stats.busts, `${field}.busts`),
      tally: readMahjongTally(stats.tally, `${field}.tally`),
    };
  }

  if (source.ludo !== undefined) {
    const field = `${root}.ludo`;
    const stats = readObject(source.ludo, field);
    result.ludo = {
      ...readResults(stats, ['fiveOrSix', 'sixOnly'], field),
      ranks2: readList(stats.ranks2, 2, `${field}.ranks2`),
      ranks4: readList(stats.ranks4, 4, `${field}.ranks4`),
      tally: readLudoTally(stats.tally, `${field}.tally`),
      fastestWin: readOptional(stats.fastestWin, `${field}.fastestWin`),
      mostBumps: readCount(stats.mostBumps, `${field}.mostBumps`),
    };
  }

  if (source.sugoroku !== undefined) {
    const field = `${root}.sugoroku`;
    const stats = readObject(source.sugoroku, field);
    const fastest = readObject(stats.fastestWin, `${field}.fastestWin`);
    result.sugoroku = {
      ...readResults(stats, ['short', 'standard', 'overshoot', 'exact'], field),
      ranks2: readList(stats.ranks2, 2, `${field}.ranks2`),
      ranks4: readList(stats.ranks4, 4, `${field}.ranks4`),
      tally: readSugorokuTally(stats.tally, `${field}.tally`),
      fastestWin: {
        short: readOptional(fastest.short, `${field}.fastestWin.short`),
        standard: readOptional(fastest.standard, `${field}.fastestWin.standard`),
      },
    };
  }

  if (source.reversi !== undefined) {
    const field = `${root}.reversi`;
    const stats = readObject(source.reversi, field);
    const variants = ['playerFirst', 'opponentFirst', 'd1', 'd2', 'd3', 'd4'] as const;
    result.reversi = {
      ...readResults(stats, variants, field),
      variants: readById(stats.variants, new Set(variants), `${field}.variants`, (record, path) =>
        readCounts(readObject(record, path), ['matches', 'firsts', 'rankTotal', 'draws'], path)),
      ranks2: readList(stats.ranks2, 2, `${field}.ranks2`),
      ranks4: readList(stats.ranks4, 4, `${field}.ranks4`),
      draws: readCount(stats.draws, `${field}.draws`),
      bestMargin: readOptional(stats.bestMargin, `${field}.bestMargin`),
      tally: readReversiTally(stats.tally, `${field}.tally`),
    };
  }

  if (source.oldMaid !== undefined) {
    const field = `${root}.oldMaid`;
    const stats = readObject(source.oldMaid, field);
    result.oldMaid = {
      ...readResults(stats, [], field),
      ranks2: readList(stats.ranks2, 2, `${field}.ranks2`),
      ranks4: readList(stats.ranks4, 4, `${field}.ranks4`),
      tally: readOldMaidTally(stats.tally, `${field}.tally`),
    };
  }

  return Object.keys(result).length > 0 ? result : undefined;
}
