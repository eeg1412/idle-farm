// Reversi (黑白棋) and the board game club lobby: game selection, options, rules, statistics, table states and results.

async function seedClub(request) {
  const [save, harbor, lines, bg] = await Promise.all([
    import('/src/platform/world-save.ts'), import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'), import('/src/game/boardgame/index.ts'),
  ])
  const db = await save.openWorldSave({ development: true })
  const world = await save.readWorldSave(db)
  world.decorationShells += 1_000_000n
  if (!world.decorations?.some((d) => d.kind === 'boardGameClub')) {
    const plot = lines.nearestEmptyPlot(world)
    if (!plot || !harbor.placeDecoration(world, 'boardGameClub', plot.x, plot.z)) throw new Error('No free plot')
  }
  delete world.boardGame
  if (request) {
    const { firstMove = 'playerFirst', want, plies = 0, role = 'livestock', gender = 'female' } = request
    const found = findMatch()
    if (!found) throw new Error('No Reversi match for ' + want)
    world.boardGame = { activeMatch: { gameId: 'reversi', snapshot: found } }

    // Random playouts from fixed seeds until one reaches the wanted position.
    function findMatch() {
      for (let seed = 1; seed < 20000; seed++) {
        let state = seed * 2654435761 >>> 0
        const random = () => (state = Math.imul(state ^ state >>> 15, 2246822519) + 0x9e3779b9 >>> 0) / 2 ** 32
        const match = bg.createReversiMatch({
          gameId: 'reversi', playerCount: 2, firstMove, opponents: [bg.getLudoProfile(role, gender)], seed,
        })
        let before = match.getSnapshot()
        for (let ply = 0; ; ply++) {
          const now = match.getSnapshot()
          const human = now.turnSeat === 0
          if (now.phase === 'match_end') {
            const result = now.isDraw ? 'draw' : now.winnerSeat === 0 ? 'win' : 'lose'
            if (want === 'end-' + result) return now
            if (want === 'last-' + result && before.turnSeat === 0 && before.legalMoves.length > 0) return before
            break
          }
          if (want === 'turn' && ply >= plies && human && now.legalMoves.length >= 4) return now
          if (want === 'opponent' && ply >= plies && !human && now.legalMoves.length >= 4) return now
          if (want === 'pass-player' && human && !now.legalMoves.length) return now
          if (want === 'pass-opponent' && !human && !now.legalMoves.length) return now
          before = now
          if (now.legalMoves.length) match.place(now.legalMoves[Math.floor(random() * now.legalMoves.length)].cell)
          else match.pass()
        }
      }
    }
  }
  await save.writeWorldSave(db, world)
  db.close()
}

export default async function (ui) {
  const { page } = ui
  await ui.open('#/settings')
  const { origin } = new URL(page.url())

  async function enter(request) {
    await page.goto(origin + '/__ui-blank')
    await page.evaluate(seedClub, request)
    await page.goto(origin + '/#/boardgame')
    await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy, undefined, { timeout: 180000, polling: 200 })
    await ui.wait(1500)
  }

  // Legal cells show the pointer cursor, so a sweep over the board finds them without knowing the camera.
  async function legalCells() {
    const { width, height } = page.viewportSize()
    const cells = []
    for (let y = height * 0.2; y < height * 0.85; y += 11) {
      for (let x = width * 0.06; x < width * 0.94; x += 11) {
        await page.mouse.move(x, y)
        const cursor = await page.evaluate(() => [...document.querySelectorAll('canvas')].map((c) => c.style.cursor).join(' '))
        if (cursor.includes('pointer') && !cells.some((c) => Math.hypot(c.x - x, c.y - y) < 26)) cells.push({ x: x + 5, y: y + 5 })
        if (cells.length >= 2) return cells
      }
    }
    return cells
  }

  // Narrow screens show the two header buttons as icons only.
  async function openHeader(key, fromRight) {
    const label = await ui.t(key)
    if ((await ui.texts()).some(({ text }) => text === label)) await ui.tapText(label)
    else await ui.tap(page.viewportSize().width - fromRight, 27)
    await ui.wait(500)
  }

  await enter(null)
  await ui.shot('01-lobby')
  const ludo = await ui.t('boardgame.games.ludo')
  const reversi = await ui.t('boardgame.games.reversi')
  const { width, height } = page.viewportSize()
  if (width < 720 || width < height) {
    await ui.tapText(ludo)
    await ui.wait(300)
    await ui.shot('02-select-open')
  }
  await ui.tapText(reversi)
  await ui.wait(400)
  await ui.shot('03-lobby-reversi')
  await openHeader('boardgame.rules', 36)
  await ui.shot('04-rules')
  await page.keyboard.press('Escape')
  await ui.wait(300)

  await enter({ want: 'turn', plies: 22 })
  await ui.shot('10-player-turn')
  const cells = await legalCells()
  console.log(ui.view.name + ' legal cells found: ' + JSON.stringify(cells))
  if (cells.length) {
    await page.mouse.move(cells[0].x, cells[0].y)
    await ui.wait(500)
    await ui.shot('11-preview')
    await ui.rotate()
    await ui.wait(700)
    await ui.shot('12-rotated')
    await ui.rotate()
    await ui.wait(700)
    const again = await legalCells()
    await ui.tap(again[0].x, again[0].y)
    await ui.wait(500)
    await ui.shot('13-placing', { still: false })
    await ui.wait(6000)
    await ui.shot('14-after-reply')
  }

  // Touch: the first tap previews with a hint, the second on the same cell plays.
  await enter({ want: 'turn', plies: 22 })
  const [touched] = await legalCells()
  await page.mouse.move(2, height - 2)
  const cdp = await page.context().newCDPSession(page)
  const touch = async () => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touched.x, y: touched.y }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await ui.wait(300)
  await touch()
  await ui.wait(500)
  await ui.shot('16-touch-preview', { still: false })
  await touch()
  await ui.wait(350)
  await ui.shot('17-touch-placed', { still: false })

  await enter({ want: 'pass-player' })
  await ui.shot('20-pass-player', { still: false })
  await enter({ want: 'pass-opponent' })
  await ui.shot('21-pass-opponent', { still: false })

  for (const result of ['win', 'lose', 'draw']) {
    await enter({ want: 'end-' + result })
    await ui.shot('30-result-' + result)
  }

  // A whole match from the lobby on auto-play at double speed, up to the banner and the results.
  if (ui.view.name === '390x844' || ui.view.name === '844x390') {
    await enter(null)
    if (width < 720 || width < height) await ui.tapText(await ui.t('boardgame.games.ludo'))
    await ui.tapText(await ui.t('boardgame.games.reversi'))
    await ui.wait(400)
    await page.mouse.move(width / 2, height * 0.7)
    for (let i = 0; i < 4; i++) {
      await page.mouse.wheel(0, 900)
      await ui.wait(150)
    }
    await ui.wait(500)
    await ui.tapText(await ui.t('boardgame.lobby.startMatch'))
    await ui.wait(250)
    await ui.shot('60-opening', { still: false })
    await ui.wait(3500)
    const speed = (await ui.texts()).find(({ text }) => /^1\s*[×x]$/.test(text))
    await ui.tap(speed.visible.x + 6, speed.visible.y + 6)
    const autoText = await ui.t('boardgame.table.autoPlay')
    const autoNode = (await ui.texts()).find(({ text }) => text === autoText)
    await ui.tap(autoNode.visible.x + 6, autoNode.visible.y + 6)
    await ui.wait(4000)
    await ui.shot('61-auto-play', { still: false })
    const again = await ui.t('boardgame.result.playAgain')
    const banner = await ui.t('boardgame.result.victoryBanner')
    let bannerShot = false
    for (let i = 0; i < 3000; i++) {
      const shown = (await ui.texts()).map(({ text }) => text)
      if (shown.includes(again)) break
      if (!bannerShot && shown.includes(banner)) {
        bannerShot = true
        await ui.wait(250)
        await ui.shot('62-victory', { still: false })
      }
      await ui.wait(80)
    }
    await ui.wait(2500)
    await ui.shot('63-final')
  }
}
