import type { ManagerRoleId } from '../manager-roster.ts';
import { readLudoTally, readSugorokuTally, recordBoardGameMatch } from '../entertainment-stats.ts';
import { LUDO_CHARACTER_PROFILES } from './characters.ts';
import {
  LUDO_COLORS,
  LUDO_JUMP_DELTA,
  LUDO_PIECES_PER_SEAT,
  LUDO_SHORTCUT_TO_STEP,
  LUDO_STEP_FINISH,
  LUDO_STEP_HANGAR,
  LUDO_STEP_HOME_CROSS,
  LUDO_STEP_LAUNCH,
  LUDO_STEP_OUTER_MAX,
  LUDO_STEP_OUTER_MIN,
} from './ludo-board.ts';
import {
  LudoMatch,
  computeLegalMovesForState,
  computeSeatProgressScore,
  seatColorIndexFor,
} from './ludo-engine.ts';
import {
  SUGOROKU_ALL_EVENTS,
  SUGOROKU_ALL_ITEMS,
  SUGOROKU_MAX_HAND,
  sugorokuGoalIndex,
} from './sugoroku-board.ts';
import { OldMaidMatch } from './old-maid-engine.ts';
import { validateOldMaidSnapshot } from './old-maid-save.ts';
import { ReversiMatch } from './reversi-engine.ts';
import { validateReversiSnapshot } from './reversi-save.ts';
import { SugorokuMatch } from './sugoroku-engine.ts';
import type {
  BoardGameId,
  BoardGameMatchConfig,
  BoardGameMatchSnapshot,
  LudoBumpedTarget,
  LudoCharacterProfile,
  LudoEvent,
  LudoEventKind,
  LudoExpression,
  LudoMatchConfig,
  LudoMatchSnapshot,
  LudoMovePreview,
  LudoPhase,
  LudoPieceState,
  LudoPlayerCount,
  LudoRankingEntry,
  LudoSeatState,
  LudoSpeechEvent,
  LudoStyle,
  LudoTakeoffRule,
  OldMaidMatchConfig,
  OldMaidMatchSnapshot,
  ReversiMatchConfig,
  ReversiMatchSnapshot,
  SugorokuCourseLength,
  SugorokuEvent,
  SugorokuEventKind,
  SugorokuFinishRule,
  SugorokuItemId,
  SugorokuMatchConfig,
  SugorokuMatchSnapshot,
  SugorokuPhase,
  SugorokuRankingEntry,
  SugorokuSeatState,
  SugorokuSpeechEvent,
  SugorokuStepAnimation,
  SugorokuSurpriseEventId,
  SugorokuTileKind,
} from './types.ts';

export type BoardGameActiveMatchRecord =
  | { gameId: 'ludo'; snapshot: LudoMatchSnapshot }
  | { gameId: 'sugoroku'; snapshot: SugorokuMatchSnapshot }
  | { gameId: 'reversi'; snapshot: ReversiMatchSnapshot }
  | { gameId: 'oldMaid'; snapshot: OldMaidMatchSnapshot };

export type BoardGameWorldState = {
  activeMatch?: BoardGameActiveMatchRecord;
};

const VALID_PHASES: ReadonlySet<string> = new Set<LudoPhase>([
  'awaiting_roll',
  'awaiting_move',
  'match_end',
]);

const VALID_STYLES: ReadonlySet<string> = new Set<LudoStyle>([
  'aggressive',
  'cautious',
  'balanced',
]);

const VALID_EVENT_KINDS: ReadonlySet<string> = new Set<LudoEventKind>([
  'match_start',
  'roll',
  'triple_six',
  'no_move',
  'move',
  'match_end',
]);

const VALID_SPEECH_EVENTS: ReadonlySet<string> = new Set<LudoSpeechEvent>([
  'greet',
  'rollSix',
  'takeoff',
  'shortcut',
  'bumpAttack',
  'bumped',
  'arrive',
  'matchWin',
]);

const VALID_EXPRESSIONS: ReadonlySet<string> = new Set<LudoExpression>([
  'smile',
  'happy',
  'angry',
  'sad',
]);

const VALID_SUGOROKU_PHASES: ReadonlySet<string> = new Set<SugorokuPhase>([
  'awaiting_roll',
  'match_end',
]);

const VALID_SUGOROKU_TILE_KINDS: ReadonlySet<string> = new Set<SugorokuTileKind>([
  'start',
  'goal',
  'normal',
  'boost',
  'slip',
  'bonus',
  'rest',
  'event',
  'item',
]);

const VALID_SUGOROKU_ITEMS: ReadonlySet<string> = new Set<SugorokuItemId>(SUGOROKU_ALL_ITEMS);

const VALID_SUGOROKU_SURPRISE_EVENTS: ReadonlySet<string> = new Set<SugorokuSurpriseEventId>(
  SUGOROKU_ALL_EVENTS,
);

const VALID_SUGOROKU_EVENT_KINDS: ReadonlySet<string> = new Set<SugorokuEventKind>([
  'match_start',
  'skip_turn',
  'use_item',
  'roll_and_resolve',
  'match_end',
]);

const VALID_SUGOROKU_SPEECH_EVENTS: ReadonlySet<string> = new Set<SugorokuSpeechEvent>([
  'greet',
  'boost',
  'bonusRoll',
  'slip',
  'event',
  'useItem',
  'rest',
  'matchWin',
]);

const VALID_SUGOROKU_BOOST_REASONS: ReadonlySet<string> = new Set([
  'tile',
  'rocket',
  'bumpBoost',
  'event',
  'fullHandBonus',
]);

const VALID_SUGOROKU_SLIP_REASONS: ReadonlySet<string> = new Set([
  'tile',
  'banana',
  'event',
]);

const VALID_SUGOROKU_SWAP_REASONS: ReadonlySet<string> = new Set([
  'item',
  'randomSwap',
  'bigWindRotate',
]);

const VALID_SUGOROKU_SHIELD_BLOCKED: ReadonlySet<string> = new Set([
  'slip',
  'rest',
  'banana',
  'event',
]);

// `reversi-save.ts` and `old-maid-save.ts` import the exported helpers below. The cycle is safe because
// neither side calls the other while loading.

export function assertValid(condition: unknown, field: string): asserts condition {
  if (!condition) throw new Error(`Invalid boardgame snapshot field: ${field}`);
}

export function asObject(value: unknown, field: string): Record<string, any> {
  assertValid(value !== null && typeof value === 'object' && !Array.isArray(value), field);
  return value as Record<string, any>;
}

export function asSafeInt(value: unknown, field: string, min?: number, max?: number): number {
  assertValid(typeof value === 'number' && Number.isSafeInteger(value), field);
  if (min !== undefined) assertValid((value as number) >= min, field);
  if (max !== undefined) assertValid((value as number) <= max, field);
  return value as number;
}

export function asBoolean(value: unknown, field: string): boolean {
  assertValid(typeof value === 'boolean', field);
  return value as boolean;
}

export function asExpression(value: unknown, field: string): LudoExpression {
  assertValid(typeof value === 'string' && VALID_EXPRESSIONS.has(value), field);
  return value as LudoExpression;
}

export function asLudoProfile(value: unknown, field: string): LudoCharacterProfile {
  const obj = asObject(value, field);
  assertValid(
    typeof obj.role === 'string' && Object.hasOwn(LUDO_CHARACTER_PROFILES, obj.role),
    `${field}.role`,
  );
  assertValid(obj.gender === 'female' || obj.gender === 'male', `${field}.gender`);
  assertValid(typeof obj.style === 'string' && VALID_STYLES.has(obj.style), `${field}.style`);
  return {
    role: obj.role as ManagerRoleId,
    gender: obj.gender,
    style: obj.style as LudoStyle,
  };
}

function asPiece(value: unknown, expectedId: number, field: string): LudoPieceState {
  const obj = asObject(value, field);
  const id = asSafeInt(obj.id, `${field}.id`, 0, LUDO_PIECES_PER_SEAT - 1);
  assertValid(id === expectedId, `${field}.id`);
  const step = asSafeInt(obj.step, `${field}.step`, LUDO_STEP_HANGAR, LUDO_STEP_FINISH);
  return { id, step };
}

function asSeat(
  value: unknown,
  expectedSeat: number,
  playerCount: LudoPlayerCount,
  field: string,
): LudoSeatState {
  const obj = asObject(value, field);
  assertValid(obj.seat === expectedSeat, `${field}.seat`);
  const expectedColorIndex = seatColorIndexFor(playerCount, expectedSeat);
  assertValid(obj.colorIndex === expectedColorIndex, `${field}.colorIndex`);
  assertValid(obj.color === LUDO_COLORS[expectedColorIndex], `${field}.color`);

  const isHuman = expectedSeat === 0;
  assertValid(obj.isHuman === isHuman, `${field}.isHuman`);

  let profile: LudoCharacterProfile | undefined;
  if (isHuman) {
    assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${field}.profile`);
  } else {
    profile = asLudoProfile(obj.profile, `${field}.profile`);
  }

  assertValid(Array.isArray(obj.pieces) && obj.pieces.length === LUDO_PIECES_PER_SEAT, `${field}.pieces`);
  const pieces = obj.pieces.map((piece: unknown, idx: number) =>
    asPiece(piece, idx, `${field}.pieces.${idx}`),
  );
  const actualArrived = pieces.filter((p) => p.step === LUDO_STEP_FINISH).length;
  const arrivedCount = asSafeInt(obj.arrivedCount, `${field}.arrivedCount`, 0, LUDO_PIECES_PER_SEAT);
  assertValid(arrivedCount === actualArrived, `${field}.arrivedCount`);

  return {
    seat: expectedSeat,
    color: LUDO_COLORS[expectedColorIndex],
    colorIndex: expectedColorIndex,
    isHuman,
    ...(profile !== undefined ? { profile } : {}),
    pieces,
    arrivedCount,
  };
}

function asBumpedTarget(
  value: unknown,
  playerCount: LudoPlayerCount,
  field: string,
): LudoBumpedTarget {
  const obj = asObject(value, field);
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
  const pieceId = asSafeInt(obj.pieceId, `${field}.pieceId`, 0, LUDO_PIECES_PER_SEAT - 1);
  const viaShortcut = asBoolean(obj.viaShortcut, `${field}.viaShortcut`);
  const atStep = viaShortcut
    ? asSafeInt(obj.atStep, `${field}.atStep`, LUDO_STEP_HOME_CROSS, LUDO_STEP_HOME_CROSS)
    : asSafeInt(obj.atStep, `${field}.atStep`, LUDO_STEP_OUTER_MIN, LUDO_STEP_OUTER_MAX);
  return { seat, pieceId, atStep, viaShortcut };
}

function asMovePreview(
  value: unknown,
  playerCount: LudoPlayerCount,
  field: string,
): LudoMovePreview {
  const obj = asObject(value, field);
  const pieceId = asSafeInt(obj.pieceId, `${field}.pieceId`, 0, LUDO_PIECES_PER_SEAT - 1);
  const fromStep = asSafeInt(obj.fromStep, `${field}.fromStep`, LUDO_STEP_HANGAR, LUDO_STEP_FINISH - 1);
  assertValid(Array.isArray(obj.walkPath) && obj.walkPath.length >= 1 && obj.walkPath.length <= 6, `${field}.walkPath`);
  const walkPath = obj.walkPath.map((s: unknown, idx: number) =>
    asSafeInt(s, `${field}.walkPath.${idx}`, LUDO_STEP_LAUNCH, LUDO_STEP_FINISH),
  );

  let jumpToStep: number | undefined;
  if (Object.hasOwn(obj, 'jumpToStep') && obj.jumpToStep !== undefined) {
    jumpToStep = asSafeInt(
      obj.jumpToStep,
      `${field}.jumpToStep`,
      LUDO_STEP_OUTER_MIN + 1 + LUDO_JUMP_DELTA,
      LUDO_STEP_OUTER_MAX,
    );
  }

  let shortcutToStep: number | undefined;
  if (Object.hasOwn(obj, 'shortcutToStep') && obj.shortcutToStep !== undefined) {
    shortcutToStep = asSafeInt(
      obj.shortcutToStep,
      `${field}.shortcutToStep`,
      LUDO_SHORTCUT_TO_STEP,
      LUDO_SHORTCUT_TO_STEP,
    );
  }

  const finalStep = asSafeInt(obj.finalStep, `${field}.finalStep`, LUDO_STEP_LAUNCH, LUDO_STEP_FINISH);
  const isTakeoff = asBoolean(obj.isTakeoff, `${field}.isTakeoff`);
  const isArrival = asBoolean(obj.isArrival, `${field}.isArrival`);
  assertValid(isArrival === (finalStep === LUDO_STEP_FINISH), `${field}.isArrival`);
  assertValid(Array.isArray(obj.bumpedTargets), `${field}.bumpedTargets`);
  const bumpedTargets = obj.bumpedTargets.map((target: unknown, idx: number) =>
    asBumpedTarget(target, playerCount, `${field}.bumpedTargets.${idx}`),
  );
  const grantsBonusRoll = asBoolean(obj.grantsBonusRoll, `${field}.grantsBonusRoll`);

  return {
    pieceId,
    fromStep,
    walkPath,
    ...(jumpToStep !== undefined ? { jumpToStep } : {}),
    ...(shortcutToStep !== undefined ? { shortcutToStep } : {}),
    finalStep,
    isTakeoff,
    isArrival,
    bumpedTargets,
    grantsBonusRoll,
  };
}

function asEvent(
  value: unknown,
  playerCount: LudoPlayerCount,
  field: string,
): LudoEvent {
  const obj = asObject(value, field);
  const seq = asSafeInt(obj.seq, `${field}.seq`, 0);
  assertValid(typeof obj.kind === 'string' && VALID_EVENT_KINDS.has(obj.kind), `${field}.kind`);
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);

  let dice: number | undefined;
  if (Object.hasOwn(obj, 'dice') && obj.dice !== undefined) {
    dice = asSafeInt(obj.dice, `${field}.dice`, 1, 6);
  }

  let move: LudoMovePreview | undefined;
  if (Object.hasOwn(obj, 'move') && obj.move !== undefined) {
    move = asMovePreview(obj.move, playerCount, `${field}.move`);
  }

  let speechSeat: number | undefined;
  if (Object.hasOwn(obj, 'speechSeat') && obj.speechSeat !== undefined) {
    speechSeat = asSafeInt(obj.speechSeat, `${field}.speechSeat`, 0, playerCount - 1);
  }

  let speechEvent: LudoSpeechEvent | undefined;
  if (Object.hasOwn(obj, 'speechEvent') && obj.speechEvent !== undefined) {
    assertValid(
      typeof obj.speechEvent === 'string' && VALID_SPEECH_EVENTS.has(obj.speechEvent),
      `${field}.speechEvent`,
    );
    speechEvent = obj.speechEvent as LudoSpeechEvent;
  }

  let expression: LudoExpression | undefined;
  if (Object.hasOwn(obj, 'expression') && obj.expression !== undefined) {
    assertValid(
      typeof obj.expression === 'string' && VALID_EXPRESSIONS.has(obj.expression),
      `${field}.expression`,
    );
    expression = obj.expression as LudoExpression;
  }

  return {
    seq,
    kind: obj.kind as LudoEventKind,
    seat,
    ...(dice !== undefined ? { dice } : {}),
    ...(move !== undefined ? { move } : {}),
    ...(speechSeat !== undefined ? { speechSeat } : {}),
    ...(speechEvent !== undefined ? { speechEvent } : {}),
    ...(expression !== undefined ? { expression } : {}),
  };
}

function asRankings(
  value: unknown,
  seats: readonly LudoSeatState[],
  playerCount: LudoPlayerCount,
  field: string,
): LudoRankingEntry[] {
  assertValid(Array.isArray(value) && value.length === playerCount, field);
  const seenSeats = new Set<number>();
  const maxScore = LUDO_PIECES_PER_SEAT * (LUDO_STEP_FINISH + 1);

  return value.map((entry: unknown, idx: number) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject(entry, itemField);
    const rank = asSafeInt(obj.rank, `${itemField}.rank`, 1, playerCount);
    assertValid(rank === idx + 1, `${itemField}.rank`);
    const seat = asSafeInt(obj.seat, `${itemField}.seat`, 0, playerCount - 1);
    assertValid(!seenSeats.has(seat), `${itemField}.seat`);
    seenSeats.add(seat);

    const seatState = seats[seat];
    assertValid(obj.color === seatState.color, `${itemField}.color`);
    assertValid(obj.isHuman === seatState.isHuman, `${itemField}.isHuman`);

    let profile: LudoCharacterProfile | undefined;
    if (seatState.isHuman) {
      assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${itemField}.profile`);
    } else {
      profile = asLudoProfile(obj.profile, `${itemField}.profile`);
    }

    const arrivedCount = asSafeInt(obj.arrivedCount, `${itemField}.arrivedCount`, 0, LUDO_PIECES_PER_SEAT);
    assertValid(arrivedCount === seatState.arrivedCount, `${itemField}.arrivedCount`);
    const progressScore = asSafeInt(obj.progressScore, `${itemField}.progressScore`, 0, maxScore);
    assertValid(progressScore === computeSeatProgressScore(seatState.pieces), `${itemField}.progressScore`);

    return {
      rank,
      seat,
      color: seatState.color,
      isHuman: seatState.isHuman,
      ...(profile !== undefined ? { profile } : {}),
      arrivedCount,
      progressScore,
    };
  });
}

function validateLudoSnapshot(obj: Record<string, any>): LudoMatchSnapshot {
  assertValid(obj.gameId === 'ludo', 'snapshot.gameId');
  const gameId = 'ludo' as const;

  assertValid(obj.playerCount === 2 || obj.playerCount === 4, 'snapshot.playerCount');
  const playerCount: LudoPlayerCount = obj.playerCount;

  assertValid(obj.takeoffRule === 'fiveOrSix' || obj.takeoffRule === 'sixOnly', 'snapshot.takeoffRule');
  const takeoffRule: LudoTakeoffRule = obj.takeoffRule;

  assertValid(typeof obj.phase === 'string' && VALID_PHASES.has(obj.phase), 'snapshot.phase');
  const phase = obj.phase as LudoPhase;

  const turnSeat = asSafeInt(obj.turnSeat, 'snapshot.turnSeat', 0, playerCount - 1);

  let currentDice: number | null;
  if (phase === 'awaiting_move') {
    currentDice = asSafeInt(obj.currentDice, 'snapshot.currentDice', 1, 6);
  } else {
    assertValid(obj.currentDice === null, 'snapshot.currentDice');
    currentDice = null;
  }

  const consecutiveSixes = asSafeInt(obj.consecutiveSixes, 'snapshot.consecutiveSixes', 0, 2);
  if (phase === 'match_end') {
    assertValid(consecutiveSixes === 0, 'snapshot.consecutiveSixes');
  }

  const turnNumber = asSafeInt(obj.turnNumber, 'snapshot.turnNumber', 1);

  assertValid(Array.isArray(obj.seats) && obj.seats.length === playerCount, 'snapshot.seats');
  const seats = obj.seats.map((seat: unknown, idx: number) =>
    asSeat(seat, idx, playerCount, `snapshot.seats.${idx}`),
  );

  assertValid(Array.isArray(obj.legalMoves), 'snapshot.legalMoves');
  const legalMoves = obj.legalMoves.map((move: unknown, idx: number) =>
    asMovePreview(move, playerCount, `snapshot.legalMoves.${idx}`),
  );
  if (phase === 'awaiting_move') {
    assertValid(legalMoves.length > 0, 'snapshot.legalMoves');
    const expectedMoves = computeLegalMovesForState(seats, turnSeat, currentDice!, takeoffRule);
    assertValid(legalMoves.length === expectedMoves.length, 'snapshot.legalMoves');
    const seenPieces = new Set<number>();
    for (let i = 0; i < legalMoves.length; i += 1) {
      assertValid(!seenPieces.has(legalMoves[i].pieceId), `snapshot.legalMoves.${i}.pieceId`);
      seenPieces.add(legalMoves[i].pieceId);
      const match = expectedMoves.find((m) => m.pieceId === legalMoves[i].pieceId);
      assertValid(
        match !== undefined &&
          match.fromStep === legalMoves[i].fromStep &&
          match.finalStep === legalMoves[i].finalStep,
        `snapshot.legalMoves.${i}`,
      );
    }
  } else {
    assertValid(legalMoves.length === 0, 'snapshot.legalMoves');
  }

  const lastEvent =
    obj.lastEvent === null ? null : asEvent(obj.lastEvent, playerCount, 'snapshot.lastEvent');

  let winnerSeat: number | null;
  let rankings: LudoRankingEntry[] | null;
  if (phase === 'match_end') {
    winnerSeat = asSafeInt(obj.winnerSeat, 'snapshot.winnerSeat', 0, playerCount - 1);
    assertValid(seats[winnerSeat].arrivedCount === LUDO_PIECES_PER_SEAT, 'snapshot.winnerSeat');
    rankings = asRankings(obj.rankings, seats, playerCount, 'snapshot.rankings');
    assertValid(rankings[0].seat === winnerSeat, 'snapshot.rankings.0.seat');
  } else {
    assertValid(obj.winnerSeat === null, 'snapshot.winnerSeat');
    assertValid(obj.rankings === null, 'snapshot.rankings');
    winnerSeat = null;
    rankings = null;
  }

  const rngState = asSafeInt(obj.rngState, 'snapshot.rngState', 0, 0xffffffff);
  const eventSeq = asSafeInt(obj.eventSeq, 'snapshot.eventSeq', 0);

  const copy: LudoMatchSnapshot = {
    gameId,
    playerCount,
    takeoffRule,
    phase,
    turnSeat,
    currentDice,
    consecutiveSixes,
    turnNumber,
    seats,
    legalMoves,
    lastEvent,
    winnerSeat,
    rankings,
    rngState,
    eventSeq,
    ...(obj.tally !== undefined && { tally: readLudoTally(obj.tally, 'snapshot.tally') }),
  };

  // Confirm full round-trip restoration succeeds cleanly.
  LudoMatch.fromSnapshot(copy);
  return copy;
}

function asSugorokuSeat(
  value: unknown,
  expectedSeat: number,
  playerCount: LudoPlayerCount,
  goalIndex: number,
  field: string,
): SugorokuSeatState {
  const obj = asObject(value, field);
  assertValid(obj.seat === expectedSeat, `${field}.seat`);
  const expectedColorIndex = seatColorIndexFor(playerCount, expectedSeat);
  assertValid(obj.colorIndex === expectedColorIndex, `${field}.colorIndex`);
  assertValid(obj.color === LUDO_COLORS[expectedColorIndex], `${field}.color`);

  const isHuman = expectedSeat === 0;
  assertValid(obj.isHuman === isHuman, `${field}.isHuman`);

  let profile: LudoCharacterProfile | undefined;
  if (isHuman) {
    assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${field}.profile`);
  } else {
    profile = asLudoProfile(obj.profile, `${field}.profile`);
  }

  const tileIndex = asSafeInt(obj.tileIndex, `${field}.tileIndex`, 0, goalIndex);

  assertValid(
    Array.isArray(obj.items) && obj.items.length <= SUGOROKU_MAX_HAND,
    `${field}.items`,
  );
  const items: SugorokuItemId[] = obj.items.map((item: unknown, idx: number) => {
    assertValid(
      typeof item === 'string' && VALID_SUGOROKU_ITEMS.has(item),
      `${field}.items.${idx}`,
    );
    return item as SugorokuItemId;
  });

  const skipTurns = asSafeInt(obj.skipTurns, `${field}.skipTurns`, 0, 1);
  const shielded = asBoolean(obj.shielded, `${field}.shielded`);
  const doubleDiceReady = asBoolean(obj.doubleDiceReady, `${field}.doubleDiceReady`);

  let fixedDiceValue: number | null;
  if (obj.fixedDiceValue === null) {
    fixedDiceValue = null;
  } else {
    fixedDiceValue = asSafeInt(obj.fixedDiceValue, `${field}.fixedDiceValue`, 1, 6);
  }

  const itemUsedThisTurn = asBoolean(obj.itemUsedThisTurn, `${field}.itemUsedThisTurn`);

  return {
    seat: expectedSeat,
    color: LUDO_COLORS[expectedColorIndex],
    colorIndex: expectedColorIndex,
    isHuman,
    ...(profile !== undefined ? { profile } : {}),
    tileIndex,
    items,
    skipTurns,
    shielded,
    doubleDiceReady,
    fixedDiceValue,
    itemUsedThisTurn,
  };
}

function asSugorokuStepAnimation(
  value: unknown,
  playerCount: LudoPlayerCount,
  goalIndex: number,
  field: string,
): SugorokuStepAnimation {
  const obj = asObject(value, field);
  assertValid(typeof obj.kind === 'string', `${field}.kind`);

  switch (obj.kind) {
    case 'walk': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      assertValid(Array.isArray(obj.path) && obj.path.length >= 1, `${field}.path`);
      const path = obj.path.map((tile: unknown, idx: number) =>
        asSafeInt(tile, `${field}.path.${idx}`, 0, goalIndex),
      );
      let bounced: boolean | undefined;
      if (Object.hasOwn(obj, 'bounced') && obj.bounced !== undefined) {
        bounced = asBoolean(obj.bounced, `${field}.bounced`);
      }
      return {
        kind: 'walk',
        seat,
        path,
        ...(bounced !== undefined ? { bounced } : {}),
      };
    }

    case 'boost': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      const fromTile = asSafeInt(obj.fromTile, `${field}.fromTile`, 0, goalIndex);
      const toTile = asSafeInt(obj.toTile, `${field}.toTile`, 0, goalIndex);
      assertValid(
        typeof obj.reason === 'string' && VALID_SUGOROKU_BOOST_REASONS.has(obj.reason),
        `${field}.reason`,
      );
      return {
        kind: 'boost',
        seat,
        fromTile,
        toTile,
        reason: obj.reason as 'tile' | 'rocket' | 'bumpBoost' | 'event' | 'fullHandBonus',
      };
    }

    case 'slip': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      const fromTile = asSafeInt(obj.fromTile, `${field}.fromTile`, 0, goalIndex);
      const toTile = asSafeInt(obj.toTile, `${field}.toTile`, 0, goalIndex);
      assertValid(
        typeof obj.reason === 'string' && VALID_SUGOROKU_SLIP_REASONS.has(obj.reason),
        `${field}.reason`,
      );
      return {
        kind: 'slip',
        seat,
        fromTile,
        toTile,
        reason: obj.reason as 'tile' | 'banana' | 'event',
      };
    }

    case 'swap': {
      assertValid(Array.isArray(obj.moves) && obj.moves.length >= 1, `${field}.moves`);
      const moves = obj.moves.map((entry: unknown, idx: number) => {
        const moveField = `${field}.moves.${idx}`;
        const m = asObject(entry, moveField);
        return {
          seat: asSafeInt(m.seat, `${moveField}.seat`, 0, playerCount - 1),
          fromTile: asSafeInt(m.fromTile, `${moveField}.fromTile`, 0, goalIndex),
          toTile: asSafeInt(m.toTile, `${moveField}.toTile`, 0, goalIndex),
        };
      });
      assertValid(
        typeof obj.reason === 'string' && VALID_SUGOROKU_SWAP_REASONS.has(obj.reason),
        `${field}.reason`,
      );
      return {
        kind: 'swap',
        moves,
        reason: obj.reason as 'item' | 'randomSwap' | 'bigWindRotate',
      };
    }

    case 'shieldBlock': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      assertValid(
        typeof obj.blocked === 'string' && VALID_SUGOROKU_SHIELD_BLOCKED.has(obj.blocked),
        `${field}.blocked`,
      );
      return {
        kind: 'shieldBlock',
        seat,
        blocked: obj.blocked as 'slip' | 'rest' | 'banana' | 'event',
      };
    }

    case 'gainItem': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      assertValid(
        typeof obj.item === 'string' && VALID_SUGOROKU_ITEMS.has(obj.item),
        `${field}.item`,
      );
      return {
        kind: 'gainItem',
        seat,
        item: obj.item as SugorokuItemId,
      };
    }

    case 'restSet': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      return { kind: 'restSet', seat };
    }

    case 'bonusRoll': {
      const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
      return { kind: 'bonusRoll', seat };
    }

    default:
      throw new Error(`Invalid boardgame snapshot field: ${field}.kind`);
  }
}

function asSugorokuEvent(
  value: unknown,
  playerCount: LudoPlayerCount,
  goalIndex: number,
  field: string,
): SugorokuEvent {
  const obj = asObject(value, field);
  const seq = asSafeInt(obj.seq, `${field}.seq`, 0);
  assertValid(
    typeof obj.kind === 'string' && VALID_SUGOROKU_EVENT_KINDS.has(obj.kind),
    `${field}.kind`,
  );
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);

  let dice: number[] | undefined;
  if (Object.hasOwn(obj, 'dice') && obj.dice !== undefined) {
    assertValid(
      Array.isArray(obj.dice) && obj.dice.length >= 1 && obj.dice.length <= 2,
      `${field}.dice`,
    );
    dice = obj.dice.map((d: unknown, idx: number) =>
      asSafeInt(d, `${field}.dice.${idx}`, 1, 6),
    );
  }

  let usedItem: SugorokuItemId | undefined;
  if (Object.hasOwn(obj, 'usedItem') && obj.usedItem !== undefined) {
    assertValid(
      typeof obj.usedItem === 'string' && VALID_SUGOROKU_ITEMS.has(obj.usedItem),
      `${field}.usedItem`,
    );
    usedItem = obj.usedItem as SugorokuItemId;
  }

  let targetSeat: number | undefined;
  if (Object.hasOwn(obj, 'targetSeat') && obj.targetSeat !== undefined) {
    targetSeat = asSafeInt(obj.targetSeat, `${field}.targetSeat`, 0, playerCount - 1);
  }

  let chosenDice: number | undefined;
  if (Object.hasOwn(obj, 'chosenDice') && obj.chosenDice !== undefined) {
    chosenDice = asSafeInt(obj.chosenDice, `${field}.chosenDice`, 1, 6);
  }

  let surpriseEvent: SugorokuSurpriseEventId | undefined;
  if (Object.hasOwn(obj, 'surpriseEvent') && obj.surpriseEvent !== undefined) {
    assertValid(
      typeof obj.surpriseEvent === 'string' &&
        VALID_SUGOROKU_SURPRISE_EVENTS.has(obj.surpriseEvent),
      `${field}.surpriseEvent`,
    );
    surpriseEvent = obj.surpriseEvent as SugorokuSurpriseEventId;
  }

  let landedTileKind: SugorokuTileKind | undefined;
  if (Object.hasOwn(obj, 'landedTileKind') && obj.landedTileKind !== undefined) {
    assertValid(
      typeof obj.landedTileKind === 'string' && VALID_SUGOROKU_TILE_KINDS.has(obj.landedTileKind),
      `${field}.landedTileKind`,
    );
    landedTileKind = obj.landedTileKind as SugorokuTileKind;
  }

  assertValid(Array.isArray(obj.steps), `${field}.steps`);
  const steps = obj.steps.map((step: unknown, idx: number) =>
    asSugorokuStepAnimation(step, playerCount, goalIndex, `${field}.steps.${idx}`),
  );

  let grantsBonusRoll: boolean | undefined;
  if (Object.hasOwn(obj, 'grantsBonusRoll') && obj.grantsBonusRoll !== undefined) {
    grantsBonusRoll = asBoolean(obj.grantsBonusRoll, `${field}.grantsBonusRoll`);
  }

  let speechSeat: number | undefined;
  if (Object.hasOwn(obj, 'speechSeat') && obj.speechSeat !== undefined) {
    speechSeat = asSafeInt(obj.speechSeat, `${field}.speechSeat`, 0, playerCount - 1);
  }

  let speechEvent: SugorokuSpeechEvent | undefined;
  if (Object.hasOwn(obj, 'speechEvent') && obj.speechEvent !== undefined) {
    assertValid(
      typeof obj.speechEvent === 'string' && VALID_SUGOROKU_SPEECH_EVENTS.has(obj.speechEvent),
      `${field}.speechEvent`,
    );
    speechEvent = obj.speechEvent as SugorokuSpeechEvent;
  }

  let expression: LudoExpression | undefined;
  if (Object.hasOwn(obj, 'expression') && obj.expression !== undefined) {
    assertValid(
      typeof obj.expression === 'string' && VALID_EXPRESSIONS.has(obj.expression),
      `${field}.expression`,
    );
    expression = obj.expression as LudoExpression;
  }

  return {
    seq,
    kind: obj.kind as SugorokuEventKind,
    seat,
    ...(dice !== undefined ? { dice } : {}),
    ...(usedItem !== undefined ? { usedItem } : {}),
    ...(targetSeat !== undefined ? { targetSeat } : {}),
    ...(chosenDice !== undefined ? { chosenDice } : {}),
    ...(surpriseEvent !== undefined ? { surpriseEvent } : {}),
    ...(landedTileKind !== undefined ? { landedTileKind } : {}),
    steps,
    ...(grantsBonusRoll !== undefined ? { grantsBonusRoll } : {}),
    ...(speechSeat !== undefined ? { speechSeat } : {}),
    ...(speechEvent !== undefined ? { speechEvent } : {}),
    ...(expression !== undefined ? { expression } : {}),
  };
}

function asSugorokuRankings(
  value: unknown,
  seats: readonly SugorokuSeatState[],
  playerCount: LudoPlayerCount,
  goalIndex: number,
  field: string,
): SugorokuRankingEntry[] {
  assertValid(Array.isArray(value) && value.length === playerCount, field);
  const seenSeats = new Set<number>();

  return value.map((entry: unknown, idx: number) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject(entry, itemField);
    const rank = asSafeInt(obj.rank, `${itemField}.rank`, 1, playerCount);
    assertValid(rank === idx + 1, `${itemField}.rank`);
    const seat = asSafeInt(obj.seat, `${itemField}.seat`, 0, playerCount - 1);
    assertValid(!seenSeats.has(seat), `${itemField}.seat`);
    seenSeats.add(seat);

    const seatState = seats[seat];
    assertValid(obj.color === seatState.color, `${itemField}.color`);
    assertValid(obj.isHuman === seatState.isHuman, `${itemField}.isHuman`);

    let profile: LudoCharacterProfile | undefined;
    if (seatState.isHuman) {
      assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${itemField}.profile`);
    } else {
      profile = asLudoProfile(obj.profile, `${itemField}.profile`);
    }

    const tileIndex = asSafeInt(obj.tileIndex, `${itemField}.tileIndex`, 0, goalIndex);
    assertValid(tileIndex === seatState.tileIndex, `${itemField}.tileIndex`);
    const entryGoalIndex = asSafeInt(obj.goalIndex, `${itemField}.goalIndex`, goalIndex, goalIndex);

    return {
      rank,
      seat,
      color: seatState.color,
      isHuman: seatState.isHuman,
      ...(profile !== undefined ? { profile } : {}),
      tileIndex,
      goalIndex: entryGoalIndex,
    };
  });
}

function validateSugorokuSnapshot(obj: Record<string, any>): SugorokuMatchSnapshot {
  assertValid(obj.gameId === 'sugoroku', 'snapshot.gameId');

  assertValid(obj.playerCount === 2 || obj.playerCount === 4, 'snapshot.playerCount');
  const playerCount: LudoPlayerCount = obj.playerCount;

  assertValid(
    obj.courseLength === 'short' || obj.courseLength === 'standard',
    'snapshot.courseLength',
  );
  const courseLength: SugorokuCourseLength = obj.courseLength;

  assertValid(
    obj.finishRule === 'overshoot' || obj.finishRule === 'exact',
    'snapshot.finishRule',
  );
  const finishRule: SugorokuFinishRule = obj.finishRule;

  const goalIndex = sugorokuGoalIndex(courseLength);

  assertValid(
    typeof obj.phase === 'string' && VALID_SUGOROKU_PHASES.has(obj.phase),
    'snapshot.phase',
  );
  const phase = obj.phase as SugorokuPhase;

  const turnSeat = asSafeInt(obj.turnSeat, 'snapshot.turnSeat', 0, playerCount - 1);
  const turnNumber = asSafeInt(obj.turnNumber, 'snapshot.turnNumber', 1);

  assertValid(Array.isArray(obj.seats) && obj.seats.length === playerCount, 'snapshot.seats');
  const seats = obj.seats.map((seat: unknown, idx: number) =>
    asSugorokuSeat(seat, idx, playerCount, goalIndex, `snapshot.seats.${idx}`),
  );

  const lastEvent =
    obj.lastEvent === null
      ? null
      : asSugorokuEvent(obj.lastEvent, playerCount, goalIndex, 'snapshot.lastEvent');

  let winnerSeat: number | null;
  let rankings: SugorokuRankingEntry[] | null;
  if (phase === 'match_end') {
    winnerSeat = asSafeInt(obj.winnerSeat, 'snapshot.winnerSeat', 0, playerCount - 1);
    assertValid(seats[winnerSeat].tileIndex === goalIndex, 'snapshot.winnerSeat');
    rankings = asSugorokuRankings(obj.rankings, seats, playerCount, goalIndex, 'snapshot.rankings');
    assertValid(rankings[0].seat === winnerSeat, 'snapshot.rankings.0.seat');
  } else {
    assertValid(obj.winnerSeat === null, 'snapshot.winnerSeat');
    assertValid(obj.rankings === null, 'snapshot.rankings');
    for (let i = 0; i < seats.length; i += 1) {
      assertValid(seats[i].tileIndex < goalIndex, `snapshot.seats.${i}.tileIndex`);
    }
    winnerSeat = null;
    rankings = null;
  }

  const rngState = asSafeInt(obj.rngState, 'snapshot.rngState', 0, 0xffffffff);
  const eventSeq = asSafeInt(obj.eventSeq, 'snapshot.eventSeq', 0);

  const copy: SugorokuMatchSnapshot = {
    gameId: 'sugoroku',
    playerCount,
    courseLength,
    finishRule,
    phase,
    turnSeat,
    turnNumber,
    seats,
    lastEvent,
    winnerSeat,
    rankings,
    rngState,
    eventSeq,
    ...(obj.tally !== undefined && { tally: readSugorokuTally(obj.tally, 'snapshot.tally') }),
  };

  // Confirm full round-trip restoration succeeds cleanly.
  SugorokuMatch.fromSnapshot(copy);
  return copy;
}

export function validateBoardGameSnapshot(raw: unknown): BoardGameMatchSnapshot {
  const obj = asObject(raw, 'snapshot');
  if (obj.gameId === 'ludo') {
    return validateLudoSnapshot(obj);
  }
  if (obj.gameId === 'sugoroku') {
    return validateSugorokuSnapshot(obj);
  }
  if (obj.gameId === 'reversi') {
    return validateReversiSnapshot(obj);
  }
  if (obj.gameId === 'oldMaid') {
    return validateOldMaidSnapshot(obj);
  }
  throw new Error('Invalid boardgame snapshot field: snapshot.gameId');
}

function hasPlacedBoardGameClub(world: any): boolean {
  return (
    Array.isArray(world?.decorations) &&
    world.decorations.some((item: any) => item && item.kind === 'boardGameClub')
  );
}

function defaultBoardGameSeed(world: any): number {
  const rev = Number.isSafeInteger(world?.revision) ? world.revision : 0;
  const clock = Number.isSafeInteger(world?.clockMs) ? world.clockMs : 0;
  const mixed = (Math.imul(rev, 2654435761) + (clock & 0x7fffffff)) >>> 0;
  return mixed || 1;
}

export function boardGameActiveMatch(world: any): BoardGameActiveMatchRecord | undefined {
  return world?.boardGame?.activeMatch;
}

export function startBoardGameMatch(world: any, config: BoardGameMatchConfig): boolean {
  if (!world || typeof world !== 'object') return false;
  if (!hasPlacedBoardGameClub(world)) return false;
  if (boardGameActiveMatch(world)) return false;
  if (!config || typeof config !== 'object' || Array.isArray(config)) return false;
  if (config.playerCount !== 2 && config.playerCount !== 4) return false;

  const gameId = config.gameId ?? 'ludo';
  if (gameId !== 'ludo' && gameId !== 'sugoroku' && gameId !== 'reversi' && gameId !== 'oldMaid') return false;
  if (gameId === 'reversi' && config.playerCount !== 2) return false;

  const expectedOpponents = config.playerCount - 1;
  if (!Array.isArray(config.opponents) || config.opponents.length !== expectedOpponents) {
    return false;
  }

  let opponents: LudoCharacterProfile[];
  try {
    opponents = config.opponents.map((opp, idx) =>
      asLudoProfile(opp, `config.opponents.${idx}`),
    );
  } catch {
    return false;
  }

  let seed: number;
  if (config.seed !== undefined) {
    if (typeof config.seed !== 'number' || !Number.isFinite(config.seed)) return false;
    seed = config.seed;
  } else {
    seed = defaultBoardGameSeed(world);
  }

  if (gameId === 'sugoroku') {
    const sugoConfig = config as SugorokuMatchConfig;
    if (sugoConfig.courseLength !== 'short' && sugoConfig.courseLength !== 'standard') {
      return false;
    }
    if (sugoConfig.finishRule !== 'overshoot' && sugoConfig.finishRule !== 'exact') {
      return false;
    }

    const match = new SugorokuMatch({
      gameId: 'sugoroku',
      playerCount: sugoConfig.playerCount,
      courseLength: sugoConfig.courseLength,
      finishRule: sugoConfig.finishRule,
      opponents,
      seed,
    });
    const snapshot = match.getSnapshot();

    world.boardGame = {
      activeMatch: {
        gameId: 'sugoroku',
        snapshot,
      },
    };
    return true;
  }

  if (gameId === 'reversi') {
    const { firstMove } = config as ReversiMatchConfig;
    if (firstMove !== 'playerFirst' && firstMove !== 'opponentFirst') return false;

    const match = new ReversiMatch({ gameId: 'reversi', playerCount: 2, firstMove, opponents, seed });
    world.boardGame = {
      activeMatch: {
        gameId: 'reversi',
        snapshot: match.getSnapshot(),
      },
    };
    return true;
  }

  if (gameId === 'oldMaid') {
    const { playerCount, tells } = config as OldMaidMatchConfig;
    if (typeof tells !== 'boolean') return false;

    const match = new OldMaidMatch({ gameId: 'oldMaid', playerCount, tells, opponents, seed });
    world.boardGame = {
      activeMatch: {
        gameId: 'oldMaid',
        snapshot: match.getSnapshot(),
      },
    };
    return true;
  }

  const ludoConfig = config as LudoMatchConfig;
  if (ludoConfig.takeoffRule !== 'fiveOrSix' && ludoConfig.takeoffRule !== 'sixOnly') {
    return false;
  }

  const match = new LudoMatch({
    playerCount: ludoConfig.playerCount,
    takeoffRule: ludoConfig.takeoffRule,
    opponents,
    seed,
  });
  const snapshot = match.getSnapshot();

  world.boardGame = {
    activeMatch: {
      gameId: 'ludo',
      snapshot,
    },
  };
  return true;
}

export function saveBoardGameMatch(world: any, snapshot: BoardGameMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  let checked: BoardGameMatchSnapshot;
  try {
    checked = validateBoardGameSnapshot(snapshot);
  } catch {
    return false;
  }

  if (checked.phase === 'match_end' || !sameBoardGameRules(active, checked)) return false;

  world.boardGame = {
    activeMatch: {
      gameId: checked.gameId,
      snapshot: checked,
    },
  };
  return true;
}

/** Whether a snapshot belongs to the same game and rules as the saved match. */
function sameBoardGameRules(active: BoardGameActiveMatchRecord, checked: BoardGameMatchSnapshot): boolean {
  if (checked.playerCount !== active.snapshot.playerCount) return false;
  switch (active.gameId) {
    case 'ludo':
      return checked.gameId === 'ludo' && checked.takeoffRule === active.snapshot.takeoffRule;
    case 'sugoroku':
      return (
        checked.gameId === 'sugoroku' &&
        checked.courseLength === active.snapshot.courseLength &&
        checked.finishRule === active.snapshot.finishRule
      );
    case 'reversi':
      return (
        checked.gameId === 'reversi' &&
        checked.firstMove === active.snapshot.firstMove &&
        checked.difficulty === active.snapshot.difficulty
      );
    case 'oldMaid':
      return checked.gameId === 'oldMaid' && checked.tells === active.snapshot.tells;
  }
}

export function completeBoardGameMatch(world: any, snapshot: BoardGameMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  let checked: BoardGameMatchSnapshot;
  try {
    checked = validateBoardGameSnapshot(snapshot);
  } catch {
    return false;
  }

  if (checked.phase !== 'match_end' || checked.rankings === null) return false;
  const drawn = checked.gameId === 'reversi' && checked.isDraw;
  if (checked.winnerSeat === null && !drawn) return false;

  if (!sameBoardGameRules(active, checked)) return false;

  recordBoardGameMatch(world, checked, 'completed');
  delete world.boardGame;
  return true;
}

/** Gives the match up as it stands in `snapshot`, or as last saved when that is missing or not this match. */
export function abandonBoardGameMatch(world: any, snapshot?: BoardGameMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  let ended: BoardGameMatchSnapshot = active.snapshot;
  if (snapshot !== undefined) {
    try {
      const checked = validateBoardGameSnapshot(snapshot);
      if (sameBoardGameRules(active, checked)) ended = checked;
    } catch {
      // A snapshot that cannot be read must not keep the player in the match.
    }
  }

  recordBoardGameMatch(world, ended, 'abandoned');
  delete world.boardGame;
  return true;
}

export function resetBoardGameRun(world: any): void {
  if (!world || typeof world !== 'object') return;
  const active = boardGameActiveMatch(world);
  if (active) recordBoardGameMatch(world, active.snapshot, 'abandoned');
  delete world.boardGame;
}
