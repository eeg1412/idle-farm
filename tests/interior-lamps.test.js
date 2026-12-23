import assert from 'node:assert/strict'
import { test } from 'node:test'
import { allocateLamps } from '../src/harbor/interior/lamp-allocation.ts'
import { tierProfiles } from '../src/platform/graphics.ts'

const ceiling = { isCeiling:true, wy:4 }
const tall = { wy:2.1, intensity:2.2 }
const lamp = (uid,roomIndex,options={}) =>
  ({ uid, roomIndex, priority:1, intensity:1, isCeiling:false, wy:1, ...options })
const fill = (count,roomIndex,firstUid) =>
  Array.from({ length:count }, (_,i) => lamp(firstUid+i,roomIndex))
const allocate = (lamps,shadows=false) => allocateLamps(lamps,{ roomCount:3, shadows })
  .map(({ main,shadowed,baked }) => ({ main:main && main.uid, shadowed, baked:baked.map(l => l.uid) }))
const empty = { main:null, shadowed:false, baked:[] }

test('every room ranks its own lamps by priority, intensity and uid', () => {
  const lamps = [
    lamp(5,0), lamp(2,0), lamp(9,0,{ intensity:3 }), lamp(12,0,{ priority:2 }),
    lamp(7,2), lamp(3,2,{ intensity:2 }),
  ]
  const before = [...lamps]
  const rooms = allocate(lamps)
  assert.deepEqual(rooms,[
    { main:12, shadowed:false, baked:[9,2,5] }, empty, { main:3, shadowed:false, baked:[7] },
  ])
  assert.deepEqual(lamps,before)
  assert.deepEqual(allocate([...lamps].reverse()),rooms)
  assert.deepEqual(allocate([]),[empty,empty,empty])
})

test('the main lamp is the best ceiling lamp, then the best tall bright one', () => {
  const lamps = [
    lamp(1,0,ceiling), lamp(2,0,{ ...ceiling, intensity:2 }), lamp(3,0,{ ...tall, priority:9 }),
    lamp(4,1,{ ...tall, wy:2.09, priority:3 }), lamp(5,1,{ ...tall, intensity:2.19 }),
    lamp(6,1,tall), lamp(7,1,{ ...tall, intensity:3 }),
    lamp(8,2), lamp(9,2,{ intensity:2 }),
  ]
  assert.deepEqual(allocate(lamps,true),[
    { main:2, shadowed:true, baked:[3,1] },
    { main:7, shadowed:true, baked:[4,6,5] },
    { main:9, shadowed:false, baked:[8] },
  ])
  assert.deepEqual(allocate(lamps,false),[
    { main:3, shadowed:false, baked:[2,1] },
    { main:4, shadowed:false, baked:[7,6,5] },
    { main:9, shadowed:false, baked:[8] },
  ])
})

for (const shadows of [false,true]) test(`a crowded room keeps every lamp with shadows ${shadows}`, () => {
  const lamps = [...fill(39,0,1), lamp(40,0,ceiling)]
  const [room] = allocate(lamps,shadows)
  assert.equal(room.main,shadows ? 40 : 1)
  assert.equal(room.baked.length,39)
  assert.deepEqual([room.main,...room.baked].sort((a,b) => a-b),lamps.map(l => l.uid))
})

for (const shadows of [false,true]) test(`changing one room leaves the others alone with shadows ${shadows}`, () => {
  const others = [...fill(20,1,21), lamp(50,1,ceiling), ...fill(3,2,41)]
  const alone = allocate(others,shadows)
  const crowd = fill(40,0,100).map(l => ({ ...l, ...ceiling, priority:9, intensity:8 }))
  assert.deepEqual(allocate([...crowd,...others],shadows).slice(1),alone.slice(1))
  const brighter = crowd.map(l => l.uid===139 ? { ...l, intensity:9 } : l)
  const after = allocate([...brighter,...others],shadows)
  assert.equal(after[0].main,139)
  assert.deepEqual(after.slice(1),alone.slice(1))
})

test('lamps outside every room are skipped', () => {
  assert.deepEqual(allocate([lamp(1,-1,ceiling), lamp(2,3), lamp(3,1)],true),[
    empty, { main:3, shadowed:false, baked:[] }, empty,
  ])
})

for (const shadows of [false,true]) test(`placement preview matches the confirmed lamps with shadows ${shadows}`, () => {
  const placed = [
    ...fill(16,0,1), lamp(17,0,ceiling),
    ...fill(2,1,18), lamp(20,1,ceiling),
  ]
  const compare = (preview,confirmed) => {
    const rename = uid => uid===Number.MAX_SAFE_INTEGER ? 21 : uid
    const seen = allocate(preview,shadows)
      .map(({ main,shadowed,baked }) => ({ main:rename(main), shadowed, baked:baked.map(rename) }))
    assert.deepEqual(seen,allocate(confirmed,shadows))
  }
  for (const roomIndex of [0,1,2]) for (const shape of [{}, { intensity:5 }, tall, ceiling]) {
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

test('the low tier turns the lamp shadows off', () => {
  const shadows = Object.fromEntries(Object.entries(tierProfiles).map(([tier,p]) => [tier,p.interiorLampShadows]))
  assert.deepEqual(shadows,{ high:true, medium:true, low:false })
  for (const [tier,main] of [['high',2],['medium',2],['low',1]]) {
    const lamps = [lamp(1,0,{ priority:5 }), lamp(2,0,ceiling)]
    const [room] = allocate(lamps,tierProfiles[tier].interiorLampShadows)
    assert.equal(room.main,main)
    assert.equal(room.shadowed,tier!=='low')
  }
})
