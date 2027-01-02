// Old Maid (抽鬼牌): lobby options, rules, statistics, each table state for four and two players, and the results.

async function seedOldMaid(request) {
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
  if (request?.stats) {
    const stats = await import('/src/game/entertainment-stats.ts')
    const profiles = [['livestock', 'female'], ['orders', 'female'], ['construction', 'male']].map(([role, gender]) => bg.getLudoProfile(role, gender))
    for (let seed = 1; seed <= 24; seed++) {
      const players = seed % 3 ? 4 : 2
      const cards = bg.createOldMaidMatch({ gameId: 'oldMaid', playerCount: players, tells: true, opponents: profiles.slice(0, players - 1), seed })
      for (let now = cards.getSnapshot(); now.phase !== 'match_end'; now = cards.getSnapshot()) {
        if (now.phase === 'awaiting_offer') {
          cards.raise(now.seats[0].hand[0].id)
          cards.confirmOffer()
        } else cards.draw(bg.pickOldMaidDraw(now))
      }
      stats.recordBoardGameMatch(world, cards.getSnapshot(), 'completed')
      const discs = bg.createReversiMatch({
        gameId: 'reversi', playerCount: 2, firstMove: seed % 2 ? 'playerFirst' : 'opponentFirst',
        strength: seed % 4 ? 'casual' : 'serious', opponents: [profiles[seed % 3]], seed,
      })
      for (let now = discs.getSnapshot(), step = seed; now.phase !== 'match_end'; now = discs.getSnapshot(), step = (step * 7 + 3) % 9973) {
        if (now.legalMoves.length) discs.place(now.legalMoves[step % 97 % now.legalMoves.length].cell)
        else discs.pass()
      }
      stats.recordBoardGameMatch(world, discs.getSnapshot(), 'completed')
    }
  } else if (request) {
    const { players = 4, want, turns = 0, tells = true } = request
    const people = [['livestock', 'female'], ['orders', 'female'], ['construction', 'male']]
    const found = findMatch()
    if (!found) throw new Error('No Old Maid match for ' + want)
    world.boardGame = { activeMatch: { gameId: 'oldMaid', snapshot: found } }

    function findMatch() {
      for (let seed = 1; seed < 5000; seed++) {
        const match = bg.createOldMaidMatch({
          gameId: 'oldMaid', playerCount: players, tells,
          opponents: people.slice(0, players - 1).map(([role, gender]) => bg.getLudoProfile(role, gender)), seed,
        })
        let before = null
        for (let turn = 0; turn < 400; turn++) {
          const now = match.getSnapshot()
          const human = now.seats[0]
          if (now.phase === 'match_end') {
            if (want === 'end-first' && human.finishRank === 1) return now
            if (want === 'end-last' && human.finishRank === players) return now
            break
          }
          const active = now.seats.filter((seat) => seat.hand.length > 0).length
          if (turn >= turns) {
            if (want === 'draw' && now.phase === 'awaiting_draw' && now.turnSeat === 0) return now
            if (want === 'offer' && now.phase === 'awaiting_offer' && human.hand.some((card) => card.kind === 'ghost')) return now
            if (want === 'watch' && human.finishRank !== null && active >= 2) return now
            if (want === 'duel' && active === 2 && human.hand.length > 0 && now.phase === 'awaiting_draw' && now.turnSeat === 0) return now
          }
          before = now
          if (now.phase === 'awaiting_offer') match.confirmOffer()
          else match.draw(bg.pickOldMaidDraw(now))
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
    await page.evaluate(seedOldMaid, request)
    await page.goto(origin + '/#/boardgame')
    await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy, undefined, { timeout: 180000, polling: 200 })
    await ui.wait(1500)
  }

  // Cards that can be tapped show the pointer cursor.
  async function findCard(fromY, toY) {
    const { width, height } = page.viewportSize()
    for (let y = height * fromY; y < height * toY; y += 10) {
      for (let x = width * 0.2; x < width * 0.8; x += 14) {
        await page.mouse.move(x, y)
        const cursor = await page.evaluate(() => [...document.querySelectorAll('canvas')].map((c) => c.style.cursor).join(' '))
        if (cursor.includes('pointer')) return { x: x + 6, y: y + 20 }
      }
    }
    return null
  }

  // Narrow screens show the two header buttons as icons only.
  async function openHeader(key, fromRight) {
    const label = await ui.t(key)
    if ((await ui.texts()).some(({ text }) => text === label)) await ui.tapText(label)
    else await ui.tap(page.viewportSize().width - fromRight, 27)
    await ui.wait(500)
  }

  await enter({ stats: true })
  const { width, height } = page.viewportSize()
  if (width < 720 || width < height) await ui.tapText(await ui.t('boardgame.games.ludo'))
  await ui.tapText(await ui.t('boardgame.games.oldMaid'))
  await ui.wait(400)
  await ui.shot('01-lobby')
  await openHeader('boardgame.rules', 36)
  await ui.shot('02-rules')
  await page.keyboard.press('Escape')
  await ui.wait(300)
  // Statistics of both games: every page, and the drop-down of the narrow dialog.
  await openHeader('entertainment.stats.button', width < 440 ? 88 : 135)
  const pages = { oldMaid: ['overview', 'cards', 'opponents'], reversi: ['overview', 'board', 'opponents'] }
  for (const game of Object.keys(pages)) {
    const name = await ui.t('boardgame.games.' + game)
    if (game === 'reversi') {
      const last = await ui.t('boardgame.games.oldMaid')
      const drop = !(await ui.texts()).some(({ text }) => text === name)
      if (drop) {
        await ui.tapText(last, { nth: -1 })
        await ui.wait(300)
        await ui.shot('05-stats-select')
      }
      await ui.tapText(name, { nth: -1 })
      await ui.wait(400)
    }
    for (const id of pages[game]) {
      const label = await ui.t('entertainment.stats.pages.' + id)
      if (!(await ui.texts()).some(({ text }) => text === label)) continue
      await ui.tapText(label)
      await ui.wait(400)
      await ui.shot('06-stats-' + game.toLowerCase() + '-' + id)
    }
  }
  await page.keyboard.press('Escape')
  await ui.wait(300)

  // The start button lies below the fold on low screens.
  await page.mouse.move(width / 2, height * 0.7)
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 900)
    await ui.wait(150)
  }
  await ui.wait(500)
  await ui.tapText(await ui.t('boardgame.lobby.startMatch'))
  await ui.wait(1600)
  await ui.shot('03-deal', { still: false })
  await ui.wait(4500)
  await ui.shot('04-dealt', { still: false })

  await enter({ want: 'draw' })
  await ui.shot('10-draw')
  const card = await findCard(0.12, 0.6)
  console.log(ui.view.name + ' card found: ' + JSON.stringify(card))
  if (card) {
    await ui.tap(card.x, card.y)
    await ui.wait(700)
    await ui.shot('11-draw-selected')
    await ui.rotate()
    await ui.wait(700)
    await ui.shot('12-rotated')
    await ui.rotate()
    await ui.wait(700)
    await ui.tapText(await ui.t('boardgame.oldMaid.table.draw'))
    await ui.wait(900)
    await ui.shot('13-drawing', { still: false })
    await ui.wait(3500)
    await ui.shot('14-after-draw', { still: false })
  }

  await enter({ want: 'offer' })
  await ui.shot('20-offer')
  const own = await findCard(0.6, 0.97)
  if (own) {
    await ui.tap(own.x, own.y)
    await ui.wait(700)
    await ui.shot('21-offer-raised')
  }
  await enter({ want: 'watch' })
  await ui.shot('30-watch', { still: false })
  await enter({ want: 'draw', players: 2 })
  await ui.shot('40-two-player-draw')
  await enter({ want: 'duel', turns: 20 })
  await ui.shot('41-duel')
  await enter({ want: 'end-first' })
  await ui.shot('50-result-first')
  await enter({ want: 'end-last' })
  await ui.shot('51-result-last')

  // A whole match from the lobby on auto-play at double speed, up to the banner and the results.
  if (ui.view.name === '390x844' || ui.view.name === '844x390') {
    await enter(null)
    if (width < 720 || width < height) await ui.tapText(await ui.t('boardgame.games.ludo'))
    await ui.tapText(await ui.t('boardgame.games.oldMaid'))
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
