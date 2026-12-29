import { LUDO_COLORS } from './ludo-board.ts';
import { seatColorIndexFor } from './ludo-engine.ts';
import { pickSugorokuAiAction } from './sugoroku-ai.ts';
import type { SugorokuAiAction } from './sugoroku-ai.ts';
import { cloneTally, countSugorokuEvent, emptySugorokuTally } from '../entertainment-stats.ts';
import type { SugorokuTally } from '../entertainment-stats.ts';
import {
  SUGOROKU_ALL_EVENTS,
  SUGOROKU_ALL_ITEMS,
  SUGOROKU_MAX_HAND,
  getSugorokuBoard,
  sugorokuGoalIndex,
} from './sugoroku-board.ts';
import type {
  LudoCharacterProfile,
  LudoExpression,
  LudoPlayerCount,
  SugorokuCourseLength,
  SugorokuEvent,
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

const MAX_CHAIN = 2;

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

function cloneStepAnimation(step: SugorokuStepAnimation): SugorokuStepAnimation {
  switch (step.kind) {
    case 'walk':
      return {
        kind: 'walk',
        seat: step.seat,
        path: step.path.slice(),
        ...(step.bounced !== undefined ? { bounced: step.bounced } : {}),
      };
    case 'boost':
      return {
        kind: 'boost',
        seat: step.seat,
        fromTile: step.fromTile,
        toTile: step.toTile,
        reason: step.reason,
      };
    case 'slip':
      return {
        kind: 'slip',
        seat: step.seat,
        fromTile: step.fromTile,
        toTile: step.toTile,
        reason: step.reason,
      };
    case 'swap':
      return {
        kind: 'swap',
        moves: step.moves.map((m) => ({
          seat: m.seat,
          fromTile: m.fromTile,
          toTile: m.toTile,
        })),
        reason: step.reason,
      };
    case 'shieldBlock':
      return {
        kind: 'shieldBlock',
        seat: step.seat,
        blocked: step.blocked,
      };
    case 'gainItem':
      return {
        kind: 'gainItem',
        seat: step.seat,
        item: step.item,
      };
    case 'restSet':
      return {
        kind: 'restSet',
        seat: step.seat,
      };
    case 'bonusRoll':
      return {
        kind: 'bonusRoll',
        seat: step.seat,
      };
  }
}

function cloneEvent(event: SugorokuEvent): SugorokuEvent {
  return {
    seq: event.seq,
    kind: event.kind,
    seat: event.seat,
    ...(event.dice !== undefined ? { dice: event.dice.slice() } : {}),
    ...(event.usedItem !== undefined ? { usedItem: event.usedItem } : {}),
    ...(event.targetSeat !== undefined ? { targetSeat: event.targetSeat } : {}),
    ...(event.chosenDice !== undefined ? { chosenDice: event.chosenDice } : {}),
    ...(event.surpriseEvent !== undefined ? { surpriseEvent: event.surpriseEvent } : {}),
    ...(event.landedTileKind !== undefined ? { landedTileKind: event.landedTileKind } : {}),
    steps: event.steps.map(cloneStepAnimation),
    ...(event.grantsBonusRoll !== undefined ? { grantsBonusRoll: event.grantsBonusRoll } : {}),
    ...(event.speechSeat !== undefined ? { speechSeat: event.speechSeat } : {}),
    ...(event.speechEvent !== undefined ? { speechEvent: event.speechEvent } : {}),
    ...(event.expression !== undefined ? { expression: event.expression } : {}),
  };
}

function cloneSeat(seat: SugorokuSeatState): SugorokuSeatState {
  return {
    seat: seat.seat,
    color: seat.color,
    colorIndex: seat.colorIndex,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    tileIndex: seat.tileIndex,
    items: seat.items.slice(),
    skipTurns: seat.skipTurns,
    shielded: seat.shielded,
    doubleDiceReady: seat.doubleDiceReady,
    fixedDiceValue: seat.fixedDiceValue,
    itemUsedThisTurn: seat.itemUsedThisTurn,
  };
}

function cloneRanking(entry: SugorokuRankingEntry): SugorokuRankingEntry {
  return {
    rank: entry.rank,
    seat: entry.seat,
    color: entry.color,
    isHuman: entry.isHuman,
    ...(entry.profile !== undefined ? { profile: cloneProfile(entry.profile) } : {}),
    tileIndex: entry.tileIndex,
    goalIndex: entry.goalIndex,
  };
}

export function computeSugorokuRankings(
  seats: readonly SugorokuSeatState[],
  goalIndex: number,
): SugorokuRankingEntry[] {
  const entries = seats.map((seat) => ({
    seat: seat.seat,
    color: seat.color,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    tileIndex: seat.tileIndex,
    goalIndex,
  }));

  entries.sort((a, b) => {
    if (b.tileIndex !== a.tileIndex) return b.tileIndex - a.tileIndex;
    return a.seat - b.seat;
  });

  return entries.map((entry, idx) => ({
    rank: idx + 1,
    ...entry,
  }));
}

export function isSugorokuItemUsable(
  snapshot: SugorokuMatchSnapshot,
  itemIndex: number,
): boolean {
  if (snapshot.phase !== 'awaiting_roll') return false;
  const seat = snapshot.seats[snapshot.turnSeat];
  if (!seat) return false;
  if (seat.skipTurns > 0 || seat.itemUsedThisTurn) return false;
  if (!Number.isSafeInteger(itemIndex) || itemIndex < 0 || itemIndex >= seat.items.length) {
    return false;
  }
  const item = seat.items[itemIndex];
  if (item === 'luckyShield' && seat.shielded) return false;
  if (item === 'doubleDice' && (seat.doubleDiceReady || seat.fixedDiceValue !== null)) {
    return false;
  }
  if (item === 'remoteDice' && seat.fixedDiceValue !== null) return false;
  return true;
}

function buildWalkPath(
  fromTile: number,
  steps: number,
  goalIndex: number,
  finishRule: SugorokuFinishRule,
): { path: number[]; finalTile: number; bounced: boolean } {
  const raw = fromTile + steps;
  const path: number[] = [];

  if (raw <= goalIndex) {
    for (let t = fromTile + 1; t <= raw; t += 1) {
      path.push(t);
    }
    return { path, finalTile: raw, bounced: false };
  }

  for (let t = fromTile + 1; t <= goalIndex; t += 1) {
    path.push(t);
  }

  if (finishRule === 'overshoot') {
    return { path, finalTile: goalIndex, bounced: false };
  }

  const overshoot = raw - goalIndex;
  const finalTile = Math.max(0, goalIndex - overshoot);
  for (let t = goalIndex - 1; t >= finalTile; t -= 1) {
    path.push(t);
  }
  return { path, finalTile, bounced: true };
}

export class SugorokuMatch {
  private readonly gameId = 'sugoroku' as const;
  private readonly playerCount: LudoPlayerCount;
  private readonly courseLength: SugorokuCourseLength;
  private readonly finishRule: SugorokuFinishRule;
  private phase: SugorokuPhase;
  private turnSeat: number;
  private turnNumber: number;
  private seats: SugorokuSeatState[];
  private lastEvent: SugorokuEvent | null;
  private winnerSeat: number | null;
  private rankings: SugorokuRankingEntry[] | null;
  private rngState: number;
  private eventSeq: number;
  private tally: SugorokuTally | undefined = emptySugorokuTally();

  constructor(config: SugorokuMatchConfig) {
    if (config.gameId !== 'sugoroku') {
      throw new Error(`Invalid Sugoroku gameId: ${String(config.gameId)}`);
    }
    if (config.playerCount !== 2 && config.playerCount !== 4) {
      throw new Error(`Invalid Sugoroku playerCount: ${String(config.playerCount)}`);
    }
    if (config.courseLength !== 'short' && config.courseLength !== 'standard') {
      throw new Error(`Invalid Sugoroku courseLength: ${String(config.courseLength)}`);
    }
    if (config.finishRule !== 'overshoot' && config.finishRule !== 'exact') {
      throw new Error(`Invalid Sugoroku finishRule: ${String(config.finishRule)}`);
    }
    const expectedOpponents = config.playerCount - 1;
    if (!Array.isArray(config.opponents) || config.opponents.length !== expectedOpponents) {
      throw new Error(`Expected ${expectedOpponents} opponents for ${config.playerCount}p Sugoroku`);
    }

    this.playerCount = config.playerCount;
    this.courseLength = config.courseLength;
    this.finishRule = config.finishRule;
    this.phase = 'awaiting_roll';
    this.turnSeat = 0;
    this.turnNumber = 1;
    this.winnerSeat = null;
    this.rankings = null;
    this.rngState = normalizeSeed(config.seed ?? 1);
    this.eventSeq = 0;

    this.seats = [];
    for (let seatIdx = 0; seatIdx < config.playerCount; seatIdx += 1) {
      const colorIndex = seatColorIndexFor(config.playerCount, seatIdx);
      const isHuman = seatIdx === 0;
      this.seats.push({
        seat: seatIdx,
        color: LUDO_COLORS[colorIndex],
        colorIndex,
        isHuman,
        ...(!isHuman ? { profile: cloneProfile(config.opponents[seatIdx - 1]) } : {}),
        tileIndex: 0,
        items: [],
        skipTurns: 0,
        shielded: false,
        doubleDiceReady: false,
        fixedDiceValue: null,
        itemUsedThisTurn: false,
      });
    }

    const greetSeat = 1 + this.pickIndex(this.playerCount - 1);
    this.lastEvent = this.emitEvent({
      kind: 'match_start',
      seat: 0,
      steps: [],
      speechSeat: greetSeat,
      speechEvent: 'greet',
      expression: 'smile',
    });
  }

  static fromSnapshot(snapshot: SugorokuMatchSnapshot): SugorokuMatch {
    const opponents: LudoCharacterProfile[] = [];
    for (let i = 1; i < snapshot.seats.length; i += 1) {
      const p = snapshot.seats[i]?.profile;
      if (!p) throw new Error(`Missing AI profile for seat ${i}`);
      opponents.push(cloneProfile(p));
    }

    const match = new SugorokuMatch({
      gameId: 'sugoroku',
      playerCount: snapshot.playerCount,
      courseLength: snapshot.courseLength,
      finishRule: snapshot.finishRule,
      opponents,
      seed: snapshot.rngState,
    });

    match.phase = snapshot.phase;
    match.turnSeat = snapshot.turnSeat;
    match.turnNumber = snapshot.turnNumber;
    match.seats = snapshot.seats.map(cloneSeat);
    match.lastEvent = snapshot.lastEvent ? cloneEvent(snapshot.lastEvent) : null;
    match.winnerSeat = snapshot.winnerSeat;
    match.rankings = snapshot.rankings ? snapshot.rankings.map(cloneRanking) : null;
    match.rngState = snapshot.rngState >>> 0;
    match.eventSeq = snapshot.eventSeq;
    match.tally = snapshot.tally && cloneTally(snapshot.tally);
    return match;
  }

  getSnapshot(): SugorokuMatchSnapshot {
    return {
      gameId: this.gameId,
      playerCount: this.playerCount,
      courseLength: this.courseLength,
      finishRule: this.finishRule,
      phase: this.phase,
      turnSeat: this.turnSeat,
      turnNumber: this.turnNumber,
      seats: this.seats.map(cloneSeat),
      lastEvent: this.lastEvent ? cloneEvent(this.lastEvent) : null,
      winnerSeat: this.winnerSeat,
      rankings: this.rankings ? this.rankings.map(cloneRanking) : null,
      rngState: this.rngState,
      eventSeq: this.eventSeq,
      ...(this.tally && { tally: cloneTally(this.tally) }),
    };
  }

  useItem(
    itemIndex: number,
    options?: { targetSeat?: number; chosenDice?: number },
  ): SugorokuEvent {
    if (this.phase !== 'awaiting_roll') {
      throw new Error(`Cannot use item during phase: ${this.phase}`);
    }

    const actingSeat = this.turnSeat;
    const seat = this.seats[actingSeat];
    if (seat.skipTurns > 0) {
      throw new Error('Cannot use item while resting');
    }
    if (seat.itemUsedThisTurn) {
      throw new Error('Item already used this turn');
    }
    if (!Number.isSafeInteger(itemIndex) || itemIndex < 0 || itemIndex >= seat.items.length) {
      throw new Error(`Invalid itemIndex: ${String(itemIndex)}`);
    }

    const item = seat.items[itemIndex];
    let targetSeat: number | undefined;
    let chosenDice: number | undefined;

    if (item === 'remoteDice') {
      const value = options?.chosenDice;
      if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1 || value > 6) {
        throw new Error(`Invalid chosenDice for remoteDice: ${String(value)}`);
      }
      chosenDice = value;
    } else if (item === 'swapPlace' || item === 'bananaTrap') {
      const target = options?.targetSeat;
      if (
        typeof target !== 'number' ||
        !Number.isSafeInteger(target) ||
        target < 0 ||
        target >= this.playerCount ||
        target === actingSeat
      ) {
        throw new Error(`Invalid targetSeat for ${item}: ${String(target)}`);
      }
      targetSeat = target;
    }

    seat.items.splice(itemIndex, 1);
    seat.itemUsedThisTurn = true;

    const goalIndex = sugorokuGoalIndex(this.courseLength);
    const steps: SugorokuStepAnimation[] = [];
    let bananaHitSeat: number | undefined;

    switch (item) {
      case 'doubleDice':
        seat.doubleDiceReady = true;
        break;
      case 'remoteDice':
        seat.fixedDiceValue = chosenDice!;
        break;
      case 'luckyShield':
        seat.shielded = true;
        break;
      case 'rocketDash': {
        const fromTile = seat.tileIndex;
        const { finalTile } = buildWalkPath(fromTile, 4, goalIndex, this.finishRule);
        seat.tileIndex = finalTile;
        steps.push({
          kind: 'boost',
          seat: actingSeat,
          fromTile,
          toTile: finalTile,
          reason: 'rocket',
        });
        if (finalTile === goalIndex) {
          return this.finishMatch(actingSeat, {
            usedItem: item,
            landedTileKind: 'goal',
            steps,
          });
        }
        break;
      }
      case 'swapPlace': {
        const target = this.seats[targetSeat!];
        const myFrom = seat.tileIndex;
        const targetFrom = target.tileIndex;
        seat.tileIndex = targetFrom;
        target.tileIndex = myFrom;
        steps.push({
          kind: 'swap',
          moves: [
            { seat: actingSeat, fromTile: myFrom, toTile: targetFrom },
            { seat: target.seat, fromTile: targetFrom, toTile: myFrom },
          ],
          reason: 'item',
        });
        break;
      }
      case 'bananaTrap': {
        const target = this.seats[targetSeat!];
        if (target.shielded) {
          target.shielded = false;
          steps.push({
            kind: 'shieldBlock',
            seat: target.seat,
            blocked: 'banana',
          });
        } else {
          const fromTile = target.tileIndex;
          const toTile = Math.max(0, fromTile - 3);
          target.tileIndex = toTile;
          bananaHitSeat = target.seat;
          steps.push({
            kind: 'slip',
            seat: target.seat,
            fromTile,
            toTile,
            reason: 'banana',
          });
        }
        break;
      }
    }

    let speech:
      | { speechSeat: number; speechEvent: SugorokuSpeechEvent; expression: LudoExpression }
      | undefined;
    if (!seat.isHuman) {
      speech = {
        speechSeat: actingSeat,
        speechEvent: 'useItem',
        expression: 'happy',
      };
    } else if (bananaHitSeat !== undefined && !this.seats[bananaHitSeat].isHuman) {
      speech = {
        speechSeat: bananaHitSeat,
        speechEvent: 'slip',
        expression: 'angry',
      };
    }

    const event = this.emitEvent({
      kind: 'use_item',
      seat: actingSeat,
      usedItem: item,
      ...(targetSeat !== undefined ? { targetSeat } : {}),
      ...(chosenDice !== undefined ? { chosenDice } : {}),
      steps,
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  resolveSkipTurn(): SugorokuEvent {
    if (this.phase !== 'awaiting_roll') {
      throw new Error(`Cannot skip turn during phase: ${this.phase}`);
    }
    const actingSeat = this.turnSeat;
    const seat = this.seats[actingSeat];
    if (seat.skipTurns <= 0) {
      throw new Error(`Seat ${actingSeat} does not have a pending rest turn`);
    }

    seat.skipTurns -= 1;
    seat.itemUsedThisTurn = false;
    this.turnSeat = (actingSeat + 1) % this.playerCount;
    this.turnNumber += 1;

    const speech = !seat.isHuman
      ? {
          speechSeat: actingSeat,
          speechEvent: 'rest' as SugorokuSpeechEvent,
          expression: 'smile' as LudoExpression,
        }
      : undefined;

    const event = this.emitEvent({
      kind: 'skip_turn',
      seat: actingSeat,
      steps: [],
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  rollDice(): SugorokuEvent {
    if (this.phase !== 'awaiting_roll') {
      throw new Error(`Cannot roll dice during phase: ${this.phase}`);
    }

    const actingSeat = this.turnSeat;
    const seat = this.seats[actingSeat];
    if (seat.skipTurns > 0) {
      return this.resolveSkipTurn();
    }

    const board = getSugorokuBoard(this.courseLength);
    const goalIndex = sugorokuGoalIndex(this.courseLength);

    let dice: number[];
    if (seat.fixedDiceValue !== null) {
      dice = [seat.fixedDiceValue];
      seat.fixedDiceValue = null;
    } else if (seat.doubleDiceReady) {
      dice = [this.rollDie(), this.rollDie()];
      seat.doubleDiceReady = false;
    } else {
      dice = [this.rollDie()];
    }

    const totalRoll = dice.reduce((sum, d) => sum + d, 0);
    const steps: SugorokuStepAnimation[] = [];

    // 1. Walk along the course.
    const walked = buildWalkPath(seat.tileIndex, totalRoll, goalIndex, this.finishRule);
    seat.tileIndex = walked.finalTile;
    steps.push({
      kind: 'walk',
      seat: actingSeat,
      path: walked.path,
      ...(walked.bounced ? { bounced: true } : {}),
    });

    if (seat.tileIndex === goalIndex) {
      return this.finishMatch(actingSeat, {
        dice,
        landedTileKind: 'goal',
        steps,
      });
    }

    let didBoost = false;
    let didSlip = false;
    let didRest = false;
    let grantsBonusRoll = false;
    let surpriseEvent: SugorokuSurpriseEventId | undefined;
    let eventSlippedAiSeat: number | undefined;

    // 2. Same-tile bump boost (+1).
    if (
      seat.tileIndex > 0 &&
      seat.tileIndex < goalIndex &&
      this.seats.some((other) => other.seat !== actingSeat && other.tileIndex === seat.tileIndex)
    ) {
      const fromTile = seat.tileIndex;
      const toTile = Math.min(goalIndex, fromTile + 1);
      seat.tileIndex = toTile;
      didBoost = true;
      steps.push({
        kind: 'boost',
        seat: actingSeat,
        fromTile,
        toTile,
        reason: 'bumpBoost',
      });
      if (seat.tileIndex === goalIndex) {
        return this.finishMatch(actingSeat, {
          dice,
          landedTileKind: 'goal',
          steps,
        });
      }
    }

    // 3. Resolve tile effects with chain cap to guarantee termination.
    let landedTileKind: SugorokuTileKind = board[seat.tileIndex].kind;

    for (let chain = 0; chain < MAX_CHAIN; chain += 1) {
      const tile = board[seat.tileIndex];
      landedTileKind = tile.kind;

      if (tile.kind === 'normal' || tile.kind === 'start' || tile.kind === 'goal') {
        break;
      }

      if (tile.kind === 'boost') {
        const amount = tile.amount ?? 2;
        const fromTile = seat.tileIndex;
        const toTile = Math.min(goalIndex, fromTile + amount);
        seat.tileIndex = toTile;
        didBoost = true;
        steps.push({
          kind: 'boost',
          seat: actingSeat,
          fromTile,
          toTile,
          reason: 'tile',
        });
        if (toTile === goalIndex) {
          return this.finishMatch(actingSeat, {
            dice,
            landedTileKind: 'goal',
            steps,
          });
        }
        continue;
      }

      if (tile.kind === 'slip') {
        if (seat.shielded) {
          seat.shielded = false;
          steps.push({
            kind: 'shieldBlock',
            seat: actingSeat,
            blocked: 'slip',
          });
          break;
        }
        const amount = Math.abs(tile.amount ?? 2);
        const fromTile = seat.tileIndex;
        const toTile = Math.max(0, fromTile - amount);
        seat.tileIndex = toTile;
        didSlip = true;
        steps.push({
          kind: 'slip',
          seat: actingSeat,
          fromTile,
          toTile,
          reason: 'tile',
        });
        continue;
      }

      if (tile.kind === 'bonus') {
        grantsBonusRoll = true;
        steps.push({
          kind: 'bonusRoll',
          seat: actingSeat,
        });
        break;
      }

      if (tile.kind === 'rest') {
        if (seat.shielded) {
          seat.shielded = false;
          steps.push({
            kind: 'shieldBlock',
            seat: actingSeat,
            blocked: 'rest',
          });
        } else {
          seat.skipTurns = 1;
          didRest = true;
          steps.push({
            kind: 'restSet',
            seat: actingSeat,
          });
        }
        break;
      }

      if (tile.kind === 'item') {
        const drawn = this.drawRandomItem();
        if (seat.items.length < SUGOROKU_MAX_HAND) {
          seat.items.push(drawn);
          steps.push({
            kind: 'gainItem',
            seat: actingSeat,
            item: drawn,
          });
        } else {
          const fromTile = seat.tileIndex;
          const toTile = Math.min(goalIndex, fromTile + 2);
          seat.tileIndex = toTile;
          didBoost = true;
          steps.push({
            kind: 'boost',
            seat: actingSeat,
            fromTile,
            toTile,
            reason: 'fullHandBonus',
          });
          if (toTile === goalIndex) {
            return this.finishMatch(actingSeat, {
              dice,
              landedTileKind: 'goal',
              steps,
            });
          }
        }
        break;
      }

      if (tile.kind === 'event') {
        const evt = SUGOROKU_ALL_EVENTS[this.pickIndex(SUGOROKU_ALL_EVENTS.length)];
        surpriseEvent = evt;
        const outcome = this.resolveSurpriseEvent(actingSeat, evt, goalIndex, steps);
        if (outcome.grantsBonusRoll) {
          grantsBonusRoll = true;
        }
        if (outcome.didBoost) {
          didBoost = true;
        }
        if (outcome.slippedAiSeat !== undefined) {
          eventSlippedAiSeat = outcome.slippedAiSeat;
        }
        if (seat.tileIndex === goalIndex) {
          return this.finishMatch(actingSeat, {
            dice,
            surpriseEvent,
            landedTileKind: 'goal',
            steps,
          });
        }
        break;
      }
    }

    // 4. Determine speech reaction (AI seats only).
    let speech:
      | { speechSeat: number; speechEvent: SugorokuSpeechEvent; expression: LudoExpression }
      | undefined;

    if (!seat.isHuman) {
      if (surpriseEvent !== undefined) {
        speech = { speechSeat: actingSeat, speechEvent: 'event', expression: 'happy' };
      } else if (didSlip) {
        speech = { speechSeat: actingSeat, speechEvent: 'slip', expression: 'angry' };
      } else if (didRest) {
        speech = { speechSeat: actingSeat, speechEvent: 'rest', expression: 'smile' };
      } else if (grantsBonusRoll) {
        speech = { speechSeat: actingSeat, speechEvent: 'bonusRoll', expression: 'happy' };
      } else if (didBoost || totalRoll >= 6) {
        speech = { speechSeat: actingSeat, speechEvent: 'boost', expression: 'happy' };
      }
    } else if (eventSlippedAiSeat !== undefined) {
      speech = { speechSeat: eventSlippedAiSeat, speechEvent: 'slip', expression: 'angry' };
    }

    // 5. Advance turn or grant bonus roll.
    seat.itemUsedThisTurn = false;
    if (grantsBonusRoll) {
      this.turnSeat = actingSeat;
    } else {
      this.turnSeat = (actingSeat + 1) % this.playerCount;
      this.turnNumber += 1;
    }
    this.phase = 'awaiting_roll';

    const event = this.emitEvent({
      kind: 'roll_and_resolve',
      seat: actingSeat,
      dice,
      ...(surpriseEvent !== undefined ? { surpriseEvent } : {}),
      landedTileKind,
      steps,
      ...(grantsBonusRoll ? { grantsBonusRoll: true } : {}),
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  chooseAiAction(): SugorokuAiAction {
    if (this.phase !== 'awaiting_roll') {
      throw new Error(`Cannot choose AI action during phase: ${this.phase}`);
    }
    return pickSugorokuAiAction(this.getSnapshot());
  }

  private resolveSurpriseEvent(
    actingSeat: number,
    evt: SugorokuSurpriseEventId,
    goalIndex: number,
    steps: SugorokuStepAnimation[],
  ): { grantsBonusRoll: boolean; didBoost: boolean; slippedAiSeat?: number } {
    const seat = this.seats[actingSeat];
    const opponents = this.seats.filter((s) => s.seat !== actingSeat);

    switch (evt) {
      case 'tailwindAll': {
        for (const s of this.seats) {
          const cap = s.seat === actingSeat ? goalIndex : goalIndex - 1;
          const fromTile = s.tileIndex;
          const toTile = Math.min(cap, fromTile + 3);
          s.tileIndex = toTile;
          steps.push({
            kind: 'boost',
            seat: s.seat,
            fromTile,
            toTile,
            reason: 'event',
          });
        }
        return { grantsBonusRoll: false, didBoost: true };
      }

      case 'bigWindRotate': {
        const oldTiles = this.seats.map((s) => s.tileIndex);
        const moves: { seat: number; fromTile: number; toTile: number }[] = [];
        for (let i = 0; i < this.playerCount; i += 1) {
          const nextTile = oldTiles[(i + 1) % this.playerCount];
          this.seats[i].tileIndex = nextTile;
          moves.push({
            seat: i,
            fromTile: oldTiles[i],
            toTile: nextTile,
          });
        }
        steps.push({
          kind: 'swap',
          moves,
          reason: 'bigWindRotate',
        });
        return { grantsBonusRoll: false, didBoost: false };
      }

      case 'randomSwap': {
        const target = opponents[this.pickIndex(opponents.length)];
        const myFrom = seat.tileIndex;
        const targetFrom = target.tileIndex;
        seat.tileIndex = targetFrom;
        target.tileIndex = myFrom;
        steps.push({
          kind: 'swap',
          moves: [
            { seat: actingSeat, fromTile: myFrom, toTile: targetFrom },
            { seat: target.seat, fromTile: targetFrom, toTile: myFrom },
          ],
          reason: 'randomSwap',
        });
        return { grantsBonusRoll: false, didBoost: false };
      }

      case 'catchupDash': {
        let leaderTile = 0;
        for (const opp of opponents) {
          if (opp.tileIndex > leaderTile) leaderTile = opp.tileIndex;
        }
        const delta =
          leaderTile > seat.tileIndex
            ? Math.max(2, Math.ceil((leaderTile - seat.tileIndex) / 2))
            : 3;
        const fromTile = seat.tileIndex;
        const toTile = Math.min(goalIndex, fromTile + delta);
        seat.tileIndex = toTile;
        steps.push({
          kind: 'boost',
          seat: actingSeat,
          fromTile,
          toTile,
          reason: 'event',
        });
        return { grantsBonusRoll: false, didBoost: true };
      }

      case 'luckyDouble': {
        seat.doubleDiceReady = true;
        steps.push({
          kind: 'bonusRoll',
          seat: actingSeat,
        });
        return { grantsBonusRoll: true, didBoost: false };
      }

      case 'leaderSlip': {
        let maxOppTile = -1;
        for (const opp of opponents) {
          if (opp.tileIndex > maxOppTile) maxOppTile = opp.tileIndex;
        }

        if (seat.tileIndex > maxOppTile) {
          // Acting seat is solely in first place: draw a random item (or full-hand +2).
          const drawn = this.drawRandomItem();
          if (seat.items.length < SUGOROKU_MAX_HAND) {
            seat.items.push(drawn);
            steps.push({
              kind: 'gainItem',
              seat: actingSeat,
              item: drawn,
            });
            return { grantsBonusRoll: false, didBoost: false };
          }
          const fromTile = seat.tileIndex;
          const toTile = Math.min(goalIndex, fromTile + 2);
          seat.tileIndex = toTile;
          steps.push({
            kind: 'boost',
            seat: actingSeat,
            fromTile,
            toTile,
            reason: 'fullHandBonus',
          });
          return { grantsBonusRoll: false, didBoost: true };
        }

        const leaders = opponents.filter((opp) => opp.tileIndex === maxOppTile);
        const target =
          leaders.length === 1 ? leaders[0] : leaders[this.pickIndex(leaders.length)];
        if (target.shielded) {
          target.shielded = false;
          steps.push({
            kind: 'shieldBlock',
            seat: target.seat,
            blocked: 'event',
          });
          return { grantsBonusRoll: false, didBoost: false };
        }
        const fromTile = target.tileIndex;
        const toTile = Math.max(0, fromTile - 3);
        target.tileIndex = toTile;
        steps.push({
          kind: 'slip',
          seat: target.seat,
          fromTile,
          toTile,
          reason: 'event',
        });
        return {
          grantsBonusRoll: false,
          didBoost: false,
          ...(!target.isHuman ? { slippedAiSeat: target.seat } : {}),
        };
      }

      case 'rainbowBridge': {
        const fromTile = seat.tileIndex;
        const toTile = Math.min(goalIndex, fromTile + 5);
        seat.tileIndex = toTile;
        steps.push({
          kind: 'boost',
          seat: actingSeat,
          fromTile,
          toTile,
          reason: 'event',
        });
        return { grantsBonusRoll: false, didBoost: true };
      }

      case 'gachaParty': {
        let boostedActor = false;
        for (const s of this.seats) {
          const drawn = this.drawRandomItem();
          if (s.items.length < SUGOROKU_MAX_HAND) {
            s.items.push(drawn);
            steps.push({
              kind: 'gainItem',
              seat: s.seat,
              item: drawn,
            });
          } else {
            const cap = s.seat === actingSeat ? goalIndex : goalIndex - 1;
            const fromTile = s.tileIndex;
            const toTile = Math.min(cap, fromTile + 2);
            s.tileIndex = toTile;
            if (s.seat === actingSeat) boostedActor = true;
            steps.push({
              kind: 'boost',
              seat: s.seat,
              fromTile,
              toTile,
              reason: 'fullHandBonus',
            });
          }
        }
        return { grantsBonusRoll: false, didBoost: boostedActor };
      }
    }
  }

  private finishMatch(
    winnerSeat: number,
    payload: {
      dice?: number[];
      usedItem?: SugorokuItemId;
      surpriseEvent?: SugorokuSurpriseEventId;
      landedTileKind?: SugorokuTileKind;
      steps: SugorokuStepAnimation[];
    },
  ): SugorokuEvent {
    const goalIndex = sugorokuGoalIndex(this.courseLength);
    this.phase = 'match_end';
    this.winnerSeat = winnerSeat;
    this.rankings = computeSugorokuRankings(this.seats, goalIndex);
    this.seats[winnerSeat].itemUsedThisTurn = false;

    const winner = this.seats[winnerSeat];
    const speech = !winner.isHuman
      ? {
          speechSeat: winnerSeat,
          speechEvent: 'matchWin' as SugorokuSpeechEvent,
          expression: 'happy' as LudoExpression,
        }
      : undefined;

    const event = this.emitEvent({
      kind: 'match_end',
      seat: winnerSeat,
      ...(payload.dice !== undefined ? { dice: payload.dice } : {}),
      ...(payload.usedItem !== undefined ? { usedItem: payload.usedItem } : {}),
      ...(payload.surpriseEvent !== undefined ? { surpriseEvent: payload.surpriseEvent } : {}),
      ...(payload.landedTileKind !== undefined ? { landedTileKind: payload.landedTileKind } : {}),
      steps: payload.steps,
      ...(speech ?? {}),
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  private rollDie(): number {
    const [raw, nextState] = nextUint32(this.rngState);
    this.rngState = nextState;
    return Math.floor((raw / 0x100000000) * 6) + 1;
  }

  private pickIndex(length: number): number {
    const [raw, nextState] = nextUint32(this.rngState);
    this.rngState = nextState;
    return raw % length;
  }

  private drawRandomItem(): SugorokuItemId {
    return SUGOROKU_ALL_ITEMS[this.pickIndex(SUGOROKU_ALL_ITEMS.length)];
  }

  private emitEvent(payload: Omit<SugorokuEvent, 'seq'>): SugorokuEvent {
    this.eventSeq += 1;
    if (this.tally) countSugorokuEvent(this.tally, payload);
    return {
      seq: this.eventSeq,
      ...payload,
    };
  }
}

export function createSugorokuMatch(config: SugorokuMatchConfig): SugorokuMatch {
  return new SugorokuMatch(config);
}
