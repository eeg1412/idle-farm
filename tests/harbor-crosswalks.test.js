import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { Color } from 'three'

test('roads hide all studs and production roads draw square tiles with one crossing per junction arm, clear of curbs', async t => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const { roadPlan, curbColor, crosswalks, townStreets, townCrossings } = await server.ssrLoadModule('/src/harbor/production-roads.ts')
  const { roadStudMask } = await server.ssrLoadModule('/src/harbor/road-studs.ts')
  const { blocks, links, approaches, draw } = roadPlan()
  const { left, top, width, height, data } = roadStudMask()
  const expected = new Uint8Array(width*height), pavement = new Uint8Array(width*height)
  const bars = [], curbs = []
  function cell(x, z) {
    assert.ok(Number.isInteger(x) && Number.isInteger(z))
    assert.ok(x >= left && x < left+width && z >= top && z < top+height)
    return (z-top)*width + x-left
  }
  const kit = {
    flat(x, y, z, w, h, d, color) {
      if (color === 0xffffff) bars.push({ x, z, w, d })
      else if (color === curbColor) curbs.push({ x, z, w, d })
      else {
        assert.equal(w, 1-.035)
        assert.equal(d, w)
        const i = cell(x-.5, z-.5)
        assert.equal(pavement[i], 0, `duplicate paving at ${x},${z}`)
        pavement[i] = 255
      }
    },
  }
  for (const tiles of [...blocks, links, ...approaches]) {
    draw(kit, tiles)
    for (const [left, top, w, d] of tiles) {
      for (let x = left; x < left+w; x++) {
        for (let z = top; z < top+d; z++) expected[cell(x, z)] = 255
      }
    }
  }

  assert.deepEqual(pavement, expected)
  // The town draws its own streets but shares the same stud mask.
  for (const x of townStreets) {
    for (let a = x-2; a < x+2; a++) for (let z = -50; z < 30; z++) expected[cell(a, z)] = 255
  }
  for (const z of townCrossings) {
    for (let b = z-2; b < z+2; b++) for (let x = -48; x < 48; x++) expected[cell(x, b)] = 255
  }
  assert.deepEqual(data, expected)

  assert.ok(curbs.length)
  const stud = (x, z) => data[(Math.floor(z)-top)*width + Math.floor(x)-left]
  // Check the full crossing, including gaps between the painted bars.
  for (const { x, z, horizontal, width: span } of crosswalks()) {
    for (const side of [-.5, .5]) {
      for (let offset = .5-span/2; offset < span/2; offset++) {
        const mask = horizontal ? stud(x+side, z+offset) : stud(x+offset, z+side)
        assert.equal(mask, 255, `stud under crossing at ${x},${z}`)
      }
    }
  }
  for (const { x, z } of curbs) assert.equal(stud(x, z), 255, `curb at ${x},${z}`)
  assert.equal(stud(1.5, -20.5), 255) // town road edge
  assert.equal(stud(.5, -20.5), 255) // town road interior
  assert.equal(stud(140.5, -105.5), 255)
  assert.equal(stud(140.5, -86.5), 0) // off road

  for (const bar of bars) {
    const { x, z, w, d } = bar
    const overlaps = b => Math.abs(x-b.x)*2 < w+b.w && Math.abs(z-b.z)*2 < d+b.d
    assert.ok(!curbs.some(overlaps), `curb at ${x},${z}`)
    assert.ok(!bars.some(b => b !== bar && overlaps(b)), `overlapping stripes at ${x},${z}`)
    for (let a = Math.floor(x-w/2); a < x+w/2; a++) {
      for (let b = Math.floor(z-d/2); b < z+d/2; b++) {
        assert.equal(pavement[cell(a, b)], 255, `unpaved at ${a},${b}`)
      }
    }
  }

  function junction(cx, cz, expected) {
    const arms = new Map()
    for (const { x, z, w, d } of bars) {
      if (Math.abs(x-cx) > 6 || Math.abs(z-cz) > 6) continue
      const side = w > d ? (x < cx ? 'W' : 'E') : (z < cz ? 'N' : 'S')
      const along = w > d ? x : z
      if (!arms.has(side)) arms.set(side, { along, across: [] })
      const arm = arms.get(side)
      assert.equal(arm.along, along, `multiple crossings at ${cx},${cz} ${side}`)
      arm.across.push(w > d ? z : x)
    }
    assert.deepEqual(new Set(arms.keys()), new Set(expected), `junction at ${cx},${cz}`)
    for (const { across } of arms.values()) assert.ok(across.length > 1)
    return arms
  }

  junction(112, -106, 'NESW') // four blocks sharing pavement
  junction(112, -386, 'ESW')
  junction(168, -106, 'NESW') // tunnel approach
  junction(168, -386, '') // bend
  junction(140, -106, '') // straight
  junction(56, -12, 'NESW') // stepped link to town
  for (const [side, outward] of [[-1, 'W'], [1, 'E']]) {
    const { across } = junction(side*56, -52, 'NS'+outward).get(outward)
    assert.equal((Math.min(...across) + Math.max(...across))/2, -51)
    // The former inward arm is grass across the full six-stud verge.
    for (let x = 48.5; x < 54; x++) for (let z = -54; z < -50; z++) {
      const i = cell(Math.floor(side*x), z)
      assert.equal(pavement[i], 0)
      assert.equal(data[i], 0)
    }
  }
})

test('parking preserves complete curbs, paving, grass and crossings while clearing obstructing furniture', async t => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const { coast } = await server.ssrLoadModule('/src/harbor/coast.ts')
  const { curbColor, curbTop, curb } = await server.ssrLoadModule('/src/harbor/production-roads.ts')
  const { parkingHeight } = await server.ssrLoadModule('/src/harbor/parking-apron.ts')
  const land = coast(() => {})
  // Both white rails span the original end posts at -61.5 and -34.5.
  const rails = [], tint = new Color()
  land.root.traverse(mesh => {
    if (!mesh.isInstancedMesh) return
    for (let i = 0; i < mesh.count; i++) {
      const m = mesh.instanceMatrix.array.subarray(i*16, (i+1)*16)
      if (Math.abs(m[12]) !== 49.5 || m[14] !== -48 || m[10] !== 27) continue
      mesh.getColorAt(i, tint)
      if (tint.getHex() === 0xfff4cf) rails.push(m[12])
    }
  })
  assert.deepEqual(rails.sort((a,b)=>a-b), [-49.5,-49.5,49.5,49.5])

  // The narrow block's south curb belongs to the block across the street.
  // Its last plot borders the shifted zebra crossing at (108, -51).
  const lot = { x: 104, z: -59, turn: 0 }
  const blockAt = (x, z) => land.root.children.find(b => b.position.x === x && b.position.z === z)
  function snapshot(lots) {
    land.parking(lots)
    land.update(84, -46, 36, 14, 0, 50, 50, Math.PI/2)
    const fixed = [], furniture = [], color = new Color()
    for (const [x, z] of [[84, -59], [84, -32], [140, -32]]) {
      const block = blockAt(x, z)
      assert.ok(block)
      // The grass plate and the streets both use the paving material.
      const paving = block.children.find(child => child.isInstancedMesh).material
      block.traverse(mesh => {
        if (!mesh.isInstancedMesh) return
        for (let i = 0; i < mesh.count; i++) {
          mesh.getColorAt(i, color)
          const m = mesh.instanceMatrix.array.subarray(i*16, (i+1)*16)
          const target = mesh.material === paving ? fixed : furniture
          target.push([x, z, color.getHex(), ...m])
        }
      })
    }
    return { fixed, furniture }
  }
  const before = snapshot([])
  const neighbour = blockAt(84, -32)
  assert.ok(before.fixed.some(([, , c, ...m]) => c === 0xffffff && m[12] === 108 && Math.abs(m[14]+51) < 2))
  // The same block owns the shifted south curb and both edges of the
  // adjoining five-stud side road. Compare entire matrices after each move.
  const curbs = before.fixed.filter(([x, z, c]) => x === 84 && z === -32 && c === curbColor)
    .map(instance => instance.slice(3))
  for (let offset = -3; offset <= 3; offset++) {
    assert.ok(curbs.some(m => Math.abs(m[14]+52.89) < .001 && Math.abs(m[12]-104.5-offset) < m[0]/2))
    assert.ok(curbs.some(m => Math.abs(m[12]-110.11) < .001 && Math.abs(m[14]+43.5-offset) < m[10]/2))
    assert.ok(curbs.some(m => Math.abs(m[12]-114.89) < .001 && Math.abs(m[14]+27.5-offset) < m[10]/2))
  }
  assert.deepEqual(snapshot([lot]), before)
  assert.equal(blockAt(84, -32), neighbour)
  assert.deepEqual(snapshot([{ x: 120, z: -28, turn: 3 }]).fixed, before.fixed)
  assert.equal(blockAt(84, -32), neighbour)
  assert.deepEqual([3.5, 4, 5, 5.5, 5.5+curb].map(parkingHeight), [.22, 0, 0, curbTop, .025])
  const east = { x: 104, z: -44, turn: 1 }
  assert.deepEqual(snapshot([east]).fixed, before.fixed)
  assert.deepEqual(snapshot([{ ...east, turn: 2 }]).fixed, before.fixed)
  assert.deepEqual(snapshot([]), before)

  // Outside doors on the north-east and south-west plots can join either
  // end of the aisle. Only obstructing posts and boxes are removed.
  function furniture({ furniture: instances }) {
    const posts = [], boxes = []
    for (const [x, z, c, ...m] of instances) {
      if (x !== 84 || z !== -32) continue
      if (c === 0xfff4cf && Math.abs(m[5]-1.46)<.001) posts.push(m[14]+31.5)
      if (c === 0xad7652) boxes.push(m[14]+31.5)
    }
    return { posts: posts.sort((a,b)=>a-b), boxes }
  }
  const original = furniture(before)
  assert.deepEqual(original.posts, [-11,-8,-5,-2,2,5,8,11])
  assert.deepEqual(original.boxes, [-11,0,11])
  const corners = snapshot([{ x:104, z:-44, turn:2 }, { x:64, z:-20, turn:0 }])
  assert.deepEqual(corners.fixed, before.fixed)
  assert.deepEqual(furniture(corners), { posts:[-11,-8,-5,-2,2,5], boxes:[0,11] })
  assert.deepEqual(snapshot([]), before)
})
