import * as T from 'three'
import { brickPlastic, Kit, release, studLighting, studTint } from '../bricks'
import { applyDirectSunFilter, daylightHighlights, directSunLightsChunk } from '../sun-response'
import { bush as makeBush, flower as makeFlower } from '../gardens'
import { parkTree } from '../park-trees'
import { courtyardLayout } from './courtyard'
import { GardenKit } from './garden-light'
import { cellSize, roomLampChunk, type RoomLighting } from './room-lamps'
import { outsideRooms } from './room-shadows'
import { getSurfacePattern } from './surface-patterns'
import {
  defaultDoorId,
  defaultFloorId,
  defaultWallId,
  doorKeyOf,
  roomRects,
  type ExteriorWindowDef,
  type HouseKind,
  type HouseLayoutDef,
  type RoomDef,
} from '../../game/house-catalog.ts'
import type { HouseInterior } from '../../game/house-interior.ts'

export { cellSize }

export function cellToWorld(layout: HouseLayoutDef, x: number, z: number): { wx: number; wz: number } {
  return {
    wx: (x + 0.5) * cellSize - layout.width,
    wz: (z + 0.5) * cellSize - layout.depth,
  }
}

export function worldToCell(layout: HouseLayoutDef, wx: number, wz: number): { x: number; z: number } {
  return {
    x: Math.floor((wx + layout.width) / cellSize),
    z: Math.floor((wz + layout.depth) / cellSize),
  }
}

export type WallMode = 'half' | 'full' | 'low'
export type ExteriorWallSide = 'north' | 'south' | 'east' | 'west'

export type HouseShell = {
  root: T.Group
  floorMeshes: T.Object3D[]
  doorMeshes: T.Object3D[]
  wallGroups: Record<ExteriorWallSide, { full: T.Group; low: T.Group }>
  innerWalls: { full: T.Group; half: T.Group; low: T.Group }
  // Rebuilds only what the changed styles touch. Doors keep their angle, walls their visibility.
  setInterior: (interior: HouseInterior) => void
  setCutaway: (hiddenSides: readonly ExteriorWallSide[], innerMode: WallMode) => void
  setDoorOpen: (doorKey: string, angleRad: number) => void
  getDoorOpen: (doorKey: string) => number
  dispose: () => void
}

// The two sides of a pane. Three draws a transparent DoubleSide material in the same
// two passes, but looks its program up again for each of them in every frame.
export type HouseGlass = { back: T.MeshStandardMaterial; front: T.MeshStandardMaterial }

// Owned by the scene and independent of the decoration, so changing a floor,
// wall or door style never recompiles a program.
export type HouseMaterials = {
  surface: T.MeshStandardMaterial
  window: HouseGlass
  frosted: HouseGlass
  shadowOnly: T.MeshBasicMaterial
  setWindowTint(color: number, emissive: number, intensity: number): void
  dispose(): void
}

// Lawn, walkway and courtyard. They depend on the house kind only.
export type HouseGrounds = {
  root: T.Group
  setGardenNight(night: number): void
  dispose(): void
}

// Architectural dimensions in brick-style stud units (1 cell = 2×2 studs).
// Exterior walls extend outward beyond [-W, W] × [-D, D] without encroaching on interior cells.
const EXT_WALL_H = 4.6
const EXT_LOW_H = 0.34
const EXT_WALL_T = 0.8

const IN_WALL_FULL_H = 4.4
const IN_WALL_HALF_H = 1.6
const IN_WALL_LOW_H = 0.32
const IN_WALL_T = 0.28

// One ABS relief step per pattern level, measured along each surface normal.
const RELIEF_STEP = 0.021

const WIN_BOTTOM = 1.45
const WIN_TOP = 3.55
const WIN_MARGIN = 0.18
const WIN_FRAME_T = 0.11

const EXT_DOOR_TOP = 3.6
const IN_DOOR_TOP = 3.55
const IN_DOOR_JAMB_W = 0.14
const IN_DOOR_LEAF_W = cellSize - IN_DOOR_JAMB_W * 2 - 0.02

// Architectural exterior & trim palette (aligned with high-saturation harbor ABS colors).
const EXT_STUCCO = 0xfff6e3
const EXT_STUCCO_ALT = 0xffefcf
const EXT_CORNER_STONE = 0xf5ebd6
const EXT_TRIM = 0xfffef6
const EXT_CAP = 0xfff4dc
const EXT_CAP_ALT = 0xefe2c6
const EXT_CAP_DARK = 0xd6c9b2

const PLINTH_DARK = 0x4b3526
const PLINTH_STONE = 0xd8cfc0
const PLINTH_QUOIN = 0xf0e7d6
const PLINTH_LIP = 0x5d412e
const PORCH_STONE = 0xe6dfd0
const PORCH_EDGE = 0xc9bfb0
const APRON_GROUT = 0x9aa2ab
const APRON_CABIN = [0xe2dacb, 0xd8cebe, 0xece5d8]
const APRON_VILLA = [0xe8dfd0, 0xf0e7d6, 0xdfd5c4]
const APRON_LUX = [0xfffef7, 0xf3ead9, 0xe8e0d0]
const APRON_PAL = [0xfffdf5, 0xf3ead9, 0xebe2d0]
const APRON_PALETTES: Readonly<Record<HouseKind, readonly number[]>> = {
  studioCabin: APRON_CABIN,
  villa: APRON_VILLA,
  villaLuxury: APRON_LUX,
  villaPalace: APRON_PAL,
}

const DOOR_WOOD = 0xa85528
const DOOR_WOOD_LIGHT = 0xd47d3b
const DOOR_WOOD_DARK = 0x753522
const DOOR_CASING = 0xb8622b
const DOOR_THRESHOLD = 0xe39246
const BRASS = 0xffcb45

const DOOR_FRENCH_WHITE = 0xfffef8
const DOOR_FRENCH_CREAM = 0xf7eedd
const DOOR_FRENCH_MUNTIN = 0xffffff
const DOOR_FRENCH_THRESHOLD = 0xf2e8d5
const DOOR_FRENCH_HANDLE = 0xffc83d

const DOOR_FROST_FRAME = 0xa8bcd0
const DOOR_FROST_TRIM = 0xe6f2fa
const DOOR_FROST_DARK = 0x6f849a
const DOOR_FROST_THRESHOLD = 0x96aab8
const DOOR_FROST_HANDLE = 0xf4f9fc
const DOOR_FROST_TINT = 0xb8e2f8

const DOOR_ARCH_CASING = 0x5e301c
const DOOR_ARCH_PLANKS = [0x824222, 0x6e361c, 0x964f2a, 0x783c1f]
const DOOR_ARCH_THRESHOLD = 0x4d2616
const DOOR_ARCH_IRON = 0x222c38
const DOOR_ARCH_RIVET = 0x5c6d80

const DOOR_PALACE_LEAF = 0xfffaf0
const DOOR_PALACE_CASING = 0xfff4df
const DOOR_PALACE_GOLD = 0xffc83d
const DOOR_PALACE_GOLD_BRIGHT = 0xffe073
const DOOR_PALACE_THRESHOLD = 0xf5be3b

// Exterior-matched bespoke house entrance door palettes.
const ENT_CABIN_STONE = 0xb0a99c
const ENT_CABIN_TIMBER_DARK = 0x8a4d24
const ENT_CABIN_TIMBER = 0xc47b3f
const ENT_CABIN_TIMBER_LIGHT = 0xe3a05b
const ENT_CABIN_TIMBER_DEEP = 0x5e3318
const ENT_CABIN_CREAM = 0xfff6e6
const ENT_CABIN_IRON = 0x38434f
const ENT_CABIN_BRASS = 0xffcb45
const ENT_CABIN_LAMP = 0xfff0c2

const ENT_VILLA_CREAM = 0xfffef4
const ENT_VILLA_WALNUT = 0xa85528
const ENT_VILLA_HONEY = 0xe39246
const ENT_VILLA_CEDAR = 0x6d3320
const ENT_VILLA_BRASS = 0xffcb45

const ENT_LUX_MARBLE = 0xfffef7
const ENT_LUX_STONE = 0xc9c1b2
const ENT_LUX_GOLD = 0xf5be3b
const ENT_LUX_MAHOGANY = 0x5e2c1c
const ENT_LUX_MAHOGANY_DEEP = 0x451e12
const ENT_LUX_LAMP = 0xfff0c2

const ENT_PAL_MARBLE = 0xfffdf5
const ENT_PAL_STONE = 0xd0c6b4
const ENT_PAL_GOLD = 0xf6c13c
const ENT_PAL_GOLD_DEEP = 0xd99b26
const ENT_PAL_EBONY = 0x4a2216
const ENT_PAL_EBONY_DEEP = 0x33150c
const ENT_PAL_CRIMSON = 0x9e1f34

// Outdoor garden & courtyard bespoke architectural palettes.
const GARDEN_FENCE_WHITE = 0xfffaf0
const GARDEN_FENCE_CAP = 0xede4d3
const GARDEN_FENCE_WOOD = 0xba7a40
const GARDEN_FENCE_POST_BASE = 0xd8d0c0
const GARDEN_IRON = 0x24303e
const GARDEN_MARBLE_WARM = 0xf3ead9
const GARDEN_CARPET_CRIMSON = 0x9e1f34
const GARDEN_CARPET_CRIMSON_DARK = 0x86182b
const GARDEN_VERDIGRIS = 0x167c72
const GARDEN_EMERALD = 0x249d8e
const GARDEN_HEDGE_DARK = 0x1e6b47
const GARDEN_HEDGE_MID = 0x2f8c49
const GARDEN_HEDGE_BRIGHT = 0x4fb348
const GARDEN_WATER_BLUE = 0x27b5e8
const GARDEN_WATER_FOAM = 0xa6f4ff
const GARDEN_LUX_ROSES = [0xd93848, 0xf47ca2, 0xffc940, 0xfff5dc]
const GARDEN_PAL_ROSES = [0xd92b43, 0xffca3a, 0xfff8e6, 0xf47ca2]

const WIN_WOOD = 0xfffef4
const WIN_GOLD = 0xffc83d
const WIN_SILL = 0xfff6e3
const WIN_GLINT = 0xd8f1ff

// Floor palettes (high-saturation harbor ABS tones).
const OAK_BACK = 0x753522
const OAK_TONES = [0xf2b563, 0xe8a14d, 0xf7c67e, 0xde923e]

const CERAMIC_GROUT = 0xb8c0c8
const CERAMIC_TONES = [0xfffdf5, 0xfff6e5, 0xfffef9, 0xfff3dd]
const CERAMIC_INLAY = 0x8ac4e0

const HERRING_BACK = 0x753522
const HERRING_TONES = [0xc97635, 0xde8b44, 0xb36228, 0xeb9e52]
const HERRING_BORDER = 0x753522

const MARBLE_GROUT = 0x9aa4b2
const MARBLE_WHITE = [0xfffdf8, 0xf7f4ec]
const MARBLE_WHITE_VEIN = 0xd6dde6
const MARBLE_DARK = [0x243447, 0x1c2a3a]
const MARBLE_DARK_VEIN = 0x3b5068
const MARBLE_GOLD_TRIM = 0xffc83d

const TERRAZZO_GROUT = 0xc9c2b4
const TERRAZZO_BASE = [0xfaf4e6, 0xf5ede0, 0xfffaf0]
const TERRAZZO_CHIPS = [0xe63327, 0x009878, 0xffb114, 0x389bd8, 0xef5943]

// Outdoor harbor-matched grass & garden walkway palettes.
const GROUND_Y = -0.34
const GROUND_BASE_GRASS = 0x93ca50
const GROUND_LAWN_TONES = [0x93ca50, 0x89c84a, 0x94ce48, 0x83c349, 0x95cc4d]
const WALKWAY_CABIN_STONE = [0xe2dacb, 0xd8cebe, 0xc7c0b3, 0xece5d8]
const WALKWAY_PEARL = [0xe2d7c6, 0xeadfcc, 0xe6d9c2, 0xede2ce]
const WALKWAY_CURB = 0xd4cab8
const PLANTER_WOOD = 0x98552a
const PLANTER_TRIM = 0xc98142
const PLANTER_SOIL = 0x6b3e24
const PLANTER_LEAF = 0x3ea642
const PLANTER_LEAF_DARK = 0x228445
const PLANTER_BLOOMS = [0xffd128, 0xff659e, 0xed2533, 0xff8214, 0xbc74eb, 0xfffdf3]
const CABIN_PLANTER_BLOOMS = [0xfff5dc, 0xffc845, 0xe85a4f, 0xf27da1, 0x8cc9f0]

const INTERIOR_RIM_LIGHTS_BEGIN = directSunLightsChunk.replace(
  'getDirectionalLightInfo( directionalLight, directLight );',
  `getDirectionalLightInfo( directionalLight, directLight );
  #if UNROLLED_LOOP_INDEX == 1
    if ( directLight.visible ) directLight.color *= mix( 1.0, 0.08, interiorFootprintFactor( vInteriorWorldPos.xz ) );
  #endif`,
)

// The scene's only spotlight carries the room shadow atlas and has no light of its own.
function withoutSpotLights(chunk: string): string {
  return chunk.replace('#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )', '#if 0')
}

const ROOM_LIGHTS_BEGIN = withoutSpotLights(INTERIOR_RIM_LIGHTS_BEGIN)

// Room lamps are clipped to the house, so the lawn only needs the window lights.
const LAWN_LIGHTS_BEGIN = withoutSpotLights(directSunLightsChunk)

// Lets a standard material from elsewhere (glass, water, lamp shades, ghosts)
// see the lamps of the room it stands in. Call it before the first compile.
export function attachRoomLamps(material: T.MeshStandardMaterial, lighting: RoomLighting): void {
  const previous = material.onBeforeCompile
  const previousKey = material.customProgramCacheKey()
  material.customProgramCacheKey = () => `${previousKey}:room-lamps-v1:${lighting.programKey}`
  material.onBeforeCompile = function (this: T.Material, shader, renderer) {
    previous.call(this, shader, renderer)
    // A second copy of the declarations would not compile.
    if ('uRoomLamps' in shader.uniforms) return
    Object.assign(shader.uniforms, lighting.uniforms)
    const varyings = 'varying vec3 vInteriorWorldPos;\n'
    shader.vertexShader = varyings + shader.vertexShader.replace('#include <project_vertex>', () => `
      {
        vec4 roomLocalPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          roomLocalPos = instanceMatrix * roomLocalPos;
        #endif
        vInteriorWorldPos = ( modelMatrix * roomLocalPos ).xyz;
      }
      #include <project_vertex>`)
    shader.fragmentShader = varyings + shader.fragmentShader
      .replace('void main() {', () => `${lighting.declarations}\nvoid main() {`)
      .replace('#include <lights_fragment_maps>', () => `${roomLampChunk(false)}
      #if defined( RE_IndirectDiffuse )
        irradiance += roomIrradiance + roomBounceIrradiance( roomBounce, dot( geometryNormal, viewMatrix[ 1 ].xyz ) );
      #endif
      #include <lights_fragment_maps>`)
  }
}

// World-aligned 1.0-pitch brick-style stud shader matching coast.ts parameters 1:1.
// Uses worldNormal.y > 0.9 + worldPos.y bounds so narrow oak planks and
// 45°-rotated herringbone strips render all 2×2 studs per cell cleanly.
function createStudSurfaceMaterial(
  minY: number,
  maxY: number,
): T.MeshStandardMaterial {
  const minLiteral = minY.toFixed(4)
  const maxLiteral = maxY.toFixed(4)
  const material = brickPlastic()
  material.customProgramCacheKey = () =>
    `interior-stud-surface-v5:${minLiteral}:${maxLiteral}`
  material.onBeforeCompile = s => {
    daylightHighlights(s)
    const varyings = 'varying vec2 grid; varying float facing; varying float studSurfaceY;\n'
    s.vertexShader = varyings + s.vertexShader.replace('#include <project_vertex>', `
      vec4 studLocalPos = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        studLocalPos = instanceMatrix * studLocalPos;
      #endif
      vec3 studWorldPos = (modelMatrix * studLocalPos).xyz;
      grid = studWorldPos.xz;
      studSurfaceY = studWorldPos.y;
      vec3 studN = normal;
      #ifdef USE_INSTANCING
        mat3 studIM = mat3(instanceMatrix);
        studN /= vec3(
          max(1e-6, dot(studIM[0], studIM[0])),
          max(1e-6, dot(studIM[1], studIM[1])),
          max(1e-6, dot(studIM[2], studIM[2]))
        );
        studN = studIM * studN;
      #endif
      facing = normalize(mat3(modelMatrix) * studN).y;
      #include <project_vertex>`)
    s.fragmentShader = varyings + s.fragmentShader
      .replace('#include <lights_pars_begin>', studLighting)
      .replace('#include <color_fragment>', `
      #include <color_fragment>
      if (facing > .9 && studSurfaceY >= ${minLiteral} && studSurfaceY <= ${maxLiteral}) {
        float aa = min(.2, .44 * length(fwidth(grid)));
        vec2 tilt = .19 * vec2(viewMatrix[0].z, viewMatrix[2].z) / max(.2, viewMatrix[1].z);
        vec2 shifted = grid + .5 * tilt;
        vec2 q = fract(shifted) - .5 - .5 * tilt;
        vec2 top = q + tilt;
        float radius = length(top);
        vec3 lightXZ = studSun();
        // Settle the short cast shadow into a faint centred contact ring.
        float studDistance = length(q + .117 * lightXZ.xy * lightXZ.z);
        float shade = mix(.36, 1., lightXZ.z) * (1. - smoothstep(.30 - aa, .38 + aa, studDistance));
        float edge = 1. - smoothstep(.275 - aa, .315 + aa, radius);
        float side = 1. - smoothstep(.3 - aa, .314 + aa, length(q + .48 * tilt));
        ${studTint}
      }`)
    applyDirectSunFilter(s, LAWN_LIGHTS_BEGIN)
  }
  return material
}

// Material.clone() leaves the shader hooks behind.
export function cloneWithHooks<M extends T.Material>(source: M): M {
  const cloned = source.clone()
  cloned.onBeforeCompile = source.onBeforeCompile
  cloned.customProgramCacheKey = () => source.customProgramCacheKey()
  return cloned
}

// Twin that can be faded through its opacity.
export function fadeClone<M extends T.Material>(source: M): M {
  const cloned = cloneWithHooks(source)
  cloned.transparent = true
  cloned.depthWrite = true
  return cloned
}

// Interior roof-occluded brick plastic material.
// Attenuates sky hemisphere + IBL diffuse light inside the house footprint
// (|x| <= width + 0.08, |z| <= depth + 0.08), isolates outdoor rimLight
// (directionalLights[1]) from dark interiors, lights each pixel with the lamps
// of its own room only, adds that room's ceiling indirect bounce, and restores
// crisp ABS specular radiance in lit rooms.
export function createInteriorBrickMaterial(
  width: number,
  depth: number,
  ambientScale = 0.24,
  lighting?: RoomLighting,
  vertexColors = false,
): T.MeshStandardMaterial {
  const scaleLiteral = ambientScale.toFixed(4)
  const innerX = (width + 0.04).toFixed(4)
  const outerX = (width + 0.12).toFixed(4)
  const innerZ = (depth + 0.04).toFixed(4)
  const outerZ = (depth + 0.12).toFixed(4)
  const material = brickPlastic(vertexColors)
  material.customProgramCacheKey = () =>
    `interior-roof-occlusion-v6:${innerX}:${innerZ}:${scaleLiteral}:${lighting ? `room-lamps-${lighting.programKey}` : 'plain'}:${vertexColors ? 'vc' : 'flat'}`
  material.onBeforeCompile = s => {
    daylightHighlights(s)
    if (lighting) Object.assign(s.uniforms, lighting.uniforms)
    const varyings = 'varying vec3 vInteriorWorldPos;\n'
    const footprintFn = /* glsl */ `
float interiorFootprintFactor( vec2 worldXZ ) {
  float inX = 1.0 - smoothstep(${innerX}, ${outerX}, abs(worldXZ.x));
  float inZ = 1.0 - smoothstep(${innerZ}, ${outerZ}, abs(worldXZ.y));
  return inX * inZ;
}
`
    s.vertexShader = varyings + s.vertexShader.replace(
      '#include <project_vertex>',
      `
      vec4 intOccLocalPos = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        intOccLocalPos = instanceMatrix * intOccLocalPos;
      #endif
      vInteriorWorldPos = (modelMatrix * intOccLocalPos).xyz;
      #include <project_vertex>`,
    )
    const roomChunk = lighting ? roomLampChunk(true) : ''
    const roomLightSnippet = lighting
      ? `
          irradiance += roomIrradiance + roomBounceIrradiance( roomBounce, dot( geometryNormal, viewMatrix[ 1 ].xyz ) );
          litBoost = clamp( max( max3( roomBounce ) * 1.4, roomPeak * 0.65 ), 0.0, 1.0 );`
      : ''
    const headerDecls = lighting ? `${footprintFn}\n${lighting.declarations}` : footprintFn
    const frag = varyings + s.fragmentShader
      .replace('void main() {', `${headerDecls}\nvoid main() {`)
      .replace(
        '#include <lights_fragment_maps>',
        `${roomChunk}
      #include <lights_fragment_maps>
      {
        float inInterior = interiorFootprintFactor( vInteriorWorldPos.xz );
        float ambientFactor = mix(1.0, ${scaleLiteral}, inInterior);
        float litBoost = 0.0;
        #if defined( RE_IndirectDiffuse )
          irradiance *= ambientFactor;
          iblIrradiance *= ambientFactor;${roomLightSnippet}
        #endif
        #if defined( RE_IndirectSpecular )
          radiance *= mix(1.0, mix(0.28, 0.72, litBoost), inInterior);
        #endif
      }`,
      )
    s.fragmentShader = frag
    applyDirectSunFilter(s, lighting ? ROOM_LIGHTS_BEGIN : INTERIOR_RIM_LIGHTS_BEGIN)
  }
  return material
}

function applyInstancedMaterial(root: T.Object3D, material: T.Material) {
  root.traverse(node => {
    if (!(node instanceof T.InstancedMesh)) return
    if (node.userData?.water) return
    if (node.material instanceof T.MeshStandardMaterial && node.material.vertexColors) return
    node.material = material
  })
}

// Wall palettes (aligned with high-saturation harbor ABS colors).
const CREAM_BASE = [0xfff7e6, 0xfff0d4]
const CREAM_OAK_TRIM = 0xe39246
const CREAM_CROWN = 0xfffef4
const CREAM_CROWN_LIP = 0xf2e3c6

const SAGE_UPPER = 0xfffcf2
const SAGE_FIELD = 0x2f9e73
const SAGE_RECESS = 0x227a58
const SAGE_PANEL = 0x3db587
const SAGE_WHITE = 0xfffef4

const BRICK_MORTAR = 0xe8dfd0
const BRICK_TONES = [0xd95638, 0xe86f4c, 0xc24328, 0xf08556, 0xb53922]
const BRICK_BASEBOARD = 0x2c3b4f
const BRICK_BEAM = 0x753522

const STRIPE_BLUE = 0x5cc0f0
const STRIPE_WHITE = 0xfffef8
const STRIPE_TRIM = 0xffffff

const GOLD_IVORY = 0xfffaf0
const GOLD_BASEBOARD = 0xfff4df
const GOLD_TRIM = 0xffc83d
const GOLD_BRIGHT = 0xffe073

function hash(a: number, b: number, c = 0): number {
  let h = (Math.imul(a + 37, 374761393) + Math.imul(b + 17, 668265263) + Math.imul(c + 7, 1442695041)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return (h ^ (h >>> 16)) >>> 0
}

// Bricks drawn together. The parts come in the order a single kit would have received
// them. A part keeps its identity until its style changes, and the draws are rebuilt
// only when a part is replaced.
class BrickBatch {
  readonly group = new T.Group()
  private readonly material: T.Material
  private readonly cast: boolean
  private parts: readonly Kit[] = []
  private drawn: T.Group | null = null

  constructor(name: string, material: T.Material, cast = true) {
    this.group.name = name
    this.material = material
    this.cast = cast
  }

  set(parts: readonly Kit[]): void {
    if (parts.length === this.parts.length && parts.every((kit, i) => kit === this.parts[i])) return
    this.parts = parts
    const bricks: Kit['parts'] = new Map()
    for (const kit of parts) {
      for (const [shape, list] of kit.parts) {
        const merged = bricks.get(shape)
        if (merged) for (const brick of list) merged.push(brick)
        else bricks.set(shape, list.slice())
      }
    }
    if (this.drawn) release(this.drawn)
    this.drawn = new Kit(bricks).build(this.cast)
    applyInstancedMaterial(this.drawn, this.material)
    this.group.add(this.drawn)
  }
}

// Remembers the latest value of every slot until its key changes.
function createSlots<V>() {
  const slots = new Map<string, { key: string; value: V }>()
  return (slot: string, key: string, make: () => V): V => {
    const kept = slots.get(slot)
    if (kept?.key === key) return kept.value
    const value = make()
    slots.set(slot, { key, value })
    return value
  }
}

function buildRoomGrid(layout: HouseLayoutDef): (RoomDef | null)[][] {
  const grid: (RoomDef | null)[][] = Array.from({ length: layout.depth }, () =>
    Array.from({ length: layout.width }, () => null),
  )
  for (const room of layout.rooms) {
    for (const rect of roomRects(room)) {
      for (let dz = 0; dz < rect.d; dz++) {
        const z = rect.z + dz
        if (z < 0 || z >= layout.depth) continue
        for (let dx = 0; dx < rect.w; dx++) {
          const x = rect.x + dx
          if (x < 0 || x >= layout.width) continue
          grid[z][x] = room
        }
      }
    }
  }
  return grid
}

function roomStyle(interior: HouseInterior | undefined, roomId: string | undefined) {
  const entry = roomId ? interior?.rooms?.[roomId] : undefined
  return {
    floor: entry?.floor ?? defaultFloorId,
    wall: entry?.wall ?? defaultWallId,
  }
}

function doorStyle(interior: HouseInterior | undefined, doorKey: string): string {
  return interior?.doors?.[doorKey] ?? defaultDoorId
}

function doorPalette(style: string): {
  casing: number
  threshold: number
  leaf: number
  accent: number
} {
  switch (style) {
    case 'whiteFrenchDoor':
      return {
        casing: DOOR_FRENCH_WHITE,
        threshold: DOOR_FRENCH_THRESHOLD,
        leaf: DOOR_FRENCH_WHITE,
        accent: DOOR_FRENCH_HANDLE,
      }
    case 'frostedBathDoor':
      return {
        casing: DOOR_FROST_FRAME,
        threshold: DOOR_FROST_THRESHOLD,
        leaf: DOOR_FROST_TINT,
        accent: DOOR_FROST_TRIM,
      }
    case 'archWoodDoor':
      return {
        casing: DOOR_ARCH_CASING,
        threshold: DOOR_ARCH_THRESHOLD,
        leaf: DOOR_ARCH_PLANKS[0],
        accent: DOOR_ARCH_IRON,
      }
    case 'gildedPalaceDoor':
      return {
        casing: DOOR_PALACE_CASING,
        threshold: DOOR_PALACE_THRESHOLD,
        leaf: DOOR_PALACE_LEAF,
        accent: DOOR_PALACE_GOLD,
      }
    default:
      return {
        casing: DOOR_CASING,
        threshold: DOOR_THRESHOLD,
        leaf: DOOR_WOOD_LIGHT,
        accent: BRASS,
      }
  }
}

function doorBox(
  k: Kit,
  axis: 'x' | 'z',
  u: number,
  wallCenter: number,
  nOffset: number,
  y: number,
  uLen: number,
  h: number,
  nThick: number,
  color: number,
  flat = false,
) {
  if (h <= 0.004 || uLen <= 0.004 || nThick <= 0.004) return
  const n = wallCenter + nOffset
  if (axis === 'x') {
    if (flat) k.flat(u, y, n, uLen, h, nThick, color)
    else k.box(u, y, n, uLen, h, nThick, color)
  } else {
    if (flat) k.flat(n, y, u, nThick, h, uLen, color)
    else k.box(n, y, u, nThick, h, uLen, color)
  }
}

// Three draws equally distant transparent meshes in creation order, so the back comes first.
function glassSides(geometry: T.BufferGeometry, { back, front }: HouseGlass, name: string): T.Mesh[] {
  return [back, front].map((material) => {
    const mesh = new T.Mesh(geometry, material)
    mesh.name = name
    return mesh
  })
}

function addDoorGlassPane(
  axis: 'x' | 'z',
  u: number,
  wallCenter: number,
  y0: number,
  y1: number,
  uLen: number,
  thickness: number,
  glass: HouseGlass,
  paneGeos: T.BufferGeometry[],
  targetPanes: T.Mesh[],
  name: string,
) {
  const h = y1 - y0
  if (h <= 0.02 || uLen <= 0.02) return
  const geo =
    axis === 'x'
      ? new T.BoxGeometry(uLen, h, thickness)
      : new T.BoxGeometry(thickness, h, uLen)
  paneGeos.push(geo)
  for (const mesh of glassSides(geo, glass, name)) {
    mesh.position.set(
      axis === 'x' ? u : wallCenter,
      (y0 + y1) / 2,
      axis === 'x' ? wallCenter : u,
    )
    targetPanes.push(mesh)
  }
}

function addGildedReliefFrame(
  k: Kit,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  y0: number,
  y1: number,
  frameW: number,
  baseThick: number,
) {
  const h = y1 - y0
  if (h < 0.24 || frameW < 0.3) return
  const bar = 0.055
  const outerT = baseThick + 0.036
  const rosetteT = baseThick + 0.056
  // Outer champagne-gold rails & stiles (protruding symmetrically on both faces)
  doorBox(k, axis, uCenter, wallCenter, 0, y0, frameW, bar, outerT, DOOR_PALACE_GOLD)
  doorBox(k, axis, uCenter, wallCenter, 0, y1 - bar, frameW, bar, outerT, DOOR_PALACE_GOLD)
  for (const s of [-1, 1]) {
    const su = uCenter + s * (frameW / 2 - bar / 2)
    doorBox(k, axis, su, wallCenter, 0, y0 + bar, bar, h - bar * 2, outerT, DOOR_PALACE_GOLD)
    // Bright-gold corner rosettes
    doorBox(k, axis, su, wallCenter, 0, y0 - 0.008, bar + 0.028, bar + 0.024, rosetteT, DOOR_PALACE_GOLD_BRIGHT)
    doorBox(k, axis, su, wallCenter, 0, y1 - bar - 0.016, bar + 0.028, bar + 0.024, rosetteT, DOOR_PALACE_GOLD_BRIGHT)
  }
  // Inner subtle bright-gold bead frame if tall enough
  if (h >= 0.62 && frameW >= 0.56) {
    const inW = frameW - 0.22
    const inBar = 0.032
    const inT = baseThick + 0.028
    doorBox(k, axis, uCenter, wallCenter, 0, y0 + 0.11, inW, inBar, inT, DOOR_PALACE_GOLD_BRIGHT)
    doorBox(k, axis, uCenter, wallCenter, 0, y1 - 0.11 - inBar, inW, inBar, inT, DOOR_PALACE_GOLD_BRIGHT)
    for (const s of [-1, 1]) {
      doorBox(k, axis, uCenter + s * (inW / 2 - inBar / 2), wallCenter, 0, y0 + 0.11 + inBar, inBar, h - 0.22 - inBar * 2, inT, DOOR_PALACE_GOLD_BRIGHT)
    }
  }
}

function wallLowTint(style: string): number {
  switch (style) {
    case 'sageWainscot': return SAGE_FIELD
    case 'brickLoft': return BRICK_TONES[0]
    case 'blueStripe': return STRIPE_BLUE
    case 'goldPanel': return GOLD_TRIM
    default: return getSurfacePattern('wall', style)?.trim ?? CREAM_OAK_TRIM
  }
}

function wallCoreColor(style: string): number {
  switch (style) {
    case 'sageWainscot': return SAGE_UPPER
    case 'brickLoft': return BRICK_MORTAR
    case 'blueStripe': return STRIPE_WHITE
    case 'goldPanel': return GOLD_IVORY
    default: return getSurfacePattern('wall', style)?.base ?? CREAM_BASE[0]
  }
}

// Add an axis-aligned panel on a wall face.
// Axis 'x' means wall runs along X (normal along Z: nz = ±1).
// Axis 'z' means wall runs along Z (normal along X: nx = ±1).
function faceBox(
  k: Kit,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  normalSign: number,
  faceOffset: number,
  y: number,
  uLen: number,
  h: number,
  thickness: number,
  color: number,
  flat = false,
) {
  if (h <= 0.008 || uLen <= 0.008) return
  const nPos = wallCenter + normalSign * (faceOffset + thickness / 2)
  if (axis === 'x') {
    if (flat) k.flat(uCenter, y, nPos, uLen, h, thickness, color)
    else k.box(uCenter, y, nPos, uLen, h, thickness, color)
  } else {
    if (flat) k.flat(nPos, y, uCenter, thickness, h, uLen, color)
    else k.box(nPos, y, uCenter, thickness, h, uLen, color)
  }
}

function clippedBox(
  k: Kit,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  normalSign: number,
  faceOffset: number,
  y0: number,
  y1: number,
  a: number,
  b: number,
  uLen: number,
  thickness: number,
  color: number,
  flat = false,
) {
  const lo = Math.max(a, y0)
  const hi = Math.min(b, y1)
  if (hi - lo <= 0.012) return
  faceBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, lo, uLen, hi - lo, thickness, color, flat)
}

// Apply a wall finish to a solid slice [y0..y1] of one bay.
function decorateWallFace(
  k: Kit,
  style: string,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  normalSign: number,
  faceOffset: number,
  y0: number,
  y1: number,
  totalH: number,
  cellIdx: number,
  uSpan = cellSize,
  bayCenter = uCenter,
) {
  const pattern = getSurfacePattern('wall', style)
  if (pattern) {
    // The existing face offset starts 0.01 inside the core. The backing
    // and three wall relief levels extend at most 0.084 past the core.
    const backing = 0.01 + RELIEF_STEP
    faceBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, uSpan, y1 - y0, backing, pattern.base, true)
    const height = Math.max(totalH, IN_WALL_FULL_H)
    const right = axis === 'x' ? normalSign : -normalSign
    // Leave the backing under the projecting sill, headers and threshold.
    const reliefStart = y0 === WIN_TOP || y0 === EXT_DOOR_TOP ? y0 + 0.1
      : y1 === EXT_DOOR_TOP ? 0.07
      : y0 === IN_DOOR_TOP + 0.04 ? y0 + 0.04
      : y0
    const reliefEnd = y1 === WIN_BOTTOM ? y1 - 0.08
      : y1 === WIN_TOP ? y1 - 0.02
      : y1 === EXT_DOOR_TOP ? y1 - 0.07
      : y1
    for (const [x, y, w, h, color, level] of pattern.parts) {
      // Clip in full-bay coordinates so the motif continues across window
      // jambs, lintels and sills and keeps its scale when cut to half height.
      const u = bayCenter + right * (x - 0.5) * cellSize
      const left = Math.max(uCenter - uSpan / 2, u - w * cellSize / 2)
      const end = Math.min(uCenter + uSpan / 2, u + w * cellSize / 2)
      const bottom = Math.max(reliefStart, (1 - y - h / 2) * height)
      const top = Math.min(reliefEnd, (1 - y + h / 2) * height)
      if (end <= left || top <= bottom) continue
      // Stagger coincident cut edges of nested pieces as well as their faces.
      const inset = level * 0.002
      faceBox(k, axis, (left + end) / 2, wallCenter, normalSign, faceOffset + backing,
        bottom + inset, end - left - 2 * inset, top - bottom - 2 * inset, level * RELIEF_STEP, color, true)
    }
    return
  }
  const isFull = totalH >= 3.0
  const isHalf = totalH > 0.5 && totalH < 3.0
  const crownBase = totalH - 0.28

  if (style === 'sageWainscot') {
    const railY = isHalf ? 1.32 : 1.54
    // Lower sage field & upper warm white wall
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, y1, 0, railY, uSpan, 0.048, SAGE_FIELD)
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, y1, railY, totalH, uSpan, 0.045, SAGE_UPPER)
    // Two chunky raised wainscot panels per 2-unit bay
    const panelCount = Math.max(1, Math.round(uSpan))
    const panelStep = uSpan / panelCount
    for (let i = 0; i < panelCount; i++) {
      const pu = uCenter - uSpan / 2 + (i + 0.5) * panelStep
      const pTop = isHalf ? 1.2 : 1.4
      clippedBox(k, axis, pu, wallCenter, normalSign, faceOffset + 0.022, y0, y1, 0.36, pTop, panelStep - 0.18, 0.048, SAGE_RECESS)
      clippedBox(k, axis, pu, wallCenter, normalSign, faceOffset + 0.044, y0, y1, 0.44, pTop - 0.08, panelStep - 0.34, 0.052, SAGE_PANEL)
    }
    // Chunky chair rail, white baseboard & crown
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, railY - 0.03, railY + 0.11, uSpan, 0.082, SAGE_WHITE)
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.022, y0, y1, 0, 0.3, uSpan, 0.072, SAGE_WHITE)
    if (isFull) {
      clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, totalH - 0.26, totalH, uSpan, 0.086, SAGE_WHITE)
    }
    return
  }

  if (style === 'brickLoft') {
    // Light mortar backing
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, y1, 0, totalH, uSpan, 0.045, BRICK_MORTAR)
    // Staggered running-bond thick cultural brick courses
    const courseH = 0.34
    const brickStart = 0.28
    const brickEnd = isFull ? totalH - 0.24 : totalH - 0.08
    const maxRows = Math.ceil((brickEnd - brickStart) / courseH)
    for (let row = 0; row < maxRows; row++) {
      const ry0 = brickStart + row * courseH
      const ry1 = Math.min(ry0 + courseH - 0.048, brickEnd)
      if (ry1 <= y0 + 0.02 || ry0 >= y1 - 0.02) continue
      const stagger = row % 2 === 1
      if (!stagger) {
        const halfW = uSpan / 2
        for (let b = 0; b < 2; b++) {
          const bu = uCenter - uSpan / 2 + (b + 0.5) * halfW
          const col = BRICK_TONES[hash(cellIdx * 2 + b, row, normalSign + 3) % BRICK_TONES.length]
          clippedBox(k, axis, bu, wallCenter, normalSign, faceOffset + 0.026, y0, y1, ry0, ry1, halfW - 0.055, 0.064, col)
        }
      } else {
        const pieces: [number, number, number][] = [
          [-uSpan * 0.375, uSpan * 0.25 - 0.04, 0],
          [0, uSpan * 0.5 - 0.055, 1],
          [uSpan * 0.375, uSpan * 0.25 - 0.04, 2],
        ]
        for (const [du, w, pIdx] of pieces) {
          const col = BRICK_TONES[hash(cellIdx * 3 + pIdx, row, normalSign + 7) % BRICK_TONES.length]
          clippedBox(k, axis, uCenter + du, wallCenter, normalSign, faceOffset + 0.026, y0, y1, ry0, ry1, w, 0.064, col)
        }
      }
    }
    // Deep navy slate baseboard & warm redwood top loft beam
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, 0, 0.28, uSpan, 0.078, BRICK_BASEBOARD)
    if (isFull) {
      clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, totalH - 0.24, totalH, uSpan, 0.088, BRICK_BEAM)
    }
    return
  }

  if (style === 'blueStripe') {
    const stripeCount = Math.max(2, Math.round(uSpan * 2))
    const stripeW = uSpan / stripeCount
    for (let s = 0; s < stripeCount; s++) {
      const su = uCenter - uSpan / 2 + (s + 0.5) * stripeW
      const col = (cellIdx * stripeCount + s) % 2 === 0 ? STRIPE_BLUE : STRIPE_WHITE
      clippedBox(k, axis, su, wallCenter, normalSign, faceOffset, y0, y1, 0, totalH, stripeW - 0.012, 0.046, col)
    }
    const waistY = isHalf ? 1.26 : 1.38
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, waistY, waistY + 0.13, uSpan, 0.078, STRIPE_TRIM)
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.022, y0, y1, 0, 0.3, uSpan, 0.072, STRIPE_TRIM)
    if (isFull) {
      clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, totalH - 0.25, totalH, uSpan, 0.084, STRIPE_TRIM)
    }
    return
  }

  if (style === 'goldPanel') {
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, y1, 0, totalH, uSpan, 0.045, GOLD_IVORY)
    const addGoldFrame = (fy0: number, fy1: number) => {
      if (fy1 - fy0 < 0.35 || uSpan < 0.8) return
      if (y0 > fy0 + 0.05 || y1 < fy1 - 0.05) return
      const fw = uSpan - 0.34
      const bar = 0.078
      const d = 0.062
      const fo = faceOffset + 0.026
      // Top & bottom gilded rails
      clippedBox(k, axis, uCenter, wallCenter, normalSign, fo, y0, y1, fy0, fy0 + bar, fw, d, GOLD_TRIM)
      clippedBox(k, axis, uCenter, wallCenter, normalSign, fo, y0, y1, fy1 - bar, fy1, fw, d, GOLD_TRIM)
      // Left & right gilded stiles
      for (const side of [-1, 1]) {
        const su = uCenter + side * (fw / 2 - bar / 2)
        clippedBox(k, axis, su, wallCenter, normalSign, fo, y0, y1, fy0 + bar, fy1 - bar, bar, d, GOLD_TRIM)
        // Corner rosettes
        clippedBox(k, axis, su, wallCenter, normalSign, fo + 0.01, y0, y1, fy0 - 0.01, fy0 + bar + 0.02, bar + 0.036, d + 0.012, GOLD_BRIGHT)
        clippedBox(k, axis, su, wallCenter, normalSign, fo + 0.01, y0, y1, fy1 - bar - 0.02, fy1 + 0.01, bar + 0.036, d + 0.012, GOLD_BRIGHT)
      }
    }
    // Lower molding frame (visible in both full & half modes!)
    addGoldFrame(0.42, isHalf ? 1.32 : 1.34)
    // Upper tall boiserie frame (full solid bays)
    if (isFull) addGoldFrame(1.6, totalH - 0.58)
    // Ivory baseboard with bright brass-gold top bead
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.022, y0, y1, 0, 0.3, uSpan, 0.07, GOLD_BASEBOARD)
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.026, y0, y1, 0.27, 0.34, uSpan, 0.08, GOLD_TRIM)
    if (isFull) {
      clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, totalH - 0.28, totalH, uSpan, 0.088, GOLD_TRIM)
      clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.044, y0, y1, totalH - 0.16, totalH - 0.06, uSpan, 0.072, GOLD_BRIGHT)
    }
    return
  }

  // Default: 'creamPlaster'
  const baseCol = CREAM_BASE[cellIdx % CREAM_BASE.length]
  clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset, y0, y1, 0, totalH, uSpan - 0.012, 0.045, baseCol)
  clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.022, y0, y1, 0, 0.32, uSpan, 0.072, CREAM_OAK_TRIM)
  if (isFull) {
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.02, y0, y1, crownBase - 0.06, crownBase, uSpan, 0.062, CREAM_CROWN_LIP)
    clippedBox(k, axis, uCenter, wallCenter, normalSign, faceOffset + 0.024, y0, y1, crownBase, totalH, uSpan, 0.086, CREAM_CROWN)
  }
}

// Modular brick-style tile coping along a wall top with crisp 0.026 joints and subtle alternating tones.
function addSegmentedCap(
  k: Kit,
  axis: 'x' | 'z',
  uStart: number,
  uSpan: number,
  wallCenter: number,
  y: number,
  thickness: number,
  height: number,
  tilePitch = 1.0,
  seedOffset = 0,
) {
  if (uSpan <= 0.04) return
  const count = Math.max(1, Math.round(uSpan / tilePitch))
  const step = uSpan / count
  for (let i = 0; i < count; i++) {
    const u = uStart + (i + 0.5) * step
    const col = (i + seedOffset) % 2 === 0 ? EXT_CAP : EXT_CAP_ALT
    if (axis === 'x') {
      k.tile(u, y, wallCenter, step, thickness + 0.026, col, height)
    } else {
      k.tile(wallCenter, y, u, thickness + 0.026, step, col, height)
    }
  }
}

function buildFloorsAndPlinth(
  layout: HouseLayoutDef,
  grid: (RoomDef | null)[][],
  material: T.Material,
): {
  floorGroup: T.Group
  floorMeshes: T.Object3D[]
  hitGeos: T.BufferGeometry[]
  hitMat: T.Material
  restyle: (interior: HouseInterior) => void
} {
  const footingKit = new Kit()
  const porchKit = new Kit()
  const W = layout.width
  const D = layout.depth

  // 1. Thick brick-style architectural plinth / foundation base seated cleanly on GROUND_Y (-0.34).
  const outerW = W * 2 + EXT_WALL_T * 2 + 0.36
  const outerD = D * 2 + EXT_WALL_T * 2 + 0.36
  const midW = W * 2 + EXT_WALL_T * 2 + 0.14
  const midD = D * 2 + EXT_WALL_T * 2 + 0.14

  // Embedded espresso walnut base footing (y = -0.44..-0.31, seated firmly into the -0.34 grass)
  footingKit.box(0, -0.44, 0, outerW, 0.13, outerD, PLINTH_DARK)
  // Middle warm architectural stone foundation course (y = -0.31..-0.12)
  footingKit.box(0, -0.31, 0, midW, 0.19, midD, PLINTH_STONE)
  // Corner plinth quoins
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      footingKit.box(sx * (midW / 2 - 0.55), -0.31, sz * (midD / 2 - 0.55), 1.18, 0.2, 1.18, PLINTH_QUOIN)
    }
  }
  // The original lip ends at -0.01, above recessed inlays. Keep it intact
  // for legacy floors, or cut out only the bays needing a deeper backing.
  const outerSpan = W * 2 + EXT_WALL_T * 2
  const buildLipBase = (recessed: boolean): Kit => {
    const kit = new Kit()
    if (recessed) {
      for (const side of [-1, 1]) {
        kit.flat(0, -0.14, side * (D + EXT_WALL_T / 2), outerSpan, 0.13, EXT_WALL_T, PLINTH_LIP)
      }
    } else {
      kit.box(0, -0.14, 0, outerSpan, 0.13, D * 2 + EXT_WALL_T * 2, PLINTH_LIP)
    }
    return kit
  }

  // South entrance porch landing steps descending smoothly from -0.02 to GROUND_Y (-0.34) & walkway (z = D + 2).
  const ent = layout.entrance
  const entCenterX = (ent.x + ent.span / 2) * cellSize - W
  const entWidth = ent.span * cellSize + 0.56
  const wallOuterZ = D + EXT_WALL_T
  // Lower stone tread seated into grass/walkway (y = -0.36..-0.24, outer edge aligns at z = D + 2)
  const step3D = D + 2 - wallOuterZ
  porchKit.box(entCenterX, -0.36, wallOuterZ + step3D / 2, entWidth + 0.24, 0.12, step3D, PORCH_STONE)
  // Middle stone tread (y = -0.24..-0.13)
  const step2D = step3D * 0.68
  porchKit.box(entCenterX, -0.24, wallOuterZ + step2D / 2, entWidth, 0.11, step2D, PORCH_STONE)
  // Top threshold step (y = -0.13..-0.02)
  const step1D = step3D * 0.36
  porchKit.box(entCenterX, -0.13, wallOuterZ + step1D / 2, entWidth - 0.18, 0.11, step1D, PORCH_EDGE)

  // 2. Per-cell smooth interior floors aligned to the 2×2 cell grid (top surface flush at y = 0).
  // Thick beveled brick-style tile/plank blocks with crisp 0.03 seams revealing recessed grout/backing below.
  // Seams and borders look only at neighbours of the same room, whose floor is the same.
  const buildCell = (x: number, z: number, floor: string): { plinthKit: Kit; floorSurfaceKit: Kit } => {
    const plinthKit = new Kit()
    const floorSurfaceKit = new Kit()
    const room = grid[z][x]
    const { wx, wz } = cellToWorld(layout, x, z)
    const sameOakRoom = (nx: number, nz: number) =>
      floor === 'oakPlank' && nx >= 0 && nx < W && nz >= 0 && nz < D && grid[nz][nx]?.id === room?.id

    const pattern = getSurfacePattern('floor', floor)
    if (pattern) {
      const depth = Math.max(0, ...pattern.parts.map((part) => part[5])) * RELIEF_STEP
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.14 - depth, cellSize, pattern.base)
      for (const [u, v, w, h, color, level, angle = 0] of pattern.parts) {
        const inset = Math.min(level * 0.004, Math.min(w, h) * cellSize * 0.2)
        floorSurfaceKit.flat(wx + (u - 0.5) * cellSize, -depth, wz + (v - 0.5) * cellSize,
          w * cellSize - inset, level * RELIEF_STEP, h * cellSize - inset, color, 0, 0, -angle)
      }
    } else if (floor === 'ceramicTile') {
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.105, cellSize, CERAMIC_GROUT)
      for (let sx = 0; sx < 2; sx++) {
        for (let sz = 0; sz < 2; sz++) {
          const tx = wx - 0.5 + sx
          const tz = wz - 0.5 + sz
          const col = CERAMIC_TONES[hash(x * 2 + sx, z * 2 + sz, 11) % CERAMIC_TONES.length]
          floorSurfaceKit.box(tx, -0.058, tz, 0.97, 0.058, 0.97, col)
        }
      }
      if ((x + z) % 2 === 0) {
        floorSurfaceKit.box(wx, -0.022, wz, 0.21, 0.024, 0.21, CERAMIC_INLAY, 0, 0, Math.PI / 4)
      }
    } else if (floor === 'herringbone') {
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.108, cellSize, HERRING_BACK)
      // French chevron / herringbone parquet in two opposing diagonal bands strictly within cell bounds
      for (let band = 0; band < 2; band++) {
        const dir = band === 0 ? 1 : -1
        const bx = wx + (band === 0 ? -0.5 : 0.5)
        for (let strip = 0; strip < 3; strip++) {
          const bz = wz - 0.52 + strip * 0.52
          const col = HERRING_TONES[hash(x * 2 + band, z * 3 + strip, 23) % HERRING_TONES.length]
          floorSurfaceKit.box(bx, -0.054, bz, 0.89, 0.054, 0.34, col, 0, 0, dir * (Math.PI / 4))
        }
      }
      // Chunky dark walnut border along room boundaries
      if (room) {
        const sameRoom = (nx: number, nz: number) =>
          nx >= 0 && nx < W && nz >= 0 && nz < D && grid[nz][nx]?.id === room.id
        if (!sameRoom(x, z - 1)) floorSurfaceKit.box(wx, -0.048, wz - 0.95, cellSize - 0.03, 0.05, 0.1, HERRING_BORDER)
        if (!sameRoom(x, z + 1)) floorSurfaceKit.box(wx, -0.048, wz + 0.95, cellSize - 0.03, 0.05, 0.1, HERRING_BORDER)
        if (!sameRoom(x - 1, z)) floorSurfaceKit.box(wx - 0.95, -0.048, wz, 0.1, 0.05, cellSize - 0.03, HERRING_BORDER)
        if (!sameRoom(x + 1, z)) floorSurfaceKit.box(wx + 0.95, -0.048, wz, 0.1, 0.05, cellSize - 0.03, HERRING_BORDER)
      }
    } else if (floor === 'marbleCheck') {
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.105, cellSize, MARBLE_GROUT)
      for (let sx = 0; sx < 2; sx++) {
        for (let sz = 0; sz < 2; sz++) {
          const tx = wx - 0.5 + sx
          const tz = wz - 0.5 + sz
          const dark = (x * 2 + sx + z * 2 + sz) % 2 === 1
          const h = hash(x * 2 + sx, z * 2 + sz, 31)
          const col = dark ? MARBLE_DARK[h % MARBLE_DARK.length] : MARBLE_WHITE[h % MARBLE_WHITE.length]
          floorSurfaceKit.box(tx, -0.058, tz, 0.97, 0.058, 0.97, col)
          // Delicate diagonal marble vein
          const veinCol = dark ? MARBLE_DARK_VEIN : MARBLE_WHITE_VEIN
          const angle = (h % 2 === 0 ? 1 : -1) * 0.58
          floorSurfaceKit.flat(tx + ((h % 3) - 1) * 0.1, -0.006, tz, 0.64, 0.008, 0.06, veinCol, 0, 0, angle)
        }
      }
      // Bright gold border inlay along room edges
      if (room) {
        const sameRoom = (nx: number, nz: number) =>
          nx >= 0 && nx < W && nz >= 0 && nz < D && grid[nz][nx]?.id === room.id
        if (!sameRoom(x, z - 1)) floorSurfaceKit.box(wx, -0.048, wz - 0.955, cellSize - 0.03, 0.05, 0.09, MARBLE_GOLD_TRIM)
        if (!sameRoom(x, z + 1)) floorSurfaceKit.box(wx, -0.048, wz + 0.955, cellSize - 0.03, 0.05, 0.09, MARBLE_GOLD_TRIM)
        if (!sameRoom(x - 1, z)) floorSurfaceKit.box(wx - 0.955, -0.048, wz, 0.09, 0.05, cellSize - 0.03, MARBLE_GOLD_TRIM)
        if (!sameRoom(x + 1, z)) floorSurfaceKit.box(wx + 0.955, -0.048, wz, 0.09, 0.05, cellSize - 0.03, MARBLE_GOLD_TRIM)
      }
    } else if (floor === 'terrazzo') {
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.105, cellSize, TERRAZZO_GROUT)
      for (let sx = 0; sx < 2; sx++) {
        for (let sz = 0; sz < 2; sz++) {
          const tx = wx - 0.5 + sx
          const tz = wz - 0.5 + sz
          const baseCol = TERRAZZO_BASE[hash(x * 2 + sx, z * 2 + sz, 41) % TERRAZZO_BASE.length]
          floorSurfaceKit.box(tx, -0.056, tz, 0.97, 0.056, 0.97, baseCol)
        }
      }
      // Embedded high-saturation ABS aggregate chips flush with floor surface
      for (let c = 0; c < 6; c++) {
        const h1 = hash(x, z, 100 + c * 3)
        const h2 = hash(x, z, 200 + c * 5)
        const ox = ((h1 % 160) / 100 - 0.8)
        const oz = ((h2 % 160) / 100 - 0.8)
        const cw = 0.09 + (h1 % 8) * 0.012
        const cd = 0.08 + (h2 % 7) * 0.012
        const rot = ((h1 + h2) % 628) / 100
        const chipCol = TERRAZZO_CHIPS[(h1 + c) % TERRAZZO_CHIPS.length]
        floorSurfaceKit.box(wx + ox, -0.012, wz + oz, cw, 0.014, cd, chipCol, 0, 0, rot)
      }
    } else {
      // Default: 'oakPlank' — thick staggered 1×2 stud-width honey oak planks with crisp 0.03 seams.
      plinthKit.flat(wx, -0.14, wz, cellSize, 0.105, cellSize, OAK_BACK)
      // Row 0 (z = wz - 0.5): 1×2 oak plank aligned to cell X span
      const row0Col = OAK_TONES[hash(x, z * 2, 5) % OAK_TONES.length]
      floorSurfaceKit.box(wx, -0.056, wz - 0.5, 1.97, 0.056, 0.97, row0Col)
      // Row 1 (z = wz + 0.5): staggered by 1 stud across adjacent oak cells in the same room
      const rz1 = wz + 0.5
      if (!sameOakRoom(x - 1, z)) {
        const leftCol = OAK_TONES[hash(x, z * 2 + 1, 9) % OAK_TONES.length]
        floorSurfaceKit.box(wx - 0.5, -0.056, rz1, 0.97, 0.056, 0.97, leftCol)
      }
      const rightCol = OAK_TONES[hash(x + 1, z * 2 + 1, 9) % OAK_TONES.length]
      if (sameOakRoom(x + 1, z)) {
        floorSurfaceKit.box(wx + 1, -0.056, rz1, 1.97, 0.056, 0.97, rightCol)
      } else {
        floorSurfaceKit.box(wx + 0.5, -0.056, rz1, 0.97, 0.056, 0.97, rightCol)
      }
    }
    return { plinthKit, floorSurfaceKit }
  }

  const plinth = new BrickBatch('house-plinth', material)
  const surface = new BrickBatch('house-floor-surface', material, false)
  const floorGroup = new T.Group()
  floorGroup.name = 'house-floor'
  floorGroup.add(plinth.group, surface.group)

  const cells = createSlots<ReturnType<typeof buildCell>>()
  const lips = createSlots<Kit>()
  function restyle(interior: HouseInterior) {
    const recessed = layout.rooms.some((room) =>
      getSurfacePattern('floor', roomStyle(interior, room.id).floor) !== undefined)
    const plinthParts = [footingKit, lips('base', String(recessed), () => buildLipBase(recessed)), porchKit]
    const surfaceParts: Kit[] = []
    for (let z = 0; z < D; z++) {
      const wz = (z + 0.5) * cellSize - D
      let lipStart = -W - EXT_WALL_T
      // The lip runs beside the recessed cells of a row, up to cell x or the far wall.
      const addLip = (x: number, lipEnd: number) => {
        plinthParts.push(lips(`${x},${z}`, String(lipStart), () => {
          const kit = new Kit()
          kit.flat((lipStart + lipEnd) / 2, -0.14, wz, lipEnd - lipStart, 0.13, cellSize, PLINTH_LIP)
          return kit
        }))
      }
      for (let x = 0; x < W; x++) {
        const { floor } = roomStyle(interior, grid[z][x]?.id)
        if (getSurfacePattern('floor', floor)) {
          const { wx } = cellToWorld(layout, x, z)
          const lipEnd = wx - cellSize / 2
          if (lipEnd > lipStart) addLip(x, lipEnd)
          lipStart = wx + cellSize / 2
        }
        const { plinthKit, floorSurfaceKit } = cells(`${x},${z}`, floor, () => buildCell(x, z, floor))
        plinthParts.push(plinthKit)
        surfaceParts.push(floorSurfaceKit)
      }
      if (recessed) addLip(W, W + EXT_WALL_T)
    }
    plinth.set(plinthParts)
    surface.set(surfaceParts)
  }

  // Invisible per-room raycast planes at y = 0.004 (material.visible = false skips draw, keeps Raycaster hits).
  const hitMat = new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide })
  const hitGeos: T.BufferGeometry[] = []
  const floorMeshes: T.Object3D[] = []
  for (const room of layout.rooms) {
    for (const rect of roomRects(room)) {
      const geo = new T.PlaneGeometry(rect.w * cellSize, rect.d * cellSize)
      hitGeos.push(geo)
      const mesh = new T.Mesh(geo, hitMat)
      mesh.rotation.x = -Math.PI / 2
      mesh.position.set(
        (rect.x + rect.w / 2) * cellSize - W,
        0.004,
        (rect.z + rect.d / 2) * cellSize - D,
      )
      mesh.name = `floor-hit-${room.id}`
      mesh.userData = { roomId: room.id }
      floorGroup.add(mesh)
      floorMeshes.push(mesh)
    }
  }

  return { floorGroup, floorMeshes, hitGeos, hitMat, restyle }
}

// Low wooden-bordered brick-style flowerbed (height ~0.95 <= 1.5) for mid-ring garden accents.
function addWoodFlowerBed(k: GardenKit, x: number, z: number, alongZ = false, seed = 0) {
  const len = 3
  const wid = 2
  const bw = alongZ ? wid : len
  const bd = alongZ ? len : wid
  const rimT = 0.22
  const boxH = 0.24
  for (const side of [-1, 1]) {
    const dx = alongZ ? .22 : .78
    const dz = alongZ ? .78 : .22
    k.underLeaves(x + side * dx, GROUND_Y + .55, z + side * dz, 1.08, .21, -side * dx, -side * dz)
  }

  // The timber rim and trim both stay inside the same 3×2 footprint.
  k.box(x, GROUND_Y, z, bw - rimT * 2, 0.22, bd - rimT * 2, PLANTER_SOIL)
  for (const s of [-1, 1]) {
    const edgeX = x + s * (bw - rimT) / 2
    const edgeZ = z + s * (bd - rimT) / 2
    k.box(x, GROUND_Y, edgeZ, bw, boxH, rimT, PLANTER_WOOD)
    k.box(x, GROUND_Y + boxH, edgeZ, bw, 0.06, rimT, PLANTER_TRIM)
    k.box(edgeX, GROUND_Y, z, rimT, boxH, bd - rimT * 2, PLANTER_WOOD)
    k.box(edgeX, GROUND_Y + boxH, z, rimT, 0.06, bd - rimT * 2, PLANTER_TRIM)
  }

  // Low foliage cushion + colorful brick-style blossoms
  const cols = alongZ ? 2 : 3
  const rows = alongZ ? 3 : 2
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const fx = x + c - (cols - 1) / 2
      const fz = z + r - (rows - 1) / 2
      const h = hash(seed + c, r * 7 + Math.round(x), Math.round(z))
      const stemH = 0.24 + (h % 3) * 0.08
      const leafCol = (r + c) % 2 === 0 ? PLANTER_LEAF : PLANTER_LEAF_DARK
      const bloomCol = PLANTER_BLOOMS[h % PLANTER_BLOOMS.length]
      k.box(fx, GROUND_Y + 0.22, fz, 0.38, 0.14, 0.38, leafCol, 0, 0, (h % 4) * 0.35)
      k.cyl(fx, GROUND_Y + 0.32, fz, 0.06, stemH, PLANTER_LEAF_DARK)
      k.cyl(fx, GROUND_Y + 0.32 + stemH, fz, 0.2, 0.14, bloomCol)
      k.cyl(fx, GROUND_Y + 0.45 + stemH, fz, 0.075, 0.055, bloomCol === 0xffd128 ? 0xff8214 : 0xffd128)
    }
  }
}

// Studio cabin entrance planter: warm grey stone plinth + dark oak box + light oak rim + wildflowers.
function addCabinEntryPlanter(k: GardenKit, x: number, z: number, seed = 0) {
  k.underLeaves(x + .17, GROUND_Y + .63, z + .54, .89, .24, -.17, -.54)
  k.box(x, GROUND_Y, z, 1, 0.14, 1, ENT_CABIN_STONE)
  k.box(x, GROUND_Y + 0.14, z, 0.86, 0.30, 0.86, ENT_CABIN_TIMBER_DARK)
  k.box(x, GROUND_Y + 0.44, z, 0.94, 0.06, 0.94, ENT_CABIN_TIMBER_LIGHT)
  k.box(x, GROUND_Y + 0.50, z, 0.74, 0.04, 0.74, PLANTER_SOIL)
  const offsets: readonly [number, number][] = [
    [-0.2, -0.18],
    [0.2, -0.16],
    [0, 0],
    [-0.18, 0.2],
    [0.2, 0.18],
  ]
  for (let i = 0; i < offsets.length; i++) {
    const [dx, dz] = offsets[i]
    const h = hash(seed + i, Math.round(x * 3), Math.round(z * 3))
    const col = CABIN_PLANTER_BLOOMS[h % CABIN_PLANTER_BLOOMS.length]
    k.box(x + dx, GROUND_Y + 0.52, z + dz, 0.28, 0.14, 0.28, i % 2 === 0 ? PLANTER_LEAF : PLANTER_LEAF_DARK, 0, 0, i * 0.4)
    k.cyl(x + dx, GROUND_Y + 0.66, z + dz, 0.12, 0.10, col)
    k.cyl(x + dx, GROUND_Y + 0.76, z + dz, 0.05, 0.045, col === 0xffc845 ? 0xe85a4f : 0xffc845)
  }
}

// Cottage entrance planter: cream stone plinth + warm timber pot + low blooms (h <= 1.0).
function addCottageEntryPlanter(k: GardenKit, x: number, z: number, seed = 0) {
  k.underLeaves(x + .17, GROUND_Y + .63, z + .54, .89, .24, -.17, -.54)
  k.box(x, GROUND_Y, z, 1, 0.16, 1, ENT_VILLA_CREAM)
  k.box(x, GROUND_Y + 0.16, z, 0.88, 0.30, 0.88, PLANTER_WOOD)
  k.box(x, GROUND_Y + 0.46, z, 0.96, 0.06, 0.96, PLANTER_TRIM)
  k.box(x, GROUND_Y + 0.52, z, 0.74, 0.04, 0.74, PLANTER_SOIL)
  const offsets: readonly [number, number][] = [
    [-0.2, -0.18],
    [0.2, -0.16],
    [0, 0],
    [-0.18, 0.2],
    [0.2, 0.18],
  ]
  for (let i = 0; i < offsets.length; i++) {
    const [dx, dz] = offsets[i]
    const h = hash(seed + i, Math.round(x * 3), Math.round(z * 3))
    const col = PLANTER_BLOOMS[h % PLANTER_BLOOMS.length]
    k.box(x + dx, GROUND_Y + 0.52, z + dz, 0.28, 0.14, 0.28, i % 2 === 0 ? PLANTER_LEAF : PLANTER_LEAF_DARK, 0, 0, i * 0.4)
    k.cyl(x + dx, GROUND_Y + 0.65, z + dz, 0.12, 0.11, col)
    k.cyl(x + dx, GROUND_Y + 0.76, z + dz, 0.05, 0.045, col === 0xffd128 ? 0xff8214 : 0xffd128)
  }
}

// Formal stone/marble urn planter for luxury & palace entrances (h <= 1.25).
function addFormalUrnPlanter(k: GardenKit, x: number, z: number, isPalace: boolean, seed = 0) {
  k.underLeaves(x + .15, GROUND_Y + .76, z + .55, .92, .22, -.15, -.55)
  const stone = isPalace ? ENT_PAL_MARBLE : ENT_LUX_MARBLE
  const gold = isPalace ? ENT_PAL_GOLD : ENT_LUX_GOLD
  const roses = isPalace ? GARDEN_PAL_ROSES : GARDEN_LUX_ROSES
  k.box(x, GROUND_Y, z, 1, 0.16, 1, isPalace ? ENT_PAL_STONE : ENT_LUX_STONE)
  k.box(x, GROUND_Y + 0.16, z, 0.94, 0.22, 0.94, stone)
  k.box(x, GROUND_Y + 0.36, z, 0.98, 0.05, 0.98, gold)
  k.cyl(x, GROUND_Y + 0.41, z, 0.34, 0.18, stone, 0.46)
  k.cyl(x, GROUND_Y + 0.59, z, 0.48, 0.09, stone, 0.44)
  k.cyl(x, GROUND_Y + 0.63, z, 0.46, 0.04, gold)
  k.cyl(x, GROUND_Y + 0.64, z, 0.38, 0.06, PLANTER_SOIL)
  k.cyl(x, GROUND_Y + 0.68, z, 0.34, 0.22, GARDEN_HEDGE_DARK, 0.24)
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + seed * 0.2
    const r = i === 0 ? 0 : 0.22
    const bx = x + Math.cos(ang) * r
    const bz = z + Math.sin(ang) * r
    const by = GROUND_Y + (i === 0 ? 0.9 : 0.78)
    k.cyl(bx, by, bz, 0.11, 0.1, roses[(seed + i) % roses.length])
    k.cyl(bx, by + 0.1, bz, 0.045, 0.04, 0xfff8e6)
  }
}

// Posts sit on lawn studs. Each bay ends at the matching face of its two posts.
function addCourtyardFence(k: Kit, yard: ReturnType<typeof courtyardLayout>) {
  const { kind, fx, fz, gateX } = yard
  const cabin = kind === 'studioCabin'
  const cottage = kind === 'villa'
  const luxury = kind === 'villaLuxury'
  const spacing = cabin || cottage ? 3 : luxury ? 5 : 6
  const shaft = cabin ? 0.26 : cottage ? 0.24 : luxury ? 0.42 : 0.48
  const gateShaft = cabin ? 0.38 : cottage ? 0.36 : luxury ? 0.68 : 0.78
  const base = cabin ? 0.36 : luxury ? 0.5 : 0.56
  const gateBase = cabin ? 0.52 : luxury ? 0.84 : 0.94
  const baseH = cabin ? 0.16 : luxury ? 0.36 : 0.24

  const addPost = (x: number, z: number, gate = false) => {
    if (kind === 'studioCabin') {
      if (gate) {
        k.box(x, GROUND_Y, z, gateBase, 0.22, gateBase, ENT_CABIN_STONE)
        k.box(x, GROUND_Y + 0.22, z, 0.44, 0.05, 0.44, ENT_CABIN_TIMBER_LIGHT)
        k.box(x, GROUND_Y + 0.27, z, gateShaft, 0.75, gateShaft, ENT_CABIN_TIMBER_DARK)
        k.box(x, GROUND_Y + 1.02, z, 0.46, 0.07, 0.46, ENT_CABIN_TIMBER_LIGHT)
        k.box(x, GROUND_Y + 1.09, z, 0.28, 0.05, 0.28, ENT_CABIN_IRON)
        k.box(x, GROUND_Y + 1.14, z, 0.2, 0.18, 0.2, ENT_CABIN_LAMP)
        k.box(x, GROUND_Y + 1.32, z, 0.3, 0.06, 0.3, ENT_CABIN_IRON)
        k.cyl(x, GROUND_Y + 1.38, z, 0.045, 0.07, ENT_CABIN_BRASS)
      } else {
        k.box(x, GROUND_Y, z, base, baseH, base, ENT_CABIN_STONE)
        k.box(x, GROUND_Y + baseH, z, shaft, 0.72, shaft, ENT_CABIN_TIMBER_DARK)
        k.box(x, GROUND_Y + baseH + 0.72, z, 0.32, 0.07, 0.32, ENT_CABIN_TIMBER_LIGHT)
      }
      return
    }
    if (kind === 'villa') {
      if (gate) {
        k.box(x, GROUND_Y, z, 0.5, 0.22, 0.5, GARDEN_FENCE_POST_BASE)
        k.box(x, GROUND_Y + 0.22, z, gateShaft, 0.86, gateShaft, GARDEN_FENCE_WHITE)
        k.box(x, GROUND_Y + 1.08, z, 0.46, 0.08, 0.46, GARDEN_FENCE_WOOD)
        k.box(x, GROUND_Y + 1.16, z, 0.32, 0.06, 0.32, PLANTER_TRIM)
      } else {
        k.box(x, GROUND_Y, z, shaft, 0.86, shaft, GARDEN_FENCE_WHITE)
        k.box(x, GROUND_Y + 0.86, z, 0.29, 0.06, 0.29, GARDEN_FENCE_CAP)
      }
      return
    }
    if (kind === 'villaLuxury' || kind === 'villaPalace') {
      const isLux = kind === 'villaLuxury'
      const stone = isLux ? ENT_LUX_STONE : ENT_PAL_STONE
      const marble = isLux ? ENT_LUX_MARBLE : ENT_PAL_MARBLE
      const gold = isLux ? ENT_LUX_GOLD : ENT_PAL_GOLD
      if (!gate) {
        k.box(x, GROUND_Y, z, base, baseH, base, stone)
        k.box(x, GROUND_Y + baseH, z, shaft, 0.96 - baseH, shaft, marble)
        k.box(x, GROUND_Y + 0.96, z, shaft + 0.06, 0.08, shaft + 0.06, gold)
        k.cyl(x, GROUND_Y + 1.04, z, 0.14, 0.14, gold, 0.07)
        return
      }
      const capY = isLux ? 1.1 : 1.04
      k.box(x, GROUND_Y, z, gateBase, baseH, gateBase, stone)
      k.box(x, GROUND_Y + baseH, z, gateShaft + 0.04, 0.06, gateShaft + 0.04, gold)
      k.box(x, GROUND_Y + baseH + 0.06, z, gateShaft, capY - baseH - 0.06, gateShaft, marble)
      k.box(x, GROUND_Y + capY, z, gateShaft + 0.06, 0.08, gateShaft + 0.06, gold)
      if (isLux) {
        k.box(x, GROUND_Y + 1.18, z, 0.8, 0.12, 0.8, marble)
        k.cyl(x, GROUND_Y + 1.3, z, 0.19, 0.24, gold, 0.08)
      } else {
        k.box(x, GROUND_Y + 1.12, z, 0.88, 0.1, 0.88, marble)
        k.cyl(x, GROUND_Y + 1.22, z, 0.34, 0.18, GARDEN_VERDIGRIS, 0.22)
        k.cyl(x, GROUND_Y + 1.4, z, 0.22, 0.1, GARDEN_EMERALD, 0.08)
        k.cyl(x, GROUND_Y + 1.5, z, 0.055, 0.1, gold, 0.012)
      }
      return
    }
    const _exhaustive: never = kind
    throw new Error(`Unhandled courtyard fence kind: ${String(_exhaustive)}`)
  }

  const addSpan = (axis: 'x' | 'z', fixed: number, a: number, b: number, startGate = false, endGate = false) => {
    // Full runs cross the house axis between two posts. Split into an odd number of bays.
    const target = (b - a) / spacing
    const count = startGate || endGate ? Math.round(target) : Math.floor(target / 2) * 2 + 1
    const alongX = axis === 'x'
    let left = a
    for (let i = 1; i <= count; i++) {
      // Round mirrored posts from the same end, including half-step ties.
      const fromRight = startGate || (!endGate && i * 2 > count)
      const right = fromRight
        ? b - Math.round((b - a) * (count - i) / count)
        : a + Math.round((b - a) * i / count)
      if (i < count) addPost(alongX ? right : fixed, alongX ? fixed : right)
      const rail = (y: number, h: number, width: number, color: number, plinth = false) => {
        const normalW = plinth ? base : shaft
        const gateW = plinth ? gateBase : gateShaft
        const from = left + (i === 1 && startGate ? gateW : normalW) / 2
        const to = right - (i === count && endGate ? gateW : normalW) / 2
        const mid = (from + to) / 2
        if (alongX) k.box(mid, GROUND_Y + y, fixed, to - from, h, width, color)
        else k.box(fixed, GROUND_Y + y, mid, width, h, to - from, color)
      }
      if (kind === 'studioCabin') {
        rail(0.28, 0.09, 0.09, ENT_CABIN_TIMBER_DARK)
        rail(0.62, 0.09, 0.09, ENT_CABIN_TIMBER_DARK)
        const from = left + (i === 1 && startGate ? gateShaft : shaft) / 2
        const to = right - (i === count && endGate ? gateShaft : shaft) / 2
        for (let u = left + 0.5; u < right; u += 0.5) {
          if (u < from + 0.16 || u > to - 0.16) continue
          const x = alongX ? u : fixed
          const z = alongX ? fixed : u
          k.box(x, GROUND_Y + 0.14, z, 0.13, 0.68, 0.13, ENT_CABIN_TIMBER)
          k.box(x, GROUND_Y + 0.82, z, 0.13, 0.04, 0.13, ENT_CABIN_TIMBER_LIGHT)
        }
      } else if (kind === 'villa') {
        rail(0.28, 0.11, 0.1, GARDEN_FENCE_WOOD)
        rail(0.62, 0.11, 0.1, GARDEN_FENCE_WOOD)
      } else if (kind === 'villaLuxury') {
        rail(0, 0.3, 0.32, ENT_LUX_STONE, true)
        rail(0.3, 0.06, 0.36, GARDEN_MARBLE_WARM, true)
        rail(0.44, 0.05, 0.08, GARDEN_IRON)
        rail(0.8, 0.06, 0.08, GARDEN_IRON)
      } else if (kind === 'villaPalace') {
        rail(0, 0.2, 0.34, ENT_PAL_MARBLE, true)
        rail(0.2, 0.04, 0.37, ENT_PAL_GOLD, true)
        rail(0.82, 0.095, 0.34, ENT_PAL_MARBLE)
        rail(0.915, 0.04, 0.37, ENT_PAL_GOLD)
      } else {
        const _exhaustive: never = kind
        throw new Error(`Unhandled courtyard fence span kind: ${String(_exhaustive)}`)
      }
      if (kind === 'villaLuxury' || kind === 'villaPalace') {
        for (let u = left + 1; u < right; u++) {
          const x = alongX ? u : fixed
          const z = alongX ? fixed : u
          if (kind === 'villaLuxury') {
            k.box(x, GROUND_Y + 0.36, z, 0.065, 0.08, 0.065, GARDEN_IRON)
            k.box(x, GROUND_Y + 0.49, z, 0.065, 0.31, 0.065, GARDEN_IRON)
            k.cyl(x, GROUND_Y + 0.86, z, 0.045, 0.09, ENT_LUX_GOLD, 0.012)
          } else {
            k.cyl(x, GROUND_Y + 0.24, z, 0.085, 0.28, ENT_PAL_MARBLE, 0.115)
            k.cyl(x, GROUND_Y + 0.52, z, 0.115, 0.3, ENT_PAL_MARBLE, 0.08)
          }
        }
      }
      left = right
    }
  }

  // Shared corners and gate piers belong to the outline, never to individual bays.
  for (const sign of [-1, 1]) {
    addPost(sign * fx, -fz)
    addPost(sign * fx, fz)
    addPost(sign * gateX, fz, true)
    addSpan('z', sign * fx, -fz, fz)
  }
  addSpan('x', -fz, -fx, fx)
  addSpan('x', fz, -fx, -gateX, false, true)
  addSpan('x', fz, gateX, fx, true)
}

// Rectangular rose beds. A built-in fountain or topiary occupies the four central studs.
function addBoxwoodParterre(
  k: GardenKit,
  cx: number,
  cz: number,
  pw: number,
  pd: number,
  stoneCol: number,
  goldTrim: number | null,
  roseColors: readonly number[],
  seed: number,
  feature?: 'topiary' | 'fountain',
) {
  const curbH = 0.16
  const stoneH = goldTrim === null ? curbH : curbH - 0.03
  const inW = pw - 1
  const inD = pd - 1
  for (const s of [-1, 1]) {
    const edgeX = cx + s * (pw - 0.5) / 2
    const edgeZ = cz + s * (pd - 0.5) / 2
    k.box(cx, GROUND_Y, edgeZ, pw, stoneH, 0.5, stoneCol)
    k.box(edgeX, GROUND_Y, cz, 0.5, stoneH, inD, stoneCol)
    if (goldTrim !== null) {
      k.box(cx, GROUND_Y + stoneH, edgeZ, pw, 0.03, 0.5, goldTrim)
      k.box(edgeX, GROUND_Y + stoneH, cz, 0.5, 0.03, inD, goldTrim)
    }
    k.box(cx, GROUND_Y + curbH, edgeZ, inW, 0.42, 0.42, GARDEN_HEDGE_MID)
    k.box(edgeX, GROUND_Y + curbH, cz, 0.42, 0.42, inD, GARDEN_HEDGE_MID)
    for (const t of [-1, 1]) {
      k.box(edgeX, GROUND_Y + curbH, cz + t * (pd - 0.5) / 2, 0.5, 0.5, 0.5, GARDEN_HEDGE_DARK)
    }
  }

  if (feature) {
    // Split the soil itself at ±1 on each axis so the base rests directly on the lawn.
    for (const s of [-1, 1]) {
      k.box(cx + s * (inW + 2) / 4, GROUND_Y, cz, (inW - 2) / 2, 0.18, inD, PLANTER_SOIL)
      k.box(cx, GROUND_Y, cz + s * (inD + 2) / 4, 2, 0.18, (inD - 2) / 2, PLANTER_SOIL)
    }
    if (feature === 'topiary') addSpiralTopiaryUrn(k, cx, cz)
    else addFrenchFountain(k.masonry, cx, cz)
  } else {
    k.box(cx, GROUND_Y, cz, inW, 0.18, inD, PLANTER_SOIL)
  }

  for (let r = 0; r < pd - 2; r++) {
    for (let c = 0; c < pw - 2; c++) {
      const fx = cx - pw / 2 + 1.5 + c
      const fz = cz - pd / 2 + 1.5 + r
      if (feature && Math.abs(fx - cx) < 1 && Math.abs(fz - cz) < 1) continue
      if (roseColors === GARDEN_LUX_ROSES) {
        k.underLeaves(fx + .24, GROUND_Y + .51, fz + .13, .72, .26, -.24, -.13, true)
      } else {
        k.underLeaves(fx + .2, GROUND_Y + .48, fz + .13, .72, .15, -.2, -.13)
      }
      const h = hash(seed + c * 5, r * 11 + Math.round(cx), Math.round(cz))
      const roseCol = roseColors[h % roseColors.length]
      const leaf = (r + c) % 2 === 0 ? GARDEN_HEDGE_MID : GARDEN_HEDGE_BRIGHT
      k.box(fx, GROUND_Y + 0.18, fz, 0.64, 0.16, 0.64, leaf, 0, 0, (h % 4) * 0.4)
      k.cyl(fx, GROUND_Y + 0.34, fz, 0.05, 0.15, GARDEN_HEDGE_DARK)
      k.cyl(fx, GROUND_Y + 0.49, fz, 0.22, 0.13, roseCol)
      k.cyl(fx, GROUND_Y + 0.62, fz, 0.08, 0.045, 0xfff8e6)
    }
  }
}

// Sculpted marble urn with three-tier spiral topiary (total h = 1.60 <= 1.65).
function addSpiralTopiaryUrn(k: GardenKit, x: number, z: number) {
  k.underLeaves(x + .21, GROUND_Y + .8, z + .52, 1.04, .22, -.21, -.52)
  k.box(x, GROUND_Y, z, 2, 0.16, 2, ENT_LUX_STONE)
  k.box(x, GROUND_Y + 0.16, z, 1.06, 0.22, 1.06, ENT_LUX_MARBLE)
  k.box(x, GROUND_Y + 0.36, z, 1.1, 0.05, 1.1, ENT_LUX_GOLD)
  k.cyl(x, GROUND_Y + 0.41, z, 0.34, 0.18, ENT_LUX_MARBLE, 0.46)
  k.cyl(x, GROUND_Y + 0.59, z, 0.48, 0.09, ENT_LUX_MARBLE, 0.42)
  k.cyl(x, GROUND_Y + 0.65, z, 0.45, 0.04, ENT_LUX_GOLD)
  // Three-tier sculpted spiral topiary foliage (y = 0.68..1.60)
  k.cyl(x, GROUND_Y + 0.68, z, 0.1, 0.84, PLANTER_WOOD)
  k.cyl(x, GROUND_Y + 0.69, z, 0.44, 0.28, GARDEN_HEDGE_DARK, 0.34)
  k.cyl(x, GROUND_Y + 0.96, z, 0.35, 0.26, GARDEN_HEDGE_MID, 0.25)
  k.cyl(x, GROUND_Y + 1.21, z, 0.25, 0.24, GARDEN_HEDGE_BRIGHT, 0.13)
  k.cyl(x, GROUND_Y + 1.44, z, 0.12, 0.16, GARDEN_HEDGE_BRIGHT, 0.04)
}

// French low marble courtyard fountain pool with water surface & spray (total h = 1.54 <= 1.65).
function addFrenchFountain(k: Kit, x: number, z: number) {
  const basinW = 2
  const wallT = 0.24
  const wallH = 0.42
  // Basin floor & 4 marble walls with gold rim
  k.box(x, GROUND_Y, z, basinW, 0.12, basinW, ENT_LUX_STONE)
  k.box(x, GROUND_Y + 0.12, z - basinW / 2 + wallT / 2, basinW, wallH - 0.12, wallT, ENT_LUX_MARBLE)
  k.box(x, GROUND_Y + 0.12, z + basinW / 2 - wallT / 2, basinW, wallH - 0.12, wallT, ENT_LUX_MARBLE)
  k.box(x - basinW / 2 + wallT / 2, GROUND_Y + 0.12, z, wallT, wallH - 0.12, basinW - wallT * 2, ENT_LUX_MARBLE)
  k.box(x + basinW / 2 - wallT / 2, GROUND_Y + 0.12, z, wallT, wallH - 0.12, basinW - wallT * 2, ENT_LUX_MARBLE)
  for (const s of [-1, 1]) {
    const edge = s * (basinW - wallT) / 2
    k.box(x, GROUND_Y + wallH, z + edge, basinW, 0.05, wallT, ENT_LUX_GOLD)
    k.box(x + edge, GROUND_Y + wallH, z, wallT, 0.05, basinW - wallT * 2, ENT_LUX_GOLD)
  }
  // Clear blue water & white ripple ring
  k.flat(x, GROUND_Y + 0.29, z, basinW - wallT * 2, 0.08, basinW - wallT * 2, GARDEN_WATER_BLUE)
  k.cyl(x, GROUND_Y + 0.36, z, 0.56, 0.03, GARDEN_WATER_FOAM)
  // Central sculpted pedestal, bowl & bright water plume (top at +1.54)
  k.cyl(x, GROUND_Y + 0.34, z, 0.26, 0.5, ENT_LUX_MARBLE, 0.2)
  k.cyl(x, GROUND_Y + 0.82, z, 0.44, 0.14, ENT_LUX_MARBLE, 0.58)
  k.cyl(x, GROUND_Y + 0.94, z, 0.56, 0.04, ENT_LUX_GOLD)
  k.cyl(x, GROUND_Y + 0.95, z, 0.48, 0.06, GARDEN_WATER_BLUE)
  k.cyl(x, GROUND_Y + 1.0, z, 0.16, 0.24, ENT_LUX_MARBLE, 0.1)
  k.cyl(x, GROUND_Y + 1.22, z, 0.12, 0.22, GARDEN_WATER_FOAM, 0.2)
  k.cyl(x, GROUND_Y + 1.42, z, 0.16, 0.12, GARDEN_WATER_FOAM, 0.05)
}

// Royal twin-tier gilded white-marble palace fountain pool (total h = 1.60 <= 1.65).
function addPalaceFountain(k: Kit, x: number, z: number) {
  const basinW = 2.84
  const wallT = 0.26
  const wallH = 0.42
  k.box(x, GROUND_Y, z, basinW + 0.16, 0.12, basinW + 0.16, ENT_PAL_STONE)
  const cornerW = 0.36
  const span = basinW - wallT - cornerW
  for (const s of [-1, 1]) {
    const edge = s * (basinW - wallT) / 2
    k.box(x, GROUND_Y + 0.12, z + edge, span, wallH - 0.12, wallT, ENT_PAL_MARBLE)
    k.box(x + edge, GROUND_Y + 0.12, z, wallT, wallH - 0.12, span, ENT_PAL_MARBLE)
    k.box(x, GROUND_Y + wallH, z + edge, span, 0.06, wallT + 0.06, ENT_PAL_GOLD)
    k.box(x + edge, GROUND_Y + wallH, z, wallT + 0.06, 0.06, span, ENT_PAL_GOLD)
    for (const t of [-1, 1]) {
      const cz = z + t * (basinW - wallT) / 2
      k.box(x + edge, GROUND_Y + 0.12, cz, cornerW, wallH + 0.06, cornerW, ENT_PAL_MARBLE)
      k.cyl(x + edge, GROUND_Y + wallH + 0.18, cz, 0.11, 0.14, ENT_PAL_GOLD, 0.06)
    }
  }
  // Clear water surface & white spray ripples
  k.flat(x, GROUND_Y + 0.28, z, basinW - wallT * 2, 0.09, basinW - wallT * 2, GARDEN_WATER_BLUE)
  k.cyl(x, GROUND_Y + 0.36, z, 0.72, 0.03, GARDEN_WATER_FOAM)
  // Twin-tier gilded white-marble fountain column (top at +1.60)
  k.cyl(x, GROUND_Y + 0.34, z, 0.3, 0.34, ENT_PAL_MARBLE, 0.24)
  k.cyl(x, GROUND_Y + 0.66, z, 0.56, 0.13, ENT_PAL_MARBLE, 0.72)
  k.cyl(x, GROUND_Y + 0.77, z, 0.7, 0.04, ENT_PAL_GOLD)
  k.cyl(x, GROUND_Y + 0.78, z, 0.62, 0.05, GARDEN_WATER_BLUE)
  k.cyl(x, GROUND_Y + 0.82, z, 0.2, 0.26, ENT_PAL_MARBLE, 0.16)
  k.cyl(x, GROUND_Y + 1.07, z, 0.32, 0.11, ENT_PAL_MARBLE, 0.44)
  k.cyl(x, GROUND_Y + 1.16, z, 0.43, 0.04, ENT_PAL_GOLD)
  k.cyl(x, GROUND_Y + 1.18, z, 0.36, 0.05, GARDEN_WATER_FOAM)
  k.cyl(x, GROUND_Y + 1.22, z, 0.11, 0.24, GARDEN_WATER_FOAM, 0.19)
  k.cyl(x, GROUND_Y + 1.44, z, 0.17, 0.16, GARDEN_WATER_FOAM, 0.04)
}


// Reuse harbor parkTree(k, kind), grounding its y = 0.4 base cleanly onto GROUND_Y (-0.34).
function addParkTree(dest: GardenKit, kind: 'cherry' | 'oak' | 'maple' | 'cypress', x: number, z: number, quarterTurns = 0) {
  const tmp = new Kit()
  parkTree(tmp, kind)
  const xform = new T.Matrix4()
    .makeRotationY(quarterTurns * Math.PI / 2)
    .setPosition(x, GROUND_Y - 0.4, z)
  dest.tree(kind, xform)
  for (const [shape, parts] of tmp.parts) {
    let list = dest.parts.get(shape)
    if (!list) {
      list = []
      dest.parts.set(shape, list)
    }
    for (const part of parts) {
      list.push({ color: part.color, matrix: xform.clone().multiply(part.matrix) })
    }
  }
}

function bush(k: GardenKit, x: number, z: number, style: number, size: number, y: number) {
  makeBush(k, x, z, style, size, y)
  function socket(dx: number, h: number, dz: number, radius: number, power: number) {
    k.underLeaves(x + dx * size, y + h * size, z + dz * size, radius * size, power,
      -dx * size, -dz * size, true)
  }
  if (style === 1) {
    // The hedge core stays .97 deep at every size. Light opposite faces
    // just under the cap, clear of the petals along the sides.
    for (const s of [-1, 1]) socket(.52 * s, 1.17, .76 * s / size, 1.14, .46)
  } else if (style === 2) {
    // Between the high fern fronds, above the four lower sprays.
    socket(.34, .77, .22, .87, .39)
    socket(-.36, .72, -.17, .83, .36)
  } else if (style === 0 || style === 3) {
    // Beneath the upper whorl. The berry bush also has a side fork at x=.82.
    if (style === 3) socket(.87, 1.08, .31, 1.06, .46)
    else socket(.38, 1.18, .81, 1.06, .46)
    socket(-.76, 1.16, -.48, 1.06, .46)
  } else {
    k.underLeaves(x + .24 * size, y + .37 * size, z + .45 * size, 1.25 * size, .24, -.24, -.45)
  }
}

function flower(k: GardenKit, x: number, z: number, style: number, size: number, y: number) {
  makeFlower(k, x, z, style, size, y)
  k.underLeaves(x + .26 * size, y + (style === 4 ? .47 : .75) * size, z + .26 * size, 1.34 * size, .21, -.26, -.26)
}

// All anchors are in the lawn's world grid. Low beds flank the stone apron;
// full-height trees begin beyond the fence and leave room for adjacent crowns.
function addCourtyardGarden(greeneryKit: GardenKit, layout: HouseLayoutDef) {
  const yard = courtyardLayout(layout)
  const { width: W, depth: D } = layout
  const { entryX, entryZ, frontX, frontZ, sideX, sideZ, backX, backZ } = yard
  addCourtyardFence(greeneryKit.masonry, yard)

  if (yard.kind === 'studioCabin') {
    for (const s of [-1, 1]) {
      addCabinEntryPlanter(greeneryKit, s * entryX, entryZ, s > 0 ? 13 : 5)
      addWoodFlowerBed(greeneryKit, s * frontX, frontZ, false, s > 0 ? 19 : 11)
      bush(greeneryKit, s * yard.frontBushX, yard.frontBushZ, 3, 0.68, GROUND_Y)

      addWoodFlowerBed(greeneryKit, s * sideX, -sideZ, true, s > 0 ? 31 : 23)
      addWoodFlowerBed(greeneryKit, s * sideX, sideZ, true, s > 0 ? 41 : 37)
      bush(greeneryKit, s * sideX, 0, 5, 0.72, GROUND_Y)
      flower(greeneryKit, s * sideX, -7, 3, 0.72, GROUND_Y)
      flower(greeneryKit, s * sideX, 7, 4, 0.72, GROUND_Y)

      addWoodFlowerBed(greeneryKit, s * backX, backZ, false, s > 0 ? 53 : 47)
      flower(greeneryKit, s * 8, backZ, s > 0 ? 4 : 3, 0.72, GROUND_Y)

      // Outer woodland trees strictly beyond fence (|x| > fx + 2 or |z| > fz + 2).
      addParkTree(greeneryKit, 'cypress', s * (W + 10.5), -(D + 10.5), s > 0 ? 1 : 0)
      addParkTree(greeneryKit, s > 0 ? 'cherry' : 'oak', s * (W + 10), D + 10, 2)
      addParkTree(greeneryKit, s > 0 ? 'oak' : 'cherry', s * 5, -(D + 11), s > 0 ? 0 : 1)
      addParkTree(greeneryKit, s > 0 ? 'oak' : 'maple', s * (W + 11), s, 3)
      addParkTree(greeneryKit, s > 0 ? 'cherry' : 'oak', s * 9, D + 11, 1)
      bush(greeneryKit, s * (W + 8.5), -(D + 8.5), 0, 0.76, GROUND_Y)
      bush(greeneryKit, s * (W + 9.5), -(D + 3.5), 3, 0.76, GROUND_Y)
      bush(greeneryKit, s * (W + 9.5), D + 3.5, 2, 0.76, GROUND_Y)
      flower(greeneryKit, s * 4.5, D + 9, 1, 0.76, GROUND_Y)
    }
    bush(greeneryKit, 0, backZ, 5, 0.72, GROUND_Y)
  } else if (yard.kind === 'villa') {
    for (const s of [-1, 1]) {
      addCottageEntryPlanter(greeneryKit, s * entryX, entryZ, s > 0 ? 11 : 7)
      addWoodFlowerBed(greeneryKit, s * frontX, frontZ, false, s > 0 ? 21 : 13)
      bush(greeneryKit, s * yard.frontBushX, yard.frontBushZ, 2, 0.74, GROUND_Y)
      flower(greeneryKit, s * 13, frontZ, s > 0 ? 4 : 3, 0.74, GROUND_Y)

      addWoodFlowerBed(greeneryKit, s * sideX, -sideZ, true, s > 0 ? 35 : 29)
      addWoodFlowerBed(greeneryKit, s * sideX, sideZ, true, s > 0 ? 43 : 39)
      bush(greeneryKit, s * sideX, 0, 5, 0.74, GROUND_Y)
      flower(greeneryKit, s * sideX, -9, 3, 0.74, GROUND_Y)
      flower(greeneryKit, s * sideX, 9, 4, 0.74, GROUND_Y)
      addWoodFlowerBed(greeneryKit, s * backX, backZ, false, s > 0 ? 59 : 51)
      flower(greeneryKit, s * 10, backZ, s > 0 ? 3 : 4, 0.74, GROUND_Y)

      addParkTree(greeneryKit, s > 0 ? 'oak' : 'cherry', s * (W + 10), -(D + 10), 1)
      addParkTree(greeneryKit, s > 0 ? 'cherry' : 'oak', s * (W + 10), D + 10, 2)
      addParkTree(greeneryKit, s > 0 ? 'cherry' : 'maple', s * 5, -(D + 11))
      addParkTree(greeneryKit, s > 0 ? 'oak' : 'cherry', s * (W + 11), s, 3)
      addParkTree(greeneryKit, s > 0 ? 'cherry' : 'maple', s * 10, D + 11, 1)
      bush(greeneryKit, s * (W + 7.5), -(D + 9.5), 0, 0.78, GROUND_Y)
      bush(greeneryKit, s * (W + 9.5), -(D + 4.5), 3, 0.78, GROUND_Y)
      bush(greeneryKit, s * (W + 9.5), D + 4.5, 2, 0.78, GROUND_Y)
      flower(greeneryKit, s * 4.5, D + 10, 1, 0.78, GROUND_Y)
    }
    bush(greeneryKit, 0, backZ, 5, 0.76, GROUND_Y)
  } else if (yard.kind === 'villaLuxury') {
    for (const s of [-1, 1]) {
      addFormalUrnPlanter(greeneryKit, s * entryX, entryZ, false, s > 0 ? 17 : 9)
      addBoxwoodParterre(
        greeneryKit, s * frontX, frontZ, 8, 4, ENT_LUX_STONE, ENT_LUX_GOLD, GARDEN_LUX_ROSES,
        s > 0 ? 47 : 31, s > 0 ? 'fountain' : 'topiary',
      )
      bush(greeneryKit, s * 16, D + 3.5, 1, 0.84, GROUND_Y)
      flower(greeneryKit, s * 19, D + 5, 4, 0.76, GROUND_Y)

      addBoxwoodParterre(greeneryKit, s * sideX, -sideZ, 3, 5, ENT_LUX_STONE, null, GARDEN_LUX_ROSES, s > 0 ? 63 : 53)
      addBoxwoodParterre(greeneryKit, s * sideX, sideZ, 3, 5, ENT_LUX_STONE, null, GARDEN_LUX_ROSES, s > 0 ? 79 : 71)
      bush(greeneryKit, s * yard.sideBushX, 0, 5, 0.82, GROUND_Y)
      flower(greeneryKit, s * 17, -12, 3, 0.76, GROUND_Y)
      flower(greeneryKit, s * 17, 12, 4, 0.76, GROUND_Y)
      addBoxwoodParterre(greeneryKit, s * backX, backZ, 5, 3, ENT_LUX_STONE, null, GARDEN_LUX_ROSES, s > 0 ? 97 : 89)
      bush(greeneryKit, s * yard.backBushX, backZ, 1, 0.84, GROUND_Y)
      bush(greeneryKit, s * 16, backZ, 1, 0.84, GROUND_Y)

      addParkTree(greeneryKit, 'maple', s * (W + 10), -(D + 10), s)
      addParkTree(greeneryKit, 'cherry', s * (W + 10), D + 10, 2)
      addParkTree(greeneryKit, 'cherry', s * 9, -(D + 11), s)
      addParkTree(greeneryKit, 'oak', s * (W + 11), -5, 2)
      addParkTree(greeneryKit, 'cherry', s * (W + 11), 5, -s)
      addParkTree(greeneryKit, 'oak', s * 11, D + 11, s)
      bush(greeneryKit, s * (W + 9.5), -(D + 5.5), 3, 0.8, GROUND_Y)
      bush(greeneryKit, s * (W + 9.5), D + 5.5, 0, 0.8, GROUND_Y)
      flower(greeneryKit, s * 4.5, D + 11, 1, 0.8, GROUND_Y)
    }
    addBoxwoodParterre(greeneryKit, 0, backZ, 6, 3, ENT_LUX_STONE, ENT_LUX_GOLD, GARDEN_LUX_ROSES, 103)
    addParkTree(greeneryKit, 'oak', 0, -(D + 12), 1)
  } else if (yard.kind === 'villaPalace') {
    for (const s of [-1, 1]) {
      addFormalUrnPlanter(greeneryKit, s * entryX, entryZ, true, s > 0 ? 29 : 19)
      addPalaceFountain(greeneryKit.masonry, s * yard.fountainX, frontZ)
      addBoxwoodParterre(greeneryKit, s * frontX, frontZ, 3, 3, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 41 : 37)
      addBoxwoodParterre(greeneryKit, s * yard.outerX, frontZ, 4, 3, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 59 : 53)
      bush(greeneryKit, s * 20, frontZ, 1, 0.88, GROUND_Y)
      flower(greeneryKit, s * 23, D + 4, 3, 0.78, GROUND_Y)

      addBoxwoodParterre(greeneryKit, s * sideX, -sideZ, 3, 4, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 73 : 67)
      addBoxwoodParterre(greeneryKit, s * sideX, 0, 3, 4, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 83 : 79)
      addBoxwoodParterre(greeneryKit, s * sideX, sideZ, 3, 4, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 97 : 89)
      for (const t of [-1, 1]) {
        bush(greeneryKit, s * yard.sideBushX, t * yard.sideBushZ, 1, 0.84, GROUND_Y)
        bush(greeneryKit, s * yard.sideBushX, t * 14, 5, 0.82, GROUND_Y)
      }
      addBoxwoodParterre(greeneryKit, s * backX, backZ, 5, 3, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 113 : 107)
      addBoxwoodParterre(greeneryKit, s * yard.backOuterX, backZ, 5, 3, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, s > 0 ? 131 : 127)
      bush(greeneryKit, s * yard.backBushX, backZ, 1, 0.88, GROUND_Y)
      bush(greeneryKit, s * yard.backOuterBushX, backZ, 2, 0.82, GROUND_Y)

      // The three cypress roots have integral offsets from the half-stud anchor.
      for (const x of [8.5, 16.5]) addParkTree(greeneryKit, 'cypress', s * x, D + 10.5)
      for (const x of [4.5, 13.5]) addParkTree(greeneryKit, 'cypress', s * x, -(D + 10.5), 2)
      for (const z of [-10.5, 0.5, 10.5]) addParkTree(greeneryKit, 'cypress', s * (W + 10.5), z, s)
      addParkTree(greeneryKit, 'cherry', s * (W + 10), -(D + 10), s)
      addParkTree(greeneryKit, 'maple', s * (W + 10), D + 10, -s)
      addParkTree(greeneryKit, 'oak', s * 13, -(D + 19), s)
      addParkTree(greeneryKit, 'cherry', s * (W + 19), -5, s)
      addParkTree(greeneryKit, 'oak', s * (W + 19), 5, -s)
      bush(greeneryKit, s * 12.5, D + 10.5, 2, 0.84, GROUND_Y)
      bush(greeneryKit, s * 9.5, -(D + 10.5), 0, 0.84, GROUND_Y)
      flower(greeneryKit, s * 4, D + 11, 3, 0.82, GROUND_Y)
    }
    addBoxwoodParterre(greeneryKit, 0, backZ, 6, 3, ENT_PAL_MARBLE, ENT_PAL_GOLD, GARDEN_PAL_ROSES, 101)
    addParkTree(greeneryKit, 'maple', 0, -(D + 19), 1)
  } else {
    const _exhaustive: never = yard
    throw new Error(`Unhandled courtyard garden kind: ${String(_exhaustive)}`)
  }
}

function buildSurroundings(
  layout: HouseLayoutDef,
  outdoorGroundMaterial: T.MeshStandardMaterial,
  outdoorPropMaterial: T.MeshStandardMaterial,
) {
  const surroundingsGroup = new T.Group()
  surroundingsGroup.name = 'house-surroundings'

  const W = layout.width
  const D = layout.depth
  const ent = layout.entrance
  const entCenterX = (ent.x + ent.span / 2) * cellSize - W

  // 1. Harbor-style green grass ground (top flush at GROUND_Y = -0.34, 1.0-pitch stud shader).
  // Central tiled 8×8 lawn zone extends ~32+ units past all walls; 4 framing slabs extend to ±120
  // so extreme zoom-out / ultrawide viewports never expose bare edges and never Z-fight.
  const lawnKit = new Kit()
  const plotHalf = Math.ceil((Math.max(W, D) + 32) / 8) * 8
  const outerHalf = 120
  const slabH = 0.3
  const slabY = GROUND_Y - slabH

  for (let bz = -plotHalf; bz < plotHalf; bz += 8) {
    for (let bx = -plotHalf; bx < plotHalf; bx += 8) {
      const cx = bx + 4
      const cz = bz + 4
      const dist = Math.max(Math.abs(cx) - W, Math.abs(cz) - D)
      // Blend smoothly into default harbor grass green (0x93ca50) toward the outer rim.
      const col =
        dist > 28
          ? GROUND_BASE_GRASS
          : GROUND_LAWN_TONES[hash(bx >> 3, bz >> 3, 71) % GROUND_LAWN_TONES.length]
      lawnKit.flat(cx, slabY, cz, 8, slabH, 8, col)
    }
  }
  const frameDepth = outerHalf - plotHalf
  const frameCenter = plotHalf + frameDepth / 2
  lawnKit.flat(0, slabY, -frameCenter, outerHalf * 2, slabH, frameDepth, GROUND_BASE_GRASS)
  lawnKit.flat(0, slabY, frameCenter, outerHalf * 2, slabH, frameDepth, GROUND_BASE_GRASS)
  lawnKit.flat(-frameCenter, slabY, 0, frameDepth, slabH, plotHalf * 2, GROUND_BASE_GRASS)
  lawnKit.flat(frameCenter, slabY, 0, frameDepth, slabH, plotHalf * 2, GROUND_BASE_GRASS)

  const lawnGroup = lawnKit.build(false)
  lawnGroup.name = 'house-outdoor-grass'
  for (const child of lawnGroup.children) {
    if (child instanceof T.InstancedMesh) {
      child.material = outdoorGroundMaterial
    }
  }
  surroundingsGroup.add(lawnGroup)

  // 2. Smooth harbor-style perimeter stone apron (~1.0 wide around the plinth outer edge,
  // avoiding the south entrance landing steps) + bespoke south promenade leading to plotHalf.
  const walkwayKit = new Kit()
  const apronInnerX = W + EXT_WALL_T + 0.18
  const apronInnerZ = D + EXT_WALL_T + 0.18
  const apronOuterX = W + 2.0
  const apronOuterZ = D + 2.0
  const apronW = apronOuterX - apronInnerX
  const apronCX = (apronInnerX + apronOuterX) / 2
  const apronCZ = (apronInnerZ + apronOuterZ) / 2
  const apronPalette = APRON_PALETTES[layout.kind]
  const stepHalfW = (ent.span * cellSize + 0.8) / 2

  const addStoneApronRun = (axis: 'x' | 'z', fixed: number, a: number, b: number, seedBase: number) => {
    const len = b - a
    if (len <= 0.1) return
    const mid = (a + b) / 2
    if (axis === 'x') {
      walkwayKit.flat(mid, GROUND_Y - 0.01, fixed, len, 0.026, apronW, APRON_GROUT)
    } else {
      walkwayKit.flat(fixed, GROUND_Y - 0.01, mid, apronW, 0.026, len, APRON_GROUT)
    }
    const count = Math.max(1, Math.round(len))
    const step = len / count
    for (let i = 0; i < count; i++) {
      const u = a + (i + 0.5) * step
      const col = apronPalette[hash(seedBase + i, Math.round(fixed * 2), 91) % apronPalette.length]
      if (axis === 'x') {
        walkwayKit.tile(u, GROUND_Y - 0.008, fixed, step, apronW, col, 0.068)
      } else {
        walkwayKit.tile(fixed, GROUND_Y - 0.008, u, apronW, step, col, 0.068)
      }
    }
  }

  // Four corner stone tiles + four perimeter runs (south split around entrance steps)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * apronCX
      const cz = sz * apronCZ
      walkwayKit.flat(cx, GROUND_Y - 0.01, cz, apronW, 0.026, apronW, APRON_GROUT)
      walkwayKit.tile(cx, GROUND_Y - 0.008, cz, apronW, apronW, apronPalette[0], 0.068)
    }
  }
  addStoneApronRun('x', -apronCZ, -apronInnerX, apronInnerX, 11)
  addStoneApronRun('z', -apronCX, -apronInnerZ, apronInnerZ, 37)
  addStoneApronRun('z', apronCX, -apronInnerZ, apronInnerZ, 61)
  addStoneApronRun('x', apronCZ, -apronInnerX, entCenterX - stepHalfW - 0.02, 83)
  addStoneApronRun('x', apronCZ, entCenterX + stepHalfW + 0.02, apronInnerX, 109)

  const walkStartZ = D + 2
  const walkEndZ = plotHalf
  const walkLen = walkEndZ - walkStartZ

  if (layout.kind === 'studioCabin') {
    // 4-stud-wide warm natural flagstone & timber-sleeper cabin path with dark oak curbs
    for (let z = walkStartZ; z < walkEndZ; z += 2) {
      const rowIdx = (z - walkStartZ) >> 1
      const segD = Math.min(2, walkEndZ - z)
      if (segD < 0.3) continue
      walkwayKit.box(entCenterX, GROUND_Y - 0.01, z + 0.12, 3.88, 0.048, 0.2, ENT_CABIN_TIMBER)
      const stoneD = segD - 0.3
      if (stoneD > 0.1) {
        const cz = z + 0.26 + stoneD / 2
        const flip = rowIdx % 2 === 1
        const leftW = flip ? 1.62 : 2.16
        const leftX = entCenterX + (flip ? -1.12 : -0.85)
        const rightW = flip ? 2.16 : 1.62
        const rightX = entCenterX + (flip ? 0.85 : 1.12)
        const colL = WALKWAY_CABIN_STONE[hash(rowIdx * 2, rowIdx * 5, 79) % WALKWAY_CABIN_STONE.length]
        const colR = WALKWAY_CABIN_STONE[hash(rowIdx * 2 + 1, rowIdx * 7, 97) % WALKWAY_CABIN_STONE.length]
        walkwayKit.box(leftX, GROUND_Y - 0.01, cz, leftW, 0.045, stoneD, colL)
        walkwayKit.box(rightX, GROUND_Y - 0.01, cz, rightW, 0.045, stoneD, colR)
      }
    }
    for (const side of [-1, 1]) {
      walkwayKit.box(
        entCenterX + side * 2.04,
        GROUND_Y - 0.01,
        walkStartZ + walkLen / 2,
        0.18,
        0.064,
        walkLen,
        ENT_CABIN_TIMBER_DARK,
      )
    }
  } else if (layout.kind === 'villa') {
    // 4-stud-wide warm pearl-stone cottage path with light stone curbs
    for (let z = walkStartZ; z < walkEndZ; z += 2) {
      const rowIdx = (z - walkStartZ) >> 1
      for (let sx = 0; sx < 2; sx++) {
        const px = entCenterX - 1 + sx * 2
        const col = WALKWAY_PEARL[hash(sx + rowIdx, rowIdx * 3, 83) % WALKWAY_PEARL.length]
        walkwayKit.box(px, GROUND_Y - 0.01, z + 1, 1.94, 0.045, 1.94, col)
      }
    }
    for (const side of [-1, 1]) {
      walkwayKit.box(
        entCenterX + side * 2.08,
        GROUND_Y - 0.01,
        walkStartZ + walkLen / 2,
        0.16,
        0.06,
        walkLen,
        WALKWAY_CURB,
      )
    }
  } else if (layout.kind === 'villaLuxury') {
    // 4.6-stud-wide French white & warm-cream checkerboard marble promenade with gilded edge lines
    const tileW = 1.1
    const cols = 4
    for (let z = walkStartZ; z < walkEndZ; z += 1.5) {
      const rowIdx = Math.round((z - walkStartZ) / 1.5)
      const tileD = Math.min(1.5, walkEndZ - z)
      for (let c = 0; c < cols; c++) {
        const px = entCenterX + (c - (cols - 1) / 2) * tileW
        const col = (rowIdx + c) % 2 === 0 ? ENT_LUX_MARBLE : GARDEN_MARBLE_WARM
        walkwayKit.box(px, GROUND_Y - 0.01, z + tileD / 2, tileW - 0.04, 0.048, tileD - 0.04, col)
      }
    }
    for (const side of [-1, 1]) {
      walkwayKit.box(
        entCenterX + side * 2.26,
        GROUND_Y - 0.008,
        walkStartZ + walkLen / 2,
        0.1,
        0.056,
        walkLen,
        ENT_LUX_GOLD,
      )
      walkwayKit.box(
        entCenterX + side * 2.4,
        GROUND_Y - 0.01,
        walkStartZ + walkLen / 2,
        0.18,
        0.064,
        walkLen,
        ENT_LUX_STONE,
      )
    }
  } else if (layout.kind === 'villaPalace') {
    // 5.2-stud-wide royal white-marble ceremonial avenue with crimson carpet inlay & twin gilded borders
    for (let z = walkStartZ; z < walkEndZ; z += 2) {
      const rowIdx = (z - walkStartZ) >> 1
      const segD = Math.min(2, walkEndZ - z)
      const cz = z + segD / 2
      // Flanking white marble bands
      for (const side of [-1, 1]) {
        const marbleCol = (rowIdx + (side > 0 ? 1 : 0)) % 2 === 0 ? ENT_PAL_MARBLE : GARDEN_MARBLE_WARM
        walkwayKit.box(entCenterX + side * 1.82, GROUND_Y - 0.01, cz, 1.48, 0.05, segD - 0.04, marbleCol)
      }
      // Central royal crimson stone carpet runner
      const carpetCol = rowIdx % 2 === 0 ? GARDEN_CARPET_CRIMSON : GARDEN_CARPET_CRIMSON_DARK
      walkwayKit.box(entCenterX, GROUND_Y - 0.006, cz, 1.82, 0.056, segD - 0.03, carpetCol)
    }
    for (const side of [-1, 1]) {
      // Twin gilded carpet trim rails
      walkwayKit.box(
        entCenterX + side * 0.99,
        GROUND_Y - 0.005,
        walkStartZ + walkLen / 2,
        0.14,
        0.06,
        walkLen,
        ENT_PAL_GOLD,
      )
      // Outer marble & carved-stone avenue curbs
      walkwayKit.box(
        entCenterX + side * 2.66,
        GROUND_Y - 0.01,
        walkStartZ + walkLen / 2,
        0.2,
        0.068,
        walkLen,
        ENT_PAL_STONE,
      )
    }
  } else {
    const _exhaustive: never = layout.kind
    throw new Error(`Unhandled walkway house kind: ${String(_exhaustive)}`)
  }

  const walkwayGroup = walkwayKit.build(false)
  walkwayGroup.name = 'house-outdoor-walkway'
  applyInstancedMaterial(walkwayGroup, outdoorPropMaterial)
  surroundingsGroup.add(walkwayGroup)

  // 3. One static batch for the courtyard and its surrounding trees.
  const greeneryKit = new GardenKit()
  addCourtyardGarden(greeneryKit, layout)

  const garden = greeneryKit.buildGarden()
  const greeneryGroup = garden.group
  greeneryGroup.name = 'house-outdoor-greenery'
  applyInstancedMaterial(greeneryGroup, outdoorPropMaterial)
  garden.attach()
  for (const mesh of greeneryGroup.children) mesh.userData[outsideRooms] = true
  surroundingsGroup.add(greeneryGroup)

  return { surroundingsGroup, garden }
}

export function buildHouseGrounds(
  layout: HouseLayoutDef,
  materials: HouseMaterials,
): HouseGrounds {
  const outdoorGroundMaterial = createStudSurfaceMaterial(GROUND_Y - 0.03, GROUND_Y + 0.03)
  const { surroundingsGroup, garden } = buildSurroundings(layout, outdoorGroundMaterial, materials.surface)

  return {
    root: surroundingsGroup,
    setGardenNight: garden.setGardenNight,
    dispose() {
      release(surroundingsGroup)
      garden.dispose()
      outdoorGroundMaterial.dispose()
    },
  }
}

function addExteriorWindow(
  k: Kit,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  inwardNormal: number,
  span: number,
  useGoldFrame: boolean,
) {
  const openW = span * cellSize - WIN_MARGIN * 2
  const openH = WIN_TOP - WIN_BOTTOM
  const frameCol = useGoldFrame ? WIN_GOLD : WIN_WOOD
  const frameT = WIN_FRAME_T
  const frameD = EXT_WALL_T + 0.08

  // Sill & head lintel spanning slightly past the window jambs
  if (axis === 'x') {
    k.box(uCenter, WIN_BOTTOM - 0.08, wallCenter, openW + 0.24, 0.12, EXT_WALL_T + 0.22, WIN_SILL)
    k.box(uCenter, WIN_TOP - 0.02, wallCenter, openW + 0.2, 0.12, EXT_WALL_T + 0.14, frameCol)
    // Left & right jamb frames
    for (const s of [-1, 1]) {
      k.box(uCenter + s * (openW / 2 - frameT / 2), WIN_BOTTOM + 0.04, wallCenter, frameT, openH - 0.06, frameD, frameCol)
    }
    // Delicate French mullions
    const panes = span >= 2 ? 3 : 2
    for (let m = 1; m < panes; m++) {
      const mu = uCenter - openW / 2 + (openW * m) / panes
      k.flat(mu, WIN_BOTTOM + 0.06, wallCenter, 0.065, openH - 0.1, 0.12, frameCol)
    }
    k.flat(uCenter, WIN_BOTTOM + openH * 0.56, wallCenter, openW - 0.12, 0.065, 0.12, frameCol)
    // Subtle corner glass sheen
    k.flat(uCenter - openW * 0.24, WIN_TOP - 0.55, wallCenter + inwardNormal * 0.04, 0.07, 0.42, 0.012, WIN_GLINT, -0.52)
  } else {
    k.box(wallCenter, WIN_BOTTOM - 0.08, uCenter, EXT_WALL_T + 0.22, 0.12, openW + 0.24, WIN_SILL)
    k.box(wallCenter, WIN_TOP - 0.02, uCenter, EXT_WALL_T + 0.14, 0.12, openW + 0.2, frameCol)
    for (const s of [-1, 1]) {
      k.box(wallCenter, WIN_BOTTOM + 0.04, uCenter + s * (openW / 2 - frameT / 2), frameD, openH - 0.06, frameT, frameCol)
    }
    const panes = span >= 2 ? 3 : 2
    for (let m = 1; m < panes; m++) {
      const mu = uCenter - openW / 2 + (openW * m) / panes
      k.flat(wallCenter, WIN_BOTTOM + 0.06, mu, 0.12, openH - 0.1, 0.065, frameCol)
    }
    k.flat(wallCenter, WIN_BOTTOM + openH * 0.56, uCenter, 0.12, 0.065, openW - 0.12, frameCol)
    k.flat(wallCenter + inwardNormal * 0.04, WIN_TOP - 0.55, uCenter - openW * 0.24, 0.012, 0.42, 0.07, WIN_GLINT, 0, -0.52)
  }
}

// Translucent glass (tinted via HouseMaterials.setWindowTint)
function addWindowGlass(
  parent: T.Group,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  span: number,
  glass: HouseGlass,
  paneGeos: T.BufferGeometry[],
) {
  const paneW = span * cellSize - WIN_MARGIN * 2 - WIN_FRAME_T * 1.4
  const paneH = WIN_TOP - WIN_BOTTOM - 0.16
  const paneGeo =
    axis === 'x'
      ? new T.BoxGeometry(paneW, paneH, 0.045)
      : new T.BoxGeometry(0.045, paneH, paneW)
  paneGeos.push(paneGeo)
  for (const pane of glassSides(paneGeo, glass, 'house-window-pane')) {
    pane.position.set(
      axis === 'x' ? uCenter : wallCenter,
      (WIN_BOTTOM + WIN_TOP) / 2,
      axis === 'x' ? wallCenter : uCenter,
    )
    parent.add(pane)
  }
}

type DoorPivotEntry =
  | { kind: 'interior'; pivot: T.Group; angle: number }
  | { kind: 'entrance'; leftPivot: T.Group; rightPivot: T.Group; angle: number }

const MAX_DOOR_ANGLE = 1.65

// Fixed villa-specific double entrance doors strictly matched to each exterior harbor villa model.
// Static surround (threshold, jambs, pilasters, lintels, pediment, hinges) stays in `k`;
// movable left/right leaves (with embedded glass panes) are returned as hinged `T.Group` pivots.
function addSouthEntranceDoor(
  k: Kit,
  kind: HouseKind,
  uCenter: number,
  wallCenter: number,
  span: number,
  windowGlass: HouseGlass,
  paneGeos: T.BufferGeometry[],
): { leftPivot: T.Group; rightPivot: T.Group } {
  const spanLen = span * cellSize
  const openW = Math.min(spanLen - WIN_MARGIN * 2, 3.32)
  const jambW = 0.16
  const leafSpan = (openW - jambW * 2 - 0.06) / 2
  const doorH = EXT_DOOR_TOP - 0.08
  const leafT = 0.14

  const buildLeaf = (
    s: -1 | 1,
    populate: (leafKit: Kit, lx: number, hingeX: number, leafPanes: T.Mesh[]) => void,
  ): T.Group => {
    const hingeX = uCenter + s * (openW / 2 - jambW)
    const lx = uCenter + s * (leafSpan / 2 + 0.025) - hingeX
    const pivot = new T.Group()
    pivot.name = s < 0 ? 'entrance-door-leaf-left' : 'entrance-door-leaf-right'
    pivot.position.set(hingeX, 0, wallCenter)
    const leafKit = new Kit()
    const leafPanes: T.Mesh[] = []
    populate(leafKit, lx, hingeX, leafPanes)
    pivot.add(leafKit.build())
    for (const pane of leafPanes) pivot.add(pane)
    return pivot
  }

  if (kind === 'studioCabin') {
    // Studio Cabin: dark oak timber frame + light oak trim + exterior dark-iron warm porch lanterns +
    // dark oak double leaves with 3 light-wood horizontal rails + lower deep-timber recess with 3 vertical
    // honey-wood planks + upper cream-white 2×2 muntin window + dark-iron outer hinges & straps + brass pulls.
    k.box(uCenter, 0, wallCenter, openW + 0.22, 0.04, EXT_WALL_T + 0.2, ENT_CABIN_TIMBER_DARK)
    k.box(uCenter, 0.04, wallCenter, openW + 0.14, 0.02, EXT_WALL_T + 0.14, ENT_CABIN_TIMBER_LIGHT)
    k.box(uCenter, EXT_DOOR_TOP - 0.06, wallCenter, openW + 0.32, 0.18, EXT_WALL_T + 0.18, ENT_CABIN_TIMBER_DARK)
    k.box(uCenter, EXT_DOOR_TOP + 0.12, wallCenter, openW + 0.42, 0.08, EXT_WALL_T + 0.24, ENT_CABIN_TIMBER_LIGHT)
    for (const s of [-1, 1]) {
      const jx = uCenter + s * (openW / 2 - jambW / 2)
      k.box(jx, 0.06, wallCenter, jambW, doorH - 0.06, EXT_WALL_T + 0.14, ENT_CABIN_TIMBER_DARK)
      // Exterior dark-iron & warm-glow porch wall lantern with brass finial
      const lanternX = uCenter + s * (openW / 2 + 0.09)
      const faceZ = wallCenter + EXT_WALL_T / 2
      k.box(lanternX, 2.38, faceZ + 0.03, 0.14, 0.26, 0.06, ENT_CABIN_IRON)
      k.box(lanternX, 2.55, faceZ + 0.1, 0.06, 0.06, 0.14, ENT_CABIN_IRON)
      k.box(lanternX, 2.25, faceZ + 0.17, 0.18, 0.05, 0.18, ENT_CABIN_IRON)
      k.box(lanternX, 2.3, faceZ + 0.17, 0.14, 0.2, 0.14, ENT_CABIN_LAMP)
      k.box(lanternX, 2.5, faceZ + 0.17, 0.22, 0.06, 0.22, ENT_CABIN_IRON)
      k.cyl(lanternX, 2.56, faceZ + 0.17, 0.044, 0.065, ENT_CABIN_BRASS)
      // Outer dark-iron hinge barrels along the jamb pivot axis
      const pinX = uCenter + s * (openW / 2 - jambW - 0.01)
      for (const hy of [0.48, 2.86]) {
        k.cyl(pinX, hy, wallCenter, 0.058, 0.36, ENT_CABIN_IRON)
      }
    }

    const buildCabinLeaf = (s: -1 | 1) =>
      buildLeaf(s, (leafKit, lx, hingeX, leafPanes) => {
        const lowerTop = 1.56
        const glassY0 = 1.76
        const glassY1 = 3.28
        const glassH = glassY1 - glassY0
        const stileW = 0.16
        const inward = -s

        // Solid dark oak body: lower panel field, middle rail, upper outer stiles & top rail
        leafKit.box(lx, 0.06, 0, leafSpan, lowerTop - 0.06, leafT, ENT_CABIN_TIMBER_DARK)
        leafKit.box(lx, lowerTop, 0, leafSpan, glassY0 - lowerTop, leafT, ENT_CABIN_TIMBER_DARK)
        leafKit.box(lx, glassY1, 0, leafSpan, doorH - glassY1, leafT, ENT_CABIN_TIMBER_DARK)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (leafSpan / 2 - stileW / 2), glassY0, 0, stileW, glassH, leafT, ENT_CABIN_TIMBER_DARK)
        }

        // Three light-oak horizontal trim rails (+0.022 proud of slab on both faces)
        for (const ry of [0.16, 1.58, 3.34]) {
          leafKit.box(lx, ry, 0, leafSpan - 0.24, 0.1, leafT + 0.044, ENT_CABIN_TIMBER_LIGHT)
        }

        // Lower recessed deep-timber groove (+0.021 proud of slab) + 3 vertical honey-wood planks (+0.022 proud of groove)
        leafKit.box(lx, 0.3, 0, leafSpan - 0.24, 1.22, leafT + 0.042, ENT_CABIN_TIMBER_DEEP)
        for (const offset of [-0.35, 0, 0.35]) {
          leafKit.box(lx + offset, 0.36, 0, 0.28, 1.1, leafT + 0.086, ENT_CABIN_TIMBER)
        }

        // Upper cream-white window outer frame (+0.022 proud of slab) + split 2×2 cream cross muntins
        const frameW = leafSpan - stileW * 2
        leafKit.box(lx, glassY0, 0, frameW, 0.08, leafT + 0.044, ENT_CABIN_CREAM)
        leafKit.box(lx, glassY1 - 0.08, 0, frameW, 0.08, leafT + 0.044, ENT_CABIN_CREAM)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (frameW / 2 - 0.04), glassY0 + 0.08, 0, 0.08, glassH - 0.16, leafT + 0.044, ENT_CABIN_CREAM)
        }
        leafKit.flat(lx, glassY0 + 0.08, 0, 0.06, glassH - 0.16, 0.1, ENT_CABIN_CREAM)
        const halfMuntinW = (frameW - 0.16 - 0.06) / 2
        const midY = (glassY0 + glassY1) / 2 - 0.03
        for (const side of [-1, 1]) {
          leafKit.flat(lx + side * (0.03 + halfMuntinW / 2), midY, 0, halfMuntinW, 0.06, 0.1, ENT_CABIN_CREAM)
        }

        // Outer dark-iron decorative hinge strap plates strictly inside the outer stile
        for (const hy of [0.48, 2.86]) {
          leafKit.box(inward * 0.06, hy + 0.12, 0, 0.11, 0.11, leafT + 0.044, ENT_CABIN_IRON)
        }

        // Double-sided brass pull handle mounted cleanly on the inner meeting stile
        const hx = uCenter + s * 0.085 - hingeX
        leafKit.box(hx, 1.4, 0, 0.08, 0.44, leafT + 0.044, ENT_CABIN_BRASS)
        for (const fz of [-1, 1]) {
          for (const py of [1.48, 1.76]) {
            leafKit.box(hx, py, fz * 0.106, 0.042, 0.042, 0.028, ENT_CABIN_BRASS)
          }
          leafKit.box(hx, 1.46, fz * 0.136, 0.048, 0.34, 0.032, ENT_CABIN_BRASS)
        }

        addDoorGlassPane(
          'x',
          lx,
          0,
          glassY0 + 0.08,
          glassY1 - 0.08,
          frameW - 0.16,
          0.04,
          windowGlass,
          paneGeos,
          leafPanes,
          'house-door-pane',
        )
      })

    return { leftPivot: buildCabinLeaf(-1), rightPivot: buildCabinLeaf(1) }
  }

  if (kind === 'villa') {
    // Coastal Villa: cream stone surround + warm walnut threshold & twin walnut leaves + honey trim +
    // deep cedar lower raised panel + upper 6-pane cream-mullioned French glass + brass hinges & twin pulls.
    k.box(uCenter, 0, wallCenter, openW + 0.22, 0.06, EXT_WALL_T + 0.18, ENT_VILLA_WALNUT)
    k.box(uCenter, 0.045, wallCenter, openW + 0.14, 0.025, EXT_WALL_T + 0.2, ENT_VILLA_HONEY)
    k.box(uCenter, EXT_DOOR_TOP - 0.06, wallCenter, openW + 0.26, 0.16, EXT_WALL_T + 0.16, ENT_VILLA_CREAM)
    k.box(uCenter, EXT_DOOR_TOP + 0.08, wallCenter, openW + 0.38, 0.09, EXT_WALL_T + 0.24, ENT_VILLA_CREAM)
    for (const s of [-1, 1]) {
      const jx = uCenter + s * (openW / 2 - jambW / 2)
      k.box(jx, 0.05, wallCenter, jambW, doorH, EXT_WALL_T + 0.12, ENT_VILLA_CREAM)
      // Brass hinges visible on both faces along the outer jamb pivot
      const pinX = uCenter + s * (openW / 2 - jambW - 0.01)
      for (const hy of [0.46, 2.9]) {
        k.cyl(pinX, hy, wallCenter, 0.055, 0.34, ENT_VILLA_BRASS)
      }
    }

    const buildVillaLeaf = (s: -1 | 1) =>
      buildLeaf(s, (leafKit, lx, hingeX, leafPanes) => {
        const lowerTop = 1.36
        const glassY0 = 1.44
        const glassY1 = doorH - 0.16
        const glassH = glassY1 - glassY0
        const stileW = 0.15

        // Lower solid walnut section + horizontal honey wood accent bars (double-sided)
        leafKit.box(lx, 0.06, 0, leafSpan, lowerTop - 0.06, leafT, ENT_VILLA_WALNUT)
        for (const ry of [0.14, 1.24, doorH - 0.12]) {
          leafKit.box(lx, ry, 0, leafSpan - 0.12, 0.1, leafT + 0.032, ENT_VILLA_HONEY)
        }
        // Lower deep-cedar recessed panel & walnut core (double-sided relief)
        leafKit.box(lx, 0.32, 0, leafSpan - 0.24, 0.82, leafT + 0.032, ENT_VILLA_CEDAR)
        leafKit.box(lx, 0.41, 0, leafSpan - 0.38, 0.64, leafT + 0.054, ENT_VILLA_WALNUT)

        // Upper walnut outer stiles & top rail framing the open glass bay
        leafKit.box(lx, glassY1, 0, leafSpan, doorH - glassY1, leafT, ENT_VILLA_WALNUT)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (leafSpan / 2 - stileW / 2), lowerTop, 0, stileW, glassY1 - lowerTop, leafT, ENT_VILLA_WALNUT)
        }
        // Cream French window inner frame + 6-pane cream muntins (1 vertical + 2 horizontal)
        const frameW = leafSpan - stileW * 2
        leafKit.box(lx, lowerTop, 0, frameW + 0.06, 0.08, leafT + 0.02, ENT_VILLA_CREAM)
        leafKit.box(lx, glassY1 - 0.06, 0, frameW + 0.06, 0.08, leafT + 0.02, ENT_VILLA_CREAM)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (frameW / 2 - 0.03), glassY0, 0, 0.075, glassH, leafT + 0.02, ENT_VILLA_CREAM)
        }
        leafKit.flat(lx, glassY0, 0, 0.055, glassH, 0.1, ENT_VILLA_CREAM)
        for (const frac of [1 / 3, 2 / 3]) {
          leafKit.flat(lx, glassY0 + glassH * frac - 0.028, 0, frameW - 0.08, 0.055, 0.1, ENT_VILLA_CREAM)
        }
        // Double-sided brass pull handles near the center meeting stile
        const hx = uCenter + s * 0.17 - hingeX
        leafKit.box(hx, 1.38, 0, 0.085, 0.44, leafT + 0.04, ENT_VILLA_BRASS)
        for (const fz of [-1, 1]) {
          leafKit.box(hx, 1.44, fz * 0.12, 0.06, 0.34, 0.04, ENT_VILLA_BRASS)
          for (const py of [1.46, 1.74]) {
            leafKit.box(hx, py, fz * 0.09, 0.045, 0.045, 0.06, ENT_VILLA_BRASS)
          }
        }
        addDoorGlassPane(
          'x',
          lx,
          0,
          glassY0 + 0.02,
          glassY1 - 0.06,
          frameW - 0.1,
          0.04,
          windowGlass,
          paneGeos,
          leafPanes,
          'house-door-pane',
        )
      })

    return { leftPivot: buildVillaLeaf(-1), rightPivot: buildVillaLeaf(1) }
  }

  if (kind === 'villaLuxury') {
    // Luxury Garden Villa: carved fluted white-marble piers + gold neckings & lantern accents +
    // carved grey-stone threshold + deep mahogany double leaves + brushed gold kickplate & waist rail +
    // gilded lower mahogany relief + gold/white 6-pane French glass + elongated gilded twin pulls.
    k.box(uCenter, 0, wallCenter, openW + 0.24, 0.06, EXT_WALL_T + 0.2, ENT_LUX_STONE)
    k.box(uCenter, 0.045, wallCenter, openW + 0.14, 0.022, EXT_WALL_T + 0.22, ENT_LUX_GOLD)
    k.box(uCenter, EXT_DOOR_TOP - 0.07, wallCenter, openW + 0.3, 0.17, EXT_WALL_T + 0.18, ENT_LUX_MARBLE)
    k.box(uCenter, EXT_DOOR_TOP + 0.09, wallCenter, openW + 0.42, 0.07, EXT_WALL_T + 0.24, ENT_LUX_GOLD)
    k.box(uCenter, EXT_DOOR_TOP + 0.15, wallCenter, openW + 0.48, 0.09, EXT_WALL_T + 0.28, ENT_LUX_MARBLE)
    for (const s of [-1, 1]) {
      const jx = uCenter + s * (openW / 2 - jambW / 2)
      k.box(jx, 0.05, wallCenter, jambW + 0.04, doorH, EXT_WALL_T + 0.14, ENT_LUX_MARBLE)
      // Fluted pilaster ribs + upper & lower gold necking rings
      k.box(jx, 0.26, wallCenter, jambW + 0.08, 0.07, EXT_WALL_T + 0.18, ENT_LUX_GOLD)
      k.box(jx, doorH - 0.26, wallCenter, jambW + 0.08, 0.07, EXT_WALL_T + 0.18, ENT_LUX_GOLD)
      k.box(jx, 0.34, wallCenter, 0.05, doorH - 0.62, EXT_WALL_T + 0.18, ENT_LUX_STONE)
      // Subtle twin-sided pilaster coach-lantern accent on the jamb shoulder
      const lanternX = uCenter + s * (openW / 2 + 0.06)
      k.box(lanternX, 2.38, wallCenter, 0.12, 0.32, EXT_WALL_T + 0.22, ENT_LUX_GOLD)
      k.box(lanternX, 2.44, wallCenter, 0.09, 0.2, EXT_WALL_T + 0.25, ENT_LUX_LAMP)
      // Three gilded brass hinges along the outer jamb pivot
      const pinX = uCenter + s * (openW / 2 - jambW - 0.01)
      for (const hy of [0.44, 1.72, 2.98]) {
        k.cyl(pinX, hy, wallCenter, 0.052, 0.32, ENT_LUX_GOLD)
      }
    }

    const buildLuxuryLeaf = (s: -1 | 1) =>
      buildLeaf(s, (leafKit, lx, hingeX, leafPanes) => {
        const lowerTop = 1.28
        const glassY0 = 1.38
        const glassY1 = doorH - 0.18
        const glassH = glassY1 - glassY0
        const stileW = 0.14

        // Deep mahogany lower door leaf + brushed gold kickplate & accent rails (double-sided)
        leafKit.box(lx, 0.06, 0, leafSpan, lowerTop - 0.06, leafT, ENT_LUX_MAHOGANY)
        leafKit.box(lx, 0.06, 0, leafSpan - 0.06, 0.24, leafT + 0.032, ENT_LUX_GOLD)
        for (const ry of [1.18, doorH - 0.12]) {
          leafKit.box(lx, ry, 0, leafSpan - 0.08, 0.085, leafT + 0.032, ENT_LUX_GOLD)
        }
        // Gilded lower mahogany relief panel
        leafKit.box(lx, 0.36, 0, leafSpan - 0.2, 0.74, leafT + 0.03, ENT_LUX_GOLD)
        leafKit.box(lx, 0.41, 0, leafSpan - 0.3, 0.64, leafT + 0.048, ENT_LUX_MAHOGANY_DEEP)
        leafKit.box(lx, 0.49, 0, leafSpan - 0.44, 0.48, leafT + 0.062, ENT_LUX_MAHOGANY)

        // Upper mahogany stiles & top rail
        leafKit.box(lx, glassY1, 0, leafSpan, doorH - glassY1, leafT, ENT_LUX_MAHOGANY)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (leafSpan / 2 - stileW / 2), lowerTop, 0, stileW, glassY1 - lowerTop, leafT, ENT_LUX_MAHOGANY)
        }
        // Gold outer bezel + white marble inner window frame + 6-pane white French muntins
        const frameW = leafSpan - stileW * 2
        leafKit.box(lx, lowerTop, 0, frameW + 0.06, 0.06, leafT + 0.032, ENT_LUX_GOLD)
        leafKit.box(lx, glassY1 - 0.05, 0, frameW + 0.06, 0.06, leafT + 0.032, ENT_LUX_GOLD)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (frameW / 2 - 0.025), lowerTop, 0, 0.055, glassY1 - lowerTop, leafT + 0.032, ENT_LUX_GOLD)
          leafKit.box(lx + side * (frameW / 2 - 0.065), glassY0, 0, 0.05, glassH, leafT + 0.02, ENT_LUX_MARBLE)
        }
        leafKit.box(lx, glassY0 - 0.04, 0, frameW - 0.06, 0.05, leafT + 0.02, ENT_LUX_MARBLE)
        leafKit.box(lx, glassY1 - 0.09, 0, frameW - 0.06, 0.05, leafT + 0.02, ENT_LUX_MARBLE)
        leafKit.flat(lx, glassY0, 0, 0.05, glassH, 0.1, ENT_LUX_MARBLE)
        for (const frac of [1 / 3, 2 / 3]) {
          leafKit.flat(lx, glassY0 + glassH * frac - 0.025, 0, frameW - 0.12, 0.05, 0.1, ENT_LUX_MARBLE)
        }

        // Slender elongated gilded twin pulls (double-sided)
        const hx = uCenter + s * 0.16 - hingeX
        leafKit.box(hx, 1.32, 0, 0.095, 0.64, leafT + 0.036, ENT_LUX_GOLD)
        for (const fz of [-1, 1]) {
          leafKit.box(hx, 1.4, fz * 0.12, 0.046, 0.48, 0.038, ENT_LUX_GOLD)
          for (const py of [1.44, 1.82]) {
            leafKit.box(hx, py, fz * 0.09, 0.04, 0.04, 0.06, ENT_LUX_GOLD)
          }
        }
        addDoorGlassPane(
          'x',
          lx,
          0,
          glassY0 + 0.01,
          glassY1 - 0.09,
          frameW - 0.16,
          0.04,
          windowGlass,
          paneGeos,
          leafPanes,
          'house-door-pane',
        )
      })

    return { leftPivot: buildLuxuryLeaf(-1), rightPivot: buildLuxuryLeaf(1) }
  }

  if (kind === 'villaPalace') {
    // 'villaPalace' — Corinthian white-marble & gold pilasters + gilded marble threshold +
    // royal ebony double doors + full gilded perimeter trim + double-framed diamond crimson jewel panel +
    // grand gold-mullioned 6-pane French glass + elongated royal gilded pulls.
    k.box(uCenter, 0, wallCenter, openW + 0.28, 0.06, EXT_WALL_T + 0.22, ENT_PAL_MARBLE)
    k.box(uCenter, 0.045, wallCenter, openW + 0.2, 0.025, EXT_WALL_T + 0.25, ENT_PAL_GOLD)
    k.box(uCenter, EXT_DOOR_TOP - 0.07, wallCenter, openW + 0.34, 0.18, EXT_WALL_T + 0.2, ENT_PAL_MARBLE)
    k.box(uCenter, EXT_DOOR_TOP + 0.09, wallCenter, openW + 0.48, 0.08, EXT_WALL_T + 0.26, ENT_PAL_GOLD)
    // Royal gilded pediment crest above the palace lintel
    k.box(uCenter, EXT_DOOR_TOP + 0.17, wallCenter, openW * 0.58, 0.12, EXT_WALL_T + 0.24, ENT_PAL_MARBLE)
    k.box(uCenter, EXT_DOOR_TOP + 0.27, wallCenter, openW * 0.32, 0.1, EXT_WALL_T + 0.26, ENT_PAL_GOLD)
    for (const s of [-1, 1]) {
      const jx = uCenter + s * (openW / 2 - jambW / 2)
      // Corinthian stepped plinth + fluted marble shaft + gilded Corinthian capital
      k.box(jx, 0.05, wallCenter, jambW + 0.1, 0.24, EXT_WALL_T + 0.2, ENT_PAL_MARBLE)
      k.box(jx, 0.28, wallCenter, jambW + 0.12, 0.06, EXT_WALL_T + 0.22, ENT_PAL_GOLD)
      k.box(jx, 0.34, wallCenter, jambW + 0.04, doorH - 0.68, EXT_WALL_T + 0.16, ENT_PAL_MARBLE)
      k.box(jx, 0.38, wallCenter, 0.05, doorH - 0.76, EXT_WALL_T + 0.2, ENT_PAL_STONE)
      k.box(jx, doorH - 0.34, wallCenter, jambW + 0.1, 0.12, EXT_WALL_T + 0.22, ENT_PAL_GOLD)
      k.box(jx, doorH - 0.22, wallCenter, jambW + 0.14, 0.14, EXT_WALL_T + 0.24, ENT_PAL_GOLD_DEEP)
      k.box(jx, doorH - 0.08, wallCenter, jambW + 0.16, 0.08, EXT_WALL_T + 0.26, ENT_PAL_MARBLE)
      const pinX = uCenter + s * (openW / 2 - jambW - 0.01)
      for (const hy of [0.44, 1.72, 2.98]) {
        k.cyl(pinX, hy, wallCenter, 0.052, 0.32, ENT_PAL_GOLD)
      }
    }

    const buildPalaceLeaf = (s: -1 | 1) =>
      buildLeaf(s, (leafKit, lx, hingeX, leafPanes) => {
        const lowerTop = 1.26
        const glassY0 = 1.36
        const glassY1 = doorH - 0.16
        const glassH = glassY1 - glassY0
        const stileW = 0.14

        // Royal ebony lower leaf body + wide gilded kickplate, waist rail & full perimeter gilded trim
        leafKit.box(lx, 0.06, 0, leafSpan, lowerTop - 0.06, leafT, ENT_PAL_EBONY)
        leafKit.box(lx, 0.06, 0, leafSpan - 0.04, 0.26, leafT + 0.034, ENT_PAL_GOLD)
        for (const ry of [1.18, doorH - 0.11]) {
          leafKit.box(lx, ry, 0, leafSpan - 0.04, 0.08, leafT + 0.034, ENT_PAL_GOLD)
        }
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (leafSpan / 2 - 0.045), 0.3, 0, 0.055, doorH - 0.36, leafT + 0.032, ENT_PAL_GOLD)
        }

        // Lower double-framed gilded ebony relief panel with central gold diamond & royal crimson jewel
        leafKit.box(lx, 0.36, 0, leafSpan - 0.2, 0.76, leafT + 0.028, ENT_PAL_GOLD)
        leafKit.box(lx, 0.41, 0, leafSpan - 0.3, 0.66, leafT + 0.044, ENT_PAL_EBONY_DEEP)
        leafKit.box(lx, 0.48, 0, leafSpan - 0.42, 0.52, leafT + 0.056, ENT_PAL_GOLD_DEEP)
        leafKit.box(lx, 0.52, 0, leafSpan - 0.5, 0.44, leafT + 0.066, ENT_PAL_EBONY)
        leafKit.box(lx, 0.62, 0, 0.24, 0.24, leafT + 0.078, ENT_PAL_GOLD, Math.PI / 4)
        leafKit.box(lx, 0.675, 0, 0.13, 0.13, leafT + 0.092, ENT_PAL_CRIMSON, Math.PI / 4)

        // Upper royal ebony stiles & top rail
        leafKit.box(lx, glassY1, 0, leafSpan, doorH - glassY1, leafT, ENT_PAL_EBONY)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (leafSpan / 2 - stileW / 2), lowerTop, 0, stileW, glassY1 - lowerTop, leafT, ENT_PAL_EBONY)
        }
        // Gilded window frame + white-marble inner bezel + fine gilded 6-pane French muntins
        const frameW = leafSpan - stileW * 2
        leafKit.box(lx, lowerTop, 0, frameW + 0.06, 0.06, leafT + 0.034, ENT_PAL_GOLD)
        leafKit.box(lx, glassY1 - 0.05, 0, frameW + 0.06, 0.06, leafT + 0.034, ENT_PAL_GOLD)
        for (const side of [-1, 1]) {
          leafKit.box(lx + side * (frameW / 2 - 0.025), lowerTop, 0, 0.055, glassY1 - lowerTop, leafT + 0.034, ENT_PAL_GOLD)
          leafKit.box(lx + side * (frameW / 2 - 0.062), glassY0, 0, 0.042, glassH, leafT + 0.02, ENT_PAL_MARBLE)
        }
        leafKit.box(lx, glassY0 - 0.04, 0, frameW - 0.06, 0.042, leafT + 0.02, ENT_PAL_MARBLE)
        leafKit.box(lx, glassY1 - 0.09, 0, frameW - 0.06, 0.042, leafT + 0.02, ENT_PAL_MARBLE)
        leafKit.flat(lx, glassY0, 0, 0.048, glassH, 0.1, ENT_PAL_GOLD)
        for (const frac of [1 / 3, 2 / 3]) {
          leafKit.flat(lx, glassY0 + glassH * frac - 0.024, 0, frameW - 0.12, 0.048, 0.1, ENT_PAL_GOLD)
        }

        // Elongated royal gilded double pulls (double-sided)
        const hx = uCenter + s * 0.16 - hingeX
        leafKit.box(hx, 1.28, 0, 0.105, 0.7, leafT + 0.038, ENT_PAL_GOLD)
        for (const fz of [-1, 1]) {
          leafKit.box(hx, 1.38, fz * 0.125, 0.048, 0.52, 0.04, ENT_PAL_GOLD)
          for (const py of [1.42, 1.84]) {
            leafKit.box(hx, py, fz * 0.092, 0.042, 0.042, 0.062, ENT_PAL_GOLD)
          }
        }
        addDoorGlassPane(
          'x',
          lx,
          0,
          glassY0 + 0.01,
          glassY1 - 0.09,
          frameW - 0.16,
          0.04,
          windowGlass,
          paneGeos,
          leafPanes,
          'house-door-pane',
        )
      })

    return { leftPivot: buildPalaceLeaf(-1), rightPivot: buildPalaceLeaf(1) }
  }

  const _exhaustive: never = kind
  throw new Error(`Unhandled entrance door kind: ${String(_exhaustive)}`)
}

// The static frame goes to `fullKit`, the hinged leaf to `leafKit` and `leafPanes`.
function addInteriorDoor(
  fullKit: Kit,
  leafKit: Kit,
  leafPanes: T.Mesh[],
  paneGeos: T.BufferGeometry[],
  style: string,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  { window, frosted }: HouseMaterials,
) {
  const jambW = IN_DOOR_JAMB_W
  const jambT = IN_WALL_T + 0.14
  const thresholdT = IN_WALL_T + 0.18
  const leafW = IN_DOOR_LEAF_W
  const leafT = 0.13
  const pattern = getSurfacePattern('door', style)
  const pal = pattern ? { casing: pattern.trim, threshold: pattern.trim } : doorPalette(style)

  const fullTopY = IN_DOOR_TOP - 0.06

  // Flush stylized threshold across doorway (full wall mode only)
  doorBox(fullKit, axis, uCenter, wallCenter, 0, 0, cellSize, 0.03, thresholdT, pal.threshold, true)

  // Jambs (full wall mode only)
  for (const s of [-1, 1]) {
    const ju = uCenter + s * (cellSize / 2 - jambW / 2)
    doorBox(fullKit, axis, ju, wallCenter, 0, 0.03, jambW, fullTopY - 0.03, jambT, pal.casing)
    if (style === 'gildedPalaceDoor') {
      const trimU = uCenter + s * (cellSize / 2 - jambW - 0.015)
      doorBox(fullKit, axis, trimU, wallCenter, 0, 0.03, 0.035, fullTopY - 0.04, jambT + 0.03, DOOR_PALACE_GOLD)
    }
  }

  // Full-mode lintel
  doorBox(fullKit, axis, uCenter, wallCenter, 0, fullTopY, cellSize, 0.14, jambT + 0.04, pal.casing)

  const uLocal = leafW / 2
  const latchULocal = uLocal + leafW * 0.35

  if (pattern) {
    const leafH = fullTopY - 0.03
    doorBox(leafKit, axis, uLocal, 0, 0, 0.03, leafW, leafH, leafT, pattern.base)
    // Each inlay passes through the leaf, giving both sides the same relief
    // around the original hinge. Pattern +v points down and +u to the latch.
    for (const [x, y, w, h, color, level, angle = 0] of pattern.parts) {
      const inset = Math.min(level * 0.004, Math.min(w * leafW, h * leafH) * 0.2)
      const width = w * leafW - inset
      const height = h * leafH - inset
      const thickness = leafT + 2 * level * RELIEF_STEP
      const u = x * leafW
      const bottom = fullTopY - y * leafH - height / 2
      if (axis === 'x') leafKit.box(u, bottom, 0, width, height, thickness, color, -angle)
      else leafKit.box(0, bottom, u, thickness, height, width, color, 0, angle)
    }
    return
  }

  if (style === 'whiteFrenchDoor') {
    // FULL: white stiles + kick panel + tall 2×4 French grid glass + refined pull
    const stileW = 0.15
    const glassY0 = 0.64
    const glassY1 = fullTopY - 0.16
    const glassH = glassY1 - glassY0
    doorBox(leafKit, axis, uLocal, 0, 0, 0.03, leafW, glassY0 - 0.03, leafT, DOOR_FRENCH_WHITE)
    doorBox(leafKit, axis, uLocal, 0, 0, 0.14, leafW - 0.28, 0.38, leafT + 0.03, DOOR_FRENCH_CREAM)
    doorBox(leafKit, axis, uLocal, 0, 0, glassY1, leafW, fullTopY - glassY1, leafT, DOOR_FRENCH_WHITE)
    for (const s of [-1, 1]) {
      doorBox(leafKit, axis, uLocal + s * (leafW / 2 - stileW / 2), 0, 0, glassY0, stileW, glassH, leafT, DOOR_FRENCH_WHITE)
    }
    doorBox(leafKit, axis, uLocal, 0, 0, glassY0, 0.046, glassH, 0.08, DOOR_FRENCH_MUNTIN, true)
    for (let row = 1; row <= 3; row++) {
      doorBox(leafKit, axis, uLocal, 0, 0, glassY0 + (glassH * row) / 4, leafW - stileW * 1.8, 0.046, 0.08, DOOR_FRENCH_MUNTIN, true)
    }
    doorBox(leafKit, axis, uLocal + leafW * 0.41, 0, 0, 1.04, 0.055, 0.28, 0.22, DOOR_FRENCH_HANDLE)
    addDoorGlassPane(axis, uLocal, 0, glassY0 + 0.02, glassY1 - 0.02, leafW - stileW * 2, 0.038, window, paneGeos, leafPanes, 'interior-door-french-full')
    return
  }

  if (style === 'frostedBathDoor') {
    const stileW = 0.11
    // FULL: silver aluminum perimeter + full frosted glass + anti-collision waist bar + silver pull
    doorBox(leafKit, axis, uLocal, 0, 0, 0.03, leafW, 0.20, leafT, DOOR_FROST_FRAME)
    doorBox(leafKit, axis, uLocal, 0, 0, fullTopY - 0.14, leafW, 0.14, leafT, DOOR_FROST_FRAME)
    for (const s of [-1, 1]) {
      doorBox(leafKit, axis, uLocal + s * (leafW / 2 - stileW / 2), 0, 0, 0.23, stileW, fullTopY - 0.37, leafT, DOOR_FROST_FRAME)
    }
    doorBox(leafKit, axis, uLocal, 0, 0, 1.0, leafW - 0.06, 0.14, leafT + 0.04, DOOR_FROST_FRAME)
    doorBox(leafKit, axis, uLocal, 0, 0, 1.04, leafW - 0.14, 0.05, leafT + 0.06, DOOR_FROST_TRIM, true)
    doorBox(leafKit, axis, uLocal, 0, 0, 2.56, leafW - 0.16, 0.05, leafT + 0.02, DOOR_FROST_DARK, true)
    doorBox(leafKit, axis, latchULocal, 0, 0, 1.02, 0.055, 0.34, 0.22, DOOR_FROST_HANDLE)
    doorBox(leafKit, axis, latchULocal, 0, 0, 1.08, 0.07, 0.045, 0.18, DOOR_FROST_DARK)
    doorBox(leafKit, axis, latchULocal, 0, 0, 1.28, 0.07, 0.045, 0.18, DOOR_FROST_DARK)
    addDoorGlassPane(axis, uLocal, 0, 0.23, fullTopY - 0.14, leafW - stileW * 2, 0.048, frosted, paneGeos, leafPanes, 'interior-door-frosted-full')
    return
  }

  if (style === 'archWoodDoor') {
    const planks = 4
    const pw = (leafW - 0.02) / planks

    // FULL: stepped brick-style arch lintel (static frame) & arched vertical-plank door + iron straps, rivets & long handle (leaf)
    const archSteps: readonly [number, number, number][] = [
      [2.73, 0.20, leafW - 0.22],
      [2.93, 0.19, leafW - 0.54],
      [3.12, 0.19, leafW - 0.92],
      [3.31, 0.18, leafW - 1.30],
    ]
    for (const [sy, sh, clearW] of archSteps) {
      const sideW = (leafW - clearW) / 2 + 0.02
      for (const s of [-1, 1]) {
        const su = uCenter + s * (clearW / 2 + sideW / 2)
        doorBox(fullKit, axis, su, wallCenter, 0, sy, sideW, sh, jambT, DOOR_ARCH_CASING)
      }
    }
    doorBox(fullKit, axis, uCenter, wallCenter, 0, fullTopY - 0.04, 0.28, 0.20, jambT + 0.06, DOOR_ARCH_CASING)

    for (let p = 0; p < planks; p++) {
      const pu = 0.01 + (p + 0.5) * pw
      doorBox(leafKit, axis, pu, 0, 0, 0.03, pw - 0.022, fullTopY - 0.03, leafT, DOOR_ARCH_PLANKS[p % DOOR_ARCH_PLANKS.length])
    }
    for (const ry of [0.30, 1.08, 2.38]) {
      doorBox(leafKit, axis, uLocal, 0, 0, ry, leafW - 0.04, 0.09, leafT + 0.04, DOOR_ARCH_IRON)
      for (let r = 0; r < 3; r++) {
        const ru = uLocal - leafW * 0.34 + r * (leafW * 0.34)
        doorBox(leafKit, axis, ru, 0, 0, ry + 0.015, 0.055, 0.055, leafT + 0.065, DOOR_ARCH_RIVET)
      }
    }
    doorBox(leafKit, axis, latchULocal, 0, 0, 1.02, 0.065, 0.34, 0.22, DOOR_ARCH_IRON)
    doorBox(leafKit, axis, latchULocal, 0, 0, 0.98, 0.095, 0.07, 0.17, DOOR_ARCH_RIVET)
    doorBox(leafKit, axis, latchULocal, 0, 0, 1.32, 0.095, 0.07, 0.17, DOOR_ARCH_RIVET)
    return
  }

  if (style === 'gildedPalaceDoor') {
    // FULL: cream-ivory leaf + gilded crown crest (static) + upper & lower carved relief frames + symmetrical gilded double handles
    doorBox(leafKit, axis, uLocal, 0, 0, 0.03, leafW, fullTopY - 0.03, leafT, DOOR_PALACE_LEAF)
    addGildedReliefFrame(leafKit, axis, uLocal, 0, 0.20, 1.32, leafW - 0.26, leafT)
    addGildedReliefFrame(leafKit, axis, uLocal, 0, 1.62, fullTopY - 0.22, leafW - 0.26, leafT)
    doorBox(leafKit, axis, uLocal, 0, 0, 2.34, 0.20, 0.20, leafT + 0.055, DOOR_PALACE_GOLD_BRIGHT)
    // Gilded crown ornament atop lintel (stays in static frame)
    doorBox(fullKit, axis, uCenter, wallCenter, 0, fullTopY + 0.10, cellSize * 0.62, 0.12, jambT + 0.08, DOOR_PALACE_GOLD)
    doorBox(fullKit, axis, uCenter, wallCenter, 0, fullTopY + 0.20, cellSize * 0.30, 0.11, jambT + 0.10, DOOR_PALACE_GOLD_BRIGHT)
    for (const s of [-1, 1]) {
      const hu = uLocal + s * 0.16
      doorBox(leafKit, axis, hu, 0, 0, 1.02, 0.10, 0.34, leafT + 0.045, DOOR_PALACE_GOLD)
      doorBox(leafKit, axis, hu, 0, 0, 1.06, 0.06, 0.26, 0.22, DOOR_PALACE_GOLD_BRIGHT)
    }
    return
  }

  // Default: 'oakDoor' — Warm solid oak door with double-layer beveled panels & brass lever handles
  // FULL
  doorBox(leafKit, axis, uLocal, 0, 0, 0.03, leafW, fullTopY - 0.03, leafT, DOOR_WOOD_LIGHT)
  doorBox(leafKit, axis, uLocal, 0, 0, 0.20, leafW - 0.26, 1.22, leafT + 0.032, DOOR_WOOD_DARK)
  doorBox(leafKit, axis, uLocal, 0, 0, 0.30, leafW - 0.42, 1.02, leafT + 0.056, DOOR_WOOD)
  doorBox(leafKit, axis, uLocal, 0, 0, 1.66, leafW - 0.26, 1.56, leafT + 0.032, DOOR_WOOD_DARK)
  doorBox(leafKit, axis, uLocal, 0, 0, 1.76, leafW - 0.42, 1.36, leafT + 0.056, DOOR_WOOD)
  doorBox(leafKit, axis, latchULocal, 0, 0, 1.04, 0.085, 0.24, leafT + 0.045, DOOR_WOOD_DARK)
  doorBox(leafKit, axis, latchULocal - 0.05, 0, 0, 1.13, 0.17, 0.06, 0.22, BRASS)
}

function createInteriorDoor(
  doorKey: string,
  axis: 'x' | 'z',
  uCenter: number,
  wallCenter: number,
  materials: HouseMaterials,
) {
  // Hinge pivot at the -u leaf edge so the latch sits on the +u free edge.
  const hingeU = uCenter - IN_DOOR_LEAF_W / 2
  const pivot = new T.Group()
  pivot.name = `interior-door-leaf-${doorKey}`
  if (axis === 'x') {
    pivot.position.set(hingeU, 0, wallCenter)
  } else {
    pivot.position.set(wallCenter, 0, hingeU)
  }
  const leaf = new BrickBatch('interior-door-bricks', materials.surface)
  pivot.add(leaf.group)

  let current: string | null = null
  let frame = new Kit()
  let panes: T.Mesh[] = []
  let paneGeos: T.BufferGeometry[] = []

  function disposeGlass() {
    for (const pane of panes) pane.removeFromParent()
    for (const geo of paneGeos) geo.dispose()
    panes = []
    paneGeos = []
  }

  // Returns the frame, which is drawn with the full-height walls.
  function restyle(style: string): Kit {
    if (style === current) return frame
    current = style
    frame = new Kit()
    const leafKit = new Kit()
    disposeGlass()
    addInteriorDoor(frame, leafKit, panes, paneGeos, style, axis, uCenter, wallCenter, materials)
    leaf.set([leafKit])
    for (const pane of panes) pivot.add(pane)
    return frame
  }

  return { pivot, restyle, disposeGlass }
}

function buildExteriorWall(
  side: ExteriorWallSide,
  layout: HouseLayoutDef,
  grid: (RoomDef | null)[][],
  materials: HouseMaterials,
  paneGeos: T.BufferGeometry[],
  doorPivots: Map<string, DoorPivotEntry>,
): { full: T.Group; low: T.Group; restyle: (interior: HouseInterior) => void } {
  const W = layout.width
  const D = layout.depth
  const isNS = side === 'north' || side === 'south'
  const axis: 'x' | 'z' = isNS ? 'x' : 'z'
  const cellCount = isNS ? W : D
  const halfLen = isNS ? W : D
  const inwardNormal = side === 'north' || side === 'west' ? 1 : -1
  const wallCenter =
    side === 'north'
      ? -(D + EXT_WALL_T / 2)
      : side === 'south'
        ? D + EXT_WALL_T / 2
        : side === 'west'
          ? -(W + EXT_WALL_T / 2)
          : W + EXT_WALL_T / 2

  const full = new BrickBatch(`exterior-wall-${side}-full`, materials.surface)
  const low = new BrickBatch(`exterior-wall-${side}-low`, materials.surface)

  const getAdjacentRoom = (i: number): RoomDef | null => {
    if (side === 'north') return grid[0]?.[i] ?? null
    if (side === 'south') return grid[D - 1]?.[i] ?? null
    if (side === 'west') return grid[i]?.[0] ?? null
    return grid[i]?.[W - 1] ?? null
  }

  // Index windows on this wall by cell offset
  const windowsOnSide = layout.windows.filter(w => w.wall === side)
  const cellWindow = new Map<number, ExteriorWindowDef>()
  for (const win of windowsOnSide) {
    for (let k = 0; k < win.span; k++) cellWindow.set(win.offset + k, win)
  }

  const isEntranceCell = (i: number) =>
    side === 'south' && i >= layout.entrance.x && i < layout.entrance.x + layout.entrance.span

  const addWallCore = (k: Kit, uCenter: number, y0: number, y1: number, uLen: number, col: number) => {
    const h = y1 - y0
    if (h <= 0.01 || uLen <= 0.01) return
    if (axis === 'x') k.box(uCenter, y0, wallCenter, uLen, h, EXT_WALL_T, col)
    else k.box(wallCenter, y0, uCenter, EXT_WALL_T, h, uLen, col)
  }

  // Corner piers owned by North & South walls so all 16 cutaway states have zero gaps & zero Z-fighting.
  const extCapY = EXT_WALL_H - 0.1
  const extLowCapY = EXT_LOW_H - 0.07
  const cornerFullKit = new Kit()
  const cornerLowKit = new Kit()
  if (isNS) {
    for (const cornerSign of [-1, 1]) {
      const cu = cornerSign * (W + EXT_WALL_T / 2)
      addWallCore(cornerFullKit, cu, 0, extCapY, EXT_WALL_T, EXT_CORNER_STONE)
      cornerFullKit.tile(cu, extCapY, wallCenter, EXT_WALL_T + 0.066, EXT_WALL_T + 0.066, EXT_CAP, 0.107)
      addWallCore(cornerLowKit, cu, 0, extLowCapY, EXT_WALL_T, EXT_CORNER_STONE)
      cornerLowKit.tile(cu, extLowCapY, wallCenter, EXT_WALL_T + 0.046, EXT_WALL_T + 0.046, EXT_CAP, 0.077)
    }
  }

  for (const win of windowsOnSide) {
    const winCenter = (win.offset + win.span / 2) * cellSize - halfLen
    addWindowGlass(full.group, axis, winCenter, wallCenter, win.span, materials.window, paneGeos)
  }

  // The entrance door is fixed per house kind.
  const entranceKit = new Kit()
  if (side === 'south') {
    const ent = layout.entrance
    const entCenter = (ent.x + ent.span / 2) * cellSize - halfLen
    const { leftPivot, rightPivot } = addSouthEntranceDoor(
      entranceKit,
      layout.kind,
      entCenter,
      wallCenter,
      ent.span,
      materials.window,
      paneGeos,
    )
    applyInstancedMaterial(leftPivot, materials.surface)
    applyInstancedMaterial(rightPivot, materials.surface)
    full.group.add(leftPivot, rightPivot)
    doorPivots.set('entrance', { kind: 'entrance', leftPivot, rightPivot, angle: 0 })
  }

  const coreFaceOffset = EXT_WALL_T / 2 - 0.01

  // One cell column along the exterior wall. Its style is the wall of the room behind it.
  const buildCell = (i: number, style: string): { fullKit: Kit; lowKit: Kit } => {
    const fullKit = new Kit()
    const lowKit = new Kit()
    const uStart = i * cellSize - halfLen
    const uCenter = uStart + cellSize / 2
    const extCol = i % 2 === 0 ? EXT_STUCCO : EXT_STUCCO_ALT

    // Low cutaway wall (continuous crisp 0.34-high cross-section plinth with segmented brick-style tile caps)
    if (isEntranceCell(i)) {
      const ent = layout.entrance
      const pierW = Math.max(WIN_MARGIN, (ent.span * cellSize - Math.min(ent.span * cellSize - WIN_MARGIN * 2, 3.32)) / 2)
      if (i === ent.x) {
        const pStart = ent.x * cellSize - halfLen
        const pu = pStart + pierW / 2
        addWallCore(lowKit, pu, 0, extLowCapY, pierW, extCol)
        addSegmentedCap(lowKit, axis, pStart, pierW, wallCenter, extLowCapY, EXT_WALL_T + 0.02, 0.077, 1.0, i)
        faceBox(lowKit, axis, pu, wallCenter, inwardNormal, coreFaceOffset, 0, pierW, extLowCapY, 0.048, wallLowTint(style))
      }
      if (i === ent.x + ent.span - 1) {
        const pStart = (ent.x + ent.span) * cellSize - halfLen - pierW
        const pu = pStart + pierW / 2
        addWallCore(lowKit, pu, 0, extLowCapY, pierW, extCol)
        addSegmentedCap(lowKit, axis, pStart, pierW, wallCenter, extLowCapY, EXT_WALL_T + 0.02, 0.077, 1.0, i + 1)
        faceBox(lowKit, axis, pu, wallCenter, inwardNormal, coreFaceOffset, 0, pierW, extLowCapY, 0.048, wallLowTint(style))
      }
    } else {
      addWallCore(lowKit, uCenter, 0, extLowCapY, cellSize, extCol)
      addSegmentedCap(lowKit, axis, uStart, cellSize, wallCenter, extLowCapY, EXT_WALL_T + 0.02, 0.077, 1.0, i * 2)
      faceBox(lowKit, axis, uCenter, wallCenter, inwardNormal, coreFaceOffset, 0, cellSize, extLowCapY, 0.048, wallLowTint(style))
    }

    // Full exterior wall
    if (isEntranceCell(i)) {
      // Header above entrance doors (y = EXT_DOOR_TOP..extCapY)
      addWallCore(fullKit, uCenter, EXT_DOOR_TOP, extCapY, cellSize, extCol)
      decorateWallFace(fullKit, style, axis, uCenter, wallCenter, inwardNormal, coreFaceOffset, EXT_DOOR_TOP, extCapY, EXT_WALL_H, i)
      // Side jamb piers at outer edges of entrance span
      const ent = layout.entrance
      if (i === ent.x) {
        const pierW = Math.max(WIN_MARGIN, (ent.span * cellSize - Math.min(ent.span * cellSize - WIN_MARGIN * 2, 3.32)) / 2)
        const pu = (ent.x * cellSize - halfLen) + pierW / 2
        addWallCore(fullKit, pu, 0, EXT_DOOR_TOP, pierW, extCol)
        decorateWallFace(fullKit, style, axis, pu, wallCenter, inwardNormal, coreFaceOffset, 0, EXT_DOOR_TOP, EXT_WALL_H, i, pierW, uCenter)
      }
      if (i === ent.x + ent.span - 1) {
        const pierW = Math.max(WIN_MARGIN, (ent.span * cellSize - Math.min(ent.span * cellSize - WIN_MARGIN * 2, 3.32)) / 2)
        const pu = ((ent.x + ent.span) * cellSize - halfLen) - pierW / 2
        addWallCore(fullKit, pu, 0, EXT_DOOR_TOP, pierW, extCol)
        decorateWallFace(fullKit, style, axis, pu, wallCenter, inwardNormal, coreFaceOffset, 0, EXT_DOOR_TOP, EXT_WALL_H, i, pierW, uCenter)
      }
    } else {
      const win = cellWindow.get(i)
      if (win) {
        // Below-sill solid wall (y = 0..WIN_BOTTOM)
        addWallCore(fullKit, uCenter, 0, WIN_BOTTOM, cellSize, extCol)
        decorateWallFace(fullKit, style, axis, uCenter, wallCenter, inwardNormal, coreFaceOffset, 0, WIN_BOTTOM, EXT_WALL_H, i)
        // Above-lintel header wall (y = WIN_TOP..extCapY)
        addWallCore(fullKit, uCenter, WIN_TOP, extCapY, cellSize, extCol)
        decorateWallFace(fullKit, style, axis, uCenter, wallCenter, inwardNormal, coreFaceOffset, WIN_TOP, extCapY, EXT_WALL_H, i)
        // Solid jamb piers at start & end of window opening
        if (i === win.offset) {
          const pu = win.offset * cellSize - halfLen + WIN_MARGIN / 2
          addWallCore(fullKit, pu, WIN_BOTTOM, WIN_TOP, WIN_MARGIN, extCol)
          decorateWallFace(fullKit, style, axis, pu, wallCenter, inwardNormal, coreFaceOffset, WIN_BOTTOM, WIN_TOP, EXT_WALL_H, i, WIN_MARGIN, uCenter)
        }
        if (i === win.offset + win.span - 1) {
          const pu = (win.offset + win.span) * cellSize - halfLen - WIN_MARGIN / 2
          addWallCore(fullKit, pu, WIN_BOTTOM, WIN_TOP, WIN_MARGIN, extCol)
          decorateWallFace(fullKit, style, axis, pu, wallCenter, inwardNormal, coreFaceOffset, WIN_BOTTOM, WIN_TOP, EXT_WALL_H, i, WIN_MARGIN, uCenter)
        }
        if (i === win.offset) {
          const winCenter = (win.offset + win.span / 2) * cellSize - halfLen
          addExteriorWindow(fullKit, axis, winCenter, wallCenter, inwardNormal, win.span, style === 'goldPanel')
        }
      } else {
        // Full solid wall column
        addWallCore(fullKit, uCenter, 0, extCapY, cellSize, extCol)
        decorateWallFace(fullKit, style, axis, uCenter, wallCenter, inwardNormal, coreFaceOffset, 0, extCapY, EXT_WALL_H, i)
      }
    }
    return { fullKit, lowKit }
  }

  // Chunky architectural exterior plinth band, segmented brick-style tile coping & cornice lip
  const trimKits = Array.from({ length: cellCount }, (_, i) => {
    const kit = new Kit()
    const uStart = i * cellSize - halfLen
    const uCenter = uStart + cellSize / 2
    if (!isEntranceCell(i)) {
      faceBox(kit, axis, uCenter, wallCenter, -inwardNormal, coreFaceOffset, 0, cellSize, 0.38, 0.062, EXT_CORNER_STONE)
    }
    addSegmentedCap(kit, axis, uStart, cellSize, wallCenter, extCapY, EXT_WALL_T + 0.04, 0.107, 1.0, i * 2)
    faceBox(kit, axis, uCenter, wallCenter, -inwardNormal, coreFaceOffset, extCapY - 0.16, cellSize, 0.16, 0.088, EXT_TRIM)
    return kit
  })

  const cells = createSlots<ReturnType<typeof buildCell>>()
  function restyle(interior: HouseInterior) {
    const fullParts = [cornerFullKit]
    const lowParts = [cornerLowKit]
    for (let i = 0; i < cellCount; i++) {
      const { wall } = roomStyle(interior, getAdjacentRoom(i)?.id)
      const { fullKit, lowKit } = cells(String(i), wall, () => buildCell(i, wall))
      fullParts.push(fullKit)
      if (isEntranceCell(i) && i === layout.entrance.x) fullParts.push(entranceKit)
      fullParts.push(trimKits[i])
      lowParts.push(lowKit)
    }
    full.set(fullParts)
    low.set(lowParts)
  }

  return { full: full.group, low: low.group, restyle }
}

type InnerSegment = {
  axis: 'x' | 'z'
  x: number
  z: number
  negRoom: RoomDef
  posRoom: RoomDef
  isDoor: boolean
}

function buildInnerWalls(
  layout: HouseLayoutDef,
  grid: (RoomDef | null)[][],
  materials: HouseMaterials,
  doorPivots: Map<string, DoorPivotEntry>,
): {
  full: T.Group
  half: T.Group
  low: T.Group
  restyle: (interior: HouseInterior) => void
  disposeGlass: () => void
} {
  const W = layout.width
  const D = layout.depth

  const doorSet = new Set<string>()
  for (const d of layout.doors) {
    doorSet.add(doorKeyOf(d))
  }

  const segments: InnerSegment[] = []
  const vertexCounts = new Map<string, { hasX: boolean; hasZ: boolean; vx: number; vz: number }>()
  const markVertex = (vx: number, vz: number, axis: 'x' | 'z') => {
    const key = `${vx},${vz}`
    let entry = vertexCounts.get(key)
    if (!entry) {
      entry = { hasX: false, hasZ: false, vx, vz }
      vertexCounts.set(key, entry)
    }
    if (axis === 'x') entry.hasX = true
    else entry.hasZ = true
  }

  // Horizontal interior boundaries (along X, between z - 1 and z)
  for (let z = 1; z < D; z++) {
    for (let x = 0; x < W; x++) {
      const north = grid[z - 1][x]
      const south = grid[z][x]
      if (!north || !south || north.id === south.id) continue
      segments.push({
        axis: 'x',
        x,
        z,
        negRoom: north,
        posRoom: south,
        isDoor: doorSet.has(`x:${x},${z}`),
      })
      markVertex(x, z, 'x')
      markVertex(x + 1, z, 'x')
    }
  }

  // Vertical interior boundaries (along Z, between x - 1 and x)
  for (let x = 1; x < W; x++) {
    for (let z = 0; z < D; z++) {
      const west = grid[z][x - 1]
      const east = grid[z][x]
      if (!west || !east || west.id === east.id) continue
      segments.push({
        axis: 'z',
        x,
        z,
        negRoom: west,
        posRoom: east,
        isDoor: doorSet.has(`z:${x},${z}`),
      })
      markVertex(x, z, 'z')
      markVertex(x, z + 1, 'z')
    }
  }

  const full = new BrickBatch('interior-walls-full', materials.surface)
  const half = new BrickBatch('interior-walls-half', materials.surface)
  const low = new BrickBatch('interior-walls-low', materials.surface)

  const halfT = IN_WALL_T / 2
  const coreFaceOffset = halfT - 0.01

  const addCore = (k: Kit, axis: 'x' | 'z', uCenter: number, wallCenter: number, y0: number, y1: number, uLen: number, col: number) => {
    const h = y1 - y0
    if (h <= 0.01 || uLen <= 0.01) return
    if (axis === 'x') k.box(uCenter, y0, wallCenter, uLen, h, IN_WALL_T, col)
    else k.box(wallCenter, y0, uCenter, IN_WALL_T, h, uLen, col)
  }

  const inFullCapY = IN_WALL_FULL_H - 0.08
  const inHalfCapY = IN_WALL_HALF_H - 0.08
  const inLowCapY = IN_WALL_LOW_H - 0.06

  const place = ({ axis, x, z }: InnerSegment) => ({
    uStart: axis === 'x' ? x * cellSize - W : z * cellSize - D,
    uCenter: (axis === 'x' ? x * cellSize - W : z * cellSize - D) + cellSize / 2,
    wallCenter: axis === 'x' ? z * cellSize - D : x * cellSize - W,
  })

  const doors = new Map<string, ReturnType<typeof createInteriorDoor>>()
  for (const seg of segments) {
    if (!seg.isDoor) continue
    const dKey = doorKeyOf(seg)
    const { uCenter, wallCenter } = place(seg)
    const door = createInteriorDoor(dKey, seg.axis, uCenter, wallCenter, materials)
    doors.set(dKey, door)
    full.group.add(door.pivot)
    doorPivots.set(dKey, { kind: 'interior', pivot: door.pivot, angle: 0 })
  }

  // One bay between two rooms. Each face shows its own room, the core the negative one.
  const buildSegment = (
    seg: InnerSegment,
    negStyle: string,
    posStyle: string,
  ): { fullKit: Kit; halfKit: Kit; lowKit: Kit } => {
    const fullKit = new Kit()
    const halfKit = new Kit()
    const lowKit = new Kit()
    const { axis, x, z, isDoor } = seg
    const { uStart, uCenter, wallCenter } = place(seg)
    const coreCol = wallCoreColor(negStyle)
    const cellIdx = axis === 'x' ? x : z

    if (isDoor) {
      // Transom header wall & segmented brick-style tile top cap in full mode (y = IN_DOOR_TOP..IN_WALL_FULL_H)
      addSegmentedCap(fullKit, axis, uStart, cellSize, wallCenter, inFullCapY, IN_WALL_T + 0.04, 0.087, 1.0, cellIdx * 2)
      addCore(fullKit, axis, uCenter, wallCenter, IN_DOOR_TOP + 0.04, inFullCapY, cellSize, coreCol)
      decorateWallFace(fullKit, negStyle, axis, uCenter, wallCenter, -1, coreFaceOffset, IN_DOOR_TOP + 0.04, inFullCapY, IN_WALL_FULL_H, cellIdx)
      decorateWallFace(fullKit, posStyle, axis, uCenter, wallCenter, 1, coreFaceOffset, IN_DOOR_TOP + 0.04, inFullCapY, IN_WALL_FULL_H, cellIdx)
    } else {
      // Solid interior partition wall — FULL (4.4)
      addCore(fullKit, axis, uCenter, wallCenter, 0, inFullCapY, cellSize, coreCol)
      decorateWallFace(fullKit, negStyle, axis, uCenter, wallCenter, -1, coreFaceOffset, 0, inFullCapY, IN_WALL_FULL_H, cellIdx)
      decorateWallFace(fullKit, posStyle, axis, uCenter, wallCenter, 1, coreFaceOffset, 0, inFullCapY, IN_WALL_FULL_H, cellIdx)
      addSegmentedCap(fullKit, axis, uStart, cellSize, wallCenter, inFullCapY, IN_WALL_T + 0.04, 0.087, 1.0, cellIdx * 2)

      // Solid interior partition wall — HALF (1.60, cutaway with segmented brick-style tile top cap)
      addCore(halfKit, axis, uCenter, wallCenter, 0, inHalfCapY, cellSize, coreCol)
      decorateWallFace(halfKit, negStyle, axis, uCenter, wallCenter, -1, coreFaceOffset, 0, inHalfCapY, IN_WALL_HALF_H, cellIdx)
      decorateWallFace(halfKit, posStyle, axis, uCenter, wallCenter, 1, coreFaceOffset, 0, inHalfCapY, IN_WALL_HALF_H, cellIdx)
      addSegmentedCap(halfKit, axis, uStart, cellSize, wallCenter, inHalfCapY, IN_WALL_T + 0.06, 0.087, 1.0, cellIdx * 2)

      // Solid interior partition wall — LOW (0.32, floor-plan divider with segmented brick-style tile top cap)
      addCore(lowKit, axis, uCenter, wallCenter, 0, inLowCapY, cellSize, EXT_CAP_DARK)
      faceBox(lowKit, axis, uCenter, wallCenter, -1, coreFaceOffset, 0, cellSize, inLowCapY, 0.048, wallLowTint(negStyle))
      faceBox(lowKit, axis, uCenter, wallCenter, 1, coreFaceOffset, 0, cellSize, inLowCapY, 0.048, wallLowTint(posStyle))
      addSegmentedCap(lowKit, axis, uStart, cellSize, wallCenter, inLowCapY, IN_WALL_T + 0.04, 0.067, 1.0, cellIdx * 2)
    }
    return { fullKit, halfKit, lowKit }
  }

  // Seal corner & T-junction posts where orthogonal interior walls meet
  const postFullKit = new Kit()
  const postHalfKit = new Kit()
  const postLowKit = new Kit()
  for (const { hasX, hasZ, vx, vz } of vertexCounts.values()) {
    if (!hasX || !hasZ) continue
    if (vx <= 0 || vx >= W || vz <= 0 || vz >= D) continue
    const wx = vx * cellSize - W
    const wz = vz * cellSize - D
    postFullKit.box(wx, 0, wz, IN_WALL_T + 0.04, inFullCapY, IN_WALL_T + 0.04, EXT_CAP_ALT)
    postFullKit.tile(wx, inFullCapY, wz, IN_WALL_T + 0.066, IN_WALL_T + 0.066, EXT_CAP, 0.087)
    postHalfKit.box(wx, 0, wz, IN_WALL_T + 0.06, inHalfCapY, IN_WALL_T + 0.06, EXT_CAP_ALT)
    postHalfKit.tile(wx, inHalfCapY, wz, IN_WALL_T + 0.086, IN_WALL_T + 0.086, EXT_CAP, 0.087)
    postLowKit.box(wx, 0, wz, IN_WALL_T + 0.04, inLowCapY, IN_WALL_T + 0.04, EXT_CAP_DARK)
    postLowKit.tile(wx, inLowCapY, wz, IN_WALL_T + 0.066, IN_WALL_T + 0.066, EXT_CAP, 0.067)
  }

  const bays = createSlots<ReturnType<typeof buildSegment>>()
  function restyle(interior: HouseInterior) {
    const fullParts: Kit[] = []
    const halfParts: Kit[] = []
    const lowParts: Kit[] = []
    for (const seg of segments) {
      const segKey = doorKeyOf(seg)
      const negStyle = roomStyle(interior, seg.negRoom.id).wall
      const posStyle = roomStyle(interior, seg.posRoom.id).wall
      const { fullKit, halfKit, lowKit } = bays(segKey, `${negStyle}|${posStyle}`, () =>
        buildSegment(seg, negStyle, posStyle))
      const door = doors.get(segKey)
      if (door) fullParts.push(door.restyle(doorStyle(interior, segKey)))
      fullParts.push(fullKit)
      halfParts.push(halfKit)
      lowParts.push(lowKit)
    }
    full.set([...fullParts, postFullKit])
    half.set([...halfParts, postHalfKit])
    low.set([...lowParts, postLowKit])
  }

  function disposeGlass() {
    for (const door of doors.values()) door.disposeGlass()
  }

  return { full: full.group, half: half.group, low: low.group, restyle, disposeGlass }
}

function buildDoorHitboxes(layout: HouseLayoutDef): {
  doorHitGroup: T.Group
  doorMeshes: T.Object3D[]
  doorHitGeos: T.BufferGeometry[]
  doorHitMat: T.Material
} {
  const doorHitGroup = new T.Group()
  doorHitGroup.name = 'house-door-hitboxes'
  // Matches floorMeshes hitMat pattern: material.visible = false skips draw while mesh.visible stays true for Raycaster.
  const doorHitMat = new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide })
  const doorHitGeos: T.BufferGeometry[] = []
  const doorMeshes: T.Object3D[] = []

  const W = layout.width
  const D = layout.depth
  const hitH = 1.75
  const hitT = 0.78

  // Interior doorway hitboxes only (exterior entrance door is fixed per villa kind and not customizable)
  for (const d of layout.doors) {
    const key = doorKeyOf(d)
    const geo =
      d.axis === 'x'
        ? new T.BoxGeometry(cellSize, hitH, hitT)
        : new T.BoxGeometry(hitT, hitH, cellSize)
    doorHitGeos.push(geo)
    const mesh = new T.Mesh(geo, doorHitMat)
    if (d.axis === 'x') {
      mesh.position.set((d.x + 0.5) * cellSize - W, hitH / 2, d.z * cellSize - D)
    } else {
      mesh.position.set(d.x * cellSize - W, hitH / 2, (d.z + 0.5) * cellSize - D)
    }
    mesh.name = `door-hit-${key}`
    mesh.userData = { doorKey: key }
    doorHitGroup.add(mesh)
    doorMeshes.push(mesh)
  }

  return { doorHitGroup, doorMeshes, doorHitGeos, doorHitMat }
}

// Invisible shadow-only roof + four exterior walls with exact window and south-door
// glass cutouts. Casts real architectural shadows into sunLight.shadow.map regardless
// of which cutaway walls are lowered for viewing, while writing zero color/depth to
// the main camera pass and ignoring raycasts.
function buildShadowEnclosure(layout: HouseLayoutDef, shadowOnlyMat: T.MeshBasicMaterial): {
  shadowGroup: T.Group
  shadowGeos: T.BufferGeometry[]
} {
  const shadowGroup = new T.Group()
  shadowGroup.name = 'house-shadow-enclosure'
  const shadowGeos: T.BufferGeometry[] = []

  const W = layout.width
  const D = layout.depth
  // Inset slightly from outer stucco & inner plaster faces so sunlit exterior facades
  // never suffer coplanar DoubleSide self-shadowing artifacts.
  const wallInset = 0.08
  const wallThick = EXT_WALL_T - wallInset * 2
  const roofHalfW = W + EXT_WALL_T - wallInset
  const roofHalfD = D + EXT_WALL_T - wallInset
  const roofThick = 0.24
  const wallBaseY = GROUND_Y - 0.02
  const noopRaycast = () => {}

  const addShadowMesh = (
    geo: T.BufferGeometry,
    cx = 0,
    cy = 0,
    cz = 0,
    rotY = 0,
  ) => {
    shadowGeos.push(geo)
    const mesh = new T.Mesh(geo, shadowOnlyMat)
    mesh.position.set(cx, cy, cz)
    if (rotY !== 0) mesh.rotation.y = rotY
    mesh.castShadow = true
    mesh.receiveShadow = false
    mesh.raycast = noopRaycast
    shadowGroup.add(mesh)
  }

  const addShadowBox = (
    cx: number,
    cy: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
  ) => {
    if (sx <= 0.01 || sy <= 0.01 || sz <= 0.01) return
    addShadowMesh(new T.BoxGeometry(sx, sy, sz), cx, cy, cz)
  }

  // Triangular gable prism centered along its extrusion axis (local Z), CCW in XY for outward normals.
  const makeGableGeo = (
    halfSpan: number,
    ridgeH: number,
    length: number,
  ): T.ExtrudeGeometry => {
    const shape = new T.Shape()
    shape.moveTo(-halfSpan, 0)
    shape.lineTo(halfSpan, 0)
    shape.lineTo(0, ridgeH)
    shape.closePath()
    const geo = new T.ExtrudeGeometry(shape, {
      depth: length,
      bevelEnabled: false,
      curveSegments: 1,
    })
    geo.translate(0, 0, -length / 2)
    return geo
  }

  // Closed 4-sided mansard frustum with outward-facing CCW triangle winding.
  const makeMansardFrustumGeo = (
    bw: number,
    bd: number,
    tw: number,
    td: number,
    y0: number,
    y1: number,
  ): T.BufferGeometry => {
    const positions = new Float32Array([
      -bw, y0, -bd, // 0: bNW
      bw, y0, -bd,  // 1: bNE
      bw, y0, bd,   // 2: bSE
      -bw, y0, bd,  // 3: bSW
      -tw, y1, -td, // 4: tNW
      tw, y1, -td,  // 5: tNE
      tw, y1, td,   // 6: tSE
      -tw, y1, td,  // 7: tSW
    ])
    const indices = [
      // Top cap (+Y)
      4, 7, 6, 4, 6, 5,
      // Bottom cap (-Y)
      0, 1, 2, 0, 2, 3,
      // South slope (+Z)
      3, 2, 6, 3, 6, 7,
      // North slope (-Z)
      1, 0, 4, 1, 4, 5,
      // East slope (+X)
      2, 1, 5, 2, 5, 6,
      // West slope (-X)
      0, 3, 7, 0, 7, 4,
    ]
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(positions, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }

  // 1. Invisible roof cap sealing overhead sunlight from entering the room.
  addShadowBox(0, EXT_WALL_H + 0.06, 0, roofHalfW * 2, roofThick, roofHalfD * 2)

  // 1b. Architectural upper-roof shadow silhouettes matching the 7×7 exterior houses
  //     (strictly above y = EXT_WALL_H and within [-roofHalfW, +roofHalfW] × [-roofHalfD, +roofHalfD]).
  if (layout.kind === 'studioCabin') {
    // East-west dual-slope gable roof (ridge along X at z = 0, y = 4.6..8.0)
    addShadowMesh(
      makeGableGeo(roofHalfD, 3.4, roofHalfW * 2),
      0,
      EXT_WALL_H,
      0,
      Math.PI / 2,
    )
    // Rear-left stone masonry chimney matching exterior (-2, -2) proportion (y = 5.4..8.58)
    const chimX = -roofHalfW * 0.56
    const chimZ = -roofHalfD * 0.54
    addShadowBox(chimX, EXT_WALL_H + 2.275, chimZ, 1.5, 2.95, 1.5)
    addShadowBox(chimX, EXT_WALL_H + 3.865, chimZ, 1.75, 0.23, 1.75)
  } else if (layout.kind === 'villa') {
    // Main dual-slope gable roof (ridge along X at z = 0, y = 4.6..8.6)
    addShadowMesh(
      makeGableGeo(roofHalfD, 4.0, roofHalfW * 2),
      0,
      EXT_WALL_H,
      0,
      Math.PI / 2,
    )
    // Front cross-gable pediment (x ∈ [-4.4, +4.4], z ∈ [0, +roofHalfD], y = 4.6..7.3)
    const pedimentHalfW = Math.min(4.4, roofHalfW)
    addShadowMesh(
      makeGableGeo(pedimentHalfW, 2.7, roofHalfD),
      0,
      EXT_WALL_H,
      roofHalfD / 2,
    )
    // Rear-left stone chimney shaft (y = 5.6..9.6) + wider cap (y = 9.6..9.95)
    const chimX = -roofHalfW * 0.56
    const chimZ = -roofHalfD * 0.54
    addShadowBox(chimX, EXT_WALL_H + 3.0, chimZ, 1.8, 4.0, 1.8)
    addShadowBox(chimX, EXT_WALL_H + 5.175, chimZ, 2.1, 0.35, 2.1)
  } else if (layout.kind === 'villaLuxury') {
    // Steep 4-sided French mansard frustum (y = 4.6..7.8)
    addShadowMesh(
      makeMansardFrustumGeo(
        roofHalfW,
        roofHalfD,
        roofHalfW * 0.72,
        roofHalfD * 0.72,
        EXT_WALL_H,
        EXT_WALL_H + 3.2,
      ),
    )
    // Top central ridge crest (y = 7.8..8.5)
    addShadowBox(0, EXT_WALL_H + 3.55, -roofHalfD * 0.08, roofHalfW * 0.85, 0.7, 2.2)
    // South central French dormer: rectangular body (y = 5.0..6.9) + gable cap (y = 6.9..7.9)
    const dormerZ = roofHalfD * 0.76
    addShadowBox(0, EXT_WALL_H + 1.35, dormerZ, 3.2, 1.9, 3.0)
    addShadowMesh(makeGableGeo(1.6, 1.0, 3.0), 0, EXT_WALL_H + 2.3, dormerZ)
    // Rear-left marble chimney shaft (y = 5.8..9.6) + crown (y = 9.6..9.95)
    const chimX = -roofHalfW * 0.55
    const chimZ = -roofHalfD * 0.55
    addShadowBox(chimX, EXT_WALL_H + 3.1, chimZ, 2.0, 3.8, 2.0)
    addShadowBox(chimX, EXT_WALL_H + 5.175, chimZ, 2.3, 0.35, 2.3)
  } else if (layout.kind === 'villaPalace') {
    // Perimeter terrace parapet (y = 4.6..5.45, width 0.55)
    const parapetW = 0.55
    const parapetH = 0.85
    const parapetCy = EXT_WALL_H + parapetH / 2
    addShadowBox(0, parapetCy, -(roofHalfD - parapetW / 2), roofHalfW * 2, parapetH, parapetW)
    addShadowBox(0, parapetCy, roofHalfD - parapetW / 2, roofHalfW * 2, parapetH, parapetW)
    const sideParapetLen = (roofHalfD - parapetW) * 2
    addShadowBox(-(roofHalfW - parapetW / 2), parapetCy, 0, parapetW, parapetH, sideParapetLen)
    addShadowBox(roofHalfW - parapetW / 2, parapetCy, 0, parapetW, parapetH, sideParapetLen)

    // Four corner piers / urn blocks (y = 4.6..6.1)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addShadowBox(
          sx * (roofHalfW - 0.5),
          EXT_WALL_H + 0.75,
          sz * (roofHalfD - 0.5),
          1.0,
          1.5,
          1.0,
        )
      }
    }

    // South central classical portico pediment (x ∈ [-5.6, +5.6], z ∈ [0.45*D, D], y = 4.6..6.8)
    const porticoHalfW = Math.min(5.6, roofHalfW)
    const porticoLen = roofHalfD * 0.55
    addShadowMesh(
      makeGableGeo(porticoHalfW, 2.2, porticoLen),
      0,
      EXT_WALL_H,
      roofHalfD * 0.725,
    )

    // Central dome assembly centered at (0, -roofHalfD * 0.08)
    const domeZ = -roofHalfD * 0.08
    // Square dome plinth (y = 4.6..5.6)
    addShadowBox(0, EXT_WALL_H + 0.5, domeZ, 11.6, 1.0, 11.6)
    // Circular clerestory drum (y = 5.6..7.6)
    addShadowMesh(
      new T.CylinderGeometry(5.2, 5.4, 2.0, 20),
      0,
      EXT_WALL_H + 2.0,
      domeZ,
    )
    // Baroque semi-ellipsoid ribbed dome silhouette (r = 5.4 -> 1.1, y = 7.6..10.6, 20 segments)
    const domeBaseR = 5.4
    const domeTopR = 1.1
    const domeH = 3.0
    const thetaMax = Math.acos(domeTopR / domeBaseR)
    const sinMax = Math.sin(thetaMax)
    const domePts: T.Vector2[] = [new T.Vector2(0, 0)]
    const domeSteps = 10
    for (let i = 0; i <= domeSteps; i++) {
      const theta = (i / domeSteps) * thetaMax
      domePts.push(
        new T.Vector2(
          domeBaseR * Math.cos(theta),
          (Math.sin(theta) / sinMax) * domeH,
        ),
      )
    }
    domePts.push(new T.Vector2(0, domeH))
    addShadowMesh(new T.LatheGeometry(domePts, 20), 0, EXT_WALL_H + 3.0, domeZ)
    // Cupola lantern (y = 10.6..11.6) + gilded spire cone (y = 11.6..12.5)
    addShadowMesh(
      new T.CylinderGeometry(1.15, 1.2, 1.0, 12),
      0,
      EXT_WALL_H + 6.5,
      domeZ,
    )
    addShadowMesh(
      new T.ConeGeometry(1.05, 0.9, 12),
      0,
      EXT_WALL_H + 7.45,
      domeZ,
    )
  } else {
    const _exhaustive: never = layout.kind
    throw new Error(`Unhandled shadow roof kind: ${String(_exhaustive)}`)
  }

  // 2. Four exterior wall shadow planes with real cutouts for windows & south door glass.
  type Opening = { u0: number; u1: number; y0: number; y1: number }
  const sides: ExteriorWallSide[] = ['north', 'south', 'east', 'west']

  for (const side of sides) {
    const isNS = side === 'north' || side === 'south'
    const halfLen = isNS ? W : D
    const wallCenter =
      side === 'north'
        ? -(D + EXT_WALL_T / 2)
        : side === 'south'
          ? D + EXT_WALL_T / 2
          : side === 'west'
            ? -(W + EXT_WALL_T / 2)
            : W + EXT_WALL_T / 2

    const uMin = isNS ? -roofHalfW : -(D + wallInset)
    const uMax = isNS ? roofHalfW : D + wallInset
    const openings: Opening[] = []

    for (const win of layout.windows) {
      if (win.wall !== side) continue
      const u0 = win.offset * cellSize - halfLen + WIN_MARGIN
      const u1 = (win.offset + win.span) * cellSize - halfLen - WIN_MARGIN
      if (u1 > u0 + 0.02) {
        openings.push({ u0, u1, y0: WIN_BOTTOM, y1: WIN_TOP })
      }
    }

    if (side === 'south') {
      const ent = layout.entrance
      const spanLen = ent.span * cellSize
      const openW = Math.min(spanLen - WIN_MARGIN * 2, 3.32)
      const entCenter = (ent.x + ent.span / 2) * cellSize - W
      const jambW = 0.16
      const glassHalfW = Math.max(0.2, openW / 2 - jambW)
      openings.push({
        u0: entCenter - glassHalfW,
        u1: entCenter + glassHalfW,
        y0: 1.35,
        y1: EXT_DOOR_TOP - 0.15,
      })
    }

    openings.sort((a, b) => a.u0 - b.u0)

    const addWallPatch = (u0: number, u1: number, y0: number, y1: number) => {
      const uLen = u1 - u0
      const h = y1 - y0
      if (uLen <= 0.01 || h <= 0.01) return
      const uMid = (u0 + u1) / 2
      const yMid = (y0 + y1) / 2
      if (isNS) {
        addShadowBox(uMid, yMid, wallCenter, uLen, h, wallThick)
      } else {
        addShadowBox(wallCenter, yMid, uMid, wallThick, h, uLen)
      }
    }

    let cursor = uMin
    for (const op of openings) {
      const clampedU0 = Math.max(cursor, Math.min(uMax, op.u0))
      const clampedU1 = Math.max(clampedU0, Math.min(uMax, op.u1))
      if (clampedU0 > cursor + 0.01) {
        addWallPatch(cursor, clampedU0, wallBaseY, EXT_WALL_H)
      }
      if (clampedU1 > clampedU0 + 0.01) {
        addWallPatch(clampedU0, clampedU1, wallBaseY, op.y0)
        addWallPatch(clampedU0, clampedU1, op.y1, EXT_WALL_H)
      }
      cursor = Math.max(cursor, clampedU1)
    }
    if (uMax > cursor + 0.01) {
      addWallPatch(cursor, uMax, wallBaseY, EXT_WALL_H)
    }
  }

  return { shadowGroup, shadowGeos }
}

export function createHouseMaterials(
  layout: HouseLayoutDef,
  lighting?: RoomLighting,
): HouseMaterials {
  const surface = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting)
  const glass = (parameters: T.MeshStandardMaterialParameters): HouseGlass => {
    const side = (which: T.Side) => {
      const material = new T.MeshStandardMaterial({
        ...parameters,
        transparent: true,
        depthWrite: false,
        side: which,
      })
      if (lighting) attachRoomLamps(material, lighting)
      return material
    }
    return { back: side(T.BackSide), front: side(T.FrontSide) }
  }
  const window = glass({
    color: 0xaad8f5,
    emissive: 0x8bc8f0,
    emissiveIntensity: 0.25,
    roughness: 0.14,
    metalness: 0.08,
    opacity: 0.36,
  })
  const frosted = glass({
    color: 0xd9ecf6,
    emissive: 0xbdd8e8,
    emissiveIntensity: 0.14,
    roughness: 0.78,
    metalness: 0.04,
    opacity: 0.68,
  })
  const shadowOnly = new T.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
    side: T.DoubleSide,
  })

  return {
    surface,
    window,
    frosted,
    shadowOnly,
    setWindowTint(color, emissive, intensity) {
      for (const side of [window.back, window.front]) {
        side.color.setHex(color)
        side.emissive.setHex(emissive)
        side.emissiveIntensity = intensity
      }
    },
    dispose() {
      surface.dispose()
      for (const { back, front } of [window, frosted]) {
        back.dispose()
        front.dispose()
      }
      shadowOnly.dispose()
    },
  }
}

export function buildHouseShell(
  layout: HouseLayoutDef,
  interior: HouseInterior,
  materials: HouseMaterials,
): HouseShell {
  const root = new T.Group()
  root.name = `house-shell-${layout.kind}`

  const grid = buildRoomGrid(layout)
  const floors = buildFloorsAndPlinth(layout, grid, materials.surface)
  const { floorMeshes, hitGeos, hitMat } = floors
  root.add(floors.floorGroup)

  const paneGeos: T.BufferGeometry[] = []
  const doorPivots = new Map<string, DoorPivotEntry>()

  const sides: ExteriorWallSide[] = ['north', 'south', 'east', 'west']
  const wallGroups = {} as Record<ExteriorWallSide, ReturnType<typeof buildExteriorWall>>
  for (const side of sides) {
    const wall = buildExteriorWall(side, layout, grid, materials, paneGeos, doorPivots)
    wallGroups[side] = wall
    root.add(wall.full, wall.low)
  }

  const innerWalls = buildInnerWalls(layout, grid, materials, doorPivots)
  root.add(innerWalls.full, innerWalls.half, innerWalls.low)

  const { shadowGroup, shadowGeos } = buildShadowEnclosure(layout, materials.shadowOnly)
  root.add(shadowGroup)

  const { doorHitGroup, doorMeshes, doorHitGeos, doorHitMat } = buildDoorHitboxes(layout)
  root.add(doorHitGroup)

  function setInterior(next: HouseInterior) {
    floors.restyle(next)
    for (const side of sides) wallGroups[side].restyle(next)
    innerWalls.restyle(next)
  }

  function setCutaway(hiddenSides: readonly ExteriorWallSide[], innerMode: WallMode) {
    const hidden = new Set(hiddenSides)
    for (const side of sides) {
      const isHidden = hidden.has(side)
      wallGroups[side].full.visible = !isHidden
      wallGroups[side].low.visible = isHidden
    }
    innerWalls.full.visible = innerMode === 'full'
    innerWalls.half.visible = innerMode === 'half'
    innerWalls.low.visible = innerMode === 'low'
  }

  function setDoorOpen(doorKey: string, angleRad: number) {
    const entry = doorPivots.get(doorKey)
    if (!entry) return
    const clamped = Number.isFinite(angleRad)
      ? Math.max(-MAX_DOOR_ANGLE, Math.min(MAX_DOOR_ANGLE, angleRad))
      : 0
    if (entry.kind === 'entrance') {
      const openAngle = Math.abs(clamped)
      entry.angle = openAngle
      entry.leftPivot.rotation.y = openAngle
      entry.rightPivot.rotation.y = -openAngle
    } else {
      entry.angle = clamped
      entry.pivot.rotation.y = clamped
    }
  }

  function getDoorOpen(doorKey: string): number {
    return doorPivots.get(doorKey)?.angle ?? 0
  }

  // Initialize to classic south-east isometric cutaway with half interior walls
  setCutaway(['south', 'east'], 'half')
  setInterior(interior)

  function dispose() {
    release(root)
    for (const geo of hitGeos) geo.dispose()
    hitMat.dispose()
    for (const geo of doorHitGeos) geo.dispose()
    doorHitMat.dispose()
    for (const geo of paneGeos) geo.dispose()
    innerWalls.disposeGlass()
    for (const geo of shadowGeos) geo.dispose()
  }

  return {
    root,
    floorMeshes,
    doorMeshes,
    wallGroups,
    innerWalls,
    setInterior,
    setCutaway,
    setDoorOpen,
    getDoorOpen,
    dispose,
  }
}
