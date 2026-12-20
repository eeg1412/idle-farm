import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

let server, capacityFor, activeCapacity, returnCapacity, nextStop, reschedule, parkingStyle
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ capacityFor, activeCapacity, returnCapacity, nextStop, reschedule, parkingStyle } =
    await server.ssrLoadModule('/src/harbor/parking-schedule.ts'))
})
after(async () => { await server?.close() })

const stop = x => ({ lot:{ x, z:2 }, bays:[] })
const clear = new Set()

test('arrivals share two bays per lot up to 24, with separate active and checkout limits', () => {
  assert.deepEqual([0,1,4,8,9,11,12,13,80].map(capacityFor),[0,2,8,16,18,22,24,24,24])
  assert.equal(activeCapacity,32)
  assert.equal(returnCapacity,16)
})

test('first dispatch is immediate and other clocks are staggered and repeatable', () => {
  const lots = [1,2,3].map(stop)
  assert.equal(nextStop(lots.values(),10,91,clear),lots[0])
  assert.equal(lots[0].due,10)
  for (const s of lots.slice(1)) assert.ok(s.due>=11 && s.due<16)
  assert.notEqual(lots[1].due,lots[2].due)
  const copy = [1,2,3].map(stop)
  nextStop(copy,10,91,clear)
  assert.deepEqual(copy,lots)
})

test('oldest due lot leads regardless of map order and retains priority while unavailable', () => {
  const [a,b,c] = [1,2,3].map(stop)
  a.due = 9
  b.due = 4
  c.due = 1
  const lots = [a,b,c]
  c.bays = [{},{}]
  assert.equal(nextStop(lots,10,0,new Set(['2,2'])),a)
  assert.equal(nextStop(lots,10,0,clear),b)
  c.bays[0] = undefined
  assert.equal(nextStop(lots,10,0,clear),c)
  assert.equal(c.due,1)
})

test('failure frees the next dispatch and retries sooner than a successful booking', () => {
  const [a,b] = [1,2].map(stop)
  a.due = 2
  b.due = 3
  reschedule(a,10,101,false)
  assert.equal(a.attempts,1)
  assert.ok(a.due>=11 && a.due<13)
  assert.equal(nextStop([a,b],10,0,clear),b)
  reschedule(b,10,102,true)
  assert.equal(nextStop([a,b],a.due-.01,0,clear),undefined)
  const retry = a.due
  assert.equal(nextStop([a,b],retry,0,clear),a)
  reschedule(a,retry,103,true)
  assert.equal(a.attempts,0)
  assert.ok(a.due>=retry+6 && a.due<retry+12)
})

test('empty lots preserve first-arrival styles and equal chances within each fleet', () => {
  const counts = Array(28).fill(0)
  for (let seed=0;seed<2800;seed++) counts[parkingStyle(seed,0,8)]++
  assert.deepEqual(counts,Array(28).fill(100))
  for (const seed of [24,25,26,27,28,2072,2080]) {
    assert.equal(parkingStyle(seed,0,2),seed%28)
  }
})

test('coach admissions fall during long stays and recover when coaches leave', () => {
  const admitted = new Set()
  const replacements = new Set()
  let total = 0
  for (let seed=24;seed<28000;seed+=28) {
    for (let i=0;i<4;i++) {
      const style = parkingStyle(seed+i,1,8)
      if (style>=24) {
        total++
        admitted.add(style)
      }
      assert.ok(parkingStyle(seed+i,1,2)<24)
      const replacement = parkingStyle(seed+i,2,8)
      assert.ok(replacement>=0 && replacement<24)
      replacements.add(replacement)
      assert.equal(parkingStyle(seed+i,0,8),24+i)
    }
  }
  assert.ok(total>1600 && total<2400)
  assert.equal(admitted.size,4)
  assert.equal(replacements.size,24)
})

test('larger lots retain the 16-bay coach odds and cannot admit a fifth coach', () => {
  const fourth = new Set()
  for (let seed=24;seed<28000;seed+=28) {
    for (let i=0;i<4;i++) {
      const candidate = seed+i
      assert.ok(parkingStyle(candidate,0,0)<24)
      const style = parkingStyle(candidate,3,16)
      assert.equal(parkingStyle(candidate,3,24),style)
      if (style>=24) fourth.add(style)
      assert.ok(parkingStyle(candidate,4,24)<24)
      assert.ok(parkingStyle(candidate,5,24)<24)
    }
  }
  assert.equal(fourth.size,4)
})
