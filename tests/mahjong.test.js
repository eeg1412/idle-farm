import assert from 'node:assert/strict';
import test from 'node:test';
import { placeDecoration, plots } from '../src/game/harbor.ts';
import {
  MAHJONG_BUY_IN_3P,
  MAHJONG_BUY_IN_4P,
  MAHJONG_CHARACTER_PROFILES,
  YAKU_CATALOG,
  abandonMahjongMatch,
  buildDeck,
  calcChiitoiShanten,
  calcKokushiShanten,
  calcShanten,
  completeMahjongMatch,
  computeMahjongSettlementPreview,
  createMahjongMatch,
  createSeededRng,
  deserializeMahjongMatch,
  doraFromIndicator,
  evaluateHand,
  getActiveManorCharacters,
  getWaitingTiles,
  isTileActiveInMode,
  mahjongActiveMatch,
  mahjongBuyIn,
  mahjongDebt,
  mahjongEntryCost,
  saveMahjongMatch,
  startMahjongMatch,
  toCounts,
  validateMahjongSnapshot,
} from '../src/game/mahjong/index.ts';
import { managerDefaultGenders, managerIds } from '../src/game/manager-roster.ts';
import { farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import mahjongZh from '../src/locales/zh-CN/mahjong.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const [plotA, plotB] = plots.slice(4, 6);
const reload = (world) => decodeWorldRecord(encodeWorldRecord(world));

const opponents4p = [
  MAHJONG_CHARACTER_PROFILES.tasks.female,
  MAHJONG_CHARACTER_PROFILES.estate.male,
  MAHJONG_CHARACTER_PROFILES.mine.female,
];
const opponents3p = [
  MAHJONG_CHARACTER_PROFILES.research.male,
  MAHJONG_CHARACTER_PROFILES.commerce.female,
];

function tilesOf(types, redIndices = [], startId = 0) {
  const redSet = new Set(redIndices);
  return types.map((type, idx) => (
    redSet.has(idx) ? { id: startId + idx, type, red: true } : { id: startId + idx, type }
  ));
}

function makeWinCtx(overrides = {}) {
  return {
    mode: '4p',
    hand: [],
    winTile: { id: 99, type: 0 },
    melds: [],
    kitaCount: 0,
    isTsumo: false,
    isRiichi: false,
    isDoubleRiichi: false,
    isIppatsu: false,
    isRinshan: false,
    isChankan: false,
    isHaitei: false,
    isHoutei: false,
    isTenhou: false,
    isChiihou: false,
    roundWind: 0,
    seatWind: 1,
    doraIndicators: [33], // dora = 31 (Haku)
    uraDoraIndicators: [33],
    isDealer: false,
    honba: 0,
    riichiSticks: 0,
    ...overrides,
  };
}

function worldWithParlor(coins = 100_000n) {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.decorationShells = 1_500n;
  assert.ok(placeDecoration(world, 'mahjongParlor', plotA.x, plotA.z, 0, null, null, undefined, {
    cost: 1_500n,
    target: null,
  }));
  world.coins = coins;
  return world;
}

function stepMatchOnce(match) {
  if (match.phase === 'playing') {
    match.stepAi();
    return;
  }
  if (match.phase === 'awaiting_player_turn') {
    const actions = match.getPlayerTurnActions();
    if (actions.canTsumo) {
      assert.ok(match.playerTsumo());
      return;
    }
    if (actions.canKita) {
      assert.ok(match.playerKita());
      return;
    }
    const seat = match.seats[0];
    if (actions.riichiDiscards.length > 0) {
      const full = seat.drawnTile ? [...seat.hand, seat.drawnTile] : seat.hand;
      const tile = full.find((t) => t.type === actions.riichiDiscards[0]);
      assert.ok(tile);
      assert.ok(match.playerRiichi(tile.id));
      return;
    }
    if (seat.isRiichi) {
      assert.ok(seat.drawnTile);
      assert.ok(match.playerDiscard(seat.drawnTile.id));
      return;
    }
    const disallowed = new Set(actions.kuikaeDisallowed);
    const candidates = seat.drawnTile ? [seat.drawnTile, ...seat.hand] : seat.hand;
    const discard = candidates.find((t) => !disallowed.has(t.type));
    assert.ok(discard);
    assert.ok(match.playerDiscard(discard.id));
    return;
  }
  if (match.phase === 'awaiting_player_reaction') {
    const react = match.getPlayerReactionActions();
    assert.ok(react);
    if (react.canRon) {
      assert.ok(match.playerRon());
    } else {
      assert.ok(match.playerPassReaction());
    }
    return;
  }
  if (match.phase === 'round_end') {
    assert.ok(match.advanceNextRound());
  }
}

function makeEndedSnapshot(baseSnapshot, humanScore) {
  const snap = structuredClone(baseSnapshot);
  const delta = humanScore - snap.seats[0].score;
  snap.seats[0].score = humanScore;
  snap.seats[1].score -= delta;
  const sorted = snap.seats.slice().sort((a, b) => (b.score - a.score) || (a.seat - b.seat));
  snap.phase = 'match_end';
  snap.pendingWindow = null;
  snap.nextRoundPlan = null;
  snap.matchResult = {
    mode: snap.mode,
    length: snap.length,
    rankings: sorted.map((s, idx) => ({
      rank: idx + 1,
      seat: s.seat,
      isHuman: s.isHuman,
      ...(s.isHuman ? {} : { profile: s.profile }),
      score: s.score,
      delta: 0,
    })),
  };
  return validateMahjongSnapshot(snap);
}

// ---------------------------------------------------------------------------
// 1. Deck & Basic Rules (4P / 3P)
// ---------------------------------------------------------------------------

test('4P and 3P decks, active tiles, dora wrap-around, and opening wall counts match rules', () => {
  const deck4 = buildDeck('4p', createSeededRng(42));
  assert.equal(deck4.length, 136);
  assert.equal(new Set(deck4.map((t) => t.id)).size, 136);
  const counts4 = toCounts(deck4);
  for (let t = 0; t < 34; t++) {
    assert.equal(isTileActiveInMode(t, '4p'), true);
    assert.equal(counts4[t], 4);
  }
  assert.equal(isTileActiveInMode(-1, '4p'), false);
  assert.equal(isTileActiveInMode(34, '4p'), false);
  const reds4 = deck4.filter((t) => t.red).map((t) => t.type).sort((a, b) => a - b);
  assert.deepEqual(reds4, [4, 13, 22]);
  assert.equal(doraFromIndicator(0, '4p'), 1);
  assert.equal(doraFromIndicator(8, '4p'), 0);
  assert.equal(doraFromIndicator(30, '4p'), 27);
  assert.equal(doraFromIndicator(33, '4p'), 31);

  const deck3 = buildDeck('3p', createSeededRng(42));
  assert.equal(deck3.length, 108);
  assert.equal(new Set(deck3.map((t) => t.id)).size, 108);
  const counts3 = toCounts(deck3);
  for (let t = 0; t < 34; t++) {
    const active = !(t >= 1 && t <= 7);
    assert.equal(isTileActiveInMode(t, '3p'), active);
    assert.equal(counts3[t], active ? 4 : 0);
  }
  const reds3 = deck3.filter((t) => t.red).map((t) => t.type).sort((a, b) => a - b);
  assert.deepEqual(reds3, [13, 22]);
  assert.equal(doraFromIndicator(0, '3p'), 8);
  assert.equal(doraFromIndicator(8, '3p'), 0);

  const match4 = createMahjongMatch({ mode: '4p', length: 'east', opponents: opponents4p, seed: 7 });
  const snap4 = match4.serialize();
  assert.equal(match4.playerCount, 4);
  assert.deepEqual(snap4.seats.map((s) => s.score), [25000, 25000, 25000, 25000]);
  assert.equal(snap4.wall.length, 74);
  assert.equal(snap4.liveWallRemaining, 69);
  assert.ok(snap4.dealerSeat >= 0 && snap4.dealerSeat < match4.playerCount);
  assert.equal(snap4.turnSeat, snap4.dealerSeat);
  assert.equal(snap4.phase, snap4.dealerSeat === 0 ? 'awaiting_player_turn' : 'playing');
  for (let s = 0; s < match4.playerCount; s++) {
    assert.equal(snap4.seats[s].hand.length, 13);
    assert.equal(snap4.seats[s].seatWind, (s - snap4.dealerSeat + match4.playerCount) % match4.playerCount);
    if (s === snap4.dealerSeat) {
      assert.notEqual(snap4.seats[s].drawnTile, null);
    } else {
      assert.equal(snap4.seats[s].drawnTile, null);
    }
  }
  assert.equal(snap4.doraIndicators.length, 1);

  const match3 = createMahjongMatch({ mode: '3p', length: 'east', opponents: opponents3p, seed: 7 });
  const snap3 = match3.serialize();
  assert.equal(match3.playerCount, 3);
  assert.deepEqual(snap3.seats.map((s) => s.score), [35000, 35000, 35000]);
  assert.equal(snap3.wall.length, 59);
  assert.equal(snap3.liveWallRemaining, 54);
  assert.ok(snap3.dealerSeat >= 0 && snap3.dealerSeat < match3.playerCount);
  assert.equal(snap3.turnSeat, snap3.dealerSeat);
  assert.equal(snap3.phase, snap3.dealerSeat === 0 ? 'awaiting_player_turn' : 'playing');
  for (let s = 0; s < match3.playerCount; s++) {
    assert.equal(snap3.seats[s].hand.length, 13);
    assert.equal(snap3.seats[s].seatWind, (s - snap3.dealerSeat + match3.playerCount) % match3.playerCount);
    if (s === snap3.dealerSeat) {
      assert.notEqual(snap3.seats[s].drawnTile, null);
    } else {
      assert.equal(snap3.seats[s].drawnTile, null);
    }
  }
});

// ---------------------------------------------------------------------------
// 2. Shanten, Waiting Tiles & Yaku Evaluation
// ---------------------------------------------------------------------------

test('calcShanten and getWaitingTiles handle standard, chiitoitsu, and kokushi shapes', () => {
  // Standard tenpai: 123m 456p 789s 23s 55p -> waits 1s(18), 4s(21)
  const stdTenpai = toCounts(tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13]));
  assert.equal(calcShanten(stdTenpai, 0), 0);
  assert.deepEqual(getWaitingTiles(stdTenpai, 0, '4p'), [18, 21]);
  const stdComplete = toCounts(tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 18, 19, 20, 13, 13]));
  assert.equal(calcShanten(stdComplete, 0), -1);

  // Standard 1-shanten
  const stdOneAway = toCounts(tilesOf([0, 1, 2, 12, 13, 14, 19, 21, 24, 25, 11, 4, 4]));
  assert.equal(calcShanten(stdOneAway, 0), 1);
  assert.deepEqual(getWaitingTiles(stdOneAway, 0, '4p'), []);

  // Chiitoitsu tenpai & 4-of-a-kind penalty
  const chiitoiTenpai = toCounts(tilesOf([0, 0, 4, 4, 10, 10, 16, 16, 19, 19, 25, 25, 31]));
  assert.equal(calcChiitoiShanten(chiitoiTenpai, 0), 0);
  assert.equal(calcShanten(chiitoiTenpai, 0), 0);
  assert.deepEqual(getWaitingTiles(chiitoiTenpai, 0, '4p'), [31]);
  const chiitoiQuad = toCounts(tilesOf([0, 0, 0, 0, 10, 10, 16, 16, 19, 19, 25, 25, 31]));
  assert.equal(calcChiitoiShanten(chiitoiQuad, 0), 2);

  // Kokushi 13-wait & single-wait
  const kokushi13 = toCounts(tilesOf([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]));
  assert.equal(calcKokushiShanten(kokushi13, 0), 0);
  assert.equal(calcShanten(kokushi13, 0), 0);
  assert.deepEqual(getWaitingTiles(kokushi13, 0, '4p'), [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]);

  const kokushi1 = toCounts(tilesOf([0, 0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32]));
  assert.equal(calcKokushiShanten(kokushi1, 0), 0);
  assert.deepEqual(getWaitingTiles(kokushi1, 0, '4p'), [33]);
});

test('evaluateHand scores regular yaku, dora/aka/kita, yakuman, and rejects yaku-less hands', () => {
  // No yaku (even with dora): closed ron with round-wind pair (no pinfu), non-tanyao, no riichi
  const noYaku = evaluateHand(makeWinCtx({
    hand: tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 27, 27]),
    winTile: { id: 90, type: 18 },
    doraIndicators: [26], // dora = 1s(18)
  }));
  assert.equal(noYaku.valid, false);
  assert.deepEqual(noYaku.yaku, []);

  // Riichi + Tanyao + Pinfu + 1 dora + 2 akaDora = 6 han (haneman, 12000 non-dealer ron)
  const riichiPinfu = evaluateHand(makeWinCtx({
    hand: tilesOf([1, 2, 3, 11, 12, 13, 23, 24, 25, 13, 14, 22, 22], [5, 11]),
    winTile: { id: 90, type: 12 },
    isRiichi: true,
    doraIndicators: [0], // dora = 2m(1)
  }));
  assert.equal(riichiPinfu.valid, true);
  assert.equal(riichiPinfu.han, 6);
  assert.equal(riichiPinfu.fu, 30);
  assert.equal(riichiPinfu.doraCount, 1);
  assert.equal(riichiPinfu.akaCount, 2);
  assert.equal(riichiPinfu.limitTier, 'haneman');
  assert.equal(riichiPinfu.ronPay, 12000);
  for (const id of ['riichi', 'tanyao', 'pinfu', 'dora', 'akaDora']) {
    assert.ok(riichiPinfu.yaku.some((y) => y.id === id), id);
  }

  // Open Yakuhai (Haku) + Honitsu (open 2 han) + 1 dora + 2 kitaDora in 3P = 6 han (haneman)
  const openHonitsuKita = evaluateHand(makeWinCtx({
    mode: '3p',
    hand: tilesOf([10, 11, 12, 13, 14, 15, 15, 16, 27, 27]),
    winTile: { id: 90, type: 17 },
    melds: [{ kind: 'pon', tiles: tilesOf([31, 31, 31], [], 50), fromSeat: 1 }],
    kitaCount: 2,
    doraIndicators: [9], // dora = 2p(10)
  }));
  assert.equal(openHonitsuKita.valid, true);
  assert.equal(openHonitsuKita.han, 6);
  assert.equal(openHonitsuKita.doraCount, 1);
  assert.equal(openHonitsuKita.kitaCount, 2);
  assert.equal(openHonitsuKita.limitTier, 'haneman');
  for (const id of ['yakuhaiHaku', 'honitsu', 'dora', 'kitaDora']) {
    assert.ok(openHonitsuKita.yaku.some((y) => y.id === id), id);
  }

  // Chinitsu + Pinfu + Iipeikou = 8 han (baiman, 16000 non-dealer ron)
  const chinitsu = evaluateHand(makeWinCtx({
    hand: tilesOf([18, 19, 20, 20, 21, 22, 23, 24, 25, 24, 25, 26, 26]),
    winTile: { id: 90, type: 23 },
    doraIndicators: [0], // dora = 2m(1)
  }));
  assert.equal(chinitsu.valid, true);
  assert.equal(chinitsu.han, 8);
  assert.equal(chinitsu.limitTier, 'baiman');
  assert.equal(chinitsu.ronPay, 16000);
  for (const id of ['chinitsu', 'pinfu', 'iipeikou']) {
    assert.ok(chinitsu.yaku.some((y) => y.id === id), id);
  }

  // Chiitoitsu + MenzenTsumo = 3 han 25 fu (non-dealer tsumo: 800 / 1600)
  const chiitoi = evaluateHand(makeWinCtx({
    hand: tilesOf([0, 0, 4, 4, 10, 10, 16, 16, 19, 19, 25, 25, 31]),
    winTile: { id: 90, type: 31 },
    isTsumo: true,
    doraIndicators: [2], // dora = 4m(3)
  }));
  assert.equal(chiitoi.valid, true);
  assert.equal(chiitoi.han, 3);
  assert.equal(chiitoi.fu, 25);
  assert.equal(chiitoi.tsumoDealerPay, 1600);
  assert.equal(chiitoi.tsumoNonDealerPay, 800);
  assert.ok(chiitoi.yaku.some((y) => y.id === 'chiitoitsu'));

  // Sanankou (3 closed triplets + sequence win by ron)
  const sanankou = evaluateHand(makeWinCtx({
    hand: tilesOf([1, 1, 1, 13, 13, 13, 25, 25, 25, 21, 22, 27, 27]),
    winTile: { id: 90, type: 23 },
    doraIndicators: [8], // dora = 1m(0)
  }));
  assert.equal(sanankou.valid, true);
  assert.equal(sanankou.han, 2);
  assert.ok(sanankou.yaku.some((y) => y.id === 'sanankou'));

  // Yakuman: Kokushi (1x) & Kokushi 13-wait (2x)
  const kokushi1 = evaluateHand(makeWinCtx({
    hand: tilesOf([0, 0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32]),
    winTile: { id: 90, type: 33 },
  }));
  assert.equal(kokushi1.valid, true);
  assert.equal(kokushi1.yakumanCount, 1);
  assert.equal(kokushi1.limitTier, 'yakuman');
  assert.equal(kokushi1.ronPay, 32000);
  assert.ok(kokushi1.yaku.some((y) => y.id === 'kokushi'));

  const kokushi13 = evaluateHand(makeWinCtx({
    hand: tilesOf([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]),
    winTile: { id: 90, type: 0 },
  }));
  assert.equal(kokushi13.valid, true);
  assert.equal(kokushi13.yakumanCount, 2);
  assert.equal(kokushi13.limitTier, 'doubleYakuman');
  assert.equal(kokushi13.ronPay, 64000);
  assert.ok(kokushi13.yaku.some((y) => y.id === 'kokushi13'));

  // Yakuman: Daisangen
  const daisangen = evaluateHand(makeWinCtx({
    hand: tilesOf([31, 31, 31, 32, 32, 32, 33, 33, 33, 1, 2, 3, 13]),
    winTile: { id: 90, type: 13 },
  }));
  assert.equal(daisangen.valid, true);
  assert.equal(daisangen.yakumanCount, 1);
  assert.equal(daisangen.limitTier, 'yakuman');
  assert.ok(daisangen.yaku.some((y) => y.id === 'daisangen'));

  // Yakuman: Suuankou (tsumo) & Suuankou Tanki (ron 2x)
  const suuankou = evaluateHand(makeWinCtx({
    hand: tilesOf([1, 1, 1, 6, 6, 6, 13, 13, 13, 25, 25, 31, 31]),
    winTile: { id: 90, type: 25 },
    isTsumo: true,
  }));
  assert.equal(suuankou.valid, true);
  assert.equal(suuankou.yakumanCount, 1);
  assert.ok(suuankou.yaku.some((y) => y.id === 'suuankou'));

  const suuankouTanki = evaluateHand(makeWinCtx({
    hand: tilesOf([1, 1, 1, 6, 6, 6, 13, 13, 13, 25, 25, 25, 31]),
    winTile: { id: 90, type: 31 },
  }));
  assert.equal(suuankouTanki.valid, true);
  assert.equal(suuankouTanki.yakumanCount, 2);
  assert.equal(suuankouTanki.limitTier, 'doubleYakuman');
  assert.ok(suuankouTanki.yaku.some((y) => y.id === 'suuankouTanki'));
});

// ---------------------------------------------------------------------------
// 3. Full Match Flow & Special Rules
// ---------------------------------------------------------------------------

test('seeded 4P and 3P East matches run deterministically to match_end with conserved score totals', () => {
  for (const [mode, opponents, expectedSum] of [
    ['4p', opponents4p, 100_000],
    ['3p', opponents3p, 105_000],
  ]) {
    const runMatch = () => {
      const match = createMahjongMatch({ mode, length: 'east', opponents, seed: 2026 });
      let steps = 0;
      let roundsFinished = 0;
      while (match.phase !== 'match_end' && steps < 10_000) {
        if (match.phase === 'round_end') {
          roundsFinished++;
          const sum = match.seats.reduce((acc, s) => acc + s.score, 0) + match.riichiSticks * 1000;
          assert.equal(sum, expectedSum);
        }
        stepMatchOnce(match);
        steps++;
      }
      assert.equal(match.phase, 'match_end', `${mode} failed to finish within step cap`);
      assert.ok(roundsFinished >= 1);
      assert.ok(match.matchResult);
      assert.equal(match.matchResult.rankings.length, match.playerCount);
      assert.deepEqual(
        match.matchResult.rankings.map((r) => r.rank),
        Array.from({ length: match.playerCount }, (_, i) => i + 1),
      );
      const finalSum = match.seats.reduce((acc, s) => acc + s.score, 0);
      assert.equal(finalSum, expectedSum);
      return match.serialize();
    };
    const first = runMatch();
    const second = runMatch();
    assert.deepEqual(first, second);
  }
});

test('tsumogiri, riichi, discard/riichi furiten, calls (chi/pon/ankan/daiminkan), 3P kita, draw, and tsumo settlement work as specified', () => {
  const inertAiTypes = [0, 2, 4, 6, 8, 9, 11, 13, 15, 17, 18, 20, 22];
  const base4 = createMahjongMatch({
    mode: '4p',
    length: 'east',
    opponents: opponents4p,
    seed: 11,
    initialDealerSeat: 0,
  }).serialize();

  // Tsumogiri vs tedashi
  {
    const m1 = deserializeMahjongMatch(structuredClone(base4));
    const drawnId = m1.seats[0].drawnTile.id;
    assert.ok(m1.playerDiscard(drawnId));
    assert.equal(m1.seats[0].discards.at(-1).tsumogiri, true);

    const m2 = deserializeMahjongMatch(structuredClone(base4));
    const handId = m2.seats[0].hand[0].id;
    assert.ok(m2.playerDiscard(handId));
    assert.equal(m2.seats[0].discards.at(-1).tsumogiri, false);
  }

  // Riichi declaration, riichi stick deduction, and discard furiten
  {
    const snap = structuredClone(base4);
    snap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13], [], 0);
    snap.seats[0].drawnTile = { id: 13, type: 33 };
    for (let s = 1; s < 4; s++) snap.seats[s].hand = tilesOf(inertAiTypes, [], 20 * s);
    const match = deserializeMahjongMatch(snap);
    const actions = match.getPlayerTurnActions();
    assert.ok(actions.riichiDiscards.includes(33));
    assert.ok(match.playerRiichi(13));
    assert.equal(match.seats[0].isRiichi, true);
    assert.equal(match.seats[0].discards[0].isRiichi, true);
    assert.equal(match.seats[0].score, 24000);
    assert.equal(match.riichiSticks, 1);

    // Discard furiten: discarding own wait 1s(18) marks discard furiten for all waits (1s & 4s)
    const furitenSnap = structuredClone(base4);
    furitenSnap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13], [], 0);
    furitenSnap.seats[0].drawnTile = { id: 13, type: 18 };
    for (let s = 1; s < 4; s++) furitenSnap.seats[s].hand = tilesOf(inertAiTypes, [], 20 * s);
    const furitenMatch = deserializeMahjongMatch(furitenSnap);
    assert.ok(furitenMatch.playerDiscard(13));
    assert.equal(furitenMatch.seats[0].isDiscardFuriten, true);
    assert.equal(furitenMatch.seats[0].furiten, true);
    const hints = furitenMatch.getCurrentWaitHints(0);
    assert.deepEqual(hints.map((h) => h.tile), [18, 21]);
    assert.ok(hints.every((h) => h.furiten));
  }

  // Passing Ron while in Riichi sets riichiFuriten
  {
    const snap = structuredClone(base4);
    const targetTile = { id: 95, type: 18 };
    snap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13], [], 0);
    snap.seats[0].drawnTile = null;
    snap.seats[0].isRiichi = true;
    snap.seats[3].discards = [{ tile: targetTile, tsumogiri: false, isRiichi: false }];
    snap.phase = 'awaiting_player_reaction';
    snap.turnSeat = 3;
    snap.pendingWindow = {
      kind: 'discard',
      fromSeat: 3,
      targetTile,
      humanOptions: {
        targetTile,
        fromSeat: 3,
        canRon: true,
        canPon: false,
        ponCombos: [],
        canDaiminkan: false,
        chiCombos: [],
      },
      aiDecisions: [],
      ronEligibleSeats: [0],
      waitingTileSeats: [0],
    };
    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));
    assert.ok(match.playerPassReaction());
    assert.equal(match.seats[0].riichiFuriten, true);
    assert.equal(match.seats[0].furiten, true);
  }

  // Chi, Pon, Daiminkan, and Ankan
  {
    // Chi 2p(10) with 3p(11)+4p(12) from kamicha (seat 3)
    const chiSnap = structuredClone(base4);
    const hand = tilesOf([11, 12, 0, 1, 2, 19, 20, 21, 24, 25, 26, 31, 32], [], 0);
    const targetTile = { id: 90, type: 10 };
    chiSnap.seats[0].hand = hand;
    chiSnap.seats[0].drawnTile = null;
    chiSnap.seats[3].discards = [{ tile: targetTile, tsumogiri: false, isRiichi: false }];
    chiSnap.phase = 'awaiting_player_reaction';
    chiSnap.turnSeat = 3;
    chiSnap.pendingWindow = {
      kind: 'discard',
      fromSeat: 3,
      targetTile,
      humanOptions: {
        targetTile,
        fromSeat: 3,
        canRon: false,
        canPon: false,
        ponCombos: [],
        canDaiminkan: false,
        chiCombos: [[hand[0], hand[1]]],
      },
      aiDecisions: [],
      ronEligibleSeats: [],
      waitingTileSeats: [],
    };
    const chiMatch = deserializeMahjongMatch(validateMahjongSnapshot(chiSnap));
    assert.ok(chiMatch.playerChi([hand[0].id, hand[1].id]));
    assert.equal(chiMatch.phase, 'awaiting_player_turn');
    assert.equal(chiMatch.seats[0].melds.length, 1);
    assert.equal(chiMatch.seats[0].melds[0].kind, 'chi');
    assert.equal(chiMatch.seats[3].discards[0].called, true);
    assert.deepEqual(chiMatch.seats[0].kuikaeDisallowed, [10, 13]);

    // Pon Haku(31) from seat 2
    const ponSnap = structuredClone(base4);
    const ponHand = tilesOf([31, 31, 0, 1, 2, 12, 13, 14, 19, 20, 21, 25, 26], [], 0);
    const hakuTarget = { id: 91, type: 31 };
    ponSnap.seats[0].hand = ponHand;
    ponSnap.seats[0].drawnTile = null;
    ponSnap.seats[2].discards = [{ tile: hakuTarget, tsumogiri: false, isRiichi: false }];
    ponSnap.phase = 'awaiting_player_reaction';
    ponSnap.turnSeat = 2;
    ponSnap.pendingWindow = {
      kind: 'discard',
      fromSeat: 2,
      targetTile: hakuTarget,
      humanOptions: {
        targetTile: hakuTarget,
        fromSeat: 2,
        canRon: false,
        canPon: true,
        ponCombos: [[ponHand[0], ponHand[1]]],
        canDaiminkan: false,
        chiCombos: [],
      },
      aiDecisions: [],
      ronEligibleSeats: [],
      waitingTileSeats: [],
    };
    const ponMatch = deserializeMahjongMatch(validateMahjongSnapshot(ponSnap));
    assert.ok(ponMatch.playerPon());
    assert.equal(ponMatch.seats[0].melds[0].kind, 'pon');
    assert.deepEqual(ponMatch.seats[0].kuikaeDisallowed, [31]);

    // Daiminkan Haku(31) from seat 2 -> draws replacement & flips dora on next discard
    const kanSnap = structuredClone(base4);
    const kanHand = tilesOf([31, 31, 31, 0, 1, 2, 12, 13, 14, 19, 20, 21, 25], [], 0);
    kanSnap.seats[0].hand = kanHand;
    kanSnap.seats[0].drawnTile = null;
    kanSnap.seats[2].discards = [{ tile: hakuTarget, tsumogiri: false, isRiichi: false }];
    kanSnap.phase = 'awaiting_player_reaction';
    kanSnap.turnSeat = 2;
    kanSnap.pendingWindow = {
      kind: 'discard',
      fromSeat: 2,
      targetTile: hakuTarget,
      humanOptions: {
        targetTile: hakuTarget,
        fromSeat: 2,
        canRon: false,
        canPon: true,
        ponCombos: [[kanHand[0], kanHand[1]]],
        canDaiminkan: true,
        chiCombos: [],
      },
      aiDecisions: [],
      ronEligibleSeats: [],
      waitingTileSeats: [],
    };
    const kanMatch = deserializeMahjongMatch(validateMahjongSnapshot(kanSnap));
    assert.ok(kanMatch.playerDaiminkan());
    assert.equal(kanMatch.seats[0].melds[0].kind, 'daiminkan');
    assert.equal(kanMatch.totalKans, 1);
    assert.notEqual(kanMatch.seats[0].drawnTile, null);
    assert.equal(kanMatch.doraIndicators.length, 1);
    assert.ok(kanMatch.playerDiscard(kanMatch.seats[0].drawnTile.id));
    assert.equal(kanMatch.doraIndicators.length, 2);

    // Ankan Haku(31) -> reveals dora immediately and draws replacement
    const ankanSnap = structuredClone(base4);
    ankanSnap.seats[0].hand = tilesOf([31, 31, 31, 0, 1, 2, 12, 13, 14, 19, 20, 21, 25], [], 0);
    ankanSnap.seats[0].drawnTile = { id: 13, type: 31 };
    for (let s = 1; s < 4; s++) ankanSnap.seats[s].hand = tilesOf(inertAiTypes, [], 20 * s);
    const ankanMatch = deserializeMahjongMatch(ankanSnap);
    assert.deepEqual(ankanMatch.getPlayerTurnActions().ankanTypes, [31]);
    assert.ok(ankanMatch.playerAnkan(31));
    assert.equal(ankanMatch.seats[0].melds[0].kind, 'ankan');
    assert.equal(ankanMatch.totalKans, 1);
    assert.equal(ankanMatch.doraIndicators.length, 2);
    assert.notEqual(ankanMatch.seats[0].drawnTile, null);
  }

  // 3P Kita (North extraction draws replacement tile)
  {
    const base3 = createMahjongMatch({
      mode: '3p',
      length: 'east',
      opponents: opponents3p,
      seed: 19,
      initialDealerSeat: 0,
    }).serialize();
    const inert3p = [0, 8, 9, 11, 13, 15, 17, 18, 20, 22, 24, 26, 31];
    base3.seats[0].drawnTile = { id: base3.seats[0].drawnTile.id, type: 30 };
    base3.seats[1].hand = tilesOf(inert3p, [], 20);
    base3.seats[2].hand = tilesOf(inert3p, [], 40);
    const match3 = deserializeMahjongMatch(base3);
    const wallBefore = match3.liveWallRemaining;
    assert.equal(match3.getPlayerTurnActions().canKita, true);
    assert.ok(match3.playerKita());
    assert.equal(match3.seats[0].kita.length, 1);
    assert.equal(match3.seats[0].kita[0].type, 30);
    assert.equal(match3.liveWallRemaining, wallBefore - 1);
    assert.notEqual(match3.seats[0].drawnTile, null);
  }

  // Exhaustive draw noten payments (discard simple 6m so Nagashi Mangan is not triggered)
  {
    const drawSnap = structuredClone(base4);
    drawSnap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13], [], 0);
    drawSnap.seats[0].drawnTile = { id: 13, type: 5 };
    for (let s = 1; s < 4; s++) drawSnap.seats[s].hand = tilesOf(inertAiTypes, [], 20 * s);
    drawSnap.wallFrontIdx = drawSnap.wallBackIdx - 3;
    drawSnap.liveWallRemaining = 0;
    const drawMatch = deserializeMahjongMatch(validateMahjongSnapshot(drawSnap));
    assert.ok(drawMatch.playerDiscard(13));
    assert.equal(drawMatch.phase, 'round_end');
    assert.equal(drawMatch.roundResult.kind, 'draw');
    assert.equal(drawMatch.roundResult.drawKind, 'exhaustive');
    assert.deepEqual(drawMatch.roundResult.tenpaiSeats, [0]);
    assert.deepEqual(drawMatch.roundResult.scoreDeltas, [3000, -1000, -1000, -1000]);
    assert.equal(drawMatch.roundResult.dealerContinues, true);
  }

  // Tsumo win settlement (dealer MenzenTsumo + Pinfu = 2 han 20 fu -> 700 all)
  {
    const winSnap = structuredClone(base4);
    winSnap.isFirstGoAround = [false, false, false, false];
    winSnap.doraIndicators = [33];
    winSnap.uraDoraIndicators = [33];
    winSnap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13], [], 0);
    winSnap.seats[0].drawnTile = { id: 13, type: 18 };
    const winMatch = deserializeMahjongMatch(validateMahjongSnapshot(winSnap));
    assert.equal(winMatch.getPlayerTurnActions().canTsumo, true);
    assert.ok(winMatch.playerTsumo());
    assert.equal(winMatch.phase, 'round_end');
    assert.equal(winMatch.roundResult.kind, 'win');
    assert.deepEqual(winMatch.roundResult.scoreDeltas, [2100, -700, -700, -700]);
    assert.deepEqual(winMatch.roundResult.scoresAfter, [27100, 24300, 24300, 24300]);
    assert.equal(winMatch.roundResult.dealerContinues, true);
  }
});

test('WaitHint exposes han/limitTier/yakumanCount, honors assumeRiichi preview, and getDiscardTenpaiHints maps tenpai discards', () => {
  const base4 = createMahjongMatch({
    mode: '4p',
    length: 'east',
    opponents: opponents4p,
    seed: 11,
    initialDealerSeat: 0,
  }).serialize();

  // 1. Closed yaku-less tenpai: assumeRiichi=false -> hasYaku:false/han:0; assumeRiichi=true -> riichi (1 han) or doubleRiichi (2 han), without leaking ura-dora
  {
    const snap = structuredClone(base4);
    snap.doraIndicators = [31]; // dora = Hatsu(32), not in hand/waits
    snap.uraDoraIndicators = [26]; // ura-dora = 1s(18), must NOT leak into preview han
    snap.isFirstGoAround = [false, false, false, false];
    snap.seats[0].hand = tilesOf([0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 27, 27], [], 0);
    snap.seats[0].drawnTile = { id: 13, type: 33 };
    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));

    const noRiichi = match.getWaitHintsForDiscard(0, 13, false);
    assert.deepEqual(noRiichi.map((h) => h.tile), [18, 21]);
    for (const h of noRiichi) {
      assert.equal(h.hasYaku, false);
      assert.equal(h.han, 0);
      assert.equal(h.limitTier, 'none');
      assert.equal(h.yakumanCount, 0);
    }

    const withRiichi = match.getWaitHintsForDiscard(0, 13, true);
    assert.deepEqual(withRiichi.map((h) => h.tile), [18, 21]);
    for (const h of withRiichi) {
      assert.equal(h.hasYaku, true);
      assert.equal(h.han, 1);
      assert.equal(h.limitTier, 'none');
      assert.equal(h.yakumanCount, 0);
    }

    // First uninterrupted go-around previews double riichi (2 han)
    const doubleSnap = structuredClone(snap);
    doubleSnap.isFirstGoAround = [true, true, true, true];
    doubleSnap.anyCallMade = false;
    const doubleMatch = deserializeMahjongMatch(validateMahjongSnapshot(doubleSnap));
    const withDoubleRiichi = doubleMatch.getWaitHintsForDiscard(0, 13, true);
    assert.deepEqual(withDoubleRiichi.map((h) => h.tile), [18, 21]);
    for (const h of withDoubleRiichi) {
      assert.equal(h.hasYaku, true);
      assert.equal(h.han, 2);
      assert.equal(h.limitTier, 'none');
      assert.equal(h.yakumanCount, 0);
    }
  }

  // 2. Limit tiers (haneman / baiman) and yakuman / doubleYakuman accuracy
  {
    // 111m 444m 777m 99m EE (dealer East round): 9m wait = 7 han (haneman), E wait = 9 han (baiman)
    const highSnap = structuredClone(base4);
    highSnap.doraIndicators = [31]; // dora = Hatsu(32)
    highSnap.seats[0].hand = tilesOf([0, 0, 0, 3, 3, 3, 6, 6, 6, 8, 8, 27, 27], [], 0);
    highSnap.seats[0].drawnTile = null;
    const highMatch = deserializeMahjongMatch(validateMahjongSnapshot(highSnap));
    const hints = highMatch.getCurrentWaitHints(0);
    assert.deepEqual(hints.map((h) => h.tile), [8, 27]);
    assert.equal(hints[0].hasYaku, true);
    assert.equal(hints[0].han, 7);
    assert.equal(hints[0].limitTier, 'haneman');
    assert.equal(hints[0].yakumanCount, 0);
    assert.equal(hints[1].hasYaku, true);
    assert.equal(hints[1].han, 9);
    assert.equal(hints[1].limitTier, 'baiman');
    assert.equal(hints[1].yakumanCount, 0);

    // Kokushi single-wait (1x yakuman) & 13-wait (2x doubleYakuman)
    const kokushi1Snap = structuredClone(base4);
    kokushi1Snap.seats[0].hand = tilesOf([0, 0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32], [], 0);
    kokushi1Snap.seats[0].drawnTile = null;
    const k1Hints = deserializeMahjongMatch(validateMahjongSnapshot(kokushi1Snap)).getCurrentWaitHints(0);
    assert.equal(k1Hints.length, 1);
    assert.equal(k1Hints[0].tile, 33);
    assert.equal(k1Hints[0].hasYaku, true);
    assert.equal(k1Hints[0].han, 13);
    assert.equal(k1Hints[0].limitTier, 'yakuman');
    assert.equal(k1Hints[0].yakumanCount, 1);

    const kokushi13Snap = structuredClone(base4);
    kokushi13Snap.seats[0].hand = tilesOf([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33], [], 0);
    kokushi13Snap.seats[0].drawnTile = null;
    const k13Hints = deserializeMahjongMatch(validateMahjongSnapshot(kokushi13Snap)).getCurrentWaitHints(0);
    assert.equal(k13Hints.length, 13);
    for (const h of k13Hints) {
      assert.equal(h.hasYaku, true);
      assert.equal(h.han, 26);
      assert.equal(h.limitTier, 'doubleYakuman');
      assert.equal(h.yakumanCount, 2);
    }
  }

  // 3. getDiscardTenpaiHints maps all tenpai discard types, prefers discarding non-red over red 5, and honors assumeRiichi
  {
    const snap = structuredClone(base4);
    snap.doraIndicators = [32]; // dora = Chun(33), not in hand/waits
    snap.uraDoraIndicators = [30]; // ura-dora = East(27)
    snap.isFirstGoAround = [false, false, false, false];
    // 123m 123p 123s 0p(id:9,red) 5p(id:10) 6p 7p + drawn Haku(id:13)
    snap.seats[0].hand = tilesOf([0, 1, 2, 9, 10, 11, 18, 19, 20, 13, 13, 14, 15], [9], 0);
    snap.seats[0].drawnTile = { id: 13, type: 31 };
    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));

    const tenpaiMap = match.getDiscardTenpaiHints(0);
    assert.deepEqual([...tenpaiMap.keys()].sort((a, b) => a - b), [13, 31]);

    // Discarding 5p prefers non-red (id:10) -> keeps red 5p -> Sanshoku(2) + Aka(1) = 3 han
    const hintsCut5p = tenpaiMap.get(13);
    assert.ok(hintsCut5p);
    assert.deepEqual(hintsCut5p.map((h) => h.tile), [31]);
    assert.equal(hintsCut5p[0].hasYaku, true);
    assert.equal(hintsCut5p[0].han, 3);
    assert.equal(hintsCut5p[0].limitTier, 'none');
    assert.equal(hintsCut5p[0].yakumanCount, 0);

    // Explicitly querying red 5p discard (id:9) drops akaDora -> Sanshoku(2) = 2 han
    const hintsCutRed5p = match.getWaitHintsForDiscard(0, 9);
    assert.deepEqual(hintsCutRed5p.map((h) => h.tile), [31]);
    assert.equal(hintsCutRed5p[0].han, 2);

    // Discarding Haku(31) -> waits 5p(13) & 8p(16), both Sanshoku(2) + Pinfu(1) + Aka(1) = 4 han
    const hintsCutHaku = tenpaiMap.get(31);
    assert.ok(hintsCutHaku);
    assert.deepEqual(hintsCutHaku.map((h) => h.tile), [13, 16]);
    for (const h of hintsCutHaku) {
      assert.equal(h.hasYaku, true);
      assert.equal(h.han, 4);
      assert.equal(h.limitTier, 'none');
      assert.equal(h.yakumanCount, 0);
    }

    // With assumeRiichi=true: cut 5p becomes 4 han 40 fu (mangan), cut Haku becomes 5 han (mangan)
    const riichiMap = match.getDiscardTenpaiHints(0, true);
    assert.deepEqual([...riichiMap.keys()].sort((a, b) => a - b), [13, 31]);
    assert.equal(riichiMap.get(13)[0].han, 4);
    assert.equal(riichiMap.get(13)[0].limitTier, 'mangan');
    for (const h of riichiMap.get(31)) {
      assert.equal(h.han, 5);
      assert.equal(h.limitTier, 'mangan');
    }
  }
});

// ---------------------------------------------------------------------------
// 4. Character Pool (17 Manager Roles & Gender Response)
// ---------------------------------------------------------------------------

test('getActiveManorCharacters covers all 17 manager roles and tracks world gender settings', () => {
  const defaultPool = getActiveManorCharacters(null);
  assert.equal(defaultPool.length, 17);
  assert.deepEqual(defaultPool.map((p) => p.role), [...managerIds]);
  for (const profile of defaultPool) {
    assert.equal(profile.gender, managerDefaultGenders[profile.role]);
    assert.deepEqual(profile, MAHJONG_CHARACTER_PROFILES[profile.role][profile.gender]);
  }

  const world = newWorld(0);
  const flippedExpected = {};
  for (const role of managerIds) {
    const nextGender = world.managers.roles[role].gender === 'female' ? 'male' : 'female';
    world.managers.roles[role].gender = nextGender;
    flippedExpected[role] = nextGender;
  }
  const active = getActiveManorCharacters(world);
  assert.equal(active.length, 17);
  for (const profile of active) {
    assert.equal(profile.gender, flippedExpected[profile.role]);
    assert.deepEqual(profile, MAHJONG_CHARACTER_PROFILES[profile.role][profile.gender]);
  }
});

// ---------------------------------------------------------------------------
// 5. Lossless Serialization & Mid-Match Resume
// ---------------------------------------------------------------------------

test('serializing and deserializing mid-match across player turn, reaction window, and round_end stays bit-identical', () => {
  const verifyDivergenceFree = (original, followSteps = 40) => {
    const json = JSON.stringify(original.serialize());
    const parsed = validateMahjongSnapshot(JSON.parse(json));
    const resumed = deserializeMahjongMatch(parsed);
    assert.deepEqual(resumed.serialize(), original.serialize());
    for (let i = 0; i < followSteps && original.phase !== 'match_end'; i++) {
      stepMatchOnce(original);
      stepMatchOnce(resumed);
      assert.deepEqual(resumed.serialize(), original.serialize());
    }
  };

  // Phase 1: mid-round awaiting_player_turn (after several turns of play)
  {
    const match = createMahjongMatch({ mode: '4p', length: 'east', opponents: opponents4p, seed: 314 });
    let turns = 0;
    for (let i = 0; i < 200 && turns < 3; i++) {
      if (match.phase === 'awaiting_player_turn') turns++;
      stepMatchOnce(match);
    }
    while (match.phase !== 'awaiting_player_turn' && match.phase !== 'match_end') {
      stepMatchOnce(match);
    }
    assert.equal(match.phase, 'awaiting_player_turn');
    verifyDivergenceFree(match, 45);
  }

  // Phase 2: awaiting_player_reaction (guaranteed via valid reaction snapshot)
  {
    const snap = createMahjongMatch({
      mode: '4p',
      length: 'east',
      opponents: opponents4p,
      seed: 99,
      initialDealerSeat: 0,
    }).serialize();
    const hand = tilesOf([31, 31, 0, 1, 2, 12, 13, 14, 19, 20, 21, 25, 26], [], 0);
    const targetTile = { id: 92, type: 31 };
    snap.seats[0].hand = hand;
    snap.seats[0].drawnTile = null;
    snap.seats[2].discards = [{ tile: targetTile, tsumogiri: false, isRiichi: false }];
    snap.phase = 'awaiting_player_reaction';
    snap.turnSeat = 2;
    snap.pendingWindow = {
      kind: 'discard',
      fromSeat: 2,
      targetTile,
      humanOptions: {
        targetTile,
        fromSeat: 2,
        canRon: false,
        canPon: true,
        ponCombos: [[hand[0], hand[1]]],
        canDaiminkan: false,
        chiCombos: [],
      },
      aiDecisions: [],
      ronEligibleSeats: [],
      waitingTileSeats: [],
    };
    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));
    assert.equal(match.phase, 'awaiting_player_reaction');
    verifyDivergenceFree(match, 35);
  }

  // Phase 3: round_end (3P match advancing into next round)
  {
    const match = createMahjongMatch({ mode: '3p', length: 'east', opponents: opponents3p, seed: 777 });
    let guard = 0;
    while (match.phase !== 'round_end' && guard < 1500) {
      stepMatchOnce(match);
      guard++;
    }
    assert.equal(match.phase, 'round_end');
    verifyDivergenceFree(match, 45);
  }
});

// ---------------------------------------------------------------------------
// 6. Coin Buy-In, Settlement, Debt, Abandon, Building Move, Farm Sale & Save Validation
// ---------------------------------------------------------------------------

test('entry fees, persistence round-trip, settlement branches, debt recovery, and abandon rules match spec', () => {
  assert.equal(mahjongBuyIn('4p'), MAHJONG_BUY_IN_4P);
  assert.equal(mahjongBuyIn('3p'), MAHJONG_BUY_IN_3P);
  assert.equal(MAHJONG_BUY_IN_4P, 25_000n);
  assert.equal(MAHJONG_BUY_IN_3P, 35_000n);

  // Without placed mahjongParlor: cannot start
  {
    const world = newWorld(0);
    world.coins = 100_000n;
    const before = structuredClone(world);
    assert.equal(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 1 }), false);
    assert.deepEqual(world, before);
  }

  // Insufficient coins rejected for 4P and 3P
  {
    const world = worldWithParlor(24_999n);
    assert.deepEqual(mahjongEntryCost(world, '4p'), {
      buyIn: 25_000n, debt: 0n, total: 25_000n, affordable: false,
    });
    assert.equal(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 1 }), false);
    assert.equal(world.coins, 24_999n);
    assert.equal(mahjongActiveMatch(world), undefined);

    world.coins = 34_999n;
    assert.equal(startMahjongMatch(world, { mode: '3p', length: 'east', opponents: opponents3p, seed: 1 }), false);
    assert.equal(world.coins, 34_999n);

    world.coins = 35_000n;
    assert.equal(startMahjongMatch(world, { mode: '3p', length: 'east', opponents: opponents3p, seed: 1 }), true);
    assert.equal(world.coins, 0n);
    assert.equal(world.mahjong.activeMatch.buyIn, 35_000n);
  }

  // saveMahjongMatch persists through encodeWorldRecord -> decodeWorldRecord with deepEqual fidelity
  {
    const world = worldWithParlor(50_000n);
    assert.equal(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 55 }), true);
    assert.equal(world.coins, 25_000n);
    // Cannot start a second match while one is active
    assert.equal(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 56 }), false);

    const match = deserializeMahjongMatch(world.mahjong.activeMatch.snapshot);
    for (let i = 0; i < 8 && match.phase !== 'match_end'; i++) stepMatchOnce(match);
    assert.equal(saveMahjongMatch(world, match.serialize()), true);
    const restored = reload(world);
    assert.deepEqual(restored, world);

    // saveMahjongMatch rejects match_end or mismatched mode
    const ended = makeEndedSnapshot(match.serialize(), 40000);
    assert.equal(saveMahjongMatch(world, ended), false);
    const other3p = createMahjongMatch({ mode: '3p', length: 'east', opponents: opponents3p, seed: 1 }).serialize();
    assert.equal(saveMahjongMatch(world, other3p), false);
  }

  // Settlement preview & completeMahjongMatch: profit, loss, negative with coins, negative into debt
  {
    // Profit: 4P final 80,000 -> payout 80,000n (net +55,000n)
    const wProfit = worldWithParlor(30_000n);
    assert.ok(startMahjongMatch(wProfit, { mode: '4p', length: 'east', opponents: opponents4p, seed: 10 }));
    assert.equal(wProfit.coins, 5_000n);
    assert.deepEqual(computeMahjongSettlementPreview(5_000n, 25_000n, 80000, 'completed', '4p', 'east'), {
      kind: 'completed', mode: '4p', length: 'east', buyIn: 25_000n, finalScore: 80000,
      payout: 80_000n, penaltyPaid: 0n, debtAdded: 0n, netCoins: 55_000n,
    });
    assert.ok(completeMahjongMatch(wProfit, makeEndedSnapshot(wProfit.mahjong.activeMatch.snapshot, 80000)));
    assert.equal(wProfit.coins, 85_000n);
    assert.equal(wProfit.mahjong, undefined);

    // Loss (positive score < buyIn): final 100 -> payout 100n
    const wLoss = worldWithParlor(30_000n);
    assert.ok(startMahjongMatch(wLoss, { mode: '4p', length: 'east', opponents: opponents4p, seed: 11 }));
    assert.ok(completeMahjongMatch(wLoss, makeEndedSnapshot(wLoss.mahjong.activeMatch.snapshot, 100)));
    assert.equal(wLoss.coins, 5_100n);
    assert.equal(wLoss.mahjong, undefined);

    // Negative final score with sufficient coins -> direct deduction, no debt
    const wNegPaid = worldWithParlor(40_000n);
    assert.ok(startMahjongMatch(wNegPaid, { mode: '4p', length: 'east', opponents: opponents4p, seed: 12 }));
    assert.equal(wNegPaid.coins, 15_000n);
    assert.ok(completeMahjongMatch(wNegPaid, makeEndedSnapshot(wNegPaid.mahjong.activeMatch.snapshot, -8000)));
    assert.equal(wNegPaid.coins, 7_000n);
    assert.equal(wNegPaid.mahjong, undefined);
    assert.equal(mahjongDebt(wNegPaid), 0n);

    // Negative final score with insufficient coins -> coins drained to 0n, remainder recorded as debt
    const wDebt = worldWithParlor(28_000n);
    assert.ok(startMahjongMatch(wDebt, { mode: '4p', length: 'east', opponents: opponents4p, seed: 13 }));
    assert.equal(wDebt.coins, 3_000n);
    assert.ok(completeMahjongMatch(wDebt, makeEndedSnapshot(wDebt.mahjong.activeMatch.snapshot, -10000)));
    assert.equal(wDebt.coins, 0n);
    assert.deepEqual(wDebt.mahjong, { debt: 7_000n });
    assert.deepEqual(reload(wDebt).mahjong, { debt: 7_000n });

    // Next entry requires buyIn + debt; short coins rejected, sufficient coins pays & clears debt
    wDebt.coins = 31_999n;
    assert.deepEqual(mahjongEntryCost(wDebt, '4p'), {
      buyIn: 25_000n, debt: 7_000n, total: 32_000n, affordable: false,
    });
    assert.equal(startMahjongMatch(wDebt, { mode: '4p', length: 'east', opponents: opponents4p, seed: 14 }), false);
    assert.equal(wDebt.coins, 31_999n);
    assert.equal(mahjongDebt(wDebt), 7_000n);

    wDebt.coins = 32_500n;
    assert.equal(startMahjongMatch(wDebt, { mode: '4p', length: 'east', opponents: opponents4p, seed: 14 }), true);
    assert.equal(wDebt.coins, 500n);
    assert.equal(mahjongDebt(wDebt), 0n);
    assert.equal(wDebt.mahjong.debt, 0n);
    assert.equal(wDebt.mahjong.activeMatch.buyIn, 25_000n);
  }

  // Abandon: non-negative forfeits buy-in; negative forfeits buy-in and deducts/records debt
  {
    const wAbandonPos = worldWithParlor(30_000n);
    assert.ok(startMahjongMatch(wAbandonPos, { mode: '4p', length: 'east', opponents: opponents4p, seed: 21 }));
    assert.ok(abandonMahjongMatch(wAbandonPos));
    assert.equal(wAbandonPos.coins, 5_000n);
    assert.equal(wAbandonPos.mahjong, undefined);

    const wAbandonNegPaid = worldWithParlor(35_000n);
    assert.ok(startMahjongMatch(wAbandonNegPaid, { mode: '4p', length: 'east', opponents: opponents4p, seed: 22 }));
    const negSnap1 = structuredClone(wAbandonNegPaid.mahjong.activeMatch.snapshot);
    negSnap1.seats[0].score = -4000;
    assert.ok(abandonMahjongMatch(wAbandonNegPaid, negSnap1));
    assert.equal(wAbandonNegPaid.coins, 6_000n);
    assert.equal(wAbandonNegPaid.mahjong, undefined);

    const wAbandonNegDebt = worldWithParlor(27_000n);
    assert.ok(startMahjongMatch(wAbandonNegDebt, { mode: '4p', length: 'east', opponents: opponents4p, seed: 23 }));
    const negSnap2 = structuredClone(wAbandonNegDebt.mahjong.activeMatch.snapshot);
    negSnap2.seats[0].score = -6000;
    assert.ok(abandonMahjongMatch(wAbandonNegDebt, negSnap2));
    assert.equal(wAbandonNegDebt.coins, 0n);
    assert.deepEqual(wAbandonNegDebt.mahjong, { debt: 4_000n });
  }
});

test('mahjong gains/losses do not affect productionValue, revenue, or task/achievement statistics', () => {
  const world = worldWithParlor(50_000n);
  const frozen = {
    productionValue: world.productionValue,
    lifetimeProductionValue: world.lifetimeProductionValue,
    stats: structuredClone(world.stats),
    achievementStats: structuredClone(world.achievementStats),
    dailyTasks: structuredClone(world.dailyTasks),
    taskRewards: structuredClone(world.taskRewards),
  };

  assert.ok(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 30 }));
  assert.ok(completeMahjongMatch(world, makeEndedSnapshot(world.mahjong.activeMatch.snapshot, 90000)));
  assert.ok(startMahjongMatch(world, { mode: '3p', length: 'east', opponents: opponents3p, seed: 31 }));
  assert.ok(abandonMahjongMatch(world));

  assert.equal(world.productionValue, frozen.productionValue);
  assert.equal(world.lifetimeProductionValue, frozen.lifetimeProductionValue);
  assert.deepEqual(world.stats, frozen.stats);
  assert.deepEqual(world.achievementStats, frozen.achievementStats);
  assert.deepEqual(world.dailyTasks, frozen.dailyTasks);
  assert.deepEqual(world.taskRewards, frozen.taskRewards);
});

test('retrieving and re-placing mahjongParlor preserves activeMatch and debt; sellFarm voids activeMatch but keeps debt', () => {
  // Active match survives building retrieval and re-placement
  {
    const world = worldWithParlor(50_000n);
    assert.ok(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 40 }));
    const savedMahjong = structuredClone(world.mahjong);
    const parlor = world.decorations.find((d) => d.kind === 'mahjongParlor');
    assert.ok(placeDecoration(world, null, parlor.x, parlor.z, 0, parlor));
    assert.deepEqual(world.mahjong, savedMahjong);
    assert.ok(placeDecoration(world, 'mahjongParlor', plotB.x, plotB.z, 2));
    assert.deepEqual(world.mahjong, savedMahjong);
    assert.deepEqual(reload(world).mahjong, savedMahjong);

    // sellFarm voids activeMatch when debt is 0
    assert.ok(sellFarm(world, farmSaleOffer(world)));
    assert.equal(world.mahjong, undefined);
    assert.equal(reload(world).mahjong, undefined);
  }

  // Debt survives building retrieval/re-placement and sellFarm (even if an activeMatch was also present)
  {
    const world = worldWithParlor(26_000n);
    assert.ok(startMahjongMatch(world, { mode: '4p', length: 'east', opponents: opponents4p, seed: 41 }));
    assert.ok(completeMahjongMatch(world, makeEndedSnapshot(world.mahjong.activeMatch.snapshot, -9000)));
    assert.deepEqual(world.mahjong, { debt: 8_000n });

    const parlor = world.decorations.find((d) => d.kind === 'mahjongParlor');
    assert.ok(placeDecoration(world, null, parlor.x, parlor.z, 0, parlor));
    assert.deepEqual(world.mahjong, { debt: 8_000n });
    assert.ok(placeDecoration(world, 'mahjongParlor', plotB.x, plotB.z, 1));
    assert.deepEqual(world.mahjong, { debt: 8_000n });

    assert.ok(sellFarm(world, farmSaleOffer(world)));
    assert.deepEqual(world.mahjong, { debt: 8_000n });
    assert.deepEqual(reload(world).mahjong, { debt: 8_000n });
  }
});

test('world-save decoding handles legacy records without mahjong and rejects tampered parlor counts or mahjong payloads', () => {
  // Legacy save without mahjong field decodes cleanly
  const baseRecord = encodeWorldRecord(newWorld(0));
  delete baseRecord.mahjong;
  const decodedLegacy = decodeWorldRecord(baseRecord);
  assert.equal(decodedLegacy.mahjong, undefined);

  // Tampered save with 2 mahjongParlors is rejected
  const worldWithOne = worldWithParlor(50_000n);
  const oneRecord = encodeWorldRecord(worldWithOne);
  const twoParlors = {
    ...oneRecord,
    decorationSequence: oneRecord.decorationSequence + 1,
    decorationOwned: { ...oneRecord.decorationOwned, mahjongParlor: '2' },
    decorations: [
      ...oneRecord.decorations,
      { kind: 'mahjongParlor', x: plotB.x, z: plotB.z, turn: 0, instanceId: oneRecord.decorationSequence + 1 },
    ],
  };
  assert.throws(() => decodeWorldRecord(twoParlors), { code: 'corrupt-transfer' });

  // Invalid debt formats rejected
  for (const badMahjong of [
    'invalid',
    { debt: '-100' },
    { debt: 100 },
    { debt: '12.5' },
    { debt: 'abc' },
  ]) {
    assert.throws(() => decodeWorldRecord({ ...oneRecord, mahjong: badMahjong }), { code: 'corrupt-transfer' });
  }

  // Invalid buyIn or corrupted snapshot rejected
  assert.ok(startMahjongMatch(worldWithOne, { mode: '4p', length: 'east', opponents: opponents4p, seed: 50 }));
  const activeRecord = encodeWorldRecord(worldWithOne);
  const validSnap = activeRecord.mahjong.activeMatch.snapshot;

  for (const badBuyIn of ['35000', '0', '-25000', 25000]) {
    assert.throws(() => decodeWorldRecord({
      ...activeRecord,
      mahjong: {
        ...activeRecord.mahjong,
        activeMatch: { ...activeRecord.mahjong.activeMatch, buyIn: badBuyIn },
      },
    }), { code: 'corrupt-transfer' });
  }

  for (const badSnap of [
    null,
    { ...validSnap, mode: '2p' },
    { ...validSnap, phase: 'invalid_phase' },
    { ...validSnap, seats: validSnap.seats.slice(0, 3) },
    { ...validSnap, liveWallRemaining: validSnap.liveWallRemaining + 1 },
    { ...validSnap, phase: 'match_end', matchResult: null },
    { ...validSnap, wall: validSnap.wall.slice(0, 10) },
  ]) {
    assert.throws(() => decodeWorldRecord({
      ...activeRecord,
      mahjong: {
        ...activeRecord.mahjong,
        activeMatch: { ...activeRecord.mahjong.activeMatch, snapshot: badSnap },
      },
    }), { code: 'corrupt-transfer' });
  }
});

// ---------------------------------------------------------------------------
// 7. Static Consistency: zh-CN Locale vs 17 Roles x 2 Genders & YAKU_CATALOG
// ---------------------------------------------------------------------------

test('zh-CN mahjong locale covers all 17 manager roles x 2 genders and every YAKU_CATALOG entry', () => {
  const speechEvents = ['greet', 'riichi', 'call', 'calledChi', 'calledPon', 'calledKan', 'reactAnkan', 'reactKita', 'reactRiichi', 'win', 'dealIn', 'matchWin'];
  assert.deepEqual(Object.keys(mahjongZh.lines).sort(), [...managerIds].sort());
  for (const role of managerIds) {
    for (const gender of ['female', 'male']) {
      const bucket = mahjongZh.lines[role]?.[gender];
      assert.ok(bucket && typeof bucket === 'object', `missing lines.${role}.${gender}`);
      for (const ev of speechEvents) {
        assert.equal(typeof bucket[ev], 'string', `missing lines.${role}.${gender}.${ev}`);
        assert.ok(bucket[ev].trim().length > 0, `empty lines.${role}.${gender}.${ev}`);
      }
    }
  }

  assert.ok(YAKU_CATALOG.length > 0);
  for (const entry of YAKU_CATALOG) {
    assert.equal(typeof mahjongZh.yaku[entry.id], 'string', `missing yaku.${entry.id}`);
    assert.ok(mahjongZh.yaku[entry.id].trim().length > 0, `empty yaku.${entry.id}`);
    assert.equal(typeof mahjongZh.yakuGroups[entry.group], 'string', `missing yakuGroups.${entry.group}`);
    assert.ok(mahjongZh.yakuGroups[entry.group].trim().length > 0, `empty yakuGroups.${entry.group}`);
  }
  for (const extraId of ['dora', 'akaDora', 'uraDora', 'kitaDora', 'nagashiMangan']) {
    assert.equal(typeof mahjongZh.yaku[extraId], 'string', `missing yaku.${extraId}`);
    assert.ok(mahjongZh.yaku[extraId].trim().length > 0, `empty yaku.${extraId}`);
  }
});

// ---------------------------------------------------------------------------
// 8. Random Starting Dealer, Tie-Break Priority & initialDealerSeat Validation
// ---------------------------------------------------------------------------

test('random initial dealer covers all seats, non-human dealer plays to match_end, starting-seat tie-breaks hold, and invalid initialDealerSeat is rejected', () => {
  // (a) Random initial dealer covers every seat in 4P and 3P and aligns winds/turn/draw/phase
  for (const [mode, opponents, playerCount] of [
    ['4p', opponents4p, 4],
    ['3p', opponents3p, 3],
  ]) {
    const seenDealers = new Set();
    for (let seed = 1; seed <= 64; seed++) {
      const match = createMahjongMatch({ mode, length: 'east', opponents, seed });
      const snap = match.serialize();
      assert.ok(Number.isInteger(snap.dealerSeat) && snap.dealerSeat >= 0 && snap.dealerSeat < playerCount);
      assert.equal(snap.turnSeat, snap.dealerSeat);
      assert.equal(snap.phase, snap.dealerSeat === 0 ? 'awaiting_player_turn' : 'playing');
      for (let s = 0; s < playerCount; s++) {
        assert.equal(snap.seats[s].seatWind, (s - snap.dealerSeat + playerCount) % playerCount);
        if (s === snap.dealerSeat) {
          assert.notEqual(snap.seats[s].drawnTile, null);
        } else {
          assert.equal(snap.seats[s].drawnTile, null);
        }
      }
      seenDealers.add(snap.dealerSeat);
    }
    assert.equal(seenDealers.size, playerCount);
  }

  // (b) Non-human starting dealer (seat 2) completes a full match with conserved score total
  {
    const match = createMahjongMatch({
      mode: '4p',
      length: 'east',
      opponents: opponents4p,
      seed: 2027,
      initialDealerSeat: 2,
    });
    assert.equal(match.dealerSeat, 2);
    assert.equal(match.turnSeat, 2);
    assert.equal(match.phase, 'playing');
    let steps = 0;
    while (match.phase !== 'match_end' && steps < 10_000) {
      stepMatchOnce(match);
      steps++;
    }
    assert.equal(match.phase, 'match_end');
    assert.ok(match.matchResult);
    assert.equal(match.matchResult.rankings.length, 4);
    const total = match.seats.reduce((acc, s) => acc + s.score, 0);
    assert.equal(total, 100_000);
  }

  // (c) Starting-dealer seat order breaks ties in finalizeMatch (2 -> 3 -> 0 -> 1) and All-Last agari/tenpai-yame
  const inertAiTypes = [0, 2, 4, 6, 8, 9, 11, 13, 15, 17, 18, 20, 22];
  const tenpaiTypes = [0, 1, 2, 12, 13, 14, 24, 25, 26, 19, 20, 13, 13];

  // (c1) finalizeMatch full four-way tie with starting dealer = seat 2 (Sudden Death South 4, dealer = seat 1)
  {
    const snap = createMahjongMatch({
      mode: '4p',
      length: 'east',
      opponents: opponents4p,
      seed: 101,
      initialDealerSeat: 2,
    }).serialize();
    snap.roundWind = 1;
    snap.roundNumber = 3;
    snap.dealerSeat = 1;
    snap.turnSeat = 0;
    snap.phase = 'awaiting_player_turn';
    snap.wallFrontIdx = snap.wallBackIdx - 3;
    snap.liveWallRemaining = 0;
    for (let s = 0; s < 4; s++) {
      snap.seats[s].score = 25000;
      snap.seats[s].seatWind = (s - snap.dealerSeat + 4) % 4;
      snap.seats[s].hand = tilesOf(inertAiTypes, [], 20 * s);
      snap.seats[s].drawnTile = null;
    }
    snap.seats[0].drawnTile = { id: 13, type: 5 };

    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));
    assert.ok(match.playerDiscard(13));
    assert.equal(match.phase, 'round_end');
    assert.equal(match.roundResult.matchEndsAfterRound, true);
    assert.ok(match.advanceNextRound());
    assert.equal(match.phase, 'match_end');
    assert.deepEqual(match.matchResult.rankings.map((r) => r.seat), [2, 3, 0, 1]);
  }

  // (c2) All-Last tenpai-yame: non-starting dealer (seat 1, starting dealer = seat 2) tied at 32,000 with starting dealer seat 2 does NOT end the match
  {
    const snap = createMahjongMatch({
      mode: '4p',
      length: 'east',
      opponents: opponents4p,
      seed: 102,
      initialDealerSeat: 2,
    }).serialize();
    snap.roundWind = 0;
    snap.roundNumber = 3;
    snap.dealerSeat = 1;
    snap.turnSeat = 0;
    snap.phase = 'awaiting_player_turn';
    snap.wallFrontIdx = snap.wallBackIdx - 3;
    snap.liveWallRemaining = 0;
    const preScores = [20000, 29000, 33000, 18000];
    for (let s = 0; s < 4; s++) {
      snap.seats[s].score = preScores[s];
      snap.seats[s].seatWind = (s - snap.dealerSeat + 4) % 4;
      snap.seats[s].hand = tilesOf(s === 1 ? tenpaiTypes : inertAiTypes, [], 20 * s);
      snap.seats[s].drawnTile = null;
    }
    snap.seats[0].drawnTile = { id: 13, type: 5 };

    const match = deserializeMahjongMatch(validateMahjongSnapshot(snap));
    assert.ok(match.playerDiscard(13));
    assert.equal(match.phase, 'round_end');
    assert.deepEqual(match.roundResult.scoresAfter, [19000, 32000, 32000, 17000]);
    assert.equal(match.roundResult.dealerContinues, true);
    assert.equal(match.roundResult.matchEndsAfterRound, false);
  }

  // (d) startMahjongMatch and createMahjongMatch reject invalid initialDealerSeat values
  {
    for (const badSeat of [-1, 4, 1.5, Number.NaN]) {
      assert.throws(() => createMahjongMatch({
        mode: '4p',
        length: 'east',
        opponents: opponents4p,
        seed: 1,
        initialDealerSeat: badSeat,
      }));
    }
    assert.throws(() => createMahjongMatch({
      mode: '3p',
      length: 'east',
      opponents: opponents3p,
      seed: 1,
      initialDealerSeat: 3,
    }));

    const world = worldWithParlor(100_000n);
    for (const badSeat of [-1, 4, 1.5, Number.NaN]) {
      assert.equal(
        startMahjongMatch(world, {
          mode: '4p',
          length: 'east',
          opponents: opponents4p,
          seed: 1,
          initialDealerSeat: badSeat,
        }),
        false,
      );
      assert.equal(world.coins, 100_000n);
      assert.equal(mahjongActiveMatch(world), undefined);
    }
    assert.equal(
      startMahjongMatch(world, {
        mode: '3p',
        length: 'east',
        opponents: opponents3p,
        seed: 1,
        initialDealerSeat: 3,
      }),
      false,
    );
    assert.equal(world.coins, 100_000n);
    assert.equal(mahjongActiveMatch(world), undefined);

    assert.equal(
      startMahjongMatch(world, {
        mode: '4p',
        length: 'east',
        opponents: opponents4p,
        seed: 1,
        initialDealerSeat: 2,
      }),
      true,
    );
    assert.equal(world.mahjong.activeMatch.snapshot.dealerSeat, 2);
  }
});
