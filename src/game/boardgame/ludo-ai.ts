import {
  LUDO_JUMP_DELTA,
  LUDO_STEP_FINISH,
  LUDO_STEP_HANGAR,
  LUDO_STEP_HOME_CROSS,
  LUDO_STEP_HOME_START,
  LUDO_STEP_LAUNCH,
  LUDO_STEP_OUTER_MAX,
  LUDO_STEP_OUTER_MIN,
  LUDO_SHORTCUT_FROM_STEP,
  LUDO_SHORTCUT_TO_STEP,
  isOwnColorJumpStep,
  oppositeColorIndex,
  outerTileIndex,
} from './ludo-board.ts';
import type {
  LudoMatchSnapshot,
  LudoMovePreview,
  LudoSeatState,
  LudoStyle,
} from './types.ts';

type StyleWeights = {
  readonly arrivalBonus: number;
  readonly enterHomeBonus: number;
  readonly shortcutBonus: number;
  readonly jumpBonus: number;
  readonly bumpBaseBonus: number;
  readonly takeoffMultiplier: number;
  readonly leadProgressWeight: number;
  readonly safetyWeight: number;
  readonly bouncePenalty: number;
};

const STYLE_WEIGHTS: Readonly<Record<LudoStyle, StyleWeights>> = Object.freeze({
  aggressive: Object.freeze({
    arrivalBonus: 220,
    enterHomeBonus: 95,
    shortcutBonus: 175,
    jumpBonus: 55,
    bumpBaseBonus: 240,
    takeoffMultiplier: 1.05,
    leadProgressWeight: 0.4,
    safetyWeight: 10,
    bouncePenalty: 14,
  }),
  cautious: Object.freeze({
    arrivalBonus: 320,
    enterHomeBonus: 185,
    shortcutBonus: 135,
    jumpBonus: 40,
    bumpBaseBonus: 75,
    takeoffMultiplier: 0.85,
    leadProgressWeight: 1.4,
    safetyWeight: 65,
    bouncePenalty: 22,
  }),
  balanced: Object.freeze({
    arrivalBonus: 260,
    enterHomeBonus: 135,
    shortcutBonus: 155,
    jumpBonus: 48,
    bumpBaseBonus: 145,
    takeoffMultiplier: 1.0,
    leadProgressWeight: 0.85,
    safetyWeight: 32,
    bouncePenalty: 18,
  }),
});

/**
 * Counts how many `(enemyPiece, diceFace)` pairs can bump a piece sitting at `step`
 * for `mySeat` on the next turn (accounting for direct walks, +4 jumps, and shortcuts).
 */
function threatCountAtStep(
  snapshot: LudoMatchSnapshot,
  mySeat: LudoSeatState,
  step: number,
  excludedKeys?: ReadonlySet<string>,
): number {
  if (step === LUDO_STEP_HOME_CROSS) {
    // Opposite color's shortcut (step 18 -> 30, or chained 14 -> 18 -> 30) crosses our step 53.
    const oppColor = oppositeColorIndex(mySeat.colorIndex);
    const oppSeat = snapshot.seats.find((s) => s.colorIndex === oppColor);
    if (!oppSeat) return 0;
    const minThreatStep = LUDO_SHORTCUT_FROM_STEP - LUDO_JUMP_DELTA - 6;
    const maxThreatStep = LUDO_SHORTCUT_FROM_STEP - 1;
    let threats = 0;
    for (const p of oppSeat.pieces) {
      if (excludedKeys?.has(`${oppSeat.seat}:${p.id}`)) continue;
      if (p.step < minThreatStep || p.step > maxThreatStep) continue;
      for (let d = 1; d <= 6; d += 1) {
        const landed = p.step + d;
        if (
          landed === LUDO_SHORTCUT_FROM_STEP ||
          landed === LUDO_SHORTCUT_FROM_STEP - LUDO_JUMP_DELTA
        ) {
          threats += 1;
        }
      }
    }
    return threats;
  }

  if (step < LUDO_STEP_OUTER_MIN || step > LUDO_STEP_OUTER_MAX) {
    return 0;
  }

  const targetTile = outerTileIndex(mySeat.colorIndex, step);
  let threats = 0;

  for (const opp of snapshot.seats) {
    if (opp.seat === mySeat.seat) continue;
    for (const p of opp.pieces) {
      if (excludedKeys?.has(`${opp.seat}:${p.id}`)) continue;
      if (p.step < LUDO_STEP_LAUNCH || p.step >= LUDO_STEP_OUTER_MAX) continue;
      for (let d = 1; d <= 6; d += 1) {
        const walked = p.step + d;
        if (walked < LUDO_STEP_OUTER_MIN || walked > LUDO_STEP_OUTER_MAX) continue;
        if (outerTileIndex(opp.colorIndex, walked) === targetTile) {
          threats += 1;
          continue;
        }
        if (isOwnColorJumpStep(walked)) {
          if (walked === LUDO_SHORTCUT_FROM_STEP) {
            if (outerTileIndex(opp.colorIndex, LUDO_SHORTCUT_TO_STEP) === targetTile) {
              threats += 1;
            }
          } else {
            const jumped = walked + LUDO_JUMP_DELTA;
            if (outerTileIndex(opp.colorIndex, jumped) === targetTile) {
              threats += 1;
            } else if (
              jumped === LUDO_SHORTCUT_FROM_STEP &&
              outerTileIndex(opp.colorIndex, LUDO_SHORTCUT_TO_STEP) === targetTile
            ) {
              threats += 1;
            }
          }
        }
      }
    }
  }

  return threats;
}

function scoreMove(
  snapshot: LudoMatchSnapshot,
  seat: LudoSeatState,
  move: LudoMovePreview,
  style: LudoStyle,
): number {
  const w = STYLE_WEIGHTS[style];
  let score = 0;

  // 1. Immediate match win beats every other consideration.
  if (move.isArrival && seat.arrivedCount + 1 >= 4) {
    return 1_000_000;
  }

  // 2. Arriving safely at finish.
  if (move.isArrival) {
    score += w.arrivalBonus;
  }

  // 3. Entering the private home stretch from the outer ring.
  if (
    move.fromStep <= LUDO_STEP_OUTER_MAX &&
    move.finalStep >= LUDO_STEP_HOME_START &&
    !move.isArrival
  ) {
    score += w.enterHomeBonus;
  }

  // 4. Super shortcut (+12) and same-color jump (+4).
  if (move.shortcutToStep !== undefined) {
    score += w.shortcutBonus;
  }
  if (move.jumpToStep !== undefined) {
    score += w.jumpBonus;
  }

  // 5. Bumping enemies (weighted by how far the bumped victim had progressed).
  if (move.bumpedTargets.length > 0) {
    for (const target of move.bumpedTargets) {
      const victimSeat = snapshot.seats[target.seat];
      const victimPiece = victimSeat?.pieces[target.pieceId];
      const victimStep = victimPiece ? Math.max(0, victimPiece.step) : 0;
      const progressFactor = 1 + victimStep / LUDO_STEP_OUTER_MAX;
      score += w.bumpBaseBonus * progressFactor;
      if (target.viaShortcut) {
        score += 45;
      }
    }
  }

  // 6. Taking off from hangar to build board presence.
  if (move.isTakeoff) {
    const activeOnBoard = seat.pieces.filter(
      (p) => p.step >= LUDO_STEP_LAUNCH && p.step < LUDO_STEP_FINISH,
    ).length;
    const baseTakeoff = activeOnBoard === 0 ? 200 : activeOnBoard === 1 ? 125 : 80;
    score += baseTakeoff * w.takeoffMultiplier;
  }

  // 7. Net progress and leading-piece priority.
  const netSteps = move.finalStep - move.fromStep;
  if (netSteps > 0) {
    score += netSteps * 6;
  } else if (netSteps < 0) {
    // Bounce-back inside home stretch: penalize losing ground.
    score += netSteps * w.bouncePenalty;
  }

  if (move.fromStep >= LUDO_STEP_OUTER_MIN && move.fromStep <= LUDO_STEP_OUTER_MAX && netSteps > 0) {
    score += move.fromStep * w.leadProgressWeight;
  }

  // 8. Danger / escape evaluation (excluding enemies eliminated by this move).
  const bumpedKeys =
    move.bumpedTargets.length > 0
      ? new Set(move.bumpedTargets.map((t) => `${t.seat}:${t.pieceId}`))
      : undefined;

  const dangerBefore = threatCountAtStep(snapshot, seat, move.fromStep);
  const dangerAfter = threatCountAtStep(snapshot, seat, move.finalStep, bumpedKeys);

  const exposureBefore =
    move.fromStep >= LUDO_STEP_OUTER_MIN ? 1 + move.fromStep / 40 : 1;
  const exposureAfter =
    move.finalStep >= LUDO_STEP_OUTER_MIN ? 1 + move.finalStep / 40 : 1;

  // Divide by 6 so weight scales per expected threat roll.
  const escapedValue = (dangerBefore / 6) * exposureBefore;
  const enteredRisk = (dangerAfter / 6) * exposureAfter;
  score += (escapedValue - enteredRisk) * w.safetyWeight;

  // 9. Slight nudge to vacate launch pad so it's clear and moving onto the track.
  if (move.fromStep === LUDO_STEP_LAUNCH && move.finalStep > LUDO_STEP_LAUNCH) {
    score += 18;
  }

  // 10. Small bonus if leaving hangar while few pieces are left.
  if (move.fromStep === LUDO_STEP_HANGAR) {
    score += 5;
  }

  return score;
}

/**
 * Deterministically selects the best `pieceId` from `legalMoves` for the current AI seat,
 * shaped by the character's implicit `LudoStyle` (`aggressive` | `cautious` | `balanced`).
 */
export function pickAiMove(
  snapshot: LudoMatchSnapshot,
  legalMoves: readonly LudoMovePreview[],
): number {
  if (legalMoves.length === 0) {
    throw new Error('pickAiMove called with no legal moves');
  }
  if (legalMoves.length === 1) {
    return legalMoves[0].pieceId;
  }

  const seat = snapshot.seats[snapshot.turnSeat];
  const style: LudoStyle = seat?.profile?.style ?? 'balanced';

  let bestMove = legalMoves[0];
  let bestScore = scoreMove(snapshot, seat, bestMove, style);

  for (let i = 1; i < legalMoves.length; i += 1) {
    const candidate = legalMoves[i];
    const candidateScore = scoreMove(snapshot, seat, candidate, style);
    if (
      candidateScore > bestScore ||
      (candidateScore === bestScore &&
        (candidate.finalStep > bestMove.finalStep ||
          (candidate.finalStep === bestMove.finalStep && candidate.pieceId < bestMove.pieceId)))
    ) {
      bestMove = candidate;
      bestScore = candidateScore;
    }
  }

  return bestMove.pieceId;
}
