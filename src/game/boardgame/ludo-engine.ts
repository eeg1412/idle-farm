import {
  LUDO_COLORS,
  LUDO_JUMP_DELTA,
  LUDO_PIECES_PER_SEAT,
  LUDO_SHORTCUT_FROM_STEP,
  LUDO_SHORTCUT_TO_STEP,
  LUDO_STEP_FINISH,
  LUDO_STEP_HANGAR,
  LUDO_STEP_HOME_CROSS,
  LUDO_STEP_HOME_START,
  LUDO_STEP_LAUNCH,
  LUDO_STEP_OUTER_MAX,
  LUDO_STEP_OUTER_MIN,
  isOwnColorJumpStep,
  oppositeColorIndex,
  outerTileIndex,
} from './ludo-board.ts';
import { pickAiMove } from './ludo-ai.ts';
import { cloneTally, countLudoEvent, emptyLudoTally } from '../entertainment-stats.ts';
import type { LudoTally } from '../entertainment-stats.ts';
import type {
  BoardGameId,
  LudoBumpedTarget,
  LudoCharacterProfile,
  LudoColorIndex,
  LudoEvent,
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
  LudoTakeoffRule,
} from './types.ts';

function normalizeSeed(seed: number): number {
  const s = Math.floor(seed) >>> 0;
  return s === 0 ? 0x6d2b79f5 : s;
}

function nextUint32(state: number): [number, number] {
  const nextState = (state + 0x6d2b79f5) >>> 0;
  let t = nextState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = (t ^ (t >>> 14)) >>> 0;
  return [value, nextState];
}

function cloneProfile(profile: LudoCharacterProfile): LudoCharacterProfile {
  return {
    role: profile.role,
    gender: profile.gender,
    style: profile.style,
  };
}

function cloneMovePreview(move: LudoMovePreview): LudoMovePreview {
  return {
    pieceId: move.pieceId,
    fromStep: move.fromStep,
    walkPath: move.walkPath.slice(),
    ...(move.jumpToStep !== undefined ? { jumpToStep: move.jumpToStep } : {}),
    ...(move.shortcutToStep !== undefined ? { shortcutToStep: move.shortcutToStep } : {}),
    finalStep: move.finalStep,
    isTakeoff: move.isTakeoff,
    isArrival: move.isArrival,
    bumpedTargets: move.bumpedTargets.map((b) => ({
      seat: b.seat,
      pieceId: b.pieceId,
      atStep: b.atStep,
      viaShortcut: b.viaShortcut,
    })),
    grantsBonusRoll: move.grantsBonusRoll,
  };
}

function cloneEvent(event: LudoEvent): LudoEvent {
  return {
    seq: event.seq,
    kind: event.kind,
    seat: event.seat,
    ...(event.dice !== undefined ? { dice: event.dice } : {}),
    ...(event.move !== undefined ? { move: cloneMovePreview(event.move) } : {}),
    ...(event.speechSeat !== undefined ? { speechSeat: event.speechSeat } : {}),
    ...(event.speechEvent !== undefined ? { speechEvent: event.speechEvent } : {}),
    ...(event.expression !== undefined ? { expression: event.expression } : {}),
  };
}

function cloneSeat(seat: LudoSeatState): LudoSeatState {
  return {
    seat: seat.seat,
    color: seat.color,
    colorIndex: seat.colorIndex,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    pieces: seat.pieces.map((p) => ({ id: p.id, step: p.step })),
    arrivedCount: seat.arrivedCount,
  };
}

function cloneRanking(entry: LudoRankingEntry): LudoRankingEntry {
  return {
    rank: entry.rank,
    seat: entry.seat,
    color: entry.color,
    isHuman: entry.isHuman,
    ...(entry.profile !== undefined ? { profile: cloneProfile(entry.profile) } : {}),
    arrivedCount: entry.arrivedCount,
    progressScore: entry.progressScore,
  };
}

export function seatColorIndexFor(playerCount: LudoPlayerCount, seat: number): LudoColorIndex {
  if (playerCount === 4) {
    return seat as LudoColorIndex;
  }
  return seat === 0 ? 0 : 2;
}

export function computeSeatProgressScore(pieces: readonly LudoPieceState[]): number {
  let score = 0;
  for (const p of pieces) {
    if (p.step >= LUDO_STEP_LAUNCH) {
      score += p.step + 1;
    }
  }
  return score;
}

export function computeLudoRankings(seats: readonly LudoSeatState[]): LudoRankingEntry[] {
  const entries = seats.map((seat) => ({
    seat: seat.seat,
    color: seat.color,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    arrivedCount: seat.arrivedCount,
    progressScore: computeSeatProgressScore(seat.pieces),
  }));

  entries.sort((a, b) => {
    if (b.arrivedCount !== a.arrivedCount) return b.arrivedCount - a.arrivedCount;
    if (b.progressScore !== a.progressScore) return b.progressScore - a.progressScore;
    return a.seat - b.seat;
  });

  return entries.map((entry, idx) => ({
    rank: idx + 1,
    ...entry,
  }));
}

export function computeLegalMovesForState(
  seats: readonly LudoSeatState[],
  turnSeat: number,
  dice: number,
  takeoffRule: LudoTakeoffRule,
): LudoMovePreview[] {
  const actingSeat = seats[turnSeat];
  if (!actingSeat) return [];

  const moves: LudoMovePreview[] = [];
  const grantsBonusRoll = dice === 6;

  const collectOuterEnemies = (atStep: number): LudoBumpedTarget[] => {
    const tile = outerTileIndex(actingSeat.colorIndex, atStep);
    const hits: LudoBumpedTarget[] = [];
    for (const other of seats) {
      if (other.seat === turnSeat) continue;
      for (const piece of other.pieces) {
        if (piece.step >= LUDO_STEP_OUTER_MIN && piece.step <= LUDO_STEP_OUTER_MAX) {
          if (outerTileIndex(other.colorIndex, piece.step) === tile) {
            hits.push({
              seat: other.seat,
              pieceId: piece.id,
              atStep,
              viaShortcut: false,
            });
          }
        }
      }
    }
    return hits;
  };

  const collectShortcutCrossEnemies = (): LudoBumpedTarget[] => {
    const oppColor = oppositeColorIndex(actingSeat.colorIndex);
    const hits: LudoBumpedTarget[] = [];
    for (const other of seats) {
      if (other.colorIndex !== oppColor) continue;
      for (const piece of other.pieces) {
        if (piece.step === LUDO_STEP_HOME_CROSS) {
          hits.push({
            seat: other.seat,
            pieceId: piece.id,
            atStep: LUDO_STEP_HOME_CROSS,
            viaShortcut: true,
          });
        }
      }
    }
    return hits;
  };

  for (const piece of actingSeat.pieces) {
    const fromStep = piece.step;

    // Already arrived pieces cannot move.
    if (fromStep === LUDO_STEP_FINISH) continue;

    // 1. In hangar (-1): check takeoff rule.
    if (fromStep === LUDO_STEP_HANGAR) {
      const canTakeoff =
        takeoffRule === 'fiveOrSix' ? dice === 5 || dice === 6 : dice === 6;
      if (!canTakeoff) continue;
      moves.push({
        pieceId: piece.id,
        fromStep: LUDO_STEP_HANGAR,
        walkPath: [LUDO_STEP_LAUNCH],
        finalStep: LUDO_STEP_LAUNCH,
        isTakeoff: true,
        isArrival: false,
        bumpedTargets: [],
        grantsBonusRoll,
      });
      continue;
    }

    // 2. On home stretch (51..55): advance with exact finish or bounce back from 56.
    if (fromStep >= LUDO_STEP_HOME_START) {
      const raw = fromStep + dice;
      const walkPath: number[] = [];
      let finalStep: number;
      if (raw <= LUDO_STEP_FINISH) {
        for (let s = fromStep + 1; s <= raw; s += 1) {
          walkPath.push(s);
        }
        finalStep = raw;
      } else {
        for (let s = fromStep + 1; s <= LUDO_STEP_FINISH; s += 1) {
          walkPath.push(s);
        }
        const overshoot = raw - LUDO_STEP_FINISH;
        finalStep = LUDO_STEP_FINISH - overshoot;
        for (let s = LUDO_STEP_FINISH - 1; s >= finalStep; s -= 1) {
          walkPath.push(s);
        }
      }
      moves.push({
        pieceId: piece.id,
        fromStep,
        walkPath,
        finalStep,
        isTakeoff: false,
        isArrival: finalStep === LUDO_STEP_FINISH,
        bumpedTargets: [],
        grantsBonusRoll,
      });
      continue;
    }

    // 3. On launch pad (0) or outer track (1..50).
    const walkPath: number[] = [];
    for (let k = 1; k <= dice; k += 1) {
      walkPath.push(fromStep + k);
    }
    const landStep = fromStep + dice;

    // Entering own home entrance (50) or home stretch (51..56): no same-color jump.
    if (landStep >= LUDO_STEP_OUTER_MAX) {
      const bumpedTargets =
        landStep === LUDO_STEP_OUTER_MAX ? collectOuterEnemies(LUDO_STEP_OUTER_MAX) : [];
      moves.push({
        pieceId: piece.id,
        fromStep,
        walkPath,
        finalStep: landStep,
        isTakeoff: false,
        isArrival: landStep === LUDO_STEP_FINISH,
        bumpedTargets,
        grantsBonusRoll,
      });
      continue;
    }

    // Outer track 1..49: check same-color jump (step % 4 === 2) & super shortcut (18 -> 30).
    const bumpedTargets: LudoBumpedTarget[] = collectOuterEnemies(landStep);
    let jumpToStep: number | undefined;
    let shortcutToStep: number | undefined;
    let finalStep = landStep;

    if (isOwnColorJumpStep(landStep)) {
      if (landStep === LUDO_SHORTCUT_FROM_STEP) {
        // Direct shortcut: 18 -> 30 (crosses opposite step 53, stops at 30, no follow-up jump).
        shortcutToStep = LUDO_SHORTCUT_TO_STEP;
        bumpedTargets.push(...collectShortcutCrossEnemies());
        bumpedTargets.push(...collectOuterEnemies(LUDO_SHORTCUT_TO_STEP));
        finalStep = LUDO_SHORTCUT_TO_STEP;
      } else {
        // Same-color jump +4.
        jumpToStep = landStep + LUDO_JUMP_DELTA;
        bumpedTargets.push(...collectOuterEnemies(jumpToStep));
        if (jumpToStep === LUDO_SHORTCUT_FROM_STEP) {
          // Chained jump 14 -> 18 -> shortcut 30 (crosses opposite step 53, stops at 30).
          shortcutToStep = LUDO_SHORTCUT_TO_STEP;
          bumpedTargets.push(...collectShortcutCrossEnemies());
          bumpedTargets.push(...collectOuterEnemies(LUDO_SHORTCUT_TO_STEP));
          finalStep = LUDO_SHORTCUT_TO_STEP;
        } else {
          finalStep = jumpToStep;
        }
      }
    }

    moves.push({
      pieceId: piece.id,
      fromStep,
      walkPath,
      ...(jumpToStep !== undefined ? { jumpToStep } : {}),
      ...(shortcutToStep !== undefined ? { shortcutToStep } : {}),
      finalStep,
      isTakeoff: false,
      isArrival: false,
      bumpedTargets,
      grantsBonusRoll,
    });
  }

  return moves;
}

export class LudoMatch {
  private readonly gameId = 'ludo' as const;
  private readonly playerCount: LudoPlayerCount;
  private readonly takeoffRule: LudoTakeoffRule;
  private phase: LudoPhase;
  private turnSeat: number;
  private currentDice: number | null;
  private consecutiveSixes: number;
  private turnNumber: number;
  private seats: LudoSeatState[];
  private legalMoves: LudoMovePreview[];
  private lastEvent: LudoEvent | null;
  private winnerSeat: number | null;
  private rankings: LudoRankingEntry[] | null;
  private rngState: number;
  private eventSeq: number;
  private tally: LudoTally | undefined = emptyLudoTally();

  constructor(config: LudoMatchConfig) {
    if (config.playerCount !== 2 && config.playerCount !== 4) {
      throw new Error(`Invalid Ludo playerCount: ${String(config.playerCount)}`);
    }
    if (config.takeoffRule !== 'fiveOrSix' && config.takeoffRule !== 'sixOnly') {
      throw new Error(`Invalid Ludo takeoffRule: ${String(config.takeoffRule)}`);
    }
    const expectedOpponents = config.playerCount - 1;
    if (!Array.isArray(config.opponents) || config.opponents.length !== expectedOpponents) {
      throw new Error(`Expected ${expectedOpponents} opponents for ${config.playerCount}p Ludo`);
    }

    this.playerCount = config.playerCount;
    this.takeoffRule = config.takeoffRule;
    this.phase = 'awaiting_roll';
    this.turnSeat = 0;
    this.currentDice = null;
    this.consecutiveSixes = 0;
    this.turnNumber = 1;
    this.legalMoves = [];
    this.winnerSeat = null;
    this.rankings = null;
    this.rngState = normalizeSeed(config.seed ?? 1);
    this.eventSeq = 0;

    this.seats = [];
    for (let seatIdx = 0; seatIdx < config.playerCount; seatIdx += 1) {
      const colorIndex = seatColorIndexFor(config.playerCount, seatIdx);
      const isHuman = seatIdx === 0;
      const pieces: LudoPieceState[] = [];
      for (let pieceId = 0; pieceId < LUDO_PIECES_PER_SEAT; pieceId += 1) {
        pieces.push({ id: pieceId, step: LUDO_STEP_HANGAR });
      }
      this.seats.push({
        seat: seatIdx,
        color: LUDO_COLORS[colorIndex],
        colorIndex,
        isHuman,
        ...(!isHuman ? { profile: cloneProfile(config.opponents[seatIdx - 1]) } : {}),
        pieces,
        arrivedCount: 0,
      });
    }

    // Pick a deterministic AI seat to deliver the opening greeting.
    const [greetRoll, nextRng] = nextUint32(this.rngState);
    this.rngState = nextRng;
    const greetSeat = 1 + (greetRoll % (this.playerCount - 1));

    this.lastEvent = this.emitEvent({
      kind: 'match_start',
      seat: 0,
      speechSeat: greetSeat,
      speechEvent: 'greet',
      expression: 'smile',
    });
  }

  static fromSnapshot(snapshot: LudoMatchSnapshot): LudoMatch {
    const opponents: LudoCharacterProfile[] = [];
    for (let i = 1; i < snapshot.seats.length; i += 1) {
      const p = snapshot.seats[i]?.profile;
      if (!p) throw new Error(`Missing AI profile for seat ${i}`);
      opponents.push(cloneProfile(p));
    }

    const match = new LudoMatch({
      playerCount: snapshot.playerCount,
      takeoffRule: snapshot.takeoffRule,
      opponents,
      seed: snapshot.rngState,
    });

    match.phase = snapshot.phase;
    match.turnSeat = snapshot.turnSeat;
    match.currentDice = snapshot.currentDice;
    match.consecutiveSixes = snapshot.consecutiveSixes;
    match.turnNumber = snapshot.turnNumber;
    match.seats = snapshot.seats.map(cloneSeat);
    match.legalMoves =
      snapshot.phase === 'awaiting_move' && snapshot.currentDice !== null
        ? computeLegalMovesForState(
            match.seats,
            match.turnSeat,
            snapshot.currentDice,
            match.takeoffRule,
          )
        : [];
    match.lastEvent = snapshot.lastEvent ? cloneEvent(snapshot.lastEvent) : null;
    match.winnerSeat = snapshot.winnerSeat;
    match.rankings = snapshot.rankings ? snapshot.rankings.map(cloneRanking) : null;
    match.rngState = snapshot.rngState >>> 0;
    match.eventSeq = snapshot.eventSeq;
    match.tally = snapshot.tally && cloneTally(snapshot.tally);
    return match;
  }

  getSnapshot(): LudoMatchSnapshot {
    return {
      gameId: this.gameId,
      playerCount: this.playerCount,
      takeoffRule: this.takeoffRule,
      phase: this.phase,
      turnSeat: this.turnSeat,
      currentDice: this.currentDice,
      consecutiveSixes: this.consecutiveSixes,
      turnNumber: this.turnNumber,
      seats: this.seats.map(cloneSeat),
      legalMoves: this.legalMoves.map(cloneMovePreview),
      lastEvent: this.lastEvent ? cloneEvent(this.lastEvent) : null,
      winnerSeat: this.winnerSeat,
      rankings: this.rankings ? this.rankings.map(cloneRanking) : null,
      rngState: this.rngState,
      eventSeq: this.eventSeq,
      ...(this.tally && { tally: cloneTally(this.tally) }),
    };
  }

  getLegalMoves(): LudoMovePreview[] {
    return this.legalMoves.map(cloneMovePreview);
  }

  rollDice(): LudoEvent {
    if (this.phase !== 'awaiting_roll') {
      throw new Error(`Cannot roll dice during phase: ${this.phase}`);
    }

    const actingSeat = this.turnSeat;
    const seatState = this.seats[actingSeat];

    const [raw, nextState] = nextUint32(this.rngState);
    this.rngState = nextState;
    const dice = Math.floor((raw / 0x100000000) * 6) + 1;

    if (dice === 6) {
      this.consecutiveSixes += 1;
      if (this.consecutiveSixes >= 3) {
        // Three consecutive 6s void the third roll and pass the turn.
        this.consecutiveSixes = 0;
        this.currentDice = null;
        this.legalMoves = [];
        this.turnSeat = (actingSeat + 1) % this.playerCount;
        this.turnNumber += 1;
        this.phase = 'awaiting_roll';

        const event = this.emitEvent({
          kind: 'triple_six',
          seat: actingSeat,
          dice,
        });
        this.lastEvent = event;
        return cloneEvent(event);
      }
    } else {
      this.consecutiveSixes = 0;
    }

    const moves = computeLegalMovesForState(
      this.seats,
      actingSeat,
      dice,
      this.takeoffRule,
    );

    if (moves.length === 0) {
      this.currentDice = null;
      this.legalMoves = [];
      this.consecutiveSixes = 0;
      this.turnSeat = (actingSeat + 1) % this.playerCount;
      this.turnNumber += 1;
      this.phase = 'awaiting_roll';

      const event = this.emitEvent({
        kind: 'no_move',
        seat: actingSeat,
        dice,
      });
      this.lastEvent = event;
      return cloneEvent(event);
    }

    this.currentDice = dice;
    this.legalMoves = moves;
    this.phase = 'awaiting_move';

    const speech =
      dice === 6 && !seatState.isHuman
        ? {
            speechSeat: actingSeat,
            speechEvent: 'rollSix' as LudoSpeechEvent,
            expression: 'happy' as LudoExpression,
          }
        : undefined;

    const event = this.emitEvent({
      kind: 'roll',
      seat: actingSeat,
      dice,
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  applyMove(pieceId: number): LudoEvent {
    if (this.phase !== 'awaiting_move' || this.currentDice === null) {
      throw new Error(`Cannot apply move during phase: ${this.phase}`);
    }

    const move = this.legalMoves.find((m) => m.pieceId === pieceId);
    if (!move) {
      throw new Error(`Illegal Ludo move for pieceId=${String(pieceId)}`);
    }

    const actingSeat = this.turnSeat;
    const seatState = this.seats[actingSeat];
    const rolledDice = this.currentDice;

    // 1. Advance the moved piece.
    seatState.pieces = seatState.pieces.map((p) =>
      p.id === pieceId ? { id: p.id, step: move.finalStep } : p,
    );
    seatState.arrivedCount = seatState.pieces.filter(
      (p) => p.step === LUDO_STEP_FINISH,
    ).length;

    // 2. Return any bumped enemy pieces to their hangar.
    for (const target of move.bumpedTargets) {
      const victimSeat = this.seats[target.seat];
      victimSeat.pieces = victimSeat.pieces.map((p) =>
        p.id === target.pieceId ? { id: p.id, step: LUDO_STEP_HANGAR } : p,
      );
      victimSeat.arrivedCount = victimSeat.pieces.filter(
        (p) => p.step === LUDO_STEP_FINISH,
      ).length;
    }

    this.currentDice = null;
    this.legalMoves = [];

    // 3. Check immediate match victory (all 4 pieces arrived).
    if (seatState.arrivedCount >= LUDO_PIECES_PER_SEAT) {
      this.phase = 'match_end';
      this.winnerSeat = actingSeat;
      this.rankings = computeLudoRankings(this.seats);
      this.consecutiveSixes = 0;

      const speech = !seatState.isHuman
        ? {
            speechSeat: actingSeat,
            speechEvent: 'matchWin' as LudoSpeechEvent,
            expression: 'happy' as LudoExpression,
          }
        : undefined;

      const event = this.emitEvent({
        kind: 'match_end',
        seat: actingSeat,
        dice: rolledDice,
        move: cloneMovePreview(move),
        ...(speech ?? {}),
      });
      this.lastEvent = event;
      return cloneEvent(event);
    }

    // 4. Pick at most one AI speech event (priority: bump / bumped > arrive > shortcut > takeoff).
    const speech = this.pickMoveSpeech(actingSeat, move);

    // 5. Advance turn or grant bonus roll for rolling 6.
    if (move.grantsBonusRoll) {
      this.turnSeat = actingSeat;
      this.phase = 'awaiting_roll';
    } else {
      this.turnSeat = (actingSeat + 1) % this.playerCount;
      this.turnNumber += 1;
      this.consecutiveSixes = 0;
      this.phase = 'awaiting_roll';
    }

    const event = this.emitEvent({
      kind: 'move',
      seat: actingSeat,
      dice: rolledDice,
      move: cloneMovePreview(move),
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  chooseAiMove(): number {
    if (this.phase !== 'awaiting_move') {
      throw new Error(`Cannot choose AI move during phase: ${this.phase}`);
    }
    return pickAiMove(this.getSnapshot(), this.legalMoves);
  }

  private pickMoveSpeech(
    actingSeat: number,
    move: LudoMovePreview,
  ): { speechSeat: number; speechEvent: LudoSpeechEvent; expression: LudoExpression } | undefined {
    const mover = this.seats[actingSeat];

    if (move.bumpedTargets.length > 0) {
      if (!mover.isHuman) {
        return {
          speechSeat: actingSeat,
          speechEvent: 'bumpAttack',
          expression: 'happy',
        };
      }
      const aiVictim = move.bumpedTargets.find((t) => !this.seats[t.seat]?.isHuman);
      if (aiVictim) {
        return {
          speechSeat: aiVictim.seat,
          speechEvent: 'bumped',
          expression: 'angry',
        };
      }
    }

    if (!mover.isHuman) {
      if (move.isArrival) {
        return {
          speechSeat: actingSeat,
          speechEvent: 'arrive',
          expression: 'happy',
        };
      }
      if (move.shortcutToStep !== undefined) {
        return {
          speechSeat: actingSeat,
          speechEvent: 'shortcut',
          expression: 'happy',
        };
      }
      if (move.isTakeoff) {
        return {
          speechSeat: actingSeat,
          speechEvent: 'takeoff',
          expression: 'smile',
        };
      }
    }

    return undefined;
  }

  private emitEvent(payload: Omit<LudoEvent, 'seq'>): LudoEvent {
    this.eventSeq += 1;
    if (this.tally) countLudoEvent(this.tally, payload);
    return {
      seq: this.eventSeq,
      ...payload,
    };
  }
}

export function createLudoMatch(config: LudoMatchConfig): LudoMatch {
  return new LudoMatch(config);
}
