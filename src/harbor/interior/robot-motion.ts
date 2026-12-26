import * as T from 'three'
import { Kit, release } from '../bricks'

export type RobotActionId =
  | 'sweep'
  | 'wipe'
  | 'dust'
  | 'water'
  | 'trim'
  | 'tidy'
  | 'tinker'
  | 'inspect'
  | 'bow'
  | 'chat'

export type ActionHeight = 'low' | 'mid' | 'high'
export type ToolId = 'none' | 'broom' | 'cloth' | 'duster' | 'wateringCan' | 'shears'
export type ActiveToolId = Exclude<ToolId, 'none'>
export type ParticleKind = 'none' | 'dust' | 'water' | 'leaf'
export type ActiveParticleKind = Exclude<ParticleKind, 'none'>

export type RobotMotionBones = {
  root: T.Group
  body: T.Bone
  head: T.Bone
  left: T.Bone
  right: T.Bone
}

export type RobotMotionState = {
  action: RobotActionId
  height: ActionHeight
  tool: ToolId
  particle: ParticleKind
  progress: number
  elapsed: number
}

export type MotionContext = {
  body: T.Bone
  head: T.Bone
  left: T.Bone
  right: T.Bone
  progress: number
  elapsed: number
  height: ActionHeight
}

export type MotionFn = (ctx: MotionContext) => void

export type RobotMotionController = {
  pose: (act?: RobotMotionState) => void
  hide: () => void
  dispose: () => void
}

// Right-hand grip offset relative to the right shoulder bone, aligned with figures/parts.ts hand().
const GRIP_X = 0.046
const GRIP_Y = -0.655
const GRIP_Z = 0.231

const HALF_PI = Math.PI / 2
const PARTICLE_COUNT = 6

function noPick(): void {}

function smoothstep(x: number, edge0: number, edge1: number): number {
  const u = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return u * u * (3 - 2 * u)
}

function envelope(progress: number): number {
  return smoothstep(progress, 0, 0.15) * (1 - smoothstep(progress, 0.85, 1))
}

// Place a cylinder centered at (x, y, z) along the local Z axis.
function cylZ(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  len: number,
  c: number,
  top = r,
): void {
  k.cyl(x, y - len / 2, z, r, len, c, top, 0, HALF_PI)
}

// Place a cylinder centered at (x, y, z) tilted around X by rx (top end points along Rx(rx)*(0,1,0)).
function cylX(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  len: number,
  c: number,
  top: number,
  rx: number,
): void {
  k.cyl(x, y - len / 2, z, r, len, c, top, 0, rx)
}

// --- 5 LEGO Handheld Tools (TOOL_BUILDERS) ---

function buildBroom(): Kit {
  const k = new Kit()
  const wood = 0xc58542
  const woodDark = 0x7d4c24
  const leather = 0x6b3c1c
  const tie = 0xe8b948

  // Long warm wooden shaft extending down to floor level during sweep.
  k.cyl(0, -1.12, 0, 0.056, 1.70, wood)
  // Top handle cap (wider by >0.02 dia to prevent coplanar overlap).
  k.cyl(0, 0.58, 0, 0.068, 0.065, woodDark)
  // Brown binding collar and shoulder block above bristles (stepped by >=0.02 to prevent Z-fighting).
  k.box(0, -1.19, 0, 0.24, 0.11, 0.16, woodDark)
  k.box(0, -1.28, 0, 0.42, 0.095, 0.185, leather)
  k.box(0, -1.245, 0, 0.46, 0.036, 0.21, tie)

  // Wide flat wheat-yellow bristle strips with staggered colors and depths (no Z-fighting).
  const strips: readonly [number, number, number, number, number, number][] = [
    [-0.195, -1.552, 0.104, 0.292, 0.14, 0xe8bc52],
    [-0.098, -1.566, 0.102, 0.306, 0.10, 0xd8a33a],
    [0.0, -1.57, 0.108, 0.31, 0.14, 0xf3d272],
    [0.098, -1.566, 0.102, 0.306, 0.10, 0xdca73e],
    [0.195, -1.552, 0.104, 0.292, 0.14, 0xeec45c],
  ]
  for (const [x, y, w, h, d, c] of strips) {
    const fan = x * 0.42
    k.box(x, y, 0, w, h, d, c, fan)
  }
  return k
}

function buildCloth(): Kit {
  const k = new Kit()
  const sky = 0x74d4ec
  const skyDeep = 0x5abbd9
  const skyLight = 0x9ce7f7
  const trim = 0xdaf7fc

  // Pinched cloth core inside the claw prongs.
  k.box(0, -0.055, 0.015, 0.21, 0.11, 0.16, skyDeep)
  // Plump layered folded square towel extending forward for clear silhouette.
  k.box(0, -0.015, 0.165, 0.34, 0.085, 0.27, sky, 0.04, 0.08, 0)
  k.box(0.01, -0.098, 0.185, 0.30, 0.075, 0.24, skyDeep, -0.03, 0.04, 0)
  k.box(-0.015, -0.175, 0.215, 0.26, 0.075, 0.21, skyLight, 0.07, -0.1, 0)
  // Raised hem stripe on top surface (+0.024 clear of rotated top layer).
  k.flat(0, 0.076, 0.215, 0.28, 0.024, 0.048, trim, 0.04, 0.08, 0)
  return k
}

function buildDuster(): Kit {
  const k = new Kit()
  const wood = 0xb87538
  const woodDark = 0x7a4820
  const brass = 0xf2be42
  const cream = 0xfff5d6
  const warmYellow = 0xffd24c
  const aqua = 0x67d3ce
  const coral = 0xffa852

  // Duster axis tilts 20 deg from +Z toward -Y so high arm lifts project upward and forward.
  const tilt = 0.35
  const dirY = -Math.sin(tilt)
  const dirZ = Math.cos(tilt)
  const shaftRx = HALF_PI + tilt

  const at = (t: number): [number, number] => [t * dirY, t * dirZ]

  // Short wooden handle + pommel + brass ferrule.
  const [hy, hz] = at(0.13)
  cylX(k, 0, hy, hz, 0.052, 0.62, wood, 0.052, shaftRx)
  const [py, pz] = at(-0.20)
  cylX(k, 0, py, pz, 0.064, 0.06, woodDark, 0.064, shaftRx)
  const [fy, fz] = at(0.47)
  cylX(k, 0, fy, fz, 0.068, 0.085, brass, 0.072, shaftRx)

  // Three staggered fluffy LEGO feather tiers (aqua -> warm yellow -> cream + coral tip).
  const tiers: readonly [number, number, number, number, number][] = [
    [0.60, 0.135, 0.14, 0.12, aqua],
    [0.75, 0.155, 0.15, 0.13, warmYellow],
    [0.90, 0.115, 0.135, 0.125, cream],
  ]
  for (let ti = 0; ti < tiers.length; ti++) {
    const [tDist, ringR, bw, bh, col] = tiers[ti]
    const [cy, cz] = at(tDist)
    const count = 4
    const phase = ti * 0.785
    for (let i = 0; i < count; i++) {
      const a = phase + (i * Math.PI * 2) / count
      const ox = Math.cos(a) * ringR
      const perp = Math.sin(a) * ringR
      // Local perpendicular vector to axis in YZ plane is (cos(tilt), sin(tilt)).
      const oy = cy + perp * dirZ
      const oz = cz - perp * dirY
      k.box(ox, oy - bh / 2, oz, bw, bh, bw, col, a * 0.35, tilt + 0.22 * Math.sin(a), 0.22 * Math.cos(a))
    }
  }
  // Core fluffy tuft at the very tip.
  const [ty, tz] = at(1.01)
  k.box(0, ty - 0.065, tz, 0.16, 0.13, 0.16, cream, 0.3, tilt, 0.4)
  const [cy2, cz2] = at(0.75)
  k.box(0, cy2 - 0.07, cz2, 0.15, 0.14, 0.15, coral, 0.15, tilt, 0.25)
  return k
}

function buildWateringCan(): Kit {
  const k = new Kit()
  const emerald = 0x26a65b
  const emeraldDark = 0x1b7a43
  const emeraldLight = 0x35c26f
  const waterHole = 0x14522d
  const brass = 0xf2be42
  const brassBright = 0xffe07d

  // Upright axis is tool-local +Z; forward pouring direction is tool-local -Y.
  // Rear handle gripped directly inside the claw at (0, 0, 0).
  k.box(0, -0.045, 0.0, 0.085, 0.09, 0.28, emeraldDark)
  k.box(0, -0.21, 0.11, 0.08, 0.18, 0.072, emeraldDark)
  k.box(0, -0.21, -0.11, 0.08, 0.18, 0.072, emeraldDark)

  // Emerald cylindrical tank centered forward of the handle.
  cylZ(k, 0, -0.36, 0.0, 0.205, 0.42, emerald, 0.19)
  // Base and top collar rims (wider by >=0.02 dia to prevent Z-fighting).
  cylZ(k, 0, -0.36, -0.222, 0.222, 0.046, emeraldDark)
  cylZ(k, 0, -0.36, 0.222, 0.216, 0.046, emeraldLight)
  cylZ(k, 0, -0.36, 0.257, 0.122, 0.024, waterHole)

  // Top carry arch connecting rear handle to front shoulder.
  k.box(0, -0.49, 0.295, 0.068, 0.36, 0.058, emeraldDark)
  k.box(0, -0.52, 0.23, 0.068, 0.068, 0.11, emeraldDark)

  // Slender forward-upward spout from (-0.52, -0.08) to (-0.94, +0.24).
  const spoutRx = Math.atan2(0.32, -0.42)
  cylX(k, 0, -0.73, 0.08, 0.066, 0.53, emerald, 0.042, spoutRx)

  // Brass sprinkler rose at the spout tip + bright perforated cap plate.
  cylX(k, 0, -0.975, 0.268, 0.046, 0.115, brass, 0.115, spoutRx)
  cylX(k, 0, -1.03, 0.31, 0.105, 0.026, brassBright, 0.105, spoutRx)
  return k
}

function buildShears(): Kit {
  const k = new Kit()
  const green = 0x2fb35a
  const greenDark = 0x1e8442
  const steelDark = 0x3b4856
  const brass = 0xf2be42
  const bladeLight = 0xd6dfe8
  const bladeMid = 0xb8c5d4
  const bladeTip = 0xebf1f7

  // Iconic dual green handles forming a true X through pivot (-0.08, -0.34).
  // Right handle passes directly through the claw at (0, 0, 0); companion handle mirrors to -X.
  k.box(-0.03, -0.35, 0, 0.082, 0.38, 0.082, green, -0.26)
  k.box(-0.13, -0.35, 0, 0.082, 0.38, 0.082, green, 0.26)
  // Textured dark-green grip cuffs (wider by 0.024 -> zero Z-fighting).
  k.box(0.0, -0.125, 0, 0.106, 0.17, 0.106, greenDark, -0.26)
  k.box(-0.16, -0.125, 0, 0.106, 0.17, 0.106, greenDark, 0.26)

  // Dark steel pivot bolster + brass rivet cap protruding cleanly on both Z sides.
  cylZ(k, -0.08, -0.34, 0, 0.074, 0.096, steelDark)
  cylZ(k, -0.08, -0.34, 0, 0.042, 0.128, brass)

  // Crossed silver-gray blades strictly separated along Z (+0.028 vs -0.028, thickness 0.034).
  k.box(-0.135, -0.81, 0.028, 0.092, 0.46, 0.034, bladeLight, -0.22)
  k.box(-0.202, -0.925, 0.028, 0.056, 0.11, 0.030, bladeTip, -0.24)

  k.box(-0.025, -0.81, -0.028, 0.092, 0.46, 0.034, bladeMid, 0.22)
  k.box(0.042, -0.925, -0.028, 0.056, 0.11, 0.030, bladeLight, 0.24)
  return k
}

export const TOOL_BUILDERS: Record<ActiveToolId, () => Kit> = {
  broom: buildBroom,
  cloth: buildCloth,
  duster: buildDuster,
  wateringCan: buildWateringCan,
  shears: buildShears,
}

// --- 8 Standing 6-Bone Actions (MOTION_REGISTRY) ---

type PoseDelta = {
  lean?: number
  turn?: number
  tilt?: number
  nod?: number
  look?: number
  headTilt?: number
  liftL?: number
  liftR?: number
  spreadL?: number
  spreadR?: number
  twistL?: number
  twistR?: number
}

function applyPose(ctx: MotionContext, pose: PoseDelta): void {
  const w = envelope(ctx.progress)
  if (w <= 0) return
  const { body, head, left, right } = ctx
  if (pose.lean) body.rotation.x += pose.lean * w
  if (pose.turn) body.rotation.y += pose.turn * w
  if (pose.tilt) body.rotation.z += pose.tilt * w
  if (pose.nod) head.rotation.x += pose.nod * w
  if (pose.look !== undefined) head.rotation.y += (pose.look - head.rotation.y) * w
  if (pose.headTilt) head.rotation.z += pose.headTilt * w
  if (pose.liftL) left.rotation.x -= pose.liftL * w
  if (pose.liftR) right.rotation.x -= pose.liftR * w
  if (pose.spreadL !== undefined) left.rotation.z += (-pose.spreadL - left.rotation.z) * w
  if (pose.spreadR !== undefined) right.rotation.z += (pose.spreadR - right.rotation.z) * w
  if (pose.twistL) left.rotation.y += pose.twistL * w
  if (pose.twistR) right.rotation.y += pose.twistR * w
}

function motionSweep(ctx: MotionContext): void {
  const phase = ctx.elapsed * 4.4
  const swing = Math.sin(phase)
  const absSwing = Math.abs(swing)
  applyPose(ctx, {
    lean: 0.22 + 0.03 * Math.abs(Math.cos(phase)),
    turn: 0.16 * swing,
    tilt: -0.05 * swing,
    nod: 0.26,
    look: 0.22 * swing,
    liftR: 0.82 + 0.09 * absSwing,
    spreadR: -0.18 + 0.28 * swing,
    twistR: 0.18 * swing,
    liftL: 1.04 + 0.08 * absSwing,
    spreadL: -0.26 - 0.22 * swing,
  })
}

function motionWipe(ctx: MotionContext): void {
  const theta = ctx.elapsed * 6.2
  const cx = Math.cos(theta)
  const sy = Math.sin(theta)
  const baseLean = ctx.height === 'low' ? 0.30 : ctx.height === 'high' ? 0.05 : 0.14
  const baseLiftR = ctx.height === 'low' ? 0.96 : ctx.height === 'high' ? 1.58 : 1.24
  const baseNod = ctx.height === 'low' ? 0.34 : ctx.height === 'high' ? -0.06 : 0.20
  applyPose(ctx, {
    lean: baseLean + 0.025 * sy,
    turn: -0.08 + 0.07 * cx,
    tilt: 0.04 * cx,
    nod: baseNod + 0.03 * sy,
    look: 0.10 + 0.10 * cx,
    liftR: baseLiftR + 0.16 * sy,
    spreadR: -0.06 + 0.24 * cx,
    twistR: 0.22 * cx,
    liftL: 0.26 - 0.06 * sy,
    spreadL: 0.22 + 0.05 * cx,
  })
}

function motionDust(ctx: MotionContext): void {
  const flick = Math.sin(ctx.elapsed * 7.2)
  const pan = Math.sin(ctx.elapsed * 1.9)
  const baseLiftR = ctx.height === 'high' ? 1.82 : ctx.height === 'low' ? 1.16 : 1.48
  const baseNod = ctx.height === 'high' ? -0.26 : ctx.height === 'low' ? 0.16 : -0.04
  const baseLean = ctx.height === 'high' ? -0.03 : ctx.height === 'low' ? 0.12 : 0.04
  applyPose(ctx, {
    lean: baseLean,
    turn: 0.14 * pan,
    tilt: -0.04 * pan,
    nod: baseNod + 0.05 * flick,
    look: 0.12 + 0.18 * pan,
    liftR: baseLiftR + 0.20 * flick,
    spreadR: 0.08 + 0.20 * pan + 0.07 * Math.cos(ctx.elapsed * 7.2),
    twistR: 0.26 * flick,
    liftL: 0.24,
    spreadL: 0.18,
  })
}

function motionWater(ctx: MotionContext): void {
  // Periodic gentle pouring tilts (~1.85s per pour, 2-3 times per interaction).
  const pour = Math.pow(0.5 - 0.5 * Math.cos(ctx.elapsed * 3.4), 1.4)
  const sway = Math.sin(ctx.elapsed * 1.5)
  const baseLean = ctx.height === 'low' ? 0.20 : ctx.height === 'high' ? 0.05 : 0.12
  const baseLiftR = ctx.height === 'low' ? 1.18 : ctx.height === 'high' ? 1.48 : 1.32
  const baseNod = ctx.height === 'low' ? 0.30 : ctx.height === 'high' ? 0.06 : 0.20
  applyPose(ctx, {
    lean: baseLean + 0.06 * pour,
    turn: -0.10 + 0.06 * sway,
    tilt: -0.04 * pour,
    nod: baseNod + 0.06 * pour,
    look: 0.12 + 0.08 * sway,
    liftR: baseLiftR - 0.36 * pour,
    spreadR: -0.06 + 0.08 * sway,
    twistR: -0.10 * pour,
    liftL: 0.32,
    spreadL: 0.24,
  })
}

function motionTrim(ctx: MotionContext): void {
  // Crisp double-snip cadence with brief repositioning pauses.
  const cycle = (ctx.elapsed * 1.15) % 1
  const s1 = Math.sin(Math.min(1, Math.max(0, (cycle - 0.10) / 0.22)) * Math.PI)
  const s2 = Math.sin(Math.min(1, Math.max(0, (cycle - 0.42) / 0.22)) * Math.PI)
  const snip = Math.max(s1, s2)
  const aim = Math.sin(ctx.elapsed * 1.6)
  const baseLean = ctx.height === 'low' ? 0.22 : ctx.height === 'high' ? 0.04 : 0.12
  const baseLift = ctx.height === 'low' ? 1.06 : ctx.height === 'high' ? 1.54 : 1.28
  const baseNod = ctx.height === 'low' ? 0.24 : ctx.height === 'high' ? -0.08 : 0.12
  applyPose(ctx, {
    lean: baseLean + 0.03 * snip,
    turn: 0.10 * aim,
    tilt: 0.03 * aim,
    nod: baseNod + 0.04 * snip,
    look: 0.14 * aim,
    headTilt: 0.11 + 0.04 * aim,
    liftR: baseLift + 0.07 * aim + 0.11 * snip,
    spreadR: -0.10 + 0.12 * aim - 0.08 * snip,
    twistR: 0.14 * snip,
    liftL: baseLift - 0.06 + 0.06 * aim + 0.10 * snip,
    spreadL: -0.12 - 0.10 * aim - 0.08 * snip,
  })
}

function motionTidy(ctx: MotionContext): void {
  const phase = ctx.elapsed * 4.8
  const s = Math.sin(phase)
  const patR = Math.max(0, s)
  const patL = Math.max(0, -s)
  const baseLean = ctx.height === 'low' ? 0.28 : ctx.height === 'high' ? 0.08 : 0.18
  const baseLift = ctx.height === 'low' ? 0.94 : ctx.height === 'high' ? 1.44 : 1.14
  const baseNod = ctx.height === 'low' ? 0.28 : ctx.height === 'high' ? 0.02 : 0.20
  applyPose(ctx, {
    lean: baseLean + 0.04 * Math.abs(s),
    turn: 0.08 * s,
    nod: baseNod + 0.03 * Math.abs(s),
    look: 0.10 * s,
    liftR: baseLift + 0.22 * patR,
    spreadR: -0.04 + 0.10 * patR,
    liftL: baseLift + 0.22 * patL,
    spreadL: -0.04 + 0.10 * patL,
  })
}

function motionTinker(ctx: MotionContext): void {
  const tap = ctx.elapsed * 7.8
  const groove = Math.sin(ctx.elapsed * 2.6)
  const pulse = Math.sin(ctx.elapsed * 5.2)
  const drift = Math.cos(ctx.elapsed * 3.1)
  const baseLean = ctx.height === 'low' ? 0.18 : ctx.height === 'high' ? 0.03 : 0.10
  const baseLift = ctx.height === 'low' ? 1.04 : ctx.height === 'high' ? 1.50 : 1.24
  const baseNod = ctx.height === 'low' ? 0.24 : ctx.height === 'high' ? -0.04 : 0.16
  applyPose(ctx, {
    lean: baseLean + 0.02 * pulse,
    turn: 0.08 * groove,
    tilt: 0.045 * groove,
    nod: baseNod + 0.04 * pulse,
    look: 0.12 * groove,
    liftL: baseLift + 0.13 * Math.sin(tap),
    liftR: baseLift + 0.13 * Math.sin(tap + 2.1),
    spreadL: -0.08 + 0.07 * drift,
    spreadR: -0.08 - 0.07 * drift,
  })
}

function motionInspect(ctx: MotionContext): void {
  const scan = Math.sin(ctx.elapsed * 1.45)
  const gentleNod = Math.sin(ctx.elapsed * 2.9) * 0.06
  const gesture =
    smoothstep(ctx.progress, 0.30, 0.45) * (1 - smoothstep(ctx.progress, 0.62, 0.78))
  const baseNod = ctx.height === 'high' ? -0.22 : ctx.height === 'low' ? 0.16 : -0.04
  applyPose(ctx, {
    lean: -0.02 + 0.03 * gesture,
    turn: 0.09 * scan,
    tilt: 0.02 * scan,
    nod: baseNod + gentleNod,
    look: 0.32 * scan,
    headTilt: 0.04 * scan,
    liftR: 0.18 + 0.88 * gesture,
    spreadR: 0.06 + 0.10 * gesture,
    liftL: 0.14,
    spreadL: 0.06,
  })
}

function motionBow(ctx: MotionContext): void {
  // Polite welcoming bow: smooth forward dip, calm hold, graceful rise.
  const arc = 0.85 + 0.15 * Math.sin(ctx.progress * Math.PI)
  const breath = Math.sin(ctx.elapsed * 2.4)
  applyPose(ctx, {
    lean: 0.54 * arc + 0.015 * breath,
    turn: 0,
    tilt: 0,
    nod: 0.22 * arc + 0.02 * breath,
    look: 0,
    headTilt: 0,
    liftL: 0.24 * arc,
    liftR: 0.24 * arc,
    spreadL: -0.08,
    spreadR: -0.08,
  })
}

function motionChat(ctx: MotionContext): void {
  // Friendly conversational posture: attentive head tilt, rhythmic nods, and cheerful wave.
  const t = ctx.elapsed
  const waveCycle = (t * 0.45) % 1
  const wave =
    smoothstep(waveCycle, 0.06, 0.20) * (1 - smoothstep(waveCycle, 0.46, 0.64))
  const nodWave = Math.max(0, Math.sin(t * 3.1))
  const sway = Math.sin(t * 1.6)
  applyPose(ctx, {
    lean: 0.04 + 0.02 * nodWave,
    turn: 0.08 * sway,
    tilt: 0.025 * sway,
    nod: 0.05 + 0.12 * nodWave,
    look: 0.09 * Math.sin(t * 1.15),
    headTilt: 0.10 * Math.sin(t * 1.5),
    liftR: 0.34 + 1.32 * wave + 0.16 * Math.max(0, Math.sin(t * 2.7)),
    spreadR: 0.14 + 0.24 * Math.sin(t * 7.6) * wave,
    twistR: 0.12 * wave,
    liftL: 0.26 + 0.24 * Math.max(0, Math.sin(t * 2.3 + 1.4)),
    spreadL: 0.12 + 0.06 * sway,
  })
}

export const MOTION_REGISTRY: Record<RobotActionId, MotionFn> = {
  sweep: motionSweep,
  wipe: motionWipe,
  dust: motionDust,
  water: motionWater,
  trim: motionTrim,
  tidy: motionTidy,
  tinker: motionTinker,
  inspect: motionInspect,
  bow: motionBow,
  chat: motionChat,
}

// --- 3 Lightweight Voxel Particle Pools (zero runtime GC) ---

const PARTICLE_COLORS: Record<ActiveParticleKind, number> = {
  dust: 0xe6dfd3,
  water: 0x76d1ff,
  leaf: 0x59c94e,
}

// Deterministic per-slot spread seeds (6 slots per pool).
const SLOT_SEEDS: readonly { phase: number; dx: number; dz: number; spin: number }[] = [
  { phase: 0.00, dx: -0.24, dz: 0.18, spin: 0.8 },
  { phase: 0.17, dx: 0.22, dz: 0.26, spin: -1.1 },
  { phase: 0.33, dx: -0.10, dz: 0.34, spin: 1.4 },
  { phase: 0.50, dx: 0.28, dz: 0.12, spin: -0.9 },
  { phase: 0.67, dx: -0.26, dz: 0.28, spin: 1.2 },
  { phase: 0.83, dx: 0.12, dz: 0.36, spin: -1.3 },
]

// Watering can brass sprinkler cap outer surface center & outward normal in tool-local space.
// buildWateringCan() places the brassBright cap at (0, -1.03, 0.31), thickness 0.026, tilted
// by spoutRx = atan2(0.32, -0.42), so (0, -1.055, 0.328) sits ~0.018 clear of the outer face.
const SPOUT_TIP_LOCAL = new T.Vector3(0, -1.055, 0.328)
const SPOUT_DIR_LOCAL = new T.Vector3(0, -0.795, 0.606).normalize()
const SPOUT_U_LOCAL = new T.Vector3(1, 0, 0)
const SPOUT_FALLBACK_UP = new T.Vector3(0, 1, 0)
const UNIT_Y = new T.Vector3(0, 1, 0)

// 6 deterministic nozzle-hole offsets across the brass sprinkler rose disk (radius ~0.042..0.062)
// paired with outward fan-spread coefficients (~0.15).
const WATER_NOZZLE_HOLES: readonly { u: number; v: number; su: number; sv: number }[] = [
  { u: 0.056, v: 0.014, su: 0.145, sv: 0.036 },
  { u: -0.039, v: 0.040, su: -0.105, sv: 0.108 },
  { u: -0.016, v: -0.058, su: -0.040, sv: -0.145 },
  { u: 0.011, v: 0.040, su: 0.038, sv: 0.135 },
  { u: -0.060, v: -0.016, su: -0.148, sv: -0.040 },
  { u: 0.032, v: -0.032, su: 0.102, sv: -0.102 },
]

function createParticleMaterial(color: number, propMaterial?: T.Material): T.Material {
  if (propMaterial instanceof T.MeshStandardMaterial && !propMaterial.vertexColors) {
    const cloned = propMaterial.clone()
    cloned.color.setHex(color)
    cloned.roughness = 0.45
    cloned.metalness = 0.02
    // clone() copies neither of these, so the particles would lose the room light.
    cloned.onBeforeCompile = propMaterial.onBeforeCompile
    cloned.customProgramCacheKey = propMaterial.customProgramCacheKey
    return cloned
  }
  return new T.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.02 })
}

export function createRobotMotion(
  bones: RobotMotionBones,
  propMaterial?: T.Material,
): RobotMotionController {
  const toolCache = new Map<ActiveToolId, T.Group>()
  let activeToolId: ActiveToolId | null = null
  let activeToolGroup: T.Group | null = null

  // Pre-allocated scratch math objects for spout-to-root transform (zero runtime GC).
  const invRootMat = new T.Matrix4()
  const toolToRootMat = new T.Matrix4()
  const normalMat = new T.Matrix3()
  const spoutTipVec = new T.Vector3()
  const spoutDirVec = new T.Vector3()
  const uAxis = new T.Vector3()
  const vAxis = new T.Vector3()
  const velVec = new T.Vector3()

  // Fixed voxel particle pools mounted in robot root-local space.
  const particleRoot = new T.Group()
  particleRoot.name = 'robot-motion-particles'
  bones.root.add(particleRoot)

  const particleGeo = new T.BoxGeometry(1, 1, 1)
  const particleMaterials: Record<ActiveParticleKind, T.Material> = {
    dust: createParticleMaterial(PARTICLE_COLORS.dust, propMaterial),
    water: createParticleMaterial(PARTICLE_COLORS.water, propMaterial),
    leaf: createParticleMaterial(PARTICLE_COLORS.leaf, propMaterial),
  }

  const pools: Record<ActiveParticleKind, T.Mesh[]> = {
    dust: [],
    water: [],
    leaf: [],
  }
  const poolKinds: readonly ActiveParticleKind[] = ['dust', 'water', 'leaf']
  for (const kind of poolKinds) {
    const mat = particleMaterials[kind]
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const m = new T.Mesh(particleGeo, mat)
      m.castShadow = false
      m.receiveShadow = false
      m.raycast = noPick
      m.visible = false
      particleRoot.add(m)
      pools[kind].push(m)
    }
  }
  let activeParticle: ParticleKind = 'none'

  function getOrBuildTool(id: ActiveToolId): T.Group {
    let group = toolCache.get(id)
    if (group) return group
    group = TOOL_BUILDERS[id]().build(false)
    group.name = `robot-tool-${id}`
    group.position.set(GRIP_X, GRIP_Y, GRIP_Z)
    for (const child of group.children) {
      if (child instanceof T.InstancedMesh) {
        if (propMaterial) child.material = propMaterial
        child.castShadow = false
        child.receiveShadow = true
        child.raycast = noPick
      } else {
        child.raycast = noPick
      }
    }
    group.visible = false
    bones.right.add(group)
    toolCache.set(id, group)
    return group
  }

  function hideTool(): void {
    if (activeToolGroup) {
      activeToolGroup.visible = false
      activeToolGroup = null
      activeToolId = null
    }
  }

  function hideParticles(): void {
    if (activeParticle === 'none') return
    const list = pools[activeParticle]
    for (let i = 0; i < list.length; i++) list[i].visible = false
    activeParticle = 'none'
  }

  function updateParticles(act: RobotMotionState): void {
    const kind = act.particle
    if (kind === 'none' || act.progress < 0.15 || act.progress > 0.85) {
      hideParticles()
      return
    }
    if (activeParticle !== 'none' && activeParticle !== kind) {
      hideParticles()
    }
    activeParticle = kind

    const edgeFade =
      smoothstep(act.progress, 0.15, 0.22) * (1 - smoothstep(act.progress, 0.78, 0.85))
    const list = pools[kind]
    const t = act.elapsed

    if (kind === 'dust') {
      const isSweep = act.action === 'sweep'
      const isDust = act.action === 'dust'
      const baseX = isSweep ? 0.32 * Math.sin(t * 4.4) : 0.26
      const baseY = isSweep
        ? 0.14
        : isDust
          ? act.height === 'high'
            ? 2.55
            : act.height === 'mid'
              ? 1.85
              : 1.15
          : act.height === 'high'
            ? 2.10
            : act.height === 'mid'
              ? 1.35
              : 0.72
      const baseZ = isSweep ? 1.02 : 0.92

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const seed = SLOT_SEEDS[i]
        const u = (t * 0.95 + seed.phase) % 1
        const life = smoothstep(u, 0, 0.18) * (1 - smoothstep(u, 0.35, 1)) * edgeFade
        const mesh = list[i]
        if (life <= 0.01) {
          mesh.visible = false
          continue
        }
        const s = 0.08 * life
        mesh.visible = true
        mesh.position.set(
          baseX + seed.dx * (0.4 + u * 1.1),
          Math.max(0.05, baseY + (isDust ? -0.24 * u : 0.28 * u) + 0.05 * Math.sin(u * 6 + i)),
          baseZ + seed.dz * u,
        )
        mesh.rotation.set(u * 2.4 * seed.spin, u * 3.0, 0)
        mesh.scale.set(s, s, s)
      }
      return
    }

    if (kind === 'water') {
      let hasSpout = false
      if (
        activeToolGroup &&
        activeToolGroup.visible &&
        activeToolId === 'wateringCan' &&
        activeToolGroup.scale.x > 1e-4
      ) {
        bones.root.updateMatrixWorld(true)
        if (Math.abs(bones.root.matrixWorld.determinant()) > 1e-8) {
          invRootMat.copy(bones.root.matrixWorld).invert()
          toolToRootMat.multiplyMatrices(invRootMat, activeToolGroup.matrixWorld)
          spoutTipVec.copy(SPOUT_TIP_LOCAL).applyMatrix4(toolToRootMat)
          normalMat.getNormalMatrix(toolToRootMat)
          spoutDirVec.copy(SPOUT_DIR_LOCAL).applyMatrix3(normalMat).normalize()

          // Build an orthonormal disk basis (uAxis, vAxis) on the brass rose face.
          uAxis.copy(SPOUT_U_LOCAL).transformDirection(toolToRootMat)
          vAxis.crossVectors(spoutDirVec, uAxis)
          if (vAxis.lengthSq() < 1e-6) {
            vAxis.crossVectors(spoutDirVec, SPOUT_FALLBACK_UP)
          }
          vAxis.normalize()
          uAxis.crossVectors(vAxis, spoutDirVec).normalize()
          hasSpout = true
        }
      }

      if (!hasSpout) {
        spoutTipVec.set(
          0.44 + 0.06 * Math.sin(t * 1.5),
          act.height === 'high' ? 1.82 : act.height === 'mid' ? 1.46 : 1.16,
          1.55,
        )
        spoutDirVec.set(0, -0.18, 0.984).normalize()
        uAxis.set(1, 0, 0)
        vAxis.crossVectors(spoutDirVec, uAxis).normalize()
      }

      const speed = 0.78
      const gravity = 1.15
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const seed = SLOT_SEEDS[i]
        const hole = WATER_NOZZLE_HOLES[i]
        const u = (t * 1.45 + seed.phase) % 1
        const life = smoothstep(u, 0, 0.12) * (1 - smoothstep(u, 0.65, 1)) * edgeFade
        const mesh = list[i]
        if (life <= 0.01) {
          mesh.visible = false
          continue
        }

        const ox = spoutTipVec.x + uAxis.x * hole.u + vAxis.x * hole.v
        const oy = spoutTipVec.y + uAxis.y * hole.u + vAxis.y * hole.v
        const oz = spoutTipVec.z + uAxis.z * hole.u + vAxis.z * hole.v

        const vx = (spoutDirVec.x + uAxis.x * hole.su + vAxis.x * hole.sv) * speed
        const vy = (spoutDirVec.y + uAxis.y * hole.su + vAxis.y * hole.sv) * speed
        const vz = (spoutDirVec.z + uAxis.z * hole.su + vAxis.z * hole.sv) * speed

        const s = life
        mesh.visible = true
        mesh.position.set(
          ox + vx * u,
          Math.max(0.04, oy + vy * u - gravity * u * u),
          oz + vz * u,
        )

        velVec.set(vx, vy - 2 * gravity * u, vz)
        if (velVec.lengthSq() > 1e-6) {
          velVec.normalize()
          mesh.quaternion.setFromUnitVectors(UNIT_Y, velVec)
        }
        mesh.scale.set(0.052 * s, 0.092 * s, 0.052 * s)
      }
      return
    }

    // kind === 'leaf'
    const baseX = 0.34
    const baseY = act.height === 'high' ? 2.08 : act.height === 'mid' ? 1.46 : 0.98
    const baseZ = 1.10

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const seed = SLOT_SEEDS[i]
      const u = (t * 1.05 + seed.phase) % 1
      const life = smoothstep(u, 0, 0.14) * (1 - smoothstep(u, 0.65, 1)) * edgeFade
      const mesh = list[i]
      if (life <= 0.01) {
        mesh.visible = false
        continue
      }
      const s = life
      mesh.visible = true
      mesh.position.set(
        baseX + seed.dx * 1.15 * u + 0.12 * Math.sin(u * 8.5 + i),
        Math.max(0.04, baseY + 0.18 * u - 0.88 * u * u),
        baseZ + seed.dz * 0.95 * u,
      )
      mesh.rotation.set(u * 4.8 * seed.spin, u * 3.9, u * 5.6)
      mesh.scale.set(0.105 * s, 0.046 * s, 0.08 * s)
    }
  }

  function hide(): void {
    hideTool()
    hideParticles()
  }

  function pose(act?: RobotMotionState): void {
    if (!act) {
      hide()
      return
    }
    const w = envelope(act.progress)
    if (w <= 0) {
      hide()
      return
    }

    MOTION_REGISTRY[act.action]({
      body: bones.body,
      head: bones.head,
      left: bones.left,
      right: bones.right,
      progress: act.progress,
      elapsed: act.elapsed,
      height: act.height,
    })

    const toolScale =
      smoothstep(act.progress, 0.04, 0.14) * (1 - smoothstep(act.progress, 0.86, 0.96))
    if (act.tool === 'none' || toolScale <= 0) {
      hideTool()
    } else {
      if (activeToolId !== act.tool) {
        hideTool()
        activeToolId = act.tool
        activeToolGroup = getOrBuildTool(act.tool)
      }
      if (activeToolGroup) {
        activeToolGroup.visible = true
        activeToolGroup.scale.setScalar(toolScale)
      }
    }

    updateParticles(act)
  }

  function dispose(): void {
    hide()
    for (const group of toolCache.values()) {
      release(group)
    }
    toolCache.clear()
    particleRoot.removeFromParent()
    particleRoot.clear()
    particleGeo.dispose()
    for (const kind of poolKinds) {
      particleMaterials[kind].dispose()
    }
  }

  return { pose, hide, dispose }
}
