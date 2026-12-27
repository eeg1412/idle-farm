// node scripts/record-promo.mjs <director-script.mjs> [options]
// Headless GPU promo video recorder + FFmpeg post-production runner for Idle Farm.
import { createWriteStream, existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { createServer as createSocket } from 'node:net'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { createDirector } from './lib/promo-recorder/director.mjs'
import { resolveFfmpeg } from './lib/promo-recorder/ffmpeg.mjs'

const USAGE = `Usage:
  node scripts/record-promo.mjs <director-script.mjs> [options]

Options:
  --tag <name>          Output folder under promo-work/output/<tag>/ ([a-z0-9-]+)
  --overwrite           Allow overwriting an existing tag folder (default: false)
  --size <WxH>          Output resolution with positive even dimensions (default: 1920x1080)
  --fps <n>             Target frame rate, integer 24-120 (default: 60)
  --bitrate <bps>       MediaRecorder video bitrate in bps (default: 24000000)
  --locale <code>       Game locale (default: zh-CN)
  --audio <on|off>      Capture in-game Web Audio (default: off)
  --bgm <id|file|none>  Post-production BGM track ID, "random", file or "none" (default: field)
  --ui <off|bubbles|on> Game UI visibility in video (default: off)
  --encoder <mode>      Video encoder: auto|gpu|nvenc|amf|qsv|videotoolbox|cpu (default: auto)
  --dev-ui <off|on>     Enable __DEV_TEST_MODE__ UI controls (default: off)
  --allow-sw            Allow SwiftShader/software WebGL fallback (default: false)
  --ffmpeg <path>       Explicit ffmpeg executable path
  -h, --help            Show this help message
`

function formatDefaultTag(date = new Date()) {
  const pad = (n, len = 2) => String(n).padStart(len, '0')
  return `promo-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-` +
    `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
}

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    tag: { type: 'string' },
    overwrite: { type: 'boolean', default: false },
    size: { type: 'string', default: '1920x1080' },
    fps: { type: 'string', default: '60' },
    bitrate: { type: 'string', default: '24000000' },
    locale: { type: 'string', default: 'zh-CN' },
    audio: { type: 'string', default: 'off' },
    bgm: { type: 'string', default: 'field' },
    ui: { type: 'string', default: 'off' },
    encoder: { type: 'string', default: 'auto' },
    'dev-ui': { type: 'string', default: 'off' },
    'allow-sw': { type: 'boolean', default: false },
    ffmpeg: { type: 'string' },
    help: { type: 'boolean', short: 'h', default: false },
  },
})

if (options.help) {
  console.log(USAGE)
  process.exit(0)
}

const [scriptFile] = positionals
if (!scriptFile || positionals.length !== 1) {
  console.error(USAGE)
  throw new Error('Expected exactly one director script file (.mjs)')
}

const tag = options.tag || formatDefaultTag()
if (!/^[a-z0-9-]+$/.test(tag)) {
  throw new Error(`Invalid --tag "${tag}". Use lowercase letters, digits and hyphens only.`)
}

const sizeMatch = /^(\d+)x(\d+)$/.exec(options.size)
if (!sizeMatch) throw new Error(`Invalid --size "${options.size}". Expected WxH (e.g. 1920x1080).`)
const size = { width: Number(sizeMatch[1]), height: Number(sizeMatch[2]) }
if (size.width <= 0 || size.height <= 0 || size.width % 2 !== 0 || size.height % 2 !== 0) {
  throw new Error(`--size dimensions must be positive even integers for H.264 yuv420p, got: ${options.size}`)
}

const fps = Number(options.fps)
if (!Number.isInteger(fps) || fps < 24 || fps > 120) {
  throw new Error(`Invalid --fps "${options.fps}". Expected an integer between 24 and 120.`)
}

const bitrate = Number(options.bitrate)
if (!Number.isInteger(bitrate) || bitrate < 100_000) {
  throw new Error(`Invalid --bitrate "${options.bitrate}". Expected an integer >= 100000.`)
}

if (options.audio !== 'on' && options.audio !== 'off') {
  throw new Error(`Invalid --audio "${options.audio}". Expected "on" or "off".`)
}
if (options.ui !== 'off' && options.ui !== 'bubbles' && options.ui !== 'on') {
  throw new Error(`Invalid --ui "${options.ui}". Expected "off", "bubbles" or "on".`)
}
const VALID_ENCODERS = new Set(['auto', 'gpu', 'nvenc', 'amf', 'qsv', 'videotoolbox', 'cpu'])
if (!VALID_ENCODERS.has(options.encoder)) {
  throw new Error(
    `Invalid --encoder "${options.encoder}". Expected one of: auto, gpu, nvenc, amf, qsv, videotoolbox, cpu.`,
  )
}
if (options['dev-ui'] !== 'on' && options['dev-ui'] !== 'off') {
  throw new Error(`Invalid --dev-ui "${options['dev-ui']}". Expected "on" or "off".`)
}

const locale = options.locale
const audio = options.audio
const bgmSpec = options.bgm
const uiMode = options.ui
const encoder = options.encoder
const devUi = options['dev-ui'] === 'on'
const allowSw = options['allow-sw']
const overwrite = options.overwrite
const ffmpegPath = options.ffmpeg ? resolveFfmpeg(options.ffmpeg) : undefined

const project = fileURLToPath(new URL('../', import.meta.url))
const clientModulePath = fileURLToPath(new URL('./lib/promo-recorder/client.mjs', import.meta.url))
const outputDir = join(project, 'promo-work', 'output', tag)
const rawDir = join(outputDir, 'raw')

if (existsSync(outputDir) && !overwrite) {
  throw new Error(`Output folder already exists: ${outputDir}. Pass --overwrite or choose a new --tag.`)
}

const resolvedScript = resolve(scriptFile)
if (!existsSync(resolvedScript)) {
  throw new Error(`Director script not found: ${resolvedScript}`)
}
const { default: directorFn } = await import(pathToFileURL(resolvedScript).href)
if (typeof directorFn !== 'function') {
  throw new Error('The director script must export a default async function(promo)')
}

const BLANK_PATH = '/__promo-blank'
const CLIENT_PATH = '/__promo-client.mjs'
const CHUNK_PATH = '/__promo-chunk'
const BGM_PATH = '/__promo-bgm'

// In-memory Vite transforms (zero edits to src/).
const mainHook = `
;(globalThis as any).__promoGame = {
  app,
  get world() { return world },
  get busy() { return !world || view.loading || Boolean(status?.busy) || saveQueue.pending },
  get problem() { return !world && status && !status.busy ? status.title : undefined },
  audio,
  view,
  dispatch,
};
`

const dayCycleHook = `
const __promoClock = (globalThis as any).__promoClockOverride;
if (__promoClock && typeof __promoClock.hour === 'number') {
  const __rate = typeof __promoClock.rate === 'number' ? __promoClock.rate : 0;
  const __anchor = typeof __promoClock.anchorPerfMs === 'number' ? __promoClock.anchorPerfMs : performance.now();
  const __elapsedSec = Math.max(0, (performance.now() - __anchor) / 1000);
  const __second = (((__promoClock.hour * 3600 + __elapsedSec * __rate) % 86400) + 86400) % 86400;
  return {
    dayKey: '2026-06-21',
    cycleIndex: 20625,
    second: __second,
    sunrise: 21600,
    sunset: 64800,
    rate: Math.max(60, __rate || 60),
  };
}
`

const weatherUpdateHook = `
const __promoWeather = (globalThis as any).__promoWeatherOverride;
if (typeof __promoWeather === 'number' && Number.isFinite(__promoWeather)) {
  rain = Math.max(0, Math.min(1, __promoWeather));
  fromRain = targetRain = rain;
  lastNow = now;
  return;
}
`

const weatherGetterHook = `get rain() {
  const __promoWeather = (globalThis as any).__promoWeatherOverride;
  if (typeof __promoWeather === 'number' && Number.isFinite(__promoWeather)) {
    return Math.max(0, Math.min(1, __promoWeather));
  }
  return rain;
}`

const visitStateDecls = `
  let __promoPreferredJoint: JointKind | null = null;
  let __promoPreferredJointOnce = false;
`

const visitJointOrderHook = `
    if (__promoPreferredJoint) {
      const __pIdx = order.indexOf(__promoPreferredJoint);
      if (__pIdx > 0) order.unshift(...order.splice(__pIdx, 1));
      else if (__pIdx < 0) order.unshift(__promoPreferredJoint);
      if (__promoPreferredJointOnce) {
        __promoPreferredJoint = null;
        __promoPreferredJointOnce = false;
      }
    }
    return order
`

const visitApiHook = `
  const __promoVisitApi = {
    getState() {
      return {
        phase,
        timer,
        endsAt,
        remainingMs: Math.max(0, endsAt - performance.now()),
        waiting,
        rollIn,
        loading,
        guestPresent: Boolean(guest),
        runActive: run.active,
        runTalk: run.talk,
        runUid: run.uid,
      };
    },
    triggerNow(role?: any, gender?: any) {
      if (disposed || phase !== 'off') return false;
      const candidates = source?.candidates() ?? [];
      if (!candidates.length) return false;
      const picked = role != null
        ? (candidates.find(c => c.role === role && (gender == null || c.gender === gender)) ??
           candidates.find(c => c.role === role))
        : (gender != null
           ? (candidates.find(c => c.gender === gender) ?? candidates[0])
           : candidates[0]);
      if (!picked) return false;
      waiting = true;
      isFirstRoll = false;
      isExpecting = true;
      rollIn = 0;
      figure = null;
      void (load as any)(picked, true);
      return true;
    },
    preferJoint(kind: any, opts?: any) {
      __promoPreferredJoint = (kind === 'use' || kind === 'company' || kind === 'talk') ? kind : null;
      __promoPreferredJointOnce = Boolean(opts?.once);
      return __promoPreferredJoint;
    },
    setJointDelay(sec = 0.2) {
      jointIn = Math.max(0, Number(sec) || 0);
      return jointIn;
    },
    triggerFarewell(graceful = true) {
      if (disposed || phase !== 'stay') return false;
      endsAt = performance.now();
      if (graceful === false) {
        run.cancel();
        endChat();
        endCompany();
        open = false;
        owner.cancelMeal();
        guest?.cancelMeal();
        phase = 'farewell';
        timer = 0;
      }
      return true;
    },
  };
  (globalThis as any).__promoVisit = __promoVisitApi;

  return {`

function transformSource(code, id) {
  const cleanId = id.split('?')[0].replaceAll('\\', '/')

  if (cleanId.endsWith('/src/main.ts')) {
    return { code: code + mainHook, map: null }
  }

  if (cleanId.endsWith('/src/harbor/scene.ts')) {
    const pattern = /(private\s+constructor\s*\(\s*host\s*:\s*SharedThreeHost\s*\)\s*\{\s*this\.host\s*=\s*host\b)/
    if (!pattern.test(code)) {
      throw new Error('Failed to inject __promoHarbor hook into src/harbor/scene.ts')
    }
    return { code: code.replace(pattern, '$1;(globalThis as any).__promoHarbor=this;'), map: null }
  }

  if (cleanId.endsWith('/src/harbor/day-cycle.ts')) {
    const pattern = /(sample\s*\(\s*epochMs\s*=\s*Date\.now\(\)\s*\)\s*\{)/
    if (!pattern.test(code)) {
      throw new Error('Failed to inject __promoClockOverride hook into src/harbor/day-cycle.ts')
    }
    return { code: code.replace(pattern, '$1' + dayCycleHook), map: null }
  }

  if (cleanId.endsWith('/src/harbor/weather.ts')) {
    const updatePattern = /(update\s*\(\s*now\s*:\s*number\s*,\s*foreground\s*:\s*boolean\s*\)\s*\{)/
    const rainPattern = /get\s+rain\s*\(\s*\)\s*\{\s*return\s+rain\s*;\s*\}/
    if (!updatePattern.test(code) || !rainPattern.test(code)) {
      throw new Error('Failed to inject __promoWeatherOverride hook into src/harbor/weather.ts')
    }
    const next = code
      .replace(updatePattern, '$1' + weatherUpdateHook)
      .replace(rainPattern, weatherGetterHook)
    return { code: next, map: null }
  }

  if (cleanId.endsWith('/src/harbor/interior/scene.ts')) {
    const ctorPattern = /(this\.angle\s*=\s*BASE_ANGLE\s*\+\s*this\._viewQuarter\s*\*\s*HALF_PI\s*[\r\n]+\s*this\.targetAngle\s*=\s*this\.angle)(?=\s*[\r\n]+\s*this\.interior\s*=\s*snapshotInterior)/
    const disposePattern = /(dispose\s*\(\s*\)\s*:\s*void\s*\{\s*if\s*\(\s*this\.disposed\s*\)\s*return\s*[\r\n]+\s*this\.disposed\s*=\s*true)/
    if (!ctorPattern.test(code) || !disposePattern.test(code)) {
      throw new Error('Failed to inject __promoInterior hooks into src/harbor/interior/scene.ts')
    }
    const next = code
      .replace(ctorPattern, '$1;\n    (globalThis as any).__promoInterior = this;')
      .replace(
        disposePattern,
        '$1;\n    if ((globalThis as any).__promoInterior === this) (globalThis as any).__promoInterior = null;',
      )
    return { code: next, map: null }
  }

  if (cleanId.endsWith('/src/harbor/interior/visit.ts')) {
    const declPattern = /(let\s+lastJoint\s*:\s*JointKind\s*\|\s*null\s*=\s*null)/
    const orderPattern = /(if\s*\(\s*lastJoint\s*\)\s*order\.push\(\s*lastJoint\s*\)\s*[\r\n]+\s*)return\s+order/
    const returnPattern = /return\s*\{(?=\s*[\r\n]+\s*(?:test\s*,\s*[\r\n]+\s*)?get\s+guest\s*\(\s*\))/
    const disposePattern = /(dispose\s*\(\s*\)\s*\{\s*if\s*\(\s*disposed\s*\)\s*return\s*[\r\n]+\s*cancel\(\)\s*[\r\n]+\s*disposed\s*=\s*true)/
    if (
      !declPattern.test(code) ||
      !orderPattern.test(code) ||
      !returnPattern.test(code) ||
      !disposePattern.test(code)
    ) {
      throw new Error('Failed to inject __promoVisit hooks into src/harbor/interior/visit.ts')
    }
    const next = code
      .replace(declPattern, '$1;' + visitStateDecls)
      .replace(orderPattern, '$1' + visitJointOrderHook)
      .replace(returnPattern, visitApiHook)
      .replace(
        disposePattern,
        '$1;\n      if ((globalThis as any).__promoVisit === __promoVisitApi) (globalThis as any).__promoVisit = null;',
      )
    return { code: next, map: null }
  }

  return undefined
}

function createChunkStore(targetRawDir) {
  const entries = new Map()

  function prepareShot(shotId) {
    entries.set(shotId, {
      filePath: null,
      stream: null,
      streamError: null,
      bytes: 0,
      writeChain: Promise.resolve(),
      closed: false,
    })
  }

  async function writeChunk(shotId, ext, buffer) {
    if (!/^[a-z0-9][a-z0-9_-]*$/i.test(shotId)) {
      throw new Error(`Invalid shotId header: ${shotId}`)
    }
    if (ext !== 'webm' && ext !== 'mp4') {
      throw new Error(`Unsupported chunk extension: ${ext}`)
    }
    const entry = entries.get(shotId)
    if (!entry || entry.closed) {
      throw new Error(`Unknown or closed shotId: ${shotId}`)
    }
    if (entry.streamError) {
      throw entry.streamError
    }

    const work = entry.writeChain.then(() => new Promise((done, fail) => {
      if (entry.streamError) {
        fail(entry.streamError)
        return
      }
      if (!entry.stream) {
        entry.filePath = join(targetRawDir, `${shotId}.${ext}`)
        entry.stream = createWriteStream(entry.filePath)
        entry.stream.on('error', err => {
          entry.streamError ??= err
        })
      }
      const stream = entry.stream
      const cleanup = () => {
        stream.off('error', onErr)
        stream.off('drain', onDrain)
      }
      const onErr = err => {
        cleanup()
        fail(err)
      }
      const onDrain = () => {
        cleanup()
        done()
      }
      stream.once('error', onErr)
      entry.bytes += buffer.length
      if (stream.write(buffer)) {
        cleanup()
        done()
      } else {
        stream.once('drain', onDrain)
      }
    }))
    entry.writeChain = work.catch(() => {})
    await work
    return entry.bytes
  }

  async function finalizeShot(shotId) {
    const entry = entries.get(shotId)
    if (!entry) return null
    entry.closed = true
    await entry.writeChain
    const filePath = entry.filePath
    const stream = entry.stream
    entries.delete(shotId)
    if (entry.streamError) {
      stream?.destroy()
      throw entry.streamError
    }
    if (stream) {
      await new Promise((done, fail) => {
        const cleanup = () => {
          stream.off('finish', onFinish)
          stream.off('error', onErr)
        }
        const onFinish = () => {
          cleanup()
          done()
        }
        const onErr = err => {
          cleanup()
          fail(err)
        }
        stream.once('finish', onFinish)
        stream.once('error', onErr)
        stream.end()
      })
    }
    if (entry.streamError) throw entry.streamError
    return filePath
  }

  async function closeAll() {
    for (const shotId of [...entries.keys()]) {
      await finalizeShot(shotId).catch(() => {})
    }
  }

  return { prepareShot, writeChunk, finalizeShot, closeAll }
}

function readRequestBody(req) {
  return new Promise((done, fail) => {
    const chunks = []
    req.on('data', chunk => chunks.push(chunk))
    req.once('end', () => done(Buffer.concat(chunks)))
    req.once('error', fail)
  })
}

const freePort = () => new Promise((done, fail) => {
  const socket = createSocket()
  socket.once('error', fail)
  socket.listen(0, '127.0.0.1', () => {
    const { port } = socket.address()
    socket.close(() => done(port))
  })
})

function preparePage({ locale, captureAudio }) {
  if (location.protocol.startsWith('http')) {
    localStorage.setItem('idle-farm:locale', locale)
    localStorage.setItem(
      'idle-farm:graphics',
      JSON.stringify({ mode: 'high', powerSaving: false, gpu: 'high-performance' }),
    )
  }

  // Force preserveDrawingBuffer on WebGL canvases so offscreen 2D compositing always reads valid frames.
  const origGetContext = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function patchedGetContext(type, attrs) {
    if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
      return origGetContext.call(this, type, { ...(attrs || {}), preserveDrawingBuffer: true })
    }
    return origGetContext.call(this, type, attrs)
  }

  // Mirror Web Audio nodes connected to destination into a MediaStreamAudioDestinationNode.
  if (captureAudio && typeof AudioNode !== 'undefined') {
    const origConnect = AudioNode.prototype.connect
    const destByCtx = new WeakMap()
    const mirrored = new WeakSet()
    AudioNode.prototype.connect = function patchedConnect(...args) {
      const result = origConnect.apply(this, args)
      const target = args[0]
      const ctx = this.context
      if (ctx && target === ctx.destination && typeof ctx.createMediaStreamDestination === 'function') {
        let mirror = destByCtx.get(ctx)
        if (!mirror) {
          mirror = ctx.createMediaStreamDestination()
          destByCtx.set(ctx, mirror)
          globalThis.__promoAudioDest = mirror
        }
        if (!mirrored.has(this)) {
          mirrored.add(this)
          try {
            origConnect.call(this, mirror)
          } catch {
            // Ignore secondary mirror errors.
          }
        }
      }
      return result
    }
  }

  const box = node => {
    const { minX, minY, maxX, maxY } = node.getBounds()
    return { left: minX, top: minY, right: maxX, bottom: maxY }
  }
  const rect = ({ left, top, right, bottom }) => ({
    x: left, y: top, width: right - left, height: bottom - top,
  })
  globalThis.__uiTexts = () => {
    const found = []
    function visit(node, clip, alpha) {
      alpha *= node.alpha
      if (!node.visible || !node.renderable || !node.includeInBuild || alpha < 0.01) return
      const { mask } = node
      if (mask) {
        mask.measurable = true
        const area = box(mask)
        mask.measurable = false
        clip = {
          left: Math.max(clip.left, area.left),
          top: Math.max(clip.top, area.top),
          right: Math.min(clip.right, area.right),
          bottom: Math.min(clip.bottom, area.bottom),
        }
      }
      if (node.renderPipeId === 'text' && node.text.trim()) {
        const full = box(node)
        const shown = {
          left: Math.max(clip.left, full.left),
          top: Math.max(clip.top, full.top),
          right: Math.min(clip.right, full.right),
          bottom: Math.min(clip.bottom, full.bottom),
        }
        if (shown.right > shown.left && shown.bottom > shown.top) {
          found.push({ text: node.text, ...rect(full), visible: rect(shown) })
        }
      }
      for (const child of node.children) visit(child, clip, alpha)
    }
    const stage = globalThis.__promoGame?.app?.stage
    if (stage) visit(stage, { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity }, 1)
    return found
  }
}

function browserLaunchArgs(allowSoftware) {
  const common = [
    '--autoplay-policy=no-user-gesture-required',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
  ]
  if (allowSoftware) {
    return ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', ...common]
  }
  if (process.platform === 'win32') {
    return ['--enable-gpu', '--use-gl=angle', '--use-angle=d3d11', '--ignore-gpu-blocklist', ...common]
  }
  if (process.platform === 'darwin') {
    return ['--enable-gpu', '--use-gl=angle', '--use-angle=metal', '--ignore-gpu-blocklist', ...common]
  }
  return ['--enable-gpu', '--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', ...common]
}

function resolveChromeExecutable() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  if (process.platform === 'win32') return 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  return undefined
}

if (existsSync(outputDir) && overwrite) {
  await rm(outputDir, { recursive: true, force: true })
}
await mkdir(rawDir, { recursive: true })

const chunkStore = createChunkStore(rawDir)
const port = await freePort()
const origin = `http://127.0.0.1:${port}`

const server = await createServer({
  root: project,
  configFile: false,
  logLevel: 'warn',
  define: { __DEV_TEST_MODE__: devUi ? 'true' : 'false' },
  cacheDir: join(project, 'promo-work', '.vite-cache'),
  server: { host: '127.0.0.1', port, strictPort: true, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{
    name: 'promo-recorder',
    enforce: 'pre',
    transform: transformSource,
    configureServer(viteServer) {
      viteServer.middlewares.use(BLANK_PATH, (_req, res) => {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(
          '<!doctype html><meta charset="utf-8"><title>Promo Recorder</title>' +
          '<link rel="stylesheet" href="/src/platform/shell.css"><canvas id="game" tabindex="0"></canvas>',
        )
      })

      viteServer.middlewares.use(CLIENT_PATH, async (_req, res) => {
        try {
          const source = await readFile(clientModulePath, 'utf8')
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(source)
        } catch (error) {
          res.statusCode = 500
          res.end(String(error))
        }
      })

      viteServer.middlewares.use(CHUNK_PATH, async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        try {
          const shotId = String(req.headers['x-promo-shot-id'] || '')
          const ext = String(req.headers['x-promo-ext'] || 'webm')
          const body = await readRequestBody(req)
          const totalBytes = await chunkStore.writeChunk(shotId, ext, body)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, bytes: totalBytes }))
        } catch (error) {
          res.statusCode = 400
          res.end(String(error?.message || error))
        }
      })

      viteServer.middlewares.use(BGM_PATH, async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        try {
          const fileName = String(req.headers['x-promo-bgm-file'] || '')
          if (!/^[a-z0-9][a-z0-9._-]*\.wav$/i.test(fileName) || fileName.includes('..')) {
            throw new Error(`Invalid BGM file header: "${fileName}"`)
          }
          const body = await readRequestBody(req)
          const tmpDir = join(outputDir, '.tmp')
          await mkdir(tmpDir, { recursive: true })
          const targetPath = join(tmpDir, fileName)
          await writeFile(targetPath, body)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, path: targetPath, bytes: body.length }))
        } catch (error) {
          res.statusCode = 400
          res.end(String(error?.message || error))
        }
      })
    },
  }],
})

let browser
let context
try {
  await server.listen()
  browser = await chromium.launch({
    executablePath: resolveChromeExecutable(),
    headless: true,
    args: browserLaunchArgs(allowSw),
  })
  context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 1,
    locale,
    timezoneId: 'Asia/Shanghai',
  })
  await context.addInitScript(preparePage, { locale, captureAudio: audio === 'on' })

  const page = await context.newPage()
  page.on('pageerror', error => {
    console.error('[promo:pageerror]', error.stack || error.message)
  })
  page.on('console', message => {
    if (message.type() === 'error') {
      console.error('[promo:console]', message.text().slice(0, 1200))
    }
  })

  await page.goto(origin + BLANK_PATH, { timeout: 180_000 })
  const backend = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return 'unavailable'
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  })
  const isSoftwareRenderer =
    !backend ||
    backend === 'unavailable' ||
    /swiftshader|llvmpipe|softpipe|software|basic render/i.test(backend)
  if (!allowSw && isSoftwareRenderer) {
    throw new Error(
      `Hardware GPU WebGL2 renderer required, got "${backend}". Pass --allow-sw to allow software rendering.`,
    )
  }
  console.log(
    `[promo] tag=${tag} size=${size.width}x${size.height}@${fps}fps ui=${uiMode} bgm=${bgmSpec} encoder=${encoder} gpu="${backend}"`,
  )

  const command = ['node', 'scripts/record-promo.mjs', ...process.argv.slice(2)].join(' ')
  const { director, writeManifest } = createDirector({
    page,
    origin,
    blankPath: BLANK_PATH,
    clientPath: CLIENT_PATH,
    chunkUrl: CHUNK_PATH,
    bgmUrl: BGM_PATH,
    size,
    fps,
    bitrate,
    locale,
    audio,
    bgmSpec,
    uiMode,
    encoder,
    devUi,
    tag,
    outputDir,
    rawDir,
    ffmpegPath,
    backend,
    command,
    chunkStore,
  })

  await directorFn(director)
  const manifestPath = await writeManifest()
  console.log(`[promo] done -> ${manifestPath}`)
} finally {
  try { await chunkStore.closeAll() } catch {}
  try { await context?.close() } catch {}
  try { await browser?.close() } catch {}
  try { await server.close() } catch {}
}
