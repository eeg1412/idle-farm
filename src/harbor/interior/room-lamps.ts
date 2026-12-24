import * as T from 'three'
import { roomRects, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { RoomLightVolume, volumeFacings, volumeLevelHeight, volumeLevels } from './light-volume.ts'
import { RoomShadows, shadowFar, shadowNear } from './room-shadows.ts'

// World units per layout cell. Kept here so materials.ts can import this file
// without a cycle; everyone else reads it from materials.ts.
export const cellSize = 2

export type RoomLightBounds = { minX: number; minZ: number; maxX: number; maxZ: number }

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

export type RoomLamps = {
  // Evaluated per pixel, with a highlight. The others only add diffuse light.
  main: RoomLampLight | null
  // Gives the main lamp a shadow and a downward cone.
  shadowed: boolean
  baked: readonly RoomLampLight[]
  bounce: { r: number; g: number; b: number }
}

// Lamp table. Each of the first rows describes one room:
// 0 bounds, 1 (bounce rgb, shadow radius), 2 (main position, distance),
// 3 (main rgb, decay), 4 shadow view edges, 5 (shadowed, tile column, tile row,
// has baked lamps). The rows below map every layout cell to its room.
const roomTexels = 6
const channels = 4
// Everything the shadow map depends on: filter radius, position, view edges, flag.
const shadowSlots = [7, 8, 9, 10, 16, 17, 18, 19, 20]
const shadowedSlot = 20

const darkRoom: RoomLamps = { main: null, shadowed: false, baked: [], bounce: { r: 0, g: 0, b: 0 } }

export class RoomLighting {
  // Never lights anything by itself. It makes three draw and bind the shadow atlas.
  readonly light: T.SpotLight
  readonly uniforms: { uRoomLamps: { value: T.DataTexture }; uRoomVolume: { value: T.Data3DTexture } }
  readonly declarations: string
  // Identifies the constants compiled into the declarations.
  readonly programKey: string
  private readonly table: T.DataTexture
  private readonly volume: RoomLightVolume
  private readonly shadows: RoomShadows
  private readonly bounds: RoomLightBounds[]
  private readonly data: Float32Array
  private readonly next = new Float32Array(roomTexels * channels)
  private readonly rowLength: number
  private tableDirty = false
  private shadowsDirty = false

  constructor(layout: HouseLayoutDef) {
    const { rooms } = layout
    const width = Math.max(layout.width, roomTexels)
    const height = rooms.length + layout.depth
    this.rowLength = width * channels
    this.data = new Float32Array(this.rowLength * height)
    rooms.forEach((room, index) => {
      for (const rect of roomRects(room)) {
        for (let z = rect.z; z < rect.z + rect.d; z++) {
          if (z < 0 || z >= layout.depth) continue
          for (let x = rect.x; x < rect.x + rect.w; x++) {
            if (x < 0 || x >= layout.width) continue
            this.data[(rooms.length + z) * this.rowLength + x * channels] = index
          }
        }
      }
    })

    this.bounds = rooms.map((_, index) => roomLightBounds(layout, index))
    this.shadows = new RoomShadows(rooms.length)
    this.volume = new RoomLightVolume(layout)
    rooms.forEach((_, index) => this.setRoom(index, darkRoom))
    this.tableDirty = false

    // DataTexture already defaults to nearest filtering without mipmaps.
    this.table = new T.DataTexture(this.data, width, height, T.RGBAFormat, T.FloatType)
    this.table.name = 'interior-room-lamps'
    this.table.needsUpdate = true
    this.uniforms = { uRoomLamps: { value: this.table }, uRoomVolume: { value: this.volume.texture } }

    this.light = new T.SpotLight(0xffffff, 0)
    this.light.name = 'interior-room-shadows'
    this.light.castShadow = true
    this.light.shadow = this.shadows as unknown as T.SpotLightShadow

    const { columns, rows } = this.shadows
    this.programKey = `${rooms.length}:${layout.width}x${layout.depth}:${columns}x${rows}`
    this.declarations = lampDeclarations(layout, columns, rows)
  }

  get hasShadows(): boolean {
    return this.shadows.getViewportCount() > 0
  }

  setRoom(roomIndex: number, { main, shadowed, baked, bounce }: RoomLamps): void {
    const { data, next, shadows } = this
    const bounds = this.bounds[roomIndex]
    const view = shadows.setRoom(roomIndex, shadowed ? main : null, bounds)
    next.fill(0)
    next.set([bounds.minX, bounds.minZ, bounds.maxX, bounds.maxZ], 0)
    next.set([bounce.r, bounce.g, bounce.b, view ? shadows.radiusOf(view) : 0], 4)
    if (main) {
      next.set([main.x, main.y, main.z, main.distance], 8)
      next.set([main.r, main.g, main.b, main.decay], 12)
    }
    if (view) next.set([view.minX, view.minZ, view.maxX, view.maxZ], 16)
    next.set([view ? 1 : 0, shadows.column(roomIndex), shadows.row(roomIndex), baked.length > 0 ? 1 : 0], 20)

    const row = roomIndex * this.rowLength
    if (next.some((value, i) => value !== data[row + i])) {
      const drawn = next[shadowedSlot] > 0 || data[row + shadowedSlot] > 0
      if (drawn && shadowSlots.some(slot => next[slot] !== data[row + slot])) this.shadowsDirty = true
      data.set(next, row)
      this.tableDirty = true
    }
    this.volume.setRoom(roomIndex, baked)
  }

  commit(): boolean {
    if (this.tableDirty) this.table.needsUpdate = true
    this.tableDirty = false
    this.volume.commit()
    const redraw = this.shadowsDirty
    this.shadowsDirty = false
    return redraw
  }

  setShadowTileSize(size: number): boolean {
    if (!this.shadows.setTileSize(size)) return false
    // The filter radius is in texels, so it follows the tile size.
    this.shadows.eachView((roomIndex, view) => {
      this.data[roomIndex * this.rowLength + 7] = this.shadows.radiusOf(view)
    })
    this.table.needsUpdate = true
    return true
  }

  releaseShadowMap(): void {
    this.shadows.releaseMap()
  }

  dispose(): void {
    this.shadows.releaseMap()
    this.table.dispose()
    this.volume.dispose()
  }
}

const float = (value: number) => value.toFixed(6)

// Belongs right before main(), after all of three's own declarations.
function lampDeclarations(layout: HouseLayoutDef, columns: number, rows: number): string {
  const { width, depth, rooms } = layout
  return /* glsl */ `
uniform highp sampler2D uRoomLamps;
uniform highp sampler3D uRoomVolume;
const vec2 roomHouseHalf = vec2( ${float(width)}, ${float(depth)} );
const ivec2 roomGridMax = ivec2( ${width - 1}, ${depth - 1} );

float interiorRectMask( vec4 bounds, vec2 worldXZ ) {
  float mx = smoothstep( bounds.x - 0.02, bounds.x + 0.06, worldXZ.x )
           * ( 1.0 - smoothstep( bounds.z - 0.06, bounds.z + 0.02, worldXZ.x ) );
  float mz = smoothstep( bounds.y - 0.02, bounds.y + 0.06, worldXZ.y )
           * ( 1.0 - smoothstep( bounds.w - 0.06, bounds.w + 0.02, worldXZ.y ) );
  return mx * mz;
}

int roomLampRowAtCell( ivec2 cell ) {
  return int( texelFetch( uRoomLamps, ivec2( cell.x, ${rooms.length} + cell.y ), 0 ).r + 0.5 );
}

vec4 roomCellWallBounds( ivec2 cell, int row ) {
  vec2 cellMin = vec2( cell ) * ${float(cellSize)} - roomHouseHalf;
  vec2 cellMax = cellMin + ${float(cellSize)};
  float minX = cell.x == 0
    ? cellMin.x - 0.1
    : ( roomLampRowAtCell( cell + ivec2( -1, 0 ) ) != row ? cellMin.x : -1e4 );
  float minZ = cell.y == 0
    ? cellMin.y - 0.1
    : ( roomLampRowAtCell( cell + ivec2( 0, -1 ) ) != row ? cellMin.y : -1e4 );
  float maxX = cell.x == ${width - 1}
    ? cellMax.x + 0.1
    : ( roomLampRowAtCell( cell + ivec2( 1, 0 ) ) != row ? cellMax.x : 1e4 );
  float maxZ = cell.y == ${depth - 1}
    ? cellMax.y + 0.1
    : ( roomLampRowAtCell( cell + ivec2( 0, 1 ) ) != row ? cellMax.y : 1e4 );
  return vec4( minX, minZ, maxX, maxZ );
}

float interiorCellMask( ivec2 cell, int row, vec2 worldXZ ) {
  return interiorRectMask( roomCellWallBounds( cell, row ), worldXZ );
}

vec3 roomBounceIrradiance( vec3 bounce, float worldNormalY ) {
  float bounceHemi = 0.72 + 0.28 * max( worldNormalY, -0.2 );
  return ( bounce / ( 1.0 + 0.35 * max3( bounce ) ) ) * bounceHemi;
}

vec4 roomVolumeTexel( vec2 volumeUv, float volumeLayer, float facing ) {
  float slice = ( volumeLayer + facing * ${float(volumeLevels)} ) / ${float(volumeLevels * volumeFacings)};
  return textureLod( uRoomVolume, vec3( volumeUv, slice ), 0.0 );
}

#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
float roomLampShadow( vec3 fromLamp, vec4 viewEdges, vec2 tile, float radius ) {
  float lit = 1.0;
  float drop = - fromLamp.y;
  if ( drop > ${float(shadowNear)} ) {
    vec2 tileUv = ( fromLamp.xz / drop - viewEdges.xy ) / ( viewEdges.zw - viewEdges.xy );
    tileUv.y = 1.0 - tileUv.y;
    vec2 toEdge = min( tileUv, 1.0 - tileUv );
    float inside = smoothstep( 0.0, 0.04, min( toEdge.x, toEdge.y ) );
    if ( inside > 0.0 ) {
      float lampDepth = ( ${float(shadowFar)} - ${float(shadowNear * shadowFar)} / drop ) / ${float(shadowFar - shadowNear)};
      vec2 atlasGrid = vec2( ${float(columns)}, ${float(rows)} );
      float shade = getShadow( spotShadowMap[ 0 ], spotLightShadows[ 0 ].shadowMapSize * atlasGrid, spotLightShadows[ 0 ].shadowIntensity, spotLightShadows[ 0 ].shadowBias, radius, vec4( ( tile + tileUv ) / atlasGrid, lampDepth, 1.0 ) );
      lit = mix( 1.0, shade, inside );
    }
  }
  return lit;
}
#endif
`
}

// Belongs in main() after lights_fragment_begin. Adds the main lamp to the
// direct light and leaves roomIrradiance, roomBounce and roomPeak in scope.
// Without the clip, a pixel inside a wall still counts as part of its room.
export function roomLampChunk(clipped: boolean): string {
  return /* glsl */ `
vec3 roomIrradiance = vec3( 0.0 );
float roomPeak = 0.0;
ivec2 roomCell = clamp( ivec2( floor( ( vInteriorWorldPos.xz + roomHouseHalf ) / ${float(cellSize)} ) ), ivec2( 0 ), roomGridMax );
int roomRow = roomLampRowAtCell( roomCell );
vec4 roomTone = texelFetch( uRoomLamps, ivec2( 1, roomRow ), 0 );
float roomMask = ${clipped ? 'interiorCellMask( roomCell, roomRow, vInteriorWorldPos.xz )' : '1.0'};
vec3 roomBounce = roomTone.rgb * roomMask;
#if defined( RE_Direct )
if ( roomMask > 0.0 ) {
  vec3 roomNormal = inverseTransformDirection( geometryNormal, viewMatrix );
  vec4 roomLampSource = texelFetch( uRoomLamps, ivec2( 2, roomRow ), 0 );
  vec4 roomLampColor = texelFetch( uRoomLamps, ivec2( 3, roomRow ), 0 );
  vec4 roomLampTile = texelFetch( uRoomLamps, ivec2( 5, roomRow ), 0 );

  vec3 toRoomLamp = roomLampSource.xyz - vInteriorWorldPos;
  float roomLampDistance = max( length( toRoomLamp ), 0.0001 );
  vec3 roomLampLight = roomLampColor.rgb * ( getDistanceAttenuation( roomLampDistance, roomLampSource.w, roomLampColor.a ) * roomMask );
  if ( roomLampTile.x > 0.5 ) {
    roomLampLight *= smoothstep( ${float(Math.cos(Math.PI * 0.48))}, ${float(Math.cos(Math.PI * 0.36))}, toRoomLamp.y / roomLampDistance );
  }
  roomPeak = max3( roomLampLight );
  if ( roomPeak > 0.0 ) {
    #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
      if ( roomLampTile.x > 0.5 && receiveShadow ) {
        vec4 roomViewEdges = texelFetch( uRoomLamps, ivec2( 4, roomRow ), 0 );
        vec3 fromRoomLamp = vInteriorWorldPos + roomNormal * spotLightShadows[ 0 ].shadowNormalBias - roomLampSource.xyz;
        roomLampLight *= roomLampShadow( fromRoomLamp, roomViewEdges, roomLampTile.yz, roomTone.a );
      }
    #endif
    directLight.color = roomLampLight;
    directLight.direction = normalize( ( viewMatrix * vec4( toRoomLamp, 0.0 ) ).xyz );
    directLight.visible = true;
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }

  if ( roomLampTile.w > 0.5 ) {
    // Filtering must not reach the voxels of the room behind the wall.
    vec4 roomWallBounds = roomCellWallBounds( roomCell, roomRow );
    vec2 volumeXZ = clamp( vInteriorWorldPos.xz, roomWallBounds.xy + 0.125, roomWallBounds.zw - 0.125 );
    vec2 volumeUv = volumeXZ / ( 2.0 * roomHouseHalf ) + 0.5;
    float volumeLayer = clamp( vInteriorWorldPos.y / ${float(volumeLevelHeight)} + 0.5, 0.5, ${float(volumeLevels - 0.5)} );
    vec4 facingX = roomVolumeTexel( volumeUv, volumeLayer, roomNormal.x < 0.0 ? 1.0 : 0.0 );
    vec4 facingY = roomVolumeTexel( volumeUv, volumeLayer, 2.0 );
    vec4 facingZ = roomVolumeTexel( volumeUv, volumeLayer, roomNormal.z < 0.0 ? 4.0 : 3.0 );
    roomIrradiance = ( abs( roomNormal.x ) * facingX.rgb + max( roomNormal.y, 0.0 ) * facingY.rgb + abs( roomNormal.z ) * facingZ.rgb ) * roomMask;
    roomPeak = max( roomPeak, facingY.a * roomMask );
  }
}
#endif
`
}
