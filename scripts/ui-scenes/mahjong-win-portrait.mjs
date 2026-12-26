// Mahjong result portraits: an opponent's win detail and score flow must never swap a portrait.
// Seeds a table where the human's tsumogiri lets seat 1 draw its winning tile, then runs it three
// times through #/mahjong: a) normal network, b) held portrait requests, c) a full portrait that fails.

const winner = { role: 'tasks', gender: 'female' };
const opponents = [winner, { role: 'estate', gender: 'male' }, { role: 'field', gender: 'female' }];
const fullPath = ({ role, gender }) => `/art/mahjong/full-portraits/${role}/${gender}-happy.webp`;
const facePath = ({ role, gender }, expression) =>
  `/art/managers/portraits/${role}/${gender}-${expression}.webp`;

async function seedOpponentTsumo(opponents) {
  const [save, harbor, lines, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'),
    import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'),
    import('/src/game/mahjong/index.ts'),
  ]);
  const base = mahjong.createMahjongMatch({
    mode: '4p', length: 'east', seed: 7,
    opponents: opponents.map(({ role, gender }) => mahjong.getMahjongProfile(role, gender)),
  });
  const snap = JSON.parse(JSON.stringify(base.serialize()));

  // The wall still lists the dealer's drawn tile at index 0, so hands + wall are all dealt tiles once.
  const tiles = [...snap.seats.flatMap((seat) => seat.hand), ...snap.wall];
  const take = (matches) => {
    const index = tiles.findIndex(matches);
    if (index < 0) throw new Error('Missing tile for the seeded hand');
    return tiles.splice(index, 1)[0];
  };
  const north = 30;
  // Seat 1: 234m 345p 456s 66p 67s, completed by 8s (menzen tsumo, tanyao, pinfu).
  const waiting = [1, 2, 3, 11, 12, 13, 21, 22, 23, 14, 14, 23, 24].map((type) => take((x) => x.type === type));
  const winning = take((x) => x.type === 25);
  const drawn = take((x) => x.type === north);
  // Nobody else holds a north, so nobody can call or win on the human's discard.
  const other = () => Array.from({ length: 13 }, () => take((x) => x.type !== north));
  const hands = [other(), waiting, other(), other()];
  snap.seats.forEach((seat, index) => {
    seat.hand = hands[index];
    seat.drawnTile = index === 0 ? drawn : null;
  });
  snap.wall = [drawn, winning, ...tiles];
  // Past the first go-around: a first-draw win would be a yakuman.
  snap.isFirstGoAround = snap.isFirstGoAround.map(() => false);
  snap.lastEvent = null;

  const rehearsal = mahjong.deserializeMahjongMatch(snap);
  rehearsal.playerDiscard(drawn.id);
  const event = rehearsal.stepAi();
  if (event?.kind !== 'tsumo' || event.seat !== 1 || rehearsal.roundResult?.matchEndsAfterRound !== false) {
    throw new Error('The seeded table does not lead to a seat 1 tsumo: ' + JSON.stringify(event));
  }

  const db = await save.openWorldSave({ development: true });
  const world = await save.readWorldSave(db);
  if (!world.decorations?.some((item) => item.kind === 'mahjongParlor')) {
    world.coins += 1_000_000n;
    world.decorationShells += 1_000_000n;
    const plot = lines.nearestEmptyPlot(world);
    if (!plot || !harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z)) {
      throw new Error('No free plot for the mahjong parlor');
    }
  }
  world.mahjong = {
    debt: 0n,
    activeMatch: {
      buyIn: mahjong.MAHJONG_BUY_IN_4P,
      snapshot: mahjong.deserializeMahjongMatch(snap).serialize(),
    },
  };
  await save.writeWorldSave(db, world);
  db.close();
}

// Runs in the page: loaded portrait images drawn by the result overlay, with their own alpha.
function installProbe() {
  globalThis.__portraits = () => {
    const found = [];
    const visit = (node) => {
      const label = node.texture?.label;
      if (typeof label === 'string' && /\/(full-)?portraits\//.test(label)) {
        found.push({ path: new URL(label, location.href).pathname, alpha: node.alpha });
      }
      for (const child of node.children) visit(child);
    };
    const layer = globalThis.__ui?.app.stage.getChildByLabel('mahjong-overlay-layer', true);
    if (layer) visit(layer);
    return found;
  };
}

// Runs in the page: stops the game clock and moves it only by hand, so the 220 ms fade can be
// caught at an exact point however slow the machine is.
async function freezeClock() {
  const frame = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = (callback) => frame.call(globalThis, () => callback(performance.now()));
  // A frame queued earlier still carries the browser's own time, which may be later than the frozen
  // one: the ticker would then wait for the clock to catch up. Let it pass first.
  for (let i = 0; i < 2; i++) await new Promise((done) => frame.call(globalThis, done));
  let time = performance.now();
  performance.now = () => time;
  globalThis.__advanceClock = (ms) => { time += ms; };
  globalThis.__normalClock = () => {
    delete performance.now;
    globalThis.requestAnimationFrame = frame;
  };
}

export default async function (ui) {
  const { page } = ui;
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  await ui.open('#/settings');
  const { origin } = new URL(page.url());

  const finished = new Set();
  page.on('requestfinished', (request) => finished.add(new URL(request.url()).pathname));

  // Held requests by path. Releasing with 'fail' answers with an undecodable image, which takes the
  // same failure path as an aborted request without a browser console error in the manifest.
  const gates = new Map();
  const hold = (path) => {
    let release;
    const answer = new Promise((done) => { release = done; });
    gates.set(path, { answer, release });
  };
  const release = (path, answer = 'continue') => gates.get(path).release(answer);
  await page.route((url) => url.pathname.startsWith('/art/'), async (route) => {
    const gate = gates.get(new URL(route.request().url()).pathname);
    if (gate && await gate.answer === 'fail') {
      await route.fulfill({ status: 200, contentType: 'image/webp', body: '' });
    } else await route.continue();
  });

  // Every case starts from a new document, so no texture of an earlier case is left.
  async function enterTable(held = []) {
    for (const gate of gates.values()) gate.release('continue');
    await page.goto(origin + '/__ui-blank');
    gates.clear();
    finished.clear();
    await page.evaluate(seedOpponentTsumo, opponents);
    held.forEach(hold);
    await page.goto(origin + '/#/mahjong');
    await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy,
      undefined, { timeout: 180000, polling: 200 });
    await page.evaluate(installProbe);
  }

  // ui.tapText() waits for open requests, which would last as long as they are held.
  async function tapNow(label) {
    let match;
    for (let attempt = 0; attempt < 100 && !match; attempt++) {
      match = (await ui.texts()).filter(({ text }) => text === label).at(-1);
      if (!match) await ui.wait(100);
    }
    check(match, 'Text not found: ' + label);
    const { visible } = match;
    await ui.tap(visible.x + visible.width / 2, visible.y + visible.height / 2);
  }

  const portraits = () => page.evaluate(() => globalThis.__portraits());
  const autoDiscard = await ui.t('mahjong.table.autoTsumogiri');
  const nextRound = await ui.t('mahjong.result.nextRound');

  async function playToWin() {
    await tapNow(autoDiscard);
    await page.waitForFunction(
      (label) => globalThis.__uiTexts().some(({ text }) => text === label),
      nextRound, { timeout: 60000, polling: 'raf' },
    );
  }

  async function toScoreFlow() {
    await tapNow(nextRound);
    await page.waitForFunction(() => {
      const shown = globalThis.__portraits();
      return shown.length >= 3 && shown.every(({ path }) => !path.includes('/full-portraits/'));
    }, undefined, { timeout: 15000, polling: 100 });
  }

  // a) Normal network: everything is there before the win, and nothing fades or changes.
  await enterTable();
  const wanted = opponents.flatMap((who) =>
    [fullPath(who), ...['smile', 'happy', 'sad'].map((expression) => facePath(who, expression))]);
  for (let i = 0; i < 300 && !wanted.every((path) => finished.has(path)); i++) await ui.wait(100);
  const missing = wanted.filter((path) => !finished.has(path));
  check(!missing.length, 'Not prewarmed at the table: ' + missing.join(' '));
  await ui.wait(800);
  await ui.settle();
  await playToWin();
  const first = await portraits();
  await ui.shot('a1-win-early', { still: false });
  check(first.length === 1 && first[0].path === fullPath(winner) && first[0].alpha === 1,
    'The full portrait was not complete at once: ' + JSON.stringify(first));
  await ui.wait(3000);
  await ui.shot('a2-win');
  await ui.rotate();
  await ui.wait(600);
  await ui.shot('a3-win-rotated');
  await ui.rotate();
  await ui.wait(600);
  await toScoreFlow();
  await ui.wait(1800);
  await ui.shot('a4-score');
  const scoreFaces = (await portraits()).map(({ path }) => path);
  check(scoreFaces.includes(facePath(winner, 'happy')) &&
    opponents.slice(1).every((who) => scoreFaces.includes(facePath(who, 'sad'))),
  'Unexpected score flow expressions: ' + scoreFaces.join(' '));

  // b) Slow network: blank, then a fade; the score flow keeps the expression it started with.
  const lateFaces = [facePath(winner, 'happy'), ...opponents.slice(1).map((who) => facePath(who, 'sad'))];
  await enterTable([fullPath(winner), ...lateFaces]);
  await ui.wait(1500);
  await playToWin();
  await ui.wait(3000);
  const blank = await portraits();
  check(!blank.length, 'Expected no portrait while the full one loads: ' + JSON.stringify(blank));
  await ui.shot('b1-win-blank', { still: false });
  await page.evaluate(freezeClock);
  release(fullPath(winner));
  // It arrives fully transparent, then 40 of its 220 ms pass.
  await page.waitForFunction(() => globalThis.__portraits()[0]?.alpha === 0,
    undefined, { timeout: 30000, polling: 50 });
  await page.evaluate(() => globalThis.__advanceClock(40));
  await page.waitForFunction(() => {
    const [shown] = globalThis.__portraits();
    return shown && shown.alpha > 0.4 && shown.alpha < 0.5;
  }, undefined, { timeout: 15000, polling: 50 }).catch(async () => {
    throw new Error('The fade did not follow the clock: ' + JSON.stringify(await portraits()));
  });
  await ui.shot('b2-win-fading', { still: false });
  await page.evaluate(() => globalThis.__normalClock());
  await ui.wait(1000);
  const [settled] = await portraits();
  check(settled?.path === fullPath(winner) && settled.alpha === 1,
    'The late portrait did not finish its fade: ' + JSON.stringify(settled));
  await ui.shot('b3-win-late', { still: false });
  await toScoreFlow();
  await ui.wait(1800);
  const before = (await portraits()).map(({ path }) => path);
  await ui.shot('b4-score-held', { still: false });
  check(opponents.every((who) => before.includes(facePath(who, 'smile'))),
    'Expected the smile while the others load: ' + before.join(' '));
  lateFaces.forEach((path) => release(path));
  for (let i = 0; i < 100 && !lateFaces.every((path) => finished.has(path)); i++) await ui.wait(100);
  check(lateFaces.every((path) => finished.has(path)), 'The held portraits did not arrive');
  await ui.wait(800);
  await ui.shot('b5-score-released');
  const after = (await portraits()).map(({ path }) => path);
  check(before.join() === after.join(), 'A score flow expression changed: ' + after.join(' '));

  // c) The full portrait fails while its space is blank: the square avatar takes its place.
  await enterTable([fullPath(winner)]);
  await ui.wait(1500);
  await playToWin();
  await ui.wait(3000);
  const waiting = await portraits();
  check(!waiting.length, 'Expected no portrait before the failure: ' + JSON.stringify(waiting));
  release(fullPath(winner), 'fail');
  await page.waitForFunction((path) => globalThis.__portraits().some((shown) => shown.path === path),
    facePath(winner, 'happy'), { timeout: 15000, polling: 100 });
  await ui.wait(600);
  await ui.shot('c1-win-failed');
}
