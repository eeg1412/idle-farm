import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';

export type BoardGameId = 'ludo';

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
  gameId: BoardGameId;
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
};
