import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LUDO_CHARACTER_PROFILES,
  OldMaidMatch,
  abandonBoardGameMatch,
  boardGameActiveMatch,
  completeBoardGameMatch,
  createOldMaidDeck,
  createOldMaidMatch,
  pickOldMaidDraw,
  resetBoardGameRun,
  saveBoardGameMatch,
  startBoardGameMatch,
  validateBoardGameSnapshot,
} from '../src/game/boardgame/index.ts';
import { emptyOldMaidTally, oldMaidStats } from '../src/game/entertainment-stats.ts';
import { newWorld } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const opponents = [
  LUDO_CHARACTER_PROFILES.tasks.female, // balanced
  LUDO_CHARACTER_PROFILES.estate.male, // aggressive
  LUDO_CHARACTER_PROFILES.mine.female, // cautious
];
const four = { gameId: 'oldMaid', playerCount: 4, tells: true, opponents, seed: 7 };
const two = { ...four, playerCount: 2, opponents: opponents.slice(0, 1) };
const ghostId = 52;
const boardWorld = () => ({ revision: 0, clockMs: 0, decorations: [{ kind: 'boardGameClub' }] });
const throughJson = (snapshot) => JSON.parse(JSON.stringify(snapshot));

/**
 * A match in progress in which the seats hold the given kinds. Every other card has been laid down by the
 * player, and seats without cards went out in seat order.
 */
function snapshotWith(hands, { turnSeat = 0, tells = true, rngState = 1 } = {}) {
  const playerCount = hands.length;
  const snapshot = createOldMaidMatch({
    gameId: 'oldMaid', playerCount, tells, opponents: opponents.slice(0, playerCount - 1),
  }).getSnapshot();
  const deck = createOldMaidDeck(playerCount);
  const take = (kind) => deck.splice(deck.findIndex((card) => card.kind === kind), 1)[0];
  let rank = 0;
  snapshot.seats.forEach((seat, index) => {
    seat.hand = hands[index].map((kind) => take(kind));
    seat.raisedCardId = null;
    seat.pairs = 0;
    seat.finishRank = seat.hand.length > 0 ? null : (rank += 1);
  });
  snapshot.discarded = deck;
  snapshot.seats[0].pairs = deck.length / 2;
  let targetSeat = (turnSeat + 1) % playerCount;
  while (hands[targetSeat].length === 0) targetSeat = (targetSeat + 1) % playerCount;
  Object.assign(snapshot, {
    turnSeat, targetSeat, rngState, lastEvent: null, phase: targetSeat === 0 ? 'awaiting_offer' : 'awaiting_draw',
  });
  return validateBoardGameSnapshot(snapshot);
}
const matchWith = (hands, options) => OldMaidMatch.fromSnapshot(snapshotWith(hands, options));
const cardOf = (match, seat, kind) => match.getSnapshot().seats[seat].hand.find((card) => card.kind === kind).id;

/** Every seat draws by the computer's choice; \`visit\` sees each snapshot before it is played on. */
function playOut(match, visit = () => {}) {
  for (let step = 0; step < 5_000; step += 1) {
    const snapshot = match.getSnapshot();
    visit(snapshot);
    if (snapshot.phase === 'match_end') return snapshot;
    if (snapshot.phase === 'awaiting_offer') match.confirmOffer();
    else match.draw(pickOldMaidDraw(snapshot));
  }
  throw new Error('The match did not end');
}

/** A finished match whose player went out first, or came last. */
function finished(config, won) {
  for (let seed = 1; seed <= 500; seed += 1) {
    const snapshot = playOut(createOldMaidMatch({ ...config, seed }));
    const { rank } = snapshot.rankings.find((entry) => entry.isHuman);
    if (won ? rank === 1 : rank === config.playerCount) return snapshot;
  }
  throw new Error('No seed gave the wanted result');
}

test('the whole deck is dealt and pairs are laid down before the first turn', () => {
  const starts = new Set();
  for (const config of [four, two]) {
    const deck = createOldMaidDeck(config.playerCount);
    assert.equal(deck.length, config.playerCount === 4 ? 53 : 27);
    assert.deepEqual(deck.map((card) => card.id), deck.map((_, index) => index));
    assert.equal(deck.filter((card) => card.kind === 'ghost').length, 1);

    for (let seed = 1; seed <= 40; seed += 1) {
      const snapshot = createOldMaidMatch({ ...config, seed }).getSnapshot();
      const { initialPairs, seat } = snapshot.lastEvent;
      const dealt = snapshot.seats.map((entry, index) => entry.hand.length + initialPairs[index].length * 2);
      assert.equal(dealt.reduce((sum, count) => sum + count, 0), deck.length);
      assert.equal(Math.max(...dealt) - Math.min(...dealt), 1);
      assert.deepEqual(snapshot.seats.map((entry) => entry.pairs), initialPairs.map((pairs) => pairs.length));
      assert.deepEqual(snapshot.discarded, initialPairs.flat(2));
      for (const entry of snapshot.seats) {
        assert.equal(new Set(entry.hand.map((card) => card.kind)).size, entry.hand.length);
      }
      assert.equal(snapshot.tally.pairs, initialPairs[0].length);
      assert.equal(snapshot.phase, snapshot.targetSeat === 0 ? 'awaiting_offer' : 'awaiting_draw');
      assert.deepEqual(validateBoardGameSnapshot(throughJson(snapshot)), snapshot);
      if (config === four) starts.add(seat);
    }
  }
  assert.equal(starts.size, 4);
});

test('a hand dealt as nothing but pairs is out before the first turn', () => {
  // Only the seat with fourteen cards can do this, about once in 4,300 deals.
  let snapshot;
  for (let seed = 1; seed <= 100_000; seed += 1) {
    snapshot = createOldMaidMatch({ ...four, seed }).getSnapshot();
    if (snapshot.lastEvent.finishedSeats) break;
  }
  assert.equal(snapshot.lastEvent.finishedSeats?.length, 1);
  const [out] = snapshot.lastEvent.finishedSeats;
  assert.deepEqual([snapshot.seats[out].hand, snapshot.seats[out].pairs, snapshot.seats[out].finishRank], [[], 7, 1]);
  assert.equal(snapshot.turnSeat, (out + 1) % 4);
  assert.ok(snapshot.seats[snapshot.turnSeat].hand.length > 0);
  if (out !== 0) {
    assert.equal(snapshot.lastEvent.reactions.find((entry) => entry.seat === out).speechEvent, 'out');
  }
  assert.deepEqual(validateBoardGameSnapshot(snapshot), snapshot);
});

test('when both seats play their last card the one drawn from goes out first, and the ghost comes last', () => {
  const match = matchWith([['wheat'], ['wheat'], ['ghost', 'cow'], ['cow']]);
  const first = match.draw(cardOf(match, 1, 'wheat'));
  assert.deepEqual([first.kind, first.seat, first.targetSeat, first.finishedSeats], ['draw', 0, 1, [1, 0]]);
  assert.equal(first.pairedWith.kind, 'wheat');
  assert.deepEqual(first.reactions, [
    { seat: 1, expression: 'happy', speechEvent: 'out' },
    { seat: 2, expression: 'smile', speechEvent: 'finalDuel' },
    { seat: 3, expression: 'smile', speechEvent: 'finalDuel' },
  ]);
  const between = match.getSnapshot();
  assert.deepEqual([between.turnSeat, between.targetSeat, between.winnerSeat], [2, 3, null]);
  assert.deepEqual(between.seats.map((seat) => seat.finishRank), [2, 1, null, null]);
  assert.deepEqual(validateBoardGameSnapshot(between), between);

  const last = match.draw(cardOf(match, 3, 'cow'));
  assert.deepEqual([last.kind, last.finishedSeats], ['match_end', [3]]);
  assert.deepEqual(last.reactions, [
    { seat: 2, expression: 'sad', speechEvent: 'last' },
    { seat: 3, expression: 'happy', speechEvent: 'out' },
  ]);
  const ended = match.getSnapshot();
  assert.deepEqual(ended.rankings.map(({ rank, seat }) => [rank, seat]), [[1, 1], [2, 0], [3, 3], [4, 2]]);
  assert.equal(ended.winnerSeat, 1);
  assert.deepEqual(ended.seats[2].hand, [{ id: ghostId, kind: 'ghost' }]);
  assert.throws(() => match.draw(ghostId));
  assert.deepEqual(validateBoardGameSnapshot(throughJson(ended)), ended);
});

test('the pair that leaves one card against two starts the duel of a two-player match', () => {
  const match = matchWith([['wheat', 'cow'], ['ghost', 'wheat', 'cow']]);
  const event = match.draw(cardOf(match, 1, 'wheat'));
  assert.deepEqual(event.reactions, [{ seat: 1, expression: 'smile', speechEvent: 'finalDuel' }]);
});

test('the player can shuffle, raise one card and then lets the next seat draw', () => {
  const match = matchWith([['ghost', 'cow', 'pig', 'hen'], ['wheat', 'pig'], ['wheat', 'hen'], ['cow']], { turnSeat: 3 });
  const before = match.getSnapshot();
  assert.equal(before.phase, 'awaiting_offer');
  assert.throws(() => match.draw(ghostId));

  match.raise(cardOf(match, 0, 'cow'));
  match.raise(ghostId);
  assert.throws(() => match.raise(cardOf(match, 1, 'wheat')));
  match.shuffleHand();
  const arranged = match.getSnapshot();
  const ids = (snapshot) => snapshot.seats[0].hand.map((card) => card.id).sort((a, b) => a - b);
  assert.deepEqual(ids(arranged), ids(before));
  assert.equal(arranged.seats[0].raisedCardId, ghostId);
  assert.equal(arranged.eventSeq, before.eventSeq + 3);
  assert.deepEqual(validateBoardGameSnapshot(throughJson(arranged)), arranged);

  const offer = match.confirmOffer();
  assert.deepEqual([offer.kind, offer.seat, offer.card], ['offer', 0, { id: ghostId, kind: 'ghost' }]);
  assert.throws(() => match.raise(null));
  assert.throws(() => match.shuffleHand());
  assert.throws(() => match.confirmOffer());
  assert.deepEqual(validateBoardGameSnapshot(match.getSnapshot()), match.getSnapshot());

  const event = match.draw(ghostId);
  assert.equal(event.wasRaised, true);
  assert.equal(match.getSnapshot().seats[0].raisedCardId, null);
  // The ghost passing from the player always shows, and the next seat invites the player to draw.
  assert.deepEqual(event.reactions, [
    { seat: 3, expression: 'sad', speechEvent: 'drawGhost' },
    { seat: 1, expression: 'smile', speechEvent: 'offer' },
  ]);
  assert.deepEqual(match.getSnapshot().tally, {
    ...emptyOldMaidTally(), pairs: before.tally.pairs, ghostsGiven: 1, raises: 1, raisesTaken: 1, hits: [0, 0, 0, 1],
  });
});

test('a ghost the player draws always relieves its holder, also without tells', () => {
  const match = matchWith([['wheat'], ['ghost', 'cow'], ['wheat'], ['cow']], { tells: false });
  const { pairs } = match.getSnapshot().tally;
  const event = match.draw(ghostId);
  assert.equal(event.pairedWith, undefined);
  assert.deepEqual(event.reactions, [{ seat: 1, expression: 'happy', speechEvent: 'ghostTaken' }]);
  assert.deepEqual(match.getSnapshot().tally, {
    ...emptyOldMaidTally(), pairs, ghostsDrawn: 1, hitsTaken: [0, 1],
  });
});

test('between opponents the ghost shows only sometimes, and never without tells', () => {
  const hands = [['wheat'], ['cow'], ['ghost', 'wheat'], ['cow']];
  const shown = (kind, tells) => {
    const counts = { drawGhost: 0, ghostTaken: 0 };
    for (let rngState = 1; rngState <= 400; rngState += 1) {
      const match = matchWith(hands, { turnSeat: 1, tells, rngState });
      const { reactions } = match.draw(cardOf(match, 2, kind));
      if (!tells) assert.deepEqual(reactions, []);
      for (const { speechEvent } of reactions) counts[speechEvent] += 1;
    }
    return counts;
  };

  // Seat 1 is balanced and seat 2 aggressive.
  const ghost = shown('ghost', true);
  assert.ok(ghost.drawGhost > 140 && ghost.drawGhost < 260, `drew ${ghost.drawGhost}`);
  assert.ok(ghost.ghostTaken > 220 && ghost.ghostTaken < 340, `gave ${ghost.ghostTaken}`);
  const wheat = shown('wheat', true);
  assert.ok(wheat.drawGhost > 10 && wheat.drawGhost < 80, `pretended ${wheat.drawGhost}`);
  assert.equal(wheat.ghostTaken, 0);
  assert.deepEqual(shown('ghost', false), { drawGhost: 0, ghostTaken: 0 });
  assert.deepEqual(shown('wheat', false), { drawGhost: 0, ghostTaken: 0 });
});

test('the face for a selected card stays the same, hints at the ghost and leaves the match alone', () => {
  const hands = [['wheat'], ['ghost', 'cow'], ['wheat'], ['cow']];
  const happy = { ghost: 0, cow: 0 };
  for (let rngState = 1; rngState <= 400; rngState += 1) {
    const match = matchWith(hands, { rngState });
    const before = match.getSnapshot();
    const reloaded = OldMaidMatch.fromSnapshot(validateBoardGameSnapshot(throughJson(before)));
    for (const { id, kind } of before.seats[1].hand) {
      const face = match.tellFor(id);
      assert.equal(match.tellFor(id), face);
      assert.equal(reloaded.tellFor(id), face);
      if (face === 'happy') happy[kind] += 1;
    }
    assert.deepEqual(match.getSnapshot(), before);
    const silent = matchWith(hands, { rngState, tells: false });
    assert.equal(silent.tellFor(ghostId), 'smile');
  }
  assert.ok(happy.ghost > 140 && happy.ghost < 260, `ghost ${happy.ghost}`);
  assert.ok(happy.cow > 10 && happy.cow < 80, `cow ${happy.cow}`);

  const match = matchWith(hands);
  assert.throws(() => match.tellFor(match.getSnapshot().seats[2].hand[0].id));
  assert.throws(() => matchWith(hands, { turnSeat: 1 }).tellFor(ghostId));
});

test('opponents choose by position and raised card without looking at the cards', () => {
  const hands = [['cow', 'pig', 'ghost', 'hen'], ['cow'], ['pig'], ['hen']];
  const raisedDraws = (style) => {
    let count = 0;
    for (let rngState = 1; rngState <= 400; rngState += 1) {
      const match = matchWith(hands, { turnSeat: 3, rngState });
      const raised = match.getSnapshot().seats[0].hand[1].id;
      match.raise(raised);
      match.confirmOffer();
      const snapshot = match.getSnapshot();
      snapshot.seats[3].profile.style = style;
      const picked = pickOldMaidDraw(snapshot);
      assert.ok(snapshot.seats[0].hand.some((card) => card.id === picked));
      if (picked === raised) count += 1;

      const relabelled = structuredClone(snapshot);
      const { hand } = relabelled.seats[0];
      const kinds = hand.map((card) => card.kind);
      relabelled.seats[0].hand = hand.map((card, index) => ({ id: card.id, kind: kinds[(index + 1) % kinds.length] }));
      assert.equal(pickOldMaidDraw(relabelled), picked);
    }
    return count;
  };
  // Expected shares: 3 of 6, 1 of 4 and 1/3 of 3 1/3.
  const [aggressive, balanced, cautious] = ['aggressive', 'balanced', 'cautious'].map(raisedDraws);
  assert.ok(aggressive > 160 && aggressive < 240, `aggressive ${aggressive}`);
  assert.ok(balanced > 65 && balanced < 135, `balanced ${balanced}`);
  assert.ok(cautious > 15 && cautious < 65, `cautious ${cautious}`);
  assert.throws(() => pickOldMaidDraw(snapshotWith(hands, { turnSeat: 3 })));
});

test('every position of a match keeps the whole deck, survives a save and resumes the same way', () => {
  for (const config of [four, two]) {
    for (let seed = 1; seed <= 8; seed += 1) {
      const ended = playOut(createOldMaidMatch({ ...config, seed }), (snapshot) => {
        const read = validateBoardGameSnapshot(throughJson(snapshot));
        assert.deepEqual(read, snapshot);
        const seats = snapshot.lastEvent.reactions.map((entry) => entry.seat);
        assert.equal(new Set(seats).size, seats.length);
        assert.equal(seats.includes(0), false);
        if (snapshot.phase === 'match_end') return;
        const [original, resumed] = [snapshot, read].map((from) => {
          const match = OldMaidMatch.fromSnapshot(from);
          if (from.phase === 'awaiting_offer') {
            match.shuffleHand();
            match.confirmOffer();
          }
          match.draw(pickOldMaidDraw(match.getSnapshot()));
          return match.getSnapshot();
        });
        assert.deepEqual(resumed, original);
      });
      const loser = ended.rankings.at(-1);
      assert.equal(loser.rank, config.playerCount);
      assert.deepEqual(ended.seats[loser.seat].hand.map((card) => card.kind), ['ghost']);
      assert.equal(ended.seats.reduce((sum, seat) => sum + seat.pairs, 0), config.playerCount === 4 ? 26 : 13);
    }
  }
});

test('a snapshot with missing, doubled or misplaced cards is rejected', () => {
  const current = snapshotWith([['cow', 'pig'], ['ghost', 'cow'], ['pig', 'wheat', 'hen'], ['wheat', 'hen']]);
  for (const change of [
    (snapshot) => { snapshot.tells = 1; },
    (snapshot) => { snapshot.seats[0].hand.pop(); },
    (snapshot) => { snapshot.seats[0].hand[0] = { ...snapshot.seats[1].hand[0] }; },
    (snapshot) => { snapshot.seats[0].hand[0].kind = 'fish'; },
    (snapshot) => { snapshot.seats[0].hand.push(...snapshot.discarded.splice(0, 2)); snapshot.seats[0].pairs -= 1; },
    (snapshot) => { [snapshot.discarded[1], snapshot.discarded[4]] = [snapshot.discarded[4], snapshot.discarded[1]]; },
    (snapshot) => { snapshot.seats[0].pairs += 1; },
    (snapshot) => { snapshot.seats[0].raisedCardId = snapshot.seats[0].hand[0].id; },
    (snapshot) => { snapshot.seats[1].raisedCardId = snapshot.seats[0].hand[0].id; },
    (snapshot) => { snapshot.seats[2].finishRank = 1; },
    (snapshot) => { snapshot.targetSeat = 2; },
    (snapshot) => { snapshot.turnSeat = 1; },
    (snapshot) => { snapshot.phase = 'awaiting_offer'; },
    (snapshot) => { snapshot.phase = 'match_end'; },
    (snapshot) => { snapshot.winnerSeat = 0; },
    (snapshot) => { snapshot.rngState = 0.5; },
    (snapshot) => { snapshot.tally.raises = -1; },
  ]) {
    const broken = structuredClone(current);
    change(broken);
    assert.throws(() => validateBoardGameSnapshot(broken));
  }
});

test('starting, saving, completing and giving up record the match once', () => {
  const world = boardWorld();
  assert.equal(startBoardGameMatch(world, { ...four, tells: undefined }), false);
  assert.equal(startBoardGameMatch(world, { ...four, opponents: opponents.slice(0, 1) }), false);
  assert.ok(startBoardGameMatch(world, four));
  assert.deepEqual(boardGameActiveMatch(world), {
    gameId: 'oldMaid', snapshot: createOldMaidMatch(four).getSnapshot(),
  });
  const saved = newWorld(0);
  saved.boardGame = world.boardGame;
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(saved)).boardGame, world.boardGame);

  const won = finished(four, true);
  assert.equal(saveBoardGameMatch(world, won), false);
  assert.equal(saveBoardGameMatch(world, createOldMaidMatch({ ...four, tells: false }).getSnapshot()), false);
  assert.ok(saveBoardGameMatch(world, createOldMaidMatch({ ...four, seed: 9 }).getSnapshot()));
  assert.equal(completeBoardGameMatch(world, { ...won, winnerSeat: null }), false);
  assert.ok(completeBoardGameMatch(world, won));
  let stats = oldMaidStats(world);
  assert.deepEqual([stats.completed, stats.streak, stats.ranks4], [1, 1, [1, 0, 0, 0]]);
  assert.deepEqual(stats.tally, { ...won.tally, hits: [], hitsTaken: [] });
  assert.deepEqual(stats.recent, [{ rank: 1, players: 4 }]);
  assert.deepEqual(stats.variants, {});
  assert.deepEqual(stats.opponents['estate:male'], {
    matches: 1, ahead: 1, hits: won.tally.hits[2] ?? 0, hitsTaken: won.tally.hitsTaken[2] ?? 0,
  });

  const lost = finished(two, false);
  assert.ok(startBoardGameMatch(world, two));
  assert.ok(completeBoardGameMatch(world, lost));
  stats = oldMaidStats(world);
  assert.deepEqual([stats.completed, stats.streak, stats.bestStreak, stats.ranks2], [2, 0, 1, [0, 1]]);

  assert.ok(startBoardGameMatch(world, two));
  assert.ok(abandonBoardGameMatch(world));
  assert.ok(startBoardGameMatch(world, two));
  resetBoardGameRun(world);
  assert.equal(oldMaidStats(world).abandoned, 2);

  saved.entertainmentStats = world.entertainmentStats;
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(saved)).entertainmentStats, world.entertainmentStats);
  const record = encodeWorldRecord(newWorld(0));
  record.entertainmentStats = { oldMaid: {} };
  assert.deepEqual(decodeWorldRecord(record).entertainmentStats, { oldMaid: oldMaidStats({}) });
});
