// node scripts/capture-airparcel-night.mjs [--x=20 --lane=27 --angle=2.31 --zoom=10.5]
import { mkdir, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const { values } = parseArgs({ options: {
  x: { type: 'string', default: '20' },
  lane: { type: 'string', default: '27' },
  angle: { type: 'string', default: '2.31' },
  zoom: { type: 'string', default: '10.5' },
} })
const framing = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]))
if (!Object.values(framing).every(Number.isFinite) || Math.abs(framing.x) > 40 ||
    ![-30, -10, 10, 27].includes(framing.lane) || framing.zoom <= 0) throw new Error('Invalid framing')

const directory = 'assets/plot/reviews'
const path = directory + '/airparcel-night-harbor.png'
const server = await createServer({
  configFile: false,
  define: { __DEV_TEST_MODE__: 'false' },
  server: { host: '127.0.0.1', watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{
    name: 'airparcel-night-photography',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/src/main.ts')) {
        return `import { playGuideLessonIds } from './game/play-guides.ts'
          ` + code.replace('initializeAccountSeed(base);', `
            if (!previous) {
              completeIntro(base)
              base.playGuides.declined = [...playGuideLessonIds]
            }
            window.photoReady = () => !view.loading && Boolean(world)
            initializeAccountSeed(base);`)
      }
      if (id.endsWith('/src/harbor/interface.ts')) {
        // After surprise.update and before frame, keep a single real pose in
        // view. The normal map render still sets the lantern power each frame.
        return code.replace('const rendered=scene.frame(', `
          window.photoParcel(scene)
          const rendered=scene.frame(`).replace('if(!rendered){', `
          if(rendered && window.photoResolve) {
            window.photoResolve(scene.renderer.domElement.toDataURL('image/png'))
            window.photoResolve = null
          }
          if(!rendered){`)
      }
    },
  }],
})

async function capture(page) {
  await page.clock.setFixedTime(new Date('2026-12-23T21:00:00+08:00'))
  await page.addInitScript(({ x, lane, angle, zoom }) => {
    localStorage.setItem('idle-farm:graphics', JSON.stringify({ mode: 'high' }))
    localStorage.setItem('idle-farm:locale', 'zh-CN')
    // At 2.55 seconds the sling crosses the vertical. Solve the eastbound
    // phase for the requested x, keeping the route's bob and lateral drift.
    const elapsed = 2550
    const phase = (x / 100 + .4 - elapsed * .000018 + 1.6) % 1.6
    let pose
    window.photoParcel = scene => {
      if (window.photoScene !== scene) {
        window.photoScene = scene
        pose = scene.flight.pose({ elapsed, lane, phase })
        const distance = (pose.y + 2.55) / Math.tan(scene.elevation)
        scene.angle = scene.targetAngle = angle
        scene.zoom = zoom
        // focus adds two studs on Z. Intersect the sight line with the ground.
        scene.focus(pose.x - distance * Math.sin(angle), pose.z - distance * Math.cos(angle) - 2)
      }
      scene.flight.paint(pose, 0, 0, false)
    }
  }, framing)
  for (let attempt = 0; attempt < 5; attempt++) {
    await page.goto(server.resolvedUrls.local[0], { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => window.photoReady?.() && window.photoScene?.flight.root.visible)
    const info = await page.evaluate(() => {
      const { seconds, night, rain, cx, cz, angle, elevation, zoom, flight } = window.photoScene
      return { seconds, night, rain, cx, cz, angle, elevation, zoom, position: flight.root.position.toArray() }
    })
    console.log(info)
    if (info.rain > 0) continue
    if (info.night < .99) throw new Error('Night lighting is not active')
    // Read the map before WebGL clears the drawing buffer. The UI has its own canvas.
    const png = await page.evaluate(() => new Promise(resolve => { window.photoResolve = resolve }))
    if (!png.startsWith('data:image/png;base64,')) throw new Error('Map capture failed')
    await writeFile(path, Buffer.from(png.split(',')[1], 'base64'))
    console.log(path)
    return
  }
  throw new Error('Could not photograph a clear sky')
}

let browser, timeout
try {
  await mkdir(directory, { recursive: true })
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({
    viewport: { width: 360, height: 450 }, deviceScaleFactor: 2, locale: 'zh-CN', timezoneId: 'Asia/Shanghai',
  })
  page.setDefaultTimeout(120000)
  await Promise.race([
    new Promise((_, reject) => {
      page.once('pageerror', reject)
      timeout = setTimeout(() => reject(new Error('Capture timed out')), 240000)
    }),
    capture(page),
  ])
} finally {
  clearTimeout(timeout)
  try { await browser?.close() } finally { await server.close() }
}
