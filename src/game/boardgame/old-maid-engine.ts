import { cloneTally, countOldMaidEvent, emptyOldMaidTally } from '../entertainment-stats.ts';
import type { OldMaidTally } from '../entertainment-stats.ts';
import { LUDO_COLORS } from './ludo-board.ts';
import { seatColorIndexFor } from './ludo-engine.ts';
import type {
  LudoCharacterProfile,
  LudoExpression,
  LudoPlayerCount,
  LudoStyle,
  OldMaidCard,
  OldMaidCardKind,
  OldMaidEvent,
  OldMaidMatchConfig,
  OldMaidMatchSnapshot,
  OldMaidPhase,
  OldMaidRankingEntry,
  OldMaidReaction,
  OldMaidSeatState,
  OldMaidSpeechEvent,
} from './types.ts';

export const OLD_MAID_PAIR_KINDS: readonly OldMaidCardKind[] = Object.freeze([
  'wheat',
  'tomato',
  'carrot',
  'grape',
  'sunflower',
  'watermelon',
  'cow',
  'hen',
  'pig',
  'fish',
  'honey',
  'windmill',
  'tractor',
] as const);

/** How often an opponent holding the ghost raises it before being drawn from. */
export const OLD_MAID_RAISE_GHOST_CHANCE: Readonly<Record<LudoStyle, number>> = Object.freeze({
  aggressive: 0.7,
  balanced: 0.4,
  cautious: 0.2,
});
/** How often an opponent without the ghost raises an ordinary card. */
export const OLD_MAID_RAISE_DECOY_CHANCE = 0.15;
/** How often an opponent lets a true reaction to the ghost show. */
export const OLD_MAID_TELL_CHANCE: Readonly<Record<LudoStyle, number>> = Object.freeze({
  aggressive: 0.7,
  balanced: 0.5,
  cautious: 0.25,
});
/** How often an opponent acts as if an ordinary card were the ghost. */
export const OLD_MAID_BLUFF_CHANCE: Readonly<Record<LudoStyle, number>> = Object.freeze({
  aggressive: 0.1,
  balanced: 0.1,
  cautious: 0.15,
});
/** Cards left in a two-player match, one against two, when the pair that led there calls the final duel. */
export const OLD_MAID_FINAL_DUEL_CARDS = 3;

const HUMAN_SEAT = 0;

const REACTION_EXPRESSIONS: Readonly<Record<OldMaidSpeechEvent, LudoExpression>> = Object.freeze({
  greet: 'smile',
  pair: 'happy',
  drawGhost: 'sad',
  ghostTaken: 'happy',
  offer: 'smile',
  out: 'happy',
  finalDuel: 'smile',
  last: 'sad',
});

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

/** A roll from 0 to 1 that depends only on the random state and `salt`, and leaves that state alone. */
export function deriveOldMaidRoll(rngState: number, salt: number): number {
  return nextUint32((rngState ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0)[0] / 0x100000000;
}

function copiesPerKind(playerCount: LudoPlayerCount): number {
  return playerCount === 4 ? 4 : 2;
}

/** Card ids are fixed by the deck, so an id always means the same kind: kind by kind, the ghost last. */
export function createOldMaidDeck(playerCount: LudoPlayerCount): OldMaidCard[] {
  const copies = copiesPerKind(playerCount);
  const deck: OldMaidCard[] = OLD_MAID_PAIR_KINDS.flatMap((kind, kindIdx) =>
    Array.from({ length: copies }, (_, copy) => ({ id: kindIdx * copies + copy, kind })),
  );
  deck.push({ id: deck.length, kind: 'ghost' });
  return deck;
}

/** The first seat after `seat` that still holds cards; `seat` itself when no other does. */
export function nextOldMaidSeat(seats: readonly OldMaidSeatState[], seat: number): number {
  for (let step = 1; step < seats.length; step += 1) {
    const candidate = (seat + step) % seats.length;
    if (seats[candidate].hand.length > 0) return candidate;
  }
  return seat;
}

function takeInitialPairs(dealt: readonly OldMaidCard[]): { hand: OldMaidCard[]; pairs: OldMaidCard[][] } {
  const hand: OldMaidCard[] = [];
  const pairs: OldMaidCard[][] = [];
  for (const card of dealt) {
    const match = card.kind === 'ghost' ? -1 : hand.findIndex((held) => held.kind === card.kind);
    if (match < 0) hand.push(card);
    else pairs.push([hand.splice(match, 1)[0], card]);
  }
  return { hand, pairs };
}

function cloneProfile(profile: LudoCharacterProfile): LudoCharacterProfile {
  return {
    role: profile.role,
    gender: profile.gender,
    style: profile.style,
  };
}

function cloneCard(card: OldMaidCard): OldMaidCard {
  return { id: card.id, kind: card.kind };
}

function cloneReaction(reaction: OldMaidReaction): OldMaidReaction {
  return {
    seat: reaction.seat,
    expression: reaction.expression,
    ...(reaction.speechEvent !== undefined ? { speechEvent: reaction.speechEvent } : {}),
  };
}

function cloneEvent(event: OldMaidEvent): OldMaidEvent {
  return {
    seq: event.seq,
    kind: event.kind,
    seat: event.seat,
    ...(event.targetSeat !== undefined ? { targetSeat: event.targetSeat } : {}),
    ...(event.card !== undefined ? { card: cloneCard(event.card) } : {}),
    ...(event.fromIndex !== undefined ? { fromIndex: event.fromIndex } : {}),
    ...(event.wasRaised !== undefined ? { wasRaised: event.wasRaised } : {}),
    ...(event.pairedWith !== undefined ? { pairedWith: cloneCard(event.pairedWith) } : {}),
    ...(event.finishedSeats !== undefined ? { finishedSeats: event.finishedSeats.slice() } : {}),
    ...(event.initialPairs !== undefined
      ? { initialPairs: event.initialPairs.map((pairs) => pairs.map((pair) => pair.map(cloneCard))) }
      : {}),
    reactions: event.reactions.map(cloneReaction),
  };
}

function cloneSeat(seat: OldMaidSeatState): OldMaidSeatState {
  return {
    seat: seat.seat,
    color: seat.color,
    colorIndex: seat.colorIndex,
    isHuman: seat.isHuman,
    ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
    hand: seat.hand.map(cloneCard),
    raisedCardId: seat.raisedCardId,
    pairs: seat.pairs,
    finishRank: seat.finishRank,
  };
}

function cloneRanking(entry: OldMaidRankingEntry): OldMaidRankingEntry {
  return {
    rank: entry.rank,
    seat: entry.seat,
    color: entry.color,
    isHuman: entry.isHuman,
    ...(entry.profile !== undefined ? { profile: cloneProfile(entry.profile) } : {}),
    pairs: entry.pairs,
  };
}

/** Requires every seat to have its finish rank. */
export function computeOldMaidRankings(seats: readonly OldMaidSeatState[]): OldMaidRankingEntry[] {
  return seats
    .map((seat) => ({
      rank: seat.finishRank!,
      seat: seat.seat,
      color: seat.color,
      isHuman: seat.isHuman,
      ...(seat.profile !== undefined ? { profile: cloneProfile(seat.profile) } : {}),
      pairs: seat.pairs,
    }))
    .sort((a, b) => a.rank - b.rank);
}

export class OldMaidMatch {
  private readonly gameId = 'oldMaid' as const;
  private readonly playerCount: LudoPlayerCount;
  private readonly tells: boolean;
  private phase: OldMaidPhase;
  private turnSeat: number;
  private targetSeat: number;
  private turnNumber: number;
  private seats: OldMaidSeatState[];
  private discarded: OldMaidCard[];
  private lastEvent: OldMaidEvent | null;
  private winnerSeat: number | null;
  private rankings: OldMaidRankingEntry[] | null;
  private rngState: number;
  private eventSeq: number;
  private tally: OldMaidTally | undefined = emptyOldMaidTally();

  constructor(config: OldMaidMatchConfig) {
    if (config.gameId !== 'oldMaid') {
      throw new Error(`Invalid Old Maid gameId: ${String(config.gameId)}`);
    }
    if (config.playerCount !== 2 && config.playerCount !== 4) {
      throw new Error(`Invalid Old Maid playerCount: ${String(config.playerCount)}`);
    }
    if (typeof config.tells !== 'boolean') {
      throw new Error(`Invalid Old Maid tells: ${String(config.tells)}`);
    }
    const expectedOpponents = config.playerCount - 1;
    if (!Array.isArray(config.opponents) || config.opponents.length !== expectedOpponents) {
      throw new Error(`Expected ${expectedOpponents} opponents for ${config.playerCount}p Old Maid`);
    }

    this.playerCount = config.playerCount;
    this.tells = config.tells;
    this.turnNumber = 1;
    this.winnerSeat = null;
    this.rankings = null;
    this.rngState = normalizeSeed(config.seed ?? 1);
    this.eventSeq = 0;

    const firstSeat = this.pickIndex(this.playerCount);
    let dealt: { hand: OldMaidCard[]; pairs: OldMaidCard[][] }[];
    do {
      const deck = createOldMaidDeck(this.playerCount);
      this.shuffle(deck);
      const hands: OldMaidCard[][] = Array.from({ length: this.playerCount }, () => []);
      deck.forEach((card, idx) => hands[(firstSeat + idx) % this.playerCount].push(card));
      dealt = hands.map(takeInitialPairs);
      // Dealing again keeps a match from ending before its first turn.
    } while (dealt.filter(({ hand }) => hand.length > 0).length < 2);

    this.seats = dealt.map(({ hand, pairs }, seat) => {
      const colorIndex = seatColorIndexFor(config.playerCount, seat);
      const isHuman = seat === HUMAN_SEAT;
      return {
        seat,
        color: LUDO_COLORS[colorIndex],
        colorIndex,
        isHuman,
        ...(!isHuman ? { profile: cloneProfile(config.opponents[seat - 1]) } : {}),
        hand,
        raisedCardId: null,
        pairs: pairs.length,
        finishRank: null,
      };
    });
    this.discarded = dealt.flatMap(({ pairs }) => pairs.flat());

    const finishedSeats = this.finishEmptyHands(this.seats.map((seat) => seat.seat));
    const startSeat =
      this.seats[firstSeat].hand.length > 0 ? firstSeat : nextOldMaidSeat(this.seats, firstSeat);
    this.beginTurn(startSeat);

    const reactions: OldMaidReaction[] = [];
    for (const seat of finishedSeats) this.react(reactions, seat, 'out');
    this.react(reactions, 1 + this.pickIndex(this.playerCount - 1), 'greet');
    this.reactToNextTurn(reactions);
    this.lastEvent = this.emitEvent({
      kind: 'match_start',
      seat: startSeat,
      ...(finishedSeats.length > 0 ? { finishedSeats } : {}),
      initialPairs: dealt.map(({ pairs }) => pairs),
      reactions,
    });
  }

  static fromSnapshot(snapshot: OldMaidMatchSnapshot): OldMaidMatch {
    const opponents: LudoCharacterProfile[] = [];
    for (let i = 1; i < snapshot.seats.length; i += 1) {
      const p = snapshot.seats[i]?.profile;
      if (!p) throw new Error(`Missing AI profile for seat ${i}`);
      opponents.push(cloneProfile(p));
    }

    const match = new OldMaidMatch({
      gameId: 'oldMaid',
      playerCount: snapshot.playerCount,
      tells: snapshot.tells,
      opponents,
      seed: snapshot.rngState,
    });

    match.phase = snapshot.phase;
    match.turnSeat = snapshot.turnSeat;
    match.targetSeat = snapshot.targetSeat;
    match.turnNumber = snapshot.turnNumber;
    match.seats = snapshot.seats.map(cloneSeat);
    match.discarded = snapshot.discarded.map(cloneCard);
    match.lastEvent = snapshot.lastEvent ? cloneEvent(snapshot.lastEvent) : null;
    match.winnerSeat = snapshot.winnerSeat;
    match.rankings = snapshot.rankings ? snapshot.rankings.map(cloneRanking) : null;
    match.rngState = snapshot.rngState >>> 0;
    match.eventSeq = snapshot.eventSeq;
    match.tally = snapshot.tally && cloneTally(snapshot.tally);
    return match;
  }

  getSnapshot(): OldMaidMatchSnapshot {
    return {
      gameId: this.gameId,
      playerCount: this.playerCount,
      tells: this.tells,
      phase: this.phase,
      turnSeat: this.turnSeat,
      targetSeat: this.targetSeat,
      turnNumber: this.turnNumber,
      seats: this.seats.map(cloneSeat),
      discarded: this.discarded.map(cloneCard),
      lastEvent: this.lastEvent ? cloneEvent(this.lastEvent) : null,
      winnerSeat: this.winnerSeat,
      rankings: this.rankings ? this.rankings.map(cloneRanking) : null,
      rngState: this.rngState,
      eventSeq: this.eventSeq,
      ...(this.tally && { tally: cloneTally(this.tally) }),
    };
  }

  /** Shuffles the player's hand while the player is choosing what to offer. A raised card stays raised. */
  shuffleHand(): void {
    this.assertOffering('shuffle the hand');
    this.shuffle(this.seats[HUMAN_SEAT].hand);
    // There is no event to show, but the new sequence number marks the match as changed for saving.
    this.eventSeq += 1;
  }

  /** Raises one card of the player's hand in place of any other, or lowers it with null. */
  raise(cardId: number | null): void {
    this.assertOffering('raise a card');
    const human = this.seats[HUMAN_SEAT];
    if (cardId !== null && !human.hand.some((card) => card.id === cardId)) {
      throw new Error(`Invalid Old Maid card to raise: ${String(cardId)}`);
    }
    human.raisedCardId = cardId;
    this.eventSeq += 1;
  }

  /** The player lets the next seat draw. */
  confirmOffer(): OldMaidEvent {
    this.assertOffering('confirm the offer');
    const human = this.seats[HUMAN_SEAT];
    const raised = human.hand.find((card) => card.id === human.raisedCardId);
    this.phase = 'awaiting_draw';

    const event = this.emitEvent({
      kind: 'offer',
      seat: HUMAN_SEAT,
      ...(raised !== undefined ? { card: cloneCard(raised) } : {}),
      reactions: [],
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  draw(cardId: number): OldMaidEvent {
    if (this.phase !== 'awaiting_draw') {
      throw new Error(`Cannot draw a card during phase: ${this.phase}`);
    }
    const actor = this.seats[this.turnSeat];
    const target = this.seats[this.targetSeat];
    const fromIndex = target.hand.findIndex((card) => card.id === cardId);
    if (fromIndex < 0) throw new Error(`Invalid Old Maid card to draw: ${String(cardId)}`);

    const activeBefore = this.activeSeats().length;
    const wasRaised = target.raisedCardId === cardId;
    const [card] = target.hand.splice(fromIndex, 1);
    target.raisedCardId = null;

    const match =
      card.kind === 'ghost' ? -1 : actor.hand.findIndex((held) => held.kind === card.kind);
    let pairedWith: OldMaidCard | undefined;
    if (match >= 0) {
      [pairedWith] = actor.hand.splice(match, 1);
      this.discarded.push(pairedWith, card);
      actor.pairs += 1;
    } else {
      actor.hand.push(card);
    }
    // The player must not be able to follow the ghost by its place in an opponent's hand.
    if (!actor.isHuman) this.shuffle(actor.hand);

    // The seat drawn from goes out first when both play their last card.
    const finishedSeats = this.finishEmptyHands([target.seat, actor.seat]);
    const active = this.activeSeats();
    const ended = active.length === 1;

    const reactions: OldMaidReaction[] = [];
    if (ended) {
      active[0].finishRank = this.playerCount;
      this.react(reactions, active[0].seat, 'last');
    }
    for (const seat of finishedSeats) this.react(reactions, seat, 'out');
    this.reactToCard(reactions, actor, target, card, pairedWith !== undefined);
    if (active.length === 2) {
      const cardsLeft = active[0].hand.length + active[1].hand.length;
      const duelStarts =
        activeBefore > 2 ||
        (this.playerCount === 2 &&
          pairedWith !== undefined &&
          cardsLeft === OLD_MAID_FINAL_DUEL_CARDS);
      if (duelStarts) {
        for (const seat of active) this.react(reactions, seat.seat, 'finalDuel');
      }
    }
    if (pairedWith !== undefined) this.react(reactions, actor.seat, 'pair');

    if (ended) {
      this.phase = 'match_end';
      this.rankings = computeOldMaidRankings(this.seats);
      this.winnerSeat = this.rankings[0].seat;
    } else {
      this.turnNumber += 1;
      this.beginTurn(nextOldMaidSeat(this.seats, actor.seat));
      this.reactToNextTurn(reactions);
    }

    const event = this.emitEvent({
      kind: ended ? 'match_end' : 'draw',
      seat: actor.seat,
      targetSeat: target.seat,
      card: cloneCard(card),
      fromIndex,
      ...(wasRaised ? { wasRaised: true } : {}),
      ...(pairedWith !== undefined ? { pairedWith: cloneCard(pairedWith) } : {}),
      ...(finishedSeats.length > 0 ? { finishedSeats } : {}),
      reactions,
    });
    this.lastEvent = event;
    return cloneEvent(event);
  }

  /** The face the seat being drawn from makes while the player has this card selected. */
  tellFor(cardId: number): LudoExpression {
    if (this.phase !== 'awaiting_draw' || this.turnSeat !== HUMAN_SEAT) {
      throw new Error('Tells are only shown while the player chooses a card');
    }
    const target = this.seats[this.targetSeat];
    const card = target.hand.find((held) => held.id === cardId);
    if (!card) throw new Error(`Invalid Old Maid card to read: ${String(cardId)}`);
    if (!this.tells) return 'smile';
    const style = target.profile?.style ?? 'balanced';
    // Both cases use the same face, so it hints at the ghost without proving it.
    const chance = card.kind === 'ghost' ? OLD_MAID_TELL_CHANCE[style] : OLD_MAID_BLUFF_CHANCE[style];
    return deriveOldMaidRoll(this.rngState, cardId) < chance ? 'happy' : 'smile';
  }

  private assertOffering(action: string): void {
    if (this.phase !== 'awaiting_offer') {
      throw new Error(`Cannot ${action} during phase: ${this.phase}`);
    }
  }

  private activeSeats(): OldMaidSeatState[] {
    return this.seats.filter((seat) => seat.hand.length > 0);
  }

  /** Ranks the listed seats that have just run out of cards, in the given order, and returns them. */
  private finishEmptyHands(order: readonly number[]): number[] {
    const finished = order.filter(
      (seat) => this.seats[seat].hand.length === 0 && this.seats[seat].finishRank === null,
    );
    let rank = this.seats.filter((seat) => seat.finishRank !== null).length;
    for (const seat of finished) {
      rank += 1;
      this.seats[seat].finishRank = rank;
    }
    return finished;
  }

  private beginTurn(seat: number): void {
    this.turnSeat = seat;
    this.targetSeat = nextOldMaidSeat(this.seats, seat);
    const target = this.seats[this.targetSeat];
    if (target.isHuman) {
      this.phase = 'awaiting_offer';
      return;
    }
    this.phase = 'awaiting_draw';
    target.raisedCardId = this.chooseRaisedCard(target);
  }

  private chooseRaisedCard(seat: OldMaidSeatState): number | null {
    const ghost = seat.hand.find((card) => card.kind === 'ghost');
    if (ghost) {
      const style = seat.profile?.style ?? 'balanced';
      return this.chance(OLD_MAID_RAISE_GHOST_CHANCE[style]) ? ghost.id : null;
    }
    if (!this.chance(OLD_MAID_RAISE_DECOY_CHANCE)) return null;
    return seat.hand[this.pickIndex(seat.hand.length)].id;
  }

  /** Adds a reaction unless the seat is the player's or already has one; callers go from most to least important. */
  private react(reactions: OldMaidReaction[], seat: number, speechEvent: OldMaidSpeechEvent): void {
    if (this.seats[seat].isHuman || reactions.some((entry) => entry.seat === seat)) return;
    reactions.push({ seat, expression: REACTION_EXPRESSIONS[speechEvent], speechEvent });
  }

  private reactToCard(
    reactions: OldMaidReaction[],
    actor: OldMaidSeatState,
    target: OldMaidSeatState,
    card: OldMaidCard,
    paired: boolean,
  ): void {
    const withPlayer = actor.isHuman || target.isHuman;
    if (card.kind === 'ghost') {
      const shows = (seat: OldMaidSeatState): boolean =>
        withPlayer || (this.tells && this.chance(OLD_MAID_TELL_CHANCE[seat.profile?.style ?? 'balanced']));
      if (shows(actor)) this.react(reactions, actor.seat, 'drawGhost');
      if (shows(target)) this.react(reactions, target.seat, 'ghostTaken');
      return;
    }
    // Pretending is pointless when the pair lies open or when the player gave the card away.
    if (paired || withPlayer || !this.tells) return;
    if (this.chance(OLD_MAID_BLUFF_CHANCE[actor.profile?.style ?? 'balanced'])) {
      this.react(reactions, actor.seat, 'drawGhost');
    }
  }

  /** An opponent invites the player to draw from it. */
  private reactToNextTurn(reactions: OldMaidReaction[]): void {
    if (this.turnSeat === HUMAN_SEAT) this.react(reactions, this.targetSeat, 'offer');
  }

  private chance(probability: number): boolean {
    const [raw, nextState] = nextUint32(this.rngState);
    this.rngState = nextState;
    return raw / 0x100000000 < probability;
  }

  private pickIndex(length: number): number {
    const [raw, nextState] = nextUint32(this.rngState);
    this.rngState = nextState;
    return raw % length;
  }

  private shuffle(cards: OldMaidCard[]): void {
    for (let i = cards.length - 1; i > 0; i -= 1) {
      const j = this.pickIndex(i + 1);
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }

  private emitEvent(payload: Omit<OldMaidEvent, 'seq'>): OldMaidEvent {
    this.eventSeq += 1;
    if (this.tally) countOldMaidEvent(this.tally, payload);
    return {
      seq: this.eventSeq,
      ...payload,
    };
  }
}

export function createOldMaidMatch(config: OldMaidMatchConfig): OldMaidMatch {
  return new OldMaidMatch(config);
}
