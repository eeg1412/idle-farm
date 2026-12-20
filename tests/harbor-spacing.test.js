import assert from 'node:assert/strict'
import { test } from 'node:test'
import { OrthographicCamera } from 'three'
import { createServer } from 'vite'

// Read the visible roots, independently of the planner's reservations.
// A car's local X points along its 4.5-stud body, Z across its 2.5-stud width.
function actor(node, name, car = false) {
  node.updateWorldMatrix(true, false)
  const m = node.matrixWorld.elements
  return { name, car, x: m[12], z: m[14], ux: m[0], uz: m[2] }
}

function clear(a, b) {
  const x = b.x-a.x, z = b.z-a.z
  if (Math.abs(x) > 6 || Math.abs(z) > 6) return true
  const eps = 1e-8
  if (!a.car && !b.car) return Math.hypot(x, z) >= 2.7-eps
  const along = p => Math.abs(x*p.ux + z*p.uz)
  const across = p => Math.abs(z*p.ux - x*p.uz)
  if (!a.car || !b.car) {
    const car = a.car ? a : b
    return Math.hypot(Math.max(0, along(car)-2.25), Math.max(0, across(car)-1.25)) >= 1.35-eps
  }
  // Separating axes of both rectangles, including on turns and in reverse.
  const cos = Math.abs(a.ux*b.ux + a.uz*b.uz), sin = Math.abs(a.ux*b.uz - a.uz*b.ux)
  const separated = p => along(p) >= 2.25*(1+cos)+1.25*sin-eps ||
    across(p) >= 1.25*(1+cos)+2.25*sin-eps
  return separated(a) || separated(b)
}

async function scene(t) {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const load = name => server.ssrLoadModule(`/src/harbor/${name}.ts`)
  const { addresses } = await load('addresses')
  const { PassageBook } = await load('passage-book')
  const { ParkingVisits } = await load('parking-visits')
  const { townspeople } = await load('staff')
  const { traffic } = await load('traffic')
  const book = new PassageBook(), cars = traffic()
  const visits = new ParkingVisits(() => .125, book), crew = townspeople(addresses, book)
  const buildings = addresses.map(([id]) => ({ id }))
  const camera = new OrthographicCamera(-600, 600, 600, -600, .1, 1200)
  crew.configure(173, {})
  function destinations(x, north, south) {
    crew.index(['C', 'L', 'F', 'M', 'I', 'P'].map((kind, i) => ({
      kind, index: 0, x: x+8*(i%3), z: i < 3 ? north : south, turn: i%4,
    })))
  }

  const seen = new Set()
  let peakVisitors = 0, sharedBlock = false
  function frame(time, { visible = buildings, night = 0, rain = 0 } = {}) {
    const clock = { dayKey: '2026-12-19', second: 10.5*3600+time, rate: 1 }
    cars.tick(time, night, camera, 15)
    visits.tick(cars.elapsed, clock.second, night, camera, 15, clock.rate)
    crew.tick(clock, time, rain, visible, cars.elapsed, camera)
    const actors = []
    let visitors = 0, guests = 0, inspecting = false
    if (cars.root.visible) for (const node of cars.root.children) {
      if (node.visible) actors.push(actor(node, 'traffic', true))
    }
    const through = actors.length
    if (visits.root.visible) for (const node of visits.root.children) {
      if (!node.visible) continue
      const walking = node.name === 'visitor'
      actors.push(actor(node, walking ? 'visitor' : 'guest car', !walking))
      if (walking) visitors++
      else guests++
    }
    for (const p of crew.staff) {
      if (!p.node.visible) continue
      actors.push(actor(p.node, p.id))
      seen.add(p.id)
      if (p.activity === 'inspection') inspecting = true
    }
    peakVisitors = Math.max(peakVisitors, visitors)
    if (through && guests && visitors && inspecting) sharedBlock = true
    for (let i = 0; i < actors.length; i++) for (let j = 0; j < i; j++) {
      const a = actors[i], b = actors[j]
      if (!clear(a, b)) assert.fail(`t=${time} ${a.name} (${a.x},${a.z}) vs ${b.name} (${b.x},${b.z})`)
    }
    return actors
  }
  function assertConcurrent() {
    assert.ok(peakVisitors >= 2, 'concurrent visitors')
    assert.ok(sharedBlock, 'visitors, inspectors, parking cars and through traffic must coexist')
  }
  return { cars, visits, camera, destinations, frame, seen, assertConcurrent }
}

test('daytime staff, visitors, parking manoeuvres and through traffic keep clear together', async t => {
  const { cars, visits, camera, destinations, frame, seen, assertConcurrent } = await scene(t)
  const lots = [-98, -90, -82, -74].map(z => ({ kind: 'parking', x: 160, z, turn: 1 }))
  visits.index(lots, [...lots,
    { kind: 'bench', x: 152, z: -74, turn: 0 },
    { kind: 'fountain', x: 144, z: -98, turn: 2 },
  ])
  destinations(136, -90, -82)

  // Eight samples a second across several 120-second traffic cycles, then
  // resume after a long absence without replaying the skipped frames.
  for (let time = 0; time < 480; time += .125) frame(time)
  camera.position.x = 1400
  camera.updateMatrixWorld()
  frame(480, { visible: [] })
  assert.ok(!cars.root.visible && !visits.root.visible)
  camera.position.x = 0
  camera.updateMatrixWorld()
  for (let time = 3600; time < 4200; time += .125) frame(time)
  assert.equal(seen.size, 12)
  assertConcurrent()
  visits.index([], [])
  frame(4200)
  assert.ok(visits.active.length>0)
  assert.ok(visits.active.every(v => v.fade.opacity===1))
  frame(4200.225)
  assert.ok(visits.root.visible && visits.active.length>0)
  assert.ok(visits.active.every(v => Math.abs(v.fade.opacity-.5)<1e-6))
  frame(4200.451)
  assert.equal(visits.active.length, 0)
  assert.equal(visits.root.children.length, 0)
  assert.equal(visits.root.visible, false)
})

test('opposing wing lots share the turning street during edits, rain and closing', async t => {
  const { visits, destinations, frame, assertConcurrent } = await scene(t)
  const lots = [64, 88].flatMap(x => [
    { kind: 'parking', x, z: -20, turn: 0 },
    { kind: 'parking', x, z: -4, turn: 2 },
  ])
  function layout(x) {
    visits.index(lots, [...lots,
      { kind: 'bench', x, z: -20, turn: 0 },
      { kind: 'fountain', x, z: -4, turn: 2 },
    ])
  }
  destinations(72, -28, 4)
  layout(80)
  const sides = new Set()
  for (let time = 0; time < 480; time += .125) {
    if (time === 90) layout(96)
    const actors = frame(time, { rain: time >= 150 && time < 240 ? 1 : 0 })
    for (const a of actors) {
      if (a.name === 'guest car' && lots.some(l => Math.hypot(l.x-a.x, l.z-a.z) < 3)) {
        sides.add(Math.sign(a.z+12))
      }
    }
  }
  assert.deepEqual(sides, new Set([-1, 1]))
  assertConcurrent()

  // Resume three minutes before closing. A visit already under way must
  // stay clear of other traffic through the return drive after 23:00.
  const closing = (23-10.5)*3600
  let finishing = false
  for (let time = closing-180; time < closing+240; time += .125) {
    const actors = frame(time, { night: 1 })
    if (time >= closing && actors.some(a => a.name === 'guest car')) finishing = true
  }
  assert.ok(finishing, 'a real guest car must still be present after closing')
  frame(closing+3000, { night: 1 })
  assert.ok(visits.active.every(v => v.passengers.length===5 && v.started))
  // A coach has a full hour after parking, plus its inbound and outbound drives.
  frame(closing+4200, { night: 1 })
  assert.equal(visits.root.children.length, 0)
  assert.equal(visits.root.visible, false)
})
