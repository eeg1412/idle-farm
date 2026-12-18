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

function instances(group) {
  group.updateWorldMatrix(true, true)
  const parts = []
  group.traverse(node => {
    if (!node.isInstancedMesh) return
    parts.push({
      shape: node.geometry.uuid, world: node.matrixWorld.toArray(),
      pieces: node.instanceMatrix.array, colors: node.instanceColor?.array,
    })
  })
  return parts
}

function inspectGarden(model, id) {
  assert.ok(inspect(model.root, id) > 0, id)
  assert.equal(model.root.userData.workLamp, undefined, id)
  assert.equal(model.root.getObjectByName('line-sign-icon'), undefined, id)
  assert.equal(model.root.getObjectByName('line-sign-lamp'), undefined, id)
  // Assembly skips production crop layers. Decorations must stay in its
  // normal traversal, including paddy shoots and submerged roots.
  model.root.traverse(node => {
    assert.ok(!node.userData.crop && node.visible && !node.isSprite, id)
  })
}

test('farm decorations start empty and reject missing varieties and invalid stages', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const kind of ['farmField', 'farmRanch', 'farmPond']) {
    const model = decorationModel(kind, 0, {})
    try {
      inspectGarden(model, kind)
      assert.equal(model.root.getObjectByName('fixed-crop'), undefined)
      assert.ok(!model.root.children.some(node => node.userData.motion))
      assert.equal(model.animate, undefined)
    } finally {
      model.dispose()
    }
  }
  assert.throws(() => decorationModel('farmField', 0, { variety: 'C999', stage: 0 }), /C999/)
  assert.throws(() => decorationModel('farmField', 0, { variety: 'C01', stage: 4 }), /stage/)
  assert.throws(() => decorationModel('farmPond', 0, { variety: 'F999' }), /F999/)
  assert.throws(() => decorationModel('farmRanch', 0, { variety: 'L999' }), /L999/)
})

// Sowing pieces fit within half a stud of their root. Check their local
// positions independently of the crop builders' own row/column helpers.
function sowingSites(parts) {
  const sites = new Set()
  for (const { pieces } of parts) {
    for (let i=0; i<pieces.length; i+=16) {
      sites.add([Math.round(pieces[i+12]), Math.round(pieces[i+14])].join(','))
    }
  }
  return sites
}

test('square fields complete the furrows, orchard lawn and paddy channel', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const [variety, y, expected] of [
    [undefined, .885, 15], ['C05', .857, 9], ['C13', .167, 15], ['C22', .167, 15],
  ]) {
    const model = decorationModel('farmField', 0, variety ? { variety, stage: 0 } : {})
    try {
      const studs = new Set()
      for (const { pieces } of instances(model.root)) {
        for (let i=0; i<pieces.length; i+=16) {
          if (Math.abs(pieces[i]-.613) < .001 && Math.abs(pieces[i+13]-(y+.098)) < .001) {
            studs.add([pieces[i+12],pieces[i+14]].join(','))
          }
        }
      }
      assert.equal(studs.size, expected, variety)
      assert.ok(studs.has(y===.167 ? '1,3' : '1,2'), variety)
    } finally {
      model.dispose()
    }
  }
})

test('square crops keep the four production poses and fill only the missing root', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const { cropSurface } = await server.ssrLoadModule('/src/harbor/crop-surface.ts')
  const dense = new Set(['C01','C13','C14','C15','C17','C66'])
  for (const variety of idsOf('C')) {
    const line = lineModel('C', variety)
    const trees = cropSurface(variety) === 'orchard'
    try {
      for (const [stage, pose] of [0, 1, 2, 4].entries()) {
        const model = decorationModel('farmField', 0, { variety, stage })
        try {
          inspectGarden(model, variety)
          assert.equal(model.animate, undefined)
          line.crop.show({ from: pose, to: pose, mix: 0 }, true)
          const plants = instances(model.root.getObjectByName('fixed-crop'))
          assert.ok(plants.length, variety)
          const original = instances(line.crop.bed)
          const label = `${variety} stage ${stage}`
          if (!stage) {
            const xs = trees ? [-1,1] : dense.has(variety) ? [-2,-1,0,1,2] : [-2,0,2]
            const zs = trees ? [-1,1] : [-2,0,2]
            const sites = new Set(zs.flatMap(z => xs.map(x => [x,z].join(','))))
            assert.deepEqual(sowingSites(plants), sites, label)
            sites.delete('2,2')
            assert.deepEqual(sowingSites(original), sites, label)
          }
          if (trees) {
            assert.deepEqual(plants, original, label)
          } else {
            // The additional plant is last in row order. Each instanced
            // shape keeps all original transforms and colours as a prefix.
            let added = 0
            for (const [i, part] of original.entries()) {
              const extra = plants[i]
              assert.equal(extra.shape, part.shape, label)
              assert.deepEqual(extra.world, part.world, label)
              assert.deepEqual(extra.pieces.subarray(0, part.pieces.length), part.pieces, label)
              assert.deepEqual(extra.colors.subarray(0, part.colors.length), part.colors, label)
              added += extra.pieces.length - part.pieces.length
            }
            assert.ok(added > 0, label)
          }
        } finally {
          model.dispose()
        }
      }
    } finally {
      line.dispose()
    }
  }
})

test('farm animals have full production counts, adult scale and the same idle motions', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const [kind, category] of [['farmRanch', 'L'], ['farmPond', 'F']]) {
    for (const variety of idsOf(category)) {
      const line = lineModel(category, variety)
      const model = decorationModel(kind, 0, { variety })
      try {
        // The progress rail is the only moving production group with shader lenses.
        const animals = line.root.children.filter(group => group.userData.motion &&
          !group.children.some(part => part.material?.isShaderMaterial))
        const actors = model.root.children.filter(group => group.userData.motion)
        assert.ok(actors.length > 0, variety)
        assert.equal(actors.length, animals.length, variety)
        const still = actors.map(instances)
        for (const seconds of [0, 1.37]) {
          line.tick(seconds, 1, true)
          if (seconds) model.animate(seconds)
          inspectGarden(model, variety)
          assert.deepEqual(actors.map(instances), animals.map(instances), variety)
        }
        assert.notDeepEqual(actors.map(instances), still, variety)
      } finally {
        model.dispose()
        line.dispose()
      }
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
