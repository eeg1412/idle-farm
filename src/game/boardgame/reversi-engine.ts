import { cloneTally, countReversiEvent, emptyReversiTally } from '../entertainment-stats.ts';
import type { ReversiTally } from '../entertainment-stats.ts';
import { getReversiDifficulty } from './characters.ts';
import type {
  LudoCharacterProfile,
  LudoExpression,
  ReversiCell,
  ReversiDifficulty,
  ReversiDisc,
  ReversiEvent,
  ReversiFirstMove,
  ReversiMatchConfig,
  ReversiMatchSnapshot,
  ReversiMove,
  ReversiPhase,
  ReversiRankingEntry,
  ReversiSeatState,
  ReversiSpeechEvent,
} from './types.ts';

export const REVERSI_SIZE = 8;
export const REVERSI_CELLS = REVERSI_SIZE * REVERSI_SIZE;
export const REVERSI_START_DISCS = 4;
export const REVERSI_CORNERS: readonly number[] = Object.freeze([0, 7, 56, 63]);

/** Discs turned over in one placement for the `bigFlip` and `flipped` lines. */
export const REVERSI_BIG_FLIP = 7;
/** Disc difference for the `leading` and `behind` lines. */
export const REVERSI_LEAD_MARGIN = 12;
/** Discs on the board before those two lines may be said; earlier counts say little about the game. */
export const REVERSI_LEAD_MIN_DISCS = 24;

const HUMAN_SEAT = 0;
const AI_SEAT = 1;

// For every cell the cells in each of the eight directions, nearest first. Directions with fewer than two
// cells cannot turn a disc over and are left out.
const RAYS: readonly (readonly (readonly number[])[])[] = Array.from({ length: REVERSI_CELLS }, (_, cell) => {
  const rays: number[][] = [];
  for (let rowStep = -1; rowStep <= 1; rowStep += 1) {
    for (let colStep = -1; colStep <= 1; colStep += 1) {
      if (rowStep === 0 && colStep === 0) continue;
      const ray: number[] = [];
      let row = Math.floor(cell / REVERSI_SIZE) + rowStep;
      let col = (cell % REVERSI_SIZE) + colStep;
      while (row >= 0 && row < REVERSI_SIZE && col >= 0 && col < REVERSI_SIZE) {
        ray.push(row * REVERSI_SIZE + col);
        row += rowStep;
        col += colStep;
      }
      if (ray.length >= 2) rays.push(ray);
    }
  }
  return rays;
});

function normalizeSeed(seed: number): number {
  const s = Math.floor(seed) >>> 0;
  return s === 0 ? 0x6d2b79f5 : s;
}

export function otherReversiDisc(disc: ReversiDisc): ReversiDisc {
  return disc === 1 ? 2 : 1;
}

export function createReversiBoard(): ReversiCell[] {
  const board = new Array<ReversiCell>(REVERSI_CELLS).fill(0);
  board[27] = 2; // d4
  board[36] = 2; // e5
  board[28] = 1; // e4
  board[35] = 1; // d5
  return board;
}

/** How many discs at the start of `ray` a disc of colour `disc` would turn over. */
function capturedOnRay(board: ArrayLike<number>, ray: readonly number[], disc: ReversiDisc): number {
  const other = otherReversiDisc(disc);
  let count = 0;
  while (count < ray.length && board[ray[count]] === other) count += 1;
  return count > 0 && count < ray.length && board[ray[count]] === disc ? count : 0;
}

export function canPlaceReversi(board: ArrayLike<number>, cell: number, disc: ReversiDisc): boolean {
  if (board[cell] !== 0) return false;
  for (const ray of RAYS[cell]) {
    if (capturedOnRay(board, ray, disc) > 0) return true;
  }
  return false;
}

/** The discs a placement turns over, nearest first; empty when the placement is not allowed. */
export function reversiFlips(board: ArrayLike<number>, cell: number, disc: ReversiDisc): number[] {
  if (board[cell] !== 0) return [];
  const flipped: number[] = [];
  const counts = RAYS[cell].map((ray) => capturedOnRay(board, ray, disc));
  const longest = Math.max(...counts);
  for (let step = 0; step < longest; step += 1) {
    RAYS[cell].forEach((ray, index) => {
      if (step < counts[index]) flipped.push(ray[step]);
    });
  }
  return flipped;
}

export function computeReversiLegalMoves(board: ArrayLike<number>, disc: ReversiDisc): ReversiMove[] {
  const moves: ReversiMove[] = [];
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (!canPlaceReversi(board, cell, disc)) continue;
    moves.push({ cell, flipped: reversiFlips(board, cell, disc) });
  }
  return moves;
}

export function hasReversiMove(board: ArrayLike<number>, disc: ReversiDisc): boolean {
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (canPlaceReversi(board, cell, disc)) return true;
  }
  return false;
}

export function countReversiDiscs(board: ArrayLike<number>, disc: ReversiDisc): number {
  let count = 0;
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (board[cell] === disc) count += 1;
  }
  return count;
}

/** The disc a seat plays. Black always starts. */
export function reversiSeatDisc(firstMove: ReversiFirstMove, seat: number): ReversiDisc {
  return (seat === HUMAN_SEAT) === (firstMove === 'playerFirst') ? 1 : 2;
}

function cloneProfile(profile: LudoCharacterProfile): LudoCharacterProfile {
  return {
    role: profile.role,
    gender: profile.gender,
    style: profile.style,
  };
}

function cloneMove(move: ReversiMove): ReversiMove {
  return { cell: move.cell, flipped: move.flipped.slice() };
}

function cloneEvent(event: ReversiEvent): ReversiEvent {
  return {
    seq: event.seq,
    kind: event.kind,
    seat: event.seat,
    ...(event.cell !== undefined ? { cell: event.cell } : {}),
    ...(event.flipped !== undefined ? { flipped: event.flipped.slice() } : {}),
    ...(event.speechSeat !== undefined ? { speechSeat: event.speechSeat } : {}),
    ...(event.speechEvent !== undefined ? { speechEvent: event.speechEvent } : {}),
    ...(event.expression !== undefined ? { expression: event.expression } : {}),
  };
}

function cloneSeat(seat: ReversiSeatState): ReversiSeatState {
  return {
    seat: seat.seat,
    disc: seat.disc,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    discCount: seat.discCount,
    saidLeading: seat.saidLeading,
    saidBehind: seat.saidBehind,
  };
}

function cloneRanking(entry: ReversiRankingEntry): ReversiRankingEntry {
  return {
    rank: entry.rank,
    seat: entry.seat,
    disc: entry.disc,
    isHuman: entry.isHuman,
    ...(entry.profile !== undefined ? { profile: cloneProfile(entry.profile) } : {}),
    discCount: entry.discCount,
  };
}

export function computeReversiRankings(seats: readonly ReversiSeatState[]): ReversiRankingEntry[] {
  const best = Math.max(...seats.map((seat) => seat.discCount));
  return seats
    .map((seat) => ({
      rank: seat.discCount === best ? 1 : 2,
      seat: seat.seat,
      disc: seat.disc,
      isHuman: seat.isHuman,
      ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
      discCount: seat.discCount,
    }))
    .sort((a, b) => a.rank - b.rank || a.seat - b.seat);
}

type Speech = { speechSeat: number; speechEvent: ReversiSpeechEvent; expression: LudoExpression };

export class ReversiMatch {
  private readonly gameId = 'reversi' as const;
  private readonly playerCount = 2 as const;
  private readonly firstMove: ReversiFirstMove;
  private difficulty: ReversiDifficulty;
  private phase: ReversiPhase;
  private turnSeat: number;
  private turnNumber: number;
  private board: ReversiCell[];
  private seats: ReversiSeatState[];
  private legalMoves: ReversiMove[];
  private lastEvent: ReversiEvent | null;
  private winnerSeat: number | null;
  private isDraw: boolean;
  private rankings: ReversiRankingEntry[] | null;
  private rngState: number;
  private eventSeq: number;
  private tally: ReversiTally | undefined = emptyReversiTally();

  constructor(config: ReversiMatchConfig) {
    if (config.gameId !== 'reversi') {
      throw new Error(`Invalid Reversi gameId: ${String(config.gameId)}`);
    }
    if (config.playerCount !== 2) {
      throw new Error(`Invalid Reversi playerCount: ${String(config.playerCount)}`);
    }
    if (config.firstMove !== 'playerFirst' && config.firstMove !== 'opponentFirst') {
      throw new Error(`Invalid Reversi firstMove: ${String(config.firstMove)}`);
    }
    if (!Array.isArray(config.opponents) || config.opponents.length !== 1) {
      throw new Error('Expected 1 opponent for Reversi');
    }

    this.firstMove = config.firstMove;
    this.difficulty = getReversiDifficulty(config.opponents[0].role, config.opponents[0].gender);
    this.phase = 'awaiting_move';
    this.turnSeat = config.firstMove === 'playerFirst' ? HUMAN_SEAT : AI_SEAT;
    this.turnNumber = 1;
    this.board = createReversiBoard();
    this.winnerSeat = null;
    this.isDraw = false;
    this.rankings = null;
    this.rngState = normalizeSeed(config.seed ?? 1);
    this.eventSeq = 0;

    this.seats = [HUMAN_SEAT, AI_SEAT].map((seat) => ({
      seat,
      disc: reversiSeatDisc(config.firstMove, seat),
      isHuman: seat === HUMAN_SEAT,
      ...(seat !== HUMAN_SEAT ? { profile: cloneProfile(config.opponents[0]) } : {}),
      discCount: 2,
      saidLeading: false,
      saidBehind: false,
    }));
    this.legalMoves = computeReversiLegalMoves(this.board, this.seats[this.turnSeat].disc);

    this.lastEvent = this.emitEvent({
      kind: 'match_start',
      seat: this.turnSeat,
      speechSeat: AI_SEAT,
      speechEvent: 'greet',
      expression: 'smile',
    });
  }

  static fromSnapshot(snapshot: ReversiMatchSnapshot): ReversiMatch {
    const profile = snapshot.seats[AI_SEAT]?.profile;
    if (!profile) throw new Error(`Missing AI profile for seat ${AI_SEAT}`);

    const match = new ReversiMatch({
      gameId: 'reversi',
      playerCount: 2,
      firstMove: snapshot.firstMove,
      opponents: [profile],
      seed: snapshot.rngState,
    });

    match.difficulty = snapshot.difficulty;
    match.phase = snapshot.phase;
    match.turnSeat = snapshot.turnSeat;
    match.turnNumber = snapshot.turnNumber;
    match.board = snapshot.board.slice();
    match.seats = snapshot.seats.map(cloneSeat);
    match.legalMoves = snapshot.legalMoves.map(cloneMove);
    match.lastEvent = snapshot.lastEvent ? cloneEvent(snapshot.lastEvent) : null;
    match.winnerSeat = snapshot.winnerSeat;
    match.isDraw = snapshot.isDraw;
    match.rankings = snapshot.rankings ? snapshot.rankings.map(cloneRanking) : null;
    match.rngState = snapshot.rngState >>> 0;
    match.eventSeq = snapshot.eventSeq;
    match.tally = snapshot.tally && cloneTally(snapshot.tally);
    return match;
  }

  getSnapshot(): ReversiMatchSnapshot {
    return {
      gameId: this.gameId,
      playerCount: this.playerCount,
      firstMove: this.firstMove,
      difficulty: this.difficulty,
      phase: this.phase,
      turnSeat: this.turnSeat,
      turnNumber: this.turnNumber,
      board: this.board.slice(),
      seats: this.seats.map(cloneSeat),
      legalMoves: this.legalMoves.map(cloneMove),
      lastEvent: this.lastEvent ? cloneEvent(this.lastEvent) : null,
      winnerSeat: this.winnerSeat,
      isDraw: this.isDraw,
      rankings: this.rankings ? this.rankings.map(cloneRanking) : null,
      rngState: this.rngState,
      eventSeq: this.eventSeq,
      ...(this.tally && { tally: cloneTally(this.tally) }),
    };
  }

  place(cell: number): ReversiEvent {
    if (this.phase !== 'awaiting_move') {
      throw new Error(`Cannot place a disc during phase: ${this.phase}`);
    }
    const move = this.legalMoves.find((entry) => entry.cell === cell);
    if (!move) throw new Error(`Illegal Reversi cell: ${String(cell)}`);

    const actor = this.seats[this.turnSeat];
    const opponent = this.seats[1 - this.turnSeat];
    this.board[cell] = actor.disc;
    for (const target of move.flipped) this.board[target] = actor.disc;
    actor.discCount += 1 + move.flipped.length;
    opponent.discCount -= move.flipped.length;

    const replies = computeReversiLegalMoves(this.board, opponent.disc);
    const ended = replies.length === 0 && !hasReversiMove(this.board, actor.disc);
    if (ended) {
      this.phase = 'match_end';
      this.legalMoves = [];
      this.rankings = computeReversiRankings(this.seats);
      this.isDraw = actor.discCount === opponent.discCount;
      this.winnerSeat = this.isDraw ? null : this.rankings[0].seat;
    } else {
      this.turnSeat = opponent.seat;
      this.turnNumber += 1;
      this.legalMoves = replies;
    }

    const event = this.emitEvent({
      kind: ended ? 'match_end' : 'place',
      seat: actor.seat,
      cell,
      flipped: move.flipped.slice(),
      ...((ended ? this.endSpeech() : this.placeSpeech(actor.seat, move)) ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  /** Hands the turn over when the seat has no legal cell. The other seat can always move then. */
  pass(): ReversiEvent {
    if (this.phase !== 'awaiting_move') {
      throw new Error(`Cannot pass during phase: ${this.phase}`);
    }
    if (this.legalMoves.length > 0) {
      throw new Error(`Seat ${this.turnSeat} has a legal cell and cannot pass`);
    }

    const actor = this.seats[this.turnSeat];
    this.turnSeat = 1 - this.turnSeat;
    this.turnNumber += 1;
    this.legalMoves = computeReversiLegalMoves(this.board, this.seats[this.turnSeat].disc);

    const event = this.emitEvent({
      kind: 'pass',
      seat: actor.seat,
      ...(!actor.isHuman
        ? { speechSeat: actor.seat, speechEvent: 'pass' as const, expression: 'sad' as const }
        : {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  private endSpeech(): Speech | undefined {
    if (this.winnerSeat !== AI_SEAT) return undefined;
    return { speechSeat: AI_SEAT, speechEvent: 'matchWin', expression: 'happy' };
  }

  private placeSpeech(actingSeat: number, move: ReversiMove): Speech | undefined {
    const big = move.flipped.length >= REVERSI_BIG_FLIP;
    if (actingSeat === AI_SEAT) {
      if (REVERSI_CORNERS.includes(move.cell)) {
        return { speechSeat: AI_SEAT, speechEvent: 'corner', expression: 'happy' };
      }
      if (big) return { speechSeat: AI_SEAT, speechEvent: 'bigFlip', expression: 'happy' };
    } else if (big) {
      return { speechSeat: AI_SEAT, speechEvent: 'flipped', expression: 'angry' };
    }

    const ai = this.seats[AI_SEAT];
    const human = this.seats[HUMAN_SEAT];
    if (ai.discCount + human.discCount < REVERSI_LEAD_MIN_DISCS) return undefined;
    const lead = ai.discCount - human.discCount;
    if (lead >= REVERSI_LEAD_MARGIN && !ai.saidLeading) {
      ai.saidLeading = true;
      return { speechSeat: AI_SEAT, speechEvent: 'leading', expression: 'smile' };
    }
    if (lead <= -REVERSI_LEAD_MARGIN && !ai.saidBehind) {
      ai.saidBehind = true;
      return { speechSeat: AI_SEAT, speechEvent: 'behind', expression: 'sad' };
    }
    return undefined;
  }

  private emitEvent(payload: Omit<ReversiEvent, 'seq'>): ReversiEvent {
    this.eventSeq += 1;
    if (this.tally) countReversiEvent(this.tally, payload);
    return {
      seq: this.eventSeq,
      ...payload,
    };
  }
}

export function createReversiMatch(config: ReversiMatchConfig): ReversiMatch {
  return new ReversiMatch(config);
}
