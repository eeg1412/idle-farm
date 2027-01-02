import { readReversiTally } from '../entertainment-stats.ts';
import {
  REVERSI_CELLS,
  REVERSI_START_DISCS,
  ReversiMatch,
  computeReversiLegalMoves,
  computeReversiRankings,
  countReversiDiscs,
  hasReversiMove,
  otherReversiDisc,
  reversiFlips,
  reversiSeatDisc,
} from './reversi-engine.ts';
import { asBoolean, asExpression, asLudoProfile, asObject, asSafeInt, assertValid } from './save.ts';
import type {
  LudoCharacterProfile,
  LudoExpression,
  ReversiCell,
  ReversiDifficulty,
  ReversiEvent,
  ReversiEventKind,
  ReversiFirstMove,
  ReversiMatchSnapshot,
  ReversiMove,
  ReversiPhase,
  ReversiRankingEntry,
  ReversiSeatState,
  ReversiSpeechEvent,
} from './types.ts';

const VALID_EVENT_KINDS: ReadonlySet<string> = new Set<ReversiEventKind>([
  'match_start',
  'place',
  'pass',
  'match_end',
]);

const VALID_SPEECH_EVENTS: ReadonlySet<string> = new Set<ReversiSpeechEvent>([
  'greet',
  'corner',
  'bigFlip',
  'flipped',
  'pass',
  'leading',
  'behind',
  'matchWin',
]);

function asCells(value: unknown, field: string): number[] {
  assertValid(Array.isArray(value), field);
  return (value as unknown[]).map((cell, idx) => asSafeInt(cell, `${field}.${idx}`, 0, REVERSI_CELLS - 1));
}

function assertSameCells(actual: readonly number[], expected: readonly number[], field: string): void {
  assertValid(
    actual.length === expected.length && actual.every((cell, idx) => cell === expected[idx]),
    field,
  );
}

function asBoard(value: unknown, field: string): ReversiCell[] {
  assertValid(Array.isArray(value) && value.length === REVERSI_CELLS, field);
  const board = (value as unknown[]).map(
    (cell, idx) => asSafeInt(cell, `${field}.${idx}`, 0, 2) as ReversiCell,
  );
  // The four starting discs may change colour but never leave the board.
  for (const cell of [27, 28, 35, 36]) assertValid(board[cell] !== 0, `${field}.${cell}`);
  return board;
}

function asSeat(
  value: unknown,
  expectedSeat: number,
  firstMove: ReversiFirstMove,
  board: readonly ReversiCell[],
  field: string,
): ReversiSeatState {
  const obj = asObject(value, field);
  assertValid(obj.seat === expectedSeat, `${field}.seat`);
  const disc = reversiSeatDisc(firstMove, expectedSeat);
  assertValid(obj.disc === disc, `${field}.disc`);

  const isHuman = expectedSeat === 0;
  assertValid(obj.isHuman === isHuman, `${field}.isHuman`);

  let profile: LudoCharacterProfile | undefined;
  if (isHuman) {
    assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${field}.profile`);
  } else {
    profile = asLudoProfile(obj.profile, `${field}.profile`);
  }

  const discCount = asSafeInt(obj.discCount, `${field}.discCount`, 0, REVERSI_CELLS);
  assertValid(discCount === countReversiDiscs(board, disc), `${field}.discCount`);

  return {
    seat: expectedSeat,
    disc,
    isHuman,
    ...(profile !== undefined ? { profile } : {}),
    discCount,
    saidLeading: asBoolean(obj.saidLeading, `${field}.saidLeading`),
    saidBehind: asBoolean(obj.saidBehind, `${field}.saidBehind`),
  };
}

/** The last event has to explain the board: undoing its placement must allow exactly that placement. */
function asEvent(
  value: unknown,
  seats: readonly ReversiSeatState[],
  board: readonly ReversiCell[],
  field: string,
): ReversiEvent {
  const obj = asObject(value, field);
  const seq = asSafeInt(obj.seq, `${field}.seq`, 0);
  assertValid(typeof obj.kind === 'string' && VALID_EVENT_KINDS.has(obj.kind), `${field}.kind`);
  const kind = obj.kind as ReversiEventKind;
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, 1);

  let cell: number | undefined;
  let flipped: number[] | undefined;
  if (kind === 'place' || kind === 'match_end') {
    cell = asSafeInt(obj.cell, `${field}.cell`, 0, REVERSI_CELLS - 1);
    flipped = asCells(obj.flipped, `${field}.flipped`);
    const { disc } = seats[seat];
    assertValid(board[cell] === disc, `${field}.cell`);
    const before = board.slice();
    before[cell] = 0;
    for (const target of flipped) {
      assertValid(board[target] === disc, `${field}.flipped`);
      before[target] = otherReversiDisc(disc);
    }
    assertValid(flipped.length > 0, `${field}.flipped`);
    assertSameCells(flipped, reversiFlips(before, cell, disc), `${field}.flipped`);
  } else {
    assertValid(obj.cell === undefined, `${field}.cell`);
    assertValid(obj.flipped === undefined, `${field}.flipped`);
  }

  let speechSeat: number | undefined;
  if (obj.speechSeat !== undefined) {
    speechSeat = asSafeInt(obj.speechSeat, `${field}.speechSeat`, 0, 1);
  }

  let speechEvent: ReversiSpeechEvent | undefined;
  if (obj.speechEvent !== undefined) {
    assertValid(
      typeof obj.speechEvent === 'string' && VALID_SPEECH_EVENTS.has(obj.speechEvent),
      `${field}.speechEvent`,
    );
    speechEvent = obj.speechEvent as ReversiSpeechEvent;
  }

  let expression: LudoExpression | undefined;
  if (obj.expression !== undefined) expression = asExpression(obj.expression, `${field}.expression`);

  return {
    seq,
    kind,
    seat,
    ...(cell !== undefined ? { cell } : {}),
    ...(flipped !== undefined ? { flipped } : {}),
    ...(speechSeat !== undefined ? { speechSeat } : {}),
    ...(speechEvent !== undefined ? { speechEvent } : {}),
    ...(expression !== undefined ? { expression } : {}),
  };
}

function asRankings(
  value: unknown,
  seats: readonly ReversiSeatState[],
  field: string,
): ReversiRankingEntry[] {
  const expected = computeReversiRankings(seats);
  assertValid(Array.isArray(value) && value.length === expected.length, field);
  return expected.map((entry, idx) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject((value as unknown[])[idx], itemField);
    for (const key of ['rank', 'seat', 'disc', 'isHuman', 'discCount'] as const) {
      assertValid(obj[key] === entry[key], `${itemField}.${key}`);
    }
    if (entry.isHuman) {
      assertValid(!Object.hasOwn(obj, 'profile') || obj.profile === undefined, `${itemField}.profile`);
    } else {
      asLudoProfile(obj.profile, `${itemField}.profile`);
    }
    return entry;
  });
}

function asLegalMoves(value: unknown, expected: readonly ReversiMove[], field: string): ReversiMove[] {
  assertValid(Array.isArray(value) && value.length === expected.length, field);
  return expected.map((move, idx) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject((value as unknown[])[idx], itemField);
    assertValid(obj.cell === move.cell, `${itemField}.cell`);
    assertSameCells(asCells(obj.flipped, `${itemField}.flipped`), move.flipped, `${itemField}.flipped`);
    return move;
  });
}

export function validateReversiSnapshot(obj: Record<string, any>): ReversiMatchSnapshot {
  assertValid(obj.gameId === 'reversi', 'snapshot.gameId');
  assertValid(obj.playerCount === 2, 'snapshot.playerCount');

  assertValid(
    obj.firstMove === 'playerFirst' || obj.firstMove === 'opponentFirst',
    'snapshot.firstMove',
  );
  const firstMove: ReversiFirstMove = obj.firstMove;
  const difficulty = asSafeInt(obj.difficulty, 'snapshot.difficulty', 1, 4) as ReversiDifficulty;
  assertValid(obj.phase === 'awaiting_move' || obj.phase === 'match_end', 'snapshot.phase');
  const phase: ReversiPhase = obj.phase;
  const ended = phase === 'match_end';

  const board = asBoard(obj.board, 'snapshot.board');
  assertValid(Array.isArray(obj.seats) && obj.seats.length === 2, 'snapshot.seats');
  const seats: ReversiSeatState[] = obj.seats.map((seat: unknown, idx: number) =>
    asSeat(seat, idx, firstMove, board, `snapshot.seats.${idx}`),
  );

  const turnSeat = asSafeInt(obj.turnSeat, 'snapshot.turnSeat', 0, 1);
  const turnNumber = asSafeInt(obj.turnNumber, 'snapshot.turnNumber', 1);
  // Every turn is a placement or a pass, a pass always follows a placement, and black takes the odd turns.
  // The turn number stays on the last placement when the match ends.
  const placements = seats[0].discCount + seats[1].discCount - REVERSI_START_DISCS;
  const turnsTaken = ended ? turnNumber : turnNumber - 1;
  assertValid(turnsTaken >= placements && turnsTaken <= placements * 2, 'snapshot.turnNumber');
  assertValid(seats[turnSeat].disc === (turnNumber % 2 === 1 ? 1 : 2), 'snapshot.turnSeat');

  const { disc } = seats[turnSeat];
  const available = computeReversiLegalMoves(board, disc);
  const opponentCanMove = hasReversiMove(board, otherReversiDisc(disc));
  assertValid(ended === (available.length === 0 && !opponentCanMove), 'snapshot.phase');
  const legalMoves = asLegalMoves(obj.legalMoves, ended ? [] : available, 'snapshot.legalMoves');

  const lastEvent =
    obj.lastEvent === null ? null : asEvent(obj.lastEvent, seats, board, 'snapshot.lastEvent');

  const isDraw = asBoolean(obj.isDraw, 'snapshot.isDraw');
  let winnerSeat: number | null = null;
  let rankings: ReversiRankingEntry[] | null = null;
  if (ended) {
    assertValid(isDraw === (seats[0].discCount === seats[1].discCount), 'snapshot.isDraw');
    rankings = asRankings(obj.rankings, seats, 'snapshot.rankings');
    winnerSeat = isDraw ? null : rankings[0].seat;
    assertValid(obj.winnerSeat === winnerSeat, 'snapshot.winnerSeat');
  } else {
    assertValid(!isDraw, 'snapshot.isDraw');
    assertValid(obj.winnerSeat === null, 'snapshot.winnerSeat');
    assertValid(obj.rankings === null, 'snapshot.rankings');
  }

  const rngState = asSafeInt(obj.rngState, 'snapshot.rngState', 0, 0xffffffff);
  const eventSeq = asSafeInt(obj.eventSeq, 'snapshot.eventSeq', 0);

  const copy: ReversiMatchSnapshot = {
    gameId: 'reversi',
    playerCount: 2,
    firstMove,
    difficulty,
    phase,
    turnSeat,
    turnNumber,
    board,
    seats,
    legalMoves,
    lastEvent,
    winnerSeat,
    isDraw,
    rankings,
    rngState,
    eventSeq,
    ...(obj.tally !== undefined && { tally: readReversiTally(obj.tally, 'snapshot.tally') }),
  };

  // Confirm full round-trip restoration succeeds cleanly.
  ReversiMatch.fromSnapshot(copy);
  return copy;
}
