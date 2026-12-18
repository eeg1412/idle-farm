// node scripts/capture-farm-decor.mjs (set CHROME_PATH outside Windows).
// --entrance captures only the first four frames. --placements captures the
// remaining fifteen, starting from a fresh copy of the same sample farm.
// --wide-only recreates just the confirmed layout to take a wider group shot.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'
import { chromium } from 'playwright-core'

const frames = 'assets/plot/reviews/farm-flow/frames'
const viewport = { width: 390, height: 844 }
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
            if (${wideOnly}) {
              placeDecoration(base, 'farmField', -24, -90, 0, null, null, { variety: 'C01', stage: 3 })
              placeDecoration(base, 'farmPond', -24, -82, 0, null, null, { variety: 'F02' })
              placeDecoration(base, 'farmRanch', -24, -74, 0, null, null, { variety: 'L07' })
            }
          }
          window.photoStage = app.stage
          window.photoReady = () => !view.loading && Boolean(world)
          initializeAccountSeed(base);`)
      }
    },
  }],
})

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
  await mkdir(frames, { recursive: true })
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const passes = wideOnly || process.argv.includes('--placements') ? [true] : process.argv.includes('--entrance') ? [false] : [false, true]
  for (const placements of passes) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 2, locale: 'zh-CN', timezoneId: 'Asia/Shanghai' })
    page.on('pageerror', console.error)
    let timeout
    try {
      await Promise.race([photograph(page, placements), new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Capture timed out')), 600000)
      })])
    } finally {
      clearTimeout(timeout)
      await page.close()
    }
  }
} finally {
  await browser?.close()
  await server.close()
}
