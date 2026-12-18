// node scripts/capture-farm-decor.mjs (set CHROME_PATH outside Windows).
// --entrance captures only the first four frames. --placements captures the
// remaining fifteen, starting from a fresh copy of the same sample farm.
// --wide-only recreates just the confirmed layout to take a wider group shot.
// --lighting photographs that layout and two isolated close-ups at noon and night.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const frames = 'assets/plot/reviews/farm-flow/frames'
const lighting = process.argv.includes('--lighting')
const lightDir = 'assets/plot/reviews/farm-light'
const viewport = lighting ? { width: 420, height: 720 } : { width: 390, height: 844 }
const wideOnly = process.argv.includes('--wide-only')

// This Vite instance has its own loopback origin, and Chrome uses a disposable
// profile. Supply a sample farm only on first creation and expose the existing
// viewport for camera framing and the actual canvas text bounds for clicks.
const server = await createServer({
  configFile: false,
  define: { __DEV_TEST_MODE__: 'false' },
  server: { host: '127.0.0.1', watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{
    name: 'farm-flow-photography',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/src/harbor/interface.ts')) {
        return code.replace('scene.resize(W,H)', 'window.photoScene = scene; scene.resize(W,H)')
      }
      if (id.endsWith('/src/main.ts')) {
        return `import { playGuideLessonIds } from './game/play-guides.ts'
          ` + code.replace('initializeAccountSeed(base);', `
          if (!previous) {
            completeIntro(base)
            base.playGuides.declined = [...playGuideLessonIds]
            base.unlocked.push('C02','C03','C04','C05','F01','F02','F03','F04','F05',
              'L01','L02','L03','L04','L05','L06','L07','L08')
            if (${wideOnly || lighting}) {
              placeDecoration(base, 'farmField', -24, -90, 0, null, null, { variety: 'C01', stage: 3 })
              placeDecoration(base, 'farmPond', -24, -82, 0, null, null, { variety: 'F02' })
              placeDecoration(base, 'farmRanch', -24, -74, 0, null, null, { variety: 'L07' })
            }
            if (${lighting}) {
              // Two vacant northern plots, one clear plot between them. The
              // flower arch of the ranch would hide the front of an adjacent pond.
              placeDecoration(base, 'farmRanch', -32, -130, 0, null, null, { variety: 'L07' })
              placeDecoration(base, 'farmPond', -16, -130, 0, null, null, { variety: 'F02' })
            }
          }
          window.photoStage = app.stage
          window.photoReady = () => !view.loading && Boolean(world)
          initializeAccountSeed(base);`)
      }
    },
  }],
})

const lightViews = [
  { name: 'wide', x: -23.5, z: -83.5, zoom: 3.8 },
  { name: 'ranch', x: -31.5, z: -131.3, zoom: 5.5, clip: { x: 0, y: 154, width: 420, height: 406 } },
  { name: 'pond', x: -15.5, z: -131, zoom: 5.5, clip: { x: 0, y: 154, width: 420, height: 406 } },
]
const lightFile = (view, period) => join(lightDir, view + '-' + period + '.png')

async function photographLight(page, period) {
  const hour = period === 'day' ? '12' : '21'
  await page.clock.install({ time: new Date('2026-12-18T' + hour + ':00:00+08:00') })
  await page.addInitScript(() => {
    localStorage.setItem('idle-farm:locale', 'zh-CN')
    localStorage.setItem('idle-farm:graphics', JSON.stringify({ mode: 'high', powerSaving: true }))
  })
  // The weather session randomly starts in rain. Use a clear session in both
  // views so the only lighting change is from the normal local day cycle.
  for (let attempt = 0; ; attempt++) {
    await page.goto(server.resolvedUrls.local[0], { timeout: 120000 })
    await page.waitForFunction(() => window.photoReady?.() && window.photoScene, null, { timeout: 120000 })
    await page.waitForTimeout(700)
    if (await page.evaluate(() => window.photoScene.rain < .01)) break
    if (attempt >= 4) throw new Error('Could not photograph a clear sky')
  }
  // Use real animation poses. Stop the browser clock at a side-on point of
  // the carp's lap; the game remains in charge of all lights and movement.
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 5000)))
  for (const { name, x, z, zoom, clip } of lightViews) {
    await page.evaluate(({ x, z, zoom }) => {
      const scene = window.photoScene
      scene.magnify(zoom / scene.zoom)
      scene.focus(x, z - 2)
    }, { x, z, zoom })
    for (let i = 0; i < 4; i++) await page.clock.fastForward(150)
    const now = await page.evaluate(() => performance.now())
    const lapMs = 2 * Math.PI * 1000 / 1.09
    const target = Math.ceil((now + 500) / lapMs) * lapMs - 200
    await page.clock.fastForward(Math.round(target - now))
    const path = lightFile(name, period)
    await page.screenshot({ path, clip, timeout: 120000 })
    console.log(path)
  }
}

async function pairLightViews() {
  for (const { name } of lightViews) {
    const day = lightFile(name, 'day'), night = lightFile(name, 'night')
    const { width, height } = await sharp(day).metadata()
    const path = join(lightDir, name + '.png')
    await sharp({ create: { width: width * 2, height, channels: 3, background: '#000' } })
      .composite([{ input: day, left: 0, top: 0 }, { input: night, left: width, top: 0 }])
      .png().toFile(path)
    console.log(path)
  }
}

async function photograph(page, placements) {
  const cdp = await page.context().newCDPSession(page)
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00+08:00'))
  await page.addInitScript(placements => {
    localStorage.setItem('idle-farm:locale', 'zh-CN')
    localStorage.setItem('idle-farm:graphics', JSON.stringify(
      placements ? { mode: 'low', powerSaving: true } : { mode: 'high' }))
  }, placements)
  await page.goto(server.resolvedUrls.local[0], { timeout: 90000 })
  await page.waitForFunction(() => window.photoReady?.() && window.photoScene, null, { timeout: 90000 })

  // The chooser mounts one new decoration texture per animation frame.
  async function settle(count = 3, delay = 350) {
    await page.waitForTimeout(delay)
    await page.evaluate(async n => {
      for (let i = 0; i < n; i++) await new Promise(requestAnimationFrame)
    }, count)
  }
  async function capture(name) {
    const path = join(frames, name + '.png')
    if (placements) {
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' })
      await writeFile(path, Buffer.from(data, 'base64'))
    } else await page.screenshot({ path, timeout: 120000 })
    console.log(path)
  }
  async function tap(x, y) {
    await page.mouse.click(x, y)
    await page.mouse.move(0, 0)
  }
  async function label(text) {
    const point = await page.evaluate(text => {
      function find(node) {
        if (!node.visible || node.alpha === 0) return
        if (node.text === text) {
          const rect = node.getBounds()
          return [rect.x + rect.width / 2, rect.y + rect.height / 2]
        }
        for (const child of node.children ?? []) {
          const pos = find(child)
          if (pos) return pos
        }
      }
      return find(window.photoStage)
    }, text)
    if (!point) throw new Error('Missing canvas label ' + text)
    await tap(...point)
  }
  async function frame(z, zoom) {
    await page.evaluate(({ z, zoom }) => {
      const scene = window.photoScene
      scene.magnify(zoom / scene.zoom)
      scene.focus(-23.5, z + .5)
    }, { z, zoom })
    await settle()
  }

  async function farmMenu() {
    await tap(333, 810)
    await settle()
    if (!placements) await capture('build')
    await label('装饰')
    await settle(placements ? 3 : 13)
    if (!placements) await capture('decor')
    await label('田园')
    await settle(6)
    if (!placements) await capture('farm')
  }
  async function wideShot() {
    // focus adds two studs, so the camera centre is (-23.5, -83.5).
    await frame(-86, 3.9)
    await settle(4)
    await capture('final-wide')
  }
  await settle(4, 700)
  if (wideOnly) return wideShot()
  if (!placements) {
    await capture('map')
    return farmMenu()
  }
  for (const [kind, building, choice, z] of [
    ['field', '装饰农田', '小麦', -90],
    ['pond', '装饰鱼塘', '鲤鱼', -82],
    ['ranch', '装饰牧场', '肉兔', -74],
  ]) {
    await frame(z, 5.2)
    await farmMenu()
    await label(building)
    await settle()
    // Tap the centre of the desired board on the map. focus looks two studs
    // beyond its argument so the projected tile lies just above mid-screen.
    await tap(195, 371)
    await settle()
    await capture(kind + '-empty')
    await tap(195, 810)
    await settle(12)
    if (kind === 'field') {
      await label('幼苗')
      await settle(9)
      await capture('field-pick')
      await label('成熟')
      await settle()
      await capture('field-stage')
    } else await capture(kind + '-pick')
    await label(choice)
    await settle(5)
    await capture(kind + '-preview')
    await tap(340, 810)
    await settle(4, 1800)
    await capture(kind + '-done')
  }
  await frame(-82, 4.7)
  await capture('final')
  await wideShot()
}

let browser
try {
  await mkdir(lighting ? lightDir : frames, { recursive: true })
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const passes = lighting ? ['day', 'night'] : wideOnly || process.argv.includes('--placements') ? [true] : process.argv.includes('--entrance') ? [false] : [false, true]
  for (const pass of passes) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 2, locale: 'zh-CN', timezoneId: 'Asia/Shanghai' })
    page.on('pageerror', console.error)
    let timeout
    try {
      const job = lighting ? photographLight(page, pass) : photograph(page, pass)
      await Promise.race([job, new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Capture timed out')), 600000)
      })])
    } finally {
      clearTimeout(timeout)
      await page.close()
    }
  }
  if (lighting) await pairLightViews()
} finally {
  await browser?.close()
  await server.close()
}
