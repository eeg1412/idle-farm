import type { ManagerRoleId } from '../manager-roster.ts';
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
import type {
  BoardGameId,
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
} from './types.ts';

export type BoardGameActiveMatchRecord = {
  gameId: BoardGameId;
  snapshot: LudoMatchSnapshot;
};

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

function assertValid(condition: unknown, field: string): asserts condition {
  if (!condition) throw new Error(`Invalid boardgame snapshot field: ${field}`);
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

function asLudoProfile(value: unknown, field: string): LudoCharacterProfile {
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

export function validateBoardGameSnapshot(raw: unknown): LudoMatchSnapshot {
  const obj = asObject(raw, 'snapshot');
  assertValid(obj.gameId === 'ludo', 'snapshot.gameId');
  const gameId: BoardGameId = 'ludo';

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
  };

  // Confirm full round-trip restoration succeeds cleanly.
  LudoMatch.fromSnapshot(copy);
  return copy;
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

export function startBoardGameMatch(world: any, config: LudoMatchConfig): boolean {
  if (!world || typeof world !== 'object') return false;
  if (!hasPlacedBoardGameClub(world)) return false;
  if (boardGameActiveMatch(world)) return false;
  if (!config || typeof config !== 'object' || Array.isArray(config)) return false;
  if (config.playerCount !== 2 && config.playerCount !== 4) return false;
  if (config.takeoffRule !== 'fiveOrSix' && config.takeoffRule !== 'sixOnly') return false;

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

  const match = new LudoMatch({
    playerCount: config.playerCount,
    takeoffRule: config.takeoffRule,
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

export function saveBoardGameMatch(world: any, snapshot: LudoMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  let checked: LudoMatchSnapshot;
  try {
    checked = validateBoardGameSnapshot(snapshot);
  } catch {
    return false;
  }

  if (
    checked.gameId !== active.gameId ||
    checked.playerCount !== active.snapshot.playerCount ||
    checked.takeoffRule !== active.snapshot.takeoffRule ||
    checked.phase === 'match_end'
  ) {
    return false;
  }

  world.boardGame = {
    activeMatch: {
      gameId: checked.gameId,
      snapshot: checked,
    },
  };
  return true;
}

export function completeBoardGameMatch(world: any, snapshot: LudoMatchSnapshot): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  let checked: LudoMatchSnapshot;
  try {
    checked = validateBoardGameSnapshot(snapshot);
  } catch {
    return false;
  }

  if (
    checked.phase !== 'match_end' ||
    checked.winnerSeat === null ||
    checked.rankings === null ||
    checked.gameId !== active.gameId ||
    checked.playerCount !== active.snapshot.playerCount ||
    checked.takeoffRule !== active.snapshot.takeoffRule
  ) {
    return false;
  }

  delete world.boardGame;
  return true;
}

export function abandonBoardGameMatch(world: any): boolean {
  if (!world || typeof world !== 'object') return false;
  const active = boardGameActiveMatch(world);
  if (!active) return false;

  delete world.boardGame;
  return true;
}

export function resetBoardGameRun(world: any): void {
  if (!world || typeof world !== 'object') return;
  delete world.boardGame;
}
