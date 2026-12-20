import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { realpathSync } from 'node:fs'
import { createServer } from 'vite'
import data from '../src/content/game-data.json' with { type: 'json' }
import { minMiningAnimationMs, miningTravelMs } from '../src/harbor/mining-timing.ts'

let server, lineModel, tickLine, lightLines, TextureLoader, originalLoad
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
    texture.userData.path = new URL(url, document.baseURI).pathname
    texture.name = texture.userData.path.split('/').at(-1)
    return texture
  }
  lineModel = (await server.ssrLoadModule('/src/harbor/lines.ts')).lineModel
  tickLine = (await server.ssrLoadModule('/src/harbor/production.ts')).tickLine
  lightLines = (await server.ssrLoadModule('/src/harbor/line-light.ts')).lightLines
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

const signPositions = [
  ['C01', 1.5, 3], ['L01', 1.5, 3], ['F01', 1.5, 3],
  ['M01', -2.5, 1], ['I01', -.5, 2], ['P02', -.5, 2],
]

for (const [id, x, z] of signPositions) {
  const mine = id.startsWith('M')
  const mineSignY = 4.49 + 1.09
  test(`${id} paired sign lamps stay symmetric and follow daylight on unassigned, idle and running lines`, t => {
    t.after(() => lightLines(0))
    const empty = lineModel(data.items[id].kind, null)
    t.after(() => empty.dispose())
    const { model, tick, duration } = fixture(t, id)
    function checkLamps(ms, running, night) {
      tickLine(empty, ms / 1000, 1000 + ms, { recipe: null, batch: null })
      tick(ms, running)
      for (const { root } of [empty, model]) {
        const lamps = root.getObjectsByProperty('name', 'line-sign-lamp')
        assert.equal(lamps.length, 1)
        const [lamp] = lamps
        assert.ok(lamp.isInstancedMesh)
        assert.equal(lamp.parent, root)
        assert.equal(lamp.count, 2)
        lamp.updateMatrix()
        const [left, right] = [0, 1].map(index => {
          const matrix = lamp.matrix.clone()
          lamp.getMatrixAt(index, matrix)
          matrix.premultiply(lamp.matrix)
          const center = lamp.position.clone().setFromMatrixPosition(matrix)
          if (mine) {
            assert.ok(Math.abs(center.y - (mineSignY + 1)) < 1e-6)
            assert.ok(Math.abs(center.z - (z + .28)) < 1e-6)
            const forward = center.clone().set(0, 0, 1)
            assert.ok(forward.clone().transformDirection(matrix).distanceTo(forward) < 1e-6)
          }
          return center
        }).sort((a, b) => a.x - b.x)
        assert.ok(left.x < x && x < right.x)
        // Instance transforms store translations as Float32.
        assert.ok(Math.abs((left.x + right.x) / 2 - x) < 1e-6)
        assert.ok(Math.abs(left.y - right.y) < 1e-6)
        assert.ok(Math.abs(left.z - right.z) < 1e-6)
        if (night) {
          assert.equal(lamp.visible, true)
          assert.ok(lamp.material.emissiveIntensity > 0)
        } else assert.equal(lamp.material.emissiveIntensity, 0)
      }
    }
    lightLines(0)
    checkLamps(0, false, false)
    lightLines(1)
    checkLamps(0, false, true)
    checkLamps(duration / 4, true, true)
    lightLines(0)
    checkLamps(duration / 2, true, false)
    checkLamps(duration + 100, false, false)
  })

  test(`an unassigned ${data.items[id].kind} has no sign image`, t => {
    const model = lineModel(data.items[id].kind, null)
    t.after(() => model.dispose())
    tickLine(model, 0, 1000, { recipe: null, batch: null })
    assert.equal(model.root.getObjectByName('line-sign-icon'), undefined)
  })

  test(`${id} keeps its sign fixed through idle, production and shutdown`, t => {
    const { model, icons, tick, duration } = fixture(t, id)
    const signs = model.root.getObjectsByProperty('name', 'line-sign-icon')
    assert.equal(signs.length, 1)
    const [sign] = signs
    assert.ok(sign.isMesh)
    assert.equal(sign.position.x, x)
    assert.ok(Math.abs(sign.position.z - z) < .5)
    if (mine) {
      assert.ok(Math.abs(sign.position.y - mineSignY) < 1e-6)
      assert.ok(Math.abs(sign.position.z - (z + .2)) < 1e-6)
    }
    const upright = mine || id.startsWith('I') || id.startsWith('P')
    assert.ok(Math.abs(sign.rotation.x - (upright ? 0 : -.28)) < 1e-6)
    if (upright) {
      assert.ok(Math.abs(sign.rotation.y) < 1e-6)
      assert.ok(Math.abs(sign.rotation.z) < 1e-6)
    }
    const path = id.startsWith('L') ? '/ui-icons/livestock-' : '/wiki/icons/'
    assert.ok(sign.material.map.userData.path.endsWith(path + id + '.webp'))
    if (['C01', 'L01', 'F01'].includes(id)) assert.deepEqual(icons, [])

    function pose(ms, running) {
      tick(ms, running)
      assert.equal(sign.parent, model.root)
      assert.equal(sign.visible, true)
      assert.equal(sign.material.opacity, 1)
      sign.updateWorldMatrix(true, false)
      return [...sign.matrixWorld.elements, sign.material.map.userData.path]
    }
    const start = pose(0, false)
    for (let i = 0; i <= 20; i++) assert.deepEqual(pose(duration * i / 20, true), start)
    assert.deepEqual(pose(duration + 100, false), start)
  })
}

function mineWheel(model) {
  assert.equal(model.root.getObjectByName('mine-sparks'), undefined)
  const wheel = model.root.getObjectByName('mine-hoist-wheel')
  assert.ok(wheel)
  return wheel
}

test('mine hoist sits behind the entrance and the work lamp stays centered in front of the lintel', t => {
  for (const [recipe, preview] of [[null, false], ['M01', false], ['M01', true]]) {
    const model = lineModel(data.items.M01.kind, recipe, preview)
    t.after(() => model.dispose())
    assert.ok(Math.abs(mineWheel(model).position.z + .3) < 1e-6)
    const lamp = model.root.userData.workLamp.local
    assert.equal(lamp.x, 0)
    assert.ok(lamp.z > 2.5 && lamp.z < 3.5)
  }
})

test('an unassigned mine has no ore icons and its hoist stays still', t => {
  const model = lineModel(data.items.M01.kind, null)
  t.after(() => model.dispose())
  const wheel = mineWheel(model)
  tickLine(model, 0, 1000, { recipe: null, batch: null })
  const angle = wheel.rotation.z
  tickLine(model, 1, 2000, { recipe: null, batch: null })
  assert.equal(wheel.rotation.z, angle)
  assert.deepEqual(model.root.getObjectsByProperty('isSprite', true), [])
})

test('M01 hoist turns in one direction and resumes from its stopped angle', t => {
  const { model, tick } = fixture(t, 'M01')
  const wheel = mineWheel(model)
  function angle(ms, running) {
    tick(ms, running)
    return wheel.rotation.z
  }
  const idle = angle(0, false)
  assert.equal(angle(100, false), idle)
  // The first active frame anchors the running clock without counting idle time.
  assert.ok(Math.abs(angle(200, true) - idle) < 1e-6)
  const moving = angle(300, true)
  assert.ok(Math.abs(moving - idle) > 1e-6)
  const direction = Math.sign(moving - idle)
  const stopped = angle(400, true)
  assert.ok((stopped - moving) * direction > 1e-6)
  assert.equal(angle(500, false), stopped)
  assert.equal(angle(600, false), stopped)
  assert.ok(Math.abs(angle(700, true) - stopped) < 1e-6)
  assert.ok((angle(800, true) - stopped) * direction > 1e-6)
})

for (const duration of [data.items.M01.durationMs, 800]) {
  test(`M01 cart fades into the tunnel and returns loaded in ${duration} ms`, t => {
    const { model, icons, tick } = fixture(t, 'M01', duration)
    assert.deepEqual(icons.map(icon => icon.material.map.name), ['M01.webp'])
    const sign = model.root.getObjectByName('line-sign-icon')
    const fixed = sign.position.clone()
    function cartIcons(ms, running = true) {
      const visible = tick(ms, running)
      assert.equal(sign.parent, model.root)
      assert.deepEqual(sign.position, fixed)
      assert.equal(sign.visible, true)
      assert.equal(sign.material.opacity, 1)
      return visible
    }
    const [cargo] = icons
    const cart = cargo.parent
    assert.notEqual(cart, model.root)
    const body = cart.children.find(mesh => mesh.userData.motionFade !== undefined)
    const wheel = mineWheel(model)
    const travel = miningTravelMs * Math.min(1, duration / minMiningAnimationMs)
    const outbound = duration - travel
    assert.deepEqual(cartIcons(0), [])
    const startAngle = wheel.rotation.z
    const stop = cart.position.z
    assert.equal(body.userData.motionFade, 1)
    assert.deepEqual(cartIcons(travel * .67), [])
    assert.notEqual(wheel.rotation.z, startAngle)
    assert.ok(cart.position.z < stop)
    assert.ok(body.userData.motionFade > 0 && body.userData.motionFade < 1)
    assert.deepEqual(cartIcons(duration / 2), [])
    assert.equal(body.visible, false)
    assert.ok(Math.abs(cart.position.z + 1.46) < 1e-6)
    // The scaled trip can put the start of the return between game-clock milliseconds.
    assert.deepEqual(cartIcons(Math.ceil(outbound)), [])
    const offset = cargo.position.clone()
    let z = cart.position.z
    for (const remaining of [.67, .4, .2, 0]) {
      const [loaded] = cartIcons(duration - travel * remaining)
      assert.equal(loaded, cargo)
      assert.equal(cargo.parent, cart)
      assert.deepEqual(cargo.position, offset)
      assert.ok(cart.position.z > z)
      assert.equal(cargo.material.opacity, body.userData.motionFade)
      z = cart.position.z
    }
    assert.ok(Math.abs(z - stop) < 1e-6)
    assert.equal(cargo.material.opacity, 1)
    const endAngle = wheel.rotation.z
    assert.deepEqual(cartIcons(duration + 1, false), [])
    assert.equal(wheel.rotation.z, endAngle)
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
