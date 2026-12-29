import * as T from 'three'
import { loadTexture } from '../asset-texture'
import { TV_PROGRAMS, tvStillPath } from './tv-programs'

const { PI, max, min, sin } = Math

export type TvPlacement = {
  // Centre and size of the picture in furniture coordinates. It faces +Z.
  readonly x: number
  readonly y: number
  readonly z: number
  readonly w: number
  readonly h: number
  // Light on the floor: distance of its centre, then width and depth.
  readonly glowZ: number
  readonly glowW: number
  readonly glowD: number
}

// Keep in step with the black panels in furniture-part2.ts. The picture hangs in front of their glints.
export const TV_SCREENS: Readonly<Record<string, TvPlacement>> = Object.freeze({
  ltMinimalTv: { x: 0, y: 2.01, z: -0.225, w: 2.98, h: 1.14, glowZ: 1.8, glowW: 4.4, glowD: 2.8 },
  ltCatTv: { x: 0, y: 2.01, z: -0.225, w: 2.98, h: 1.14, glowZ: 1.8, glowW: 4.4, glowD: 2.8 },
  ltMelonTv: { x: 0, y: 2.01, z: -0.225, w: 2.98, h: 1.14, glowZ: 1.8, glowW: 4.4, glowD: 2.8 },
  ltFireplaceTv: { x: 0, y: 2.38, z: -0.37, w: 2.84, h: 1.06, glowZ: 1.95, glowW: 4.8, glowD: 2.8 },
})

export type TvScreen = {
  readonly root: T.Group
  // `power` runs 0–1, `program` 0–5. Call every frame while the set is in use. The first call
  // fetches the pictures, also at zero power. The set stays dark until one has arrived.
  show(power: number, program: number, timeSec: number): void
  off(): void
  dispose(): void
}

// =============================================================================
// Textures
// =============================================================================

let dot: T.DataTexture | undefined

// White radial falloff in the alpha channel, shared by soft shadows and floor light. Lives with the module.
export function softDot(): T.DataTexture {
  if (dot) return dot
  const size = 64
  const data = new Uint8Array(size * size * 4).fill(255)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot(((x + 0.5) / size) * 2 - 1, ((y + 0.5) / size) * 2 - 1)
      data[(y * size + x) * 4 + 3] = Math.round(255 * (1 - T.MathUtils.smoothstep(r, 0.12, 0.98)))
    }
  }
  dot = new T.DataTexture(data, size, size, T.RGBAFormat)
  dot.minFilter = dot.magFilter = T.LinearFilter
  dot.needsUpdate = true
  return dot
}

// Fetched on first use and shared by every set, until the last set that showed it is gone.
type Still = { readonly texture: T.Texture; ready: boolean; users: number }
const stills = new Map<number, Still>()

function holdStill(key: number): Still {
  let entry = stills.get(key)
  if (!entry) {
    const texture = loadTexture(tvStillPath(key >> 1, key & 1), () => {
      made.ready = true
    })
    texture.colorSpace = T.SRGBColorSpace
    // Pixel art.
    texture.minFilter = texture.magFilter = T.NearestFilter
    texture.generateMipmaps = false
    const made: Still = { texture, ready: false, users: 0 }
    stills.set(key, (entry = made))
  }
  entry.users++
  return entry
}

function dropStill(key: number): void {
  const entry = stills.get(key)!
  if (--entry.users > 0) return
  entry.texture.dispose()
  stills.delete(key)
}

// =============================================================================
// Screen
// =============================================================================

const ART_ASPECT = 8 / 3
// An even number of shots, so that the two stills still alternate where the loop closes.
const SHOTS = [4.4, 5.6, 4.8, 5.9, 5.1, 4.6] as const
const SHOT_LOOP = SHOTS.reduce((sum, sec) => sum + sec, 0)
// Zoom, then the place within the spare picture (0–1 on each axis), at the start and the end of a shot.
const MOVES: readonly (readonly [number, number, number, number, number, number])[] = [
  [1.14, 0, 0.5, 1.14, 1, 0.5],
  [1.04, 0.5, 0.5, 1.2, 0.5, 0.4],
  [1.16, 1, 0.3, 1.12, 0, 0.6],
  [1.2, 0.35, 0.6, 1.04, 0.5, 0.5],
  [1.05, 0.5, 0.5, 1.18, 0.7, 0.5],
  [1.14, 1, 0.6, 1.14, 0.1, 0.4],
]
const FLASH_SEC = 0.12
// Opening time of the picture when it arrives after the set was switched on.
const OPEN_SEC = 0.5
// Just above the thickest rug (0.07).
const GLOW_Y = 0.075
const GLOW_OPACITY = 0.46

const glowPlane = new T.PlaneGeometry(1, 1).rotateX(-PI / 2)
const noRaycast = () => {}

export function createTvScreen(place: TvPlacement): TvScreen {
  // The dot stands in for the first still, so that the shader compiled up front already has a map.
  const pictureMaterial = new T.MeshBasicMaterial({ map: softDot(), toneMapped: false })
  const pictureGeometry = new T.PlaneGeometry(1, 1)
  const uv = pictureGeometry.attributes.uv as T.BufferAttribute
  uv.setUsage(T.DynamicDrawUsage)
  const picture = new T.Mesh(pictureGeometry, pictureMaterial)
  picture.name = 'tv-picture'
  picture.position.set(place.x, place.y, place.z)

  const glowMaterial = new T.MeshBasicMaterial({
    map: softDot(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false,
  })
  const glow = new T.Mesh(glowPlane, glowMaterial)
  glow.name = 'tv-glow'
  glow.position.set(place.x, GLOW_Y, place.glowZ)
  glow.scale.set(place.glowW, 1, place.glowD)
  // After the contact shadows.
  glow.renderOrder = 3

  const root = new T.Group()
  root.name = 'tv-screen'
  root.add(picture, glow)
  for (const mesh of [picture, glow]) {
    mesh.visible = false
    mesh.castShadow = mesh.receiveShadow = false
    mesh.raycast = noRaycast
  }

  const aspect = place.w / place.h
  const wide = min(1, aspect / ART_ASPECT)
  const tall = min(1, ART_ASPECT / aspect)
  const held = new Map<number, Still>()
  let onProgram = -1
  let programFrom = 0
  // When the first picture of this showing appeared.
  let litFrom = -1
  let disposed = false

  function off(): void {
    dark()
    onProgram = -1
  }

  function dark(): void {
    picture.visible = glow.visible = false
    litFrom = -1
  }

  function still(key: number): Still {
    let entry = held.get(key)
    if (!entry) held.set(key, (entry = holdStill(key)))
    return entry
  }

  function show(power: number, program: number, timeSec: number): void {
    if (disposed) return
    if (!Number.isInteger(program) || program < 0 || program >= TV_PROGRAMS.length) {
      throw new RangeError(`Unknown TV program: ${program}`)
    }
    const first = still(program * 2)
    const second = still(program * 2 + 1)
    if (program !== onProgram || timeSec < programFrom) {
      onProgram = program
      programFrom = timeSec
      litFrom = -1
    }
    if (!(power > 0) || !(first.ready || second.ready)) {
      dark()
      return
    }
    if (litFrom < 0) litFrom = timeSec
    power = min(1, power, T.MathUtils.smoothstep(timeSec - litFrom, 0, OPEN_SEC))

    let t = timeSec % SHOT_LOOP
    if (t < 0) t += SHOT_LOOP
    let shot = 0
    while (shot < SHOTS.length - 1 && t >= SHOTS[shot]) t -= SHOTS[shot++]
    // Stay on the other still while this one is on its way.
    const side = (shot & 1 ? second : first).ready ? shot & 1 : 1 - (shot & 1)
    pictureMaterial.map = (side ? second : first).texture

    const move = MOVES[shot]
    const k = min(1, t / SHOTS[shot])
    const zoom = 1 / (move[0] + (move[3] - move[0]) * k)
    const w = wide * zoom
    const h = tall * zoom
    const u = (1 - w) * (move[1] + (move[4] - move[1]) * k)
    const v = (1 - h) * (move[2] + (move[5] - move[2]) * k)
    uv.setXY(0, u, v + h)
    uv.setXY(1, u + w, v + h)
    uv.setXY(2, u, v)
    uv.setXY(3, u + w, v)
    uv.needsUpdate = true

    // A bright line grows sideways first, then opens to the full height.
    picture.scale.set(
      place.w * T.MathUtils.smoothstep(power, 0, 0.35),
      place.h * (0.02 + 0.98 * T.MathUtils.smoothstep(power, 0.35, 1)),
      1,
    )
    const flash = max(0, 1 - min(t, timeSec - litFrom) / FLASH_SEC)
    const level = 0.95 + 0.03 * sin(timeSec * 7.3) + 0.02 * sin(timeSec * 17.1)
    pictureMaterial.color.setScalar(level * (1 + 2.8 * flash + 2.4 * (1 - power)))
    glowMaterial.color.setHex(TV_PROGRAMS[program].glow[side])
    glowMaterial.opacity = GLOW_OPACITY * power * level * (1 + 0.5 * flash)
    picture.visible = glow.visible = true
  }

  function dispose(): void {
    if (disposed) return
    disposed = true
    off()
    root.removeFromParent()
    pictureGeometry.dispose()
    pictureMaterial.dispose()
    glowMaterial.dispose()
    for (const key of held.keys()) dropStill(key)
    held.clear()
  }

  return { root, show, off, dispose }
}
