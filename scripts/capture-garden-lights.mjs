// node scripts/capture-garden-lights.mjs <tag> [--d3d11] [--four] [id...]
// Fixed close-ups of the real villa scene. No game entry point, simulation or save.
import { mkdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const [, , tag, ...selected] = process.argv
const d3d11 = selected[0] === '--d3d11'
if (d3d11) selected.shift()
const four = selected[0] === '--four'
if (four) selected.shift()
const turns = four ? [0, 1, 2, 3] : [0]
if (!tag || !/^[a-z0-9-]+$/.test(tag)) throw new Error('Expected a garden series name')
const folder = 'assets/plot/reviews/decoration-lights/' + tag
const size = 384
const hours = [9, 21]
const tier = 'high'
const server = await createServer({
  configFile: false, define: { __DEV_TEST_MODE__: 'false' },
  server: { host: '127.0.0.1', watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{ name: 'garden-page', configureServer(s) {
    s.middlewares.use('/still', (_, res) => {
      res.setHeader('Content-Type', 'text/html')
      res.end('<!doctype html><meta charset="utf-8"><title>Garden lighting</title>')
    })
  } }],
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: d3d11
      ? ['--enable-gpu', '--use-gl=angle', '--use-angle=d3d11']
      : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({
    viewport: { width: size, height: size }, locale: 'zh-CN', timezoneId: 'Asia/Shanghai',
  })
  let renderError
  page.on('pageerror', e => { renderError ??= e.message })
  page.on('console', m => {
    if (m.type() === 'error' || /error X\d+|context lost|program not valid|shader compilation failed/i.test(m.text())) {
      renderError ??= m.text().slice(0, 1200)
    }
  })
  await page.goto(server.resolvedUrls.local[0] + 'still')
  const { shots, backend } = await page.evaluate(async ({ size, tier }) => {
    localStorage.setItem('idle-farm:graphics', JSON.stringify({ mode: tier }))
    const { HouseInteriorScene } = await import('/src/harbor/interior/scene.ts')
    const { courtyardLayout } = await import('/src/harbor/interior/courtyard.ts')
    const { houseLayouts } = await import('/src/game/house-catalog.ts')
    const { getSharedThreeHost } = await import('/src/harbor/shared-renderer.ts')
    const { estateDayAt } = await import('/src/harbor/day-cycle.ts')
    const { skylight } = await import('/src/harbor/daylight.ts')
    const host = getSharedThreeHost()
    const r = host.renderer
    const gl = r.getContext()
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const backend = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    r.setPixelRatio(1)
    r.setSize(size, size, false)
    r.shadowMap.enabled = true
    r.shadowMap.autoUpdate = false

    // World anchors from addCourtyardGarden. Camera angles are in radians from +Z and the horizon.
    const catalogue = []
    function garden(kind, id, name, x, z, y, span, azimuth = .18, elevation = .88) {
      catalogue.push({ kind, id, name, target: [x, y, z], span, azimuth, elevation })
    }
    const v = courtyardLayout(houseLayouts.villa)
    const l = courtyardLayout(houseLayouts.villaLuxury)
    const p = courtyardLayout(houseLayouts.villaPalace)
    const { width: W, depth: D } = houseLayouts.villa
    garden(v.kind, 'gardenCherry', '樱花树', 10, D + 11, 3.15, 8.5, Math.PI + .12, .62)
    garden(v.kind, 'cottagePlanter', '入口木花盆', v.entryX, v.entryZ, .03, 1.75, .43, .7)
    garden(v.kind, 'woodBed', '木框花坛', v.frontX, v.frontZ, .07, 4.05, .16, .96)
    garden(v.kind, 'fernBush', '蕨丛', v.frontBushX, v.frontBushZ, .03, 2.55, -.16, 1.04)
    garden(v.kind, 'groundCover', '地被', 0, v.backZ, -.12, 2.95, Math.PI + .2, 1.04)
    garden(v.kind, 'berryBush', '浆果灌木', W + 9.5, -(D + 4.5), .3, 2.55, 1.33, .84)
    garden(v.kind, 'tulips', '郁金香', -13, v.frontZ, .15, 3, -.18, .99)
    garden(v.kind, 'wildflowers', '野花', 13, v.frontZ, .14, 3, .18, .99)
    garden(v.kind, 'mixedBed', '石框花坛', 4.5, D + 10, .12, 4.05, .16, .82)
    garden(l.kind, 'gardenOak', '橡树', 0, -(houseLayouts.villaLuxury.depth + 12), 3.28, 8.6, .12, .65)
    garden(l.kind, 'luxuryUrn', '入口石花盆', l.entryX, l.entryZ, .12, 1.85, .39, .72)
    garden(l.kind, 'topiaryUrn', '造型绿植盆', -l.frontX, l.frontZ, .42, 2.95, .12, .99)
    garden(l.kind, 'luxuryRoses', '石边玫瑰花坛', l.backX, l.backZ, -.02, 5.95, Math.PI + .08, 1.06)
    garden(l.kind, 'hedgeBush', '绿篱', l.backBushX, l.backZ, .25, 3.35, Math.PI + .21, .85)
    garden(l.kind, 'roundBush', '圆灌木', houseLayouts.villaLuxury.width + 9.5,
      houseLayouts.villaLuxury.depth + 5.5, .32, 2.55, 1.44, .88)
    garden(p.kind, 'gardenMaple', '枫树', 0, -(houseLayouts.villaPalace.depth + 19), 3.12, 8.6, .1, .64)
    garden(p.kind, 'gardenCypress', '柏树组', 8.5, houseLayouts.villaPalace.depth + 10.5, 3.48, 8.6, -.48, .96)
    garden(p.kind, 'palaceUrn', '入口大理石花盆', p.entryX, p.entryZ, .12, 1.85, .39, .72)
    garden(p.kind, 'palaceRoses', '金边玫瑰花坛', p.outerX, p.frontZ, -.02, 5.1, .12, 1.08)

    const furniture = [
      ['ldFiddleFig', '琴叶榕盆栽', 1, 1.32, 3.55],
      ['ldMonsteraPot', '龟背竹盆栽', 4, 1.2, 3.4],
      ['hcSucculentStand', '多肉花架', 7, 1.15, 3.25],
    ].map(([id, name, x, y, span], i) => {
      const placed = { id, x, z: 7, turn: 0, uid: i + 1 }
      catalogue.push({ kind: v.kind, id, name, placed, span, y, azimuth: .31, elevation: .58 })
      return placed
    })
    let house
    window.drawGarden = (shot, hour, facing) => {
      if (house?.layout.kind !== shot.kind) {
        house?.dispose()
        house = new HouseInteriorScene(host, shot.kind, 0, {
          rooms: {}, doors: {}, furniture: shot.kind === v.kind ? furniture : [],
        })
        // Use the static parts of prepare() only. Do not create the robot or advance frame().
        house.rebuildShell()
        for (const item of house.interior.furniture) house.mountPlacedFurniture(item)
        house.probe = skylight(r)
        house.scene.environment = house.probe.texture
        house.applyCutaway()
      }
      const day = estateDayAt({ second: hour * 3600, sunrise: 21600, sunset: 64800, dayKey: '2026-12-23' })
      house.night = day.night
      house.rain = 0
      // Updates grounds.setGardenNight and the same pottedLight materials mounted by the scene.
      house.updateLighting(day)
      const { camera, scene } = house
      const { span, elevation } = shot
      const azimuth = shot.azimuth + (shot.placed ? 0 : facing * Math.PI / 2)
      let target = shot.target
      if (shot.placed) {
        const entry = house.placedEntries.get(shot.placed.uid)
        entry.placed.turn = facing
        house.positionPlacedEntry(entry)
        house.shadowDirty = true
        const { x, z } = entry.model.root.position
        target = [x, shot.y, z]
      }
      const [x, y, z] = target
      camera.left = camera.bottom = -span / 2
      camera.right = camera.top = span / 2
      const arm = 92 * Math.cos(elevation)
      camera.position.set(x + arm * Math.sin(azimuth), y + 92 * Math.sin(elevation), z + arm * Math.cos(azimuth))
      camera.lookAt(x, y, z)
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()
      r.setRenderTarget(null)
      r.setViewport(0, 0, size, size)
      r.setScissorTest(false)
      scene.background = house.bgColor
      if (house.shadowDirty || !house.sunLight.shadow.map) {
        house.sunLight.shadow.needsUpdate = true
        const lampShadow = house.lighting.light.shadow
        lampShadow.needsUpdate = !lampShadow.map
        r.shadowMap.needsUpdate = true
        house.shadowDirty = false
      }
      r.render(scene, camera)
      house.atmosphere.draw(r, day.twilight, day.night, 0)
      const png = r.domElement.toDataURL()
      if (gl.isContextLost()) throw new Error('Garden capture lost its WebGL context')
      return { target, azimuth, night: day.night, png }
    }
    return { shots: catalogue, backend }
  }, { size, tier })
  console.log(backend)
  if (d3d11 && !/Direct3D11|D3D11/i.test(backend)) throw new Error('D3D11 unavailable for garden capture')
  for (const id of selected) {
    if (!shots.some(s => s.id === id)) throw new Error('Unknown garden subject: ' + id)
  }
  await mkdir(folder, { recursive: true })
  const images = []
  for (const kind of new Set(shots.map(s => s.kind))) {
    const group = shots.filter(s => s.kind === kind && (!selected.length || selected.includes(s.id)))
    for (const hour of hours) for (const shot of group) for (const facing of turns) {
      const { png, target, azimuth, night } = await page.evaluate(args => window.drawGarden(...args), [shot, hour, facing])
      if (renderError) throw new Error(renderError)
      const bytes = Buffer.from(png.split(',')[1], 'base64')
      const path = folder + '/' + shot.id + '-' + (facing * 90) + '-' + hour + '.png'
      await writeFile(path, bytes)
      const pose = shot.placed ? { placed: { ...shot.placed, turn: facing } } : {}
      images.push({ ...shot, ...pose, target, azimuth, facing, hour, night, path, sha256: createHash('sha256').update(bytes).digest('hex') })
      console.log(shot.id, hour)
    }
  }
  await writeFile('docs/art-reviews/2026-12-23-decoration-lights-' + tag + '.json',
    JSON.stringify({
      note: '证据图仅本地保存', tag, tier, size, hours, turns, selected,
      command: ['node', 'scripts/capture-garden-lights.mjs', tag, ...process.argv.slice(3)].join(' '),
      scene: 'Chrome / HouseInteriorScene，高画质，固定晴天，日出 6 时、日落 18 时。',
      backend,
      limits: '审图专用正交近景，方位和仰角以弧度记录。默认装修，普通别墅客厅放置三件绿植，无其他家具。跳过机器人、粒子、时钟过渡和界面。未验证浏览器完整游戏运行。',
      images,
    }, null, 2) + '\n')
} finally {
  try { await browser?.close() } finally { await server.close() }
}
