// Node-side Director controller passed to user promo scripts.
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { concatClips, extractPoster } from './ffmpeg.mjs'

const LOAD_TIMEOUT_MS = 180_000
const GAME_BGM_TRACKS = new Set([
  'research',
  'management',
  'warehouse',
  'merchant',
  'processing',
  'tasks',
  'orders',
  'livestock',
  'field',
  'fish',
  'random',
])
const pause = ms => new Promise(done => setTimeout(done, ms))
const squash = text => String(text).replace(/\s+/g, '')

function still(before, after) {
  return before.length === after.length && after.every((now, i) => {
    const old = before[i]
    const near = (a, b) => Math.abs(a - b) < 1
    return near(old.y, now.y) && near(old.height, now.height) &&
      (near(old.x, now.x) || near(old.x + old.width, now.x + now.width) ||
        near(old.x + old.width / 2, now.x + now.width / 2)) &&
      (old.text === now.text || !now.text.startsWith(old.text))
  })
}

export function createDirector({
  page,
  origin,
  blankPath = '/__promo-blank',
  clientPath = '/__promo-client.mjs',
  chunkUrl = '/__promo-chunk',
  bgmUrl = '/__promo-bgm',
  size,
  fps,
  bitrate,
  locale,
  audio,
  bgmSpec = 'field',
  uiMode = 'off',
  encoder = 'auto',
  devUi,
  tag,
  outputDir,
  rawDir,
  ffmpegPath,
  backend,
  command,
  chunkStore,
}) {
  const requests = new Set()
  const shots = []
  const shotNames = new Set()
  let currentUiMode = uiMode
  let seeded = false
  let opened = false
  let recorderReady = false
  let savedClockOverride = null
  let savedWeatherOverride = null
  let lastComposed = null
  let lastPoster = null

  page.on('request', request => {
    if (request.isNavigationRequest()) requests.clear()
    requests.add(request)
  })
  page.on('requestfinished', request => requests.delete(request))
  page.on('requestfailed', request => requests.delete(request))

  const texts = () => page.evaluate(() => globalThis.__uiTexts?.() ?? [])
  const listing = async () => (await texts()).map(({ text }) => JSON.stringify(text)).join(' ')

  async function gotoBlank() {
    opened = false
    recorderReady = false
    await page.goto(origin + blankPath, { timeout: LOAD_TIMEOUT_MS })
    const active = await page.evaluate(async () => (await import('/src/i18n/index.ts')).initI18n())
    if (active !== locale) throw new Error(`Unsupported locale: ${locale} (resolved to ${active})`)
  }

  async function applyEnvOverrides() {
    if (savedClockOverride !== null) {
      await page.evaluate(({ hour, rate, instant }) => {
        globalThis.__promoClockOverride = { hour, rate, anchorPerfMs: performance.now() }
        const h = globalThis.__promoHarbor
        if (h) {
          if (instant) {
            h.daylight = undefined
            h.backdrop?.invalidate?.()
          }
          h.sampleTime = 0
          h.flag = true
        }
        const i = globalThis.__promoInterior
        if (i && !i.disposed) {
          if (instant) {
            i.cachedDaylight = null
            i.sunShadowDirty = true
          }
          i.lastDaySampleAt = -Infinity
          i.dirty = true
        }
      }, savedClockOverride)
    }
    if (savedWeatherOverride !== null) {
      await page.evaluate(({ rain, instant }) => {
        globalThis.__promoWeatherOverride = rain
        const h = globalThis.__promoHarbor
        if (h && instant) {
          h.rain = rain
          h.flag = true
        }
        const i = globalThis.__promoInterior
        if (i && !i.disposed) {
          if (instant) i.rain = rain
          i.dirty = true
        }
      }, savedWeatherOverride)
    }
  }

  async function ensureRecorder() {
    if (recorderReady) return
    await page.evaluate(async ({ clientPath, width, height, fps, bitrate, captureAudio, uiMode, chunkUrl }) => {
      const mod = await import(clientPath)
      mod.init({ width, height, fps, bitrate, captureAudio, uiMode, chunkUrl })
    }, {
      clientPath,
      width: size.width,
      height: size.height,
      fps,
      bitrate,
      captureAudio: audio === 'on',
      uiMode: currentUiMode,
      chunkUrl,
    })
    recorderReady = true
  }

  async function settle({ quiet = 500, timeout = 10000 } = {}) {
    const end = Date.now() + timeout
    let before
    let since
    while (Date.now() < end) {
      const [busy, now] = await page.evaluate(() => [
        Boolean(globalThis.__promoGame?.busy),
        globalThis.__uiTexts?.() ?? [],
      ])
      if (busy || requests.size || !before || !still(before, now)) since = undefined
      else since ??= Date.now()
      if (since && Date.now() - since >= quiet) return true
      before = now
      await pause(100)
    }
    return false
  }

  async function waitReady() {
    try {
      await page.waitForFunction(() => {
        const g = globalThis.__promoGame
        if (!g) return false
        if (g.problem) return true
        if (g.busy) return false
        const c3d = document.querySelector('canvas[aria-hidden="true"]')
        const mapVisible = Boolean(c3d && getComputedStyle(c3d).display !== 'none')
        if (location.hash.startsWith('#/house') && mapVisible) {
          const interior = globalThis.__promoInterior
          if (!interior || !interior.prepared || interior.disposed) return false
          return true
        }
        const h = globalThis.__promoHarbor
        if (mapVisible && h && h.openingProgress < 1) return false
        return true
      }, undefined, { timeout: LOAD_TIMEOUT_MS, polling: 200 })
    } catch (error) {
      throw new Error('The game did not finish loading. Visible text: ' + await listing(), { cause: error })
    }
    const problem = await page.evaluate(() => globalThis.__promoGame?.problem)
    if (problem) throw new Error('The game could not start: ' + problem)
  }

  async function seedSave(mutatorFn, args, { settleRewards = true } = {}) {
    await gotoBlank()
    const mutatorSource = typeof mutatorFn === 'function' ? mutatorFn.toString() : null
    await page.evaluate(async ({ mutatorSource, args, development, enableAudio, settleRewards }) => {
      const [game, save, objectives, guides, devTools, dailyTasks, market] = await Promise.all([
        import('/src/game/world.ts'),
        import('/src/platform/world-save.ts'),
        import('/src/game/objectives.ts'),
        import('/src/game/play-guides.ts'),
        import('/src/game/development-tools.ts'),
        import('/src/game/daily-tasks.ts'),
        import('/src/game/market.ts'),
      ])
      const world = game.newWorld(Date.now(), null)
      save.initializeAccountSeed(world)
      game.synchronizeWorldCalendar(world, world.wallAnchorMs)
      objectives.settleTaskRewards(world)
      game.completeIntro(world)
      if (world.manorProfile) world.manorProfile.completed = true
      if (world.settings) {
        // Keep live in-game BGM muted during capture; BGM is rendered & mixed cleanly in FFmpeg compose().
        world.settings.music = 0
        if (enableAudio) world.settings.sound = 80
      }
      for (const id of guides.playGuideLessonIds) guides.declinePlayGuide(world, id)

      if (mutatorSource) {
        const mutator = (0, eval)('(' + mutatorSource + ')')
        await mutator({ world, game, save, objectives, guides, devTools, dailyTasks, market, args })
      }

      if (settleRewards !== false) {
        for (let pass = 0; pass < 20; pass++) {
          dailyTasks.settleDailyTasks(world)
          objectives.settleTaskRewards(world)
          dailyTasks.synchronizeDailyTasks(world, market.localCalendarDay(world.wallAnchorMs))
          objectives.settleTaskRewards(world)
          if (!objectives.hasUnsettledTaskRewards(world) && !dailyTasks.hasUnsettledDailyTasks(world)) {
            break
          }
        }
      }

      const db = await save.openWorldSave({ development })
      try {
        const existing = await save.readWorldSave(db).catch(() => null)
        if (existing) {
          await save.replaceWorldSave(db, world, existing.revision, { clearBackup: true })
        } else {
          await save.writeWorldSave(db, world)
        }
      } finally {
        db.close()
      }
    }, { mutatorSource, args, development: devUi, enableAudio: audio === 'on', settleRewards })
    seeded = true
  }

  async function clearSaveStorage() {
    await gotoBlank()
    await page.evaluate(async ({ development }) => {
      const dbName = development ? 'idle-farm-v7-development' : 'idle-farm-v7'
      await new Promise((done, fail) => {
        const req = indexedDB.deleteDatabase(dbName)
        req.onsuccess = () => done()
        req.onerror = () => fail(req.error)
        req.onblocked = () => done()
      })
    }, { development: devUi })
    seeded = false
  }

  async function open(hash = '', {
    intro = false,
    fresh = false,
    keepRewards = false,
    waitStable = true,
    stableOpts,
  } = {}) {
    const normalizedHash = hash && !hash.startsWith('#') ? '#' + hash : hash
    if (fresh) {
      await clearSaveStorage()
    }
    if (!opened) {
      if (!intro && !seeded) {
        await seedSave()
      }
      await page.goto(origin + '/' + (intro ? '' : normalizedHash), { timeout: LOAD_TIMEOUT_MS })
      opened = true
      recorderReady = false
    } else {
      await page.evaluate(next => { location.hash = next }, normalizedHash)
    }
    await applyEnvOverrides()
    await waitReady()
    await applyEnvOverrides()
    await ensureRecorder()
    if (audio === 'on') {
      await page.evaluate(() => globalThis.__promoGame?.audio?.unlock?.())
    }
    await settle()
    if (!keepRewards) {
      await dismissRewards()
    }
    await warmEncoder({ durationMs: 350 })
    // Absorb Harbor's first dynamic backdrop/shadow rebuild before FPS stabilization.
    await page.evaluate(async () => {
      if (location.hash.startsWith('#/house')) return
      const h = globalThis.__promoHarbor
      if (!h) return
      const origZoom = h.zoom
      const raf = () => new Promise(resolve => requestAnimationFrame(resolve))
      h.zoom = origZoom * 1.002
      h.view()
      await raf()
      await raf()
      h.zoom = origZoom
      h.view()
      await raf()
      await raf()
    })
    if (waitStable !== false) {
      await waitStableFps(stableOpts)
    }
  }

  async function grant({ unlockAll = true, coins, platinum, capsules } = {}) {
    const wasOpened = opened
    const prevHash = wasOpened ? new URL(page.url()).hash : ''
    const serialized = {
      unlockAll: Boolean(unlockAll),
      coins: coins !== undefined ? String(coins) : undefined,
      platinum: platinum !== undefined ? String(platinum) : undefined,
      capsules: capsules !== undefined ? String(capsules) : undefined,
    }
    await seedSave(({ world, devTools, args }) => {
      if (args.unlockAll) devTools.grantDevelopmentTools(world)
      if (args.coins !== undefined) world.coins = BigInt(args.coins)
      if (args.platinum !== undefined) world.decorationShells = BigInt(args.platinum)
      if (args.capsules !== undefined) world.capsules = BigInt(args.capsules)
    }, serialized)
    if (wasOpened) {
      await open(prevHash)
    }
  }

  async function setTime(hour, { rate = 0, instant = true } = {}) {
    if (typeof hour !== 'number' || !Number.isFinite(hour)) {
      throw new Error(`setTime expects a finite hour number, got: ${hour}`)
    }
    savedClockOverride = { hour, rate, instant }
    if (opened) await applyEnvOverrides()
  }

  async function clearTime() {
    savedClockOverride = null
    if (!opened) return
    await page.evaluate(() => {
      delete globalThis.__promoClockOverride
      const h = globalThis.__promoHarbor
      if (h) {
        h.sampleTime = 0
        h.flag = true
      }
      const i = globalThis.__promoInterior
      if (i && !i.disposed) {
        i.lastDaySampleAt = -Infinity
        i.dirty = true
      }
    })
  }

  async function setWeather(rain = 0, { instant = true } = {}) {
    const clamped = Math.max(0, Math.min(1, Number(rain) || 0))
    savedWeatherOverride = { rain: clamped, instant }
    if (opened) await applyEnvOverrides()
  }

  async function clearWeather() {
    savedWeatherOverride = null
    if (!opened) return
    await page.evaluate(() => {
      delete globalThis.__promoWeatherOverride
      const h = globalThis.__promoHarbor
      if (h) h.flag = true
      const i = globalThis.__promoInterior
      if (i && !i.disposed) i.dirty = true
    })
  }

  async function setUiMode(mode) {
    if (mode !== 'off' && mode !== 'bubbles' && mode !== 'on') {
      throw new Error(`Invalid uiMode "${mode}". Expected "off", "bubbles" or "on".`)
    }
    currentUiMode = mode
    if (opened) {
      await ensureRecorder()
      return page.evaluate(next => globalThis.__promoRecorder.setUiMode(next), mode)
    }
    return currentUiMode
  }

  async function setOverlay(patch) {
    if (!opened) throw new Error('Call promo.open() before promo.setOverlay()')
    await ensureRecorder()
    return page.evaluate(arg => globalThis.__promoRecorder.setOverlay(arg), patch)
  }

  async function fadeTo(alpha, durationMs = 600, easing = 'easeInOutSine') {
    if (!opened) throw new Error('Call promo.open() before promo.fadeTo()')
    await ensureRecorder()
    return page.evaluate(
      ({ alpha, durationMs, easing }) => globalThis.__promoRecorder.fadeTo(alpha, durationMs, easing),
      { alpha, durationMs, easing },
    )
  }

  async function captionTo(alpha, durationMs = 350, easing = 'easeInOutSine') {
    if (!opened) throw new Error('Call promo.open() before promo.captionTo()')
    await ensureRecorder()
    return page.evaluate(
      ({ alpha, durationMs, easing }) => globalThis.__promoRecorder.fadeCaptionTo(alpha, durationMs, easing),
      { alpha, durationMs, easing },
    )
  }

  async function showCaption(caption, { fadeMs = 350, easing = 'easeInOutSine' } = {}) {
    if (!opened) throw new Error('Call promo.open() before promo.showCaption()')
    await ensureRecorder()
    if (fadeMs > 0) {
      await setOverlay({ caption, captionAlpha: 0 })
      return captionTo(1, fadeMs, easing)
    }
    await setOverlay({ caption, captionAlpha: 1 })
    return 1
  }

  async function hideCaption({ fadeMs = 350, easing = 'easeInOutSine' } = {}) {
    if (!opened) throw new Error('Call promo.open() before promo.hideCaption()')
    await ensureRecorder()
    if (fadeMs > 0) {
      await captionTo(0, fadeMs, easing)
    }
    await setOverlay({ caption: null, captionAlpha: 1 })
    return 0
  }

  const camera = {
    async get() {
      return page.evaluate(() => {
        const h = globalThis.__promoHarbor
        if (!h) throw new Error('Harbor scene is not mounted')
        return { cx: h.cx, cz: h.cz, zoom: h.zoom, angle: h.angle, elevation: h.elevation }
      })
    },
    async set({ cx, cz, zoom, angle } = {}) {
      return page.evaluate(({ cx, cz, zoom, angle }) => {
        const h = globalThis.__promoHarbor
        if (!h) throw new Error('Harbor scene is not mounted')
        h.stopPlacementFocus?.()
        if (cx !== undefined) h.cx = cx
        if (cz !== undefined) h.cz = cz
        if (zoom !== undefined) h.zoom = zoom
        if (angle !== undefined) {
          h.angle = angle
          h.targetAngle = angle
        }
        h.view()
        return { cx: h.cx, cz: h.cz, zoom: h.zoom, angle: h.angle, elevation: h.elevation }
      }, { cx, cz, zoom, angle })
    },
    async home() {
      return page.evaluate(() => {
        const h = globalThis.__promoHarbor
        if (!h) throw new Error('Harbor scene is not mounted')
        h.home()
        return { cx: h.cx, cz: h.cz, zoom: h.zoom, angle: h.angle, elevation: h.elevation }
      })
    },
    async focus(x, z) {
      return page.evaluate(({ x, z }) => {
        const h = globalThis.__promoHarbor
        if (!h) throw new Error('Harbor scene is not mounted')
        h.focus(x, z)
        return { cx: h.cx, cz: h.cz, zoom: h.zoom, angle: h.angle, elevation: h.elevation }
      }, { x, z })
    },
    async move({ to, durationMs = 1500, easing = 'easeInOutCubic' } = {}) {
      if (!opened) throw new Error('Call promo.open() before promo.camera.move()')
      await ensureRecorder()
      return page.evaluate(
        arg => globalThis.__promoRecorder.animateCamera(arg),
        { to, durationMs, easing },
      )
    },
  }

  const interior = {
    async waitReady(timeoutMs = 30000) {
      await page.waitForFunction(() => {
        const i = globalThis.__promoInterior
        return Boolean(i && i.prepared && !i.disposed)
      }, undefined, { timeout: timeoutMs, polling: 100 })
      return interior.camera.get()
    },
    camera: {
      async get() {
        return page.evaluate(() => {
          const i = globalThis.__promoInterior
          if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
          return {
            cx: i.cx,
            cz: i.cz,
            zoom: i.zoom,
            angle: i.angle,
            wallMode: i.wallMode,
            lightsOn: i.lightsOn,
          }
        })
      },
      async set({ cx, cz, zoom, angle } = {}) {
        return page.evaluate(({ cx, cz, zoom, angle }) => {
          const i = globalThis.__promoInterior
          if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
          const prevAngle = i.angle
          if (cx !== undefined) i.cx = cx
          if (cz !== undefined) i.cz = cz
          if (zoom !== undefined) i.zoom = zoom
          if (angle !== undefined) {
            i.angle = angle
            i.targetAngle = angle
          }
          if (angle !== undefined && Math.abs(i.angle - prevAngle) > 1e-6) {
            i.applyCutaway()
          }
          i.updateCamera()
          i.dirty = true
          return {
            cx: i.cx,
            cz: i.cz,
            zoom: i.zoom,
            angle: i.angle,
            wallMode: i.wallMode,
            lightsOn: i.lightsOn,
          }
        }, { cx, cz, zoom, angle })
      },
      async reset() {
        return page.evaluate(() => {
          const i = globalThis.__promoInterior
          if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
          i.resetView()
          return {
            cx: i.cx,
            cz: i.cz,
            zoom: i.zoom,
            angle: i.angle,
            wallMode: i.wallMode,
            lightsOn: i.lightsOn,
          }
        })
      },
      async move({ to, durationMs = 1500, easing = 'easeInOutCubic' } = {}) {
        if (!opened) throw new Error('Call promo.open() before promo.interior.camera.move()')
        await ensureRecorder()
        return page.evaluate(
          arg => globalThis.__promoRecorder.animateInteriorCamera(arg),
          { to, durationMs, easing },
        )
      },
    },
    async setWallMode(mode) {
      return page.evaluate(next => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
        i.setWallMode(next)
        return i.wallMode
      }, mode)
    },
    async setLightsOn(on) {
      return page.evaluate(next => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
        i.setLightsOn(Boolean(next))
        return i.lightsOn
      }, on)
    },
    async setLayoutEditMode(active) {
      return page.evaluate(next => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
        i.setLayoutEditMode(Boolean(next))
        return Boolean(next)
      }, active)
    },
    async setEditPreview(preview) {
      return page.evaluate(next => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
        i.setEditPreview(next ?? null)
        return Boolean(next)
      }, preview)
    },
    async placeFurniture(houseId, furnitureId, x, z, turn = 0) {
      return page.evaluate(async ({ houseId, furnitureId, x, z, turn }) => {
        const g = globalThis.__promoGame
        if (!g?.dispatch) throw new Error('Game dispatch is not active')
        return g.dispatch('placeHouseFurniture', houseId, furnitureId, x, z, turn)
      }, { houseId, furnitureId, x, z, turn })
    },
    async applySurface(houseId, kind, styleId, targetId) {
      return page.evaluate(async ({ houseId, kind, styleId, targetId }) => {
        const g = globalThis.__promoGame
        if (!g?.dispatch) throw new Error('Game dispatch is not active')
        return g.dispatch('applyHouseSurface', houseId, kind, styleId, targetId)
      }, { houseId, kind, styleId, targetId })
    },
    async state() {
      return page.evaluate(() => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed) throw new Error('HouseInteriorScene is not active')
        const wb = i.getWelcomeBubbleState?.() ?? null
        const mb = i.getMealCallBubbleState?.() ?? null
        return {
          owner: i.owner?.getActorState?.() ?? null,
          robot: i.robot?.getActorState?.() ?? null,
          welcomeBubble: wb ? { ...wb } : null,
          mealBubble: mb ? { ...mb } : null,
          visit: globalThis.__promoVisit?.getState?.() ?? null,
          guest: i.visit?.guest?.getActorState?.() ?? null,
        }
      })
    },
    async ownerAct(preferredIds) {
      return page.evaluate(wantedIds => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed || !i.owner) throw new Error('HouseInteriorScene owner is not active')
        const plans = i.owner.planAlone()
        if (!plans || plans.length === 0) return { ok: false, id: null, uid: null }
        let picked = null
        if (Array.isArray(wantedIds) && wantedIds.length > 0) {
          for (const wanted of wantedIds) {
            const found = plans.find(plan => plan.id === wanted)
            if (found) {
              picked = found
              break
            }
          }
        }
        if (!picked) picked = plans[0]
        const ok = Boolean(i.owner.goAlone(picked))
        return { ok, id: picked.id, uid: picked.uid }
      }, preferredIds)
    },
    async parkRobot({ x, z, act = 'stir', sec = 25, faceYaw = Math.PI } = {}) {
      return page.evaluate(({ x, z, act, sec, faceYaw }) => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed || !i.robot) throw new Error('HouseInteriorScene robot is not active')
        const layout = i.layout
        const nav = i.robot.getNav()
        const entX = layout.entrance.x + layout.entrance.span / 2
        const entZ = layout.entrance.z

        let cell = null
        if (Number.isInteger(x) && Number.isInteger(z)) {
          cell = { x, z }
        } else {
          // Prefer a walkable cell near kitchen fixtures away from the front entrance.
          const kitchenPieces = (i.interior?.furniture ?? []).filter(f =>
            /kitchen|stove|counter|cook|sink/i.test(String(f.id || '')),
          )
          const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]]
          let bestScore = -Infinity
          for (const piece of kitchenPieces) {
            for (const [dx, dz] of dirs) {
              const cx = piece.x + dx
              const cz = piece.z + dz
              if (cx < 0 || cz < 0 || cx >= layout.width || cz >= layout.depth) continue
              if (!nav.isCellWalkable(cx, cz)) continue
              const dist = Math.hypot(cx - entX, cz - entZ)
              if (dist >= 3 && dist > bestScore) {
                bestScore = dist
                cell = { x: cx, z: cz }
              }
            }
          }
          // Fallback to any walkable indoor cell furthest from the entrance.
          if (!cell) {
            for (let cz = 0; cz < layout.depth; cz++) {
              for (let cx = 0; cx < layout.width; cx++) {
                if (!nav.isCellWalkable(cx, cz)) continue
                const dist = Math.hypot(cx - entX, cz - entZ)
                if (dist > bestScore) {
                  bestScore = dist
                  cell = { x: cx, z: cz }
                }
              }
            }
          }
        }

        if (!cell) {
          return { ok: false, cell: null, state: i.robot.getActorState() }
        }
        const standWx = (cell.x + 0.5) * 2 - layout.width
        const standWz = (cell.z + 0.5) * 2 - layout.depth
        const ok = Boolean(i.robot.startErrand({
          key: `promo-park-${Date.now()}`,
          cell,
          standWx,
          standWz,
          faceYaw,
          act,
          sec,
        }))
        return { ok, cell, state: i.robot.getActorState() }
      }, { x, z, act, sec, faceYaw })
    },
    async releaseRobot() {
      return page.evaluate(() => {
        const i = globalThis.__promoInterior
        if (!i || i.disposed || !i.robot) throw new Error('HouseInteriorScene robot is not active')
        i.robot.cancelErrand?.()
        return i.robot.getActorState()
      })
    },
    visit: {
      async getState() {
        return page.evaluate(() => globalThis.__promoVisit?.getState?.() ?? null)
      },
      async triggerNow(role, gender) {
        return page.evaluate(({ role, gender }) => {
          const v = globalThis.__promoVisit
          if (!v) throw new Error('HouseVisit controller is not active')
          return v.triggerNow(role, gender)
        }, { role, gender })
      },
      async preferJoint(kind, opts) {
        return page.evaluate(({ kind, opts }) => {
          const v = globalThis.__promoVisit
          if (!v) throw new Error('HouseVisit controller is not active')
          return v.preferJoint(kind, opts)
        }, { kind, opts })
      },
      async setJointDelay(sec = 0.2) {
        return page.evaluate(value => {
          const v = globalThis.__promoVisit
          if (!v) throw new Error('HouseVisit controller is not active')
          return v.setJointDelay(value)
        }, sec)
      },
      async triggerFarewell(graceful = true) {
        return page.evaluate(flag => {
          const v = globalThis.__promoVisit
          if (!v) throw new Error('HouseVisit controller is not active')
          return v.triggerFarewell(flag)
        }, graceful)
      },
      async waitPhase(targetPhases, timeoutMs = 45000) {
        const isPredicate = typeof targetPhases === 'function'
        const allowed = isPredicate
          ? null
          : new Set(Array.isArray(targetPhases) ? targetPhases : [targetPhases])
        const deadline = Date.now() + timeoutMs
        let last = null
        while (Date.now() <= deadline) {
          last = await interior.visit.getState()
          if (last) {
            const matched = isPredicate ? Boolean(await targetPhases(last)) : allowed.has(last.phase)
            if (matched) return last
          }
          await pause(100)
        }
        const desc = isPredicate ? 'predicate' : [...allowed].join(', ')
        throw new Error(
          `Timed out after ${timeoutMs}ms waiting for visit phase [${desc}]. Last state: ${JSON.stringify(last)}`,
        )
      },
    },
  }

  async function tap(x, y) {
    await page.mouse.click(x, y)
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  }

  async function tapText(wanted, { nth = 0, exact = true } = {}) {
    await settle()
    const all = await texts()
    const matches = all.filter(({ text, visible }) => {
      const x = visible.x + visible.width / 2
      const y = visible.y + visible.height / 2
      if (x < 0 || y < 0 || x >= size.width || y >= size.height) return false
      if (wanted instanceof RegExp) return text.replace(/\s+/g, ' ').search(wanted) >= 0
      return exact ? squash(text) === squash(wanted) : squash(text).includes(squash(wanted))
    })
    const match = matches.at(nth)
    if (!match) {
      throw new Error(
        `Text not found: ${wanted} (nth ${nth}). Visible text: ` +
        all.map(({ text }) => JSON.stringify(text)).join(' '),
      )
    }
    const { visible } = match
    await tap(visible.x + visible.width / 2, visible.y + visible.height / 2)
  }

  async function t(key, params) {
    const text = await page.evaluate(async ([key, params]) => {
      const i18n = await import('/src/i18n/index.ts')
      return i18n.hasText(key) ? i18n.t(key, params) : null
    }, [key, params])
    if (text === null) throw new Error('Missing text key: ' + key)
    return text
  }

  async function dismissRewards() {
    for (let quiet = 0; quiet < 6; quiet++) {
      const shown = await page.evaluate(() =>
        Boolean(globalThis.__promoGame?.app.stage.getChildByLabel('reward-notice', true)?.visible))
      if (shown) {
        await tap(size.width / 2, size.height / 2)
        quiet = -1
      }
      await pause(250)
    }
  }

  async function warmEncoder(opts = {}) {
    if (!opened) throw new Error('Call promo.open() before promo.warmEncoder()')
    await ensureRecorder()
    return page.evaluate(
      arg => globalThis.__promoRecorder.warmEncoder(arg),
      opts,
    )
  }

  async function waitStableFps(opts = {}) {
    if (!opened) throw new Error('Call promo.open() before promo.waitStableFps()')
    await ensureRecorder()
    const result = await page.evaluate(
      arg => globalThis.__promoRecorder.waitForStableFps(arg),
      opts,
    )
    if (!result.stable) {
      console.warn(
        `[promo] WARNING frame rate did not stabilize within ${result.waitedMs}ms ` +
        `(streak=${result.streak}, recentFps=${result.recentFps}/${result.targetFps}, ` +
        `p95=${result.p95FrameMs}ms, max=${result.maxFrameMs}ms, threshold=${result.thresholdMs}ms)`,
      )
    }
    return result
  }

  async function shot(name, fn, {
    warmupMs = 200,
    waitStable = true,
    stableOpts,
    prerollMs = 400,
    mimeType,
    keepRewards = false,
  } = {}) {
    if (!name || !/^[a-z0-9][a-z0-9_-]*$/i.test(name)) {
      throw new Error(`Invalid shot name "${name}". Use letters, digits, hyphens or underscores.`)
    }
    if (shotNames.has(name)) {
      throw new Error(`Duplicate shot name: ${name}`)
    }
    if (!opened) throw new Error('Call promo.open() before promo.shot()')
    shotNames.add(name)
    await ensureRecorder()

    if (warmupMs > 0) await pause(warmupMs)
    if (!keepRewards) {
      const rewardShown = await page.evaluate(() =>
        Boolean(globalThis.__promoGame?.app.stage.getChildByLabel('reward-notice', true)?.visible))
      if (rewardShown) await dismissRewards()
    }
    await warmEncoder({ durationMs: 350, mimeType })
    const stability = waitStable !== false ? await waitStableFps(stableOpts) : null
    const effectivePrerollMs = Math.max(0, Number(prerollMs) || 0)
    const prerollSec = effectivePrerollMs > 0 ? Number((effectivePrerollMs / 1000).toFixed(3)) : 0

    chunkStore.prepareShot(name)
    let started = false
    let stopResult = null
    let recordedPath = null
    let userError = null

    try {
      const startInfo = await page.evaluate(
        arg => globalThis.__promoRecorder.startShot(arg),
        { shotId: name, mimeType },
      )
      started = true
      if (effectivePrerollMs > 0) {
        await pause(effectivePrerollMs)
      }
      const startWall = Date.now()
      let pausedAt = null
      let pausedMs = 0

      const controller = {
        async pause() {
          const ok = await page.evaluate(() => globalThis.__promoRecorder.pauseShot())
          if (ok && pausedAt === null) pausedAt = Date.now()
          return ok
        },
        async resume() {
          const ok = await page.evaluate(() => globalThis.__promoRecorder.resumeShot())
          if (ok && pausedAt !== null) {
            pausedMs += Math.max(0, Date.now() - pausedAt)
            pausedAt = null
          }
          return ok
        },
        elapsed() {
          const now = pausedAt ?? Date.now()
          return Math.max(0, now - startWall - pausedMs)
        },
      }

      if (typeof fn === 'function') {
        await fn(controller)
      }
      recordedPath = join(rawDir, `${name}.${startInfo.ext}`)
    } catch (error) {
      userError = error
    } finally {
      if (started) {
        try {
          stopResult = await page.evaluate(() => globalThis.__promoRecorder.stopShot())
        } catch (stopError) {
          userError ??= stopError
        }
      }
      const finalizedPath = await chunkStore.finalizeShot(name).catch(err => {
        userError ??= err
        return null
      })
      if (finalizedPath) recordedPath = finalizedPath
    }

    if (userError) throw userError

    const { telemetry } = stopResult
    if (telemetry.frames > 0 && telemetry.actualFps < fps * 0.9) {
      console.warn(
        `[promo] WARNING shot "${name}" frame rate below target: ` +
        `${telemetry.actualFps} fps < ${fps} fps (dropped ${telemetry.droppedFrames}/${telemetry.frames}, ` +
        `p95=${telemetry.p95FrameMs}ms, max=${telemetry.maxFrameMs}ms)`,
      )
    }

    const record = {
      name,
      path: recordedPath,
      relativePath: recordedPath ? relative(outputDir, recordedPath).replaceAll('\\', '/') : null,
      mimeType: stopResult.mimeType,
      ext: stopResult.ext,
      durationMs: stopResult.durationMs,
      prerollSec,
      bytes: stopResult.bytes,
      stability,
      telemetry,
      recordedAt: new Date().toISOString(),
    }
    shots.push(record)
    console.log(
      `[promo] shot "${name}" saved (${(record.durationMs / 1000).toFixed(2)}s, ` +
      `${telemetry.actualFps} fps, ${(record.bytes / 1_048_576).toFixed(2)} MB) -> ${record.relativePath}`,
    )
    return record
  }

  function resolveClipSpec(item) {
    if (typeof item === 'string') {
      const byName = shots.find(s => s.name === item)
      if (byName) {
        return {
          path: resolve(byName.path),
          ...(byName.prerollSec > 0 ? { trimStart: byName.prerollSec } : {}),
        }
      }
      if (existsSync(item)) {
        const resolvedPath = resolve(item)
        const matched = shots.find(s => s.path && resolve(s.path) === resolvedPath)
        return {
          path: resolvedPath,
          ...(matched?.prerollSec > 0 ? { trimStart: matched.prerollSec } : {}),
        }
      }
      const inRaw = join(rawDir, item)
      if (existsSync(inRaw)) {
        const resolvedPath = resolve(inRaw)
        const matched = shots.find(s => s.path && resolve(s.path) === resolvedPath)
        return {
          path: resolvedPath,
          ...(matched?.prerollSec > 0 ? { trimStart: matched.prerollSec } : {}),
        }
      }
      throw new Error(`Clip not found: ${item}`)
    }
    if (item && typeof item === 'object') {
      let clipPath = item.path
      let matched = null
      if (!clipPath && item.name) {
        matched = shots.find(s => s.name === item.name) ?? null
        if (matched) clipPath = matched.path
      }
      if (!clipPath) throw new Error('Clip entry must specify a path or recorded shot name')
      if (!existsSync(clipPath)) {
        const inRaw = join(rawDir, clipPath)
        if (existsSync(inRaw)) clipPath = inRaw
      }
      const resolvedPath = resolve(clipPath)
      matched ??= shots.find(s => s.path && resolve(s.path) === resolvedPath) ?? null
      const defaultTrimStart = item.trimStart === undefined && matched?.prerollSec > 0
        ? matched.prerollSec
        : item.trimStart
      return {
        path: resolvedPath,
        trimStart: defaultTrimStart,
        trimEnd: item.trimEnd,
        duration: item.duration,
        fadeIn: item.fadeIn,
        fadeOut: item.fadeOut,
      }
    }
    throw new Error(`Unsupported clip specification: ${item}`)
  }

  async function writeManifest() {
    const manifestPath = join(outputDir, 'manifest.json')
    const payload = {
      tag,
      command,
      size,
      fps,
      bitrate,
      locale,
      audio,
      bgm: bgmSpec,
      uiMode: currentUiMode,
      encoder,
      devUi,
      backend,
      shots,
      output: lastComposed ? {
        ...lastComposed,
        relativePath: relative(outputDir, lastComposed.path).replaceAll('\\', '/'),
      } : null,
      poster: lastPoster ? {
        ...lastPoster,
        relativePath: relative(outputDir, lastPoster.path).replaceAll('\\', '/'),
      } : null,
      updatedAt: new Date().toISOString(),
    }
    await writeFile(manifestPath, JSON.stringify(payload, null, 2) + '\n', 'utf8')
    return manifestPath
  }

  async function renderGameBgm({
    trackId = 'field',
    durationSec = 60,
    volumePercent = 80,
    sampleRate = 48000,
    fileName,
  } = {}) {
    if (!opened) await gotoBlank()
    await ensureRecorder()
    return page.evaluate(
      arg => globalThis.__promoRecorder.renderGameBgm(arg),
      { trackId, durationSec, volumePercent, sampleRate, uploadUrl: bgmUrl, fileName },
    )
  }

  function estimateClipsDurationSec(normalizedClips) {
    let totalMs = 0
    let hasUnknown = false
    for (const clip of normalizedClips) {
      if (clip.trimEnd !== undefined && clip.trimEnd !== null) {
        const startSec = Number(clip.trimStart || 0)
        totalMs += Math.max(0, (Number(clip.trimEnd) - startSec) * 1000)
        continue
      }
      if (clip.duration !== undefined && clip.duration !== null) {
        totalMs += Math.max(0, Number(clip.duration) * 1000)
        continue
      }
      const matchedShot = shots.find(s => s.path && resolve(s.path) === clip.path)
      if (matchedShot?.durationMs > 0) {
        const startMs = Math.max(0, Number(clip.trimStart || 0) * 1000)
        totalMs += Math.max(0, matchedShot.durationMs - startMs)
      } else {
        hasUnknown = true
      }
    }
    const baseSec = Math.ceil(totalMs / 1000) + 6
    return hasUnknown ? Math.max(90, baseSec) : Math.max(10, baseSec)
  }

  async function compose({
    clips = shots,
    output = 'promo.mp4',
    transition = 'fade',
    transitionDuration = 0.4,
    bgm,
    bgmTrack,
    bgmVolume = 0.85,
    bgmFadeIn = 1.0,
    bgmFadeOut = 2.0,
    gameAudioVolume = 0.6,
    crf = 18,
    preset = 'slow',
    encoder: composeEncoder = encoder,
  } = {}) {
    const normalizedClips = clips.map(resolveClipSpec)
    if (!normalizedClips.length) {
      throw new Error('promo.compose() called with no clips')
    }
    const outputPath = isAbsolute(output) ? output : join(outputDir, output)

    let bgmPath
    let resolvedBgmTrack = null
    let bgmSource = 'none'

    const explicitDisabled =
      bgm === false ||
      bgm === 'none' ||
      bgmTrack === false ||
      bgmTrack === 'none' ||
      (bgm === undefined && bgmTrack === undefined && (bgmSpec === 'none' || bgmSpec === false))

    if (!explicitDisabled) {
      const explicitExternalBgm =
        typeof bgm === 'string' && bgm.length > 0 && !GAME_BGM_TRACKS.has(bgm)
      const cliExternalBgm =
        bgm === undefined &&
        bgmTrack === undefined &&
        typeof bgmSpec === 'string' &&
        bgmSpec.length > 0 &&
        !GAME_BGM_TRACKS.has(bgmSpec)

      if (explicitExternalBgm) {
        bgmPath = resolve(bgm)
        bgmSource = 'external'
      } else if (cliExternalBgm) {
        bgmPath = resolve(bgmSpec)
        bgmSource = 'external'
      } else {
        const wantedTrack =
          (typeof bgmTrack === 'string' && bgmTrack.length > 0)
            ? bgmTrack
            : (typeof bgm === 'string' && GAME_BGM_TRACKS.has(bgm))
              ? bgm
              : (typeof bgmSpec === 'string' && GAME_BGM_TRACKS.has(bgmSpec))
                ? bgmSpec
                : 'field'
        const durationSec = estimateClipsDurationSec(normalizedClips)
        const rendered = await renderGameBgm({ trackId: wantedTrack, durationSec })
        bgmPath = rendered.path
        resolvedBgmTrack = rendered.trackId
        bgmSource = 'game-bgm'
        console.log(
          `[promo] rendered game BGM "${rendered.trackId}" (${rendered.title}, ` +
          `${rendered.bpm} BPM, ${rendered.durationSec}s, ${(rendered.bytes / 1_048_576).toFixed(2)} MB)`,
        )
      }
    }

    const result = await concatClips({
      clips: normalizedClips,
      output: outputPath,
      width: size.width,
      height: size.height,
      fps,
      transition,
      transitionDuration,
      bgm: bgmPath,
      bgmVolume,
      bgmFadeIn,
      bgmFadeOut,
      gameAudioVolume,
      crf,
      preset,
      encoder: composeEncoder,
      tempDir: join(outputDir, '.tmp'),
      ffmpegPath,
    })

    const composed = {
      ...result,
      bgmTrack: resolvedBgmTrack,
      bgmSource,
    }
    lastComposed = composed
    await writeManifest()
    console.log(
      `[promo] composed ${composed.clipCount} clip(s) (${composed.duration.toFixed(2)}s, ` +
      `${composed.width}x${composed.height}@${composed.fps}fps, enc=${composed.videoEncoder}, ` +
      `bgm=${bgmSource}${resolvedBgmTrack ? ':' + resolvedBgmTrack : ''}) ` +
      `-> ${relative(outputDir, composed.path).replaceAll('\\', '/')}`,
    )
    return composed
  }

  async function poster({
    input,
    output = 'poster.png',
    atSec = 1,
    width,
    height,
  } = {}) {
    let inputPath
    if (input) {
      inputPath = isAbsolute(input) ? input : (existsSync(join(outputDir, input)) ? join(outputDir, input) : resolve(input))
    } else if (lastComposed?.path) {
      inputPath = lastComposed.path
    } else {
      inputPath = join(outputDir, 'promo.mp4')
    }
    const outputPath = isAbsolute(output) ? output : join(outputDir, output)
    const result = await extractPoster({
      input: inputPath,
      output: outputPath,
      atSec,
      width,
      height,
      ffmpegPath,
    })
    lastPoster = result
    await writeManifest()
    console.log(`[promo] poster saved at ${result.atSec.toFixed(2)}s -> ${relative(outputDir, result.path).replaceAll('\\', '/')}`)
    return result
  }

  return {
    director: {
      page,
      size: Object.freeze({ ...size }),
      fps,
      locale,
      get bgm() { return bgmSpec },
      get uiMode() { return currentUiMode },
      get encoder() { return encoder },
      tag,
      outputDir,
      rawDir,
      shots,
      seedSave,
      open,
      grant,
      setUiMode,
      setTime,
      clearTime,
      setWeather,
      clearWeather,
      setOverlay,
      fadeTo,
      captionTo,
      showCaption,
      hideCaption,
      camera,
      interior,
      wait: pause,
      warmEncoder,
      waitStableFps,
      settle,
      tap,
      tapText,
      texts,
      t,
      dismissRewards,
      shot,
      renderGameBgm,
      compose,
      poster,
    },
    gotoBlank,
    writeManifest,
  }
}
