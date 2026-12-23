import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { runStartup } from '../src/harbor/startup.ts'

function replaceGlobal(t, name, value) {
  const old = Object.getOwnPropertyDescriptor(globalThis, name)
  Object.defineProperty(globalThis, name, { configurable: true, value })
  t.after(() => {
    if (old) Object.defineProperty(globalThis, name, old)
    else delete globalThis[name]
  })
}

test('startup batches cheap steps and lets a queued task run before resuming over budget', async t => {
  let elapsed = 0
  replaceGlobal(t, 'performance', { now: () => elapsed })
  replaceGlobal(t, 'scheduler', undefined)
  const order = []
  setTimeout(() => order.push('input'), 0)
  function* steps() {
    order.push('first')
    yield
    order.push('second')
    elapsed += 20
    yield
    order.push('last')
    return 42
  }
  const done = runStartup(steps())
  assert.deepEqual(order, ['first', 'second'])
  assert.equal(await done, 42)
  assert.deepEqual(order, ['first', 'second', 'input', 'last'])
})

test('startup pauses both at entry and between steps while hidden, without replay', async t => {
  const page = Object.assign(new EventTarget(), { hidden: true })
  replaceGlobal(t, 'document', page)
  let count = 0
  function* steps() {
    count++
    page.hidden = true
    yield
    return ++count
  }
  const done = runStartup(steps())
  assert.equal(count, 0)
  page.hidden = false
  page.dispatchEvent(new Event('visibilitychange'))
  await Promise.resolve()
  assert.equal(count, 1)
  page.hidden = false
  page.dispatchEvent(new Event('visibilitychange'))
  assert.equal(await done, 2)
})

test('the real harbor loader builds each site before attachment and can retry an attachment error', async t => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  // Inert images keep the real plaque models without starting browser downloads.
  replaceGlobal(t, 'document', {
    baseURI: 'http://localhost/',
    createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
  })
  const { Harbor, addresses } = await server.ssrLoadModule('/src/harbor/scene.ts')
  const { harborFactory } = await server.ssrLoadModule('/src/harbor/interface.ts')
  const failed = new Error('renderer unavailable')
  let time = 0, turn = 0, attempts = 0
  const buildingTurns = []
  // Observe only the first pass up to the GPU boundary. Exclude the
  // setImmediate waits and Vite module loading from the CPU spans.
  let resumed, total = 0, longest = 0, slices = 0
  function recordSlice() {
    const elapsed = performance.now() - resumed
    total += elapsed
    longest = Math.max(longest, elapsed)
    slices++
  }
  replaceGlobal(t, 'scheduler', {
    async yield() {
      turn++
      if (attempts) return
      recordSlice()
      await new Promise(resolve => setImmediate(resolve))
      resumed = performance.now()
    },
  })
  const create = Harbor.prototype.createBuilding
  t.mock.method(Harbor.prototype, 'createBuilding', function(site) {
    buildingTurns.push(turn)
    return create.call(this, site)
  })
  // Stop at the WebGL boundary only. Terrain, people and buildings are real.
  t.mock.method(Harbor.prototype, 'attachRenderer', function() {
    if (!attempts) recordSlice()
    assert.ok(this.land.root.children.length)
    assert.ok(this.land.lights.length)
    assert.equal(this.crew.staff.length, addresses.length)
    assert.deepEqual(this.buildings.map(b => [b.id, b.x, b.z]), addresses)
    if (attempts) {
      assert.equal(new Set(buildingTurns).size, addresses.length)
      assert.ok(turn > buildingTurns.at(-1))
    }
    buildingTurns.length = 0
    if (++attempts === 1) throw failed
  })
  resumed = performance.now()
  await assert.rejects(harborFactory({}), error => error === failed)
  t.diagnostic(`Node harbor CPU build, excluding WebGL: ${total.toFixed(2)} ms over ${slices} slices (${turn} yields), longest ${longest.toFixed(2)} ms`)
  // Force every checkpoint to exceed its budget for deterministic assertions.
  replaceGlobal(t, 'performance', { now: () => time += 20 })
  const mount = await harborFactory({})
  assert.equal(typeof mount, 'function')
  assert.equal(typeof mount.releaseBackgroundResources, 'function')
  assert.equal(attempts, 2)
})
