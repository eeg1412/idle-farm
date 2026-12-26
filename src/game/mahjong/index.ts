export {
  DRAGON_TYPES,
  GREEN_TILE_TYPES,
  HONOR_TYPES,
  TERMINAL_AND_HONOR_TYPES,
  TERMINAL_TYPES,
  TILE_TYPE_COUNT,
  WIND_TYPES,
  buildDeck,
  compareTiles,
  createSeededRng,
  createStatefulRng,
  doraFromIndicator,
  isDragon,
  isGreenTile,
  isHonor,
  isSimple,
  isTerminal,
  isTerminalOrHonor,
  isTileActiveInMode,
  isWind,
  sortTiles,
  tileCode,
  tileRank,
  tileSuit,
} from './tiles.ts';
export type {
  MahjongLength,
  MahjongMode,
  SeededRng,
  TileInstance,
  TileSuit,
  TileType,
} from './tiles.ts';

export {
  calcChiitoiShanten,
  calcKokushiShanten,
  calcShanten,
  calcStandardShanten,
  decomposeStandardHands,
  getDiscardTenpaiMap,
  getWaitingTiles,
  toCounts,
} from './hand.ts';
export type {
  DecomposedGroup,
  Meld,
  MeldKind,
  StandardDecomposition,
  WaitKind,
} from './hand.ts';

export {
  YAKU_CATALOG,
  evaluateHand,
  hasAnyYaku,
} from './yaku.ts';
export type {
  LimitTier,
  ScoreResult,
  WinContext,
  YakuCatalogEntry,
  YakuCatalogGroup,
  YakuEntry,
  YakuId,
} from './yaku.ts';

export {
  MAHJONG_CHARACTER_PROFILES,
  getActiveManorCharacters,
  getMahjongProfile,
} from './characters.ts';
export type {
  MahjongCharacterProfile,
  MahjongDifficulty,
  MahjongStyleId,
} from './characters.ts';

export {
  chooseAiReaction,
  chooseAiTurnAction,
} from './ai.ts';
export type {
  AiDiscardEntry,
  AiEngineView,
  AiReactionDecision,
  AiReactionOptions,
  AiSeatView,
  AiTurnDecision,
  AiTurnOptions,
} from './ai.ts';

export {
  MahjongMatch,
  createMahjongMatch,
  deserializeMahjongMatch,
} from './engine.ts';
export type {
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
  PlayerTurnActions,
  RoundResult,
  RoundWinnerEntry,
  SeatState,
  WaitHint,
} from './engine.ts';

export {
  MAHJONG_BUY_IN_3P,
  MAHJONG_BUY_IN_4P,
  abandonMahjongMatch,
  completeMahjongMatch,
  computeMahjongSettlementPreview,
  mahjongActiveMatch,
  mahjongBuyIn,
  mahjongDebt,
  mahjongEntryCost,
  resetMahjongRun,
  saveMahjongMatch,
  startMahjongMatch,
  validateMahjongSnapshot,
} from './save.ts';
export type {
  MahjongActiveMatchRecord,
  MahjongEntryCost,
  MahjongSettlementSummary,
  MahjongWorldState,
} from './save.ts';
