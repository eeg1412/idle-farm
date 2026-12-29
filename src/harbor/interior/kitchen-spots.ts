// Where the manor owner sits at a dining table and where the robot cooks.
// All coordinates are furniture-local. Keep them in step with the builders in furniture-part1.ts.

export type SpotPoint = { readonly x: number; readonly z: number }

export type DiningSeat = {
  // Hips of the seated owner.
  readonly x: number
  readonly z: number
  // Facing the table: 0 is +Z, PI / 2 is +X.
  readonly yaw: number
  // Seat part and how far it slides out, or null for a fixed bench.
  readonly chair: { readonly name: string; readonly x: number; readonly z: number } | null
  // Centre of the tray's underside.
  readonly tray: { readonly x: number; readonly y: number; readonly z: number }
  // Approach points in order of preference. Each one's cell must be walkable.
  readonly from: readonly SpotPoint[]
}

export type DiningTable = {
  // Height of the seat surface.
  readonly seatTop: number
  readonly seats: readonly DiningSeat[]
}

export type CookAct = 'stir' | 'chop' | 'knead'

export type CookSpot = {
  // Where the robot stands, off the centre of its cell and close to the counter.
  readonly x: number
  readonly z: number
  readonly yaw: number
  readonly from: readonly SpotPoint[]
}

export type CookCounter = {
  readonly act: CookAct
  // The pot, board or dough being worked on, at the height of the food.
  readonly work: { readonly x: number; readonly y: number; readonly z: number }
  readonly spots: readonly CookSpot[]
}

// Tray footprint, across the diner and away from the diner.
export const TRAY_WIDTH = 0.84
export const TRAY_DEPTH = 0.56

const { PI, SQRT1_2 } = Math
const HALF_PI = PI / 2

const at = (x: number, z: number): SpotPoint => ({ x, z })

// Seats of a 2×2 table on its four sides, in the order +Z, -Z, +X, -X.
function fourSides(hip: number, slide: number, tray: number, trayY: readonly [number, number]): DiningSeat[] {
  return [
    {
      x: 0, z: hip, yaw: PI, chair: { name: 'chair0', x: 0, z: slide },
      tray: { x: 0, y: trayY[0], z: tray }, from: [at(-1, 3), at(1, 3), at(-3, 1), at(3, 1)],
    },
    {
      x: 0, z: -hip, yaw: 0, chair: { name: 'chair1', x: 0, z: -slide },
      tray: { x: 0, y: trayY[0], z: -tray }, from: [at(1, -3), at(-1, -3), at(3, -1), at(-3, -1)],
    },
    {
      x: hip, z: 0, yaw: -HALF_PI, chair: { name: 'chair2', x: slide, z: 0 },
      tray: { x: tray, y: trayY[1], z: 0 }, from: [at(3, 1), at(3, -1), at(1, 3), at(1, -3)],
    },
    {
      x: -hip, z: 0, yaw: HALF_PI, chair: { name: 'chair3', x: -slide, z: 0 },
      tray: { x: -tray, y: trayY[1], z: 0 }, from: [at(-3, -1), at(-3, 1), at(-1, -3), at(-1, 3)],
    },
  ]
}

// A diagonal seat of a round table. The chairs run (+,+), (-,+), (+,-), (-,-).
function diagonal(index: number, sx: 1 | -1, sz: 1 | -1, trayY: number): DiningSeat {
  const hip = 1.64 * SQRT1_2
  const slide = 0.31 * SQRT1_2
  const tray = 0.62 * SQRT1_2
  return {
    x: sx * hip, z: sz * hip, yaw: Math.atan2(-sx, -sz),
    chair: { name: `chair${index}`, x: sx * slide, z: sz * slide },
    tray: { x: sx * tray, y: trayY, z: sz * tray },
    from: [at(sx, sz * 3), at(sx * 3, sz), at(-sx, sz * 3), at(sx * 3, -sz)],
  }
}

const diagonals = (trayY: number): DiningSeat[] =>
  [diagonal(0, 1, 1, trayY), diagonal(1, -1, 1, trayY), diagonal(2, 1, -1, trayY), diagonal(3, -1, -1, trayY)]

// A seat on the long side of a 3×2 table.
function longSide(
  x: number, side: 1 | -1, hip: number, tray: { y: number; z: number }, chair: DiningSeat['chair'],
): DiningSeat {
  const outer = Math.sign(x) * 2
  return {
    x, z: side * hip, yaw: side > 0 ? PI : 0, chair,
    tray: { x, y: tray.y, z: side * tray.z },
    from: [at(outer, side * 3), at(0, side * 3), at(-outer, side * 3), at(outer * 2, side)],
  }
}

// Two places on each bench of a 3×2 table.
const longBenches: readonly DiningSeat[] = [
  longSide(-0.96, 1, 1.5, { y: 1.62, z: 0.58 }, null),
  longSide(0.96, 1, 1.5, { y: 1.62, z: 0.58 }, null),
  longSide(-0.96, -1, 1.5, { y: 1.62, z: 0.58 }, null),
  longSide(0.96, -1, 1.5, { y: 1.62, z: 0.58 }, null),
]

export const DINING: Readonly<Record<string, DiningTable>> = Object.freeze({
  // The runner lies under the trays of the two seats on the Z axis.
  kdOakFour: { seatTop: 1.0, seats: fourSides(1.66, 0.37, 0.7, [1.7, 1.66]) },
  kdRoundCafe: { seatTop: 1.04, seats: diagonals(1.61) },
  // Only the benches: the armchairs at the ends are too narrow to sit in.
  kdLongFarm: { seatTop: 1.0, seats: longBenches },
  kdMelonTable: { seatTop: 1.0, seats: longBenches },
  kdFrenchWhite: { seatTop: 1.06, seats: fourSides(1.68, 0.41, 0.7, [1.64, 1.64]) },
  kdDogTable: { seatTop: 1.02, seats: fourSides(1.66, 0.46, 0.7, [1.73, 1.73]) },
  kdCatTable: { seatTop: 1.0, seats: fourSides(1.66, 0.41, 0.7, [1.71, 1.71]) },
  kdHamsterTable: { seatTop: 1.04, seats: diagonals(1.63) },
  kdSheepTable: { seatTop: 1.0, seats: fourSides(1.66, 0.39, 0.7, [1.71, 1.71]) },
  kdRabbitTable: { seatTop: 1.06, seats: fourSides(1.68, 0.41, 0.7, [1.67, 1.67]) },
  kdPeachTable: { seatTop: 1.06, seats: fourSides(1.68, 0.41, 0.7, [1.67, 1.67]) },
  kdLemonTable: { seatTop: 1.04, seats: diagonals(1.63) },
  // Chairs in builder order: +Z left and right, -Z left and right, then the -X and +X ends.
  kdBanquetMarble: {
    seatTop: 1.08,
    seats: [
      longSide(-1.04, 1, 1.58, { y: 1.68, z: 0.6 }, { name: 'chair0', x: 0, z: 0.33 }),
      longSide(1.04, 1, 1.58, { y: 1.68, z: 0.6 }, { name: 'chair1', x: 0, z: 0.33 }),
      longSide(-1.04, -1, 1.58, { y: 1.68, z: 0.6 }, { name: 'chair2', x: 0, z: -0.33 }),
      longSide(1.04, -1, 1.58, { y: 1.68, z: 0.6 }, { name: 'chair3', x: 0, z: -0.33 }),
      {
        x: -2.68, z: 0, yaw: HALF_PI, chair: { name: 'chair4', x: -0.43, z: 0 },
        tray: { x: -1.7, y: 1.68, z: 0 }, from: [at(-4, -1), at(-4, 1), at(-2, 3), at(-2, -3)],
      },
      {
        x: 2.68, z: 0, yaw: -HALF_PI, chair: { name: 'chair5', x: 0.43, z: 0 },
        tray: { x: 1.7, y: 1.68, z: 0 }, from: [at(4, 1), at(4, -1), at(2, -3), at(2, 3)],
      },
    ],
  },
})

export const COOKING: Readonly<Record<string, CookCounter>> = Object.freeze({
  kcGasStove: {
    act: 'stir', work: { x: -1.28, y: 2.16, z: -0.04 },
    spots: [{ x: -1.2, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcHamsterStove: {
    act: 'stir', work: { x: -1.28, y: 2.16, z: -0.04 },
    spots: [{ x: -1.2, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcPeachStove: {
    act: 'stir', work: { x: -1.28, y: 2.16, z: -0.04 },
    spots: [{ x: -1.2, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcBrickHearth: {
    act: 'stir', work: { x: -1.24, y: 2.04, z: 0.06 },
    spots: [{ x: -1.16, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcDogRange: {
    act: 'stir', work: { x: -1.24, y: 2.04, z: 0.06 },
    spots: [{ x: -1.16, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcSteelPrep: {
    act: 'chop', work: { x: -0.36, y: 1.78, z: 0.1 },
    spots: [{ x: -0.36, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcCatPrep: {
    act: 'chop', work: { x: -0.36, y: 1.78, z: 0.1 },
    spots: [{ x: -0.36, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcRabbitPrep: {
    act: 'chop', work: { x: -0.36, y: 1.78, z: 0.1 },
    spots: [{ x: -0.36, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  // The stools take the +Z side, so the robot works from behind or from the ends.
  kcMarbleIsland: {
    act: 'chop', work: { x: 0, y: 1.67, z: -1.2 },
    spots: [{ x: 0, z: -2.25, yaw: 0, from: [at(-1, -3), at(1, -3)] }],
  },
  kcMelonIsland: {
    act: 'chop', work: { x: 0, y: 1.67, z: -1.2 },
    spots: [{ x: 0, z: -2.25, yaw: 0, from: [at(-1, -3), at(1, -3)] }],
  },
  kcBakeryBench: {
    act: 'knead', work: { x: -0.42, y: 1.68, z: 0.06 },
    spots: [{ x: -0.42, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcSheepBench: {
    act: 'knead', work: { x: -0.42, y: 1.68, z: 0.06 },
    spots: [{ x: -0.42, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
  kcLemonBench: {
    act: 'knead', work: { x: -0.42, y: 1.68, z: 0.06 },
    spots: [{ x: -0.42, z: 1.5, yaw: PI, from: [at(-1, 2), at(1, 2)] }],
  },
})
