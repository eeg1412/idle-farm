// Node-side Director controller passed to user promo scripts.
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { concatClips, extractPoster } from './ffmpeg.mjs'

const LOAD_TIMEOUT_MS = 180_000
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
  size,
  fps,
  bitrate,
  locale,
  audio,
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
      }, savedWeatherOverride)
    }
  }

  async function ensureRecorder() {
    if (recorderReady) return
    await page.evaluate(async ({ clientPath, width, height, fps, bitrate, captureAudio, chunkUrl }) => {
      const mod = await import(clientPath)
      mod.init({ width, height, fps, bitrate, captureAudio, chunkUrl })
    }, {
      clientPath,
      width: size.width,
      height: size.height,
      fps,
      bitrate,
      captureAudio: audio === 'on',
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
        const h = globalThis.__promoHarbor
        const c3d = document.querySelector('canvas[aria-hidden="true"]')
        const mapVisible = Boolean(c3d && getComputedStyle(c3d).display !== 'none')
        if (mapVisible && h && h.openingProgress < 1) return false
        return true
      }, undefined, { timeout: LOAD_TIMEOUT_MS, polling: 200 })
    } catch (error) {
      throw new Error('The game did not finish loading. Visible text: ' + await listing(), { cause: error })
    }
    const problem = await page.evaluate(() => globalThis.__promoGame?.problem)
    if (problem) throw new Error('The game could not start: ' + problem)
  }

  async function seedSave(mutatorFn, args) {
    await gotoBlank()
    const mutatorSource = typeof mutatorFn === 'function' ? mutatorFn.toString() : null
    await page.evaluate(async ({ mutatorSource, args, development, enableAudio }) => {
      const [game, save, objectives, guides, devTools] = await Promise.all([
        import('/src/game/world.ts'),
        import('/src/platform/world-save.ts'),
        import('/src/game/objectives.ts'),
        import('/src/game/play-guides.ts'),
        import('/src/game/development-tools.ts'),
      ])
      const world = game.newWorld(Date.now(), null)
      save.initializeAccountSeed(world)
      game.synchronizeWorldCalendar(world, world.wallAnchorMs)
      objectives.settleTaskRewards(world)
      game.completeIntro(world)
      if (world.manorProfile) world.manorProfile.completed = true
      if (enableAudio && world.settings) {
        world.settings.music = 80
        world.settings.sound = 80
      }
      for (const id of guides.playGuideLessonIds) guides.declinePlayGuide(world, id)

      if (mutatorSource) {
        const mutator = (0, eval)('(' + mutatorSource + ')')
        await mutator({ world, game, save, objectives, guides, devTools, args })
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
    }, { mutatorSource, args, development: devUi, enableAudio: audio === 'on' })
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

  async function open(hash = '', { intro = false, fresh = false } = {}) {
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
    })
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

  async function shot(name, fn, { warmupMs = 200, mimeType } = {}) {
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
      bytes: stopResult.bytes,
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
      if (byName) return { path: byName.path }
      if (existsSync(item)) return { path: resolve(item) }
      const inRaw = join(rawDir, item)
      if (existsSync(inRaw)) return { path: inRaw }
      throw new Error(`Clip not found: ${item}`)
    }
    if (item && typeof item === 'object') {
      let clipPath = item.path
      if (!clipPath && item.name) {
        const byName = shots.find(s => s.name === item.name)
        if (byName) clipPath = byName.path
      }
      if (!clipPath) throw new Error('Clip entry must specify a path or recorded shot name')
      if (!existsSync(clipPath)) {
        const inRaw = join(rawDir, clipPath)
        if (existsSync(inRaw)) clipPath = inRaw
      }
      return {
        path: resolve(clipPath),
        trimStart: item.trimStart,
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

  async function compose({
    clips = shots,
    output = 'promo.mp4',
    transition = 'fade',
    transitionDuration = 0.4,
    bgm,
    bgmVolume = 0.85,
    bgmFadeIn = 1.0,
    bgmFadeOut = 2.0,
    gameAudioVolume = 0.6,
    crf = 18,
    preset = 'slow',
  } = {}) {
    const normalizedClips = clips.map(resolveClipSpec)
    if (!normalizedClips.length) {
      throw new Error('promo.compose() called with no clips')
    }
    const outputPath = isAbsolute(output) ? output : join(outputDir, output)
    const bgmPath = bgm ? resolve(bgm) : undefined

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
      tempDir: join(outputDir, '.tmp'),
      ffmpegPath,
    })

    lastComposed = result
    await writeManifest()
    console.log(
      `[promo] composed ${result.clipCount} clip(s) (${result.duration.toFixed(2)}s, ` +
      `${result.width}x${result.height}@${result.fps}fps) -> ${relative(outputDir, result.path).replaceAll('\\', '/')}`,
    )
    return result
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
      tag,
      outputDir,
      rawDir,
      shots,
      seedSave,
      open,
      grant,
      setTime,
      clearTime,
      setWeather,
      clearWeather,
      setOverlay,
      fadeTo,
      camera,
      wait: pause,
      settle,
      tap,
      tapText,
      texts,
      t,
      dismissRewards,
      shot,
      compose,
      poster,
    },
    gotoBlank,
    writeManifest,
  }
}
