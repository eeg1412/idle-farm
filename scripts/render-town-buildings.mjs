// node scripts/render-town-buildings.mjs <id>[,<id>...] [--views front-right,night] [--out <dir>]
// node scripts/render-town-buildings.mjs --measure [<id>,...]
// node scripts/render-town-buildings.mjs --lineup <id>,<id>,...
// Render town buildings from src/harbor/buildings.ts on an offscreen canvas, whether or not they
// have an address in the town. PNGs go to assets/plot/reviews/town-buildings/ and stay local.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const project = fileURLToPath(new URL('../', import.meta.url))
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')

const VIEWS = {
  'front-right': { title: '前右 3/4', yaw: 34, pitch: 26 },
  'front-left': { title: '前左 3/4', yaw: -36, pitch: 26 },
  front: { title: '正面', yaw: 0, pitch: 9 },
  map: { title: '大地图视角', yaw: 9.5, pitch: 42.8 },
  'rear-left': { title: '后左 3/4', yaw: -145, pitch: 28 },
  'door-open': { title: '开门', yaw: 14, pitch: 14, door: 1 },
  night: { title: '夜景', yaw: 34, pitch: 26, night: 1 },
}
const sheetViews = ['front-right', 'front-left', 'map', 'front', 'rear-left', 'night']

const flags = {}
const ids = []
const args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
  const arg = args[i]
  if (arg === '--measure' || arg === '--lineup') flags[arg.slice(2)] = true
  else if (arg === '--views' || arg === '--out') flags[arg.slice(2)] = args[++i]
  else if (arg.startsWith('--')) throw new Error('Unknown option ' + arg)
  else ids.push(...arg.split(','))
}
const output = resolve(project, flags.out ?? 'assets/plot/reviews/town-buildings')
const views = flags.views?.split(',') ?? sheetViews
for (const view of views) if (!VIEWS[view]) throw new Error('Unknown view ' + view)
if (!ids.length && !flags.measure) throw new Error('Name at least one building')

const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { building } from './src/harbor/buildings.ts'
      import { addresses } from './src/harbor/addresses.ts'
      import { Kit } from './src/harbor/bricks.ts'
      import { skylight } from './src/harbor/daylight.ts'
      globalThis.studio = (${studio.toString()})(T, building, addresses, Kit, skylight)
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
const missing = new Set()
try {
  const page = await browser.newPage()
  page.on('pageerror', error => console.error(error))
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) console.error(message.text())
  })
  // Serve public/ to the plaque loader without a development server.
  await page.route('**/*', async route => {
    const path = decodeURIComponent(new URL(route.request().url()).pathname)
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html>' })
    try {
      const body = await readFile(join(project, 'public', path))
      const type = { '.webp': 'image/webp', '.png': 'image/png' }[extname(path)]
      return route.fulfill({ contentType: type ?? 'application/octet-stream', body })
    } catch {
      if (path !== '/favicon.ico') missing.add(path)
      return route.fulfill({ status: 404, body: '' })
    }
  })
  await page.goto('http://town.local/')
  await page.addScriptTag({ content: bundle.outputFiles[0].text })

  if (flags.measure) {
    console.table(await page.evaluate(list => globalThis.studio.measure(list), ids))
  } else {
    await mkdir(output, { recursive: true })
    if (flags.lineup) {
      for (const [name, spec] of [['lineup', { yaw: 0, pitch: 12 }], ['lineup-map', { yaw: 9.5, pitch: 42.8 }]]) {
        await save(name, await page.evaluate(([list, view]) => globalThis.studio.render(list, view), [ids, spec]))
      }
    } else for (const id of ids) {
      const tiles = []
      for (const view of views) {
        const image = await page.evaluate(([list, spec]) => globalThis.studio.render(list, spec), [[id], VIEWS[view]])
        tiles.push({ title: VIEWS[view].title, buffer: await save(id + '-' + view, image) })
      }
      if (!flags.views) await sheet(page, id, tiles)
    }
  }
} finally {
  await browser.close()
}
for (const path of missing) console.warn('Missing image: public' + path)

async function save(name, dataUrl) {
  let buffer = Buffer.from(dataUrl.split(',')[1], 'base64')
  // A row of buildings is far wider than the canvas is tall.
  if (flags.lineup) buffer = await sharp(buffer).trim({ threshold: 4 }).png().toBuffer()
  const file = join(output, name + '.png')
  await writeFile(file, buffer)
  console.log(file)
  return buffer
}

async function sheet(page, id, tiles) {
  const w = 800, h = 600, gap = 16, cols = 3
  const width = cols * w + (cols + 1) * gap
  const height = Math.ceil(tiles.length / cols) * (h + gap) + gap
  const place = i => ({ left: gap + (i % cols) * (w + gap), top: gap + Math.floor(i / cols) * (h + gap) })
  // Chrome draws the Chinese captions. sharp lays them over the images.
  const labels = await page.evaluate(([titles, spots, width, height]) => {
    const canvas = document.createElement('canvas')
    Object.assign(canvas, { width, height })
    const ctx = canvas.getContext('2d')
    ctx.font = '600 26px "Microsoft YaHei", "Noto Sans SC", sans-serif'
    ctx.fillStyle = '#22364a'
    titles.forEach((title, i) => ctx.fillText(title, spots[i].left + 20, spots[i].top + 40))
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

function studio(T, building, addresses, Kit, skylight) {
  const width = 1600, height = 1200
  let renderer, environment
  function setup() {
    renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
    renderer.setSize(width, height, false)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    environment = skylight(renderer).texture
  }

  // Every solid instance in world space. Shader quads such as lamp halos have no solid extent.
  function eachBox(root, visit) {
    const matrix = new T.Matrix4(), box = new T.Box3()
    root.updateMatrixWorld(true)
    root.traverseVisible(node => {
      if (!node.isInstancedMesh || node.material.isShaderMaterial || node.userData.cropFade !== undefined) return
      if (!node.geometry.boundingBox) node.geometry.computeBoundingBox()
      for (let i = 0; i < node.count; i++) {
        node.getMatrixAt(i, matrix)
        visit(box.copy(node.geometry.boundingBox).applyMatrix4(matrix.premultiply(node.matrixWorld)))
      }
    })
  }

  function create(id) {
    const model = building(id)
    // The lid is a separate piece that the map attaches to its roof signal.
    model.hatch.lid.position.copy(model.hatch.origin)
    model.hatch.lid.rotation.x = model.hatch.pitch
    model.root.add(model.hatch.lid)
    return model
  }

  function measure(list) {
    return (list.length ? list : addresses.map(([id]) => id)).map(id => {
      const { root, roof, hatch, sweep } = create(id)
      const box = new T.Box3()
      let parts = 0
      eachBox(root, b => { box.union(b); parts++ })
      sweep(() => eachBox(root, b => box.union(b)))
      const f = v => +v.toFixed(2)
      return {
        id, x0: f(box.min.x), x1: f(box.max.x), z0: f(box.min.z), z1: f(box.max.z), top: f(box.max.y),
        width: f(box.max.x - box.min.x), depth: f(box.max.z - box.min.z), roof: f(roof.y),
        hatch: hatch.origin.toArray().map(f).join('/'), parts,
      }
    })
  }

  function ground(models, halfWidth) {
    const taken = new Set()
    for (const { root } of models) eachBox(root, b => {
      if (b.min.y > .25) return
      for (let x = Math.floor(b.min.x) - 1; x <= b.max.x + 1; x++) for (let z = Math.floor(b.min.z) - 1; z <= b.max.z + 1; z++) {
        const u = x + .5, v = z + .5
        if (b.max.x > u - .32 && b.min.x < u + .32 && b.max.z > v - .32 && b.min.z < v + .32) taken.add(u + ',' + v)
      }
    })
    const k = new Kit()
    const pearl = [0xe2d7c6, 0xeadfcc, 0xe6d9c2, 0xede2ce], grass = [0x89c84a, 0x94ce48, 0x83c349, 0x95cc4d]
    for (let x = -halfWidth + 1; x < halfWidth; x += 2) for (let z = -9; z < 11; z += 2) {
      const paved = models.some(({ root }) => Math.abs(x - root.position.x) < 2 || z > 4 && Math.abs(x - root.position.x) < 8)
      const c = (paved ? pearl : grass)[Math.abs(Math.floor(x * 4.71 + z * 8.54 + x * z * .36)) % 4]
      k.flat(x, -.14, z, 1.974, .14, 1.974, c)
      for (const dx of [-.5, .5]) for (const dz of [-.5, .5])
        if (!taken.has((x + dx) + ',' + (z + dz))) k.stud(x + dx, 0, z + dz, c)
    }
    k.flat(0, -.7, 1, halfWidth * 2, .56, 20, 0xc9bfae)
    return k.build()
  }

  async function render(list, { yaw, pitch, night = 0, door = 0, time = 1.7 }) {
    if (!renderer) setup()
    const scene = new T.Scene()
    scene.background = new T.Color(night ? 0x1a2a4c : 0xe6f0f6)
    scene.environment = environment
    scene.environmentIntensity = night ? .16 : .68
    const pitchWidth = 20
    const models = list.map((id, i) => {
      const model = create(id)
      model.root.position.x = (i - (list.length - 1) / 2) * pitchWidth
      model.root.updateMatrixWorld(true)
      model.tick(time, night, door, 0)
      scene.add(model.root)
      return model
    })
    const halfWidth = list.length * pitchWidth / 2
    scene.add(ground(models, halfWidth))
    const turn = yaw * Math.PI / 180, tilt = pitch * Math.PI / 180
    const key = new T.DirectionalLight(night ? 0xa8beff : 0xfff1d3, night ? .5 : 2.7)
    const rim = new T.DirectionalLight(0xb8ddff, night ? .15 : .52)
    const side = Math.abs(yaw) > 90 ? -1 : 1
    key.position.set((yaw < 0 ? -1 : 1) * 16, 28, 20 * side)
    rim.position.set((yaw < 0 ? 1 : -1) * 18, 14, -18 * side)
    key.castShadow = true
    key.shadow.mapSize.set(4096, 4096)
    const reach = Math.max(17, halfWidth + 4)
    Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 90 })
    Object.assign(key.shadow, { radius: 2.2, normalBias: .02, bias: -.0002 })
    scene.add(new T.HemisphereLight(night ? 0x8b9de4 : 0xfffdf9, night ? 0x39456b : 0xa9b7de, night ? .55 : 1.03), key, rim)
    // The map lights plaques in its own pass. Point lights stand in for it here.
    if (night) for (const { plaqueLights } of models) for (const p of plaqueLights ?? []) {
      const lamp = new T.PointLight(0xffbc58, 9, 7)
      lamp.position.copy(p).add(new T.Vector3(0, 0, .5))
      scene.add(lamp)
    }

    // Plaque images arrive after the model.
    const pictures = []
    for (const { root } of models) root.traverse(n => { if (n.isMesh && n.material.alphaTest === .36) pictures.push(n.material) })
    for (let i = 0; i < 40 && pictures.some(m => !m.visible); i++) await new Promise(done => setTimeout(done, 50))

    // Fit the whole model, with the same margin in each view.
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, .1, 300)
    const dir = new T.Vector3(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt))
    camera.position.copy(dir).multiplyScalar(120)
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld(true)
    const span = new T.Box3(), corner = new T.Vector3()
    for (const { root } of models) eachBox(root, b => {
      for (let i = 0; i < 8; i++) span.expandByPoint(corner.set(
        i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z,
      ).applyMatrix4(camera.matrixWorldInverse))
    })
    const size = span.getSize(new T.Vector3()), mid = span.getCenter(new T.Vector3())
    const h = Math.max(size.y, size.x * height / width) * .57
    Object.assign(camera, { left: mid.x - h * width / height, right: mid.x + h * width / height, top: mid.y + h, bottom: mid.y - h })
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
    const image = renderer.domElement.toDataURL('image/png')
    scene.traverse(node => { if (node.isInstancedMesh) node.dispose() })
    key.shadow.map?.dispose()
    return image
  }

  return { measure, render }
}
