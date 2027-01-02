import { deriveOldMaidRoll } from './old-maid-engine.ts';
import type { LudoStyle, OldMaidMatchSnapshot } from './types.ts';

/** How strongly an opponent is drawn to a raised card; every other card weighs 1. */
export const OLD_MAID_RAISED_WEIGHT: Readonly<Record<LudoStyle, number>> = Object.freeze({
  aggressive: 3,
  balanced: 1,
  cautious: 1 / 3,
});

// Card ids, which salt the rolls for the player's tells, are never negative.
const DRAW_SALT = -2;

/**
 * Chooses the card the seat to draw takes and returns its id. The snapshot shows every hand, so of the
 * other seat only the number of cards and which one is raised may be read here, never what a card is.
 */
export function pickOldMaidDraw(snapshot: OldMaidMatchSnapshot): number {
  if (snapshot.phase !== 'awaiting_draw') {
    throw new Error(`Cannot pick an Old Maid card during phase: ${snapshot.phase}`);
  }
  const style = snapshot.seats[snapshot.turnSeat].profile?.style ?? 'balanced';
  const { hand, raisedCardId } = snapshot.seats[snapshot.targetSeat];
  const weights = hand.map(({ id }) => (id === raisedCardId ? OLD_MAID_RAISED_WEIGHT[style] : 1));
  const total = weights.reduce((sum, weight) => sum + weight, 0);

  let left = deriveOldMaidRoll(snapshot.rngState, DRAW_SALT) * total;
  for (let index = 0; index < hand.length - 1; index += 1) {
    left -= weights[index];
    if (left < 0) return hand[index].id;
  }
  return hand[hand.length - 1].id;
}
