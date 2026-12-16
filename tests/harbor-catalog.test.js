import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'
import { decorationKinds } from '../src/game/production-lines.ts'
import data from '../src/content/game-data.json' with { type: 'json' }
import harborCrops from '../src/content/harbor-crops.json' with { type: 'json' }
import harborFish from '../src/content/harbor-fish.json' with { type: 'json' }

const kinds = ['C', 'L', 'F', 'M', 'I', 'P']
const catalog = Object.entries(data.items)
  .filter(([, item]) => kinds.includes(item.kind[0]))
  .map(([id, item]) => ({ id, ...item }))
const idsOf = kind => catalog.filter(item => item.kind[0] === kind).map(item => item.id)

let server, lineModel, tickLine, cropPhase, seaPond
const originalDocument = Object.getOwnPropertyDescriptor(globalThis, 'document')
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  // On Windows the test and Vite can hold separate three instances, so stub
  // the DOM image instead of one TextureLoader. Images never load here.
  const inert = () => ({ addEventListener() {}, removeEventListener() {} })
  globalThis.document = { baseURI: 'http://localhost/', createElementNS: inert }
  lineModel = (await server.ssrLoadModule('/src/harbor/lines.ts')).lineModel
  tickLine = (await server.ssrLoadModule('/src/harbor/production.ts')).tickLine
  cropPhase = (await server.ssrLoadModule('/src/harbor/crops/cycle.ts')).cropPhase
  seaPond = (await server.ssrLoadModule('/src/harbor/line-water.ts')).seaPond
})
after(async () => {
  if (originalDocument) Object.defineProperty(globalThis, 'document', originalDocument)
  else delete globalThis.document
  await server?.close()
})

function inspect(root, id) {
  let vertices = 0
  root.updateWorldMatrix(true, true)
  root.traverse(object => {
    const position = object.geometry?.attributes?.position
    if (!position) return
    vertices += position.count
    assert.ok(position.array.every(Number.isFinite), `${id} ${object.name || object.type} has a non-finite vertex`)
    if (object.isInstancedMesh) {
      assert.ok(object.instanceMatrix.array.every(Number.isFinite), `${id} ${object.name || object.type} has a non-finite instance`)
    }
    assert.ok(object.matrixWorld.elements.every(Number.isFinite), `${id} ${object.name || object.type} has a non-finite transform`)
  })
  return vertices
}

test('every build menu decoration has a nonempty 3D model', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const kind of decorationKinds) {
    const model = decorationModel(kind)
    try {
      assert.ok(inspect(model.root, kind) > 0, kind)
    } finally {
      model.dispose()
    }
  }
})

test('3D registrations cover exactly the crop and fish catalog', () => {
  assert.deepEqual(Object.keys(harborCrops), idsOf('C'))
  assert.deepEqual(Object.keys(harborFish), idsOf('F'))
  for (const [id, crop] of Object.entries(harborCrops)) {
    assert.deepEqual(Object.keys(crop), ['harvestMode'], id)
    assert.ok(['wholePlant', 'retainedPlant'].includes(crop.harvestMode), id)
  }
  for (const [id, fish] of Object.entries(harborFish)) {
    assert.deepEqual(Object.keys(fish), ['habitat', 'size'], id)
    assert.ok(['river', 'sea'].includes(fish.habitat), id)
    assert.ok(['small', 'medium', 'large'].includes(fish.size), id)
  }
})

test('missing 3D registrations stop with an explicit error', () => {
  const batch = { id: 'C999', start: 0, end: 10000 }
  assert.throws(() => cropPhase({ batch }, 5000), /Missing harbor crop registration C999/)
  assert.throws(() => seaPond('F999'), /Missing harbor fish registration F999/)
  assert.equal(seaPond(null), false)
})

for (const kind of kinds) {
  test(`every ${kind} catalog item builds a finite 3D line`, () => {
    const ids = idsOf(kind)
    assert.ok(ids.length > 0)
    const failures = []
    for (const { id, kind: itemKind, output, inputs, durationMs } of catalog.filter(item => item.kind[0] === kind)) {
      let model
      try {
        model = lineModel(itemKind, id)
        assert.ok(model.root, `${id} has no root`)
        assert.equal(model.root.name, 'line-' + id)
        assert.ok(model.root.children.length > 0, `${id} root is empty`)
        const duration = durationMs > 0 ? durationMs : 10000
        const batch = { id, start: 1000, end: 1000 + duration, amount: output, inputs }
        if (kind === 'C') {
          assert.ok(model.crop, `${id} has no crop bed`)
          for (const offset of [0, duration / 2, duration - 100]) {
            model.crop.show(cropPhase({ batch, planting: { id, start: batch.start, duration } }, batch.start + offset), true)
          }
        }
        for (const offset of [0, duration / 2, duration + 100]) {
          tickLine(model, offset / 1000, batch.start + offset, { recipe: id, batch: offset <= duration ? batch : null })
        }
        assert.ok(inspect(model.root, id) > 0, `${id} has no vertices`)
      } catch (error) {
        failures.push(`${id}: ${error.message}`)
      } finally {
        model?.dispose()
      }
    }
    assert.deepEqual(failures, [])
  })
}
