import { getSugorokuBoard, sugorokuGoalIndex } from './sugoroku-board.ts';
import type {
  LudoStyle,
  SugorokuFinishRule,
  SugorokuMatchSnapshot,
  SugorokuSeatState,
  SugorokuTileSpec,
} from './types.ts';

export type SugorokuAiAction =
  | { kind: 'use_item'; itemIndex: number; targetSeat?: number; chosenDice?: number }
  | { kind: 'roll' }
  | { kind: 'skip_turn' };

function computeWalkLanding(
  fromTile: number,
  steps: number,
  goalIndex: number,
  finishRule: SugorokuFinishRule,
): number {
  const raw = fromTile + steps;
  if (raw <= goalIndex) return raw;
  if (finishRule === 'overshoot') return goalIndex;
  return Math.max(0, goalIndex - (raw - goalIndex));
}

function scoreRemoteDiceRoll(
  snapshot: SugorokuMatchSnapshot,
  board: readonly SugorokuTileSpec[],
  seat: SugorokuSeatState,
  goalIndex: number,
  dice: number,
  style: LudoStyle,
): number {
  let tileIdx = computeWalkLanding(seat.tileIndex, dice, goalIndex, snapshot.finishRule);
  if (tileIdx === goalIndex) {
    return 9500;
  }

  let score = (tileIdx - seat.tileIndex) * 9;

  // Account for same-tile bump boost (+1).
  if (
    tileIdx > 0 &&
    tileIdx < goalIndex &&
    snapshot.seats.some((other) => other.seat !== seat.seat && other.tileIndex === tileIdx)
  ) {
    tileIdx = Math.min(goalIndex, tileIdx + 1);
    score += 32;
    if (tileIdx === goalIndex) {
      return 9500;
    }
  }

  const tile = board[tileIdx];
  switch (tile.kind) {
    case 'boost': {
      const amt = tile.amount ?? 2;
      const after = Math.min(goalIndex, tileIdx + amt);
      if (after === goalIndex) return 9400;
      score += 115 + amt * 18;
      break;
    }
    case 'bonus':
      score += 120;
      break;
    case 'item':
      score += 90;
      break;
    case 'event':
      score += style === 'aggressive' ? 105 : style === 'cautious' ? 68 : 88;
      break;
    case 'slip':
      score += seat.shielded ? -15 : -95;
      break;
    case 'rest':
      score += seat.shielded ? -15 : -115;
      break;
    default:
      break;
  }

  return score;
}

export function pickSugorokuAiAction(snapshot: SugorokuMatchSnapshot): SugorokuAiAction {
  if (snapshot.phase !== 'awaiting_roll') {
    throw new Error(`Cannot pick Sugoroku AI action during phase: ${snapshot.phase}`);
  }

  const seat = snapshot.seats[snapshot.turnSeat];
  if (!seat) {
    throw new Error(`Invalid Sugoroku turnSeat: ${String(snapshot.turnSeat)}`);
  }

  if (seat.skipTurns > 0) {
    return { kind: 'skip_turn' };
  }

  if (seat.itemUsedThisTurn || seat.items.length === 0) {
    return { kind: 'roll' };
  }

  const board = getSugorokuBoard(snapshot.courseLength);
  const goalIndex = sugorokuGoalIndex(snapshot.courseLength);
  const style: LudoStyle = seat.profile?.style ?? 'balanced';
  const distToGoal = goalIndex - seat.tileIndex;
  const opponents = snapshot.seats.filter((s) => s.seat !== seat.seat);

  let bestAction: SugorokuAiAction | null = null;
  let bestScore = 50; // Minimum usefulness threshold to spend an item.

  const consider = (score: number, action: SugorokuAiAction): void => {
    if (score > bestScore) {
      bestScore = score;
      bestAction = action;
    }
  };

  for (let itemIndex = 0; itemIndex < seat.items.length; itemIndex += 1) {
    const item = seat.items[itemIndex];

    if (item === 'rocketDash') {
      const rocketLand = computeWalkLanding(seat.tileIndex, 4, goalIndex, snapshot.finishRule);
      if (rocketLand === goalIndex) {
        consider(10_000, { kind: 'use_item', itemIndex });
      } else if (rocketLand > seat.tileIndex) {
        const trailingBonus = opponents.some((o) => o.tileIndex > seat.tileIndex) ? 14 : 0;
        const base = style === 'aggressive' ? 92 : style === 'cautious' ? 72 : 82;
        consider(base + trailingBonus, { kind: 'use_item', itemIndex });
      }
      continue;
    }

    if (item === 'remoteDice') {
      if (seat.fixedDiceValue !== null) continue;
      let bestDie = 1;
      let bestDieScore = -Infinity;
      for (let d = 1; d <= 6; d += 1) {
        const s = scoreRemoteDiceRoll(snapshot, board, seat, goalIndex, d, style);
        if (s > bestDieScore) {
          bestDieScore = s;
          bestDie = d;
        }
      }
      const styleOffset = style === 'cautious' ? 22 : style === 'aggressive' ? -8 : 6;
      const minThreshold = style === 'cautious' ? 82 : style === 'aggressive' ? 105 : 95;
      if (bestDieScore >= minThreshold) {
        consider(bestDieScore + styleOffset, {
          kind: 'use_item',
          itemIndex,
          chosenDice: bestDie,
        });
      }
      continue;
    }

    if (item === 'swapPlace') {
      let leader: SugorokuSeatState | null = null;
      for (const opp of opponents) {
        if (!leader || opp.tileIndex > leader.tileIndex) {
          leader = opp;
        }
      }
      if (leader) {
        const lead = leader.tileIndex - seat.tileIndex;
        const minLead = style === 'aggressive' ? 3 : 4;
        if (lead >= minLead) {
          const styleBonus = style === 'aggressive' ? 26 : style === 'cautious' ? 4 : 12;
          consider(62 + lead * 12 + styleBonus, {
            kind: 'use_item',
            itemIndex,
            targetSeat: leader.seat,
          });
        }
      }
      continue;
    }

    if (item === 'bananaTrap') {
      let bestTarget: SugorokuSeatState | null = null;
      let bestTargetScore = -Infinity;
      for (const opp of opponents) {
        if (opp.tileIndex <= 0) continue;
        if (opp.shielded) {
          // Only aggressive AI considers breaking a shield right near the goal.
          if (style === 'aggressive' && goalIndex - opp.tileIndex <= 5) {
            const stripScore = 66 + opp.tileIndex;
            if (stripScore > bestTargetScore) {
              bestTargetScore = stripScore;
              bestTarget = opp;
            }
          }
          continue;
        }
        const minTile = style === 'aggressive' ? 2 : 4;
        if (opp.tileIndex < minTile && opp.tileIndex <= seat.tileIndex) continue;
        const aheadBonus = opp.tileIndex >= seat.tileIndex ? 24 : 0;
        const nearGoalBonus = goalIndex - opp.tileIndex <= 6 ? 28 : 0;
        const styleBonus = style === 'aggressive' ? 26 : style === 'cautious' ? -12 : 8;
        const tScore = 54 + opp.tileIndex * 1.5 + aheadBonus + nearGoalBonus + styleBonus;
        if (tScore > bestTargetScore) {
          bestTargetScore = tScore;
          bestTarget = opp;
        }
      }
      if (bestTarget !== null) {
        consider(bestTargetScore, {
          kind: 'use_item',
          itemIndex,
          targetSeat: bestTarget.seat,
        });
      }
      continue;
    }

    if (item === 'luckyShield') {
      if (seat.shielded) continue;
      let hazardCount = 0;
      const scanEnd = Math.min(goalIndex - 1, seat.tileIndex + 6);
      for (let t = seat.tileIndex + 1; t <= scanEnd; t += 1) {
        const kind = board[t].kind;
        if (kind === 'slip' || kind === 'rest') {
          hazardCount += 1;
        }
      }
      if (hazardCount > 0) {
        const styleBonus = style === 'cautious' ? 38 : style === 'aggressive' ? -8 : 12;
        consider(56 + hazardCount * 22 + styleBonus, { kind: 'use_item', itemIndex });
      }
      continue;
    }

    if (item === 'doubleDice') {
      if (seat.doubleDiceReady || seat.fixedDiceValue !== null) continue;
      const minDist = snapshot.finishRule === 'overshoot' ? 4 : 7;
      if (distToGoal >= minDist) {
        const styleBonus = style === 'aggressive' ? 16 : style === 'cautious' ? -4 : 6;
        const distanceBonus = distToGoal >= 12 ? 14 : 0;
        consider(72 + distanceBonus + styleBonus, { kind: 'use_item', itemIndex });
      }
    }
  }

  return bestAction ?? { kind: 'roll' };
}
