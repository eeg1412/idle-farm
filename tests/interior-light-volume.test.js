import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { houseLayouts } from '../src/game/house-catalog.ts'
import { RoomLightVolume } from '../src/harbor/interior/light-volume.ts'

const layout = houseLayouts.villa
const levels = 12
const facings = { east:0, west:1, up:2, south:3, north:4 }
const lamp = (options={}) => ({ x:-6, y:3, z:-5, distance:9, decay:1.6, r:2, g:1, b:.5, ...options })
const bake = (volume,room,lamps) => { volume.setRoom(room,lamps); volume.commit() }

function texel(volume,column,row,level,facing) {
  const { data,width,height } = volume.texture.image
  const start = (((facing*levels+level)*height+row)*width+column)*4
  return Array.from(data.subarray(start,start+4),T.DataUtils.fromHalfFloat)
}
const pointOf = (column,row,level) =>
  ({ x:(column+.5)/4-layout.width, y:level*.4, z:(row+.5)/4-layout.depth })

// Same falloff as three's getDistanceAttenuation.
function falloff({ distance,decay },d) {
  const window = Math.max(1-(d/distance)**4,0)
  return window*window/Math.max(d**decay,.01)
}
function irradiance(lamps,point,normal) {
  const sum = [0,0,0]
  for (const l of lamps) {
    const toLamp = [l.x-point.x,l.y-point.y,l.z-point.z]
    const d = Math.hypot(...toLamp)
    const cosine = Math.max(toLamp.reduce((dot,v,i) => dot+v*normal[i],0)/d,0)
    ;[l.r,l.g,l.b].forEach((c,i) => { sum[i] += c*falloff(l,d)*cosine })
  }
  return sum
}
function close(actual,expected) {
  expected.forEach((value,i) => assert.ok(Math.abs(actual[i]-value)<=.005*value+1e-4,`${actual} != ${expected}`))
}
function roomData(volume,index) {
  const { x,z,w,d } = layout.rooms[index]
  const out = []
  for (let facing=0; facing<5; facing++) for (let level=0; level<levels; level++)
    for (let row=z*8; row<(z+d)*8; row++) for (let column=x*8; column<(x+w)*8; column++)
      out.push(...texel(volume,column,row,level,facing))
  return out
}

test('a floor voxel holds the direct light of the lamp for every facing', () => {
  const volume = new RoomLightVolume(layout)
  const source = lamp()
  bake(volume,0,[source])
  const point = pointOf(14,20,0)
  const normals = { east:[1,0,0], west:[-1,0,0], up:[0,1,0], south:[0,0,1], north:[0,0,-1] }
  const peak = source.r*falloff(source,Math.hypot(source.x-point.x,source.y,source.z-point.z))
  for (const [name,normal] of Object.entries(normals)) {
    const stored = texel(volume,14,20,0,facings[name])
    close(stored,[...irradiance([source],point,normal),peak])
  }
})

test('lamps stay inside their own room', () => {
  const volume = new RoomLightVolume(layout)
  bake(volume,0,[lamp()])
  const before = roomData(volume,0)
  // Right behind the wall between the two rooms.
  bake(volume,1,[lamp({ x:-1.8 })])
  assert.deepEqual(roomData(volume,0),before)
  bake(volume,0,[])
  assert.ok(roomData(volume,0).every(value => value===0))
  assert.ok(roomData(volume,1).some(value => value>0))
})

test('an unchanged lamp list neither bakes nor uploads again', () => {
  const volume = new RoomLightVolume(layout)
  bake(volume,0,[lamp(),lamp({ x:-4 })])
  const { version } = volume.texture
  bake(volume,0,[lamp(),lamp({ x:-4 })])
  bake(volume,1,[])
  assert.equal(volume.texture.version,version)
  bake(volume,0,[lamp(),lamp({ x:-4, g:1.5 })])
  assert.equal(volume.texture.version,version+1)
})

test('all forty lamps of a crowded room add up', () => {
  const volume = new RoomLightVolume(layout)
  const lamps = Array.from({ length:40 },(_,i) => lamp({ x:-9+(i%8)*.8, z:-9+Math.floor(i/8)*2, y:1+(i%3) }))
  bake(volume,0,lamps)
  close(texel(volume,14,20,0,facings.up),irradiance(lamps,pointOf(14,20,0),[0,1,0]))
})

test('clearing the lamps leaves no light behind', () => {
  const volume = new RoomLightVolume(layout)
  bake(volume,0,[lamp(),lamp({ y:1 })])
  assert.ok(volume.texture.image.data.some(value => value!==0))
  bake(volume,0,[])
  assert.ok(volume.texture.image.data.every(value => value===0))
})
