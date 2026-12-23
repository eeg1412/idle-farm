import * as T from 'three'
import type { HouseLayoutDef } from '../../game/house-catalog.ts'
import type { RoomLampLight } from './room-lamps.ts'

const texelsPerCell = 8
const texelSize = 0.25
export const volumeLevels = 12
export const volumeLevelHeight = 0.4
// Slices are stacked by facing: +x, -x, +y, +z, -z. The camera never sees a
// surface that faces down.
export const volumeFacings = 5

const channels = 4
// Half the thickness of an inner wall, whose centre line is the room edge.
const innerWallHalf = 0.14
// Keeps the voxels around a bulb finite.
const nearestDistance = 0.3
const tableSteps = 512

// Matches three's getDistanceAttenuation. Entries run from 0 to reach.
function attenuationTable(distance: number, decay: number, reach: number): Float32Array {
  const table = new Float32Array(tableSteps + 1)
  for (let i = 0; i <= tableSteps; i++) {
    const d = Math.max((i / tableSteps) * reach, nearestDistance)
    let value = 1 / Math.max(d ** decay, 0.01)
    if (distance > 0) {
      const window = Math.max(1 - (d / distance) ** 4, 0)
      value *= window * window
    }
    table[i] = value
  }
  return table
}

// Voxel centres, except for the outermost ones, which sit on the wall face so
// that a lamp hung on that wall lights the wall at the right angle.
function samplePositions(start: number, cells: number, total: number): Float64Array {
  const count = cells * texelsPerCell
  const at = (texel: number) => (start * texelsPerCell + texel) * texelSize - total
  const positions = Float64Array.from({ length: count }, (_, i) => at(i + 0.5))
  positions[0] = at(0) + (start === 0 ? 0 : innerWallHalf)
  positions[count - 1] = at(count) - (start + cells === total ? 0 : innerWallHalf)
  return positions
}

function sameLamps(a: readonly RoomLampLight[], b: readonly RoomLampLight[]): boolean {
  return a.length === b.length && a.every((lamp, i) => {
    const other = b[i]
    return lamp.x === other.x && lamp.y === other.y && lamp.z === other.z &&
      lamp.distance === other.distance && lamp.decay === other.decay &&
      lamp.r === other.r && lamp.g === other.g && lamp.b === other.b
  })
}

// Diffuse lamp light of the whole house. rgb is the irradiance on a surface
// with that facing, alpha the brightest single lamp regardless of facing.
export class RoomLightVolume {
  readonly texture: T.Data3DTexture
  private readonly layout: HouseLayoutDef
  private readonly data: Uint16Array
  private readonly width: number
  private readonly height: number
  private readonly lamps: (readonly RoomLampLight[])[]
  private dirty = false

  constructor(layout: HouseLayoutDef) {
    this.layout = layout
    this.width = layout.width * texelsPerCell
    this.height = layout.depth * texelsPerCell
    const depth = volumeFacings * volumeLevels
    this.data = new Uint16Array(this.width * this.height * depth * channels)
    this.lamps = layout.rooms.map(() => [])

    this.texture = new T.Data3DTexture(this.data, this.width, this.height, depth)
    this.texture.name = 'interior-room-light'
    this.texture.format = T.RGBAFormat
    // Phones may not filter 32-bit floats.
    this.texture.type = T.HalfFloatType
    this.texture.minFilter = T.LinearFilter
    this.texture.magFilter = T.LinearFilter
    this.texture.needsUpdate = true
  }

  setRoom(roomIndex: number, lamps: readonly RoomLampLight[]): void {
    if (sameLamps(this.lamps[roomIndex], lamps)) return
    this.lamps[roomIndex] = lamps.map(lamp => ({ ...lamp }))
    this.bake(roomIndex)
    this.dirty = true
  }

  commit(): void {
    if (!this.dirty) return
    this.dirty = false
    this.texture.needsUpdate = true
  }

  dispose(): void {
    this.texture.dispose()
  }

  private bake(roomIndex: number): void {
    const { layout, data, width, height } = this
    const room = layout.rooms[roomIndex]
    const lamps = this.lamps[roomIndex]
    const xs = samplePositions(room.x, room.w, layout.width)
    const zs = samplePositions(room.z, room.d, layout.depth)
    // Only an unbounded lamp needs the size of the house.
    const farthest = 2 * (layout.width + layout.depth) + volumeLevels
    const reaches = lamps.map(lamp => lamp.distance > 0 ? lamp.distance : farthest)
    const tables = lamps.map((lamp, i) => attenuationTable(lamp.distance, lamp.decay, reaches[i]))
    const peaks = lamps.map(lamp => Math.max(lamp.r, lamp.g, lamp.b))

    const sum = new Float64Array(volumeFacings * 3)
    const facingStride = volumeLevels * height * width * channels
    const firstColumn = room.x * texelsPerCell
    const firstRow = room.z * texelsPerCell

    for (let level = 0; level < volumeLevels; level++) {
      const y = level * volumeLevelHeight
      for (let row = 0; row < zs.length; row++) {
        let offset = ((level * height + firstRow + row) * width + firstColumn) * channels
        for (let column = 0; column < xs.length; column++, offset += channels) {
          sum.fill(0)
          let peak = 0
          for (let i = 0; i < lamps.length; i++) {
            const lamp = lamps[i]
            const dx = lamp.x - xs[column]
            const dy = lamp.y - y
            const dz = lamp.z - zs[row]
            const length = Math.sqrt(dx * dx + dy * dy + dz * dz)
            const step = (Math.max(length, nearestDistance) / reaches[i]) * tableSteps
            if (step >= tableSteps) continue
            const entry = Math.floor(step)
            const table = tables[i]
            const attenuation = table[entry] + (table[entry + 1] - table[entry]) * (step - entry)
            peak = Math.max(peak, peaks[i] * attenuation)
            if (length === 0) continue
            const scale = attenuation / length
            for (let facing = 0; facing < volumeFacings; facing++) {
              const along = facing === 0 ? dx : facing === 1 ? -dx : facing === 2 ? dy : facing === 3 ? dz : -dz
              if (along <= 0) continue
              sum[facing * 3] += lamp.r * along * scale
              sum[facing * 3 + 1] += lamp.g * along * scale
              sum[facing * 3 + 2] += lamp.b * along * scale
            }
          }
          const alpha = T.DataUtils.toHalfFloat(peak)
          for (let facing = 0; facing < volumeFacings; facing++) {
            const texel = offset + facing * facingStride
            data[texel] = T.DataUtils.toHalfFloat(sum[facing * 3])
            data[texel + 1] = T.DataUtils.toHalfFloat(sum[facing * 3 + 1])
            data[texel + 2] = T.DataUtils.toHalfFloat(sum[facing * 3 + 2])
            data[texel + 3] = alpha
          }
        }
      }
    }
  }
}
