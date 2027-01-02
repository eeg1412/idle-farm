// Board Game Club & 3D Aeroplane Chess (飞行棋) UI review scene:
// Captures Lobby (Main Screen), Rules modal, Opponent Picker modal, 3D Ludo Table (mid-game),
// live orientation rotate, Quit Confirm modal, Final Settlement modal, and Estate Map combined active-games modal.

async function seedClubOnly() {
  const [save, harbor, lines] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  world.coins += 1_000_000n;
  world.decorationShells += 1_000_000n;
  if (!world.decorations?.some((d) => d.kind === 'boardGameClub')) {
    const plot = lines.nearestEmptyPlot(world);
    const placed = plot && harbor.placeDecoration(world, 'boardGameClub', plot.x, plot.z);
    if (!placed) throw new Error('No free plot for boardGameClub');
  }
  if (!world.decorations?.some((d) => d.kind === 'mahjongParlor')) {
    const plot = lines.nearestEmptyPlot(world);
    const placed = plot && harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z);
    if (!placed) throw new Error('No free plot for mahjongParlor');
  }
  delete world.boardGame;
  delete world.mahjong;
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedMidGameLudo() {
  const [save, bg] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/boardgame/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  const opponents = [
    bg.getLudoProfile('livestock', 'female'),
    bg.getLudoProfile('orders', 'female'),
    bg.getLudoProfile('construction', 'male'),
  ];
  // Construct a lively mid-game snapshot with planes on track, hangars, launch pad & home runway
  const match = bg.createLudoMatch({
    playerCount: 4,
    takeoffRule: 'fiveOrSix',
    opponents,
    seed: 20261226,
  });
  const snap = match.getSnapshot();
  snap.seats[0].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 24 },
    { id: 2, step: 6 },
    { id: 3, step: -1 },
  ];
  snap.seats[0].arrivedCount = 1;
  snap.seats[1].pieces = [
    { id: 0, step: 53 },
    { id: 1, step: 15 },
    { id: 2, step: -1 },
    { id: 3, step: -1 },
  ];
  snap.seats[1].arrivedCount = 0;
  snap.seats[2].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 38 },
    { id: 2, step: 12 },
    { id: 3, step: -1 },
  ];
  snap.seats[2].arrivedCount = 1;
  snap.seats[3].pieces = [
    { id: 0, step: 42 },
    { id: 1, step: 18 },
    { id: 2, step: 0 },
    { id: 3, step: -1 },
  ];
  snap.seats[3].arrivedCount = 0;
  snap.phase = 'awaiting_roll';
  snap.turnSeat = 0;
  snap.currentDice = null;
  snap.lastEvent = {
    seq: 12,
    kind: 'move',
    seat: 1,
    dice: 6,
    speechSeat: 1,
    speechEvent: 'shortcut',
    expression: 'happy',
  };
  world.boardGame = {
    activeMatch: {
      gameId: 'ludo',
      snapshot: snap,
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedFinishedLudo() {
  const [save, bg] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/boardgame/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  const opponents = [
    bg.getLudoProfile('livestock', 'female'),
    bg.getLudoProfile('orders', 'female'),
    bg.getLudoProfile('construction', 'male'),
  ];
  const match = bg.createLudoMatch({
    playerCount: 4,
    takeoffRule: 'fiveOrSix',
    opponents,
    seed: 20261227,
  });
  const snap = match.getSnapshot();
  snap.seats[0].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 56 },
    { id: 2, step: 56 },
    { id: 3, step: 56 },
  ];
  snap.seats[0].arrivedCount = 4;
  snap.seats[1].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 56 },
    { id: 2, step: 40 },
    { id: 3, step: 12 },
  ];
  snap.seats[1].arrivedCount = 2;
  snap.seats[2].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 35 },
    { id: 2, step: 10 },
    { id: 3, step: -1 },
  ];
  snap.seats[2].arrivedCount = 1;
  snap.seats[3].pieces = [
    { id: 0, step: 45 },
    { id: 1, step: 20 },
    { id: 2, step: -1 },
    { id: 3, step: -1 },
  ];
  snap.seats[3].arrivedCount = 0;
  snap.phase = 'match_end';
  snap.turnSeat = 0;
  snap.currentDice = null;
  snap.winnerSeat = 0;
  snap.rankings = bg.computeLudoRankings(snap.seats);
  snap.lastEvent = {
    seq: 42,
    kind: 'match_end',
    seat: 0,
    speechSeat: 1,
    speechEvent: 'greet',
    expression: 'happy',
  };
  world.boardGame = {
    activeMatch: {
      gameId: 'ludo',
      snapshot: snap,
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedSugoroku(ended) {
  const [save, bg] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/boardgame/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  const opponents = [['livestock', 'female'], ['orders', 'female'], ['construction', 'male']]
    .map(([role, gender]) => bg.getLudoProfile(role, gender));
  const match = bg.createSugorokuMatch({
    gameId: 'sugoroku', playerCount: 4, courseLength: 'short', finishRule: 'exact', opponents, seed: 20261229,
  });
  for (let step = 0; step < 900; step++) {
    const snap = match.getSnapshot();
    if (snap.phase === 'match_end') break;
    if (!ended && step >= 14 && snap.turnSeat === 0) break;
    const action = match.chooseAiAction();
    if (action.kind === 'use_item') match.useItem(action.itemIndex, action);
    else if (action.kind === 'skip_turn') match.resolveSkipTurn();
    else match.rollDice();
  }
  world.boardGame = { activeMatch: { gameId: 'sugoroku', snapshot: match.getSnapshot() } };
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedBothActiveGames() {
  const [save, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/mahjong/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  const opponents = ['female', 'male', 'female'].map((gender, i) =>
    mahjong.getMahjongProfile(Object.keys(mahjong.MAHJONG_CHARACTER_PROFILES)[i], gender),
  );
  const m = mahjong.createMahjongMatch({ mode: '4p', length: 'east', opponents, seed: 77 });
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: mahjong.MAHJONG_BUY_IN_4P,
      snapshot: m.serialize(),
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

async function waitReady(page) {
  await page.waitForFunction(
    () => globalThis.__ui && !globalThis.__ui.busy,
    undefined,
    { timeout: 180000, polling: 200 },
  );
}

export default async function (ui) {
  const { page } = ui;
  await ui.open('#/settings');
  const { origin } = new URL(page.url());

  // 1. Lobby + Rules Modal + Opponent Picker
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedClubOnly);
  await page.goto(origin + '/#/boardgame');
  await waitReady(page);
  await ui.wait(600);
  await ui.shot('01-lobby');

  // Open Rules modal from lobby
  const rulesLabel = await ui.t('boardgame.rules');
  if ((await ui.texts()).some((item) => item.text === rulesLabel)) await ui.tapText(rulesLabel, { exact: true });
  else await ui.tap(ui.view.width - 36, 27); // Icon only on narrow screens
  await ui.wait(300);
  await ui.shot('02-rules-modal');
  await page.keyboard.press('Escape');
  await ui.wait(300);

  // Open Opponent Picker modal from lobby
  await page.mouse.move(ui.view.width / 2, ui.view.height * 0.7); // Below the fold on low screens
  await page.mouse.wheel(0, 900);
  await ui.wait(500);
  const changeLabel = await ui.t('boardgame.lobby.changeOpponent');
  await ui.tapText(changeLabel, { exact: true, nth: 0 });
  await ui.wait(300);
  await ui.shot('03-opponent-picker');
  await page.keyboard.press('Escape');
  await ui.wait(300);

  // 2. 3D Aeroplane Chess mid-game table + live rotate + Quit confirm
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedMidGameLudo);
  await page.goto(origin + '/#/boardgame');
  await waitReady(page);
  await ui.wait(1200);
  await ui.shot('04-ludo-table');

  await ui.rotate();
  await ui.wait(800);
  await ui.shot('05-ludo-rotated');
  await ui.rotate();
  await ui.wait(600);

  // Quit confirm modal (on compact < 620px screens, top-right abandon button is icon-only)
  const abandonText = await ui.t('boardgame.table.abandon');
  const visibleTexts = await ui.texts();
  if (visibleTexts.some((item) => item.text === abandonText)) {
    await ui.tapText(abandonText, { exact: true });
  } else {
    // Middle of 3 top-right 36x36 floating buttons (rules | abandon | exit)
    const { width } = ui.view;
    await ui.tap(width - 8 - 36 - 6 - 18, 8 + 18);
  }
  await ui.wait(300);
  await ui.shot('06-quit-confirm');
  await page.keyboard.press('Escape');
  await ui.wait(250);

  // 3. Final Settlement modal
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedFinishedLudo);
  await page.goto(origin + '/#/boardgame');
  await waitReady(page);
  await ui.wait(900);
  await ui.shot('07-final-result');

  // Sugoroku table and result
  for (const ended of [false, true]) {
    await page.goto(origin + '/__ui-blank');
    await page.evaluate(seedSugoroku, ended);
    await page.goto(origin + '/#/boardgame');
    await waitReady(page);
    await ui.wait(1500);
    await ui.shot(ended ? '11-sugoroku-result' : '10-sugoroku-table', { still: ended });
  }

  // 4. Estate Map combined Active Matches button & picker modal (Mahjong + Board Game)
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedMidGameLudo);
  await page.evaluate(seedBothActiveGames);
  await page.goto(origin + '/#/');
  await waitReady(page);
  await ui.wait(1200);
  await ui.shot('08-map-multi-games');

  await ui.tapText(await ui.t('harbor.activeGamesEntry'), { exact: true });
  await ui.wait(350);
  await ui.shot('09-map-multi-modal');
}
