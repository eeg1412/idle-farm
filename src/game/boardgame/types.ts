import type { LudoTally, OldMaidTally, ReversiTally, SugorokuTally } from '../entertainment-stats.ts';
import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';

export type BoardGameId = 'ludo' | 'sugoroku' | 'reversi' | 'oldMaid';

export type LudoPlayerCount = 2 | 4;

export type LudoTakeoffRule = 'fiveOrSix' | 'sixOnly';

export type LudoColor = 'red' | 'yellow' | 'blue' | 'green';

export type LudoColorIndex = 0 | 1 | 2 | 3;

export type LudoStyle = 'aggressive' | 'cautious' | 'balanced';

export type LudoCharacterProfile = {
  readonly role: ManagerRoleId;
  readonly gender: ManagerGender;
  readonly style: LudoStyle;
};

export type LudoSpeechEvent =
  | 'greet'
  | 'rollSix'
  | 'takeoff'
  | 'shortcut'
  | 'bumpAttack'
  | 'bumped'
  | 'arrive'
  | 'matchWin';

export type LudoExpression = 'smile' | 'happy' | 'angry' | 'sad';

export type BoardCoord = {
  readonly row: number;
  readonly col: number;
};

/**
 * Piece progress along a seat's own track:
 * - `-1`: Hangar parking slot
 * - `0`: Launch pad
 * - `1..52`: Shared outer track (`52` is the seat's own home-stretch entrance)
 * - `53..57`: Private 5-tile home stretch (`57` is crossed by the opposite color's shortcut)
 * - `58`: Arrived / finished
 */
export type LudoPieceState = {
  readonly id: number;
  readonly step: number;
};

export type LudoSeatState = {
  seat: number;
  color: LudoColor;
  colorIndex: LudoColorIndex;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  pieces: LudoPieceState[];
  arrivedCount: number;
};

export type LudoPhase = 'awaiting_roll' | 'awaiting_move' | 'match_end';

export type LudoBumpedTarget = {
  seat: number;
  pieceId: number;
  atStep: number;
  viaShortcut: boolean;
};

export type LudoMovePreview = {
  pieceId: number;
  fromStep: number;
  walkPath: number[];
  jumpToStep?: number;
  shortcutToStep?: number;
  finalStep: number;
  isTakeoff: boolean;
  isArrival: boolean;
  bumpedTargets: LudoBumpedTarget[];
  grantsBonusRoll: boolean;
};

export type LudoEventKind =
  | 'match_start'
  | 'roll'
  | 'triple_six'
  | 'no_move'
  | 'move'
  | 'match_end';

export type LudoEvent = {
  seq: number;
  kind: LudoEventKind;
  seat: number;
  dice?: number;
  move?: LudoMovePreview;
  speechSeat?: number;
  speechEvent?: LudoSpeechEvent;
  expression?: LudoExpression;
};

export type LudoRankingEntry = {
  rank: number;
  seat: number;
  color: LudoColor;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  arrivedCount: number;
  progressScore: number;
};

export type LudoMatchConfig = {
  playerCount: LudoPlayerCount;
  takeoffRule: LudoTakeoffRule;
  opponents: LudoCharacterProfile[];
  seed?: number;
};

export type LudoMatchSnapshot = {
  gameId: 'ludo';
  playerCount: LudoPlayerCount;
  takeoffRule: LudoTakeoffRule;
  phase: LudoPhase;
  turnSeat: number;
  currentDice: number | null;
  consecutiveSixes: number;
  turnNumber: number;
  seats: LudoSeatState[];
  legalMoves: LudoMovePreview[];
  lastEvent: LudoEvent | null;
  winnerSeat: number | null;
  rankings: LudoRankingEntry[] | null;
  rngState: number;
  eventSeq: number;
  /** The player's match so far; absent in matches started before statistics existed. */
  tally?: LudoTally;
};

export type SugorokuCourseLength = 'short' | 'standard';

export type SugorokuFinishRule = 'overshoot' | 'exact';

export type SugorokuTileKind =
  | 'start'
  | 'goal'
  | 'normal'
  | 'boost'
  | 'slip'
  | 'bonus'
  | 'rest'
  | 'event'
  | 'item';

export type SugorokuItemId =
  | 'doubleDice'
  | 'remoteDice'
  | 'swapPlace'
  | 'bananaTrap'
  | 'rocketDash'
  | 'luckyShield';

export type SugorokuSurpriseEventId =
  | 'tailwindAll'
  | 'bigWindRotate'
  | 'randomSwap'
  | 'catchupDash'
  | 'luckyDouble'
  | 'leaderSlip'
  | 'rainbowBridge'
  | 'gachaParty';

export type SugorokuSpeechEvent =
  | 'greet'
  | 'boost'
  | 'bonusRoll'
  | 'slip'
  | 'event'
  | 'useItem'
  | 'rest'
  | 'matchWin';

export type SugorokuTileSpec = {
  readonly index: number;
  readonly kind: SugorokuTileKind;
  readonly amount?: number;
  readonly x: number;
  readonly z: number;
  readonly colorIndex: number; // 0..5
};

export type SugorokuSeatState = {
  seat: number;
  color: LudoColor;
  colorIndex: LudoColorIndex;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  tileIndex: number;
  items: SugorokuItemId[];
  skipTurns: number;
  shielded: boolean;
  doubleDiceReady: boolean;
  fixedDiceValue: number | null;
  itemUsedThisTurn: boolean;
};

export type SugorokuPhase = 'awaiting_roll' | 'match_end';

export type SugorokuStepAnimation =
  | { readonly kind: 'walk'; readonly seat: number; readonly path: number[]; readonly bounced?: boolean }
  | {
      readonly kind: 'boost';
      readonly seat: number;
      readonly fromTile: number;
      readonly toTile: number;
      readonly reason: 'tile' | 'rocket' | 'bumpBoost' | 'event' | 'fullHandBonus';
    }
  | {
      readonly kind: 'slip';
      readonly seat: number;
      readonly fromTile: number;
      readonly toTile: number;
      readonly reason: 'tile' | 'banana' | 'event';
    }
  | {
      readonly kind: 'swap';
      readonly moves: readonly { seat: number; fromTile: number; toTile: number }[];
      readonly reason: 'item' | 'randomSwap' | 'bigWindRotate';
    }
  | {
      readonly kind: 'shieldBlock';
      readonly seat: number;
      readonly blocked: 'slip' | 'rest' | 'banana' | 'event';
    }
  | { readonly kind: 'gainItem'; readonly seat: number; readonly item: SugorokuItemId }
  | { readonly kind: 'restSet'; readonly seat: number }
  | { readonly kind: 'bonusRoll'; readonly seat: number };

export type SugorokuEventKind =
  | 'match_start'
  | 'skip_turn'
  | 'use_item'
  | 'roll_and_resolve'
  | 'match_end';

export type SugorokuEvent = {
  seq: number;
  kind: SugorokuEventKind;
  seat: number;
  dice?: number[];
  usedItem?: SugorokuItemId;
  targetSeat?: number;
  chosenDice?: number;
  surpriseEvent?: SugorokuSurpriseEventId;
  landedTileKind?: SugorokuTileKind;
  steps: SugorokuStepAnimation[];
  grantsBonusRoll?: boolean;
  speechSeat?: number;
  speechEvent?: SugorokuSpeechEvent;
  expression?: LudoExpression;
};

export type SugorokuRankingEntry = {
  rank: number;
  seat: number;
  color: LudoColor;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  tileIndex: number;
  goalIndex: number;
};

export type SugorokuMatchConfig = {
  gameId: 'sugoroku';
  playerCount: LudoPlayerCount;
  courseLength: SugorokuCourseLength;
  finishRule: SugorokuFinishRule;
  opponents: LudoCharacterProfile[];
  seed?: number;
};

export type SugorokuMatchSnapshot = {
  gameId: 'sugoroku';
  playerCount: LudoPlayerCount;
  courseLength: SugorokuCourseLength;
  finishRule: SugorokuFinishRule;
  phase: SugorokuPhase;
  turnSeat: number;
  turnNumber: number;
  seats: SugorokuSeatState[];
  lastEvent: SugorokuEvent | null;
  winnerSeat: number | null;
  rankings: SugorokuRankingEntry[] | null;
  rngState: number;
  eventSeq: number;
  /** The player's match so far; absent in matches started before statistics existed. */
  tally?: SugorokuTally;
};

export type ReversiFirstMove = 'playerFirst' | 'opponentFirst';

export type ReversiDifficulty = 1 | 2 | 3 | 4;

export type ReversiDifficultyVariant = 'd1' | 'd2' | 'd3' | 'd4';

export type ReversiCharacterProfile = LudoCharacterProfile & {
  readonly difficulty: ReversiDifficulty;
};

export type ReversiDisc = 1 | 2;

/** 0 empty, 1 black, 2 white. */
export type ReversiCell = 0 | ReversiDisc;

export type ReversiSpeechEvent =
  | 'greet'
  | 'corner'
  | 'bigFlip'
  | 'flipped'
  | 'pass'
  | 'leading'
  | 'behind'
  | 'matchWin';

export type ReversiSeatState = {
  seat: number;
  disc: ReversiDisc;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  discCount: number;
  /** Whether this seat has already said its one `leading` and one `behind` line of the match. */
  saidLeading: boolean;
  saidBehind: boolean;
};

export type ReversiMove = {
  cell: number;
  /** Cells turned over, nearest to `cell` first. */
  flipped: number[];
};

export type ReversiPhase = 'awaiting_move' | 'match_end';

export type ReversiEventKind = 'match_start' | 'place' | 'pass' | 'match_end';

/** `match_end` is the last placement: `seat` placed the disc and may not be the winner. */
export type ReversiEvent = {
  seq: number;
  kind: ReversiEventKind;
  seat: number;
  cell?: number;
  flipped?: number[];
  speechSeat?: number;
  speechEvent?: ReversiSpeechEvent;
  expression?: LudoExpression;
};

/** Both seats rank first in a draw. */
export type ReversiRankingEntry = {
  rank: number;
  seat: number;
  disc: ReversiDisc;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  discCount: number;
};

export type ReversiMatchConfig = {
  gameId: 'reversi';
  playerCount: 2;
  firstMove: ReversiFirstMove;
  opponents: LudoCharacterProfile[];
  seed?: number;
};

export type ReversiMatchSnapshot = {
  gameId: 'reversi';
  playerCount: 2;
  firstMove: ReversiFirstMove;
  difficulty: ReversiDifficulty;
  phase: ReversiPhase;
  turnSeat: number;
  turnNumber: number;
  /** 64 cells, row by row. */
  board: ReversiCell[];
  seats: ReversiSeatState[];
  /** Empty in `awaiting_move` when the seat has to pass. */
  legalMoves: ReversiMove[];
  lastEvent: ReversiEvent | null;
  /** Null until the match ends, and in a draw. */
  winnerSeat: number | null;
  isDraw: boolean;
  rankings: ReversiRankingEntry[] | null;
  rngState: number;
  eventSeq: number;
  tally?: ReversiTally;
};

export type OldMaidCardKind =
  | 'wheat'
  | 'tomato'
  | 'carrot'
  | 'grape'
  | 'sunflower'
  | 'watermelon'
  | 'cow'
  | 'hen'
  | 'pig'
  | 'fish'
  | 'honey'
  | 'windmill'
  | 'tractor'
  | 'ghost';

export type OldMaidCard = {
  readonly id: number;
  readonly kind: OldMaidCardKind;
};

export type OldMaidSpeechEvent =
  | 'greet'
  | 'pair'
  | 'drawGhost'
  | 'ghostTaken'
  | 'offer'
  | 'out'
  | 'finalDuel'
  | 'last';

export type OldMaidSeatState = {
  seat: number;
  color: LudoColor;
  colorIndex: LudoColorIndex;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  hand: OldMaidCard[];
  raisedCardId: number | null;
  /** Pairs laid down, including those from the deal. */
  pairs: number;
  finishRank: number | null;
};

export type OldMaidReaction = {
  seat: number;
  expression: LudoExpression;
  speechEvent?: OldMaidSpeechEvent;
};

export type OldMaidPhase = 'awaiting_offer' | 'awaiting_draw' | 'match_end';

export type OldMaidEventKind = 'match_start' | 'offer' | 'draw' | 'match_end';

/** `match_end` is the last draw and carries the same fields as `draw`. */
export type OldMaidEvent = {
  seq: number;
  kind: OldMaidEventKind;
  /** The seat that draws; in `offer` the seat that holds the cards out, in `match_start` the first to draw. */
  seat: number;
  targetSeat?: number;
  /** The card drawn; in `offer` the raised card. */
  card?: OldMaidCard;
  fromIndex?: number;
  /** Whether the drawn card was the raised one. */
  wasRaised?: boolean;
  pairedWith?: OldMaidCard;
  /** Seats that played their last card, in the order they ranked. */
  finishedSeats?: number[];
  /** By seat: the pairs laid down from the deal. */
  initialPairs?: OldMaidCard[][][];
  /** Computer seats only, at most one entry each. */
  reactions: OldMaidReaction[];
};

export type OldMaidRankingEntry = {
  rank: number;
  seat: number;
  color: LudoColor;
  isHuman: boolean;
  profile?: LudoCharacterProfile;
  pairs: number;
};

export type OldMaidMatchConfig = {
  gameId: 'oldMaid';
  playerCount: LudoPlayerCount;
  tells: boolean;
  opponents: LudoCharacterProfile[];
  seed?: number;
};

export type OldMaidMatchSnapshot = {
  gameId: 'oldMaid';
  playerCount: LudoPlayerCount;
  tells: boolean;
  phase: OldMaidPhase;
  turnSeat: number;
  targetSeat: number;
  turnNumber: number;
  seats: OldMaidSeatState[];
  /** Cards laid down, each pair next to each other. */
  discarded: OldMaidCard[];
  lastEvent: OldMaidEvent | null;
  /** The first seat out; null until the match ends. */
  winnerSeat: number | null;
  rankings: OldMaidRankingEntry[] | null;
  rngState: number;
  eventSeq: number;
  tally?: OldMaidTally;
};

export type BoardGameMatchConfig =
  | (LudoMatchConfig & { gameId?: 'ludo' })
  | SugorokuMatchConfig
  | ReversiMatchConfig
  | OldMaidMatchConfig;

export type BoardGameMatchSnapshot =
  | LudoMatchSnapshot
  | SugorokuMatchSnapshot
  | ReversiMatchSnapshot
  | OldMaidMatchSnapshot;
