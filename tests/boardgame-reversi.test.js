import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LUDO_CHARACTER_PROFILES,
  REVERSI_CHARACTER_DIFFICULTIES,
  ReversiMatch,
  abandonBoardGameMatch,
  boardGameActiveMatch,
  completeBoardGameMatch,
  computeReversiLegalMoves,
  createReversiMatch,
  createReversiSearch,
  getReversiDifficulty,
  reversiFlips,
  saveBoardGameMatch,
  startBoardGameMatch,
  validateBoardGameSnapshot,
} from '../src/game/boardgame/index.ts';
import { emptyReversiTally, ludoStats, reversiStats } from '../src/game/entertainment-stats.ts';
import { managerIds } from '../src/game/manager-roster.ts';
import { newWorld } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const BLACK = 1;
const WHITE = 2;
const config = {
  gameId: 'reversi', playerCount: 2, firstMove: 'playerFirst',
  opponents: [LUDO_CHARACTER_PROFILES.tasks.male], seed: 7,
};
const boardWorld = () => ({ revision: 0, clockMs: 0, decorations: [{ kind: 'boardGameClub' }] });
const cells = (rows) => [...rows.join('')].map((mark) => '.BW'.indexOf(mark));
const throughJson = (snapshot) => JSON.parse(JSON.stringify(snapshot));

/** A match in progress on the given board, with black to move. */
function matchAt(rows, changes = {}) {
  const snapshot = createReversiMatch({ ...config, ...changes }).getSnapshot();
  snapshot.board = cells(rows);
  for (const seat of snapshot.seats) {
    seat.discCount = snapshot.board.filter((disc) => disc === seat.disc).length;
  }
  snapshot.turnSeat = snapshot.seats.findIndex((seat) => seat.disc === BLACK);
  snapshot.legalMoves = computeReversiLegalMoves(snapshot.board, BLACK);
  const nextTurn = snapshot.board.filter((disc) => disc !== 0).length - 3;
  snapshot.turnNumber = nextTurn % 2 === 1 ? nextTurn : nextTurn + 1;
  snapshot.lastEvent = null;
  return ReversiMatch.fromSnapshot(snapshot);
}

const passRows = [
  'BW......',
  '........',
  '........',
  '...BB...',
  '...BB...',
  '........',
  '........',
  'BW......',
];
const drawRows = [
  '.WBBBBBB',
  'BBBBBBBB',
  'BBBBBBBB',
  'BBBBBBBB',
  'WWWWWWWW',
  'WWWWWWWW',
  'WWWWWWWW',
  'WWWWWWWW',
];

/** Black takes every disc; white has to pass once on the way. */
function finishWithPass(changes) {
  const match = matchAt(passRows, changes);
  match.place(2);
  match.pass();
  match.place(58);
  return match.getSnapshot();
}

function finishDrawn(changes) {
  const match = matchAt(drawRows, changes);
  match.place(0);
  return match.getSnapshot();
}

/** Plays legal cells picked by `seed` until `stop` accepts the position; null when the match ends first. */
function playUntil(seed, stop, visit = () => {}) {
  const match = createReversiMatch({ ...config, seed });
  let roll = seed;
  for (;;) {
    const snapshot = match.getSnapshot();
    visit(snapshot);
    if (stop(snapshot)) return snapshot;
    if (snapshot.phase === 'match_end') return null;
    if (snapshot.legalMoves.length === 0) {
      match.pass();
      continue;
    }
    roll = (Math.imul(roll, 1_103_515_245) + 12_345) >>> 0;
    match.place(snapshot.legalMoves[(roll >>> 16) % snapshot.legalMoves.length].cell);
  }
}

function runSearch(snapshot, budget) {
  const search = createReversiSearch(snapshot);
  for (let steps = 0; steps < 10_000_000; steps += 1) {
    const cell = search.step(budget);
    if (cell !== null) {
      assert.equal(search.step(budget), cell);
      return cell;
    }
  }
  throw new Error('The search did not finish');
}

test('the opening has the crossed centre, black to move and four legal cells', () => {
  const player = createReversiMatch(config).getSnapshot();
  assert.deepEqual([27, 28, 35, 36].map((cell) => player.board[cell]), [WHITE, BLACK, BLACK, WHITE]);
  assert.equal(player.board.filter((disc) => disc !== 0).length, 4);
  assert.deepEqual(player.legalMoves, [
    { cell: 19, flipped: [27] }, { cell: 26, flipped: [27] }, { cell: 37, flipped: [36] }, { cell: 44, flipped: [36] },
  ]);
  assert.deepEqual([player.turnSeat, player.seats[0].disc, player.seats[1].disc], [0, BLACK, WHITE]);
  assert.equal(player.lastEvent.speechEvent, 'greet');

  const opponent = createReversiMatch({ ...config, firstMove: 'opponentFirst' }).getSnapshot();
  assert.deepEqual([opponent.turnSeat, opponent.seats[0].disc, opponent.seats[1].disc], [1, WHITE, BLACK]);
});

test('a placement turns discs over in all eight directions, nearest first', () => {
  const rows = [
    '........',
    '.B.B.B..',
    '..WWW...',
    '.BW.WWB.',
    '..WWW...',
    '.B.B.B..',
    '........',
    '........',
  ];
  const expected = [18, 19, 20, 26, 28, 34, 35, 36, 29];
  assert.deepEqual(reversiFlips(cells(rows), 27, BLACK), expected);
  assert.deepEqual(reversiFlips(cells(rows), 18, BLACK), []);
  assert.deepEqual(reversiFlips(cells(rows), 0, BLACK), []);

  // Taking the last white disc ends the match with empty cells left.
  const match = matchAt(rows);
  const event = match.place(27);
  assert.deepEqual([event.kind, event.seat, event.cell, event.flipped], ['match_end', 0, 27, expected]);
  const ended = match.getSnapshot();
  assert.deepEqual(ended.seats.map((seat) => seat.discCount), [18, 0]);
  assert.deepEqual([ended.winnerSeat, ended.isDraw, ended.legalMoves], [0, false, []]);
  assert.deepEqual(validateBoardGameSnapshot(ended), ended);

  const open = matchAt([...rows.slice(0, 7), '.....BW.']).place(27);
  assert.deepEqual([open.kind, open.speechSeat, open.speechEvent], ['place', 1, 'flipped']);
});

test('a seat without a legal cell passes in a step of its own', () => {
  const match = matchAt(passRows);
  assert.throws(() => match.pass());
  assert.throws(() => match.place(3));
  assert.equal(match.place(2).kind, 'place');
  const stuck = match.getSnapshot();
  assert.deepEqual([stuck.phase, stuck.turnSeat, stuck.legalMoves], ['awaiting_move', 1, []]);
  assert.deepEqual(validateBoardGameSnapshot(throughJson(stuck)), stuck);
  assert.throws(() => createReversiSearch(stuck));
  assert.throws(() => match.place(58));

  const pass = match.pass();
  assert.deepEqual([pass.kind, pass.seat, pass.speechEvent], ['pass', 1, 'pass']);
  const resumed = match.getSnapshot();
  assert.deepEqual([resumed.turnSeat, resumed.legalMoves], [0, [{ cell: 58, flipped: [57] }]]);
  assert.deepEqual(validateBoardGameSnapshot(resumed), resumed);

  assert.equal(match.place(58).kind, 'match_end');
  assert.throws(() => match.pass());
  assert.throws(() => match.place(3));

  // The player's own pass is counted and says nothing.
  const lost = finishWithPass({ firstMove: 'opponentFirst' });
  assert.deepEqual([lost.winnerSeat, lost.lastEvent.speechEvent], [1, 'matchWin']);
  assert.deepEqual(lost.tally, { ...emptyReversiTally(), passes: 1, hitsTaken: [0, 2] });
});

test('equal discs are a draw in which both seats rank first', () => {
  const drawn = finishDrawn();
  assert.deepEqual([drawn.phase, drawn.isDraw, drawn.winnerSeat], ['match_end', true, null]);
  assert.deepEqual(drawn.rankings.map(({ rank, seat, discCount }) => [rank, seat, discCount]), [[1, 0, 32], [1, 1, 32]]);
  assert.equal(drawn.lastEvent.speechEvent, undefined);
  assert.deepEqual(validateBoardGameSnapshot(throughJson(drawn)), drawn);
  assert.throws(() => validateBoardGameSnapshot({ ...drawn, isDraw: false }));
  assert.throws(() => validateBoardGameSnapshot({ ...drawn, winnerSeat: 0 }));
});

test('an opponent says that it leads only once in a match', () => {
  const match = matchAt([
    '........',
    '........',
    '........',
    'WWWWWWWW',
    'WWWWWWWW',
    'WWWWWWWW',
    'BW......',
    'BW......',
  ]);
  assert.equal(match.place(50).speechEvent, 'leading');
  const resumed = ReversiMatch.fromSnapshot(validateBoardGameSnapshot(match.getSnapshot()));
  assert.equal(resumed.place(58).speechEvent, undefined);
  assert.deepEqual(resumed.getSnapshot().seats.map((seat) => seat.saidLeading), [false, true]);
});

test('every position of a match survives a save and resumes the same way', () => {
  for (let seed = 1; seed <= 6; seed += 1) {
    playUntil(seed, (snapshot) => snapshot.phase === 'match_end', (snapshot) => {
      const read = validateBoardGameSnapshot(throughJson(snapshot));
      assert.deepEqual(read, snapshot);
      if (snapshot.phase === 'match_end') return;
      const original = ReversiMatch.fromSnapshot(snapshot);
      const resumed = ReversiMatch.fromSnapshot(read);
      for (const match of [original, resumed]) {
        if (snapshot.legalMoves.length === 0) match.pass();
        else match.place(snapshot.legalMoves[0].cell);
      }
      assert.deepEqual(resumed.getSnapshot(), original.getSnapshot());
    });
  }
});

test('a snapshot that does not fit its own board is rejected', () => {
  const current = playUntil(3, (snapshot) => snapshot.turnNumber >= 20 && snapshot.lastEvent.kind === 'place' &&
    snapshot.legalMoves.length > 0);
  assert.ok(current);
  for (const change of [
    (snapshot) => { snapshot.playerCount = 4; },
    (snapshot) => { snapshot.difficulty = 5; },
    (snapshot) => { snapshot.difficulty = 0; },
    (snapshot) => { snapshot.board.pop(); },
    (snapshot) => { snapshot.board[27] = 0; },
    (snapshot) => { snapshot.board[snapshot.board.indexOf(0)] = 1; },
    (snapshot) => { snapshot.turnSeat = 1 - snapshot.turnSeat; },
    (snapshot) => { snapshot.turnNumber = 2; },
    (snapshot) => { snapshot.seats[0].discCount += 1; },
    (snapshot) => { snapshot.seats[0].disc = 2; },
    (snapshot) => { snapshot.seats[1].profile = { role: 'nobody', gender: 'female', style: 'balanced' }; },
    (snapshot) => { delete snapshot.seats[1].saidBehind; },
    (snapshot) => { snapshot.legalMoves.pop(); },
    (snapshot) => { snapshot.legalMoves[0].flipped = []; },
    (snapshot) => { snapshot.lastEvent.flipped = []; },
    (snapshot) => { snapshot.phase = 'match_end'; },
    (snapshot) => { snapshot.isDraw = true; },
    (snapshot) => { snapshot.winnerSeat = 0; },
    (snapshot) => { snapshot.rngState = -1; },
    (snapshot) => { snapshot.tally.flips = -1; },
  ]) {
    const broken = structuredClone(current);
    change(broken);
    assert.throws(() => validateBoardGameSnapshot(broken));
  }
});

test('the search result does not depend on how the work is split', () => {
  const at = (empties) => (snapshot) => snapshot.turnSeat === 1 && snapshot.legalMoves.length > 2 &&
    snapshot.board.filter((disc) => disc === 0).length <= empties;
  for (const empties of [52, 36, 8]) {
    for (const style of ['aggressive', 'cautious', 'balanced']) {
      const snapshot = Array.from({ length: 20 }, (_, seed) => playUntil(seed + 1, at(empties))).find(Boolean);
      assert.ok(snapshot);
      snapshot.seats[1].profile.style = style;
      const before = structuredClone(snapshot);
      const whole = runSearch(snapshot, Infinity);
      assert.ok(snapshot.legalMoves.some((move) => move.cell === whole));
      assert.equal(runSearch(snapshot, 1), whole);
      assert.equal(runSearch(throughJson(snapshot), 37), whole);
      assert.deepEqual(snapshot, before);
    }
  }
});

test('every manager role and gender has a valid Reversi difficulty tier 1..4', () => {
  for (const role of managerIds) {
    for (const gender of ['female', 'male']) {
      const diff = getReversiDifficulty(role, gender);
      assert.equal(diff, REVERSI_CHARACTER_DIFFICULTIES[role][gender]);
      assert.ok([1, 2, 3, 4].includes(diff));
    }
  }
  assert.equal(createReversiMatch({ ...config, opponents: [LUDO_CHARACTER_PROFILES.livestock.female] }).getSnapshot().difficulty, 1);
  assert.equal(createReversiMatch({ ...config, opponents: [LUDO_CHARACTER_PROFILES.tasks.male] }).getSnapshot().difficulty, 4);
});

test('near the end a tier-4 opponent finds a move with the best final margin', () => {
  const other = (disc) => 3 - disc;
  /** Final discs of `disc` minus the other colour under perfect play, searched without any pruning. */
  const solve = (board, disc) => {
    const moves = computeReversiLegalMoves(board, disc);
    if (moves.length === 0) {
      if (computeReversiLegalMoves(board, other(disc)).length > 0) return -solve(board, other(disc));
      return board.reduce((sum, cell) => sum + (cell === 0 ? 0 : cell === disc ? 1 : -1), 0);
    }
    return Math.max(...moves.map((move) => -solve(after(board, move, disc), other(disc))));
  };
  const after = (board, move, disc) => {
    const next = board.slice();
    for (const cell of [move.cell, ...move.flipped]) next[cell] = disc;
    return next;
  };

  let checked = 0;
  for (let seed = 1; seed <= 12; seed += 1) {
    const snapshot = playUntil(seed, (current) => current.legalMoves.length > 1 &&
      current.board.filter((disc) => disc === 0).length <= 6);
    if (!snapshot) continue;
    const { disc } = snapshot.seats[snapshot.turnSeat];
    const cell = runSearch(snapshot, 50);
    const chosen = snapshot.legalMoves.find((move) => move.cell === cell);
    assert.equal(-solve(after(snapshot.board, chosen, disc), other(disc)), solve(snapshot.board, disc));
    checked += 1;
  }
  assert.ok(checked > 0);
});

test('lower tiers sometimes slip to a secondary move, decided by the saved random state', () => {
  const snapshot = playUntil(2, (current) => current.turnSeat === 1 && current.turnNumber >= 14 && current.legalMoves.length >= 4);
  assert.ok(snapshot);
  snapshot.difficulty = 2;
  const counts = new Map();
  for (let rngState = 1; rngState <= 400; rngState += 1) {
    const cell = runSearch({ ...snapshot, rngState }, 1);
    assert.equal(runSearch({ ...snapshot, rngState }, 100), cell);
    counts.set(cell, (counts.get(cell) ?? 0) + 1);
  }
  assert.equal(counts.size, 2);
  const slips = Math.min(...counts.values()) / 400;
  assert.ok(slips > 0.1 && slips < 0.28, `second choice in ${slips}`);

  // Human auto-play uses steady tier-3 balanced search regardless of the opponent's difficulty.
  const humanTurn = playUntil(2, (current) => current.turnSeat === 0 && current.turnNumber >= 14 && current.legalMoves.length >= 4);
  assert.ok(humanTurn);
  const lowOpp = runSearch({ ...humanTurn, difficulty: 1 }, 50);
  const highOpp = runSearch({ ...humanTurn, difficulty: 4 }, 50);
  assert.equal(lowOpp, highOpp);
});

test('starting, saving and completing follow the rules of the saved match', () => {
  const world = boardWorld();
  assert.equal(startBoardGameMatch(world, { ...config, playerCount: 4,
    opponents: [config.opponents[0], config.opponents[0], config.opponents[0]] }), false);
  assert.equal(startBoardGameMatch(world, { ...config, firstMove: 'black' }), false);
  assert.ok(startBoardGameMatch(world, config));
  assert.deepEqual(boardGameActiveMatch(world), {
    gameId: 'reversi', snapshot: createReversiMatch(config).getSnapshot(),
  });

  const match = ReversiMatch.fromSnapshot(boardGameActiveMatch(world).snapshot);
  match.place(19);
  assert.ok(saveBoardGameMatch(world, match.getSnapshot()));
  assert.equal(saveBoardGameMatch(world, createReversiMatch({ ...config, opponents: [LUDO_CHARACTER_PROFILES.livestock.female] }).getSnapshot()), false);
  assert.equal(saveBoardGameMatch(world, finishDrawn()), false);
  assert.equal(completeBoardGameMatch(world, match.getSnapshot()), false);
  assert.deepEqual(boardGameActiveMatch(world).snapshot, match.getSnapshot());

  const saved = newWorld(0);
  saved.boardGame = world.boardGame;
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(saved)).boardGame, world.boardGame);
});

test('a draw is recorded apart from wins and losses and keeps the winning streak', () => {
  const world = boardWorld();
  const finish = (snapshot, changes = {}) => {
    assert.ok(startBoardGameMatch(world, { ...config, ...changes }));
    assert.ok(completeBoardGameMatch(world, snapshot));
    assert.equal(boardGameActiveMatch(world), undefined);
  };

  finish(finishWithPass());
  let stats = reversiStats(world);
  assert.deepEqual([stats.completed, stats.streak, stats.bestMargin], [1, 1, 10]);

  finish(finishDrawn());
  stats = reversiStats(world);
  assert.deepEqual([stats.completed, stats.draws, stats.streak, stats.bestStreak], [2, 1, 1, 1]);
  assert.deepEqual(stats.ranks2, [1, 0]);
  assert.deepEqual(stats.recent, [{ rank: 1, players: 2 }, { rank: 1, players: 2, draw: true }]);
  assert.deepEqual(stats.opponents, { 'tasks:male': { matches: 2, ahead: 1, hits: 3, hitsTaken: 0 } });

  finish(finishWithPass({ firstMove: 'opponentFirst' }), { firstMove: 'opponentFirst' });
  stats = reversiStats(world);
  assert.deepEqual([stats.completed, stats.draws, stats.streak, stats.bestStreak, stats.bestMargin], [3, 1, 0, 1, 10]);
  assert.deepEqual(stats.ranks2, [1, 1]);
  assert.deepEqual(stats.variants, {
    playerFirst: { matches: 2, firsts: 1, rankTotal: 2, draws: 1 },
    opponentFirst: { matches: 1, firsts: 0, rankTotal: 2, draws: 0 },
    d4: { matches: 3, firsts: 1, rankTotal: 4, draws: 1 },
  });
  assert.deepEqual(stats.opponents, { 'tasks:male': { matches: 3, ahead: 1, hits: 3, hitsTaken: 2 } });
  assert.deepEqual(stats.tally, { ...emptyReversiTally(), flips: 3, bestFlip: 1, corners: 1, passes: 1 });

  assert.ok(startBoardGameMatch(world, config));
  assert.ok(abandonBoardGameMatch(world));
  assert.equal(reversiStats(world).abandoned, 1);
  assert.deepEqual(ludoStats(world), ludoStats({}));

  const saved = newWorld(0);
  saved.entertainmentStats = world.entertainmentStats;
  assert.deepEqual(decodeWorldRecord(encodeWorldRecord(saved)).entertainmentStats, world.entertainmentStats);
});

test('records without the new game read as before, and missing fields read as empty', () => {
  const saved = encodeWorldRecord(newWorld(0));
  saved.entertainmentStats = { ludo: { completed: 1, recent: [{ rank: 1, players: 2 }] } };
  const read = decodeWorldRecord(saved).entertainmentStats;
  assert.deepEqual(read, { ludo: { ...ludoStats({}), completed: 1, recent: [{ rank: 1, players: 2 }] } });

  saved.entertainmentStats = { reversi: {} };
  assert.deepEqual(decodeWorldRecord(saved).entertainmentStats, { reversi: reversiStats({}) });
  saved.entertainmentStats = { reversi: { recent: [{ rank: 1, players: 2, draw: 1 }] } };
  assert.throws(() => decodeWorldRecord(saved), { code: 'corrupt-transfer' });
});
