import type { LudoTally, SugorokuTally } from '../entertainment-stats.ts';
import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';

export type BoardGameId = 'ludo' | 'sugoroku';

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

export type BoardGameMatchConfig = (LudoMatchConfig & { gameId?: 'ludo' }) | SugorokuMatchConfig;

export type BoardGameMatchSnapshot = LudoMatchSnapshot | SugorokuMatchSnapshot;
