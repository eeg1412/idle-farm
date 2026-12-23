import * as T from 'three'
import type { HouseLayoutDef } from '../../game/house-catalog.ts'

// World units per layout cell. Kept here so materials.ts can import this file
// without a cycle; everyone else reads it from materials.ts.
export const cellSize = 2

export const ROOM_LAMP_CAPACITY = 14

export type RoomLightBounds = { minX: number; minZ: number; maxX: number; maxZ: number }

// World space. rgb is the linear colour times the intensity.
export type RoomLampLight = {
  x: number
  y: number
  z: number
  distance: number
  r: number
  g: number
  b: number
  decay: number
}

export function roomLightBounds(layout: HouseLayoutDef, roomIndex: number): RoomLightBounds {
  const W = layout.width
  const D = layout.depth
  const room = layout.rooms[roomIndex]
  // Interior faces of the exterior walls stay at ±W / ±D; the pad keeps lights off the outer facade & lawn.
  const extPad = 0.1
  const rawMinX = room.x * cellSize - W
  const rawMaxX = (room.x + room.w) * cellSize - W
  const rawMinZ = room.z * cellSize - D
  const rawMaxZ = (room.z + room.d) * cellSize - D
  return {
    minX: room.x === 0 ? rawMinX - extPad : rawMinX,
    minZ: room.z === 0 ? rawMinZ - extPad : rawMinZ,
    maxX: room.x + room.w === W ? rawMaxX + extPad : rawMaxX,
    maxZ: room.z + room.d === D ? rawMaxZ + extPad : rawMaxZ,
  }
}

// Texture rows [0, rooms): bounds, (bounce rgb, lamp count), then two texels
// per lamp: (position, distance), (rgb, decay). Rows [rooms, rooms + depth)
// map each layout cell to its room index in the red channel.
const headerTexels = 2
const lampTexels = 2
const channels = 4

export class RoomLampTable {
  readonly texture: T.DataTexture
  readonly roomCount: number
  private readonly data: Float32Array
  private readonly submitted: Float32Array
  private readonly rowLength: number

  constructor(layout: HouseLayoutDef) {
    const width = Math.max(layout.width, headerTexels + lampTexels * ROOM_LAMP_CAPACITY)
    const rooms = layout.rooms
    const height = rooms.length + layout.depth
    this.roomCount = rooms.length
    this.rowLength = width * channels
    this.data = new Float32Array(this.rowLength * height)

    rooms.forEach((room, index) => {
      const { minX, minZ, maxX, maxZ } = roomLightBounds(layout, index)
      this.data.set([minX, minZ, maxX, maxZ], index * this.rowLength)
      for (let z = room.z; z < room.z + room.d; z++) {
        for (let x = room.x; x < room.x + room.w; x++) {
          this.data[(rooms.length + z) * this.rowLength + x * channels] = index
        }
      }
    })
    this.submitted = this.data.slice()

    // DataTexture already defaults to nearest filtering without mipmaps.
    this.texture = new T.DataTexture(this.data, width, height, T.RGBAFormat, T.FloatType)
    this.texture.name = 'interior-room-lamps'
    this.texture.needsUpdate = true
  }

  setRoom(
    roomIndex: number,
    lamps: readonly RoomLampLight[],
    bounce: { r: number; g: number; b: number },
  ): void {
    const { data } = this
    const row = roomIndex * this.rowLength
    const count = Math.min(lamps.length, ROOM_LAMP_CAPACITY)
    let offset = row + channels
    data[offset++] = bounce.r
    data[offset++] = bounce.g
    data[offset++] = bounce.b
    data[offset++] = count
    for (let i = 0; i < count; i++) {
      const lamp = lamps[i]
      data[offset++] = lamp.x
      data[offset++] = lamp.y
      data[offset++] = lamp.z
      data[offset++] = lamp.distance
      data[offset++] = lamp.r
      data[offset++] = lamp.g
      data[offset++] = lamp.b
      data[offset++] = lamp.decay
    }
    data.fill(0, offset, row + this.rowLength)
  }

  commit(): boolean {
    const { data, submitted } = this
    if (data.every((value, i) => value === submitted[i])) return false
    submitted.set(data)
    this.texture.needsUpdate = true
    return true
  }

  dispose(): void {
    this.texture.dispose()
  }
}

// Fragment-side lookup. Only texelFetch is used, so neither float filtering
// nor implicit derivatives are needed inside the lamp loop.
export function roomLampLookup(roomCount: number, width: number, depth: number): string {
  return /* glsl */ `
uniform highp sampler2D uRoomLamps;
int roomLampRow( vec2 worldXZ ) {
  vec2 cell = floor( ( worldXZ + vec2( ${width.toFixed(1)}, ${depth.toFixed(1)} ) ) / ${cellSize.toFixed(1)} );
  cell = clamp( cell, vec2( 0.0 ), vec2( ${(width - 1).toFixed(1)}, ${(depth - 1).toFixed(1)} ) );
  return int( texelFetch( uRoomLamps, ivec2( int( cell.x ), ${roomCount} + int( cell.y ) ), 0 ).r + 0.5 );
}
`
}

// Expects interiorRoomRow, interiorRoomInfo, interiorRoomMask and
// interiorPointLitPeak in scope. The loop must stay out of three's unroller.
export const roomLampLoop = /* glsl */ `
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
  if ( interiorRoomMask > 0.0 ) {
    int roomLampCount = int( interiorRoomInfo.a + 0.5 );
    PointLight roomLamp;
    for ( int j = 0; j < ${ROOM_LAMP_CAPACITY}; j ++ ) {
      if ( j >= roomLampCount ) break;
      vec4 lampSource = texelFetch( uRoomLamps, ivec2( ${headerTexels} + ${lampTexels} * j, interiorRoomRow ), 0 );
      vec4 lampColor = texelFetch( uRoomLamps, ivec2( ${headerTexels + 1} + ${lampTexels} * j, interiorRoomRow ), 0 );
      roomLamp.position = ( viewMatrix * vec4( lampSource.xyz, 1.0 ) ).xyz;
      roomLamp.distance = lampSource.w;
      roomLamp.color = lampColor.rgb;
      roomLamp.decay = lampColor.a;
      getPointLightInfo( roomLamp, geometryPosition, directLight );
      if ( directLight.visible ) {
        directLight.color *= interiorRoomMask;
        interiorPointLitPeak = max( interiorPointLitPeak, max3( directLight.color ) );
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
      }
    }
  }
#endif
`
