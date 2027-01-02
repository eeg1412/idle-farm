import {
  REVERSI_CELLS,
  REVERSI_CORNERS,
  canPlaceReversi,
  computeReversiLegalMoves,
  otherReversiDisc,
} from './reversi-engine.ts';
import type {
  LudoStyle,
  ReversiDifficulty,
  ReversiDisc,
  ReversiMatchSnapshot,
  ReversiMove,
} from './types.ts';

type DifficultySpec = {
  /** Plies searched before the endgame. */
  readonly depth: number;
  /** Play the position out to the end when empty cells are at or below this count (0 disables). */
  readonly endgameEmpties: number;
  /** Chance to settle for the 2nd-best move (and for tier 1, sometimes 3rd-best). */
  readonly slipChance: number;
  /** Chance to pick the 3rd-best move when at least 3 legal moves exist. */
  readonly thirdSlipChance: number;
};

/** Fixed steady skill used when the human player turns on auto-play. */
export const REVERSI_AUTOPLAY_DIFFICULTY: ReversiDifficulty = 3;

export const REVERSI_DIFFICULTY_SPECS: Readonly<Record<ReversiDifficulty, DifficultySpec>> = Object.freeze({
  1: Object.freeze({ depth: 1, endgameEmpties: 0, slipChance: 0.45, thirdSlipChance: 0.2 }),
  2: Object.freeze({ depth: 2, endgameEmpties: 0, slipChance: 0.18, thirdSlipChance: 0 }),
  3: Object.freeze({ depth: 3, endgameEmpties: 6, slipChance: 0, thirdSlipChance: 0 }),
  4: Object.freeze({ depth: 4, endgameEmpties: 10, slipChance: 0, thirdSlipChance: 0 }),
});

export type ReversiSearch = {
  /** Examines about `nodeBudget` more positions. Returns the chosen cell once known, otherwise null. */
  step(nodeBudget: number): number | null;
};

type Weights = {
  readonly discs: number;
  readonly mobility: number;
  readonly corner: number;
  readonly stable: number;
};

const STYLE_WEIGHTS: Readonly<Record<LudoStyle, Weights>> = Object.freeze({
  aggressive: { discs: 8, mobility: 3, corner: 80, stable: 6 },
  cautious: { discs: 0, mobility: 5, corner: 140, stable: 24 },
  balanced: { discs: 1, mobility: 12, corner: 100, stable: 10 },
});

// A finished game outranks every estimate, and a wider margin a narrower one.
const FINISHED = 1_000_000;
// No line is longer than the board has cells, so this depth only ends in finished games.
const PLAY_OUT = REVERSI_CELLS;
// Sorting by the number of replies costs more than it saves this close to the end.
const SORT_BY_REPLIES_FROM = 5;

// Corners are weighed separately. The cells next to a corner are bad only while that corner is empty.
const CELL_VALUES: readonly number[] = Object.freeze([
  0, -25, 10, 6, 6, 10, -25, 0,
  -25, -50, -3, -3, -3, -3, -50, -25,
  10, -3, 2, 1, 1, 2, -3, 10,
  6, -3, 1, 0, 0, 1, -3, 6,
  6, -3, 1, 0, 0, 1, -3, 6,
  10, -3, 2, 1, 1, 2, -3, 10,
  -25, -50, -3, -3, -3, -3, -50, -25,
  0, -25, 10, 6, 6, 10, -25, 0,
]);

const CORNER_OF_CELL: ReadonlyMap<number, number> = new Map([
  [1, 0], [8, 0], [9, 0],
  [6, 7], [14, 7], [15, 7],
  [48, 56], [49, 56], [57, 56],
  [54, 63], [55, 63], [62, 63],
]);

// From each corner along its two edges, up to the corner at the far end.
const EDGE_STEPS: readonly (readonly [corner: number, step: number])[] = [
  [0, 1], [0, 8], [7, -1], [7, 8], [56, 1], [56, -8], [63, -1], [63, -8],
];

type Frame = {
  /** The disc to play here. */
  readonly disc: ReversiDisc;
  readonly depth: number;
  readonly moves: readonly ReversiMove[];
  /** Whether the seat that was due to move here had to pass, so the result belongs to the other disc. */
  readonly passed: boolean;
  alpha: number;
  readonly beta: number;
  best: number;
  next: number;
};

function nextUint32(state: number): number {
  let t = (state + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

function movePriority(cell: number): number {
  return REVERSI_CORNERS.includes(cell) ? 1_000 : CELL_VALUES[cell];
}

function countMoves(board: ArrayLike<number>, disc: ReversiDisc): number {
  let count = 0;
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (canPlaceReversi(board, cell, disc)) count += 1;
  }
  return count;
}

/** Edge discs joined to a corner of the same colour can never be turned over. */
function stableEdgeDiscs(board: ArrayLike<number>, disc: ReversiDisc): number {
  let count = 0;
  for (const [corner, step] of EDGE_STEPS) {
    if (board[corner] !== disc) continue;
    for (let index = 1; index < 7 && board[corner + index * step] === disc; index += 1) count += 1;
  }
  return count;
}

function finishedScore(board: ArrayLike<number>, disc: ReversiDisc): number {
  let margin = 0;
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (board[cell] !== 0) margin += board[cell] === disc ? 1 : -1;
  }
  return margin === 0 ? 0 : margin + (margin > 0 ? FINISHED : -FINISHED);
}

/** How good the position is for `disc`; the same value with the opposite sign for the other disc. */
function evaluate(board: ArrayLike<number>, disc: ReversiDisc, weights: Weights): number {
  const other = otherReversiDisc(disc);
  const mine = countMoves(board, disc);
  const theirs = countMoves(board, other);
  if (mine === 0 && theirs === 0) return finishedScore(board, disc);

  let discs = 0;
  let cells = 0;
  let corners = 0;
  for (let cell = 0; cell < REVERSI_CELLS; cell += 1) {
    if (board[cell] === 0) continue;
    const sign = board[cell] === disc ? 1 : -1;
    discs += sign;
    const corner = CORNER_OF_CELL.get(cell);
    if (corner === undefined || board[corner] === 0) cells += sign * CELL_VALUES[cell];
  }
  for (const corner of REVERSI_CORNERS) {
    if (board[corner] !== 0) corners += board[corner] === disc ? 1 : -1;
  }
  return cells
    + discs * weights.discs
    + (mine - theirs) * weights.mobility
    + corners * weights.corner
    + (stableEdgeDiscs(board, disc) - stableEdgeDiscs(board, other)) * weights.stable;
}

/**
 * Chooses a cell for the seat whose turn it is. The search keeps its own stack between calls, so the work
 * can be spread over frames and the result does not depend on how it was split.
 */
export function createReversiSearch(snapshot: ReversiMatchSnapshot): ReversiSearch {
  if (snapshot.phase !== 'awaiting_move') {
    throw new Error(`Cannot search Reversi moves during phase: ${snapshot.phase}`);
  }
  if (snapshot.legalMoves.length === 0) {
    throw new Error('Cannot search Reversi moves: the seat has to pass');
  }

  const seat = snapshot.seats[snapshot.turnSeat];
  const difficulty: ReversiDifficulty = seat.isHuman ? REVERSI_AUTOPLAY_DIFFICULTY : snapshot.difficulty;
  const spec = REVERSI_DIFFICULTY_SPECS[difficulty];
  const weights = STYLE_WEIGHTS[seat.isHuman ? 'balanced' : (seat.profile?.style ?? 'balanced')];
  const board: number[] = snapshot.board.slice();
  const canSlip = spec.slipChance > 0;
  const empties = board.filter((cell) => cell === 0).length;
  const endgame = spec.endgameEmpties > 0 && empties <= spec.endgameEmpties;

  const stack: Frame[] = [];
  let answer: number | null = null;
  let work = 0;

  function play(move: ReversiMove, disc: ReversiDisc): void {
    board[move.cell] = disc;
    for (const cell of move.flipped) board[cell] = disc;
    work += 1;
  }

  function undo(move: ReversiMove, disc: ReversiDisc): void {
    const other = otherReversiDisc(disc);
    board[move.cell] = 0;
    for (const cell of move.flipped) board[cell] = other;
  }

  // Good moves first cut the most branches. The cell number settles ties, so the order is fixed.
  function sortMoves(moves: readonly ReversiMove[], disc: ReversiDisc, emptyCells: number): ReversiMove[] {
    const byReplies = endgame && emptyCells >= SORT_BY_REPLIES_FROM;
    const ranked = moves.map((move) => {
      let replies = 0;
      if (byReplies) {
        play(move, disc);
        replies = countMoves(board, otherReversiDisc(disc));
        undo(move, disc);
      }
      return { move, replies, priority: movePriority(move.cell) };
    });
    ranked.sort((a, b) => a.replies - b.replies || b.priority - a.priority || a.move.cell - b.move.cell);
    return ranked.map((entry) => entry.move);
  }

  /**
   * Looks at the position where `disc` is due to move. Returns its value for `disc` when it needs no deeper
   * search; otherwise pushes a frame and returns null.
   */
  function enter(disc: ReversiDisc, depth: number, alpha: number, beta: number): number | null {
    if (depth === 0) return evaluate(board, disc, weights);
    let moves = computeReversiLegalMoves(board, disc);
    const passed = moves.length === 0;
    if (passed) {
      moves = computeReversiLegalMoves(board, otherReversiDisc(disc));
      if (moves.length === 0) return finishedScore(board, disc);
    }
    const mover = passed ? otherReversiDisc(disc) : disc;
    const emptyCells = endgame ? board.reduce((sum, cell) => sum + (cell === 0 ? 1 : 0), 0) : 0;
    stack.push({
      disc: mover,
      depth,
      moves: moves.length > 1 ? sortMoves(moves, mover, emptyCells) : moves,
      passed,
      alpha: passed ? -beta : alpha,
      beta: passed ? -alpha : beta,
      best: -Infinity,
      next: 0,
    });
    return null;
  }

  // Exact for tiers with `canSlip`, whose root never raises alpha so every root move gets its true score.
  const rootValues: number[] = [];
  let rootBest = -1;

  function settle(value: number): void {
    const frame = stack[stack.length - 1];
    const index = frame.next - 1;
    undo(frame.moves[index], frame.disc);
    if (stack.length === 1) rootValues.push(value);
    if (value > frame.best) {
      frame.best = value;
      if (stack.length === 1) rootBest = index;
    }
    if (value > frame.alpha && !(canSlip && stack.length === 1)) frame.alpha = value;
  }

  function choose(moves: readonly ReversiMove[]): number {
    if (!canSlip) return moves[rootBest].cell;
    const order = moves.map((_, index) => index).sort((a, b) => rootValues[b] - rootValues[a] || a - b);
    // Each turn needs its own roll although Reversi never advances the match's random state.
    const roll = nextUint32((snapshot.rngState + Math.imul(snapshot.turnNumber, 0x9e3779b1)) >>> 0) / 0x100000000;
    if (order.length >= 3 && roll < spec.thirdSlipChance) return moves[order[2]].cell;
    if (roll < spec.slipChance) return moves[order[1]].cell;
    return moves[order[0]].cell;
  }

  if (snapshot.legalMoves.length === 1) {
    answer = snapshot.legalMoves[0].cell;
  } else {
    enter(seat.disc, endgame ? PLAY_OUT : spec.depth, -Infinity, Infinity);
  }

  return {
    step(nodeBudget) {
      const limit = work + Math.max(1, nodeBudget);
      while (answer === null && work < limit) {
        const frame = stack[stack.length - 1];
        if (frame.next < frame.moves.length && frame.alpha < frame.beta) {
          const move = frame.moves[frame.next];
          frame.next += 1;
          play(move, frame.disc);
          const value = enter(otherReversiDisc(frame.disc), frame.depth - 1, -frame.beta, -frame.alpha);
          if (value !== null) settle(-value);
          continue;
        }
        if (stack.length === 1) {
          answer = choose(frame.moves);
          break;
        }
        stack.pop();
        // `best` is the value for the disc that moved here, which after a pass is the disc that moved above.
        settle(frame.passed ? frame.best : -frame.best);
      }
      return answer;
    },
  };
}
