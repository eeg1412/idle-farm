import * as T from 'three'
import { Kit, release } from '../bricks'
import { seatedKneeY } from '../figures/manor-owner'
import { handLift } from '../figures/parts'
import type { FurniturePlay, PartPose } from './furniture'
import { DINING } from './kitchen-spots'
import { fadeClone } from './materials'
import type { MealSet } from './meal-props'
import { createRobotMotion, type RobotMotionController, type RobotMotionState } from './robot-motion'
import { TV_PROGRAMS } from './tv-programs'

export type UsePoint = { readonly x: number; readonly z: number }

export type UseSlot = {
  // Owner origin in furniture-local coordinates, and its world height.
  readonly x: number
  readonly z: number
  readonly y: number
  // Furniture-local facing: 0 is +Z, PI / 2 is +X.
  readonly yaw: number
  // Approach points in order of preference. Each one's cell must be walkable.
  readonly from: readonly UsePoint[]
  // Feet or seat on the floor: keeps the contact shadow and occupies cells.
  readonly grounded: boolean
}

export type UseSpec = {
  readonly seated: boolean
  readonly entry: 'walk' | 'fade'
  // Running speed on the spot.
  readonly gait?: number
  readonly minSec: number
  readonly maxSec: number
  readonly slots: readonly UseSlot[]
  // Someone alone takes one of the first so many slots. All of them if left out.
  readonly soloSlots?: number
}

// Two people on the same piece of furniture.
export type PairSpec = {
  // Slots of role 0 and role 1, in order of preference.
  readonly slots: readonly (readonly [number, number])[]
  readonly minSec: number
  readonly maxSec: number
}

export type UseBones = {
  // Actor group, scaled by 0.90.
  readonly root: T.Group
  readonly hips: T.Bone
  readonly body: T.Bone
  readonly head: T.Bone
  readonly left: T.Bone
  readonly right: T.Bone
  readonly legL: T.Bone
  readonly legR: T.Bone
  readonly shinL: T.Bone
  readonly shinR: T.Bone
}

export type UseFrame = {
  readonly elapsed: number
  readonly duration: number
  // Distance run so far when the spec has a gait.
  readonly distance: number
  readonly timeSec: number
}

// A television or record player running for the owner on the sofa.
export type UseCompanion = {
  readonly id: string
  readonly play: FurniturePlay
  // Centre of the piece and its rotation, in world coordinates.
  readonly wx: number
  readonly wz: number
  readonly yaw: number
}

export type UseSetting = {
  // The owner at the use spot, in world coordinates.
  readonly wx: number
  readonly wz: number
  readonly yaw: number
  // 0..1, picks the programme and the order of the reactions.
  readonly pick: number
  readonly companion: UseCompanion | null
  // Laid in front of the seat. The furniture is then a dining table.
  readonly meal: MealSet | null
  // Someone else uses the furniture at the same time, with the same elapsed time, duration and pick.
  // With `talk` the two only sit and talk, on a sofa or at a dining table.
  readonly pair: { readonly role: 0 | 1; readonly mateSlot: number; readonly talk: boolean } | null
}

export type OwnerUseStage = {
  // Call after building or re-dressing the figure. Releases the previous attachments first.
  attach(bones: UseBones): void
  begin(id: string, slot: number, play: FurniturePlay, setting: UseSetting): void
  // 0 leaves the seat at rest, 1 has it at the use spot. True when a seat that casts a shadow has moved.
  settle(amount: number): boolean
  // Call after the base pose has been set.
  pose(frame: UseFrame): void
  // Carries on without the companion. `mounted` is false when its model is gone.
  dropCompanion(mounted: boolean): void
  // Puts props, effects, tableware and furniture parts away. Safe to repeat.
  end(): void
  dispose(): void
}

const { PI, sin, cos, abs, min, max, floor, round, hypot, atan2, acos, sign } = Math
const TAU = PI * 2
const HALF_PI = PI / 2

const OWNER_SCALE = 0.9
const INV = 1 / OWNER_SCALE
const HIP_HEIGHT = 0.892
const CELL = 2

// =============================================================================
// Use spots
// =============================================================================

const at = (x: number, z: number): UsePoint => ({ x, z })
// Owner origin height that puts the seated hips on a seat of the given height.
const onSeat = (top: number): number => top - 0.546

const spot = (
  x: number,
  z: number,
  y: number,
  yaw: number,
  grounded: boolean,
  ...from: UsePoint[]
): UseSlot => ({ x, z, y, yaw, from, grounded })

const seated = (minSec: number, maxSec: number, ...slots: UseSlot[]): UseSpec => ({
  seated: true, entry: 'fade', minSec, maxSec, slots,
})
const standing = (minSec: number, maxSec: number, ...slots: UseSlot[]): UseSpec => ({
  seated: false, entry: 'walk', minSec, maxSec, slots,
})

const TREADMILL_GAIT = 2.6
const boardSeat = onSeat(1.04)
// Axle height of the running wheel, and the radius of its planks on the inside.
const WHEEL_Y = 1.98
const WHEEL_R = 1.74

// Legs are too short to bend over a sofa's front edge. They lie stretched out with the back against the
// cushions, so every hip sits 0.30-0.35 ahead of whatever is behind it.
const sofa = (...slots: UseSlot[]): UseSpec => seated(12, 20, ...slots)
const SOFA_FRONT_2 = [at(-1, CELL), at(1, CELL), at(-3, 0), at(3, 0)]
const SOFA_FRONT_3 = [at(0, CELL), at(-2, CELL), at(2, CELL), at(-4, 0), at(4, 0)]

// Furniture used exactly like another piece, with the same seats, controls and moving parts in the same places.
const SAME_USE: Readonly<Record<string, string>> = Object.freeze({
  hmCatPiano: 'hmUprightPiano',
  hmDogGuitar: 'hmGuitarAmp',
  hmHamsterPottery: 'hmPotteryWheel',
  hmSheepEasel: 'hmArtEasel',
  hmRabbitGrand: 'hmGrandPiano',
  hmPeachPiano: 'hmUprightPiano',
  hmLemonEasel: 'hmArtEasel',
  hmMelonPottery: 'hmPotteryWheel',
  hgCatScreen: 'hgProjectorScreen',
  hgDogArcade: 'hgRetroArcade',
  hgHamsterBar: 'hgMiniBar',
  hgSheepBoard: 'hgBoardGameTable',
  hgRabbitArcade: 'hgRetroArcade',
  hgPeachArcade: 'hgRetroArcade',
  hgLemonBar: 'hgMiniBar',
  hgMelonPool: 'hgPoolTable',
  hcCatTreadmill: 'hcTreadmill',
  hcDogDumbbell: 'hcDumbbellRack',
  hcRabbitGarden: 'hcSucculentStand',
  hcPeachBike: 'hcSpinBike',
  hcLemonSewing: 'hcSewingBench',
  hcMelonTreadmill: 'hcTreadmill',
  lsCatSofa: 'lsCreamLoveseat',
  lsDogSofa: 'lsCreamLoveseat',
  lsSheepSofa: 'lsCaramelLeather',
  lsHamsterChair: 'lsRabbitChair',
  lsPeachChair: 'lsRabbitChair',
  lsLemonSofa: 'lsCreamLoveseat',
  lsMelonSofa: 'lsCaramelLeather',
  ltCatTv: 'ltMinimalTv',
  ltRabbitVinyl: 'ltVinylConsole',
  ltLemonVinyl: 'ltVinylConsole',
  ltMelonTv: 'ltMinimalTv',
  // Dining tables only share the pairs that talk. Their seats come from DINING.
  kdCatTable: 'kdOakFour',
  kdDogTable: 'kdOakFour',
  kdHamsterTable: 'kdRoundCafe',
  kdSheepTable: 'kdOakFour',
  kdRabbitTable: 'kdOakFour',
  kdPeachTable: 'kdFrenchWhite',
  kdLemonTable: 'kdRoundCafe',
  kdMelonTable: 'kdLongFarm',
})

// Adds the pieces above to a table wherever it lists the piece they are used like.
function withSameUse<V>(table: Readonly<Record<string, V>>): Readonly<Record<string, V>> {
  const all: Record<string, V> = { ...table }
  for (const [id, like] of Object.entries(SAME_USE)) if (Object.hasOwn(table, like)) all[id] = table[like]
  return Object.freeze(all)
}

const SPECS: Readonly<Record<string, UseSpec>> = withSameUse<UseSpec>({
  hmUprightPiano: seated(10, 14, spot(0, 0.76, onSeat(1.0), PI, false, at(-1, CELL), at(1, CELL), at(3, 0), at(-3, 0))),
  hmGrandPiano: seated(11, 15, spot(-0.22, 1.58, onSeat(1.0), PI, false, at(0, 3), at(-2, 3), at(2, 3), at(-4, 1), at(4, 1))),
  hmArtEasel: standing(12, 16, spot(-0.18, 1.36, 0, PI, true, at(0, CELL))),
  hmGuitarAmp: standing(11, 15, spot(0, 1.6, 0, 0, true, at(0, CELL))),
  hmPotteryWheel: seated(11, 15, spot(-0.17, 0.84, onSeat(0.98), PI, false, at(0, CELL), at(-CELL, 0), at(CELL, 0))),
  hgRetroArcade: standing(10, 15, spot(0, 1.3, 0, PI, true, at(0, CELL))),
  // The cue runs beside the head, so the owner stands 0.44 to one side of the shot line.
  hgPoolTable: standing(
    14, 16,
    spot(-3.45, -0.36, 0, HALF_PI, true, at(-4, -1)),
    spot(-1.78, 2.4, 0, PI, true, at(-2, 3)),
    spot(-1.78, -2.4, 0, 0, true, at(-2, -3)),
  ),
  hgBoardGameTable: seated(
    13, 16,
    spot(0, 1.73, boardSeat, PI, false, at(-1, 3), at(1, 3), at(-3, 1), at(3, 1)),
    spot(0, -1.73, boardSeat, 0, false, at(1, -3), at(-1, -3), at(3, -1), at(-3, -1)),
    spot(1.73, 0, boardSeat, -HALF_PI, false, at(3, 1), at(3, -1), at(1, 3), at(1, -3)),
    spot(-1.73, 0, boardSeat, HALF_PI, false, at(-3, -1), at(-3, 1), at(-1, -3), at(-1, 3)),
  ),
  hgProjectorScreen: seated(
    11, 16,
    spot(0, 2, onSeat(0), PI, true, at(-1, CELL), at(1, CELL)),
    spot(-1, 2, onSeat(0), PI, true, at(-1, CELL)),
    spot(1, 2, onSeat(0), PI, true, at(1, CELL)),
  ),
  hgMiniBar: seated(
    11, 15,
    spot(-0.92, 0.9, onSeat(1.22), PI, false, at(-1, CELL), at(1, CELL), at(-3, 0)),
    spot(0.92, 0.9, onSeat(1.22), PI, false, at(1, CELL), at(-1, CELL), at(3, 0)),
  ),
  hcTreadmill: {
    seated: false, entry: 'fade' as const, gait: TREADMILL_GAIT, minSec: 10, maxSec: 15,
    slots: [spot(-0.55, 0, 0.48, HALF_PI, false, at(-3, 0), at(-1, CELL), at(-1, -CELL), at(1, CELL), at(1, -CELL))],
  },
  hcSpinBike: seated(10, 15, spot(-0.4, 0, onSeat(1.38), HALF_PI, false, at(0, CELL), at(0, -CELL), at(-CELL, 0))),
  hcDumbbellRack: standing(12, 15, spot(-0.46, 1.6, 0, 0, true, at(-1, CELL))),
  hcSewingBench: seated(12, 16, spot(-0.3, 0.81, onSeat(1.02), PI, false, at(-1, CELL), at(1, CELL), at(-3, 0), at(3, 0))),
  hcSucculentStand: standing(
    8, 10,
    spot(0, 1.95, 0, PI, true, at(0, CELL)),
    spot(1.95, 0, 0, -HALF_PI, true, at(CELL, 0)),
    spot(0, -1.95, 0, 0, true, at(0, -CELL)),
    spot(-1.95, 0, 0, HALF_PI, true, at(-CELL, 0)),
  ),
  // Inside the wheel, on its lowest plank.
  hcHamsterWheel: {
    seated: false, entry: 'fade', gait: TREADMILL_GAIT, minSec: 10, maxSec: 15,
    slots: [spot(
      0, 0, WHEEL_Y - WHEEL_R, HALF_PI, false,
      at(1, 3), at(-1, 3), at(3, 1), at(3, -1), at(-3, 1), at(-3, -1), at(1, -3), at(-1, -3),
    )],
  },
  hcSheepLoom: seated(12, 16, spot(0, 0.84, onSeat(1.02), PI, false, at(-1, CELL), at(1, CELL), at(-3, 0), at(3, 0))),
  // Between the two pillows. A couple sits further apart, each in front of a pillow.
  lsCreamLoveseat: {
    ...sofa(
      spot(-0.3, 0.16, onSeat(1.02), 0, false, ...SOFA_FRONT_2),
      spot(0.3, 0.16, onSeat(1.02), 0, false, at(1, CELL), at(-1, CELL), at(3, 0), at(-3, 0)),
      spot(-0.7, 0.3, onSeat(1.02), 0, false, at(-1, CELL), at(-3, 0), at(1, CELL)),
      spot(0.7, 0.3, onSeat(1.02), 0, false, at(1, CELL), at(3, 0), at(-1, CELL)),
    ),
    soloSlots: 2,
  },
  lsCaramelLeather: sofa(
    spot(0, 0.06, onSeat(1.04), 0, false, ...SOFA_FRONT_3),
    spot(-1.12, 0.06, onSeat(1.04), 0, false, at(-2, CELL), at(0, CELL), at(-4, 0), at(2, CELL)),
    spot(1.12, 0.06, onSeat(1.04), 0, false, at(2, CELL), at(0, CELL), at(4, 0), at(-2, CELL)),
  ),
  // Two on the long side between the pillows, one on the chaise leaning on its pillows.
  lsSageSectional: sofa(
    spot(-0.8, -0.76, onSeat(1.04), 0, false, at(-2, 3), at(0, 3), at(-4, 1), at(-4, -1), at(2, 3)),
    spot(0.22, -0.76, onSeat(1.04), 0, false, at(0, 3), at(-2, 3), at(2, 3), at(-4, 1), at(4, 1)),
    spot(1.64, -0.5, onSeat(1.04), 0, false, at(2, 3), at(4, 1), at(0, 3), at(4, -1)),
  ),
  // Lengthwise against the bolster, or across the open end.
  lsVelvetChaise: sofa(
    spot(-0.45, 0.17, onSeat(1.04), HALF_PI, false, ...SOFA_FRONT_2),
    spot(0.7, -0.05, onSeat(1.04), 0, false, at(1, CELL), at(-1, CELL), at(3, 0), at(-3, 0)),
  ),
  lsGreyArmchair: sofa(spot(0, 0.08, onSeat(1.02), 0, false, at(0, CELL), at(CELL, 0), at(-CELL, 0))),
  lsRabbitChair: sofa(spot(0, 0.05, onSeat(1.02), 0, false, at(0, CELL), at(CELL, 0), at(-CELL, 0))),
})

export function furnitureUse(id: string): UseSpec | null {
  return Object.hasOwn(SPECS, id) ? SPECS[id] : null
}

const pair = (minSec: number, maxSec: number, ...slots: (readonly [number, number])[]): PairSpec => ({
  slots, minSec, maxSec,
})

// Pool and the board game run to a fixed length, since the two take turns.
const PAIRS: Readonly<Record<string, PairSpec>> = withSameUse<PairSpec>({
  hgPoolTable: pair(18.6, 18.6, [0, 2]),
  hgBoardGameTable: pair(21, 21, [0, 1], [2, 3]),
  hgProjectorScreen: pair(14, 18, [1, 2]),
  hgMiniBar: pair(14, 18, [0, 1]),
  lsCreamLoveseat: pair(14, 22, [2, 3]),
  lsCaramelLeather: pair(14, 22, [1, 2]),
  lsSageSectional: pair(14, 22, [0, 2]),
})

// Furniture two people can use together. Role 0 takes the first slot of a pair.
export function pairUse(id: string): PairSpec | null {
  return Object.hasOwn(PAIRS, id) ? PAIRS[id] : null
}

const talk = (...slots: (readonly [number, number])[]): PairSpec => pair(12, 20, ...slots)
// Sides of a square table: opposite each other first, then round a corner.
const TALK_FOUR = talk([0, 1], [2, 3], [0, 2], [0, 3], [1, 2], [1, 3])
const TALKS: Readonly<Record<string, PairSpec>> = withSameUse<PairSpec>({
  lsCreamLoveseat: talk(...PAIRS.lsCreamLoveseat.slots),
  lsCaramelLeather: talk(...PAIRS.lsCaramelLeather.slots),
  lsSageSectional: talk(...PAIRS.lsSageSectional.slots),
  kdOakFour: TALK_FOUR,
  kdRoundCafe: talk([0, 3], [1, 2], [0, 1], [0, 2], [1, 3], [2, 3]),
  kdLongFarm: talk([0, 2], [1, 3], [0, 1], [2, 3], [0, 3], [1, 2]),
  kdFrenchWhite: TALK_FOUR,
  kdBanquetMarble: talk(
    [0, 2], [1, 3], [0, 1], [2, 3], [0, 3], [1, 2], [0, 4], [2, 4], [1, 5], [3, 5], [4, 5],
  ),
})

// Seats for two who only sit and talk, on the sofas for two and at the dining tables.
export function pairTalk(id: string): PairSpec | null {
  return Object.hasOwn(TALKS, id) ? TALKS[id] : null
}

const MEAL_SPECS: Readonly<Record<string, UseSpec>> = Object.freeze(Object.fromEntries(
  Object.entries(DINING).map(([id, table]) => [
    id,
    seated(16, 20, ...table.seats.map(seat =>
      spot(seat.x, seat.z, onSeat(table.seatTop), seat.yaw, false, ...seat.from))),
  ]),
))

// Seats of a dining table, for when a meal has been laid or two sit down to talk.
export function diningUse(id: string): UseSpec | null {
  return Object.hasOwn(MEAL_SPECS, id) ? MEAL_SPECS[id] : null
}

// Seat part and its slide per slot.
type SeatSlide = { readonly name: string; readonly x: number; readonly z: number }
const slide = (name: string, x: number, z: number): SeatSlide => ({ name, x, z })
const SEATS: Readonly<Record<string, readonly SeatSlide[]>> = withSameUse<readonly SeatSlide[]>({
  hmUprightPiano: [slide('bench', 0, 0.1)],
  hmGrandPiano: [slide('bench', 0, 0.05)],
  hmPotteryWheel: [slide('stool', 0, 0.24)],
  hgBoardGameTable: [
    slide('chair0', 0, 0.36), slide('chair1', 0, -0.36), slide('chair2', 0.36, 0), slide('chair3', -0.36, 0),
  ],
  hgMiniBar: [slide('stool0', 0, 0.4), slide('stool1', 0, 0.4)],
  hcSewingBench: [slide('stool', 0, 0.2)],
  hcSheepLoom: [slide('stool', 0, 0.24)],
})

// What the owner on a sofa watches or listens to, with the height and depth to look at.
type Device = { readonly kind: 'watch' | 'listen'; readonly y: number; readonly z: number }
const DEVICES: Readonly<Record<string, Device>> = withSameUse<Device>({
  ltMinimalTv: { kind: 'watch', y: 2.01, z: -0.225 },
  ltFireplaceTv: { kind: 'watch', y: 2.38, z: -0.37 },
  ltVinylConsole: { kind: 'listen', y: 1.55, z: 0 },
})

export function isSofaCompanion(id: string): boolean {
  return Object.hasOwn(DEVICES, id)
}

// =============================================================================
// Motion helpers
// =============================================================================

function noPick(): void {}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

function ramp(x: number, from: number, to: number): number {
  const u = clamp((x - from) / (to - from), 0, 1)
  return u * u * (3 - 2 * u)
}

// Rises over a..b, holds, and falls over c..d.
function bump(x: number, a: number, b: number, c: number, d: number): number {
  return ramp(x, a, b) * (1 - ramp(x, c, d))
}

function hump(v: number): number {
  return 4 * v * (1 - v)
}

// Steps through a repeating list, one entry per beat, arriving halfway into the beat.
function hop(seq: readonly number[], beat: number): number {
  const i = floor(beat)
  const n = seq.length
  const from = seq[(((i - 1) % n) + n) % n]
  const to = seq[((i % n) + n) % n]
  return from + (to - from) * ramp(beat - i, 0, 0.5)
}

// Height of the hand between two hops: up while travelling, down once it lands.
function hopLift(beat: number): number {
  const f = beat - floor(beat)
  return f < 0.55 ? sin((PI * f) / 0.55) : 0
}

type Keys = readonly (readonly number[])[]

// Rows are [time, ...values]. Eases from row to row into `out`.
function sample(keys: Keys, t: number, out: number[]): void {
  let i = 1
  while (i < keys.length - 1 && keys[i][0] <= t) i++
  const a = keys[i - 1]
  const b = keys[i]
  const u = ramp(t, a[0], b[0])
  for (let j = 1; j < a.length; j++) out[j - 1] = a[j] + (b[j] - a[j]) * u
}

// Share of a spin completed when it runs up and down over `ease` seconds at either end.
function spin(t: number, d: number, ease: number): number {
  const u = clamp(t, 0, d)
  const total = d - ease
  if (u < ease) return (u * u) / (2 * ease) / total
  if (u > d - ease) return 1 - ((d - u) * (d - u)) / (2 * ease) / total
  return (u - ease / 2) / total
}

// A ball slowing down on the cloth.
function rollOut(u: number): number {
  return 1 - Math.pow(1 - clamp(u, 0, 1), 2.4)
}

// Reflects a coordinate between two cushions at +-limit.
function bounce(v: number, limit: number): number {
  const span = limit * 4
  const q = (((v + limit) % span) + span) % span
  return q <= limit * 2 ? q - limit : limit * 3 - q
}

// =============================================================================
// Action tables (furniture-local coordinates unless noted)
// =============================================================================

// Props leave the furniture this long after the start, and return this long before the end.
const SWAP_SEC = 0.6
const GLASS_SWAP_SEC = 0.8
const SECOND_SWAP_SEC = 1.2
// Things too bulky to carry over fade out in one place, then fade in at the other.
const FADE_FROM = 0.1
const FADE_MID = 0.4
const FADE_TO = 0.75
// Walk-away uses skip the last frame, so every action is finished slightly early.
const END_PAD = 0.12
// Time to fit the legs to the furniture when they come in from the plain sitting pose.
const LEG_EASE_SEC = 0.35

const UPRIGHT_MELODY = [-0.42, -0.58, -0.5, -0.74, -0.62, -0.34, -0.46, -0.9, -0.8, -0.66, -0.54, -0.28]
const UPRIGHT_CHORDS = [0.55, 0.78, 0.46, 0.9, 0.62, 0.36]
const GRAND_MELODY = [-0.52, -0.66, -0.8, -0.96, -1.12, -1.2, -1.02, -0.84, -0.7, -0.58]
const GRAND_CHORDS = [0.56, 0.34, 0.1, 0.24, 0.44, 0.72, 0.4, 0.18]

// Brush tip x, y, z, then lean, turn and nod.
const PAINT_LOOP = 4.6
const PAINT: Keys = [
  [0, 0.3, 1.36, 0.8, 0.33, -0.35, 0.34],
  [0.4, 0.35, 1.35, 0.84, 0.33, -0.35, 0.34],
  [0.9, -0.55, 2.0, 0.15, 0.3, -0.28, 0.06],
  [1.3, -0.15, 1.95, 0.155, 0.4, -0.55, 0.06],
  [1.65, -0.5, 1.82, 0.165, 0.24, -0.28, 0.1],
  [2.05, -0.12, 1.74, 0.17, 0.34, -0.5, 0.14],
  [2.4, -0.55, 1.66, 0.18, 0.14, -0.22, 0.16],
  [2.65, -0.3, 1.9, 0.24, 0.3, -0.36, 0.08],
  [2.8, -0.3, 1.9, 0.155, 0.32, -0.42, 0.08],
  [2.95, -0.3, 1.9, 0.24, 0.3, -0.36, 0.08],
  [3.1, -0.3, 1.9, 0.155, 0.32, -0.42, 0.08],
  [3.6, -0.38, 1.7, 0.5, -0.06, -0.08, -0.02],
  [4.2, -0.4, 1.68, 0.52, -0.08, -0.06, -0.02],
  [PAINT_LOOP, 0.3, 1.36, 0.8, 0.33, -0.35, 0.34],
]

// Fretting hand along the neck, in body space.
const FRETS = [-0.66, -0.8, -0.58, -0.72, -0.54, -0.62, -0.5, -0.84]

const STICK_X = [0, 0.24, 0.24, -0.22, 0, -0.24, 0.2, -0.1]
const STICK_Z = [0.22, 0, -0.2, -0.2, 0.24, 0, 0.18, -0.24]
const BUTTONS_X = [0.36, 0.5, 0.6, 0.5, 0.36, 0.6]
const BUTTONS_Z = [0.48, 0.58, 0.46, 0.58, 0.48, 0.46]

// --- Pool ---
const CUE_BALL_X = -1.34
const CUE_BALL_Z = 0.08
// Inner cushion faces, less the ball radius.
const CUSHION_X = 2.31
const CUSHION_Z = 1.19
const SHOT_A = 3.5
const SHOT_B = 8.4
// With two players the second shooter takes SHOT_B. The cue ball goes back to the first one before the last shot.
const PAIR_HANDOVER = 12
const PAIR_SHOT = 13.3
const SHOT_SPEED = 5.5
// Sideways distance of the shot line from the owner at the ball, and how much more at the owner's feet.
const CUE_OFFSET = 0.44
const CUE_SPLAY = 0.16
// The two cues on the rails: direction of the tip and its distance from the pivot, then the butt's.
type Cue = { readonly key: string; readonly axis: T.Vector3; readonly tip: number; readonly butt: number }
const CUE_FRONT: Cue = { key: 'cue', axis: new T.Vector3(1, 0, 0), tip: 1.5, butt: 2.26 }
const CUE_BACK: Cue = { key: 'cueBack', axis: new T.Vector3(-1, 0, 0), tip: 1.55, butt: 1.55 }
// A cue is far longer than the owner is tall. It shortens to this in the hands to stay clear of walls.
const CUE_HELD = 3.0
// Cue tip distance from the ball centre around a strike.
const CUE_STROKE: Keys = [
  [-0.35, 0.2],
  [-0.1, 0.46],
  [0, 0.11],
  [0.14, 0.02],
  [0.9, 0.02],
]
const BALLS = ['ball0', 'ball1', 'ball2', 'ball3', 'ball4', 'ball5', 'ball6', 'ball7', 'ball8', 'ball9'] as const
const RACK_X = [0.68, 0.92, 0.92, 1.16, 1.16, 1.16, 1.4, 1.4, 1.4, 1.4] as const
const RACK_Z = [0, -0.13, 0.13, -0.26, 0, 0.26, -0.39, -0.13, 0.13, 0.39] as const
// Travel of each racked ball after the break. Chosen so no two balls ever overlap.
const SCATTER_X = [0.58, 0.75, 0.12, 1.2, 0.3, 0.33, 1.24, 1.24, 1.88, 1.18] as const
const SCATTER_Z = [-0.13, -1.21, 0.34, -0.38, 0.27, 0.97, -0.93, 0.38, 0.68, 1.03] as const
const BREAK_RUN = 1.811
const SECOND_RUN = 2.39
const SECOND_X = 2.18
const SECOND_Z = -0.29
// Balls that fade back to their places: all of them after a break, otherwise the cue ball alone.
const ALL_BALLS = ['cueBall', ...BALLS] as const
const CUE_BALL = ['cueBall'] as const

// --- Board game: seat frame, x across (+ on the right bone's side), r from the table centre ---
const PAWNS = ['pawn0', 'pawn1', 'pawn2', 'pawn3'] as const
const SEAT_PAWN = [0, 1, 3, 2] as const
const DICE = ['die0', 'die1'] as const
const DICE_X = [0.1, -0.1] as const
const DICE_Y = 1.755
const DICE_Z = [0.1, -0.08] as const
const PAWN_STEP = 0.42
const DICE_PICK = 0.55
const DICE_THROW = 2.0
const DICE_FLIGHT = 0.9
const PAWN_FROM = 3.5
const PAWN_TO = 4.3
// Across, height, r, then lean, turn, tilt.
const boardTurn = (from: number, to: number): Keys => [
  [0, 0.6, 1.85, 1.05, 0.12, 0, 0],
  [0.55, 0.25, 1.86, 0.52, 0.42, -0.7, 0.05],
  [0.95, 0.25, 1.86, 0.52, 0.42, -0.7, 0.05],
  [1.3, 0.42, 2.05, 0.95, 0.15, -0.2, 0],
  [1.85, 0.42, 2.05, 0.95, 0.15, -0.2, 0],
  [2.12, 0.3, 1.98, 0.62, 0.34, -0.55, 0],
  [2.8, 0.42, 1.98, 0.9, 0.2, -0.25, 0],
  [3.3, from, 2.0, PAWN_STEP, 0.42, -0.8, 0.05],
  [PAWN_FROM, from, 2.0, PAWN_STEP, 0.42, -0.8, 0.05],
  [PAWN_TO, to, 2.0, PAWN_STEP, 0.42, -0.8, 0.05],
  [4.45, to, 2.06, PAWN_STEP, 0.42, -0.8, 0.05],
  [5.0, 0.6, 1.85, 1.05, 0.12, 0, 0],
]
const BOARD_OUT = boardTurn(PAWN_STEP, 0)
const BOARD_BACK = boardTurn(0, PAWN_STEP)
// From one player's turn to the other's.
const BOARD_TURN = 4.9

const GLASSES = ['glass0', 'glass1'] as const
const GLASS_X = [0.56, 1.06] as const

const TREADS = ['tread0', 'tread1', 'tread2', 'tread3', 'tread4', 'tread5'] as const
const TREAD_PITCH = 0.48
const TREAD_MIN = -1.7
const TREAD_LOOP = TREAD_PITCH * 6
// Matches the run-down of the owner's gait at the end of a use.
const GAIT_EASE_SEC = 0.9

// --- Running wheel ---
// Planks alternate in colour, so the wheel looks the same every other plank.
const PLANK_PITCH = TAU / 16
const WHEEL_STOP = PLANK_PITCH * 2
// Ends of the sole, ahead of the leg.
const HEEL_Z = -0.2975
const TOE_Z = 0.4255

// --- Loom ---
// Where the shuttle comes to rest on either side, and its height under the palm.
const SHUTTLE_X = 0.83
const SHUTTLE_Z = 0.03
const SHUTTLE_PALM = 1.87
// Handle bar of the beater, from its hinge.
const HINGE_Y = 0.31
const HINGE_Z = -0.1
const HANDLE_X = 0.42
const HANDLE_UP = 1.68
const HANDLE_AHEAD = 0.04

// --- Spin bike ---
const CRANK_X = -0.1
const CRANK_Y = 1.02
const CRANK_R = 0.16
const PEDAL_TREAD = 0.04
const THIGH = HIP_HEIGHT - seatedKneeY
// The foot presses with its ball, which sits ahead of the shin axis.
const BALL_OF_FOOT = 0.17
const LOWER_LEG = hypot(seatedKneeY, BALL_OF_FOOT)
const FOOT_ANGLE = atan2(BALL_OF_FOOT, seatedKneeY)
// Outward shift at the foot that keeps the leg clear of frame and flywheel.
const FOOT_SPLAY = 0.12

const DUMBBELL_TWIST: Keys = [
  [0, 0],
  [SWAP_SEC, 1.25],
  [SECOND_SWAP_SEC, -1.25],
  [1.8, 0],
]

// --- Sofas ---
// Lean at rest, and how far the lower legs hang below the thighs.
type SofaSeat = { readonly lean: number; readonly knee: number }
const lounging = (lean: number, knee = 0): SofaSeat => ({ lean, knee })
const SOFAS: Readonly<Record<string, readonly SofaSeat[]>> = withSameUse<readonly SofaSeat[]>({
  lsCreamLoveseat: [lounging(-0.12), lounging(-0.12), lounging(-0.12), lounging(-0.12)],
  lsCaramelLeather: [lounging(-0.1), lounging(-0.1), lounging(-0.1)],
  lsSageSectional: [lounging(-0.12), lounging(-0.12), lounging(-0.12)],
  lsVelvetChaise: [lounging(-0.22), lounging(-0.05)],
  // Heels on the footrest.
  lsGreyArmchair: [lounging(-0.08, 0.45)],
  lsRabbitChair: [lounging(-0.08)],
})
const PILLOW_SOFA = 'lsGreyArmchair'
// From the seat to the lap, and the turn that straightens it.
const PILLOW_X = 0.2
const PILLOW_Y = 0.58
const PILLOW_Z = 0.73
const PILLOW_TILT = 0.18
const PILLOW_TURN = -0.24
// Pillow on the lap, above and ahead of the hips.
const PILLOW_UP = 0.52
const PILLOW_AHEAD = 0.42

// The body and the head turn this far towards a device, 75 degrees together.
const BODY_TURN = 0.3
const HEAD_TURN = 1.01
const EYE_HEIGHT = 2.41
const CUE_COUNT = 6
const CUE_FROM = 1.5
const CUE_SEC = 3
const LISTEN_BEATS = 1.9
// How long one of two people talks before the other does.
const TALK_SEC = 3.2
const TALK_KINDS = 3
const TABLE_LEAN = 0.05
const SPEAKER_X = 1.34
const SPEAKER_Y = 2.3
const SPEAKER_Z = 0.3
// Tonearm: raised, on the record, and its swing to the outer and the inner groove. At rest its head is
// 0.405 from the centre of the record. -0.08 brings it to 0.36 and -0.20 to 0.295.
const ARM_RAISED = -0.16
const ARM_DOWN = -0.04
const ARM_OUTER = -0.08
const ARM_INNER = -0.2
// Turns per second, 33 rpm.
const RECORD_SPEED = 0.55

// --- Meals (actor space, unscaled) ---
const GAZE = 0
const TAKE = 1
const CUT = 2
const BITE = 3
const SIP = 4
const DROP = 5
const REST = 6
const COURSE_SEC = [1.3, 0.9, 1.2, 1.9, 2.5, 0.8, 1.7] as const
const TEA_SIP_SEC = 2.9
const MENU_SHORT = [GAZE, TAKE, BITE, BITE, SIP, BITE, BITE, SIP, DROP, REST] as const
const MENU_LONG = [GAZE, TAKE, BITE, BITE, BITE, SIP, BITE, BITE, SIP, DROP, REST] as const
const MENU_STEAK = [GAZE, TAKE, CUT, BITE, BITE, SIP, BITE, BITE, SIP, DROP, REST] as const
const MENU_TEA = [GAZE, SIP, TAKE, BITE, SIP, BITE, DROP, SIP, REST] as const
const MENU_DRINK = [GAZE, SIP, REST, SIP, GAZE, SIP, REST] as const
const LONG_MEAL_SEC = 18.4
// Grip to working end of the cutlery, as built in meal-props.ts.
const FORK_REACH = 0.21 * INV
const CUP_TILT = 0.55
// The shoulder of the busy arm comes forward by this turn, which keeps the lean small.
const TABLE_TWIST = 0.35
const TABLE_ARM = 0.8
// Mouth in head space.
const MOUTH_Y = 0.2
const MOUTH_Z = 0.56
// Direction from the grip to the working end, x mirrored on the left.
const FORK_ON_PLATE = [-0.357, -0.816, 0.459] as const
const FORK_AT_MOUTH = [-0.722, 0.309, -0.619] as const
const STICKS_AT_MOUTH = [-0.816, -0.408, -0.408] as const
const FORK_WAITING = [-0.499, -0.555, 0.665] as const

// Radius of the clay at a given height.
function clayRadius(y: number): number {
  if (y < 1.53) return 0.2 + ((y - 1.35) / 0.18) * 0.08
  if (y < 1.77) return 0.28 - ((y - 1.53) / 0.24) * 0.12
  return 0.16 + ((y - 1.77) / 0.16) * 0.04
}

// =============================================================================
// Props: each kit is centred on the pivot of the part it stands in for
// =============================================================================

const oak = 0xe89f50
const beech = 0xf2b563
const walnut = 0x753522
const ebony = 0x1c2b3d
const chrome = 0xd8e2e8
const ivory = 0xfffef4
const emerald = 0x009878
const red = 0xe63327
const royal = 0x1269ce
const yellow = 0xffdc52
const coral = 0xef5943
const mint = 0x73d6b1
const sky = 0x389bd8

function paletteKit(): Kit {
  const k = new Kit()
  k.cyl(-0.02, 0, 0.02, 0.24, 0.07, oak)
  k.cyl(-0.12, 0.06, 0.08, 0.06, 0.06, red)
  k.cyl(0, 0.06, 0.12, 0.06, 0.06, yellow)
  k.cyl(0.1, 0.06, 0.04, 0.06, 0.06, royal)
  k.cyl(-0.04, 0.06, -0.08, 0.06, 0.06, emerald)
  return k
}

const BRUSH_TILT = 0.18
// The jar hides the lower part of the handle, so the brush in the hand is longer than what shows.
function brushKit(): Kit {
  const k = new Kit()
  k.cyl(0.0143, 0.0413 - 0.2, 0, 0.04, 0.4, coral, 0.04, BRUSH_TILT)
  return k
}

const GUITAR_LEAN = -0.1
const GUITAR_YAW = -0.26
function guitarKit(): Kit {
  const k = new Kit()
  const brick = (x: number, y: number, z: number, w: number, h: number, d: number, c: number): void =>
    k.box(x, y - 0.55, z, w, h, d, c, 0, GUITAR_LEAN, GUITAR_YAW)
  brick(0, 0.26, 0.02, 0.66, 0.58, 0.18, red)
  brick(-0.14, 0.72, 0, 0.24, 0.34, 0.17, red)
  brick(0.16, 0.7, 0, 0.2, 0.26, 0.17, red)
  brick(0.02, 0.4, 0.11, 0.42, 0.36, 0.07, ivory)
  brick(0, 0.44, 0.15, 0.28, 0.08, 0.07, chrome)
  brick(0, 0.64, 0.14, 0.26, 0.08, 0.07, ebony)
  brick(0, 0.9, -0.05, 0.16, 0.8, 0.1, beech)
  brick(0, 0.9, 0.01, 0.14, 0.78, 0.06, walnut)
  brick(0.02, 1.67, -0.12, 0.24, 0.28, 0.1, beech)
  for (let i = 0; i < 3; i++) {
    k.cyl(-0.12, 1.72 + i * 0.09 - 0.55 - 0.04, -0.12, 0.04, 0.08, chrome, 0.04, HALF_PI)
  }
  return k
}

// Tip along +X.
function cueKit(): Kit {
  const k = new Kit()
  k.cyl(0, -1.5, 0, 0.055, 3.0, beech, 0.04, HALF_PI)
  k.cyl(-1.86, -0.4, 0, 0.065, 0.8, walnut, 0.055, HALF_PI)
  return k
}

// Tip along -X.
function cueBackKit(): Kit {
  const k = new Kit()
  k.cyl(0, -1.55, 0, 0.055, 3.1, beech, 0.04, -HALF_PI)
  return k
}

function glassKit(drink: number): Kit {
  const k = new Kit()
  k.cyl(0, 0, 0, 0.1, 0.06, chrome)
  k.cyl(0, 0.06, 0, 0.045, 0.14, chrome)
  k.cyl(0, 0.2, 0, 0.06, 0.14, drink, 0.13)
  return k
}

function dumbbellKit(r: number, c: number): Kit {
  const k = new Kit()
  k.cyl(0, -0.24, 0, 0.06, 0.48, chrome, 0.06, 0, HALF_PI)
  for (const z of [-0.18, 0.18]) k.cyl(0, -0.07, z, r, 0.14, c, r, 0, HALF_PI)
  return k
}

type PropSpec = {
  readonly key: string
  // Furniture part this stands in for, and its pivot.
  readonly part: string
  readonly at: readonly [number, number, number]
  readonly hang: 'left' | 'right' | 'body' | 'root'
  // Point of the prop that lies in the hand, in kit units.
  readonly grip: readonly [number, number, number]
  readonly kit: () => Kit
  // Fades over instead of travelling. The same part as above, as a group for fadeParts().
  readonly fades?: readonly string[]
}

const PROPS: readonly PropSpec[] = [
  { key: 'palette', part: 'palette', at: [0.54, 0.98, 0.56], hang: 'left', grip: [-0.02, -0.12, 0.02], kit: paletteKit },
  { key: 'brush', part: 'brush', at: [0.7, 1.14, 0.42], hang: 'right', grip: [0.041, -0.106, 0], kit: brushKit },
  { key: 'guitar', part: 'guitar', at: [0.46, 0.55, 0.36], hang: 'body', grip: [0, 0, 0], kit: guitarKit, fades: ['guitar'] },
  { key: 'cue', part: 'cue', at: [-0.1, 1.74, 1.48], hang: 'root', grip: [0, 0, 0], kit: cueKit, fades: ['cue'] },
  { key: 'cueBack', part: 'cueBack', at: [0.36, 1.74, -1.48], hang: 'root', grip: [0, 0, 0], kit: cueBackKit, fades: ['cueBack'] },
  { key: 'glass0', part: 'glass0', at: [0.56, 1.9, 0.08], hang: 'left', grip: [0, 0.13, 0], kit: () => glassKit(coral) },
  { key: 'glass1', part: 'glass1', at: [1.06, 1.9, 0.08], hang: 'left', grip: [0, 0.13, 0], kit: () => glassKit(mint) },
  { key: 'db1', part: 'db1', at: [-0.96, 1.515, -0.34], hang: 'left', grip: [0, 0, 0], kit: () => dumbbellKit(0.135, sky) },
  { key: 'db2', part: 'db2', at: [-0.48, 1.53, -0.34], hang: 'right', grip: [0, 0, 0], kit: () => dumbbellKit(0.15, coral) },
]

type Prop = {
  readonly spec: PropSpec
  readonly group: T.Group
  readonly holdPos: T.Vector3
  readonly holdTurn: T.Quaternion
  // Drawn with the solid material.
  solid: boolean
}

// =============================================================================
// Music notes
// =============================================================================

const NOTE_COUNT = 6
const NOTE_COLORS = [0xffd24c, 0x67d3ce, 0xff8f7a, 0xa9b8ff, 0xffd24c, 0x8fe39a] as const
const NOTE_RATE = 0.36
// Spread of each fresh note around its source.
const NOTE_SEEDS = [0.1, -0.85, 0.6, -0.4, 0.95, -0.15, 0.45, -0.7, 0.8, -0.55, 0.25] as const

type NotePool = {
  group: T.Group
  notes: T.Group[]
  materials: T.MeshBasicMaterial[]
  geometries: T.BufferGeometry[]
}

function createNotePool(): NotePool {
  const group = new T.Group()
  group.name = 'owner-use-notes'
  group.visible = false
  const head = new T.BoxGeometry(0.2, 0.15, 0.11)
  const stem = new T.BoxGeometry(0.055, 0.38, 0.07)
  const flag = new T.BoxGeometry(0.17, 0.07, 0.065)
  const notes: T.Group[] = []
  const materials: T.MeshBasicMaterial[] = []
  for (let i = 0; i < NOTE_COUNT; i++) {
    const mat = new T.MeshBasicMaterial({ color: NOTE_COLORS[i], transparent: true, opacity: 0, depthWrite: false })
    materials.push(mat)
    const note = new T.Group()
    const add = (geometry: T.BufferGeometry, x: number, y: number, tilt: number): void => {
      const mesh = new T.Mesh(geometry, mat)
      mesh.position.set(x, y, 0)
      mesh.rotation.z = tilt
      mesh.castShadow = false
      mesh.receiveShadow = false
      mesh.raycast = noPick
      note.add(mesh)
    }
    add(head, 0, 0, 0.32)
    add(stem, 0.08, 0.2, 0)
    add(flag, 0.16, 0.34, -0.5)
    note.visible = false
    group.add(note)
    notes.push(note)
  }
  return { group, notes, materials, geometries: [head, stem, flag] }
}

// =============================================================================
// Stage
// =============================================================================

// Point of a hand relative to its shoulder, as a direction and a distance. x is mirrored on the left.
type Hold = { readonly right: T.Vector3; readonly left: T.Vector3; readonly length: number }

function holdAt(x: number, y: number, z: number): Hold {
  const right = new T.Vector3(x, y, z)
  const length = right.length()
  right.multiplyScalar(1 / length)
  return { right, left: new T.Vector3(-right.x, right.y, right.z), length }
}

// The same grip point as the robot's tools, seen from the arm with its handLift.
const GRIP_X = 0.046
const GRIP_Y = -0.686
const GRIP_Z = 0.112
const PALM = holdAt(GRIP_X, -0.716, 0.025)
const GRIP = holdAt(GRIP_X, GRIP_Y, GRIP_Z)
// Tip of the brush held along the arm.
const BRUSH_TIP = holdAt(GRIP_X, -1.075, 0.14)
// How far a shoulder may slide to put a hand exactly on its target.
const SHRUG = 0.13

const AXIS_X = new T.Vector3(1, 0, 0)
const AXIS_Y = new T.Vector3(0, 1, 0)
const AXIS_Z = new T.Vector3(0, 0, 1)
const DOWN = new T.Vector3(0, -1, 0)
// Tipped towards the painter.
const PALETTE_LEVEL = new T.Quaternion().setFromAxisAngle(AXIS_X, -0.3)

type Arm = { readonly bone: T.Bone; readonly side: 1 | -1; readonly rest: T.Vector3 }

type Action = {
  // `edge` is the time to the nearer end, `w` the overall ease in and out.
  readonly pose: (t: number, d: number, edge: number, w: number, frame: UseFrame) => void
  // Seated legs that have to fit the furniture all the way through.
  readonly legs?: (t: number, d: number) => void
}

// With `talkOnly` there are no props, notes or watering can, and only talks can be started.
export function createOwnerUseStage(propMaterial: T.Material, talkOnly = false): OwnerUseStage {
  const fadeMaterial = fadeClone(propMaterial)
  let bones: UseBones | null = null
  let left: Arm
  let right: Arm
  let props: Record<string, Prop> = {}
  let notes: NotePool | null = null
  let watering: RobotMotionController | null = null
  let disposed = false

  let play: FurniturePlay | null = null
  let seat: SeatSlide | null = null
  let settled = 0

  let companion: UseCompanion | null = null
  // What fills the time on a sofa, and when the companion went missing.
  let pastime: Device['kind'] | 'rest' = 'rest'
  let lostAt = Infinity
  let lastT = 0
  let pick = 0
  // The companion seen from the seat: turn, nod, and its two speakers in actor space.
  let deviceTurn = 0
  let deviceNod = 0
  const speakers = [new T.Vector3(), new T.Vector3()]
  let cueKind = 0
  let cueTime = 0

  let meal: MealSet | null = null
  let laid = false
  let courses: readonly number[] = MENU_SHORT
  let coursePace = 1
  let biteCount = 1
  let sipCount = 1
  let plateLean = 0

  // -1 for someone alone. Otherwise the turn that faces the other person from the seat.
  let role: -1 | 0 | 1 = -1
  let mateTurn = 0
  let talking = false

  let useId = ''
  let slotIndex = 0
  let place: UseSlot = SPECS.hmUprightPiano.slots[0]
  let yawCos = 1
  let yawSin = 0
  // When the legs start to leave the plain sitting pose. Unset until the first frame.
  let legsFrom = NaN
  // Belt offset the treadmill comes to rest on, set once the run-down begins.
  let beltRest = -1
  // Which side of the owner the shot line runs on, and the distance to the ball.
  let shotSide = 1
  let shotRange = 1

  // Scratch objects shared by every frame.
  const v1 = new T.Vector3()
  const v2 = new T.Vector3()
  const v3 = new T.Vector3()
  const dir = new T.Vector3()
  const q1 = new T.Quaternion()
  const q2 = new T.Quaternion()
  const cueUp = new T.Quaternion()
  const cueAim = new T.Quaternion()
  const legBase = [new T.Quaternion(), new T.Quaternion(), new T.Quaternion(), new T.Quaternion()]
  const euler = new T.Euler()
  const toSeat = new T.Matrix4()
  const m1 = new T.Matrix4()
  const bodyInv = new T.Quaternion()
  const toolTurn = new T.Quaternion()
  const forkDir = new T.Vector3()
  const forkHand = new T.Vector3()
  const cupHand = new T.Vector3()
  const plateAt = new T.Vector3()
  const out: number[] = [0, 0, 0, 0, 0, 0]
  const partPose: Required<PartPose> = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, scale: 1 }
  const wateringState: RobotMotionState = {
    action: 'water', height: 'mid', tool: 'wateringCan', particle: 'water', progress: 0, elapsed: 0,
  }

  // --- Furniture parts ---

  function move(name: string, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, scale = 1): void {
    partPose.x = x
    partPose.y = y
    partPose.z = z
    partPose.rx = rx
    partPose.ry = ry
    partPose.rz = rz
    partPose.scale = scale
    play!.movePart(name, partPose)
  }

  // --- Coordinates: furniture-local <-> actor space (unscaled, inside the root's 0.90) ---

  function toActor(x: number, y: number, z: number, into: T.Vector3): T.Vector3 {
    const dx = (x - place.x) * INV
    const dz = (z - place.z) * INV
    return into.set(dx * yawCos - dz * yawSin, (y - place.y) * INV, dx * yawSin + dz * yawCos)
  }

  // Grip of a hand in furniture coordinates, for things that travel in it.
  function handPoint(arm: Arm, into: T.Vector3): void {
    into.set(arm.side * GRIP_X, GRIP_Y, GRIP_Z)
      .applyQuaternion(arm.bone.quaternion)
      .add(arm.bone.position)
      .applyQuaternion(bones!.body.quaternion)
      .add(bones!.hips.position)
      .multiplyScalar(OWNER_SCALE)
    const { x, y, z } = into
    into.set(place.x + x * yawCos + z * yawSin, place.y + y, place.z - x * yawSin + z * yawCos)
  }

  // --- Joints ---

  function bend(w: number, lean: number, turn = 0, tilt = 0): void {
    const r = bones!.body.rotation
    r.set(r.x + lean * w, r.y + (turn - r.y) * w, r.z + tilt * w)
  }

  function look(w: number, nod: number, turn = 0, tilt = 0): void {
    const r = bones!.head.rotation
    r.set(r.x + nod * w, r.y + (turn - r.y) * w, r.z + tilt * w)
  }

  // Points an arm at a spot in body space. The arm has no elbow, so the shoulder slides to make up the rest.
  function reachBody(arm: Arm, target: T.Vector3, w: number, hold = PALM): void {
    if (w <= 0) return
    dir.copy(target).sub(arm.rest)
    const far = dir.length()
    if (far < 1e-4) return
    dir.multiplyScalar(1 / far)
    q1.setFromUnitVectors(arm.side > 0 ? hold.right : hold.left, dir)
    arm.bone.quaternion.slerp(q1, w)
    dir.multiplyScalar(clamp(far - hold.length, -SHRUG, SHRUG)).add(arm.rest)
    arm.bone.position.lerp(dir, w)
  }

  // The same for a spot in actor space. Pose the body first. Overwrites `target`.
  function reachActor(arm: Arm, target: T.Vector3, w: number, hold = PALM): void {
    target.sub(bones!.hips.position).applyQuaternion(q2.copy(bones!.body.quaternion).invert())
    reachBody(arm, target, w, hold)
  }

  // The same for a spot on the furniture.
  function reach(arm: Arm, x: number, y: number, z: number, w: number, hold = PALM): void {
    if (w > 0) reachActor(arm, toActor(x, y, z, v1), w, hold)
  }

  // Lifts a straight arm forward and up, with the shoulder back in place.
  function raise(arm: Arm, lift: number, spread: number, w: number): void {
    if (w <= 0) return
    q1.setFromEuler(euler.set(-lift - handLift, 0, arm.side * spread, 'XYZ'))
    arm.bone.quaternion.slerp(q1, w)
    arm.bone.position.lerp(arm.rest, w)
  }

  // --- Props ---

  function armOf(prop: Prop): Arm | null {
    return prop.spec.hang === 'left' ? left : prop.spec.hang === 'right' ? right : null
  }

  // Keeps a hand-held prop at a given orientation in actor space. Call after posing the arm.
  function holdLevel(prop: Prop, turn: T.Quaternion): void {
    prop.holdTurn
      .copy(bones!.body.quaternion)
      .multiply(armOf(prop)!.bone.quaternion)
      .invert()
      .multiply(turn)
  }

  // Swaps the furniture part for the prop. `k` carries it from its place on the furniture into the hold.
  function carry(prop: Prop, taken: boolean, k: number): void {
    const { group, spec, holdPos, holdTurn } = prop
    if (group.visible !== taken) {
      group.visible = taken
      move(spec.part, 0, 0, 0, 0, 0, 0, taken ? 0 : 1)
    }
    if (!taken) return
    const arm = armOf(prop)
    if (arm) {
      holdPos.set(spec.grip[0], spec.grip[1], spec.grip[2]).multiplyScalar(-INV).applyQuaternion(holdTurn)
      holdPos.x += arm.side * GRIP_X
      holdPos.y += GRIP_Y
      holdPos.z += GRIP_Z
    }
    // Where the part rests, seen from the bone the prop hangs on.
    toActor(spec.at[0], spec.at[1], spec.at[2], v2)
    q1.setFromAxisAngle(AXIS_Y, -place.yaw)
    if (spec.hang !== 'root') {
      q2.copy(bones!.body.quaternion).invert()
      v2.sub(bones!.hips.position).applyQuaternion(q2)
      q1.premultiply(q2)
    }
    if (arm) {
      q2.copy(arm.bone.quaternion).invert()
      v2.sub(arm.bone.position).applyQuaternion(q2)
      q1.premultiply(q2)
    }
    group.position.copy(v2).lerp(holdPos, k)
    group.quaternion.copy(q1).slerp(holdTurn, k)
  }

  function dressProp(prop: Prop, solid: boolean): void {
    if (prop.solid === solid) return
    prop.solid = solid
    for (const child of prop.group.children) (child as T.InstancedMesh).material = solid ? propMaterial : fadeMaterial
  }

  // Fades the part out on the furniture and the prop in at its hold, and the other way round at the end.
  function fadeOver(prop: Prop, edge: number): void {
    const { group, spec, holdPos, holdTurn } = prop
    play!.fadeParts(spec.fades!, 1 - ramp(edge, FADE_FROM, FADE_MID))
    const shown = ramp(edge, FADE_MID, FADE_TO)
    group.visible = shown > 0.004
    dressProp(prop, shown >= 1)
    if (shown < 1) fadeMaterial.opacity = shown
    group.position.copy(holdPos)
    group.quaternion.copy(holdTurn)
  }

  function hideNotes(): void {
    if (!notes || !notes.group.visible) return
    notes.group.visible = false
    for (let i = 0; i < notes.notes.length; i++) notes.notes[i].visible = false
  }

  // Notes rise from an actor-space source, scattered by `spread` across x. Every other one takes `second`.
  function playNotes(
    t: number, d: number, x: number, y: number, z: number, spread: number, second?: T.Vector3,
  ): void {
    const { group, notes: glyphs, materials } = notes!
    const env = bump(t, 0.7, 1.5, d - 1.1, d - 0.2)
    if (env <= 0) {
      hideNotes()
      return
    }
    group.visible = true
    for (let i = 0; i < NOTE_COUNT; i++) {
      const age = t * NOTE_RATE + i / NOTE_COUNT
      const life = floor(age)
      const u = age - life
      const alpha = bump(u, 0, 0.16, 0.62, 1) * env * 0.95
      const note = glyphs[i]
      note.visible = alpha > 0.01
      if (!note.visible) continue
      materials[i].opacity = alpha
      const seed = NOTE_SEEDS[(i * 3 + life * 5) % NOTE_SEEDS.length]
      const other = second && i % 2 === 1
      note.position.set(
        (other ? second.x : x) + seed * spread + 0.12 * sin(u * TAU + i),
        (other ? second.y : y) + u * 1.25,
        (other ? second.z : z) + 0.1 * cos(u * 5 + i * 1.7),
      )
      note.rotation.set(0, seed * 1.2 + 0.7 * sin(u * 4 + i), 0.16 * sin(u * TAU + i * 2))
      note.scale.setScalar(0.62 + 0.42 * ramp(u, 0, 0.4))
    }
  }

  // --- Music & art ---

  // One hand on a keyboard. `beat` advances one key per unit.
  function pressKeys(arm: Arm, seq: readonly number[], beat: number, y: number, z: number, w: number): void {
    reach(arm, hop(seq, beat), y + 0.12 * hopLift(beat), z, w)
  }

  const uprightPiano: Action = {
    pose(t, d, _edge, w) {
      // Lively tune: the melody runs at twice the chords, the head keeps time.
      const beat = t * 3.4
      const sway = sin(t * 1.7)
      const bob = 0.5 + 0.5 * cos(beat * PI)
      bend(w, 0.2 + 0.03 * bob, 0.05 * sway, 0.05 * sway)
      look(w, 0.1 + 0.09 * bob, 0.16 * sin(t * 0.9), -0.09 * sway)
      pressKeys(right, UPRIGHT_MELODY, beat, 1.7, 0.12, w)
      pressKeys(left, UPRIGHT_CHORDS, beat / 2, 1.7, 0.12, w)
      bones!.shinL.rotation.x += 0.16 * max(0, cos(beat * PI)) * w
      bones!.shinR.rotation.x -= 0.1 * (0.5 + 0.5 * sin(t * 2.1)) * w
      toActor(0, 2.35, 0, v3)
      playNotes(t, d, v3.x, v3.y, v3.z, 1.1)
    },
  }

  const grandPiano: Action = {
    pose(t, d, _edge, w) {
      // Long phrases: runs swell towards the keys, then both hands float up and drop.
      const len = d / max(2, round(d / 5))
      const u = t % len
      const close = bump(u, len - 1.25, len - 0.75, len - 0.5, len - 0.05)
      const swell = sin((u / len) * PI)
      const beat = t * 2.8
      const sway = sin(t * 1.15)
      bend(w, 0.17 + 0.09 * swell - 0.2 * close, 0.09 * sway, 0.08 * sway)
      look(w, 0.06 + 0.14 * swell - 0.34 * close, 0.12 * sway, 0.1 * sin(t * 1.15 + 0.8))
      const y = 1.68 + 0.42 * close
      pressKeys(right, GRAND_MELODY, beat, y, 0.9, w)
      pressKeys(left, GRAND_CHORDS, beat * 0.5, y, 0.9, w)
      bones!.shinR.rotation.x -= 0.22 * swell * w
      toActor(0.4, 2.1, 0.1, v3)
      playNotes(t, d, v3.x, v3.y, v3.z, 1.2)
    },
  }

  const easel: Action = {
    pose(t, d, edge, w) {
      // Dip, three broad strokes, two dabs, then lean back and judge it.
      const fetch = 1 - ramp(edge, 0.65, 1.25)
      const loops = max(1, round((d - 2.6) / PAINT_LOOP))
      const share = clamp((t - 1.3) / (d - 2.6), 0, 1) * loops
      const u = share - floor(share)
      sample(PAINT, u * PAINT_LOOP, out)
      const lean = out[3]
      const turn = out[4]
      const nod = out[5]
      const muse = bump(u, 0.76, 0.82, 0.92, 0.98)
      bend(w, lean + (0.42 - lean) * fetch, turn + (0.3 - turn) * fetch, -0.05 * fetch)
      look(w, nod + (0.3 - nod) * fetch, -turn * 0.55 * (1 - fetch) + 0.25 * fetch, 0.2 * muse)

      const taken = edge >= SWAP_SEC
      const k = ramp(edge, SWAP_SEC, SWAP_SEC + 0.55)
      const near = ramp(edge, 0.05, 0.55)
      reach(left, 0.56 - 0.16 * k, 1.05 + 0.1 * k, 0.6 + 0.24 * k, near, GRIP)
      reach(right, 0.1, 1.25, 0.7, near, GRIP)
      reach(right, out[0], out[1], out[2], ramp(edge, 0.7, 1.3), BRUSH_TIP)
      holdLevel(props.palette, PALETTE_LEVEL)
      carry(props.palette, taken, k)
      carry(props.brush, taken, k)
    },
  }

  const guitar: Action = {
    pose(t, d, edge, w) {
      // Play with a nod on every beat, and lean back for a solo.
      const on = ramp(edge, 0, 0.55)
      const beat = t * 1.9 * TAU
      const sway = sin(t * 1.9 * HALF_PI)
      const solo = bump(t, d * 0.52, d * 0.56, d * 0.74, d * 0.79)
      bend(w, -(0.02 + 0.12 * solo) * on, 0.13 * sway * on, 0.05 * sway * on)
      look(
        w,
        (0.08 + 0.14 * cos(beat) - 0.22 * solo) * on,
        -0.2 * on,
        0.08 * sway * on,
      )
      const strum = cos(beat) * (1 - solo) + cos(beat * 2) * solo
      reachBody(right, v3.set(0.5 + 0.03 * strum, 0.6 + 0.09 * strum, 0.76), on)
      const fret = hop(FRETS, t * 1.1) + 0.06 * solo * sin(t * 9)
      reachBody(left, v3.set(fret, 0.44 + (0.28 - fret) * 0.12, 0.56 + (0.28 - fret) * 0.1), on)
      fadeOver(props.guitar, edge)
      playNotes(t, d, -0.2, 1.75, 0.9, 0.7)
    },
  }

  const pottery: Action = {
    pose(t, d, _edge, w) {
      // Two slow pulls from the base to the lip, each followed by a look at the shape.
      const len = d / 2
      const u = (t % len) / len
      const pull = ramp(u, 0.14, 0.66) * (1 - ramp(u, 0.78, 0.98))
      const pause = bump(u, 0.66, 0.74, 0.8, 0.9)
      const angle = spin(t, d, 1.6) * max(1, round(d * 1.05)) * TAU
      const y = 1.52 + 0.36 * pull
      const gap = clayRadius(y) + 0.1 + 0.1 * pause
      const wobble = 0.008 * sin(angle) * w
      bend(w, 0.56 - 0.12 * pause, 0.02 * sin(t * 1.1), 0.05 * pause)
      look(w, 0.14 - 0.08 * pull, 0.05 * sin(t * 0.8), 0.18 * pause)
      reach(right, -0.18 - gap + wobble, y, -0.09, w)
      reach(left, -0.18 + gap + wobble, y, -0.09, w)
      const grown = 0.07 * bump(t, 0.8, d * 0.62, d - 1.7, d - 0.2)
      move('wheel', 0, 0, 0, 0, angle)
      move('clay', wobble, 0, wobble, 0, angle, 0, 1 + grown)
    },
  }

  // --- Media & games ---

  const arcade: Action = {
    pose(t, d, _edge, w) {
      // Rounds of about five seconds, each ending with both fists in the air.
      const len = (d - 0.5) / max(1, round(d / 5))
      const u = t < d - 0.5 ? t % len : len
      const win = bump(u, len - 1.35, len - 1.05, len - 0.45, len - 0.05)
      const on = w * (1 - win)
      const beat = t * 3.1
      const rx = hop(STICK_X, beat) * on
      const rz = hop(STICK_Z, beat * 0.9) * on
      bend(w, 0.18 - 0.2 * win, 0.05 * rz, -0.12 * rz + 0.012 * sin(t * 7.3) * (1 - win))
      look(w, 0.12 - 0.32 * win, 0, 0.35 * rz + 0.1 * sin(t * 11) * win)

      move('stick', 0, 0, 0, rx, 0, rz)
      // The joystick lies on the right bone's side, the free buttons on the left bone's.
      reach(right, -0.48 - 0.22 * sin(rz), 1.84, 0.54 + 0.22 * sin(rx), on)
      const tap = t * 5.2
      reach(
        left,
        hop(BUTTONS_X, tap / 2),
        1.8 + 0.07 * (0.5 + 0.5 * cos(tap * TAU)),
        hop(BUTTONS_Z, tap / 2) + 0.03,
        on,
      )
      const pump = 0.16 * sin(u * 13)
      raise(right, 2.6 + pump, 0.24, w * win)
      raise(left, 2.6 + pump, 0.24, w * win)

      const glow = bump(t, 0, 0.5, d - 0.8, d - 0.15)
      const flicker = 0.1 * sin(t * 9.7) + 0.08 * sin(t * 23) + 0.35 * win * sin(t * 19)
      play!.pulseLamp(1 + glow * flicker, 0.6 * glow)
    },
  }

  // Shot line in world units about the owner: q is the distance from the ball back along it.
  function lineX(q: number): number {
    return -shotSide * (CUE_OFFSET + (CUE_SPLAY * q) / shotRange)
  }

  function lineY(q: number): number {
    return 1.69 + 0.06 * q
  }

  const pool: Action = {
    pose(t, d, edge, w) {
      // The third spot mirrors the stance, so the owner still fits the cell beside the ball.
      shotSide = slotIndex === 2 ? -1 : 1
      shotRange = slotIndex === 0 ? CUE_BALL_X - place.x : abs(place.z - CUE_BALL_Z)
      const back = shotSide > 0 ? left : right
      const bridge = shotSide > 0 ? right : left
      // Two players take three shots in turn, and the second one only has the middle shot.
      const last = role === 0 ? PAIR_SHOT : SHOT_B
      const aim = (role === 1 ? 0 : bump(t, 1.2, 1.9, SHOT_A + 0.6, SHOT_A + 1.3))
        + bump(t, last - 2.2, last - 1.5, last + 0.6, last + 1.3)
      const since = t - (role !== 1 && t < 5.2 ? SHOT_A : last)
      let draw = 0.2
      if (since > -0.35) {
        sample(CUE_STROKE, since, out)
        draw = out[0]
      } else if (since > -1.55) {
        draw = 0.2 + 0.08 * (1 - cos(((since + 0.35) * TAU) / 0.6))
      }
      const watch = 1 - aim
      const cheer = bump(t, last + 2.6, last + 2.9, last + 3.3, last + 3.7)
      // A look at the other player taking aim.
      const mate = role < 0 ? 0
        : role === 0 ? bump(t, SHOT_B - 2.4, SHOT_B - 1.8, SHOT_B - 0.1, SHOT_B + 0.5)
          : bump(t, SHOT_A - 2.4, SHOT_A - 1.8, SHOT_A - 0.1, SHOT_A + 0.5)
            + bump(t, PAIR_SHOT - 2.4, PAIR_SHOT - 1.8, PAIR_SHOT - 0.1, PAIR_SHOT + 0.5)
      bend(
        w,
        0.08 * aim + 0.04 * watch,
        -shotSide * 1.3 * aim,
        shotSide * 0.1 * aim,
      )
      look(
        w,
        0.06 * aim + 0.16 * watch - 0.1 * cheer,
        shotSide * 1.1 * aim + 0.22 * sin(t * 1.3) * watch * (1 - mate) + clamp(mateTurn, -0.9, 0.9) * mate,
        shotSide * 0.12 * aim,
      )

      // The cue rests upright beside the owner or lies on the shot line.
      const shape = slotIndex === 2 ? CUE_BACK : CUE_FRONT
      const cue = props[shape.key]
      const held = CUE_HELD / (shape.tip + shape.butt)
      dir.set((shotSide * CUE_SPLAY) / shotRange, -0.06, 1).normalize()
      cueAim.setFromUnitVectors(shape.axis, dir)
      v2.set(lineX(draw), lineY(draw), shotRange - draw).addScaledVector(dir, -shape.tip * held)
      dir.set(-shotSide * 0.04, 1, -0.06).normalize()
      cueUp.setFromUnitVectors(shape.axis, dir)
      v3.set(-shotSide * 0.72, 0.03, 0.52).addScaledVector(dir, shape.butt * held)
      cue.holdPos.copy(v3).lerp(v2, aim).multiplyScalar(INV)
      cue.holdTurn.copy(cueUp).slerp(cueAim, aim)

      const hold = shotRange + draw
      v2.set(-shotSide * 0.72, 1.3, 0.5)
      v3.set(lineX(hold), lineY(hold), -draw)
      v2.lerp(v3, aim).multiplyScalar(INV)
      reachActor(back, v2, ramp(edge, 0, 0.5), GRIP)
      const rest = shotRange - 0.7
      v1.set(lineX(rest), lineY(rest) - 0.05, 0.7).multiplyScalar(INV)
      reachActor(bridge, v1, aim * w, GRIP)
      raise(bridge, 2.5, 0.2, cheer * w)

      fadeOver(cue, edge)
      cue.group.scale.set(INV * held, INV, INV)
      rollBalls(t, d)
    },
  }

  // Direction of the shot in furniture coordinates.
  function shotX(): number {
    return (shotSide * CUE_SPLAY * yawCos + shotRange * yawSin) / hypot(CUE_SPLAY, shotRange)
  }

  function shotZ(): number {
    return (shotRange * yawCos - shotSide * CUE_SPLAY * yawSin) / hypot(CUE_SPLAY, shotRange)
  }

  // Bank shots over the short side: down and back to the spot, then a harder one that runs on.
  // The second player only has the first of them, and leaves the ball on the spot.
  function rollBank(t: number, home: number): void {
    const dx = shotX()
    const dz = shotZ()
    const run = (CUSHION_Z - CUE_BALL_Z * sign(dz)) / abs(dz)
    let far = 0
    if (role === 1 || t < SHOT_B) {
      far = run * 2 * rollOut((t - (role === 1 ? SHOT_B : SHOT_A)) / 2.7)
      if (far > run) far = run * 2 - far
    } else {
      far = (run + 2) * rollOut((t - SHOT_B) / 3.2)
    }
    move('cueBall', dx * far * home, 0, (bounce(CUE_BALL_Z + dz * far, CUSHION_Z) - CUE_BALL_Z) * home)
  }

  function rollBalls(t: number, d: number): void {
    // The first player looks after the rack, and after the cue ball outside the other's shot.
    if (role === 1) {
      if (t >= SHOT_B && t < PAIR_HANDOVER) rollBank(t, 1)
      return
    }
    if (t < SHOT_A) return
    // The balls fade out where they lie and fade in on their spots.
    const isReset = t >= d - 1
    const home = isReset ? 0 : 1
    play!.fadeParts(
      slotIndex === 0 ? ALL_BALLS : CUE_BALL,
      isReset ? ramp(t, d - 1, d - 0.55) : 1 - ramp(t, d - 1.5, d - 1.05),
    )
    if (slotIndex !== 0) {
      rollBank(t, home)
      return
    }

    // Straight at the rack: the break draws back to the spot, the second shot stuns behind the front ball.
    const breakAt = SHOT_A + BREAK_RUN / SHOT_SPEED
    const last = role === 0 ? PAIR_SHOT : SHOT_B
    const secondAt = last + SECOND_RUN / SHOT_SPEED
    let far = 0
    if (t < breakAt) far = (t - SHOT_A) * SHOT_SPEED
    else if (t < last) far = BREAK_RUN * (1 - ramp(t, breakAt, breakAt + 2.3))
    else if (t < secondAt) far = (t - last) * SHOT_SPEED
    else far = SECOND_RUN + 0.12 * rollOut((t - secondAt) / 1.9)
    if (role < 0 || t < SHOT_B || t >= PAIR_HANDOVER) {
      move('cueBall', shotX() * far * home, 0, shotZ() * far * home)
    }
    if (t < breakAt) return
    const scatter = rollOut((t - breakAt) / 1.9)
    const second = rollOut((t - secondAt) / 1.9)
    for (let i = 0; i < BALLS.length; i++) {
      let x = bounce(RACK_X[i] + SCATTER_X[i] * scatter, CUSHION_X)
      let z = bounce(RACK_Z[i] + SCATTER_Z[i] * scatter, CUSHION_Z)
      if (i === 0) {
        x = bounce(x + SECOND_X * second, CUSHION_X)
        z = bounce(z + SECOND_Z * second, CUSHION_Z)
      }
      move(BALLS[i], (x - RACK_X[i]) * home, 0, (z - RACK_Z[i]) * home)
    }
  }

  // Seat frame to furniture coordinates: the seat looks along (yawSin, yawCos).
  function seatX(across: number, r: number): number {
    return across * yawCos - r * yawSin
  }

  function seatZ(across: number, r: number): number {
    return -across * yawSin - r * yawCos
  }

  const boardGame: Action = {
    pose(t, d, _edge, w) {
      // Two turns: roll, move the pawn out; roll again, move it home. Chin in hand between them.
      // Two players take these turns alternately, so each of them waits for the other in between.
      const firstFrom = role === 1 ? 0.3 + BOARD_TURN : 0.3
      const secondFrom = role < 0 ? d / 2 + 0.5 : firstFrom + BOARD_TURN * 2
      const second = t >= secondFrom - 0.3
      const u = t - (second ? secondFrom : firstFrom)
      sample(second ? BOARD_BACK : BOARD_OUT, u, out)
      const across = out[0]
      const r = out[2]
      const lean = out[3]
      const turn = out[4]
      let think = 0
      if (role < 0) {
        think = bump(t, 5.3, 5.9, secondFrom - 0.5, secondFrom)
      } else {
        think = bump(t, firstFrom + 5.1, firstFrom + 5.7, secondFrom - 0.6, secondFrom - 0.1)
          + (role === 0
            ? bump(t, secondFrom + 5.1, secondFrom + 5.7, d - 0.9, d - 0.4)
            : bump(t, 0.5, 1.1, firstFrom - 0.6, firstFrom - 0.1))
      }
      // Up from the board to the other player.
      const glance = role < 0 ? 0 : think * (0.5 + 0.5 * sin(t * 1.1 + role))
      const shake = 0.05 * bump(u, 1.2, 1.35, 1.8, 1.95) * sin(u * 34)
      const step = ramp(u, PAWN_FROM, PAWN_TO)
      const lift = 0.25 * sin(PI * step)
      bend(w, lean + 0.06 * think, turn + 0.12 * think, out[5] + 0.05 * think)
      look(
        w,
        0.2 + 0.08 * sin(t * 1.3) * think - 0.18 * glance,
        -turn * 0.55 + (0.15 * sin(t * 1.1) + 0.1) * think,
        -0.22 * think,
      )
      reach(right, seatX(across, r), out[1] + lift + shake, seatZ(across, r), w)
      reachBody(right, v3.set(0.2, 1.12, 0.61), think * w)
      const rim = 1.05 + 0.5 * lean
      reach(left, seatX(-0.6, rim), 1.85, seatZ(-0.6, rim), w)

      const gone = -PAWN_STEP * (second ? 1 - step : step)
      move(PAWNS[SEAT_PAWN[slotIndex]], gone * yawCos, lift, -gone * yawSin)
      // The dice belong to whoever's turn it is.
      if (role < 0 || (u >= 0 && u < BOARD_TURN)) rollDice(u)
    },
  }

  function rollDice(u: number): void {
    const loose = u > DICE_PICK && u < DICE_THROW + DICE_FLIGHT
    if (loose) handPoint(right, v3)
    const flight = clamp((u - DICE_THROW) / DICE_FLIGHT, 0, 1)
    const pick = ramp(u, DICE_PICK, DICE_PICK + 0.4)
    for (let i = 0; i < DICE.length; i++) {
      if (!loose) {
        move(DICE[i], 0, 0, 0)
        continue
      }
      // Offset from the resting spot to a place on top of the hand, side by side.
      const apart = i === 0 ? 0.085 : -0.085
      const hx = v3.x + apart * yawCos - DICE_X[i]
      const hy = v3.y + 0.13 - DICE_Y
      const hz = v3.z - apart * yawSin - DICE_Z[i]
      if (flight <= 0) {
        move(DICE[i], hx * pick, hy * pick + 0.2 * sin(PI * pick), hz * pick)
        continue
      }
      // Drop, two bounces, then still on the resting spot after whole turns.
      const share = (1 - flight) * (1 - flight)
      let rise = 0
      if (flight < 0.4) rise = hy * (1 - (flight / 0.4) * (flight / 0.4))
      else if (flight < 0.72) rise = 0.24 * hump((flight - 0.4) / 0.32)
      else if (flight < 0.92) rise = 0.08 * hump((flight - 0.72) / 0.2)
      const roll = share * TAU
      move(DICE[i], hx * share, rise, hz * share, roll * (i === 0 ? 2 : -2), roll, roll * (i === 0 ? 1 : 2))
    }
  }

  const projector: Action = {
    // Legs stretched out along the floor.
    legs() {
      bones!.shinL.rotation.x = 0
      bones!.shinR.rotation.x = 0
    },
    pose(t, d, _edge, w) {
      // Of two the second one reacts a little later, and they turn to each other to laugh.
      const lag = role === 1 ? 0.35 : 0
      const u = t - lag
      const first = d * 0.36
      const last = d * 0.8
      const clap = bump(u, first - 0.8, first - 0.4, first + 0.6, first + 1)
        + bump(u, last - 0.8, last - 0.4, last + 0.5, last + 0.9)
      const joke = d * 0.56
      const laugh = bump(u, joke - 0.5, joke - 0.2, joke + 0.6, joke + 1)
      const mate = role < 0 ? 0 : bump(t, joke + 0.1, joke + 0.5, joke + 1.3, joke + 1.7)
      const drift = sin(t * 0.62 + lag * 5)
      bend(w, -0.06 - 0.08 * laugh + 0.05 * clap + 0.025 * laugh * sin(t * 17), 0.04 * drift, 0.03 * drift)
      look(
        w,
        -0.2 - 0.1 * laugh + 0.14 * mate,
        0.14 * sin(t * 0.5 + lag * 3) * (1 - mate) + clamp(mateTurn, -0.9, 0.9) * mate,
        0.07 * drift,
      )
      // Hands on the thighs, clear of a skirt.
      reachActor(right, v1.set(0.33, 1.43, 0.47), w)
      reachActor(left, v1.set(-0.33, 1.43, 0.47), w)
      const apart = 0.17 + 0.16 * abs(sin(u * 12))
      reachBody(right, v3.set(apart, 0.62, 0.6), clap * w)
      reachBody(left, v3.set(-apart, 0.62, 0.6), clap * w)
      // Idle feet tip outwards by turns.
      bones!.legL.rotation.z -= 0.06 * (0.5 + 0.5 * sin(t * 1.9)) * w
      bones!.legR.rotation.z += 0.06 * (0.5 + 0.5 * sin(t * 1.9 + 1.2)) * w

      const show = bump(t, 0, 0.6, d - 0.9, d - 0.1)
      const cut = sin(t * 1.7)
      const scene = 0.16 * sign(cut) * Math.pow(abs(cut), 0.2)
      play!.tintPart('picture', 1 + show * (scene - 0.06 + 0.04 * sin(t * 13)))
      // Short of the shore on the right, which it would otherwise cut into.
      move('boat', 0.12 * sin(t * 0.9) * show, 0.018 * sin(t * 2.3) * show, 0, 0, 0, 0.035 * sin(t * 1.6) * show)
    },
  }

  const miniBar: Action = {
    // Feet tucked back from the brass rail.
    legs() {
      bones!.shinL.rotation.x = HALF_PI + 0.35
      bones!.shinR.rotation.x = HALF_PI + 0.35
    },
    pose(t, d, edge, w) {
      // Take the glass, raise it to the room or to each other, then two sips with a swirl in between.
      // Two people do not sip at the same time, and turn to each other between the sips.
      const lag = role === 1 ? 0.7 : 0
      const fetch = bump(edge, 0, 0.7, 0.9, 1.5)
      const on = ramp(edge, 0.85, 1.4)
      const toast = role < 0 ? bump(t, 1.7, 2.1, 2.5, 2.9) : bump(t, 1.7, 2.1, 2.9, 3.3)
      const first = d * 0.36 + lag
      const last = d * 0.68 + lag
      const sip = bump(t, first - 1, first - 0.4, first + 0.4, first + 1)
        + bump(t, last - 1, last - 0.4, last + 0.6, last + 1.1)
      const chat = role < 0 ? 0 : bump(t, d * 0.5 - 0.6, d * 0.5 - 0.2, d * 0.5 + 0.7, d * 0.5 + 1.1) * (1 - sip)
      const mate = max(toast, chat)
      const sway = sin(t * 1.25 + lag * 2)
      const far = slotIndex === 0
      bend(
        w,
        (far ? 0.2 : 0.3) * fetch + (0.05 - 0.12 * sip) * (1 - fetch),
        (far ? 0.38 : 0.2) * fetch + (0.05 * sway + (0.3 * toast + 0.15 * chat) * mateTurn) * on,
        (far ? 0.34 : 0) * fetch + 0.035 * sway * on,
      )
      look(
        w,
        0.14 * fetch + (0.04 - 0.22 * sip) * on,
        -0.3 * fetch
          + (role < 0
            ? 0.24 * sin(t * 0.8) * (1 - sip) - 0.16 * sip
            : 0.24 * sin(t * 0.8) * (1 - sip) * (1 - mate) - 0.16 * sip + 0.65 * mateTurn * mate) * on,
        0.06 * sway * on,
      )
      const glass = props[GLASSES[slotIndex]]
      reach(left, GLASS_X[slotIndex], 2.03, 0.08, ramp(edge, 0.05, 0.7), GRIP)
      // The glass is in the left hand, which the second person has to hold across towards the first.
      v3.set(-0.42 + (role === 1 ? 0.2 : 0.02) * toast + 0.2 * sip, 0.62 + 0.3 * toast + 0.45 * sip, 0.66 + 0.06 * toast + 0.04 * sip)
      reachBody(left, v3, on, GRIP)
      reach(right, place.x - 0.58, 2.06, 0.25, w * (1 - 0.6 * fetch))
      // Level, with a small swirl, and tipped to the mouth for a sip.
      q2.setFromEuler(euler.set(
        (-0.62 * sip + 0.05 * sin(t * 2.7)) * on, 0, 0.05 * cos(t * 2.7) * on, 'XYZ',
      ))
      holdLevel(glass, q2)
      carry(glass, edge >= GLASS_SWAP_SEC, ramp(edge, GLASS_SWAP_SEC, GLASS_SWAP_SEC + 0.45))
    },
  }

  // --- Fitness & crafts ---

  // Running on the spot, on top of the base gait.
  function runOnSpot(t: number, d: number, w: number): void {
    const { body, left: armL, right: armR } = bones!
    // The base gait swings the arms by 0.163. Take its phase and pump harder.
    const swing = clamp(armL.rotation.x / 0.163, -1, 1)
    const mid = d * 0.55
    const wipe = bump(t, mid - 0.7, mid - 0.3, mid + 0.4, mid + 0.8)
    body.rotation.x += (0.12 + 0.03 * abs(swing)) * w
    body.rotation.y -= 0.1 * swing * w
    look(w, 0.04 + 0.04 * abs(swing) + 0.06 * sin(t * 0.9), 0.1 * swing, 0.03 * swing)
    armL.rotation.x += (0.62 * swing - 0.22) * w
    armR.rotation.x += (-0.62 * swing - 0.22) * w
    armL.rotation.z -= 0.04 * w
    armR.rotation.z += 0.04 * w
    reachBody(right, v3.set(0.3 - 0.06 * sin(t * 10), 1.28, 0.6), wipe * w)
  }

  const treadmill: Action = {
    pose(t, d, _edge, w, frame) {
      runOnSpot(t, d, w)

      // The planted foot travels 0.90 of the stride, and the belt with it. Identical bars let it stop on a pitch.
      const run = frame.distance * OWNER_SCALE
      const easeFrom = frame.duration - GAIT_EASE_SEC
      if (t < easeFrom) beltRest = -1
      else if (beltRest < 0) {
        const stop = run + TREADMILL_GAIT * GAIT_EASE_SEC * 0.5 * OWNER_SCALE
        beltRest = round(stop / TREAD_PITCH) * TREAD_PITCH
      }
      const belt = beltRest < 0 ? run : run + (beltRest - run) * ramp(t, easeFrom, d)
      for (let i = 0; i < TREADS.length; i++) {
        const rest = (i - 3) * TREAD_PITCH
        const x = ((((rest - belt - TREAD_MIN) % TREAD_LOOP) + TREAD_LOOP) % TREAD_LOOP) + TREAD_MIN
        move(TREADS[i], x - rest, 0, 0)
      }
    },
  }

  // Height of the wheel's running floor under x: the highest of the planks around it.
  function plankTop(x: number, angle: number): number {
    let top = -Infinity
    for (let i = -2; i <= 2; i++) {
      const a = i * PLANK_PITCH - (angle % PLANK_PITCH)
      top = max(top, WHEEL_Y + (x * sin(a) - WHEEL_R) / cos(a))
    }
    return top
  }

  const hamsterWheel: Action = {
    pose(t, d, _edge, w, frame) {
      runOnSpot(t, d, w)
      // The floor keeps up with the planted foot. Its speed is off by up to 3%, so that the whole run ends where the
      // wheel looks as it did at rest.
      const easeFrom = frame.duration - GAIT_EASE_SEC
      const whole = TREADMILL_GAIT * easeFrom * OWNER_SCALE / WHEEL_R
      const stop = max(1, round(whole / WHEEL_STOP)) * WHEEL_STOP
      const run = frame.distance * OWNER_SCALE / WHEEL_R * (stop / whole)
      const angle = run + (stop - run) * ramp(t, easeFrom, d)
      move('wheel', 0, 0, 0, 0, 0, -angle)
      // The floor rises ahead and behind, and the feet with it.
      const { hips, legL, legR } = bones!
      for (const leg of [legL, legR]) {
        const s = sin(leg.rotation.x)
        const c = cos(leg.rotation.x)
        let lift = 0
        for (const sole of [HEEL_Z, TOE_Z]) {
          const x = place.x + (sole * c - HIP_HEIGHT * s) * OWNER_SCALE
          const y = place.y + (hips.position.y + leg.position.y - HIP_HEIGHT * c - sole * s) * OWNER_SCALE
          lift = max(lift, plankTop(x, angle) - y)
        }
        leg.position.y += lift * INV
      }
    },
  }

  function crankAngle(t: number, d: number): number {
    return spin(t, d, 1.4) * max(1, round(d * 1.1)) * TAU
  }

  // Two-bone leg: hip and knee bend in one plane, tipped outwards by the splay.
  function pushPedal(leg: T.Bone, shin: T.Bone, side: number, x: number, y: number): void {
    const ahead = (x - place.x) * INV
    const up = (y + PEDAL_TREAD - place.y) * INV - bones!.hips.position.y
    const down = hypot(FOOT_SPLAY, up)
    const far = clamp(hypot(down, ahead), LOWER_LEG - THIGH + 1e-3, LOWER_LEG + THIGH - 1e-3)
    const aimAt = atan2(ahead, down)
    const atHip = acos(clamp((THIGH * THIGH + far * far - LOWER_LEG * LOWER_LEG) / (2 * THIGH * far), -1, 1))
    const atFoot = acos(clamp((LOWER_LEG * LOWER_LEG + far * far - THIGH * THIGH) / (2 * LOWER_LEG * far), -1, 1))
    const thigh = aimAt + atHip
    const lower = aimAt - atFoot - FOOT_ANGLE
    q1.setFromAxisAngle(AXIS_Z, side * atan2(FOOT_SPLAY, -up))
    q2.setFromAxisAngle(AXIS_X, -thigh)
    leg.quaternion.multiplyQuaternions(q1, q2)
    shin.rotation.set(thigh - lower, 0, 0)
  }

  const spinBike: Action = {
    legs(t, d) {
      // Facing +X puts the right bone's leg at -Z, over pedalL.
      const a = crankAngle(t, d)
      const x = CRANK_R * sin(a)
      const y = CRANK_R * cos(a)
      pushPedal(bones!.legR, bones!.shinR, 1, CRANK_X + x, CRANK_Y + y)
      pushPedal(bones!.legL, bones!.shinL, -1, CRANK_X - x, CRANK_Y - y)
    },
    pose(t, d, _edge, w) {
      const a = crankAngle(t, d)
      const x = CRANK_R * sin(a)
      const y = CRANK_R * (cos(a) - 1)
      move('crank', 0, 0, 0, 0, 0, -a)
      move('pedalL', x, y, 0)
      move('pedalR', -x, -y, 0)
      move('flywheel', 0, 0, 0, 0, 0, -a * 2)
      // Sprint, ease off with one arm shaken loose, sprint again.
      const loose = bump(t, d * 0.46, d * 0.5, d * 0.62, d * 0.68)
      const rock = sin(a)
      bend(w, 0.38 + 0.05 * cos(a * 2) * (1 - loose) - 0.07 * loose, 0.04 * rock, (0.06 - 0.03 * loose) * rock)
      look(w, -0.14 + 0.05 * cos(a * 2) + 0.1 * loose, 0.25 * loose, -0.05 * rock)
      reach(left, 0.26, 1.82, 0.38, w)
      reach(right, 0.26, 1.82, -0.38, w * (1 - loose))
      raise(right, 0.25 + 0.16 * sin(t * 12), 0.3 + 0.08 * cos(t * 12), w * loose)
    },
  }

  const dumbbells: Action = {
    pose(t, d, edge, w) {
      // Twist back for each weight, lift them in turn, then press both overhead twice.
      sample(DUMBBELL_TWIST, edge, out)
      const twist = out[0]
      const fetch = 1 - ramp(edge, 1.2, 1.8)
      const from = 2.1
      const pressFrom = d - 5
      const reps = max(1, round((pressFrom - from) / 2.3))
      const swing = sin(clamp((t - from) / (pressFrom - from), 0, 1) * reps * TAU)
      const curlR = Math.pow(max(0, swing), 0.8)
      const curlL = Math.pow(max(0, -swing), 0.8)
      const rack = bump(t, pressFrom, pressFrom + 0.6, d - 2.3, d - 1.8)
      const press = bump(t, pressFrom + 0.7, pressFrom + 1.2, pressFrom + 1.4, pressFrom + 1.8)
        + bump(t, pressFrom + 1.85, pressFrom + 2.3, d - 2.6, d - 2.15)
      bend(w, -0.13 * fetch - 0.05 * (curlL + curlR) - 0.06 * rack, twist, 0.06 * (curlR - curlL))
      look(w, 0.1 * (curlL + curlR) * (1 - fetch) - 0.12 * press, 0.4 * twist + 0.18 * (curlR - curlL))

      reach(right, -0.48, 1.53, -0.34, bump(edge, 0.05, 0.55, 0.65, SECOND_SWAP_SEC), GRIP)
      reach(left, -0.96, 1.515, -0.34, bump(edge, 0.6, SECOND_SWAP_SEC - 0.05, 1.25, 1.8), GRIP)
      const strain = 0.03 * sin(t * 21) * press
      const work = w * (1 - fetch)
      raise(right, 1.8 * curlR + 1.45 * rack + 1.3 * press + strain, 0.05 + 0.2 * rack, work)
      raise(left, 1.8 * curlL + 1.45 * rack + 1.3 * press - strain, 0.05 + 0.2 * rack, work)
      carry(props.db2, edge >= SWAP_SEC, ramp(edge, SWAP_SEC, SWAP_SEC + 0.5))
      carry(props.db1, edge >= SECOND_SWAP_SEC, ramp(edge, SECOND_SWAP_SEC, SECOND_SWAP_SEC + 0.5))
    },
  }

  const sewing: Action = {
    pose(t, d, _edge, w) {
      // Three seams. The cloth feeds in under the needle, then slides back while the owner checks it.
      const len = d / 3
      const u = (t % len) / len
      const stitch = bump(u, 0.12, 0.2, 0.62, 0.68)
      const check = bump(u, 0.66, 0.74, 0.86, 0.96)
      const feed = -0.12 * ramp(u, 0.14, 0.66) * (1 - ramp(u, 0.78, 0.98))
      const jog = 0.012 * sin(t * 6.1) * stitch
      bend(w, 0.45 + 0.05 * check, 0.35, -0.2 + 0.03 * check)
      look(w, 0.16 + 0.08 * check, 0.02 + 0.12 * sin(t * 2.4) * check, 0.1 + 0.16 * check)
      const y = 1.98 + 0.05 * check
      reach(right, -0.97 + jog, y, 0.12 + feed, w)
      reach(left, -0.57 + jog, y, 0.12 + feed, w)
      // The treadle foot works while the needle runs.
      bones!.shinR.rotation.x -= 0.13 * (0.5 + 0.5 * sin(t * 9)) * stitch * w
      move('fabric', jog, 0, feed)
      move('needle', 0, 0.09 * (0.5 - 0.5 * cos(t * TAU * 5)) * stitch, 0)
    },
  }

  const loom: Action = {
    pose(t, d, _edge, w) {
      // The shuttle goes across and back, about 1.5 s each way. After every pass the hand that sent it takes the
      // beater, beats the thread in and returns to its end, where the shuttle arrives next.
      const passes = 2 * max(1, round((d - 2) / 3))
      const share = clamp((t - 1) / (d - 2), 0, 1) * passes
      const pass = min(floor(share), passes - 1)
      const u = share - pass
      // The right bone's side is at -X, where the shuttle lies at rest.
      const side = pass % 2 === 0 ? 1 : -1
      const fly = ramp(u, 0.06, 0.36)
      const pull = bump(u, 0.2, 0.4, 0.86, 1)
      const beat = bump(u, 0.46, 0.6, 0.66, 0.84)
      const swing = 0.07 * beat
      const shuttleX = side * SHUTTLE_X * (2 * fly - 1)
      move('shuttle', shuttleX + SHUTTLE_X, 0, 0)
      move('beater', 0, 0, 0, swing)

      bend(w, 0.24 - 0.05 * beat, side * (0.16 * beat - 0.1 * pull))
      look(w, 0.12 + 0.05 * beat, -0.42 * shuttleX * (1 - 0.6 * beat), 0.05 * sin(t * 1.1))
      for (const arm of [left, right]) {
        const sends = arm.side === side
        // Up from the shuttle while it is on its way or on the other side.
        const away = sends ? ramp(u, 0.06, 0.16) : 1 - ramp(u, 0.28, 0.36)
        const k = sends ? pull : 0
        const y = SHUTTLE_PALM + 0.08 * away
        const handleY = HINGE_Y + HANDLE_UP * cos(swing) - HANDLE_AHEAD * sin(swing)
        const handleZ = HINGE_Z + HANDLE_UP * sin(swing) + HANDLE_AHEAD * cos(swing)
        reach(
          arm,
          -arm.side * (SHUTTLE_X + (HANDLE_X - SHUTTLE_X) * k),
          y + (handleY - y) * k + 0.1 * hump(k),
          SHUTTLE_Z + (handleZ - SHUTTLE_Z) * k,
          w,
        )
      }
      // The feet change the heddles by turns.
      const tread = side > 0 ? bones!.shinR : bones!.shinL
      tread.rotation.x -= 0.14 * beat * w
    },
  }

  const succulents: Action = {
    pose(t, _d, _edge, _w, frame) {
      // The robot's action brings its own ease, can and droplets.
      wateringState.elapsed = t
      wateringState.progress = clamp(t / max(0.1, frame.duration), 0, 1)
      watering!.pose(wateringState)
    },
  }

  // --- Sofas ---

  // Turns the torso and the head outright, unlike bend and look, so one pastime can fade into another.
  function poseTorso(w: number, lean: number, turn: number, tilt = 0): void {
    bones!.body.quaternion.slerp(q1.setFromEuler(euler.set(lean, turn, tilt, 'XYZ')), w)
  }

  function poseHead(w: number, nod: number, turn: number, tilt = 0): void {
    bones!.head.quaternion.slerp(q1.setFromEuler(euler.set(nod, turn, tilt, 'YXZ')), w)
  }

  // Faces a bearing. The body takes a small share and comes off the backrest as it turns.
  function face(w: number, bearing: number, nod: number, lean: number, tilt = 0): void {
    const turn = clamp(bearing * 0.3, -BODY_TURN, BODY_TURN)
    poseTorso(w, lean + 0.5 * abs(turn), turn, tilt * 0.4)
    poseHead(w, nod - lean, clamp(bearing - turn, -HEAD_TURN, HEAD_TURN), tilt)
  }

  // Splits the time into reactions of about three seconds, starting at a random one.
  function cue(t: number, d: number): void {
    const room = d - CUE_FROM - 1.4
    const n = max(1, round(room / CUE_SEC))
    const len = room / n
    const i = clamp(floor((t - CUE_FROM) / len), 0, n - 1)
    // Two people on a sofa are half the list apart.
    cueKind = (i + floor(pick * 7919) + (role === 1 ? 3 : 0)) % CUE_COUNT
    cueTime = t - CUE_FROM - i * len
  }

  function onCue(kind: number): number {
    return cueKind === kind ? bump(cueTime, 0.2, 0.7, 1.7, 2.3) : 0
  }

  // Sideways spread of a raised arm, less with someone in the next seat.
  function elbowRoom(spread: number): number {
    return role < 0 ? spread : spread * 0.35
  }

  // Turns from a bearing towards the other person.
  function toMate(bearing: number, share: number): number {
    return role < 0 ? bearing : bearing + (mateTurn - bearing) * share
  }

  // On the thighs, or on the sides of the pillow.
  function restHand(arm: Arm, lift: number, w: number): void {
    reachActor(arm, v1.set(arm.side * (useId === PILLOW_SOFA ? 0.42 : 0.33), 1.43 + lift, 0.47), w)
  }

  function clapHands(t: number, w: number): void {
    const apart = 0.17 + 0.16 * abs(sin(t * 12))
    reachBody(right, v3.set(apart, 0.93, 0.64), w)
    reachBody(left, v3.set(-apart, 0.93, 0.64), w)
  }

  // Covers a yawn with the hand on the side the head is turned to.
  function coverMouth(bearing: number, w: number): void {
    const arm = bearing < 0 ? left : right
    const turn = clamp(bearing * 0.7, -HEAD_TURN, HEAD_TURN)
    reachBody(arm, v3.set(arm.side * 0.28 + 0.3 * sin(turn), 1.1, 0.66), w)
  }

  // Lifts a leg off the seat from the hip.
  function liftLeg(leg: T.Bone, lift: number): void {
    leg.rotation.x -= lift
  }

  // The pillow lies on the lap and follows the belly.
  function hugPillow(amount: number): void {
    const { x, y } = bones!.body.rotation
    move(
      'pillow',
      (PILLOW_X + PILLOW_AHEAD * sin(y)) * amount,
      PILLOW_Y * amount,
      (PILLOW_Z + PILLOW_UP * max(0, sin(x))) * amount,
      (PILLOW_TILT + max(0, x)) * amount,
      (PILLOW_TURN + y) * amount,
      PILLOW_TILT * amount,
    )
  }

  function relax(t: number, w: number): void {
    // Stretch, look about, yawn, sink back, pat the thighs, doze off and start.
    const { lean } = SOFAS[useId][slotIndex]
    const stretch = onCue(0)
    const glance = onCue(1)
    const yawn = onCue(2)
    const sink = onCue(3)
    const pat = onCue(4)
    const doze = onCue(5)
    const breath = sin(t * 1.3)
    face(
      w,
      0.16 * sin(t * 0.55) * (1 - doze) + glance * (role < 0 ? 0.75 * sin(cueTime * 2.4) : mateTurn),
      0.03 * breath - 0.2 * stretch - 0.24 * yawn - 0.16 * sink + 0.42 * doze,
      lean + 0.012 * breath + 0.1 * pat + 0.04 * stretch,
      0.05 * sin(t * 0.4) + 0.12 * doze,
    )
    const beat = 0.09 * abs(sin(cueTime * 7)) * pat
    restHand(right, beat, w)
    restHand(left, 0.09 * pat - beat, w)
    coverMouth(1, w * yawn)
    raise(right, 2.7 + 0.08 * sin(t * 9), elbowRoom(0.2), w * stretch)
    raise(left, 2.7 + 0.08 * sin(t * 9 + 1), elbowRoom(0.2), w * max(stretch, 0.75 * yawn))
    liftLeg(bones!.legR, 0.05 * (0.5 + 0.5 * sin(t * 1.6)) * w)
  }

  function watch(t: number, w: number): void {
    // Laugh, edge closer, clap, yawn, cheer, kick the feet with glee.
    const { lean } = SOFAS[useId][slotIndex]
    const laugh = onCue(0)
    const tense = onCue(1)
    const clap = onCue(2)
    const yawn = onCue(3)
    const cheer = onCue(4)
    const kick = onCue(5)
    const calm = 1 - max(laugh, tense, clap, yawn, cheer, kick)
    face(
      w,
      toMate(deviceTurn + 0.04 * sin(t * 0.7), 0.8 * laugh),
      deviceNod + 0.02 * sin(t * 1.3) - 0.2 * laugh - 0.28 * yawn - 0.06 * cheer + 0.05 * tense * sin(cueTime * 5),
      lean + 0.04 * laugh * sin(t * 17) + 0.42 * tense + 0.12 * clap + 0.2 * cheer + 0.06 * kick,
      0.05 * sin(t * 0.45) * calm + 0.09 * laugh * sin(t * 8.5) + 0.07 * kick * sin(t * 6),
    )
    // One hand slaps the thigh when laughing, both grip the knees when it gets exciting.
    restHand(right, 0.2 * laugh * abs(sin(cueTime * 6)), w)
    restHand(left, 0, w)
    reachActor(right, v1.set(0.4, 1.46, 0.62), w * tense)
    reachActor(left, v1.set(-0.4, 1.46, 0.62), w * tense)
    clapHands(t, w * max(clap, 0.8 * kick))
    coverMouth(deviceTurn, w * yawn)
    raise(deviceTurn < 0 ? left : right, 2.4 + 0.35 * sin(cueTime * 11), elbowRoom(0.18), w * cheer)
    const swing = sin(t * 9)
    liftLeg(bones!.legL, (0.17 * max(0, swing) * kick + 0.05 * laugh * abs(sin(t * 8.5))) * w)
    liftLeg(bones!.legR, (0.17 * max(0, -swing) * kick + 0.04 * calm * (0.5 + 0.5 * sin(t * 1.7))) * w)
  }

  function listen(t: number, d: number, w: number): void {
    // Savour with the head back, drum on the thighs, conduct, look over at the record, sway, tap along.
    const { lean } = SOFAS[useId][slotIndex]
    const savour = onCue(0)
    const drum = onCue(1)
    const conduct = onCue(2)
    const peek = onCue(3)
    const sway = onCue(4)
    const beat = t * LISTEN_BEATS
    const pulse = cos(beat * TAU)
    const phrase = sin(beat * HALF_PI)
    face(
      w,
      toMate(deviceTurn * (0.18 + 0.72 * peek) + 0.1 * phrase * (1 - peek), 0.8 * onCue(5)),
      (0.045 + 0.065 * pulse) * (1 - 0.8 * savour) - 0.3 * savour + deviceNod * peek,
      lean + 0.01 * pulse + 0.1 * drum + 0.08 * conduct,
      0.07 * phrase + 0.09 * phrase * sway,
    )
    const tap = 0.045 * max(0, pulse)
    restHand(right, tap + 0.13 * drum * max(0, pulse), w)
    restHand(left, 0.13 * drum * max(0, -pulse), w)
    // The armchair has an armrest within reach of the fingers.
    if (useId === PILLOW_SOFA) reach(right, 0.72, 1.48 + 1.4 * tap, 0.17, w * (1 - drum))
    raise(right, 1.55 + 0.3 * cos(beat * PI), elbowRoom(0.12 + 0.3 * sin(beat * PI)), w * conduct)
    liftLeg(bones!.legR, 0.09 * max(0, pulse) * w)
    liftLeg(bones!.legL, 0.09 * max(0, -pulse) * sway * w)
    // One set of notes is enough for two.
    if (companion && role !== 1) playNotes(t, d, speakers[0].x, speakers[0].y, speakers[0].z, 0.3, speakers[1])
  }

  // A kick on every whole beat that dies away before the next.
  function thump(beat: number): number {
    const fade = 1 - (beat - floor(beat))
    return fade * fade
  }

  function moveDeck(name: string, z: number, rx: number, ry: number, scale = 1): void {
    partPose.x = 0
    partPose.y = 0
    partPose.z = z
    partPose.rx = rx
    partPose.ry = ry
    partPose.rz = 0
    partPose.scale = scale
    companion!.play.movePart(name, partPose)
  }

  function playRecord(t: number, d: number): void {
    // Lift, swing over, set down, creep inwards, and the same way back.
    const lift = ARM_RAISED * (ramp(t, 0.6, 0.95) - ramp(t, d - 0.8, d - 0.45))
      + (ARM_DOWN - ARM_RAISED) * (ramp(t, 1.55, 1.9) - ramp(t, d - 1.75, d - 1.4))
    const groove = ARM_OUTER + (ARM_INNER - ARM_OUTER) * clamp((t - 1.9) / max(1, d - 3.65), 0, 1)
    moveDeck('arm', 0, lift, groove * bump(t, 0.95, 1.55, d - 1.4, d - 0.8))
    // Whole turns, so the marks on the label end where they started.
    const run = d - 0.7
    moveDeck('record', 0, 0, -spin(t - 0.4, run, 1.5) * round(RECORD_SPEED * (run - 1.5)) * TAU)
    const loud = bump(t, 1.9, 2.2, d - 1.75, d - 1.5)
    const kickL = loud * thump(t * LISTEN_BEATS)
    const kickR = loud * thump(t * LISTEN_BEATS + 0.5)
    moveDeck('coneL', 0.03 * kickL, 0, 0, 1 + 0.06 * kickL)
    moveDeck('coneR', 0.03 * kickR, 0, 0, 1 + 0.06 * kickR)
  }

  const lounge: Action = {
    legs() {
      const { legL, legR, shinL, shinR } = bones!
      const { knee } = SOFAS[useId][slotIndex]
      const splay = knee > 0 ? 0.08 : 0.04
      legL.rotation.set(-HALF_PI - 0.03, 0, -splay)
      legR.rotation.set(-HALF_PI - 0.03, 0, splay)
      shinL.rotation.set(knee, 0, 0)
      shinR.rotation.set(knee, 0, 0)
    },
    pose(t, d, _edge, w) {
      cue(t, d)
      const on = pastime === 'rest' ? 0 : companion ? 1 : 1 - ramp(t, lostAt, lostAt + 0.7)
      if (on < 1) relax(t, w)
      if (on > 0 && pastime === 'watch') watch(t, w * on)
      if (on > 0 && pastime === 'listen') listen(t, d, w * on)
      if (companion && pastime === 'watch') {
        companion.play.showScreen(bump(t, 0.6, 1.1, d - 0.8, d - 0.3), floor(pick * TV_PROGRAMS.length), t)
      }
      if (companion && pastime === 'listen') playRecord(t, d)
      if (useId === PILLOW_SOFA) hugPillow(1)
    },
  }

  // Two people talk in turns: one gestures while the other nods, or laughs at every third remark.
  function converse(t: number, d: number, w: number, lean: number): void {
    const turns = max(2, round(d / TALK_SEC))
    const len = d / turns
    const i = clamp(floor(t / len), 0, turns - 1)
    const u = t - i * len
    const kind = (i + floor(pick * 7919)) % TALK_KINDS
    const on = bump(u, 0.15, 0.6, len - 0.6, len - 0.1)
    const speaks = i % 2 === role
    const say = speaks ? on : 0
    const laugh = !speaks && kind === 2 ? on : 0
    const nod = !speaks && kind !== 2 ? on : 0
    face(
      w,
      // The speaker looks away now and then.
      mateTurn + 0.16 * sin(u * 1.9) * say,
      0.02 * sin(t * 1.3) + 0.05 * say * sin(u * 5.2) + 0.08 * nod * (1 - cos(u * 6.5)) - 0.14 * laugh,
      lean + 0.012 * sin(t * 1.4) + 0.06 * say + 0.03 * laugh * sin(t * 17),
      0.04 * sin(t * 0.5) + 0.07 * say * sin(u * 2.3) + 0.06 * laugh * sin(t * 8.5),
    )
    // The hand away from the other person does most of the talking.
    const arm = mateTurn > 0.2 ? left : right
    restHand(right, 0, w)
    restHand(left, 0, w)
    restHand(arm, 0.14 * abs(sin(u * 6)), w * laugh)
    if (say <= 0) return
    if (kind === 0) {
      // An open palm that goes up and down with the words.
      reachBody(arm, v3.set(arm.side * 0.32, 0.84 + 0.07 * sin(u * 5.2), 0.65), w * say)
    } else if (kind === 1) {
      // Both hands show the size of something.
      const apart = 0.32 + 0.1 * sin(u * 4.2)
      reachBody(right, v3.set(apart, 0.8, 0.62), w * say)
      reachBody(left, v3.set(-apart, 0.8, 0.62), w * say)
    } else {
      // Small circles drawn in the air.
      reachBody(arm, v3.set(arm.side * (0.34 + 0.08 * sin(u * 4.6)), 1.04 + 0.08 * cos(u * 4.6), 0.6), w * say)
    }
  }

  const sofaTalk: Action = {
    legs: lounge.legs,
    pose(t, d, _edge, w) {
      converse(t, d, w, SOFAS[useId][slotIndex].lean)
    },
  }

  const tableTalk: Action = {
    pose(t, d, _edge, w) {
      converse(t, d, w, TABLE_LEAN)
    },
  }

  // Companion-local coordinates to actor space at the use spot.
  function fromDevice(setting: UseSetting, x: number, y: number, z: number, into: T.Vector3): T.Vector3 {
    const { wx, wz, yaw } = setting.companion!
    const dx = wx + x * cos(yaw) + z * sin(yaw) - setting.wx
    const dz = wz - x * sin(yaw) + z * cos(yaw) - setting.wz
    const cs = cos(setting.yaw)
    const sn = sin(setting.yaw)
    return into.set((dx * cs - dz * sn) * INV, (y - place.y) * INV, (dx * sn + dz * cs) * INV)
  }

  function placeCompanion(setting: UseSetting): void {
    companion = talking ? null : setting.companion
    pastime = 'rest'
    lostAt = Infinity
    if (!companion) return
    const device = DEVICES[companion.id]
    pastime = device.kind
    fromDevice(setting, 0, device.y, device.z, v1)
    deviceTurn = clamp(atan2(v1.x, v1.z), -BODY_TURN - HEAD_TURN, BODY_TURN + HEAD_TURN)
    deviceNod = clamp(atan2(EYE_HEIGHT - v1.y, hypot(v1.x, v1.z)), -0.1, 0.35)
    fromDevice(setting, -SPEAKER_X, SPEAKER_Y, SPEAKER_Z, speakers[0])
    fromDevice(setting, SPEAKER_X, SPEAKER_Y, SPEAKER_Z, speakers[1])
  }

  // --- Meals ---

  // Something on the tray that goes into a hand.
  type Ware = {
    arm: Arm
    // Its place and turn on the tray, in actor space.
    readonly rest: T.Vector3
    readonly turn: T.Quaternion
    held: boolean
    // Lean of the body that brings the hand to it.
    lean: number
  }
  const ware = (): Ware => ({
    arm: right, rest: new T.Vector3(), turn: new T.Quaternion(), held: false, lean: 0,
  })
  const fork = ware()
  const cup = ware()

  // Lean that puts a grip point within the arm's length once the body has turned its shoulder forward.
  function leanFor(arm: Arm, grip: T.Vector3): number {
    const ahead = abs(arm.rest.x) * sin(TABLE_TWIST)
    const shoulder = hypot(arm.rest.y, ahead)
    const y = grip.y - HIP_HEIGHT
    const far = hypot(y, grip.z)
    const across = grip.x - arm.rest.x * cos(TABLE_TWIST)
    const share = (far * far + shoulder * shoulder + across * across - TABLE_ARM * TABLE_ARM) / (2 * shoulder * far)
    return clamp(atan2(grip.z, y) - acos(clamp(share, -1, 1)) - atan2(ahead, arm.rest.y), 0, 0.5)
  }

  function isHot(): boolean {
    return meal!.menu === 'tea' || meal!.menu === 'coffee'
  }

  function courseSec(kind: number): number {
    return kind === SIP && isHot() ? TEA_SIP_SEC : COURSE_SEC[kind]
  }

  function forkAim(aim: readonly [number, number, number], into: T.Vector3): T.Vector3 {
    return into.set(aim[0] * fork.arm.side, aim[1], aim[2])
  }

  function layTable(d: number): void {
    const { root: tray, menu } = meal!
    bones!.root.updateWorldMatrix(true, false)
    tray.updateWorldMatrix(true, true)
    toSeat.copy(bones!.root.matrixWorld).invert()
    m1.multiplyMatrices(toSeat, meal!.utensil.matrixWorld).decompose(fork.rest, fork.turn, v1)
    m1.multiplyMatrices(toSeat, meal!.cup.matrixWorld).decompose(cup.rest, cup.turn, v1)
    plateAt.copy(meal!.plate).applyMatrix4(tray.matrixWorld).applyMatrix4(toSeat)
    // Each hand takes what lies on its own side.
    fork.arm = fork.rest.x < 0 ? left : right
    cup.arm = fork.arm === left ? right : left
    fork.lean = leanFor(fork.arm, fork.rest)
    cup.lean = leanFor(cup.arm, cup.rest)
    plateLean = leanFor(fork.arm, v1.copy(plateAt).addScaledVector(forkAim(FORK_ON_PLATE, v2), -FORK_REACH))

    courses = menu === 'tea' ? MENU_TEA
      : menu === 'coffee' || menu === 'glass' ? MENU_DRINK
      : menu === 'steak' ? MENU_STEAK
        : d > LONG_MEAL_SEC ? MENU_LONG : MENU_SHORT
    let total = 0
    biteCount = 0
    sipCount = 0
    for (const kind of courses) {
      total += courseSec(kind)
      if (kind === BITE) biteCount++
      if (kind === SIP) sipCount++
    }
    coursePace = d / total
    laid = true
  }

  // Actor space to body space. Set bodyInv first.
  function toBody(p: T.Vector3): T.Vector3 {
    return p.sub(bones!.hips.position).applyQuaternion(bodyInv)
  }

  // Mouth in body space for the current head pose.
  function mouth(into: T.Vector3): T.Vector3 {
    return into.set(0, MOUTH_Y, MOUTH_Z).applyQuaternion(bones!.head.quaternion).add(bones!.head.position)
  }

  // Hangs a ware on its hand. `k` carries it from the tray into the grip, `turn` is in actor space.
  function hang(item: Ware, object: T.Group, k: number, turn: T.Quaternion): void {
    const { bone, side } = item.arm
    if (!item.held) {
      item.held = true
      bone.add(object)
      object.scale.setScalar(INV)
    }
    q2.copy(bone.quaternion).invert()
    toBody(v1.copy(item.rest)).sub(bone.position).applyQuaternion(q2)
    object.position.copy(v1).lerp(v2.set(side * GRIP_X, GRIP_Y, GRIP_Z), k)
    object.quaternion.copy(q2).multiply(bodyInv).multiply(q1.copy(item.turn).slerp(turn, k))
  }

  const dine: Action = {
    pose(t, d, _edge, w) {
      if (!laid) layTable(d)
      const { menu, rim, showUtensil } = meal!
      let from = 0
      let index = 0
      let bites = 0
      let sips = 0
      let inHand = false
      for (; index < courses.length - 1; index++) {
        const passed = courses[index]
        const until = from + courseSec(passed) * coursePace
        if (t < until) break
        from = until
        if (passed === BITE) bites++
        else if (passed === SIP) sips++
        else if (passed === TAKE) inHand = true
        else if (passed === DROP) inHand = false
      }
      const kind = courses[index]
      const s = t - from
      const u = clamp(s / (courseSec(kind) * coursePace), 0, 1)

      // Cutlery: hand on its way to it, out of the tray, over the plate, at the mouth.
      let forkReach = inHand ? 1 : 0
      let forkOut = forkReach
      let forkTaken = inHand
      let forkGrab = 0
      let onPlate = 0
      let atMouth = 0
      let saw = 0
      let chew = 0
      let sticksUp = 0
      let cupReach = 0
      let cupOut = 0
      let cupTaken = false
      let cupGrab = 0
      let cupUp = 0
      let tilt = 0
      let blow = 0
      let gaze = 0
      let cheer = 0
      let full = 0

      if (kind === GAZE) {
        gaze = bump(u, 0, 0.25, 0.4, 0.6)
        cheer = bump(u, 0.42, 0.55, 0.85, 1)
      } else if (kind === TAKE) {
        forkReach = ramp(u, 0, 0.45)
        forkTaken = u >= 0.45
        forkOut = ramp(u, 0.45, 1)
        forkGrab = bump(u, 0, 0.42, 0.5, 1)
      } else if (kind === DROP) {
        forkReach = 1 - ramp(u, 0.6, 1)
        forkTaken = u < 0.55
        forkOut = 1 - ramp(u, 0, 0.52)
        forkGrab = bump(u, 0, 0.5, 0.58, 1)
      } else if (kind === CUT) {
        onPlate = bump(u, 0, 0.24, 0.84, 1)
        saw = 0.07 * sin(clamp((u - 0.24) / 0.6, 0, 1) * TAU * 2)
      } else if (kind === BITE) {
        onPlate = bump(u, 0, 0.2, 0.32, 0.46)
        atMouth = bump(u, 0.42, 0.6, 0.72, 0.88)
        chew = bump(u, 0.68, 0.76, 0.92, 1)
        saw = 0.05 * sin(clamp((u - 0.18) / 0.16, 0, 1) * PI)
        if (menu === 'noodles') sticksUp = 0.22 * bump(u, 0.3, 0.44, 0.48, 0.62)
      } else if (kind === SIP) {
        const hot = isHot()
        cupReach = bump(u, 0, 0.16, 0.88, 1)
        cupTaken = u >= 0.18 && u < 0.87
        cupOut = bump(u, 0.18, 0.3, 0.74, 0.86)
        cupGrab = bump(u, 0, 0.16, 0.2, 0.34) + bump(u, 0.72, 0.85, 0.88, 1)
        cupUp = bump(u, 0.2, 0.36, 0.72, 0.85)
        if (hot) {
          // Held short of the lips and blown on first.
          blow = bump(u, 0.34, 0.38, 0.46, 0.51)
          cupUp *= 0.86 + 0.14 * ramp(u, 0.47, 0.54)
        }
        tilt = bump(u, hot ? 0.52 : 0.4, hot ? 0.58 : 0.48, 0.64, 0.72)
      } else {
        full = bump(u, 0.05, 0.4, 0.8, 1)
      }

      // Nothing to pick up or put down: this fork fades in and out in the hand.
      if (showUtensil) forkGrab = 0

      const slurp = menu === 'noodles' ? atMouth : 0
      const atLips = slurp > 0 ? STICKS_AT_MOUTH : FORK_AT_MOUTH
      const forkSide = fork.arm.side
      const cupSide = cup.arm.side
      const base = 0.05 + 0.012 * sin(t * 1.4)
      const lean = base
        + (fork.lean - base) * forkGrab
        + (cup.lean - base) * cupGrab
        + (plateLean - base) * onPlate
        + ((slurp > 0 ? 0.36 : 0.18) - base) * atMouth
        + 0.13 * gaze + 0.03 * cheer * abs(sin(s * 11)) - 0.12 * full + 0.05 * blow - 0.09 * tilt
      const twist = -TABLE_TWIST * (forkSide * (forkGrab + onPlate) + cupSide * cupGrab)
      poseTorso(w, lean, twist, 0.03 * sin(t * 0.9) + 0.07 * cheer * sin(s * 8))
      poseHead(
        w,
        0.12 + 0.24 * gaze + 0.2 * (onPlate + forkGrab + cupGrab) - 0.02 * atMouth
          + (0.14 + 0.03 * sin(s * 16)) * slurp + 0.07 * chew * sin(s * 13) - 0.16 * cheer - 0.12 * full
          + 0.03 * blow * sin(s * 9) - 0.06 * cupUp,
        -twist * 0.9 + 0.35 * forkSide * atMouth + 0.42 * cupSide * cupUp + 0.12 * sin(t * 0.8) * chew,
        0.08 * cheer * sin(s * 8 + 1) + 0.05 * full + 0.03 * chew * sin(s * 6.5),
      )
      bodyInv.copy(bones!.body.quaternion).invert()

      reachActor(right, v1.set(0.33, 1.43, 0.47), w)
      reachActor(left, v1.set(-0.33, 1.43, 0.47), w)
      const apart = 0.17 + 0.13 * abs(sin(s * 11))
      reachBody(right, v3.set(apart, 0.82, 0.62), cheer * w)
      reachBody(left, v3.set(-apart, 0.82, 0.62), cheer * w)
      // A satisfied pat on the belly.
      reachBody(fork.arm, v3.set(forkSide * 0.28, 0.38 + 0.03 * sin(s * 8), 0.5), full * w)

      // The tray takes both back together. What is still in use returns to its hand below.
      if ((fork.held && !forkTaken) || (cup.held && !cupTaken)) {
        meal!.restore()
        fork.held = false
        cup.held = false
      }

      if (forkReach > 0) {
        // The plate stays put in actor space. The mouth and the waiting pose move with the body.
        const waiting = 1 - onPlate - atMouth
        forkAim(FORK_WAITING, forkDir)
          .multiplyScalar(waiting)
          .addScaledVector(forkAim(atLips, v2), atMouth)
          .applyQuaternion(bones!.body.quaternion)
          .addScaledVector(forkAim(FORK_ON_PLATE, v2), onPlate)
          .normalize()
        forkHand.set(forkSide * 0.42, 0.78 + sticksUp, 0.62).multiplyScalar(waiting)
        mouth(v3).addScaledVector(forkAim(atLips, v2), -FORK_REACH)
        forkHand.addScaledVector(v3, atMouth)
        v3.copy(plateAt).addScaledVector(forkAim(FORK_ON_PLATE, v2), -FORK_REACH)
        v3.z += saw
        forkHand.addScaledVector(toBody(v3), onPlate)
        if (showUtensil) v3.copy(forkHand)
        else toBody(v3.copy(fork.rest)).lerp(forkHand, forkOut)
        reachBody(fork.arm, v3, forkReach * w, GRIP)
        if (forkTaken) {
          toolTurn.setFromUnitVectors(DOWN, forkDir)
          hang(fork, meal!.utensil, showUtensil ? 1 : forkOut, toolTurn)
          showUtensil?.(forkOut)
        }
      }

      if (cupReach > 0) {
        // The near rim meets the lips: back from the mouth along the face, then tipped towards it.
        const tip = CUP_TILT * tilt
        const rimY = rim.y * INV
        const rimR = rim.r * INV
        const faceX = sin(0.42 * cupSide)
        const faceZ = cos(0.42 * cupSide)
        const away = rimY * sin(tip) + rimR * cos(tip)
        mouth(cupHand)
        cupHand.x += faceX * away
        cupHand.y -= rimY * cos(tip) - rimR * sin(tip)
        cupHand.z += faceZ * away
        toBody(v3.copy(cup.rest)).lerp(cupHand, cupUp)
        v3.y += 0.1 * hump(cupUp)
        reachBody(cup.arm, v3, cupReach * w, GRIP)
        if (cupTaken) {
          // Handle outwards, away from the face.
          toolTurn.setFromAxisAngle(dir.set(faceZ, 0, -faceX), -tip)
            .multiply(q2.setFromAxisAngle(AXIS_Y, cupSide * HALF_PI))
          hang(cup, meal!.cup, cupOut, toolTurn)
        }
      }

      const eaten = bites + (kind === BITE ? ramp(u, 0.26, 0.34) : 0)
      const drunk = sips + (kind === SIP ? ramp(u, 0.5, 0.68) : 0)
      meal!.setFood(1 - eaten / max(1, biteCount))
      meal!.setDrink(1 - drunk / sipCount)
    },
  }

  const ACTIONS: Readonly<Record<string, Action>> = withSameUse<Action>({
    hmUprightPiano: uprightPiano,
    hmGrandPiano: grandPiano,
    hmArtEasel: easel,
    hmGuitarAmp: guitar,
    hmPotteryWheel: pottery,
    hgRetroArcade: arcade,
    hgPoolTable: pool,
    hgBoardGameTable: boardGame,
    hgProjectorScreen: projector,
    hgMiniBar: miniBar,
    hcTreadmill: treadmill,
    hcSpinBike: spinBike,
    hcDumbbellRack: dumbbells,
    hcSewingBench: sewing,
    hcSucculentStand: succulents,
    hcHamsterWheel: hamsterWheel,
    hcSheepLoom: loom,
    lsCreamLoveseat: lounge,
    lsCaramelLeather: lounge,
    lsSageSectional: lounge,
    lsVelvetChaise: lounge,
    lsGreyArmchair: lounge,
    lsRabbitChair: lounge,
  })

  // Legs keep their fit to the end, since a faded exit holds the last frame until the owner is unseen.
  // They blend in from the sitting pose unless the fade-in was already posed at zero.
  function fitLegs(fit: (t: number, d: number) => void, t: number, d: number): void {
    const { legL, legR, shinL, shinR } = bones!
    if (Number.isNaN(legsFrom)) legsFrom = t > 0 ? t : -LEG_EASE_SEC
    const k = ramp(t, legsFrom, legsFrom + LEG_EASE_SEC)
    if (k < 1) {
      legBase[0].copy(legL.quaternion)
      legBase[1].copy(legR.quaternion)
      legBase[2].copy(shinL.quaternion)
      legBase[3].copy(shinR.quaternion)
    }
    fit(t, d)
    if (k < 1) {
      legL.quaternion.slerp(legBase[0], 1 - k)
      legR.quaternion.slerp(legBase[1], 1 - k)
      shinL.quaternion.slerp(legBase[2], 1 - k)
      shinR.quaternion.slerp(legBase[3], 1 - k)
    }
  }

  // --- Lifecycle ---

  function buildProp(spec: PropSpec, parent: T.Object3D): Prop {
    const group = spec.kit().build(false)
    group.name = `owner-use-${spec.key}`
    group.scale.setScalar(INV)
    group.visible = false
    for (const child of group.children) {
      const mesh = child as T.InstancedMesh
      // Starting see-through also gets that shader compiled along with the scene.
      mesh.material = spec.fades ? fadeMaterial : propMaterial
      mesh.castShadow = false
      mesh.receiveShadow = true
      mesh.raycast = noPick
    }
    parent.add(group)
    return { spec, group, holdPos: new T.Vector3(), holdTurn: new T.Quaternion(), solid: !spec.fades }
  }

  function detach(): void {
    for (const key of Object.keys(props)) release(props[key].group)
    props = {}
    if (notes) {
      notes.group.removeFromParent()
      for (const geometry of notes.geometries) geometry.dispose()
      for (const material of notes.materials) material.dispose()
      notes = null
    }
    watering?.dispose()
    watering = null
    bones = null
  }

  function attach(next: UseBones): void {
    if (disposed) return
    end()
    detach()
    bones = next
    left = { bone: next.left, side: -1, rest: new T.Vector3(-0.65, 0.861, 0) }
    right = { bone: next.right, side: 1, rest: new T.Vector3(0.65, 0.861, 0) }

    if (talkOnly) return

    for (const spec of PROPS) props[spec.key] = buildProp(spec, next[spec.hang])
    // Lies along the arm, as BRUSH_TIP assumes.
    props.brush.holdTurn.setFromUnitVectors(
      v1.set(-sin(BRUSH_TILT), cos(BRUSH_TILT), 0),
      v2.set(0, -0.997, 0.073).normalize(),
    )
    // Level bars while the arms hang.
    for (const { holdTurn } of [props.db1, props.db2]) holdTurn.setFromAxisAngle(AXIS_X, handLift)
    // Neck to the left bone's side and slightly up, strings forward. Undoes the slant it has on the stand.
    props.guitar.holdPos.set(0.28, 0.44, 0.49)
    props.guitar.holdTurn
      .setFromEuler(euler.set(0, 0.1, HALF_PI - 0.12, 'YXZ'))
      .multiply(q1.setFromEuler(euler.set(-GUITAR_LEAN, -GUITAR_YAW, 0, 'XYZ')))

    notes = createNotePool()
    next.root.add(notes.group)

    // One hidden pose builds the watering can now instead of on first use.
    const posed = [next.body, next.head, next.left, next.right]
    const turns = posed.map(bone => bone.quaternion.clone())
    watering = createRobotMotion(
      { root: next.root, body: next.body, head: next.head, left: next.left, right: next.right },
      propMaterial,
    )
    wateringState.progress = 0.5
    wateringState.elapsed = 0
    watering.pose(wateringState)
    watering.hide()
    posed.forEach((bone, i) => bone.quaternion.copy(turns[i]))
  }

  function begin(id: string, slot: number, nextPlay: FurniturePlay, setting: UseSetting): void {
    if (disposed) return
    end()
    const together = setting.pair
    talking = together !== null && together.talk
    if (talkOnly && !talking) throw new Error(`This stage only holds talks, not ${id}`)
    // At a dining table two people may also sit without a meal.
    const dining = setting.meal !== null || (talking && Object.hasOwn(DINING, id))
    const spec = dining ? diningUse(id) : furnitureUse(id)
    if (!spec || !spec.slots[slot]) throw new Error(`No use spot ${slot} on furniture ${id}`)
    const mate = together ? spec.slots[together.mateSlot] : null
    if (together && !mate) throw new Error(`No use spot ${together.mateSlot} on furniture ${id}`)
    play = nextPlay
    useId = id
    slotIndex = slot
    place = spec.slots[slot]
    yawCos = cos(place.yaw)
    yawSin = sin(place.yaw)
    legsFrom = NaN
    beltRest = -1
    settled = 0
    lastT = 0
    pick = clamp(setting.pick, 0, 0.9999)
    meal = setting.meal
    role = together ? together.role : -1
    mateTurn = 0
    if (mate) {
      toActor(mate.x, place.y, mate.z, v1)
      mateTurn = clamp(atan2(v1.x, v1.z), -BODY_TURN - HEAD_TURN, BODY_TURN + HEAD_TURN)
    }
    seat = dining ? DINING[id].seats[slot].chair : Object.hasOwn(SEATS, id) ? SEATS[id][slot] : null
    placeCompanion(setting)
    play.castParts(false)
    companion?.play.castParts(false)
  }

  function settle(amount: number): boolean {
    if (!play) return false
    const a = clamp(amount, 0, 1)
    if (a === settled) return false
    settled = a
    if (useId === PILLOW_SOFA) hugPillow(a)
    if (!seat) return false
    move(seat.name, seat.x * a, 0, seat.z * a)
    return true
  }

  function dropCompanion(mounted: boolean): void {
    if (!companion) return
    if (mounted) companion.play.reset()
    companion = null
    lostAt = lastT
    hideNotes()
  }

  function pose(frame: UseFrame): void {
    if (!play || !bones) return
    const d = max(1, frame.duration - END_PAD)
    const t = clamp(frame.elapsed, 0, frame.duration)
    const edge = max(0, min(t, d - t))
    lastT = t
    const action = meal ? dine
      : !talking ? ACTIONS[useId]
        : Object.hasOwn(SOFAS, useId) ? sofaTalk : tableTalk
    if (action.legs) fitLegs(action.legs, t, d)
    action.pose(t, d, edge, ramp(edge, 0, 0.7), frame)
  }

  function end(): void {
    for (const key of Object.keys(props)) props[key].group.visible = false
    hideNotes()
    watering?.hide()
    meal?.restore()
    meal = null
    laid = false
    fork.held = false
    cup.held = false
    companion?.play.reset()
    companion = null
    play?.reset()
    play = null
    seat = null
  }

  function dispose(): void {
    if (disposed) return
    end()
    detach()
    fadeMaterial.dispose()
    disposed = true
  }

  return { attach, begin, settle, pose, dropCompanion, end, dispose }
}
