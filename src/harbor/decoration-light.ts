import { Matrix4, Vector3, type Group } from 'three'
import { Kit } from './bricks'
import type { LocalLightPass } from './local-light-pass'
import { denseCanopies, plantLamps } from './plant-lamps'
import { recreationLamps } from './recreation-lamps'
import { sightLamps } from './sight-lamps'

type Socket = (x: number, y: number, z: number, radius: number, power: number,
  dx?: number, dy?: number, dz?: number) => void
type Glow = (x: number, y: number, z: number, radius: number) => void
export type Fixture = (body: Kit, glass: Kit, light: Socket, halo: Glow) => void
type Emitter = { position: Vector3, direction?: Vector3, radius: number, power: number }
type Design = { body: Kit, glass: Kit, sockets: Emitter[], halos: Matrix4[], canopy: boolean }

const fixtures = new Map(Object.entries({ ...plantLamps, ...recreationLamps, ...sightLamps }))
const designs = new Map<Fixture, Design>()
// Short throws and recessed apertures need more light at the receiving
// surface than the unshaded street lamps. Keep their footprints bounded.
const fixtureGain = 4

// Fixed fittings have identical dimensions for every copy of a style. Kit.build
// only reads these parts. Each placement still owns its meshes and GPU buffers.
export function fitDecorationLights(k: Kit, kind: string) {
  const draw = fixtures.get(kind)
  if (!draw) return
  let design = designs.get(draw)
  if (!design) {
    const body = new Kit(), glass = new Kit(), sockets: Emitter[] = [], halos: Matrix4[] = []
    draw(body, glass, (x,y,z,radius,power,dx=0,dy=0,dz=0) => {
      const direction = dx || dy || dz ? new Vector3(dx,dy,dz).normalize() : undefined
      sockets.push({ position: new Vector3(x,y,z), direction, radius, power: power * fixtureGain })
    }, (x,y,z,radius) => {
      // warmHalo expands the lens radius to 4.6 times its size in view space.
      const r = radius / 4.6
      halos.push(new Matrix4().makeScale(r,r,r).setPosition(x,y,z))
    })
    design = { body, glass, sockets, halos, canopy: denseCanopies.has(kind) }
    designs.set(draw, design)
  }
  for (const [shape, parts] of design.body.parts) {
    const batch = k.parts.get(shape)
    if (batch) batch.push(...parts)
    else k.parts.set(shape, parts.slice())
  }
  return design
}

// The model matrix includes the board offset. Only a moving preview needs
// to transform the sockets each frame. Placed lights move with the static batch.
export class DecorationLights {
  private model: Group
  private local: Emitter[]
  private world: Emitter[]
  private readonly canopy: boolean
  constructor(model: Group, sockets: Emitter[], canopy = false) {
    this.canopy = canopy
    this.model = model
    this.local = sockets
    this.world = sockets.map(({radius,power,direction}) => ({
      radius, power, position: new Vector3(), direction: direction && new Vector3()
    }))
  }
  place(preview = false) {
    if (preview) this.model.updateWorldMatrix(true,false)
    const matrix = this.model.matrixWorld
    for (let i = 0; i < this.local.length; ++i) {
      const src = this.local[i], dst = this.world[i]
      dst.position.copy(src.position).applyMatrix4(matrix)
      if (src.direction) dst.direction!.copy(src.direction).transformDirection(matrix)
    }
  }
  submit(pass: LocalLightPass, nightPower: number) {
    for (const {position:p, radius, power, direction} of this.world) {
      pass.add(p.x,p.y,p.z,radius,nightPower*power,undefined,0,direction,0,this.canopy)
    }
  }
}
