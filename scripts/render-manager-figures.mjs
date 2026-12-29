// node scripts/render-manager-figures.mjs <role>-<female|male>[,...] [--views front,back] [--out <dir>]
// node scripts/render-manager-figures.mjs --lineup <role>-<gender>,...
// Render manager minifigures from src/harbor/figures/ on an offscreen canvas, whether or not the role
// appears in the town. PNGs go to assets/plot/reviews/manager-figures/ and stay local.
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { join, resolve } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const project = fileURLToPath(new URL('../', import.meta.url))
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')

const VIEWS = {
  'front-left': { title: '前侧（立绘角度）', yaw: -34, pitch: 10 },
  front: { title: '正面', yaw: 0, pitch: 6 },
  'front-right': { title: '另一前侧', yaw: 36, pitch: 10 },
  map: { title: '大地图俯角', yaw: -12, pitch: 42.8 },
  'rear-left': { title: '后侧', yaw: -145, pitch: 14 },
  back: { title: '背面', yaw: 180, pitch: 8 },
  walk: { title: '走路', yaw: -58, pitch: 8, stride: .02 },
  seated: { title: '坐姿', yaw: -34, pitch: 14, seated: true },
  rain: { title: '雨衣', yaw: -34, pitch: 10, rain: true },
  face: { title: '头部近景', yaw: -20, pitch: 6, close: true },
}
const sheetViews = ['front-left', 'front', 'front-right', 'map', 'rear-left', 'back', 'walk', 'seated']

const flags = {}
const ids = []
const args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
  const arg = args[i]
  if (arg === '--lineup') flags.lineup = true
  else if (arg === '--views' || arg === '--out') flags[arg.slice(2)] = args[++i]
  else if (arg.startsWith('--')) throw new Error('Unknown option ' + arg)
  else ids.push(...arg.split(','))
}
const output = resolve(project, flags.out ?? 'assets/plot/reviews/manager-figures')
const views = flags.views?.split(',') ?? sheetViews
for (const view of views) if (!VIEWS[view]) throw new Error('Unknown view ' + view)
if (!ids.length) throw new Error('Name at least one figure')
for (const id of ids) if (!/^\w+-(female|male)$/.test(id)) throw new Error('Expected <role>-<female|male>: ' + id)

const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { bake, citizen, hipHeight } from './src/harbor/citizens.ts'
      import { figure } from './src/harbor/figures/index.ts'
      import { seatFigure } from './src/harbor/figures/seated.ts'
      import { seatedKneeY } from './src/harbor/figures/manor-owner/outfit.ts'
      import { brickPlastic, Kit } from './src/harbor/bricks.ts'
      import { skylight } from './src/harbor/daylight.ts'
      globalThis.studio = (${studio.toString()})(
        T, { bake, citizen, hipHeight, figure, seatFigure, seatedKneeY, brickPlastic, Kit, skylight })
    `,
  },
  bundle: true,
  write: false,
  format: 'iife',
  define: { 'import.meta.env': '{}' },
  logLevel: 'error',
})

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ offline: true })
  page.on('pageerror', error => console.error(error))
  await page.addScriptTag({ content: bundle.outputFiles[0].text })
  await mkdir(output, { recursive: true })
  const shoot = (list, spec) => page.evaluate(([l, s]) => globalThis.studio(l, s), [list, spec])
  if (flags.lineup) {
    for (const [name, spec] of [['lineup', { yaw: -20, pitch: 8 }], ['lineup-back', { yaw: 160, pitch: 12 }]])
      await save(name, await shoot(ids, spec))
  } else for (const id of ids) {
    const tiles = []
    for (const view of views)
      tiles.push({ title: VIEWS[view].title, buffer: await save(id + '-' + view, await shoot([id], VIEWS[view])) })
    if (!flags.views) await sheet(page, id, tiles)
  }
} finally {
  await browser.close()
}

async function save(name, dataUrl) {
  const buffer = Buffer.from(dataUrl.split(',')[1], 'base64')
  const file = join(output, name + '.png')
  await writeFile(file, buffer)
  console.log(file)
  return buffer
}

async function sheet(page, id, tiles) {
  const w = 480, h = 600, gap = 12, cols = 4
  const width = cols * w + (cols + 1) * gap
  const height = Math.ceil(tiles.length / cols) * (h + gap) + gap
  const place = i => ({ left: gap + (i % cols) * (w + gap), top: gap + Math.floor(i / cols) * (h + gap) })
  // Chrome draws the Chinese captions. sharp lays them over the images.
  const labels = await page.evaluate(([titles, spots, width, height]) => {
    const canvas = document.createElement('canvas')
    Object.assign(canvas, { width, height })
    const ctx = canvas.getContext('2d')
    ctx.font = '600 24px "Microsoft YaHei", "Noto Sans SC", sans-serif'
    ctx.fillStyle = '#22364a'
    titles.forEach((title, i) => ctx.fillText(title, spots[i].left + 16, spots[i].top + 36))
    return canvas.toDataURL('image/png')
  }, [tiles.map(tile => tile.title), tiles.map((_, i) => place(i)), width, height])
  const layers = await Promise.all(tiles.map(async (tile, i) => ({
    input: await sharp(tile.buffer).resize(w, h).png().toBuffer(), ...place(i),
  })))
  layers.push({ input: Buffer.from(labels.split(',')[1], 'base64'), left: 0, top: 0 })
  const file = join(output, id + '-overview.png')
  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).composite(layers).png().toFile(file)
  console.log(file)
}

function studio(T, { bake, citizen, hipHeight, figure, seatFigure, seatedKneeY, brickPlastic, Kit, skylight }) {
  const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const environment = skylight(renderer).texture
  const material = brickPlastic(true)

  // The body and head hang from the hips on the map, so the seated pose only turns the legs.
  function seated(role, female) {
    const group = new T.Group()
    const thigh = new T.Matrix4().makeTranslation(0, hipHeight, 0)
      .multiply(new T.Matrix4().makeRotationX(-Math.PI / 2)).multiply(new T.Matrix4().makeTranslation(0, -hipHeight, 0))
    const shin = new T.Matrix4().makeTranslation(0, hipHeight - seatedKneeY, hipHeight - seatedKneeY)
    for (const part of seatFigure(figure(role, female).parts)) {
      const mesh = new T.Mesh(bake([part]), material)
      mesh.castShadow = mesh.receiveShadow = true
      if (part.bone === 4 || part.bone === 5) mesh.applyMatrix4(thigh)
      else if (part.bone > 5) mesh.applyMatrix4(shin)
      group.add(mesh)
    }
    const seat = new Kit()
    seat.box(0, 0, -.18, 1.5, .6, 1.05, 0xc9a777)
    group.add(seat.build())
    return group
  }

  return function render(list, { yaw, pitch, stride, rain = false, seated: sits, close }) {
    // Four units fill the height, and neighbours stand 2.35 units apart.
    const row = list.length > 1, height = row ? 900 : 1200, width = row ? 540 * list.length : 960
    renderer.setSize(width, height, false)
    const scene = new T.Scene()
    scene.background = new T.Color(0xe6f0f6)
    scene.environment = environment
    scene.environmentIntensity = .68
    const turn = yaw * Math.PI / 180, tilt = pitch * Math.PI / 180
    list.forEach((id, i) => {
      const [role, gender] = id.split('-')
      let model
      if (sits) model = seated(role, gender === 'female')
      else {
        const rigged = citizen(role, gender)
        rigged.pose(0, stride ?? 0, stride === undefined ? 0 : 1, rain)
        model = rigged.group
      }
      // Each figure keeps the same angle to the camera along the row.
      const offset = (i - (list.length - 1) / 2) * 2.35
      model.position.set(offset * Math.cos(turn), 0, -offset * Math.sin(turn))
      scene.add(model)
    })
    const floor = new T.Mesh(new T.CircleGeometry(60, 48), new T.MeshStandardMaterial({ color: 0xd9e4e4, roughness: 1 }))
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)
    const right = new T.Vector3(Math.cos(turn), 0, -Math.sin(turn))
    const toward = new T.Vector3(Math.sin(turn), 0, Math.cos(turn))
    const key = new T.DirectionalLight(0xfff1d3, 2.7)
    key.position.copy(toward).multiplyScalar(9).addScaledVector(right, -7).setY(12)
    key.castShadow = true
    key.shadow.mapSize.set(4096, 4096)
    const reach = Math.max(4, list.length * 1.5)
    Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 })
    Object.assign(key.shadow, { radius: 2.2, normalBias: .02, bias: -.0002 })
    const rim = new T.DirectionalLight(0xb8ddff, .52)
    rim.position.copy(toward).multiplyScalar(-9).addScaledVector(right, 8).setY(7)
    scene.add(new T.HemisphereLight(0xfffdf9, 0xa9b7de, 1.03), key, rim)

    const h = close ? .95 : 2, y = close ? 2.5 : 1.62
    const camera = new T.OrthographicCamera(-h * width / height, h * width / height, h, -h, .1, 100)
    camera.position.set(0, y, 0).add(new T.Vector3(
      Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt)).multiplyScalar(40))
    camera.lookAt(0, y, 0)
    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  }
}
