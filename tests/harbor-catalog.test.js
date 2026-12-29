import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { after, before, test } from 'node:test'
import { Box3, Color, CustomBlending, Group, Matrix4, OneMinusSrcAlphaFactor, ShaderLib, SrcAlphaFactor, SRGBColorSpace, Vector3 } from 'three'
import { WebGLRenderList } from 'three/src/renderers/webgl/WebGLRenderLists.js'
import { createServer } from 'vite'
import { decorationKinds, plots } from '../src/game/production-lines.ts'
import { showsTourismRange } from '../src/game/parking.ts'
import { boardWidth, boardOffset } from '../src/harbor/plot-grid.ts'
import { tavernDoorHeight, tavernDoorWidth, tavernDoorZ, tavernInsideZ, tavernOutsideZ } from '../src/harbor/tavern-layout.ts'
import { walkerRadius } from '../src/harbor/inspection-traffic.ts'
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

test('the inn uses the illustrated WebP sign on the map, in placement and on its card', async t => {
  const { default: sharp } = await import('sharp')
  const path = 'ui-icons/inn-sign.webp'
  const asset = sharp(fileURLToPath(new URL('../public/' + path, import.meta.url)))
  const { format, width, height, hasAlpha } = await asset.metadata()
  assert.deepEqual([format, width, height, hasAlpha], ['webp', 96, 96, true])
  const url = new URL(path, document.baseURI).href
  const images = []
  t.mock.method(document, 'createElementNS', () => {
    const image = new EventTarget()
    images.push(image)
    return image
  })
  const { signIconName, isSignIcon } = await server.ssrLoadModule('/src/harbor/icons.ts')
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const { waitForInnSign } = await server.ssrLoadModule('/src/harbor/inn-sign.ts')
  let ready = 0, texture
  const release = waitForInnSign(() => ready++)
  t.after(release)
  assert.equal(ready, 0)
  for (const view of ['map', 'preview', 'card']) {
    const model = decorationModel('tavern', 0, {}, view)
    t.after(() => model.dispose())
    for (const image of images.splice(0)) {
      if (image.src !== url) continue
      Object.assign(image, { naturalWidth: width, naturalHeight: height, complete: true })
      image.dispatchEvent(new Event('load'))
    }
    assert.equal(ready, 1)
    const sign = model.root.getObjectByName(signIconName)
    assert.ok(sign && isSignIcon(sign) && sign.visible && sign.material.visible, view)
    texture ??= sign.material.map
    assert.equal(sign.material.map, texture, view)
    assert.equal(sign.material.map.image.src, url, view)
    assert.equal(sign.material.map.colorSpace, SRGBColorSpace, view)
    assert.ok(sign.material.transparent && sign.material.alphaTest > 0, view)
  }
})

test('both inn lamps illuminate the dark-blue panel at night while its card stays in daylight', async t => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const { lightLines, previewLamp } = await server.ssrLoadModule('/src/harbor/line-light.ts')
  t.after(() => lightLines(0))
  const signs = ['map', 'preview', 'card'].map(view => {
    const model = decorationModel('tavern', 0, {}, view)
    t.after(() => model.dispose())
    const { root } = model
    if (view === 'preview') previewLamp(root)
    const bulbs = root.getObjectByName('line-sign-lamp')
    assert.ok(bulbs?.visible && bulbs.count === 2, view)
    const matrix = new Matrix4()
    for (const i of [0, 1]) {
      bulbs.getMatrixAt(i, matrix)
      const center = new Vector3().setFromMatrixPosition(matrix)
      assert.ok(center.distanceTo(new Vector3(i ? 1.22 : -1.22, 5.85, 3.945)) < 1e-5, view)
    }
    const face = root.children.find(node => {
      if (!node.isInstancedMesh || node.count !== 1 || !node.instanceColor) return false
      node.getMatrixAt(0, matrix)
      return new Vector3().setFromMatrixPosition(matrix).distanceTo(new Vector3(0, 4.84, 3.81)) < 1e-5
    })
    assert.ok(face?.visible, view)
    const paint = new Color()
    face.getColorAt(0, paint)
    assert.equal(paint.getHex(), 0x102344, view)
    const shader = { ...(face.material.isMeshStandardMaterial ? ShaderLib.standard : ShaderLib.phong), uniforms: {} }
    face.material.onBeforeCompile(shader)
    const { signPower, signLayout } = shader.uniforms
    if (view === 'card') {
      assert.equal(signPower, undefined)
      assert.equal(signLayout, undefined)
    } else {
      assert.deepEqual(signLayout.value.toArray(), [2.64, 2.11, 1.22, 1.01])
    }
    return { view, bulbs, signPower }
  })
  for (const [night, power] of [[0, 0], [.425, .5], [1, 1], [0, 0]]) {
    lightLines(night)
    for (const { view, bulbs, signPower } of signs) {
      const expected = view === 'card' ? 0 : power
      assert.ok(Math.abs(bulbs.material.emissiveIntensity - 1.06 * expected) < 1e-6, view)
      if (view !== 'card') assert.ok(Math.abs(signPower.value - expected) < 1e-6, view)
    }
  }
})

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

test('the single-storey inn fills the 7 by 7 board and supports the roof above the entrance', async t => {
  const { Kit } = await server.ssrLoadModule('/src/harbor/bricks.ts')
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const tiles = t.mock.method(Kit.prototype, 'tile')
  const flats = t.mock.method(Kit.prototype, 'flat')
  const studs = t.mock.method(Kit.prototype, 'gridStud')
  const model = decorationModel('tavern')
  t.after(() => model.dispose())
  const bricks = tiles.mock.calls.map(call => call.arguments)
  const roofBase = tavernDoorHeight + .4
  for (const [x, y, z, w, d] of bricks) {
    assert.ok([w, d, x - (w - 1) / 2, z - (d - 1) / 2].every(Number.isInteger))
    if (y < roofBase) assert.ok(Math.abs(x) + w / 2 <= 3.5 && Math.abs(z) + d / 2 <= 3.5)
  }
  for (const x of [-3, 3]) for (const z of [-3, 3]) {
    assert.ok(bricks.some(([bx, y, bz, w, d, , h]) =>
      bx === x && bz === z && w === 1 && d === 1 && y === .4 && h === tavernDoorHeight - .4))
  }
  // The window bays flank the doorway on the street-facing row.
  for (const x of [-2, 2]) {
    assert.ok(bricks.some(([bx, y, z, w, d, , h]) =>
      bx === x && z === 3 && w === 1 && d === 1 && y <= 2 && y + h >= 2))
  }
  assert.ok(bricks.some(([x, y, z, w, d]) => x === 0 && y === 0 && z === 0 && w === 7 && d === 7))
  // Warm wood covers the entire room and sill below both swinging doors.
  const doorBottom = Math.min(...['left', 'right'].map(side =>
    new Box3().setFromObject(model.root.getObjectByName('tavern-door-' + side)).min.y))
  const floor = flats.mock.calls.map(call => call.arguments).filter(([, y]) => y >= 0 && y < doorBottom)
  for (let z = -2; z <= 3; z++) for (let x = -2; x <= 2; x++) {
    if (z === 3 && Math.abs(x) > 1) continue
    const plank = floor.find(([cx, , cz, w, , d]) => Math.abs(cx - x) < w / 2 && Math.abs(cz - z) < d / 2)
    assert.ok(plank, `missing inn floor at ${x},${z}`)
    const [cx, y, cz, w, h, d, color] = plank
    const { r, g, b } = new Color(color)
    assert.ok(r > g && g > b && h > 0 && y + h < doorBottom)
    for (const [center, span] of [[cx, w], [cz, d]]) {
      const cells = Math.round(span)
      assert.ok(Math.abs(span - cells) < .03 && Number.isInteger(center - (cells - 1) / 2))
    }
  }
  assert.ok(bricks.some(([x, y, z, w, d]) =>
    x === 0 && y === roofBase && z === 0 && w === 7 && d === 7))
  assert.ok(studs.mock.calls.length > 0)
  for (const { arguments: [x, y, z] } of studs.mock.calls) {
    assert.ok(Number.isInteger(x) && Number.isInteger(z))
    assert.ok(bricks.some(([bx, by, bz, w, d, , height = .4]) =>
      Math.abs(bx - x) < w / 2 && Math.abs(bz - z) < d / 2 && Math.abs(by + height - y) < .02))
  }
})

test('inn doors swing inwards from the front edge and clear the visitor path', async t => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const model = decorationModel('tavern')
  t.after(() => model.dispose())
  const half = tavernDoorWidth / 2
  assert.equal(tavernDoorZ, boardWidth / 2)
  assert.equal(tavernOutsideZ, 4.5)
  assert.equal(tavernInsideZ, .5)
  for (const [side, name] of [[-1, 'left'], [1, 'right']]) {
    const leaf = model.root.getObjectByName('tavern-door-' + name)
    assert.ok(leaf?.userData.motion)
    for (const fraction of [0, .5, 1, 0]) {
      model.setDoorOpen(fraction)
      model.root.updateMatrixWorld(true)
      assert.deepEqual(leaf.position.toArray(), [side * half, 0, tavernDoorZ])
      assert.ok(Math.abs(leaf.rotation.y + side * fraction * Math.PI / 2) < 1e-6)
      const bounds = new Box3().setFromObject(leaf)
      const innerEdge = side < 0 ? -bounds.max.x : bounds.min.x
      if (!fraction) {
        assert.ok(Math.abs(innerEdge) < .05)
        assert.ok(bounds.min.y < .15 && bounds.max.y > tavernDoorHeight - .15)
      }
      if (fraction === 1) assert.ok(innerEdge > walkerRadius)
      if (fraction > 0) assert.ok(bounds.min.z <= tavernDoorZ - half * Math.sin(fraction * Math.PI / 2) + .05)
      assert.ok(bounds.min.z > tavernInsideZ + walkerRadius)
      assert.ok(bounds.max.z < tavernOutsideZ)
    }
  }
})

test('tourism placement fills whole boards by centre distance without an extra outline', async t => {
  const { DecorationPlacement } = await server.ssrLoadModule('/src/harbor/placement.ts')
  const model = new Group()
  const normal = new DecorationPlacement(model)
  const placement = new DecorationPlacement(model, true)
  t.after(() => { normal.dispose(); placement.dispose() })
  const guides = placement.children.filter(node => node.isInstancedMesh)
  assert.equal(guides.length, 1)
  assert.equal(placement.children.length, normal.children.length + 1)
  const [guide] = guides
  assert.ok(guide.material.isMeshBasicMaterial && !guide.material.wireframe)
  assert.equal(guide.material.opacity, .25)
  assert.equal(guide.material.blending, CustomBlending)
  assert.equal(guide.material.blendSrc, SrcAlphaFactor)
  assert.equal(guide.material.blendDst, OneMinusSrcAlphaFactor)
  assert.ok(!guide.material.depthTest && !guide.material.depthWrite)
  assert.deepEqual([guide.geometry.parameters.width, guide.geometry.parameters.height], [boardWidth, boardWidth])
  const matrix = new Matrix4()
  for (const [x, z] of [[-16, -74], [160, -98], [-80, -59]]) {
    model.position.set(x + boardOffset, 0, z + boardOffset)
    placement.tick(0)
    placement.updateMatrixWorld(true)
    const boards = plots.filter(p => Math.hypot(p.x - x, p.z - z) <= 48)
    assert.equal(guide.count, boards.length)
    for (const [i, board] of boards.entries()) {
      guide.getMatrixAt(i, matrix)
      matrix.premultiply(guide.matrixWorld)
      assert.deepEqual(matrix.elements, new Matrix4().makeTranslation(
        board.x + boardOffset, 0, board.z + boardOffset).elements)
    }
    const version = guide.instanceMatrix.version
    placement.tick(1)
    assert.equal(guide.instanceMatrix.version, version)
  }
})

test('tourism colours occupied plots before the grid and all lifted model groups', async t => {
  const { DecorationPlacement } = await server.ssrLoadModule('/src/harbor/placement.ts')
  const { PlotMarks } = await server.ssrLoadModule('/src/harbor/plot-marks.ts')
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const marks = new PlotMarks()
  const plot = { x: -16, z: -74 }
  marks.plots.push(plot)
  marks.draw({ ...plot, kind: 'pine' }, .3)
  const [grid] = marks.children
  const plastic = grid.material
  const placed = decorationModel('parking')
  t.after(() => { grid.dispose(); placed.dispose() })
  assert.deepEqual(decorationKinds.filter(showsTourismRange), ['parking', 'tavern', 'tent'])
  for (const kind of ['parking', 'tavern', 'tent']) {
    const model = decorationModel(kind, 0, {}, 'preview')
    const placement = new DecorationPlacement(model.root, showsTourismRange(kind))
    model.root.position.set(plot.x + boardOffset, 0, plot.z + boardOffset)
    placement.tick(0, kind === 'parking' ? 0 : 1)
    marks.draw({ ...plot, kind }, .3)
    assert.equal(marks.children[0], grid)
    assert.ok(grid.material.depthTest && !grid.material.depthWrite && plastic.depthWrite)

    // Feed the renderer's real sort in reverse submission order. Three
    // replaces groupOrder whenever projection descends into a Group.
    const list = new WebGLRenderList()
    function submit(node, order = 0) {
      if (node.isGroup) order = node.renderOrder
      if (node.isMesh) list.push(node, node.geometry, node.material, order, 0, null)
      for (const child of node.children) submit(child, order)
    }
    submit(model.root)
    submit(marks)
    submit(placement)
    submit(placed.root)
    list.sort()
    const solid = list.opaque.map(entry => entry.object)
    const guide = placement.children.find(node => node.isInstancedMesh)
    const lower = solid.indexOf(guide), upper = solid.indexOf(grid)
    assert.ok(lower > 0 && upper > lower, kind)
    placed.root.traverse(node => {
      if (node.isMesh && !node.material.transparent) assert.ok(solid.indexOf(node) < lower, kind)
    })
    model.root.traverse(node => {
      if (node.isMesh && !node.material.transparent) assert.ok(solid.indexOf(node) > upper, kind)
    })
    placement.dispose()
    model.dispose()
    marks.draw({ ...plot, kind: 'pine' }, .3)
    assert.equal(grid.material, plastic)
    assert.equal(marks.renderOrder, 0)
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
  const lamp = model.root.userData.workLamp
  assert.ok(Number.isInteger(lamp?.layout), id)
  assert.ok([lamp.local.x, lamp.local.y, lamp.local.z].every(Number.isFinite), id)
  assert.equal(model.root.getObjectByName('line-sign-icon'), undefined, id)
  assert.equal(model.root.getObjectByName('line-sign-lamp'), undefined, id)
  // Assembly skips production crop layers. Decorations must stay in its
  // normal traversal, including paddy shoots and submerged roots.
  model.root.traverse(node => {
    assert.ok(!node.userData.crop && !node.isSprite, id)
    assert.ok(!(node.isGroup && node.userData.motion && node.children.some(part => part.material?.isShaderMaterial)), id)
    if (!node.material?.isShaderMaterial) assert.ok(node.visible, id)
  })
}

// Exclude the pinwheel, work lamp halo and production progress lenses.
function animalActors(root) {
  return root.children.filter(node => node.isGroup && node.userData.motion &&
    node.name !== 'field-pinwheel' && !node.children.some(part => part.material?.isShaderMaterial))
}

test('farm decorations start empty and reject missing varieties and invalid stages', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const kind of ['farmField', 'farmRanch', 'farmPond']) {
    const model = decorationModel(kind, 0, {})
    try {
      inspectGarden(model, kind)
      assert.equal(model.root.getObjectByName('fixed-crop'), undefined)
      assert.equal(animalActors(model.root).length, 0)
      if (kind === 'farmField') assert.equal(typeof model.animate, 'function')
      else assert.equal(model.animate, undefined)
    } finally {
      model.dispose()
    }
  }
  assert.throws(() => decorationModel('farmField', 0, { variety: 'C999', stage: 0 }), /C999/)
  assert.throws(() => decorationModel('farmField', 0, { variety: 'C01', stage: 4 }), /stage/)
  assert.throws(() => decorationModel('farmPond', 0, { variety: 'F999' }), /F999/)
  assert.throws(() => decorationModel('farmRanch', 0, { variety: 'L999' }), /L999/)
})

test('field sails rotate clockwise on map time around a fixed axle and remain still on cards', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const choices = [{}, { variety: 'C01', stage: 0 }, { variety: 'C05', stage: 1 },
    { variety: 'C13', stage: 2 }, { variety: 'C22', stage: 3 }]
  for (const choice of choices) {
    const card = decorationModel('farmField', 0, choice, 'card')
    try {
      assert.equal(card.animate, undefined)
      const still = card.root.getObjectByName('field-pinwheel')
      assert.equal(still.rotation.z, 0)
      assert.deepEqual(still.position.toArray(), [2.5,2.68,-2.8])
      assert.equal(instances(still).reduce((sum, part) => sum+part.pieces.length/16, 0), 8)
      for (const view of ['map', 'preview']) {
        const model = decorationModel('farmField', 0, choice, view)
        try {
          const rotor = model.root.getObjectByName('field-pinwheel')
          assert.equal(rotor.parent, model.root)
          assert.equal(rotor.userData.motion, true)
          assert.deepEqual(instances(rotor), instances(still))
          const fixed = () => model.root.children.filter(child => child !== rotor).flatMap(instances)
          const before = fixed()
          // First tick after remount, a gap outside the viewport, and wrap.
          for (const [time, turns] of [[13,.25],[42.5,.625],[44,0]]) {
            model.animate(time)
            assert.ok(Math.abs(rotor.rotation.z + turns*2*Math.PI) < 1e-9)
            assert.deepEqual(rotor.position.toArray(), [2.5,2.68,-2.8])
            assert.deepEqual(fixed(), before)
          }
          assert.deepEqual(instances(rotor), instances(still))
        } finally {
          model.dispose()
        }
      }
    } finally {
      card.dispose()
    }
  }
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
          assert.equal(typeof model.animate, 'function')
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

test('crop decorations keep the mature colours and pieces of one tree or a complete flower bed', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  const { cropSurface } = await server.ssrLoadModule('/src/harbor/crop-surface.ts')
  // Derive the expected shape from production, independently of the decoration registry.
  const kinds = decorationKinds.filter(kind => kind.startsWith('crop'))
  assert.ok(kinds.includes('cropC08'))
  assert.equal(cropSurface('C08'), 'orchard')
  for (const kind of kinds) {
    const id = kind.slice('crop'.length)
    const tree = cropSurface(id) === 'orchard'
    const field = decorationModel('farmField', 0, { variety: id, stage: 3 }, 'card')
    const model = decorationModel(kind)
    try {
      const mature = instances(field.root.getObjectByName('fixed-crop'))
      const glow = model.root.getObjectByName('ornament-halo')
      const actual = instances(model.root).filter(entry => entry.shape !== glow?.geometry.uuid)
      const copies = tree ? 4 : 1
      assert.ok(mature.length, id)
      let trim = actual.reduce((sum, part) => sum + part.pieces.length / 16, 0)
      for (const part of mature) {
        // Each orchard, including osmanthus, repeats the same tree at four roots.
        // A flower bed keeps the entire planting.
        const count = part.pieces.length / (16 * copies)
        assert.ok(Number.isInteger(count), id)
        const matching = actual.find(entry => entry.shape === part.shape)
        assert.ok(matching, id)
        assert.deepEqual(matching.colors.subarray(-3 * count), part.colors.subarray(0, 3 * count), id)
        trim -= count
      }
      // One soil disc, or two bed layers with four edges and four corner studs.
      assert.equal(trim, tree ? 1 : 10, id)
      assert.equal(model.animate, undefined, id)
    } finally {
      model.dispose()
      field.dispose()
    }
  }
})

function animalParts(actor) {
  return instances(actor).map(({ shape, pieces, colors }) => ({ shape, pieces, colors }))
}

function checkMeadow(actors, variety) {
  const xs = actors.map(actor => actor.position.x)
  const zs = actors.map(actor => actor.position.z)
  const mean = coords => coords.reduce((a,b) => a+b, 0)/actors.length
  assert.ok(Math.abs(mean(xs)) < .2 && Math.abs(mean(zs)) < .2, variety)
  if (actors.length > 1) assert.ok(Math.max(...xs)-Math.min(...xs) > (variety==='L13' ? 1.8 : 2.4), variety)
  if (actors.length === 2) assert.ok(Math.max(...zs)-Math.min(...zs) > .85, variety)
  if (actors.length === 3) assert.ok(Math.max(...zs)-Math.min(...zs) > 1.9, variety)
}

function checkPool(model, actors, variety, start) {
  const head = actors[0].position
  if (variety === 'F31') {
    assert.equal(Math.hypot(start.x,start.z)+Math.hypot(head.x,head.z), 0)
    return
  }
  const rate = variety === 'F32' ? .59 : 1.09
  model.animate(Math.PI/(2*rate))
  if (!['F07','F18','F19','F22'].includes(variety)) {
    // The long and short axes of the garden lap are parallel to the banks.
    assert.ok(Math.abs(start.x)<1e-6 && start.z>0 && start.z<.7, variety)
    assert.ok(head.x>0 && Math.abs(head.z)<1e-6, variety)
  }
  model.animate(Math.PI/rate)
  // The leading link of a loach or an eel also flexes slightly relative to the swim path.
  assert.ok(Math.hypot(start.x+head.x,start.z+head.z)<.01, variety)
  for (let i=9; i<=16; i++) {
    model.animate(i*Math.PI/(8*rate))
    for (const { position } of actors) assert.ok(Math.hypot(position.x,position.z)<1.2, variety)
  }
}

test('garden animals use centred sites and paths with full production counts, adult scale and moving rigs', async () => {
  const { decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts')
  for (const [kind, category] of [['farmRanch', 'L'], ['farmPond', 'F']]) {
    for (const variety of idsOf(category)) {
      const line = lineModel(category, variety)
      const model = decorationModel(kind, 0, { variety })
      try {
        const animals = animalActors(line.root)
        const actors = animalActors(model.root)
        assert.ok(actors.length > 0, variety)
        assert.equal(actors.length, animals.length, variety)
        const still = actors.map(instances)
        const start = actors[0].position.clone()
        if (category === 'L') checkMeadow(actors, variety)
        for (const seconds of [0, 1.37]) {
          line.tick(seconds, 1, true)
          if (seconds) model.animate(seconds)
          inspectGarden(model, variety)
          assert.deepEqual(actors.map(animalParts), animals.map(animalParts), variety)
          for (const [i, actor] of actors.entries()) {
            assert.ok(actor.scale.distanceTo(animals[i].scale) < 1e-6, variety)
            if (category === 'L') {
              const joints = root => root.children.filter(child => child.userData.motion)
                .map(joint => joint.matrix.toArray())
              assert.deepEqual(joints(actor), joints(animals[i]), variety)
            }
          }
        }
        assert.notDeepEqual(actors.map(instances), still, variety)
        if (category === 'F') checkPool(model, actors, variety, start)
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
