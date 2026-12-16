import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { realpathSync } from 'node:fs'
import { createServer } from 'vite'
import data from '../src/content/game-data.json' with { type: 'json' }
import { minMiningAnimationMs, miningTravelMs } from '../src/harbor/mining-timing.ts'

let server, lineModel, tickLine, TextureLoader, originalLoad
const originalDocument = Object.getOwnPropertyDescriptor(globalThis, 'document')
before(async () => {
  server = await createServer({
    // Use the real path as root: a drive letter that differs only in case would otherwise give the
    // test and the harbor modules two separate three instances.
    root: realpathSync.native(process.cwd()),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  globalThis.document = { baseURI: 'http://localhost/' }
  // Patch the three instance the harbor modules load through Vite.
  const three = await server.ssrLoadModule('three')
  const { Texture } = three
  TextureLoader = three.TextureLoader
  originalLoad = TextureLoader.prototype.load
  TextureLoader.prototype.load = url => {
    const texture = new Texture()
    texture.name = new URL(url, document.baseURI).pathname.split('/').at(-1)
    return texture
  }
  lineModel = (await server.ssrLoadModule('/src/harbor/lines.ts')).lineModel
  tickLine = (await server.ssrLoadModule('/src/harbor/production.ts')).tickLine
})
after(async () => {
  if (TextureLoader) TextureLoader.prototype.load = originalLoad
  if (originalDocument) Object.defineProperty(globalThis, 'document', originalDocument)
  else delete globalThis.document
  await server?.close()
})

function fixture(t, id, duration = data.items[id].durationMs) {
  const { kind, output, inputs } = data.items[id]
  const model = lineModel(kind, id)
  t.after(() => model.dispose())
  const batch = { id, start: 1000, end: 1000 + duration, amount: output, inputs }
  const icons = model.root.getObjectsByProperty('isSprite', true)
  function tick(ms, running = true) {
    tickLine(model, ms / 1000, batch.start + ms, { recipe: id, batch: running ? batch : null })
    return icons.filter(icon => icon.visible && icon.material.opacity > 0)
  }
  return { model, icons, tick, duration }
}

for (const id of ['C01', 'L01', 'F01']) {
  test(`${id} stays fixed in its bin through production and idle`, t => {
    const { tick, duration } = fixture(t, id)
    function pose(ms, running) {
      const icons = tick(ms, running)
      assert.deepEqual(icons.map(icon => icon.material.map.name), [id + '.webp'])
      const [icon] = icons
      icon.updateWorldMatrix(true, false)
      return [...icon.matrixWorld.elements, ...icon.center.toArray(), icon.material.opacity]
    }
    const start = pose(0, false)
    for (let i = 0; i <= 20; i++) assert.deepEqual(pose(duration * i / 20, true), start)
    assert.deepEqual(pose(duration + 100, false), start)
  })
}

for (const duration of [data.items.M01.durationMs, 800]) {
  test(`M01 fades into a lit tunnel and returns with fixed cargo in ${duration} ms`, t => {
    const { model, icons, tick } = fixture(t, 'M01', duration)
    const cargo = icons.find(icon => icon.material.map.name === 'M01.webp')
    const cart = cargo.parent
    const body = cart.children.find(mesh => mesh.userData.motionFade !== undefined)
    const fire = model.root.children.find(mesh => mesh.isInstancedMesh && mesh.material.isShaderMaterial)
    const travel = miningTravelMs * Math.min(1, duration / minMiningAnimationMs)
    assert.deepEqual(tick(0), [])
    const stop = cart.position.z
    assert.equal(body.userData.motionFade, 1)
    assert.equal(fire.visible, false)
    assert.deepEqual(tick(travel * .67), [])
    assert.ok(cart.position.z < stop)
    assert.ok(body.userData.motionFade > 0 && body.userData.motionFade < 1)
    assert.deepEqual(tick(duration / 2), [])
    assert.equal(body.visible, false)
    assert.equal(fire.visible, true)
    const offset = cargo.position.clone()
    let z = cart.position.z
    for (const remaining of [.67, .4, .2, 0]) {
      const [loaded] = tick(duration - travel * remaining)
      assert.equal(loaded, cargo)
      assert.equal(cargo.parent, cart)
      assert.deepEqual(cargo.position, offset)
      assert.ok(cart.position.z > z)
      assert.equal(cargo.material.opacity, body.userData.motionFade)
      z = cart.position.z
    }
    assert.ok(Math.abs(z - stop) < 1e-6)
    assert.equal(cargo.material.opacity, 1)
    assert.equal(fire.visible, false)
    assert.deepEqual(tick(duration + 1, false), [])
  })
}

for (const id of ['I01', 'P02']) {
  test(`${id} carries paid inputs, runs between deliveries and drains only settled output`, t => {
    const { model, tick, duration } = fixture(t, id)
    // Track the row of slats independently of icons, shadows and end pieces.
    const chain = model.root.children.find(group => group.userData.motion &&
      group.children.some(mesh => mesh.isInstancedMesh && mesh.count > 1))
    assert.ok(chain)
    const seen = new Set()
    let previousX, phase
    for (let ms = 0; ms <= duration; ms += 100) {
      const visible = tick(ms)
      for (const icon of visible) {
        seen.add(icon.material.map.name)
        assert.ok(icon.position.x < 0)
      }
      if (ms === 700) previousX = visible[0].position.x
      if (ms === 800) assert.ok(visible[0].position.x > previousX)
      if (ms === duration / 2 - 100) phase = chain.position.x
      if (ms === duration / 2) assert.notEqual(chain.position.x, phase)
    }
    assert.deepEqual(seen, new Set(Object.keys(data.items[id].inputs).map(key => key + '.webp')))
    function delivered(ms) {
      const visible = tick(duration + ms, false)
      assert.deepEqual(visible.map(icon => icon.material.map.name), [id + '.webp'])
      assert.ok(visible[0].position.x > 0)
      return visible[0].position.x
    }
    const first = delivered(700)
    phase = chain.position.x
    assert.ok(delivered(800) > first)
    assert.notEqual(chain.position.x, phase)
    assert.deepEqual(tick(duration * 2 + 1000, false), [])
    phase = chain.position.x
    assert.deepEqual(tick(duration * 2 + 1200, false), [])
    assert.equal(chain.position.x, phase)
  })
}

test('cancelling an unfinished batch does not send goods to the outlet', t => {
  const { tick, duration } = fixture(t, 'P02')
  assert.ok(tick(700).length)
  assert.deepEqual(tick(800, false), [])
  assert.deepEqual(tick(duration + 700, false), [])
})

test('a recycled machine forgets the previous plot’s deliveries', t => {
  const { model, icons, tick, duration } = fixture(t, 'I01')
  tick(0)
  assert.ok(tick(duration + 700, false).length)
  model.reset()
  assert.ok(icons.every(icon => !icon.visible))
  assert.deepEqual(tick(duration + 800, false), [])
})
