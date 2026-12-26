// Mahjong Parlor player 2D avatar, full-body standing portrait, expression & "Name(You)" review scene.
// Seeds an East-4 human-turn Tsumo match (human leads in 1st place as non-dealer) so one real-entry
// run through #/mahjong captures: table HUD, orientation switch, human Tsumo Cut-In, Round Result
// (full-body portrait), Score Flow (expression avatars), and Final Result (champion full-body portrait).

async function seedHumanTsumoMatch() {
  const [save, harbor, lines, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/mahjong/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  world.coins += 1_000_000n;
  world.decorationShells += 1_000_000n;
  if (!world.manorProfile) {
    world.manorProfile = { completed: true };
  } else {
    world.manorProfile.completed = true;
  }
  const plot = lines.nearestEmptyPlot(world);
  const placed = plot && harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z);
  if (!placed) throw new Error('No free plot for the mahjong parlor');

  const opponents = [
    mahjong.getMahjongProfile('tasks', 'female'),
    mahjong.getMahjongProfile('estate', 'male'),
    mahjong.getMahjongProfile('field', 'female'),
  ];
  const baseMatch = mahjong.createMahjongMatch({ mode: '4p', length: 'east', opponents, seed: 7 });
  const snap = JSON.parse(JSON.stringify(baseMatch.serialize()));

  // Place into East 4 with seat 1 as dealer so a seat-0 win immediately finishes the East match in 1st place.
  snap.roundWind = 0;
  snap.roundNumber = 3;
  snap.dealerSeat = 1;
  snap.turnSeat = 0;
  snap.phase = 'awaiting_player_turn';
  snap.pendingWindow = null;
  snap.roundResult = null;
  snap.matchResult = null;
  snap.nextRoundPlan = null;

  const scores = [36000, 22000, 21000, 21000];
  for (let i = 0; i < 4; i++) {
    snap.seats[i].seatWind = (i - 1 + 4) % 4;
    snap.seats[i].score = scores[i];
    snap.seats[i].melds = [];
    snap.seats[i].discards = [];
    snap.seats[i].isRiichi = false;
    snap.seats[i].furiten = false;
  }

  // Collect all dealt + wall tiles so we can deal a clean Menzen Tsumo + Tanyao + Pinfu hand
  // to seat 0 while preserving exact wall length (74) and unique tile IDs.
  const allTiles = [];
  for (const s of snap.seats) {
    allTiles.push(...s.hand);
    if (s.drawnTile) allTiles.push(s.drawnTile);
  }
  allTiles.push(...snap.wall);

  // TileType indices: 0-8 = 1m-9m, 9-17 = 1p-9p, 18-26 = 1s-9s
  // 2m,3m,4m (1,2,3) + 3p,4p,5p (11,12,13) + 4s,5s,6s (21,22,23) + 6p,6p (14,14) + 6s,7s (23,24) + drawn 8s (25)
  const wantedTypes = [1, 2, 3, 11, 12, 13, 21, 22, 23, 14, 14, 23, 24];
  const wantedDrawn = 25;

  const takeType = (type) => {
    const idx = allTiles.findIndex((t) => t.type === type);
    if (idx < 0) throw new Error(`Missing tile type ${type}`);
    return allTiles.splice(idx, 1)[0];
  };

  const seat0Hand = wantedTypes.map(takeType);
  const seat0Drawn = takeType(wantedDrawn);

  snap.seats[0].hand = seat0Hand;
  snap.seats[0].drawnTile = seat0Drawn;
  snap.seats[1].hand = allTiles.splice(0, 13);
  snap.seats[1].drawnTile = null;
  snap.seats[2].hand = allTiles.splice(0, 13);
  snap.seats[2].drawnTile = null;
  snap.seats[3].hand = allTiles.splice(0, 13);
  snap.seats[3].drawnTile = null;
  snap.wall = allTiles;
  snap.lastEvent = null;

  // Verify the snapshot deserializes cleanly and actually allows Tsumo
  const check = mahjong.deserializeMahjongMatch(snap);
  const acts = check.getPlayerTurnActions();
  if (!acts.canTsumo) {
    throw new Error(`Seeded hand cannot Tsumo: ${JSON.stringify(acts)}`);
  }

  world.mahjong = {
    debt: 0n,
    activeMatch: { buyIn: mahjong.MAHJONG_BUY_IN_4P, snapshot: check.serialize() },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

export default async function (ui) {
  const { page } = ui;
  await ui.open('#/settings');
  const { origin } = new URL(page.url());
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedHumanTsumoMatch);
  await page.goto(origin + '/#/mahjong');
  await page.waitForFunction(
    () => globalThis.__ui && !globalThis.__ui.busy,
    undefined,
    { timeout: 180000, polling: 200 },
  );
  // Wait for 2D manor owner avatar & happy full-body portrait prewarm + table settle
  await ui.wait(1200);
  await ui.settle();
  await ui.shot('01-table');

  // Verify orientation switch on active table
  await ui.rotate();
  await ui.wait(600);
  await ui.settle();
  await ui.shot('02-table-rotated');
  await ui.rotate();
  await ui.wait(600);
  await ui.settle();

  // Trigger real Human Tsumo Cut-In
  const tsumoLabel = await ui.t('mahjong.actions.tsumo');
  await ui.tapText(tsumoLabel, { nth: -1 });
  await ui.wait(420);
  await ui.shot('03-cutin', { still: false });

  // Wait for Cut-In to finish and reveal Round Result (Human Winner full-body portrait)
  await ui.wait(2200);
  await ui.settle();
  await ui.shot('04-round-win');

  // Advance to Score Flow (protruding avatar cards with happy/sad expressions)
  const toFinalLabel = await ui.t('mahjong.result.toFinal');
  await ui.tapText(toFinalLabel, { nth: -1 });
  await ui.wait(1400);
  await ui.settle();
  await ui.shot('05-score-flow');

  // Advance to Final Result (Human Champion full-body portrait + ranking list)
  await ui.tapText(toFinalLabel, { nth: -1 });
  await ui.wait(1800);
  await ui.settle();
  await ui.shot('06-final-champ');

  // Return to Mahjong Lobby and inspect dark walnut Opponent Picker & Yaku Reference modals
  const backLobbyLabel = await ui.t('mahjong.result.backLobby');
  await ui.tapText(backLobbyLabel, { nth: -1 });
  await ui.wait(650);
  await ui.settle();

  const changeOpponentLabel = await ui.t('mahjong.lobby.changeOpponent');
  // Short landscape viewports (e.g. 667x375, 844x390) place opponent cards below the fold; scroll lobby down first.
  for (let attempt = 0; attempt < 5; attempt++) {
    const visible = await ui.texts();
    if (visible.some((item) => item.text === changeOpponentLabel)) break;
    await page.mouse.move(Math.round(ui.view.width * 0.5), Math.round(ui.view.height * 0.55));
    await page.mouse.wheel(0, 260);
    await ui.wait(320);
  }
  await ui.settle();
  await ui.tapText(changeOpponentLabel, { nth: 0 });
  await ui.wait(500);
  await ui.settle();
  await ui.shot('07-opponent-picker');

  // Verify real browser Back button closes ONLY the Opponent Picker and stays in Mahjong Lobby
  await page.goBack();
  await ui.wait(450);
  await ui.settle();
  const pickTitle = await ui.t('mahjong.lobby.pickTitle');
  const afterBackTexts = await ui.texts();
  if (afterBackTexts.some((item) => item.text === pickTitle)) {
    throw new Error('Browser Back failed to close Opponent Picker modal');
  }
  const rulesLabel = await ui.t('mahjong.rules');
  if (!afterBackTexts.some((item) => item.text === rulesLabel)) {
    throw new Error('Browser Back unexpectedly exited Mahjong Parlor instead of closing Opponent Picker');
  }

  await ui.tapText(rulesLabel, { nth: -1 });
  await ui.wait(500);
  await ui.settle();
  await ui.shot('08-yaku-rules');

  // Verify real browser Back button closes ONLY Yaku Reference and stays in Mahjong Lobby
  await page.goBack();
  await ui.wait(450);
  await ui.settle();
  const afterYakuBackTexts = await ui.texts();
  if (!afterYakuBackTexts.some((item) => item.text === changeOpponentLabel)) {
    throw new Error('Browser Back failed to return cleanly from Yaku Reference to Mahjong Lobby');
  }
}
