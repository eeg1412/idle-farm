import { readOldMaidTally } from '../entertainment-stats.ts';
import { LUDO_COLORS } from './ludo-board.ts';
import { seatColorIndexFor } from './ludo-engine.ts';
import {
  OldMaidMatch,
  computeOldMaidRankings,
  createOldMaidDeck,
  nextOldMaidSeat,
} from './old-maid-engine.ts';
import { asBoolean, asExpression, asLudoProfile, asObject, asSafeInt, assertValid } from './save.ts';
import type {
  LudoCharacterProfile,
  LudoPlayerCount,
  OldMaidCard,
  OldMaidEvent,
  OldMaidEventKind,
  OldMaidMatchSnapshot,
  OldMaidPhase,
  OldMaidRankingEntry,
  OldMaidReaction,
  OldMaidSeatState,
  OldMaidSpeechEvent,
} from './types.ts';

const VALID_PHASES: ReadonlySet<string> = new Set<OldMaidPhase>([
  'awaiting_offer',
  'awaiting_draw',
  'match_end',
]);

const VALID_EVENT_KINDS: ReadonlySet<string> = new Set<OldMaidEventKind>([
  'match_start',
  'offer',
  'draw',
  'match_end',
]);

const VALID_SPEECH_EVENTS: ReadonlySet<string> = new Set<OldMaidSpeechEvent>([
  'greet',
  'pair',
  'drawGhost',
  'ghostTaken',
  'offer',
  'out',
  'finalDuel',
  'last',
]);

/** Reads a card and checks that its id stands for its kind in this deck. */
function asCard(value: unknown, deck: readonly OldMaidCard[], field: string): OldMaidCard {
  const obj = asObject(value, field);
  const id = asSafeInt(obj.id, `${field}.id`, 0, deck.length - 1);
  assertValid(obj.kind === deck[id].kind, `${field}.kind`);
  return { id, kind: deck[id].kind };
}

function asCards(value: unknown, deck: readonly OldMaidCard[], field: string): OldMaidCard[] {
  assertValid(Array.isArray(value), field);
  return (value as unknown[]).map((card, idx) => asCard(card, deck, `${field}.${idx}`));
}

function assertPair(first: OldMaidCard, second: OldMaidCard, field: string): void {
  assertValid(first.kind !== 'ghost' && first.kind === second.kind && first.id !== second.id, field);
}

function asSeats(value: unknown, minCount: number, playerCount: LudoPlayerCount, field: string): number[] {
  assertValid(Array.isArray(value) && value.length >= minCount, field);
  const seats = (value as unknown[]).map((seat, idx) =>
    asSafeInt(seat, `${field}.${idx}`, 0, playerCount - 1),
  );
  assertValid(new Set(seats).size === seats.length, field);
  return seats;
}

function asSeat(
  value: unknown,
  expectedSeat: number,
  playerCount: LudoPlayerCount,
  deck: readonly OldMaidCard[],
  field: string,
): OldMaidSeatState {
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

  const hand = asCards(obj.hand, deck, `${field}.hand`);
  // Pairs are laid down at once and never stay in a hand.
  assertValid(new Set(hand.map((card) => card.kind)).size === hand.length, `${field}.hand`);

  let raisedCardId: number | null = null;
  if (obj.raisedCardId !== null) {
    raisedCardId = asSafeInt(obj.raisedCardId, `${field}.raisedCardId`, 0);
    assertValid(hand.some((card) => card.id === raisedCardId), `${field}.raisedCardId`);
  }

  return {
    seat: expectedSeat,
    color: LUDO_COLORS[expectedColorIndex],
    colorIndex: expectedColorIndex,
    isHuman,
    ...(profile !== undefined ? { profile } : {}),
    hand,
    raisedCardId,
    pairs: asSafeInt(obj.pairs, `${field}.pairs`, 0),
    finishRank:
      obj.finishRank === null ? null : asSafeInt(obj.finishRank, `${field}.finishRank`, 1, playerCount),
  };
}

function asReactions(value: unknown, playerCount: LudoPlayerCount, field: string): OldMaidReaction[] {
  assertValid(Array.isArray(value), field);
  const seen = new Set<number>();
  return (value as unknown[]).map((entry, idx) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject(entry, itemField);
    const seat = asSafeInt(obj.seat, `${itemField}.seat`, 1, playerCount - 1);
    assertValid(!seen.has(seat), `${itemField}.seat`);
    seen.add(seat);
    const expression = asExpression(obj.expression, `${itemField}.expression`);
    let speechEvent: OldMaidSpeechEvent | undefined;
    if (obj.speechEvent !== undefined) {
      assertValid(
        typeof obj.speechEvent === 'string' && VALID_SPEECH_EVENTS.has(obj.speechEvent),
        `${itemField}.speechEvent`,
      );
      speechEvent = obj.speechEvent as OldMaidSpeechEvent;
    }
    return { seat, expression, ...(speechEvent !== undefined ? { speechEvent } : {}) };
  });
}

function asEvent(
  value: unknown,
  playerCount: LudoPlayerCount,
  deck: readonly OldMaidCard[],
  field: string,
): OldMaidEvent {
  const obj = asObject(value, field);
  const seq = asSafeInt(obj.seq, `${field}.seq`, 0);
  assertValid(typeof obj.kind === 'string' && VALID_EVENT_KINDS.has(obj.kind), `${field}.kind`);
  const kind = obj.kind as OldMaidEventKind;
  const seat = asSafeInt(obj.seat, `${field}.seat`, 0, playerCount - 1);
  const drawn = kind === 'draw' || kind === 'match_end';

  let targetSeat: number | undefined;
  let fromIndex: number | undefined;
  let wasRaised: boolean | undefined;
  let pairedWith: OldMaidCard | undefined;
  let card: OldMaidCard | undefined;
  if (drawn || obj.card !== undefined) card = asCard(obj.card, deck, `${field}.card`);
  if (drawn) {
    targetSeat = asSafeInt(obj.targetSeat, `${field}.targetSeat`, 0, playerCount - 1);
    assertValid(targetSeat !== seat, `${field}.targetSeat`);
    fromIndex = asSafeInt(obj.fromIndex, `${field}.fromIndex`, 0, deck.length - 1);
    if (obj.wasRaised !== undefined) wasRaised = asBoolean(obj.wasRaised, `${field}.wasRaised`);
    if (obj.pairedWith !== undefined) {
      pairedWith = asCard(obj.pairedWith, deck, `${field}.pairedWith`);
      assertPair(pairedWith, card!, `${field}.pairedWith`);
    }
  }

  let finishedSeats: number[] | undefined;
  if (obj.finishedSeats !== undefined) {
    finishedSeats = asSeats(obj.finishedSeats, 1, playerCount, `${field}.finishedSeats`);
  }

  let initialPairs: OldMaidCard[][][] | undefined;
  if (kind === 'match_start') {
    assertValid(
      Array.isArray(obj.initialPairs) && obj.initialPairs.length === playerCount,
      `${field}.initialPairs`,
    );
    initialPairs = obj.initialPairs.map((pairs: unknown, seatIdx: number) => {
      const seatField = `${field}.initialPairs.${seatIdx}`;
      assertValid(Array.isArray(pairs), seatField);
      return (pairs as unknown[]).map((entry, idx) => {
        const pair = asCards(entry, deck, `${seatField}.${idx}`);
        assertValid(pair.length === 2, `${seatField}.${idx}`);
        assertPair(pair[0], pair[1], `${seatField}.${idx}`);
        return pair;
      });
    });
  }

  return {
    seq,
    kind,
    seat,
    ...(targetSeat !== undefined ? { targetSeat } : {}),
    ...(card !== undefined ? { card } : {}),
    ...(fromIndex !== undefined ? { fromIndex } : {}),
    ...(wasRaised !== undefined ? { wasRaised } : {}),
    ...(pairedWith !== undefined ? { pairedWith } : {}),
    ...(finishedSeats !== undefined ? { finishedSeats } : {}),
    ...(initialPairs !== undefined ? { initialPairs } : {}),
    reactions: asReactions(obj.reactions, playerCount, `${field}.reactions`),
  };
}

function asRankings(
  value: unknown,
  seats: readonly OldMaidSeatState[],
  field: string,
): OldMaidRankingEntry[] {
  const expected = computeOldMaidRankings(seats);
  assertValid(Array.isArray(value) && value.length === expected.length, field);
  return expected.map((entry, idx) => {
    const itemField = `${field}.${idx}`;
    const obj = asObject((value as unknown[])[idx], itemField);
    for (const key of ['rank', 'seat', 'color', 'isHuman', 'pairs'] as const) {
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

export function validateOldMaidSnapshot(obj: Record<string, any>): OldMaidMatchSnapshot {
  assertValid(obj.gameId === 'oldMaid', 'snapshot.gameId');
  assertValid(obj.playerCount === 2 || obj.playerCount === 4, 'snapshot.playerCount');
  const playerCount: LudoPlayerCount = obj.playerCount;
  const tells = asBoolean(obj.tells, 'snapshot.tells');
  assertValid(typeof obj.phase === 'string' && VALID_PHASES.has(obj.phase), 'snapshot.phase');
  const phase = obj.phase as OldMaidPhase;
  const ended = phase === 'match_end';
  const deck = createOldMaidDeck(playerCount);

  assertValid(Array.isArray(obj.seats) && obj.seats.length === playerCount, 'snapshot.seats');
  const seats: OldMaidSeatState[] = obj.seats.map((seat: unknown, idx: number) =>
    asSeat(seat, idx, playerCount, deck, `snapshot.seats.${idx}`),
  );

  const discarded = asCards(obj.discarded, deck, 'snapshot.discarded');
  assertValid(discarded.length % 2 === 0, 'snapshot.discarded');
  for (let i = 0; i < discarded.length; i += 2) {
    assertPair(discarded[i], discarded[i + 1], `snapshot.discarded.${i}`);
  }
  assertValid(
    seats.reduce((sum, seat) => sum + seat.pairs, 0) * 2 === discarded.length,
    'snapshot.discarded',
  );

  // Hands and laid-down pairs together are the whole deck. Ids stand for one card each, so counting them is enough.
  const cards = [...discarded, ...seats.flatMap((seat) => seat.hand)];
  assertValid(
    cards.length === deck.length && new Set(cards.map((card) => card.id)).size === deck.length,
    'snapshot.seats',
  );

  // Seats without cards are ranked from first; the last holder joins them only when the match ends.
  const holders = seats.filter((seat) => seat.hand.length > 0);
  assertValid(ended ? holders.length === 1 : holders.length >= 2, 'snapshot.phase');
  const ranks = seats.filter((seat) => seat.hand.length === 0).map((seat) => seat.finishRank);
  for (let rank = 1; rank <= ranks.length; rank += 1) {
    assertValid(ranks.includes(rank), 'snapshot.seats.finishRank');
  }
  for (const holder of holders) {
    assertValid(
      holder.finishRank === (ended ? playerCount : null),
      `snapshot.seats.${holder.seat}.finishRank`,
    );
  }

  const turnSeat = asSafeInt(obj.turnSeat, 'snapshot.turnSeat', 0, playerCount - 1);
  const targetSeat = asSafeInt(obj.targetSeat, 'snapshot.targetSeat', 0, playerCount - 1);
  assertValid(targetSeat !== turnSeat, 'snapshot.targetSeat');
  if (!ended) {
    assertValid(seats[turnSeat].hand.length > 0, 'snapshot.turnSeat');
    assertValid(targetSeat === nextOldMaidSeat(seats, turnSeat), 'snapshot.targetSeat');
  }
  if (phase === 'awaiting_offer') assertValid(targetSeat === 0, 'snapshot.phase');
  for (const seat of seats) {
    assertValid(
      seat.raisedCardId === null || (!ended && seat.seat === targetSeat),
      `snapshot.seats.${seat.seat}.raisedCardId`,
    );
  }
  const turnNumber = asSafeInt(obj.turnNumber, 'snapshot.turnNumber', 1);

  const lastEvent =
    obj.lastEvent === null ? null : asEvent(obj.lastEvent, playerCount, deck, 'snapshot.lastEvent');

  let winnerSeat: number | null = null;
  let rankings: OldMaidRankingEntry[] | null = null;
  if (ended) {
    rankings = asRankings(obj.rankings, seats, 'snapshot.rankings');
    winnerSeat = rankings[0].seat;
    assertValid(obj.winnerSeat === winnerSeat, 'snapshot.winnerSeat');
  } else {
    assertValid(obj.winnerSeat === null, 'snapshot.winnerSeat');
    assertValid(obj.rankings === null, 'snapshot.rankings');
  }

  const rngState = asSafeInt(obj.rngState, 'snapshot.rngState', 0, 0xffffffff);
  const eventSeq = asSafeInt(obj.eventSeq, 'snapshot.eventSeq', 0);

  const copy: OldMaidMatchSnapshot = {
    gameId: 'oldMaid',
    playerCount,
    tells,
    phase,
    turnSeat,
    targetSeat,
    turnNumber,
    seats,
    discarded,
    lastEvent,
    winnerSeat,
    rankings,
    rngState,
    eventSeq,
    ...(obj.tally !== undefined && { tally: readOldMaidTally(obj.tally, 'snapshot.tally') }),
  };

  // Confirm full round-trip restoration succeeds cleanly.
  OldMaidMatch.fromSnapshot(copy);
  return copy;
}
