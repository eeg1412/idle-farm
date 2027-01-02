// node scripts/render-ui.mjs <scene.mjs> --tag <name> [--views 390x844,844x390] [--locales zh-CN,de-DE] [--gpu]
// Screenshots of the real game UI for visual review. Runs its own server and empty browser profiles.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { createServer as createSocket } from 'node:net'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    tag: { type: 'string' },
    views: { type: 'string', default: '320x693,390x844,480x1040,667x375,844x390,1280x720' },
    locales: { type: 'string', default: 'zh-CN' },
    gpu: { type: 'boolean', default: false },
  },
})
const [sceneFile] = positionals
const { tag, gpu } = options
if (!sceneFile || positionals.length > 1) throw new Error('Expected one scene file')
if (!tag || !/^[a-z0-9-]+$/.test(tag)) throw new Error('Expected --tag with lowercase letters, digits and hyphens')
const views = options.views.split(',').map(name => {
  const size = /^(\d+)x(\d+)$/.exec(name)
  if (!size) throw new Error('Invalid view: ' + name)
  return { name, width: Number(size[1]), height: Number(size[2]) }
})
const locales = options.locales.split(',')

const project = fileURLToPath(new URL('../', import.meta.url))
const folder = 'assets/source/ui-reviews/' + tag
const manifest = 'docs/art-reviews/' + tag + '.json'
if (existsSync(join(project, folder)) || existsSync(join(project, manifest))) {
  throw new Error('Tag already used, choose a new one: ' + tag)
}
const { default: scene } = await import(pathToFileURL(resolve(sceneFile)).href)
if (typeof scene !== 'function') throw new Error('The scene file must export a default function')

const blankPath = '/__ui-blank'
const loadTimeout = 180000
const pause = ms => new Promise(done => setTimeout(done, ms))
const squash = text => text.replace(/\s+/g, '')
const git = (...args) => execFileSync('git', args, { cwd: project, encoding: 'utf8', maxBuffer: 1 << 26 }).trim()

// Appended to main.ts in memory only; it shares that module's scope.
const debugExit = `
;(globalThis as any).__ui = {
  app,
  get world() { return world },
  get busy() { return !world || view.loading || Boolean(status?.busy) || saveQueue.pending },
  get problem() { return !world && status && !status.busy ? status.title : undefined },
};
`

const freePort = () => new Promise((done, fail) => {
  const socket = createSocket()
  socket.once('error', fail)
  socket.listen(0, '127.0.0.1', () => {
    const { port } = socket.address()
    socket.close(() => done(port))
  })
})

// Runs in every page before its scripts.
function preparePage({ locale, tier }) {
  if (!location.protocol.startsWith('http')) return
  if (localStorage.getItem('idle-farm:locale') === null) localStorage.setItem('idle-farm:locale', locale)
  if (localStorage.getItem('idle-farm:graphics') === null) {
    localStorage.setItem('idle-farm:graphics', JSON.stringify({ mode: tier }))
  }
  const box = node => {
    const { minX, minY, maxX, maxY } = node.getBounds()
    return { left: minX, top: minY, right: maxX, bottom: maxY }
  }
  const rect = ({ left, top, right, bottom }) => ({ x: left, y: top, width: right - left, height: bottom - top })
  // Visible text nodes in paint order. `visible` is the part left by ancestor masks.
  globalThis.__uiTexts = () => {
    const found = []
    function visit(node, clip, alpha) {
      alpha *= node.alpha
      if (!node.visible || !node.renderable || !node.includeInBuild || alpha < 0.01) return
      const { mask } = node
      if (mask) {
        // As StencilMask.addBounds does: a mask node is measured only on request.
        mask.measurable = true
        const area = box(mask)
        mask.measurable = false
        clip = {
          left: Math.max(clip.left, area.left), top: Math.max(clip.top, area.top),
          right: Math.min(clip.right, area.right), bottom: Math.min(clip.bottom, area.bottom),
        }
      }
      if (node.renderPipeId === 'text' && node.text.trim()) {
        const full = box(node)
        const shown = {
          left: Math.max(clip.left, full.left), top: Math.max(clip.top, full.top),
          right: Math.min(clip.right, full.right), bottom: Math.min(clip.bottom, full.bottom),
        }
        if (shown.right > shown.left && shown.bottom > shown.top) {
          found.push({ text: node.text, ...rect(full), visible: rect(shown) })
        }
      }
      for (const child of node.children) visit(child, clip, alpha)
    }
    const stage = globalThis.__ui?.app?.stage
    if (stage) visit(stage, { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity }, 1)
    return found
  }
}

// A finished estate introduction and declined play guides, so no telling covers the reviewed page.
async function seedSave() {
  const [game, save, objectives, guides] = await Promise.all([
    import('/src/game/world.ts'), import('/src/platform/world-save.ts'),
    import('/src/game/objectives.ts'), import('/src/game/play-guides.ts'),
  ])
  const world = game.newWorld(Date.now(), null)
  save.initializeAccountSeed(world)
  game.synchronizeWorldCalendar(world, world.wallAnchorMs)
  objectives.settleTaskRewards(world)
  game.completeIntro(world)
  if (world.manorProfile) world.manorProfile.completed = true
  for (const id of guides.playGuideLessonIds) guides.declinePlayGuide(world, id)
  const db = await save.openWorldSave({ development: true })
  await save.writeWorldSave(db, world)
  db.close()
}

// Same nodes in the same places. Countdowns may change their digits; typing text only grows.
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

// Hints for the reviewer only: text beyond the viewport, or cut sideways by a mask.
function overflowOf(texts, { width, height }) {
  return texts.flatMap(({ text, visible, ...full }) => {
    const sides = []
    if (full.x < -1) sides.push('left')
    if (full.x + full.width > width + 1) sides.push('right')
    if (visible.y < -1) sides.push('top')
    if (visible.y + visible.height > height + 1) sides.push('bottom')
    if (visible.x > full.x + 1 || visible.x + visible.width < full.x + full.width - 1) sides.push('mask')
    return sides.length ? [{ text, sides, ...full }] : []
  })
}

const images = []
const errors = []
let backend

async function review(browser, origin, view, locale) {
  const context = await browser.newContext({
    viewport: { width: view.width, height: view.height }, deviceScaleFactor: 2,
    locale, timezoneId: 'Asia/Shanghai',
  })
  const where = { view: view.name, locale }
  const requests = new Set()
  const shots = new Set()
  let screen = { width: view.width, height: view.height }
  let seeded = false
  let opened = false
  try {
    await context.addInitScript(preparePage, { locale, tier: gpu ? 'high' : 'low' })
    const page = await context.newPage()
    page.on('pageerror', error => errors.push({ ...where, type: 'page', message: error.stack || error.message }))
    page.on('console', message => {
      // Missing language pack entries are reported as warnings.
      if (message.type() === 'error' || message.text().startsWith('[i18n]')) {
        errors.push({ ...where, type: 'console', message: message.text().slice(0, 1200) })
      }
    })
    page.on('request', request => {
      if (request.isNavigationRequest()) requests.clear()
      requests.add(request)
    })
    page.on('requestfinished', request => requests.delete(request))
    page.on('requestfailed', request => requests.delete(request))

    const texts = () => page.evaluate(() => globalThis.__uiTexts())
    const listing = async () => (await texts()).map(({ text }) => JSON.stringify(text)).join(' ')

    async function blank() {
      opened = false
      await page.goto(origin + blankPath)
      const active = await page.evaluate(async () => (await import('/src/i18n/index.ts')).initI18n())
      if (active !== locale) throw new Error('Unsupported locale: ' + locale)
    }

    async function settle({ quiet = 500, timeout = 10000 } = {}) {
      const end = Date.now() + timeout
      let before
      let since
      while (Date.now() < end) {
        const [busy, now] = await page.evaluate(() => [Boolean(globalThis.__ui?.busy), globalThis.__uiTexts()])
        if (busy || requests.size || !before || !still(before, now)) since = undefined
        else since ??= Date.now()
        if (since && Date.now() - since >= quiet) return true
        before = now
        await pause(100)
      }
      return false
    }

    async function ready() {
      try {
        await page.waitForFunction(() => globalThis.__ui && (globalThis.__ui.problem || !globalThis.__ui.busy),
          undefined, { timeout: loadTimeout, polling: 200 })
      } catch (error) {
        throw new Error('The game did not finish loading. Visible text: ' + await listing(), { cause: error })
      }
      const problem = await page.evaluate(() => globalThis.__ui.problem)
      if (problem) throw new Error('The game could not start: ' + problem)
    }

    // `intro: true` keeps a new estate's introduction and the play guides; it starts on the map.
    async function open(hash = '#/farm', { intro = false } = {}) {
      if (!opened) {
        if (!intro && !seeded) {
          await page.evaluate(seedSave)
          seeded = true
        }
        await page.goto(origin + '/' + (intro ? '' : hash), { timeout: loadTimeout })
        opened = true
      } else await page.evaluate(next => { location.hash = next }, hash)
      await ready()
      await settle()
    }

    async function tap(x, y) {
      await page.mouse.click(x, y)
      // Hit testing uses the last rendered transforms: let a rebuilt page render first.
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
    }

    // Turns the device while the game keeps running, with the current page and dialogs open.
    async function rotate() {
      screen = { width: screen.height, height: screen.width }
      await page.setViewportSize(screen)
      await settle()
    }

    async function tapText(wanted, { nth = 0, exact = true } = {}) {
      await settle()
      const all = await texts()
      const matches = all.filter(({ text, visible }) => {
        const x = visible.x + visible.width / 2
        const y = visible.y + visible.height / 2
        if (x < 0 || y < 0 || x >= screen.width || y >= screen.height) return false
        if (wanted instanceof RegExp) return text.replace(/\s+/g, ' ').search(wanted) >= 0
        return exact ? squash(text) === squash(wanted) : squash(text).includes(squash(wanted))
      })
      const match = matches.at(nth)
      if (!match) {
        throw new Error(`Text not found: ${wanted} (nth ${nth}). Visible text: ` +
          all.map(({ text }) => JSON.stringify(text)).join(' '))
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
          Boolean(globalThis.__ui?.app.stage.getChildByLabel('reward-notice', true)?.visible))
        if (shown) {
          await tap(screen.width / 2, screen.height / 2)
          quiet = -1
        }
        await pause(250)
      }
    }

    async function grant() {
      await open('#/settings')
      for (let i = 0; i < 11; i++) {
        const spot = await page.evaluate(() => {
          const title = globalThis.__ui.app.stage.getChildByLabel('development-settings-title', true)
          if (!title) return null
          const { x, y, width, height } = title.hitArea
          const spot = title.toGlobal({ x: x + width / 2, y: y + height / 2 })
          return { x: spot.x, y: spot.y }
        })
        if (!spot) throw new Error('The settings title is not available for the development grant')
        await tap(spot.x, spot.y)
      }
      // development-tools.ts sets 144,000 capsules; task rewards of the same save may add more.
      await page.waitForFunction(() => globalThis.__ui.world?.capsules >= 144000n && !globalThis.__ui.busy,
        undefined, { timeout: 30000, polling: 200 })
      await dismissRewards()
      const notice = squash(await t('boot.toast.developmentGranted'))
      for (let i = 0; i < 50 && (await texts()).some(({ text }) => squash(text).includes(notice)); i++) await pause(200)
      await settle()
    }

    // Runs `fn(args)` on an empty page with #game and the language pack. Returning { app } enables texts().
    async function mount(fn, args) {
      await blank()
      await page.evaluate(async ({ source, args }) => {
        const result = await (0, eval)('(' + source + ')')(args)
        if (result?.app?.stage) globalThis.__ui = { app: result.app }
      }, { source: fn.toString(), args })
      await settle()
    }

    async function shot(name, { still: wait = true } = {}) {
      if (!/^[a-z0-9-]+$/.test(name) || shots.has(name)) throw new Error('Invalid or repeated shot name: ' + name)
      shots.add(name)
      const settled = wait ? await settle() : null
      const path = `${folder}/${view.name}-${locale}-${name}.png`
      const overflow = overflowOf(await texts(), screen)
      const bytes = await page.screenshot({ timeout: 60000 })
      await writeFile(join(project, path), bytes)
      images.push({
        path, sha256: createHash('sha256').update(bytes).digest('hex'), ...where, screen, name,
        hash: new URL(page.url()).hash, capturedAt: new Date().toISOString(), settled, overflow,
      })
      console.log(path + (settled === false ? ' (still moving)' : ''))
    }

    await blank()
    backend ??= await page.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2')
      const info = gl?.getExtension('WEBGL_debug_renderer_info')
      return gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : 'unavailable'
    })
    if (gpu && !/Direct3D11|D3D11/i.test(backend)) throw new Error('D3D11 unavailable: ' + backend)
    try {
      await scene({
        page, view, locale, open, grant, texts, tapText, tap, rotate, wait: pause, settle, shot, mount, t, dismissRewards,
      })
    } catch (error) {
      await shot('failure', { still: false }).catch(() => {})
      throw error
    }
  } catch (error) {
    errors.push({ ...where, type: 'scene', message: error.stack || String(error) })
    console.error(error)
    return false
  } finally {
    await context.close()
  }
  return true
}

const source = { head: git('rev-parse', 'HEAD'), dirty: git('status', '--porcelain') !== '' }
const port = await freePort()
const server = await createServer({
  root: project, configFile: false, logLevel: 'warn', define: { __DEV_TEST_MODE__: 'true', __CLOUD_SAVE__: 'false' },
  // Keep clear of the dependency cache of a running `npm run dev`.
  cacheDir: join(tmpdir(), 'idle-farm-render-ui'),
  server: { host: '127.0.0.1', port, strictPort: true, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{
    name: 'ui-review', enforce: 'pre',
    transform(code, id) {
      if (id.split('?')[0].replaceAll('\\', '/').endsWith('/src/main.ts')) return { code: code + debugExit, map: null }
    },
    configureServer(s) {
      s.middlewares.use(blankPath, (_, res) => {
        res.setHeader('Content-Type', 'text/html')
        res.end('<!doctype html><meta charset="utf-8"><title>UI review</title>' +
          '<link rel="stylesheet" href="/src/platform/shell.css"><canvas id="game" tabindex="0"></canvas>')
      })
    },
  }],
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: gpu
      ? ['--enable-gpu', '--use-gl=angle', '--use-angle=d3d11']
      : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  await mkdir(join(project, folder), { recursive: true })
  // A failing scene stops the run; the manifest keeps what was captured.
  run: for (const locale of locales) for (const view of views) {
    if (!await review(browser, 'http://127.0.0.1:' + port, view, locale)) break run
  }
  await writeFile(join(project, manifest), JSON.stringify({
    note: '证据图仅本地保存', tag,
    command: ['node', 'scripts/render-ui.mjs', ...process.argv.slice(2)].join(' '),
    source, backend, deviceScaleFactor: 2, graphics: gpu ? 'high' : 'low',
    limits: '本机无头 Chrome 实际运行画面。overflow 为文字越界线索，不作判定；settled 为 false 时画面仍在变化，为 null 时未等待稳定。',
    images, errors,
  }, null, 2) + '\n')
  console.log(manifest)
  if (errors.length) {
    process.exitCode = 1
    console.error(errors.length + ' error(s) recorded in ' + manifest)
  }
} finally {
  try { await browser?.close() } finally { await server.close() }
}
