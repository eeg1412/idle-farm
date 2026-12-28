import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LUDO_CHARACTER_PROFILES,
  abandonBoardGameMatch,
  boardGameActiveMatch,
  completeBoardGameMatch,
  createLudoMatch,
  createSugorokuMatch,
  resetBoardGameRun,
  startBoardGameMatch,
  validateBoardGameSnapshot,
} from '../src/game/boardgame/index.ts';
import {
  countLudoEvent,
  countMahjongHand,
  countSugorokuEvent,
  emptyLudoTally,
  emptyMahjongTally,
  emptySugorokuTally,
  ludoStats,
  mahjongStats,
  recentMatchLimit,
  recordBoardGameMatch,
  recordMahjongMatch,
  sugorokuStats,
} from '../src/game/entertainment-stats.ts';
import { placeDecoration, plots } from '../src/game/harbor.ts';
import {
  MAHJONG_CHARACTER_PROFILES,
  abandonMahjongMatch,
  completeMahjongMatch,
  createMahjongMatch,
  deserializeMahjongMatch,
  startMahjongMatch,
  validateMahjongSnapshot,
} from '../src/game/mahjong/index.ts';
import { farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const mahjongOpponents = [
  MAHJONG_CHARACTER_PROFILES.tasks.female,
  MAHJONG_CHARACTER_PROFILES.estate.male,
  MAHJONG_CHARACTER_PROFILES.mine.female,
];
const boardOpponents = [
  LUDO_CHARACTER_PROFILES.tasks.female,
  LUDO_CHARACTER_PROFILES.estate.male,
  LUDO_CHARACTER_PROFILES.mine.female,
];
const mahjongConfig = { mode: '4p', length: 'east', opponents: mahjongOpponents, seed: 7 };
const reload = (world) => decodeWorldRecord(encodeWorldRecord(world));
const boardWorld = () => ({ revision: 0, clockMs: 0, decorations: [{ kind: 'boardGameClub' }] });

function worldWithParlor(coins) {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.decorationShells = 1_500n;
  assert.ok(placeDecoration(world, 'mahjongParlor', plots[4].x, plots[4].z, 0, null, null, undefined, {
    cost: 1_500n,
    target: null,
  }));
  world.coins = coins;
  return world;
}

// Ends the match with the player on `humanScore`; the first opponent takes the difference.
function endedMahjong(snapshot, humanScore, tally = snapshot.tally) {
  const snap = structuredClone(snapshot);
  snap.seats[1].score -= humanScore - snap.seats[0].score;
  snap.seats[0].score = humanScore;
  snap.phase = 'match_end';
  snap.pendingWindow = null;
  snap.nextRoundPlan = null;
  snap.matchResult = {
    mode: snap.mode,
    length: snap.length,
    rankings: snap.seats.slice().sort((a, b) => (b.score - a.score) || (a.seat - b.seat)).map((seat, index) => ({
      rank: index + 1,
      seat: seat.seat,
      isHuman: seat.isHuman,
      ...(seat.isHuman ? {} : { profile: seat.profile }),
      score: seat.score,
      delta: 0,
    })),
  };
  if (tally) snap.tally = tally;
  else delete snap.tally;
  return snap;
}

const score = (points, extra = {}) => ({
  yaku: [{ id: 'riichi', han: 1 }, { id: 'dora', han: 2 }], han: 3, fu: 30, yakumanCount: 0, limitTier: 'none',
  totalGain: points, ronPay: points, ...extra,
});
const player = ({ discards = 0, kita = 0, ...extra } = {}) => ({
  seat: 0, seatWind: 1, isRiichi: false, riichiTurnIndex: null, melds: [], ...extra,
  discards: new Array(discards).fill({}), kita: new Array(kita).fill({}),
});

test('a finished hand counts wins, losses, riichi, calls, dora and draws for the player', () => {
  const tally = emptyMahjongTally();
  const count = (result, own, seat) => countMahjongHand(tally, {
    winners: [], tenpaiSeats: [], nagashiSeats: [], ...result, scoreDeltas: [own, 0, 0, 0],
  }, player(seat));
  const win = (...winners) => ({ kind: 'win', winners });

  count(win({ seat: 0, fromSeat: 0, isTsumo: true, score: score(3_900) }), 3_900,
    { seatWind: 0, isRiichi: true, riichiTurnIndex: 3, melds: [{ kind: 'ankan' }], discards: 6, kita: 2 });
  count(win({ seat: 0, fromSeat: 2, isTsumo: false,
    score: score(32_000, { yaku: [{ id: 'daisangen', yakuman: 1 }], yakumanCount: 1, limitTier: 'yakuman' }) }), 32_000,
  { melds: [{ kind: 'pon' }], discards: 10 });
  // The same points keep the earlier best hand.
  count(win({ seat: 0, fromSeat: 1, isTsumo: false, score: score(32_000, { yaku: [
    { id: 'tanyao', han: 1 }, { id: 'akaDora', han: 1 }, { id: 'uraDora', han: 1 }, { id: 'kitaDora', han: 1 },
  ] }) }), 32_000, { discards: 4 });
  // A double ron is one deal-in that pays both winners.
  count(win(
    { seat: 1, fromSeat: 0, isTsumo: false, score: score(2_000) },
    { seat: 2, fromSeat: 0, isTsumo: false, score: score(8_000) },
  ), -10_000, { melds: [{ kind: 'chi' }, { kind: 'kakan' }] });
  count(win({ seat: 3, fromSeat: 0, isTsumo: false, score: score(3_000) }), -3_000,
    { isRiichi: true, riichiTurnIndex: 0, discards: 2 });
  // Neither another seat's tsumo nor a ron between opponents is a deal-in.
  count(win({ seat: 3, fromSeat: 3, isTsumo: true, score: score(4_000) }), -1_000);
  count(win({ seat: 3, fromSeat: 1, isTsumo: false, score: score(1_000) }), 0);
  count({ kind: 'draw', drawKind: 'exhaustive', tenpaiSeats: [0, 2] }, 1_500);
  // Nagashi mangan is recorded by name without becoming a win.
  count({ kind: 'draw', drawKind: 'exhaustive', tenpaiSeats: [1], nagashiSeats: [0] }, 8_000, { seatWind: 0 });
  count({ kind: 'draw', drawKind: 'kyuushu' }, 0);

  assert.deepEqual(tally, {
    hands: 10, wins: 3, tsumoWins: 1, winPoints: 67_900, dealIns: 2, dealInPoints: 13_000, biggestDealIn: 10_000,
    riichiHands: 2, riichiWins: 1, riichiDealIns: 1, riichiWinPoints: 3_900, riichiTurns: 5,
    callHands: 2, callWins: 1, callDealIns: 1, callWinPoints: 32_000,
    tsumoLosses: 1, dealerHands: 2, dealerWins: 1, exhaustiveDraws: 2, tenpaiDraws: 1, abortiveDraws: 1,
    winTurns: 21, doraHan: 5, netPoints: 63_400, chis: 1, pons: 1, kans: 2, kitas: 2, yakumans: 1,
    hits: [0, 1, 1], hitsTaken: [0, 1, 1, 1],
    tiers: { none: 2, yakuman: 1 },
    yaku: {
      riichi: 1, dora: 1, daisangen: 1, tanyao: 1, akaDora: 1, uraDora: 1, kitaDora: 1, nagashiMangan: 1,
    },
    best: { points: 32_000, han: 3, fu: 30, limitTier: 'yakuman', yakumanCount: 1, yaku: ['daisangen'] },
  });
});

test('a mahjong match counts each hand once, and a snapshot without a tally stays without one', () => {
  const match = createMahjongMatch(mahjongConfig);
  let hands = 0;
  for (let i = 0; i < 10_000 && match.phase !== 'match_end'; i++) {
    if (match.phase === 'playing') match.stepAi();
    else if (match.phase === 'awaiting_player_turn') {
      const { drawnTile, hand } = match.seats[0];
      assert.ok(match.playerDiscard((drawnTile ?? hand[0]).id));
    } else if (match.phase === 'awaiting_player_reaction') match.playerPassReaction();
    else {
      hands += 1;
      assert.equal(match.serialize().tally.hands, hands);
      match.advanceNextRound();
    }
  }
  assert.equal(match.phase, 'match_end');
  assert.equal(match.serialize().tally.hands, hands);

  const old = createMahjongMatch(mahjongConfig).serialize();
  delete old.tally;
  const resumed = deserializeMahjongMatch(validateMahjongSnapshot(old));
  for (let i = 0; i < 2_000 && resumed.phase !== 'round_end'; i++) {
    if (resumed.phase === 'playing') resumed.stepAi();
    else if (resumed.phase === 'awaiting_player_turn') {
      const { drawnTile, hand } = resumed.seats[0];
      assert.ok(resumed.playerDiscard((drawnTile ?? hand[0]).id));
    } else resumed.playerPassReaction();
  }
  assert.equal(resumed.phase, 'round_end');
  assert.equal(Object.hasOwn(resumed.serialize(), 'tally'), false);
});

test('completed and abandoned mahjong matches add rank, coins including debt, hands and opponents', () => {
  const world = worldWithParlor(100_000n);
  assert.deepEqual(mahjongStats(world, '4p').ranks, [0, 0, 0, 0]);
  assert.deepEqual(mahjongStats(world, '3p').ranks, [0, 0, 0]);
  assert.equal(Object.hasOwn(world, 'entertainmentStats'), false);

  assert.ok(startMahjongMatch(world, mahjongConfig));
  const active = () => world.mahjong.activeMatch.snapshot;
  const tally = {
    ...emptyMahjongTally(), hands: 5, wins: 1, winPoints: 8_000, biggestDealIn: 3_900, netPoints: -1_000,
    yaku: { riichi: 1, dora: 1 }, tiers: { mangan: 1 }, hits: [0, 1, 0, 2], hitsTaken: [0, 0, 1],
  };

  // A rejected settlement writes nothing.
  assert.equal(completeMahjongMatch(world, active()), false);
  assert.equal(Object.hasOwn(world, 'entertainmentStats'), false);

  assert.ok(completeMahjongMatch(world, endedMahjong(active(), 40_000, tally)));
  let stats = mahjongStats(world, '4p');
  assert.deepEqual([stats.completed, stats.abandoned, stats.netCoins, stats.bestScore], [1, 0, 15_000n, 40_000]);
  assert.deepEqual(stats.ranks, [1, 0, 0, 0]);
  assert.deepEqual(stats.opponents, {
    'tasks:female': { matches: 1, ahead: 1, hits: 1, hitsTaken: 0 },
    'estate:male': { matches: 1, ahead: 1, hits: 0, hitsTaken: 1 },
    'mine:female': { matches: 1, ahead: 1, hits: 2, hitsTaken: 0 },
  });

  // Last place below zero without coins: the whole shortfall counts, also the part kept as debt.
  world.coins = 26_000n;
  assert.ok(startMahjongMatch(world, mahjongConfig));
  assert.ok(completeMahjongMatch(world, endedMahjong(active(), -9_000, tally)));
  stats = mahjongStats(world, '4p');
  assert.equal(world.mahjong.debt, 8_000n);
  assert.equal(stats.netCoins, 15_000n - 34_000n);
  assert.deepEqual([stats.bestScore, stats.worstScore, stats.scoreTotal, stats.busts], [40_000, -9_000, 31_000, 1]);
  assert.deepEqual([stats.streak, stats.bestStreak], [0, 1]);
  assert.deepEqual(stats.variants, { east: { matches: 2, firsts: 1, rankTotal: 5 } });
  assert.deepEqual(stats.recent, [{ rank: 1, players: 4 }, { rank: 4, players: 4 }]);
  assert.deepEqual(stats.ranks, [1, 0, 0, 1]);
  assert.deepEqual(stats.opponents['tasks:female'], { matches: 2, ahead: 1, hits: 2, hitsTaken: 0 });
  // Counts add up, the largest deal-in stays a maximum, and seats mean nothing outside one match.
  assert.deepEqual(stats.tally, {
    ...emptyMahjongTally(), hands: 10, wins: 2, winPoints: 16_000, biggestDealIn: 3_900, netPoints: -2_000,
    yaku: { riichi: 2, dora: 2 }, tiers: { mangan: 2 },
  });

  // Giving up keeps the finished hands but adds no rank or opponent, and ends the streak.
  world.coins = 100_000n;
  stats.streak = 1;
  assert.ok(startMahjongMatch(world, mahjongConfig));
  assert.ok(abandonMahjongMatch(world, { ...structuredClone(active()), tally }));
  stats = mahjongStats(world, '4p');
  assert.deepEqual([stats.completed, stats.abandoned, stats.tally.hands], [2, 1, 15]);
  assert.equal(stats.netCoins, 15_000n - 34_000n - 25_000n);
  assert.deepEqual(stats.ranks, [1, 0, 0, 1]);
  assert.deepEqual([stats.streak, stats.recent.length, stats.variants.east.matches], [0, 2, 2]);
  assert.deepEqual(stats.opponents['tasks:female'], { matches: 2, ahead: 1, hits: 2, hitsTaken: 0 });
  assert.equal(mahjongStats(world, '3p').completed, 0);
});

test('a mahjong match without a tally adds only its result, and the best hand is the highest one', () => {
  const world = {};
  const base = createMahjongMatch(mahjongConfig).serialize();
  const best = (points) => ({ points, han: 3, fu: 30, limitTier: 'none', yakumanCount: 0, yaku: ['riichi'] });
  recordMahjongMatch(world, endedMahjong(base, 40_000, null), 'completed', 15_000n);
  assert.deepEqual(mahjongStats(world, '4p').tally, emptyMahjongTally());
  assert.equal(mahjongStats(world, '4p').completed, 1);
  for (const points of [3_900, 8_000, 2_000]) {
    recordMahjongMatch(world, { ...base, tally: { ...emptyMahjongTally(), best: best(points) } }, 'abandoned', 0n);
  }
  assert.deepEqual(mahjongStats(world, '4p').tally.best, best(8_000));
});

test('only the newest matches are kept in the recent list, newest last', () => {
  const world = {};
  const base = createMahjongMatch(mahjongConfig).serialize();
  recordMahjongMatch(world, endedMahjong(base, -500), 'completed', 0n);
  for (let i = 0; i < recentMatchLimit; i++) recordMahjongMatch(world, endedMahjong(base, 40_000), 'completed', 0n);
  let { recent, streak, bestStreak } = mahjongStats(world, '4p');
  assert.deepEqual(recent, Array.from({ length: recentMatchLimit }, () => ({ rank: 1, players: 4 })));
  assert.deepEqual([streak, bestStreak], [recentMatchLimit, recentMatchLimit]);
  recordMahjongMatch(world, endedMahjong(base, -500), 'completed', 0n);
  ({ recent, streak, bestStreak } = mahjongStats(world, '4p'));
  assert.equal(recent.length, recentMatchLimit);
  assert.deepEqual(recent.at(-1), { rank: 4, players: 4 });
  assert.deepEqual([streak, bestStreak], [0, recentMatchLimit]);
});

test('selling the farm counts an unfinished match as given up and keeps the statistics', () => {
  const world = worldWithParlor(50_000n);
  assert.ok(startMahjongMatch(world, mahjongConfig));
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(world.mahjong, undefined);
  const stats = mahjongStats(world, '4p');
  assert.deepEqual([stats.completed, stats.abandoned, stats.netCoins], [0, 1, -25_000n]);
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.equal(mahjongStats(world, '4p').abandoned, 1);
  assert.deepEqual(reload(world).entertainmentStats, world.entertainmentStats);
});

test('a ludo event counts for whoever acted, and a move does not count its roll again', () => {
  const tally = emptyLudoTally();
  const move = (extra) => ({ isTakeoff: false, isArrival: false, bumpedTargets: [], ...extra });
  countLudoEvent(tally, { kind: 'match_start', seat: 0 });
  countLudoEvent(tally, { kind: 'roll', seat: 0, dice: 6 });
  countLudoEvent(tally, { kind: 'move', seat: 0, dice: 6, move: move({ isTakeoff: true }) });
  countLudoEvent(tally, { kind: 'triple_six', seat: 0, dice: 6 });
  countLudoEvent(tally, { kind: 'no_move', seat: 0, dice: 2 });
  countLudoEvent(tally, { kind: 'move', seat: 0, dice: 3, move: move({
    jumpToStep: 18, shortcutToStep: 30,
    bumpedTargets: [{ seat: 2, viaShortcut: false }, { seat: 2, viaShortcut: true }, { seat: 3, viaShortcut: false }],
  }) });
  countLudoEvent(tally, { kind: 'match_end', seat: 0, dice: 1, move: move({ isArrival: true }) });
  countLudoEvent(tally, { kind: 'roll', seat: 1, dice: 5 });
  countLudoEvent(tally, { kind: 'move', seat: 1, dice: 5, move: move({
    jumpToStep: 9, bumpedTargets: [{ seat: 0, viaShortcut: false }, { seat: 2, viaShortcut: false }],
  }) });
  assert.deepEqual(tally, {
    rolls: 3, dice: [0, 1, 0, 0, 0, 2], tripleSixes: 1, noMoves: 1, takeoffs: 1, jumps: 1, shortcuts: 1,
    bumps: 3, shortcutBumps: 1, bumped: 1, arrivals: 1, hits: [0, 0, 2, 1], hitsTaken: [0, 1],
  });
});

test('a sugoroku event counts dice, bananas, swaps and the tiles moved each way', () => {
  const tally = emptySugorokuTally();
  countSugorokuEvent(tally, { kind: 'roll', seat: 0, dice: [2, 5], surpriseEvent: 'randomSwap', steps: [
    { kind: 'walk', seat: 0, path: [4, 5, 6, 7, 8, 9, 10] },
    { kind: 'boost', seat: 0, fromTile: 10, toTile: 11, reason: 'bumpBoost' },
    { kind: 'swap', moves: [{ seat: 0, fromTile: 11, toTile: 20 }, { seat: 1, fromTile: 20, toTile: 11 }] },
  ] });
  // An exact finish turns the walk and the rocket around at the goal on tile 30.
  countSugorokuEvent(tally, { kind: 'roll', seat: 0, dice: [4], steps: [
    { kind: 'walk', seat: 0, path: [29, 30, 29, 28], bounced: true },
  ] });
  countSugorokuEvent(tally, { kind: 'use_item', seat: 0, usedItem: 'rocketDash', steps: [
    { kind: 'boost', seat: 0, fromTile: 28, toTile: 28, reason: 'rocket' },
  ] });
  // Running past the goal under the other rule simply stops there.
  countSugorokuEvent(tally, { kind: 'match_end', seat: 0, usedItem: 'rocketDash', landedTileKind: 'goal', steps: [
    { kind: 'boost', seat: 0, fromTile: 29, toTile: 30, reason: 'rocket' },
  ] });
  countSugorokuEvent(tally, { kind: 'use_item', seat: 0, usedItem: 'bananaTrap', steps: [
    { kind: 'slip', seat: 2, fromTile: 9, toTile: 6, reason: 'banana' },
  ] });
  countSugorokuEvent(tally, { kind: 'use_item', seat: 1, usedItem: 'bananaTrap', steps: [
    { kind: 'slip', seat: 0, fromTile: 9, toTile: 6, reason: 'banana' },
  ] });
  countSugorokuEvent(tally, { kind: 'use_item', seat: 1, usedItem: 'bananaTrap', steps: [
    { kind: 'shieldBlock', seat: 0, blocked: 'banana' },
  ] });
  // Another seat's roll, item and event are not the player's, but what they do to the player is.
  countSugorokuEvent(tally, { kind: 'roll', seat: 3, dice: [6], surpriseEvent: 'tailwindAll', steps: [
    { kind: 'walk', seat: 3, path: [1, 2, 3, 4, 5, 6] },
    { kind: 'boost', seat: 0, fromTile: 6, toTile: 9, reason: 'event' },
    { kind: 'swap', moves: [{ seat: 1, fromTile: 1, toTile: 2 }, { seat: 2, fromTile: 2, toTile: 1 }] },
  ] });
  assert.deepEqual(tally, {
    rolls: 2, dice: [0, 1, 0, 1, 1, 0], itemsGained: {}, itemsUsed: { rocketDash: 2, bananaTrap: 1 },
    events: { randomSwap: 1 }, boosts: 4, bumpBoosts: 1, slips: 1, rests: 0, bonusRolls: 0, swaps: 1,
    shieldBlocks: 1, bananaHits: 1, bananaTaken: 1, tilesForward: 7 + 1 + 2 + 2 + 1 + 3, tilesBack: 2 + 2 + 3,
    hits: [0, 0, 1], hitsTaken: [0, 1],
  });
});

// Plays a board game to the end and checks its tally against the returned events.
function playLudo(match) {
  const events = [];
  for (let i = 0; i < 20_000 && match.getSnapshot().phase !== 'match_end'; i++) {
    events.push(match.getSnapshot().phase === 'awaiting_roll'
      ? match.rollDice() : match.applyMove(match.getLegalMoves()[0].pieceId));
  }
  const { tally, phase } = match.getSnapshot();
  assert.equal(phase, 'match_end');
  const rolls = events.filter((event) => event.seat === 0 && !event.move);
  const moves = events.filter((event) => event.seat === 0 && event.move).map((event) => event.move);
  const bumpedSeats = moves.flatMap((move) => move.bumpedTargets.map((target) => target.seat));
  assert.equal(tally.rolls, rolls.length);
  assert.deepEqual(tally.dice, [1, 2, 3, 4, 5, 6].map((side) => rolls.filter((event) => event.dice === side).length));
  assert.equal(tally.takeoffs, moves.filter((move) => move.isTakeoff).length);
  assert.equal(tally.arrivals, moves.filter((move) => move.isArrival).length);
  assert.equal(tally.bumps, bumpedSeats.length);
  tally.hits.forEach((amount, seat) => assert.equal(amount, bumpedSeats.filter((other) => other === seat).length));
  assert.equal(tally.hits.reduce((sum, amount) => sum + amount, 0), tally.bumps);
  assert.equal(tally.hitsTaken.reduce((sum, amount) => sum + amount, 0), tally.bumped);
}

function playSugoroku(match) {
  const events = [];
  for (let i = 0; i < 20_000 && match.getSnapshot().phase !== 'match_end'; i++) {
    const action = match.chooseAiAction();
    events.push(action.kind === 'use_item' ? match.useItem(action.itemIndex, action)
      : action.kind === 'skip_turn' ? match.resolveSkipTurn() : match.rollDice());
  }
  const { tally, phase, seats } = match.getSnapshot();
  assert.equal(phase, 'match_end');
  const own = events.filter((event) => event.seat === 0);
  const steps = events.flatMap((event) => event.steps);
  const ownSteps = (kind) => steps.filter((step) => step.kind === kind && step.seat === 0).length;
  const total = (counts) => Object.values(counts).reduce((sum, amount) => sum + amount, 0);
  assert.equal(tally.rolls, own.filter((event) => event.dice).length);
  assert.equal(total(tally.dice), own.flatMap((event) => event.dice ?? []).length);
  assert.equal(total(tally.itemsUsed), own.filter((event) => event.usedItem).length);
  assert.equal(total(tally.events), own.filter((event) => event.surpriseEvent).length);
  assert.equal(total(tally.itemsGained), ownSteps('gainItem'));
  assert.equal(tally.boosts, ownSteps('boost'));
  assert.equal(tally.slips, ownSteps('slip'));
  assert.equal(tally.shieldBlocks, ownSteps('shieldBlock'));
  assert.equal(total(tally.hits), tally.bananaHits);
  assert.equal(total(tally.hitsTaken), tally.bananaTaken);
  // The tiles moved, together with the swaps, lead from the start to where the player ended.
  const swapped = steps.filter((step) => step.kind === 'swap').flatMap((step) => step.moves)
    .filter((move) => move.seat === 0).reduce((sum, move) => sum + move.toTile - move.fromTile, 0);
  assert.equal(tally.tilesForward - tally.tilesBack + swapped, seats[0].tileIndex);
}

test('board game matches count every action once and resume without losing or inventing a tally', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const ludoConfig = { playerCount: 4, takeoffRule: 'fiveOrSix', opponents: boardOpponents, seed };
    const ludo = createLudoMatch(ludoConfig);
    assert.deepEqual(ludo.getSnapshot().tally, emptyLudoTally());
    const first = ludo.getSnapshot();
    playLudo(ludo);
    // An earlier snapshot shares nothing with the running match.
    assert.deepEqual(first.tally, emptyLudoTally());
    assert.deepEqual(validateBoardGameSnapshot(ludo.getSnapshot()).tally, ludo.getSnapshot().tally);

    const sugorokuConfig = {
      gameId: 'sugoroku', playerCount: 4, courseLength: 'standard', finishRule: seed % 2 ? 'overshoot' : 'exact',
      opponents: boardOpponents, seed,
    };
    const sugoroku = createSugorokuMatch(sugorokuConfig);
    const start = sugoroku.getSnapshot();
    playSugoroku(sugoroku);
    assert.deepEqual(start.tally, emptySugorokuTally());
    assert.deepEqual(validateBoardGameSnapshot(sugoroku.getSnapshot()).tally, sugoroku.getSnapshot().tally);
  }

  for (const match of [
    createLudoMatch({ playerCount: 2, takeoffRule: 'sixOnly', opponents: boardOpponents.slice(0, 1), seed: 3 }),
    createSugorokuMatch({ gameId: 'sugoroku', playerCount: 2, courseLength: 'short', finishRule: 'exact',
      opponents: boardOpponents.slice(0, 1), seed: 3 }),
  ]) {
    const old = match.getSnapshot();
    delete old.tally;
    const resumed = match.constructor.fromSnapshot(validateBoardGameSnapshot(old));
    resumed.rollDice();
    assert.equal(Object.hasOwn(resumed.getSnapshot(), 'tally'), false);
  }
});

// Plays the world's current match to the end with the first seed that puts the player on `rank`.
function finishBoardGame(world, config, wantFirst, withTally = true) {
  for (let seed = 1; seed <= 500; seed++) {
    const match = config.gameId === 'sugoroku'
      ? createSugorokuMatch({ ...config, seed }) : createLudoMatch({ ...config, seed });
    if (config.gameId === 'sugoroku') playSugoroku(match);
    else playLudo(match);
    const snapshot = match.getSnapshot();
    const { rank } = snapshot.rankings.find((entry) => entry.isHuman);
    if ((rank === 1) !== wantFirst) continue;
    if (!withTally) delete snapshot.tally;
    assert.ok(startBoardGameMatch(world, { ...config, seed }));
    assert.ok(completeBoardGameMatch(world, snapshot));
    return { rank, tally: snapshot.tally };
  }
  throw new Error('No seed gave the wanted result');
}

test('board game results keep ranks by player count, winning streaks, fastest wins and opponents', () => {
  const world = boardWorld();
  const two = { gameId: 'ludo', playerCount: 2, takeoffRule: 'fiveOrSix', opponents: boardOpponents.slice(0, 1) };
  const four = { gameId: 'ludo', playerCount: 4, takeoffRule: 'fiveOrSix', opponents: boardOpponents };

  finishBoardGame(world, two, true, false);
  assert.equal(ludoStats(world).fastestWin, null);
  assert.deepEqual(ludoStats(world).tally, emptyLudoTally());

  const win = finishBoardGame(world, two, true);
  let stats = ludoStats(world);
  assert.equal(stats.fastestWin, win.tally.rolls);
  assert.deepEqual([stats.completed, stats.streak, stats.bestStreak], [2, 2, 2]);
  assert.deepEqual(stats.ranks2, [2, 0]);
  assert.deepEqual(stats.opponents, { 'tasks:female': {
    matches: 2, ahead: 2, hits: win.tally.hits[1] ?? 0, hitsTaken: win.tally.hitsTaken[1] ?? 0,
  } });
  assert.deepEqual(stats.tally, { ...win.tally, hits: [], hitsTaken: [] });
  assert.equal(stats.mostBumps, win.tally.bumps);
  assert.deepEqual(stats.variants, { fiveOrSix: { matches: 2, firsts: 2, rankTotal: 2 } });

  const loss = finishBoardGame(world, four, false);
  stats = ludoStats(world);
  assert.deepEqual([stats.completed, stats.streak, stats.bestStreak], [3, 0, 2]);
  assert.equal(stats.ranks4[loss.rank - 1], 1);
  assert.deepEqual(stats.variants, { fiveOrSix: { matches: 3, firsts: 2, rankTotal: 2 + loss.rank } });
  assert.deepEqual(stats.recent, [
    { rank: 1, players: 2 }, { rank: 1, players: 2 }, { rank: loss.rank, players: 4 },
  ]);
  assert.equal(stats.fastestWin, win.tally.rolls);

  // Giving up and selling the farm both end the streak.
  finishBoardGame(world, two, true);
  assert.equal(ludoStats(world).streak, 1);
  assert.ok(startBoardGameMatch(world, { ...two, seed: 1 }));
  assert.ok(abandonBoardGameMatch(world));
  assert.deepEqual([ludoStats(world).abandoned, ludoStats(world).streak], [1, 0]);
  assert.ok(startBoardGameMatch(world, { ...two, seed: 1 }));
  resetBoardGameRun(world);
  resetBoardGameRun(world);
  assert.equal(boardGameActiveMatch(world), undefined);
  assert.equal(ludoStats(world).abandoned, 2);
  assert.equal(ludoStats(world).completed, 4);

  const short = {
    gameId: 'sugoroku', playerCount: 4, courseLength: 'short', finishRule: 'overshoot', opponents: boardOpponents,
  };
  const sprint = finishBoardGame(world, short, true);
  assert.deepEqual(sugorokuStats(world).fastestWin, { short: sprint.tally.rolls, standard: null });
  assert.equal(sugorokuStats(world).completed, 1);
  const once = { matches: 1, firsts: 1, rankTotal: 1 };
  assert.deepEqual(sugorokuStats(world).variants, { short: once, overshoot: once });
});

test('giving up a board game records the match as it stands, or as saved when the given one is unusable', () => {
  const config = {
    gameId: 'ludo', playerCount: 2, takeoffRule: 'fiveOrSix', opponents: boardOpponents.slice(0, 1), seed: 5,
  };
  const world = boardWorld();
  assert.equal(abandonBoardGameMatch(world, createLudoMatch(config).getSnapshot()), false);
  assert.equal(Object.hasOwn(world, 'entertainmentStats'), false);

  assert.ok(startBoardGameMatch(world, config));
  const current = boardGameActiveMatch(world).snapshot;
  const tally = { ...emptyLudoTally(), rolls: 4, bumps: 3, hits: [0, 3] };
  assert.ok(abandonBoardGameMatch(world, { ...structuredClone(current), tally }));
  assert.equal(boardGameActiveMatch(world), undefined);
  const stats = ludoStats(world);
  assert.deepEqual([stats.completed, stats.abandoned, stats.mostBumps, stats.fastestWin], [0, 1, 3, null]);
  assert.deepEqual(stats.tally, { ...tally, hits: [] });
  assert.deepEqual([stats.variants, stats.recent, stats.opponents], [{}, [], {}]);

  // The most bumps in one match is a maximum while the total adds up.
  recordBoardGameMatch(world, { ...current, tally: { ...tally, bumps: 1 } }, 'abandoned');
  assert.deepEqual([ludoStats(world).tally.bumps, ludoStats(world).mostBumps], [4, 3]);

  const otherRule = createLudoMatch({ ...config, takeoffRule: 'sixOnly' }).getSnapshot();
  const otherGame = createSugorokuMatch({ gameId: 'sugoroku', playerCount: 2, courseLength: 'short',
    finishRule: 'exact', opponents: boardOpponents.slice(0, 1), seed: 5 }).getSnapshot();
  for (const unusable of [otherRule, otherGame, null, { ...current, tally: { rolls: -1 } }]) {
    const left = boardWorld();
    assert.ok(startBoardGameMatch(left, config));
    left.boardGame.activeMatch.snapshot.tally = { ...emptyLudoTally(), rolls: 2 };
    assert.equal(abandonBoardGameMatch(left, unusable), true);
    assert.equal(Object.hasOwn(left, 'boardGame'), false);
    assert.deepEqual([ludoStats(left).abandoned, ludoStats(left).tally.rolls], [1, 2]);
    assert.equal(sugorokuStats(left).abandoned, 0);
  }
});

test('statistics survive a save round trip; unknown ids are dropped and malformed records rejected', () => {
  const empty = encodeWorldRecord(newWorld(0));
  assert.equal(Object.hasOwn(empty, 'entertainmentStats'), false);
  assert.equal(Object.hasOwn(decodeWorldRecord(empty), 'entertainmentStats'), false);

  const board = boardWorld();
  finishBoardGame(board, { gameId: 'ludo', playerCount: 4, takeoffRule: 'fiveOrSix', opponents: boardOpponents }, true);
  finishBoardGame(board, { gameId: 'sugoroku', playerCount: 2, courseLength: 'standard', finishRule: 'overshoot',
    opponents: boardOpponents.slice(0, 1) }, false);
  recordMahjongMatch(board, endedMahjong(createMahjongMatch(mahjongConfig).serialize(), -500), 'completed', -25_500n);
  const world = newWorld(0);
  world.entertainmentStats = board.entertainmentStats;
  const saved = encodeWorldRecord(world);
  assert.equal(saved.entertainmentStats.mahjong['4p'].netCoins, '-25500');
  assert.deepEqual(decodeWorldRecord(saved).entertainmentStats, world.entertainmentStats);

  const altered = (change) => {
    const record = structuredClone(saved);
    change(record.entertainmentStats);
    return record;
  };
  const cleaned = decodeWorldRecord(altered((stats) => {
    stats.mahjong['4p'].tally.yaku.retired = 3;
    stats.mahjong['4p'].opponents['nobody:female'] = { matches: 1, ahead: 0 };
    stats.mahjong['4p'].variants.retired = { matches: 1 };
    stats.sugoroku.tally.itemsUsed.retired = 2;
    stats.sugoroku.tally.events.retired = 2;
    stats.ludo.tally.retired = 2;
  }));
  assert.deepEqual(cleaned.entertainmentStats, world.entertainmentStats);

  for (const change of [
    (stats) => { stats.mahjong['4p'].netCoins = -25500; },
    (stats) => { stats.mahjong['4p'].completed = -1; },
    (stats) => { stats.mahjong['4p'].ranks = [1, 0, 0]; },
    (stats) => { stats.mahjong['4p'].bestScore = 1.5; },
    (stats) => { stats.ludo.tally.rolls = '3'; },
    (stats) => { stats.ludo.opponents['tasks:female'].ahead = null; },
    (stats) => { stats.ludo.tally.dice = [1, 2]; },
    (stats) => { stats.ludo.mostBumps = null; },
    (stats) => { stats.mahjong['4p'].tally.hits = {}; },
    (stats) => { stats.mahjong['4p'].variants = []; },
    (stats) => { stats.mahjong['4p'].recent = [{ rank: 5, players: 4 }]; },
    (stats) => { stats.sugoroku.fastestWin = 3; },
  ]) {
    assert.throws(() => decodeWorldRecord(altered(change)), { code: 'corrupt-transfer' });
  }
});

test('missing fields read as empty, also in records from before those fields existed', () => {
  const saved = encodeWorldRecord(newWorld(0));
  saved.entertainmentStats = { mahjong: { '4p': {} }, ludo: {}, sugoroku: {} };
  assert.deepEqual(decodeWorldRecord(saved).entertainmentStats, {
    mahjong: { '4p': mahjongStats({}, '4p') }, ludo: ludoStats({}), sugoroku: sugorokuStats({}),
  });

  // The first version kept plain totals for gained items and events, and only the sixes of the ludo dice.
  saved.entertainmentStats.ludo = { completed: 1, tally: { rolls: 9, sixes: 2, bumps: 1 } };
  saved.entertainmentStats.sugoroku = { tally: { rolls: 3, itemsGained: 2, itemsUsed: { rocketDash: 1 }, events: 1 } };
  const { ludo, sugoroku } = decodeWorldRecord(saved).entertainmentStats;
  assert.deepEqual(ludo, { ...ludoStats({}), completed: 1, tally: { ...emptyLudoTally(), rolls: 9, bumps: 1 } });
  assert.deepEqual(sugoroku.tally, { ...emptySugorokuTally(), rolls: 3, itemsUsed: { rocketDash: 1 } });

  const match = createSugorokuMatch({ gameId: 'sugoroku', playerCount: 2, courseLength: 'short', finishRule: 'exact',
    opponents: boardOpponents.slice(0, 1), seed: 3 }).getSnapshot();
  match.tally = { rolls: 3, itemsGained: 2, itemsUsed: {}, events: 1, boosts: 0, slips: 0, shieldBlocks: 0 };
  assert.deepEqual(validateBoardGameSnapshot(match).tally, { ...emptySugorokuTally(), rolls: 3 });
});
