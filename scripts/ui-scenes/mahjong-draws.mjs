// Renders Mahjong Kyuushu (player action button + declarant reveal overlay)
// and Exhaustive Draw overlay (tenpai revealed hands + waiting tiles strip).

const opponents = [
  { role: 'research', gender: 'female' },
  { role: 'merchant', gender: 'female' },
  { role: 'warehouse', gender: 'female' },
];

async function seedKyuushu(opponents) {
  const [save, harbor, lines, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/mahjong/index.ts'),
  ]);
  const base = mahjong.createMahjongMatch({
    mode: '4p',
    length: 'east',
    seed: 11,
    opponents: opponents.map(({ role, gender }) => mahjong.getMahjongProfile(role, gender)),
  });
  const snap = JSON.parse(JSON.stringify(base.serialize()));

  const tiles = [...snap.seats.flatMap((seat) => seat.hand), ...snap.wall];
  const take = (type) => {
    const idx = tiles.findIndex((x) => x.type === type);
    if (idx < 0) throw new Error('Missing tile type ' + type);
    return tiles.splice(idx, 1)[0];
  };

  // 8 distinct terminals/honors in closed hand + 9th as drawnTile
  const seat0Hand = [0, 8, 9, 17, 18, 26, 27, 28, 3, 4, 12, 13, 22].map(take);
  const drawn = take(29);
  const otherHand = () => tiles.splice(0, 13);

  snap.seats[0].hand = seat0Hand;
  snap.seats[0].drawnTile = drawn;
  snap.seats[1].hand = otherHand();
  snap.seats[1].drawnTile = null;
  snap.seats[2].hand = otherHand();
  snap.seats[2].drawnTile = null;
  snap.seats[3].hand = otherHand();
  snap.seats[3].drawnTile = null;
  snap.wall = [drawn, ...tiles];
  snap.wallFrontIdx = 1;
  snap.wallBackIdx = snap.wall.length - 1;
  snap.liveWallRemaining = snap.wall.length - 5;
  snap.turnSeat = 0;
  snap.phase = 'awaiting_player_turn';
  snap.isFirstGoAround = [true, true, true, true];
  snap.anyCallMade = false;
  snap.lastEvent = null;

  const rehearsal = mahjong.deserializeMahjongMatch(snap);
  if (!rehearsal.getPlayerTurnActions().canKyuushu) {
    throw new Error('Seeded hand does not enable canKyuushu');
  }

  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  if (!world.decorations?.some((item) => item.kind === 'mahjongParlor')) {
    world.coins += 1_000_000n;
    world.decorationShells += 1_000_000n;
    const plot = lines.nearestEmptyPlot(world);
    if (!plot || !harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z)) {
      throw new Error('No free plot for mahjongParlor');
    }
  }
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: mahjong.MAHJONG_BUY_IN_4P,
      snapshot: rehearsal.serialize(),
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

async function seedExhaustiveDraw(opponents) {
  const [save, harbor, lines, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/mahjong/index.ts'),
  ]);
  const base = mahjong.createMahjongMatch({
    mode: '4p',
    length: 'east',
    seed: 19,
    opponents: opponents.map(({ role, gender }) => mahjong.getMahjongProfile(role, gender)),
  });
  const snap = JSON.parse(JSON.stringify(base.serialize()));

  const tiles = [...snap.seats.flatMap((seat) => seat.hand), ...snap.wall];
  const take = (type) => {
    const idx = tiles.findIndex((x) => x.type === type);
    if (idx < 0) throw new Error('Missing tile type ' + type);
    return tiles.splice(idx, 1)[0];
  };

  // Seat 0 (human): 23456m 345p 567s 88p -> 3 waits: 1m, 4m, 7m
  const seat0Hand = [1, 2, 3, 4, 5, 11, 12, 13, 22, 23, 24, 16, 16].map(take);
  const drawn = take(31); // safe White dragon discard
  // Seat 1 (AI): 123m 567p 789s 23s 99p -> 2 waits: 1s, 4s
  const seat1Hand = [0, 1, 2, 13, 14, 15, 24, 25, 26, 19, 20, 17, 17].map(take);
  // Seats 2 & 3: noten (no white dragon 31)
  const takeNoten = () => {
    const picked = [];
    for (let i = tiles.length - 1; i >= 0 && picked.length < 13; i--) {
      if (tiles[i].type === 31) continue;
      picked.push(tiles.splice(i, 1)[0]);
    }
    return picked;
  };
  const seat2Hand = takeNoten();
  const seat3Hand = takeNoten();

  snap.seats[0].hand = seat0Hand;
  snap.seats[0].drawnTile = drawn;
  snap.seats[1].hand = seat1Hand;
  snap.seats[1].drawnTile = null;
  snap.seats[2].hand = seat2Hand;
  snap.seats[2].drawnTile = null;
  snap.seats[3].hand = seat3Hand;
  snap.seats[3].drawnTile = null;
  snap.wall = [drawn, ...tiles];
  snap.wallBackIdx = snap.wall.length - 1;
  snap.wallFrontIdx = snap.wallBackIdx - 3;
  snap.liveWallRemaining = 0;
  snap.turnSeat = 0;
  snap.phase = 'awaiting_player_turn';
  snap.isFirstGoAround = [false, false, false, false];
  snap.anyCallMade = false;
  snap.lastEvent = null;

  const rehearsal = mahjong.deserializeMahjongMatch(snap);
  rehearsal.playerDiscard(drawn.id);
  if (
    rehearsal.phase !== 'round_end' ||
    rehearsal.roundResult?.drawKind !== 'exhaustive' ||
    !rehearsal.roundResult.tenpaiSeats.includes(0) ||
    !rehearsal.roundResult.tenpaiSeats.includes(1)
  ) {
    throw new Error('Failed to seed exhaustive draw: ' + JSON.stringify(rehearsal.roundResult));
  }

  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  if (!world.decorations?.some((item) => item.kind === 'mahjongParlor')) {
    world.coins += 1_000_000n;
    world.decorationShells += 1_000_000n;
    const plot = lines.nearestEmptyPlot(world);
    if (!plot || !harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z)) {
      throw new Error('No free plot for mahjongParlor');
    }
  }
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: mahjong.MAHJONG_BUY_IN_4P,
      snapshot: rehearsal.serialize(),
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

export default async function (ui) {
  const { page } = ui;
  await ui.open('#/settings');
  const { origin } = new URL(page.url());

  // 1. Player turn with Kyuushu button visible
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedKyuushu, opponents);
  await page.goto(origin + '/#/mahjong');
  await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy, undefined, {
    timeout: 180000,
    polling: 200,
  });
  await ui.wait(1200);
  await ui.settle();
  await ui.shot('1-kyuushu-button');

  // 2. Tap Kyuushu button -> Kyuushu draw overlay
  const kyuushuLabel = await ui.t('mahjong.actions.kyuushu');
  await ui.tapText(kyuushuLabel, { nth: -1 });
  await ui.wait(1400);
  await ui.settle();
  await ui.shot('2-kyuushu-overlay');

  // 3. Exhaustive draw overlay with tenpai hands + wait strips
  await page.goto(origin + '/__ui-blank');
  await page.evaluate(seedExhaustiveDraw, opponents);
  await page.goto(origin + '/#/mahjong');
  await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy, undefined, {
    timeout: 180000,
    polling: 200,
  });
  await ui.wait(1500);
  await ui.settle();
  await ui.shot('3-exhaustive-overlay');
}
