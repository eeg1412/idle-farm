import * as T from 'three'
import type { RoomLampLight, RoomLightBounds } from './room-lamps.ts'

export const shadowNear = 0.35
export const shadowFar = 14

// Lamp position, and the edges of its downward view as horizontal distance per
// unit of drop.
export type RoomShadowView = {
  x: number
  y: number
  z: number
  minX: number
  minZ: number
  maxX: number
  maxZ: number
}

// Tags a mesh that stands clear of the house. No ray from a lamp to a lit pixel,
// filter samples included, leaves the exterior walls.
export const outsideRooms = 'outsideRooms'

// Three asks the frustum of each light before it draws a caster, so the sun
// still draws the courtyard.
class RoomFrustum extends T.Frustum {
  override intersectsObject(object: T.Object3D): boolean {
    return object.userData[outsideRooms] !== true && super.intersectsObject(object)
  }
}

function downwardCamera(): T.PerspectiveCamera {
  const camera = new T.PerspectiveCamera(90, 1, shadowNear, shadowFar)
  // Image right is +X and image up is -Z.
  camera.rotation.x = -Math.PI / 2
  return camera
}

// Three exports only the type of this class, so take the class itself from a light.
const LightShadow = Object.getPrototypeOf(new T.SpotLight().shadow.constructor) as new <C extends T.Camera>(
  camera: C,
) => T.LightShadow<C>

// One atlas with a fixed tile per room. Three draws the active rooms as the
// viewports of a single light, so the number of samplers stays at one.
export class RoomShadows extends LightShadow<T.PerspectiveCamera> {
  readonly columns: number
  readonly rows: number
  private readonly frameExtents: T.Vector2
  private readonly cameras: T.PerspectiveCamera[]
  private readonly views: (RoomShadowView | null)[]
  private activeRooms: number[] = []
  private tileSize: number
  private readonly tile = new T.Vector4(0, 0, 1, 1)
  private readonly viewProjection = new T.Matrix4()
  private readonly frustum = new RoomFrustum()

  constructor(roomCount: number) {
    const cameras = Array.from({ length: roomCount }, downwardCamera)
    super(cameras[0])
    this.cameras = cameras
    this.views = cameras.map(() => null)
    this.columns = Math.ceil(Math.sqrt(roomCount))
    this.rows = Math.ceil(roomCount / this.columns)
    this.frameExtents = new T.Vector2(this.columns, this.rows)
    this.tileSize = this.mapSize.x
    this.bias = -0.0006
    this.normalBias = 0.045
    this.autoUpdate = false
  }

  setRoom(roomIndex: number, lamp: RoomLampLight | null, bounds: RoomLightBounds): RoomShadowView | null {
    const view = lamp && roomView(lamp, bounds)
    this.views[roomIndex] = view
    this.activeRooms = this.views.flatMap((entry, i) => entry ? [i] : [])
    return view
  }

  // Three may shrink mapSize to fit the texture limit, so compare the request.
  setTileSize(size: number): boolean {
    if (size === this.tileSize) return false
    this.tileSize = size
    this.mapSize.set(size, size)
    this.releaseMap()
    return true
  }

  releaseMap(): void {
    this.dispose()
    this.map = null
    this.mapPass = null
  }

  eachView(visit: (roomIndex: number, view: RoomShadowView) => void): void {
    this.views.forEach((view, roomIndex) => {
      if (view) visit(roomIndex, view)
    })
  }

  // Filter radius in texels for an even softness on the floor.
  radiusOf(view: RoomShadowView): number {
    const span = Math.max(view.maxX - view.minX, view.maxZ - view.minZ) * view.y
    return T.MathUtils.clamp((0.16 * this.tileSize) / span, 2, 4)
  }

  column(roomIndex: number): number {
    return roomIndex % this.columns
  }

  row(roomIndex: number): number {
    return Math.floor(roomIndex / this.columns)
  }

  override getFrustum(): T.Frustum {
    return this.frustum
  }

  override getFrameExtents(): T.Vector2 {
    return this.frameExtents
  }

  override getViewportCount(): number {
    return this.activeRooms.length
  }

  override getViewport(viewportIndex: number): T.Vector4 {
    const roomIndex = this.activeRooms[viewportIndex]
    return this.tile.set(this.column(roomIndex), this.row(roomIndex), 1, 1)
  }

  override updateMatrices(_light: T.Light, viewportIndex = 0): void {
    const view = this.views[this.activeRooms[viewportIndex]]
    if (!view) return
    // The renderer uploads a projection only when the camera object changes,
    // so every viewport needs a camera of its own.
    const camera = this.cameras[viewportIndex]
    this.camera = camera
    camera.position.set(view.x, view.y, view.z)
    camera.updateMatrixWorld()
    // Creating the atlas calls updateProjectionMatrix(), which knows nothing
    // of this off-centre view.
    camera.projectionMatrix.makePerspective(
      view.minX * shadowNear,
      view.maxX * shadowNear,
      -view.minZ * shadowNear,
      -view.maxZ * shadowNear,
      shadowNear,
      shadowFar,
    )
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    this.frustum.setFromProjectionMatrix(this.viewProjection)
  }
}

// Reach the walls about a quarter of the way down from the lamp.
function roomView({ x, y, z }: RoomLampLight, bounds: RoomLightBounds): RoomShadowView {
  const drop = 0.26 * y
  const { clamp } = T.MathUtils
  return {
    x,
    y,
    z,
    minX: clamp((bounds.minX - x) / drop, -12, -0.5),
    minZ: clamp((bounds.minZ - z) / drop, -12, -0.5),
    maxX: clamp((bounds.maxX - x) / drop, 0.5, 12),
    maxZ: clamp((bounds.maxZ - z) / drop, 0.5, 12),
  }
}
