// Entertainment Final Result Stage UI review scene:
// Covers both callers of the shared `src/view/entertainment-result-stage.ts`:
// 1. Flight Chess 2P (Human champion) + live orientation rotate
// 2. Flight Chess 4P (AI manager champion with matchWin quote)
// 3. Mahjong Parlor final match result (rankings + coin settlement breakdown)

async function seedFinishedLudo2pHuman() {
  const [save, harbor, lines, bg] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/boardgame/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  world.coins += 1_000_000n;
  world.decorationShells += 1_000_000n;
  for (const kind of ['boardGameClub', 'mahjongParlor']) {
    if (!world.decorations?.some((d) => d.kind === kind)) {
      const plot = lines.nearestEmptyPlot(world);
      const placed = plot && harbor.placeDecoration(world, kind, plot.x, plot.z);
      if (!placed) throw new Error(`No free plot for ${kind}`);
    }
  }
  const opponents = [bg.getLudoProfile('construction', 'female')];
  const match = bg.createLudoMatch({
    playerCount: 2,
    takeoffRule: 'fiveOrSix',
    opponents,
    seed: 202612271,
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
    { id: 2, step: 56 },
    { id: 3, step: 38 },
  ];
  snap.seats[1].arrivedCount = 3;
  snap.phase = 'match_end';
  snap.turnSeat = 0;
  snap.currentDice = null;
  snap.winnerSeat = 0;
  snap.rankings = bg.computeLudoRankings(snap.seats);
  snap.lastEvent = {
    seq: 30,
    kind: 'match_end',
    seat: 0,
    expression: 'happy',
  };
  world.boardGame = {
    activeMatch: {
      gameId: 'ludo',
      snapshot: snap,
    },
  };
  delete world.mahjong;
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedFinishedLudo4pAi() {
  const [save, harbor, lines, bg] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/boardgame/index.ts'),
  ]);
  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  world.coins += 1_000_000n;
  world.decorationShells += 1_000_000n;
  for (const kind of ['boardGameClub', 'mahjongParlor']) {
    if (!world.decorations?.some((d) => d.kind === kind)) {
      const plot = lines.nearestEmptyPlot(world);
      const placed = plot && harbor.placeDecoration(world, kind, plot.x, plot.z);
      if (!placed) throw new Error(`No free plot for ${kind}`);
    }
  }
  const opponents = [
    bg.getLudoProfile('livestock', 'female'),
    bg.getLudoProfile('orders', 'female'),
    bg.getLudoProfile('construction', 'male'),
  ];
  const match = bg.createLudoMatch({
    playerCount: 4,
    takeoffRule: 'sixOnly',
    opponents,
    seed: 202612272,
  });
  const snap = match.getSnapshot();
  snap.seats[0].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 56 },
    { id: 2, step: 42 },
    { id: 3, step: 18 },
  ];
  snap.seats[0].arrivedCount = 2;
  snap.seats[1].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 56 },
    { id: 2, step: 56 },
    { id: 3, step: 56 },
  ];
  snap.seats[1].arrivedCount = 4;
  snap.seats[2].pieces = [
    { id: 0, step: 56 },
    { id: 1, step: 31 },
    { id: 2, step: 14 },
    { id: 3, step: -1 },
  ];
  snap.seats[2].arrivedCount = 1;
  snap.seats[3].pieces = [
    { id: 0, step: 39 },
    { id: 1, step: 12 },
    { id: 2, step: -1 },
    { id: 3, step: -1 },
  ];
  snap.seats[3].arrivedCount = 0;
  snap.phase = 'match_end';
  snap.turnSeat = 1;
  snap.currentDice = null;
  snap.winnerSeat = 1;
  snap.rankings = bg.computeLudoRankings(snap.seats);
  snap.lastEvent = {
    seq: 58,
    kind: 'match_end',
    seat: 1,
    speechSeat: 1,
    speechEvent: 'matchWin',
    expression: 'happy',
  };
  world.boardGame = {
    activeMatch: {
      gameId: 'ludo',
      snapshot: snap,
    },
  };
  delete world.mahjong;
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedFinishedMahjong() {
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
  for (const kind of ['boardGameClub', 'mahjongParlor']) {
    if (!world.decorations?.some((d) => d.kind === kind)) {
      const plot = lines.nearestEmptyPlot(world);
      const placed = plot && harbor.placeDecoration(world, kind, plot.x, plot.z);
      if (!placed) throw new Error(`No free plot for ${kind}`);
    }
  }
  const opponents = [
    mahjong.getMahjongProfile('tasks', 'female'),
    mahjong.getMahjongProfile('estate', 'male'),
    mahjong.getMahjongProfile('field', 'female'),
  ];
  const match = mahjong.createMahjongMatch({
    mode: '4p',
    length: 'east',
    opponents,
    seed: 20261227,
  });
  let guard = 0;
  while (match.phase !== 'match_end' && guard < 4000) {
    guard++;
    if (match.phase === 'playing') {
      match.stepAi();
    } else if (match.phase === 'awaiting_player_reaction') {
      match.playerPassReaction();
    } else if (match.phase === 'awaiting_player_turn') {
      const actions = match.getPlayerTurnActions();
      if (actions.canTsumo) {
        match.playerTsumo();
      } else {
        const seat = match.seats[0];
        const tile = seat.drawnTile ?? seat.hand[seat.hand.length - 1];
        match.playerDiscard(tile.id);
      }
    } else if (match.phase === 'round_end') {
      match.advanceNextRound();
    } else {
      break;
    }
  }
  if (match.phase !== 'match_end') {
    throw new Error(`Mahjong match did not reach match_end (phase=${match.phase})`);
  }
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: mahjong.MAHJONG_BUY_IN_4P,
      snapshot: match.serialize(),
    },
  };
  delete world.boardGame;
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

  // 1. Flight Chess 2P (Human champion) + live rotate
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedFinishedLudo2pHuman);
  await page.goto(origin + '/#/boardgame');
  await waitReady(page);
  await ui.wait(1200);
  await ui.shot('01-ludo-2p-human-win');

  await ui.rotate();
  await ui.wait(700);
  await ui.shot('02-ludo-2p-rotated');
  await ui.rotate();
  await ui.wait(400);

  // 2. Flight Chess 4P (AI manager champion with quote)
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedFinishedLudo4pAi);
  await page.goto(origin + '/#/boardgame');
  await waitReady(page);
  await ui.wait(1200);
  await ui.shot('03-ludo-4p-ai-win');

  // 3. Mahjong Parlor final match result (shared stage caller regression check)
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedFinishedMahjong);
  await page.goto(origin + '/#/mahjong');
  await waitReady(page);
  await ui.wait(2200);
  await ui.shot('04-mahjong-final-result');
}
