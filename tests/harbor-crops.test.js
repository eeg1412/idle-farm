import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'
import { Group } from 'three'
import gameData from '../src/content/game-data.json' with { type: 'json' }
import harborCrops from '../src/content/harbor-crops.json' with { type: 'json' }

let server, Kit, cropBuilder, cropPhase
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  Kit = (await server.ssrLoadModule('/src/harbor/bricks.ts')).Kit
  cropBuilder = (await server.ssrLoadModule('/src/harbor/crops/catalog.ts')).cropBuilder
  cropPhase = (await server.ssrLoadModule('/src/harbor/crops/cycle.ts')).cropPhase
})
after(async () => { await server?.close() })

test('apple harvest keeps common pieces opaque and changes only the fade between frames', async () => {
  const { attachCrop } = await server.ssrLoadModule('/src/harbor/crops/transition.ts')
  const crop = attachCrop(new Group(), 5)
  assert.equal(crop.show({ from: 4, to: -2, mix: .25 }, true), true)
  const group = crop.bed.children[0]
  const trunk = group.children.find(mesh => mesh.userData.cropFade === undefined)
  const fruit = group.children.find(mesh => mesh.userData.cropFade === .75)
  assert.ok(trunk && fruit)
  assert.equal(crop.show({ from: 4, to: -2, mix: .75 }, true), false)
  assert.equal(crop.bed.children[0], group)
  assert.equal(trunk.userData.cropFade, undefined)
  assert.equal(fruit.userData.cropFade, .25)
  for (const [from, to] of [[2, 4], [-2, 4]]) {
    crop.show({ from, to, mix: .5 }, true)
    const parts = crop.bed.children[0].children
    assert.ok(parts.some(mesh => mesh.userData.cropFade === undefined))
    assert.ok(parts.some(mesh => mesh.userData.cropIncoming))
    assert.ok(parts.every(mesh => mesh.scale.y === 1))
  }
})

for (const level of [0, 3]) {
  test(`batched shoots rise from fixed roots without rebuilding buffers (level=${level})`, async () => {
    const { attachCrop } = await server.ssrLoadModule('/src/harbor/crops/transition.ts')
    const { Buffers } = await server.ssrLoadModule('/src/harbor/batches.ts')
    const detail = level >= 2
    const buffers = new Buffers(true)
    const fields = [attachCrop(new Group(), 1), attachCrop(new Group(), 1)]
    buffers.begin()
    for (const [index, crop] of fields.entries()) {
      crop.show({ from: 1, to: 2, mix: index ? .5 : .25 }, detail)
      crop.bed.updateMatrixWorld(true)
      for (const mesh of crop.bed.children[0].children) buffers.add(mesh, level)
    }
    buffers.finish()
    buffers.update()
    const runs = [...buffers.runs.values()]
    const incoming = runs.find(run => run.parts[0].source.userData.cropIncoming)
    const outgoing = runs.find(run => run.parts[0].source.userData.cropIncoming === false)
    assert.ok(incoming && outgoing)
    assert.ok(incoming.mesh.renderOrder > outgoing.mesh.renderOrder)
    assert.equal(incoming.mesh.material.depthWrite, true)
    assert.equal(outgoing.mesh.material.depthWrite, false)
    const [first, second] = incoming.parts
    const transforms = incoming.mesh.instanceMatrix.array
    const y = transforms[13]
    assert.equal(incoming.opacity.array[first.slot], .25)
    assert.equal(outgoing.opacity.array[0], .75)
    // The wind blows in the shader. Nothing updates the bed's world matrix.
    assert.equal(fields[0].show({ from: 1, to: 2, mix: .75 }, detail), false)
    buffers.update()
    assert.equal(incoming.opacity.array[first.slot], .75)
    assert.equal(incoming.opacity.array[second.slot], .5)
    assert.equal(outgoing.opacity.array[0], .25)
    assert.ok(transforms[13] > y)
    assert.equal(first.source.matrixWorld.elements[13], fields[0].bed.position.y)
    assert.equal(first.source.scale.x, 1)
    assert.equal(first.source.scale.z, 1)
    assert.equal(fields[0].show({ from: 1, to: 2, mix: 1 }, detail), false)
    assert.equal(first.source.scale.y, 1)
    assert.equal(fields[0].show({ from: 1, to: 2, mix: .5 }, !detail), true)
    assert.equal(fields[0].show({ from: 4, to: -1, mix: .5 }, !detail), true)
    assert.ok(fields[0].bed.children[0].children.every(mesh => mesh.scale.y === 1))
    buffers.begin()
    buffers.finish()
  })
}

const crops = Object.keys(gameData.items).filter(id => gameData.items[id].kind === 'C')

for (const detail of [false, true]) {
  test(`all crop stages have valid geometry and distinct mature models (detail=${detail})`, () => {
    assert.ok(crops.length >= 87)
    const mature = new Map()
    for (const id of crops) {
      const n = Number(id.slice(1))
      const build = cropBuilder(n)
      const retained = harborCrops[id].harvestMode === 'retainedPlant'
      const stages = retained ? [0, 1, 2, 4, -2] : [0, 1, 2, 4]
      let seedling
      for (const stage of stages) {
        const label = `${id} stage ${stage}`
        const kit = new Kit()
        build(kit, n, stage, detail)
        assert.ok(kit.parts.size, `${label} empty model`)
        const compare = stage === 4 || (retained && (stage === 1 || stage === -2))
        const parts = []
        for (const [key, instances] of kit.parts) {
          assert.ok(instances.length, `${label} empty part group`)
          // Kit.water and Kit.submerged prefix their part keys; the shape follows the prefix (as Kit.build reads it).
          const prefix = key.includes(':') ? key.slice(0, key.indexOf(':')) : null
          assert.ok(prefix === null || prefix === 'water' || prefix === 'submerged', `${label} unknown part prefix`)
          const shape = key.slice(key.indexOf(':') + 1)
          if (!['b', 't', 'stud', 'groundStud'].includes(shape)) {
            assert.ok(Number.isFinite(+shape) && +shape >= 0, `${label} invalid cylinder ratio`)
          }
          for (const { matrix } of instances) {
            assert.ok(matrix.elements.every(Number.isFinite), `${label} invalid transform`)
            assert.ok(matrix.determinant() > 0, `${label} degenerate part`)
            // Ignore paint, insertion order and floating-point noise.
            if (compare) parts.push([key, ...matrix.elements.map(x => Math.round(x * 10000))].join(','))
          }
        }
        if (!compare) continue
        const key = parts.sort().join('|')
        if (stage === 1) seedling = key
        if (stage === -2) assert.ok(key !== seedling, `${id} reverts to a seedling after harvest`)
        if (stage === 4) {
          assert.ok(!mature.has(key), `${id} duplicates ${mature.get(key)} at maturity`)
          mature.set(key, id)
        }
      }
    }
  })
}

const start = 11000
function phases(id, duration, offsets, planting) {
  const batch = { id, start, end: start + duration }
  return offsets.map(offset => cropPhase({ batch, planting }, start + offset))
}

const still = stage => ({ from: stage, to: stage, mix: 0 })
const apple = { id: 'C05', start, duration: 10000 }

test('wheat rises from the previous height on every growth boundary including short batches', async () => {
  const { attachCrop } = await server.ssrLoadModule('/src/harbor/crops/transition.ts')
  const crop = attachCrop(new Group(), 1)
  for (const [from, to] of [[0, 1], [1, 2], [2, 4], [0, 4]]) {
    crop.show({ from, to, mix: .25 }, true)
    const shoots = crop.bed.children[0].children.filter(mesh => mesh.userData.cropIncoming)
    assert.ok(shoots.length)
    const early = shoots[0].scale.y
    assert.ok(early > 0 && early < 1)
    crop.show({ from, to, mix: .75 }, true)
    assert.ok(shoots.every(mesh => mesh.scale.y > early && mesh.scale.y < 1))
  }
})

test('first planting grows across all three boundaries with a centred smoothstep', () => {
  for (const id of ['C01', 'C05']) {
    const offsets = [0, 1899, 2200, 2500, 2800, 3100, 5000, 5600, 7500, 8100]
    assert.deepEqual(phases(id, 10000, offsets, { id, start, duration: 10000 }), [
      still(0), still(0),
      { from: 0, to: 1, mix: 0.15625 },
      { from: 0, to: 1, mix: 0.5 },
      { from: 0, to: 1, mix: 0.84375 },
      still(1), { from: 1, to: 2, mix: 0.5 },
      still(2), { from: 2, to: 4, mix: 0.5 }, still(4),
    ])
  }
})

test('clock jumps seek directly to growth, harvest or the next cycle', () => {
  const offsets = [9000, 2500, 9820, 22500, 0, 9000]
  assert.deepEqual(phases('C01', 10000, offsets, { id: 'C01', start, duration: 10000 }), [
    still(4), { from: 0, to: 1, mix: .5 }, { from: 4, to: -1, mix: .5 },
    { from: 0, to: 1, mix: .5 }, still(0), still(4),
  ])
})

test('harvest fades wheat to empty soil and apples to a fruitless adult', () => {
  const harvest = [9669, 9820, 9970, 9999]
  assert.deepEqual(phases('C01', 10000, [...harvest, 10100, 10200]), [
    still(4), { from: 4, to: -1, mix: 0.5 }, still(-1), still(-1),
    { from: -1, to: 0, mix: 0.5 }, still(0),
  ])
  assert.deepEqual(phases('C05', 10000, [...harvest, 10000, 15000, 15600], apple), [
    still(4), { from: 4, to: -2, mix: 0.5 }, still(-2), still(-2),
    still(-2), { from: -2, to: 4, mix: 0.5 }, still(4),
  ])
})

test('renewal and old saves keep adult apple trees until fruit returns', () => {
  for (const planting of [undefined, { ...apple, start: 1000 }, { ...apple, start: null, duration: null }]) {
    assert.deepEqual(phases('C05', 10000, [0, 4399, 5000, 5600], planting), [
      still(-2), still(-2), { from: -2, to: 4, mix: 0.5 }, still(4),
    ])
  }
})

test('short batches skip intermediate stages and very fast batches stay mature', () => {
  assert.deepEqual(phases('C01', 5000, [500, 1800, 3000, 4300]), [0, 1, 2, 4].map(still))
  assert.deepEqual(phases('C01', 4999, [1800, 3100]), [still(0), still(4)])
  assert.deepEqual(phases('C01', 3000, [500, 1500, 1950]), [still(0), { from: 0, to: 4, mix: 0.5 }, still(4)])
  assert.deepEqual(phases('C05', 3000, [500, 1500, 1950]), [still(-2), { from: -2, to: 4, mix: 0.5 }, still(4)])
  assert.deepEqual(phases('C01', 2999, [0, 1500, 2800]), [4, 4, 4].map(still))
  assert.deepEqual(cropPhase({}, 0), still(4))
})
