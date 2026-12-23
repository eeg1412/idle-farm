import assert from 'node:assert/strict'
import { test } from 'node:test'
import { allocateLamps } from '../src/harbor/interior/lamp-allocation.ts'
import { tierProfiles } from '../src/platform/graphics.ts'

const poolSize = 14
const limits = { roomCount:3, shadowSlots:0, roomCapacity:14, poolSize }
const lamp = (uid,roomIndex,options={}) =>
  ({ uid, roomIndex, priority:1, intensity:1, isCeiling:false, wy:1, ...options })
const fill = (count,roomIndex,firstUid) =>
  Array.from({ length:count }, (_,i) => lamp(firstUid+i,roomIndex))
const uids = lamps => lamps.map(l => l.uid)
const layout = ({ spots,rooms,pool }) => ({ spots:uids(spots), rooms:rooms.map(uids), pool:uids(pool) })

test('every room ranks its own lamps by priority, intensity and uid', () => {
  const lamps = [
    lamp(5,0), lamp(2,0), lamp(9,0,{ intensity:3 }), lamp(12,0,{ priority:2 }),
    lamp(7,2), lamp(3,2,{ intensity:2 }),
  ]
  const before = [...lamps]
  const { spots,rooms } = layout(allocateLamps(lamps,limits))
  assert.deepEqual(spots,[])
  assert.deepEqual(rooms,[[12,9,2,5],[],[3,7]])
  assert.deepEqual(lamps,before)
  assert.deepEqual(layout(allocateLamps([...lamps].reverse(),limits)).rooms,rooms)
})

test('a crowded room does not take lamps from the others', () => {
  const quiet = [lamp(100,1), lamp(101,2), lamp(102,2)]
  const alone = layout(allocateLamps(quiet,limits)).rooms
  const crowd = fill(40,0,1).map(l => ({ ...l, priority:9, intensity:8 }))
  const { rooms } = layout(allocateLamps([...crowd,...quiet],limits))
  assert.equal(rooms[0].length,14)
  assert.deepEqual(rooms.slice(1),alone.slice(1))
  assert.deepEqual(rooms.slice(1),[[100],[101,102]])
})

test('brightening a lamp leaves the point lamps of other rooms alone', () => {
  const lamps = [...fill(20,0,1), ...fill(20,1,21), ...fill(3,2,41)]
  const before = layout(allocateLamps(lamps,limits)).rooms
  const brighter = lamps.map(l => l.uid===20 ? { ...l, intensity:2 } : l)
  const after = layout(allocateLamps(brighter,limits)).rooms
  assert.equal(before[0].includes(20),false)
  assert.equal(after[0][0],20)
  assert.deepEqual(after.slice(1),before.slice(1))
})

for (const shadowSlots of [0,3]) test(`placement preview matches the confirmed lamps with ${shadowSlots} shadow slots`, () => {
  const placed = [
    ...fill(16,0,1), lamp(17,0,{ isCeiling:true, wy:4 }),
    ...fill(2,1,18), lamp(20,1,{ isCeiling:true, wy:4 }),
  ]
  const options = { ...limits, shadowSlots }
  const compare = (preview,confirmed) => {
    const shown = allocateLamps(preview,options)
    const rename = lamps => uids(lamps).map(uid => uid===Number.MAX_SAFE_INTEGER ? 21 : uid)
    const seen = { spots:rename(shown.spots), rooms:shown.rooms.map(rename), pool:rename(shown.pool) }
    assert.deepEqual(seen,layout(allocateLamps(confirmed,options)))
  }
  for (const roomIndex of [0,1,2]) for (const shape of [{}, { intensity:5 }, { isCeiling:true, wy:4 }]) {
    // The preview is always the last candidate. A new piece has no uid of its own yet.
    compare(
      [...placed, lamp(Number.MAX_SAFE_INTEGER,roomIndex,shape)],
      [...placed, lamp(21,roomIndex,shape)],
    )
    // A moved lamp keeps both its uid and its position in the saved list.
    const moved = lamp(5,roomIndex,shape)
    compare(
      [...placed.filter(l => l.uid!==5), moved],
      placed.map(l => l.uid===5 ? moved : l),
    )
  }
})

test('shadow slots go to ceiling lamps first, then tall bright ones, one per room', () => {
  const ceiling = { isCeiling:true, wy:4 }
  const tall = { wy:2.1, intensity:2.2 }
  const lamps = [
    lamp(1,0,ceiling), lamp(2,0,{ ...ceiling, intensity:2 }), lamp(3,0,{ ...tall, priority:9 }),
    lamp(4,1,{ ...tall, wy:2.09 }), lamp(5,1,{ ...tall, intensity:2.19 }), lamp(6,1,tall),
    lamp(7,2,ceiling),
  ]
  const at = shadowSlots => layout(allocateLamps(lamps,{ ...limits, shadowSlots }))
  assert.deepEqual(at(0).spots,[])
  assert.deepEqual(at(1).spots,[2])
  assert.deepEqual(at(2).spots,[2,7])
  const { spots,rooms,pool } = at(3)
  assert.deepEqual(spots,[2,7,6])
  assert.deepEqual(rooms,[[3,1],[4,5],[]])
  for (const uid of spots) assert.equal(pool.includes(uid),false)
})

test('the shared pool takes one lamp per room in turn', () => {
  const lamps = [
    ...fill(20,0,1).map(l => ({ ...l, priority:5 })),
    lamp(30,1), lamp(31,1),
    lamp(40,2,{ intensity:2 }),
  ]
  const { pool } = layout(allocateLamps(lamps,limits))
  assert.deepEqual(pool,[1,40,30,2,31,3,4,5,6,7,8,9,10,11])
  assert.equal(pool.length,poolSize)
  assert.deepEqual(layout(allocateLamps(lamps.slice(-3),limits)).pool,[40,30,31])
  assert.deepEqual(layout(allocateLamps([],limits)),{ spots:[], rooms:[[],[],[]], pool:[] })
})

test('each graphics tier caps the point lamps per room', () => {
  const lamps = [0,1,2].flatMap(room => fill(20,room,1+room*20))
  for (const [tier,count] of [['high',14],['medium',12],['low',9]]) {
    const roomCapacity = tierProfiles[tier].interiorMaxLamps
    assert.equal(roomCapacity,count)
    const { rooms,pool } = allocateLamps(lamps,{ ...limits, roomCapacity })
    assert.deepEqual(rooms.map(r => r.length),[count,count,count])
    assert.equal(pool.length,poolSize)
  }
})
