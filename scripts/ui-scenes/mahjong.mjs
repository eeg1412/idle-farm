// Mahjong table on every graphics tier: opens a saved match late in a round, lets the opponents
// play up to the player's turn, then switches tiers while the table stays open.

// Leaves a match right after the player's discard; the following turns reach the player without a prompt.
async function seedMatch() {
  const [save, harbor, lines, mahjong] = await Promise.all([
    import('/src/platform/world-save.ts'), import('/src/game/harbor.ts'),
    import('/src/game/production-lines.ts'), import('/src/game/mahjong/index.ts'),
  ])
  const db = await save.openWorldSave({ development: true })
  const world = await save.readWorldSave(db)
  world.coins += 1_000_000n
  world.decorationShells += 1_000_000n
  const plot = lines.nearestEmptyPlot(world)
  const placed = plot && harbor.placeDecoration(world, 'mahjongParlor', plot.x, plot.z)
  if (!placed) throw new Error('No free plot for the mahjong parlor')
  const opponents = ['female', 'male', 'female'].map((gender, i) =>
    mahjong.getMahjongProfile(Object.keys(mahjong.MAHJONG_CHARACTER_PROFILES)[i], gender))
  function find() {
    for (let seed = 1; seed < 400; seed++) {
      const match = mahjong.createMahjongMatch({ mode: '4p', length: 'east', opponents, seed })
      let start = null
      for (let step = 0; step < 400; step++) {
        if (match.phase === 'playing') match.stepAi()
        else if (match.phase === 'awaiting_player_reaction') { match.playerPassReaction(); start = null }
        else if (match.phase === 'awaiting_player_turn') {
          const seats = match.seats
          if (start && match.liveWallRemaining < 34 && seats.some(seat => seat.isRiichi) &&
              seats.some(seat => seat.melds.length) && !match.getPlayerTurnActions().canTsumo) return start
          const seat = seats[0]
          match.playerDiscard((seat.drawnTile ?? seat.hand.at(-1)).id)
          start = match.phase === 'playing' ? match.serialize() : null
        } else break
      }
    }
    throw new Error('No suitable mahjong round')
  }
  world.mahjong = { debt: 0n, activeMatch: { buyIn: mahjong.MAHJONG_BUY_IN_4P, snapshot: find() } }
  await save.writeWorldSave(db, world)
  db.close()
}

// Frames that cleared the table canvas and the interface canvas within `ms`.
function countFrames(ms) {
  const proto = WebGL2RenderingContext.prototype
  const clear = proto.clear
  const frames = { table: new Set(), ui: new Set() }
  let frame = 0
  let running = true
  const tick = () => { frame++; if (running) requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
  proto.clear = function (mask) {
    frames[this.canvas.id === 'game' ? 'ui' : 'table'].add(frame)
    return clear.call(this, mask)
  }
  return new Promise(done => setTimeout(() => {
    running = false
    proto.clear = clear
    const table = [...document.querySelectorAll('canvas')].find(node => node.id !== 'game')
    done({ screenFrames: frame, table: frames.table.size, ui: frames.ui.size, buffer: `${table.width}x${table.height}` })
  }, ms))
}

export default async function (ui) {
  const { page } = ui
  await ui.open('#/settings')
  const { origin } = new URL(page.url())
  await page.goto(origin + '/__ui-blank')
  await page.evaluate(seedMatch)
  await page.goto(origin + '/#/mahjong')
  await page.waitForFunction(() => globalThis.__ui && !globalThis.__ui.busy, undefined, { timeout: 180000, polling: 200 })
  const graphics = patch => page.evaluate(async patch =>
    (await import('/src/platform/graphics.ts')).setGraphics(patch), patch)
  // The first load uses the low tier, so the opponents' turns are drawn without breathing lights.
  await graphics({ mode: 'low', powerSaving: false })
  await ui.wait(9000)
  for (const [name, patch] of [
    ['low', { mode: 'low' }], ['medium', { mode: 'medium' }], ['high', { mode: 'high' }],
    ['high-saving', { mode: 'high', powerSaving: true }], ['low-again', { mode: 'low', powerSaving: false }],
  ]) {
    await graphics(patch)
    await ui.wait(1500)
    console.log(ui.view.name, name, JSON.stringify(await page.evaluate(countFrames, 3000)))
    await ui.shot(name)
  }
  await ui.rotate()
  await ui.shot('low-rotated')
}
