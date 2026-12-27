import * as T from 'three'
import { Kit, release } from '../bricks'
import { tableTops, type TableTop } from './furniture-part1'
import { DINING, TRAY_DEPTH, TRAY_WIDTH } from './kitchen-spots'

export type MealMenuId = 'toast' | 'noodles' | 'steak' | 'curry' | 'tea'

export const MEAL_MENUS: readonly MealMenuId[] = ['toast', 'noodles', 'steak', 'curry', 'tea']

// The origin is the centre of the tray's underside. The diner sits on the +Z side and faces -Z, so the
// cutlery for the right hand lies on -X and the cup for the left hand stands on +X.
export type MealSet = {
  readonly root: T.Group
  // 'plate' and the two drinks are the table's own things, laid by createTableSet().
  readonly menu: MealMenuId | 'plate' | 'coffee' | 'glass'
  // Origin at the grip.
  readonly cup: T.Group
  // Height of the rim above the grip, and its radius.
  readonly rim: { readonly y: number; readonly r: number }
  // Origin at the grip, working end towards -Y.
  readonly utensil: T.Group
  // For cutlery that is not laid out: it fades in and out in the hand. Null when it lies on the tray.
  readonly showUtensil: ((opacity: number) => void) | null
  // Middle of the top of the food, in tray coordinates.
  readonly plate: T.Vector3
  // 1 is untouched, 0 is finished. The food disappears brick by brick.
  setFood(left: number): void
  setDrink(left: number): void
  // Steam. `strength` thins it while the tray fades.
  update(timeSec: number, strength?: number): void
  // True on the table, false in the robot's hands.
  setLaid(laid: boolean): void
  // Material of every brick, for fading. The caller owns it.
  setMaterial(material: T.Material): void
  // Puts the cup and the cutlery back on the tray.
  restore(): void
  dispose(): void
}

const { PI } = Math
const HALF_PI = PI / 2
const TAU = PI * 2

const white = 0xfffef6
const cream = 0xffefcb
const oak = 0xd98f45
const oakDark = 0xa9632c
const walnut = 0x753522
const chrome = 0xd8e2e8
const red = 0xe63327
const yellow = 0xffc928
const orange = 0xf5872b
const leaf = 0x4fae48
const leafDark = 0x2f8a3e
const mint = 0x73d6b1
const sky = 0x5fb4e6

// Top of the tray's floor, inside the rim.
const FLOOR = 0.04
const PLATE_X = 0.015
const CUP_X = 0.312
const UTENSIL_X = -0.312
const CUP_HEIGHT = 0.13
const CUP_GRIP = 0.065
const DRINK_BOTTOM = 0.02
const DRINK_HEIGHT = 0.085
const DRINK_RADIUS = 0.053
const STEAM_COUNT = 4
const STEAM_RISE = 0.34
const STEAM_RATE = 0.42

const HIDDEN = new T.Matrix4().makeScale(0, 0, 0)

const noPick = (): void => {}

type Brick = { mesh: T.InstancedMesh; index: number; matrix: T.Matrix4 }

type Dish = {
  // Bricks that stay, a used plate included.
  fixed(k: Kit): void
  // Eaten from the last one to the first one.
  food: readonly ((k: Kit) => void)[]
  plate: readonly [number, number, number]
  steam: readonly [number, number, number]
}

function dress(group: T.Group, material: T.Material): T.Group {
  for (const mesh of group.children as T.InstancedMesh[]) {
    mesh.material = material
    mesh.raycast = noPick
  }
  return group
}

// Hollow round wall made of bricks.
function ring(k: Kit, x: number, y: number, z: number, r: number, h: number, thick: number, n: number, c: number): void {
  const w = 2 * (r + thick / 2) * Math.tan(PI / n) + 0.004
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU
    k.box(x + Math.sin(a) * r, y, z + Math.cos(a) * r, w, h, thick, c, 0, 0, a)
  }
}

function dinnerPlate(k: Kit, rim: number): void {
  k.cyl(PLATE_X, FLOOR - 0.005, 0, 0.15, 0.04, rim, 0.212)
  k.cyl(PLATE_X, FLOOR + 0.015, 0, 0.15, 0.042, white, 0.178)
}
// Top of the plate above.
const PLATE_Y = FLOOR + 0.057

// =============================================================================
// Dishes
// =============================================================================

const halfToast = (z: number, x: number, y: number) => (k: Kit): void => {
  k.box(PLATE_X + x, y, z, 0.15, 0.05, 0.128, oak)
  k.flat(PLATE_X + x, y + 0.03, z, 0.116, 0.042, 0.098, 0xffd98f)
}

const toast: Dish = {
  fixed(k) {
    dinnerPlate(k, sky)
    k.flat(PLATE_X + 0.07, PLATE_Y - 0.01, -0.05, 0.07, 0.032, 0.035, yellow, 0, 0, 0.5)
    for (const [x, z] of [[-0.09, 0.05], [-0.05, -0.08], [-0.12, -0.02], [0.02, 0.09]] as const) {
      k.flat(PLATE_X + x, PLATE_Y - 0.01, z, 0.022, 0.032, 0.02, oakDark, 0, 0, x * 9)
    }
  },
  food: [
    halfToast(0.067, -0.085, PLATE_Y),
    halfToast(-0.067, -0.085, PLATE_Y),
    k => {
      k.cyl(PLATE_X + 0.085, PLATE_Y, -0.045, 0.092, 0.045, white, 0.086)
      k.cyl(PLATE_X + 0.092, PLATE_Y + 0.02, -0.04, 0.044, 0.056, yellow, 0.036)
    },
    k => {
      k.box(PLATE_X + 0.075, PLATE_Y, 0.095, 0.12, 0.05, 0.075, leaf, 0, 0, 0.3)
      k.cyl(PLATE_X + 0.055, PLATE_Y + 0.02, 0.1, 0.032, 0.055, red)
      k.cyl(PLATE_X + 0.11, PLATE_Y + 0.02, 0.075, 0.03, 0.06, red)
    },
    halfToast(0.045, -0.07, PLATE_Y + 0.075),
    halfToast(-0.089, -0.07, PLATE_Y + 0.075),
  ],
  plate: [PLATE_X, PLATE_Y + 0.09, 0],
  steam: [PLATE_X, PLATE_Y + 0.13, 0],
}

const BOWL_TOP = 0.19
const BROTH_Y = 0.152
const noodleBundle = (x: number, z: number, turn: number) => (k: Kit): void => {
  const sn = Math.sin(turn)
  const cs = Math.cos(turn)
  for (let i = -1; i <= 1; i++) {
    k.box(
      PLATE_X + x + sn * i * 0.034, BROTH_Y - 0.03 + (i === 0 ? 0.022 : 0), z + cs * i * 0.034,
      0.15, 0.054, 0.03, i === 0 ? 0xffe9a3 : yellow, 0, 0, turn,
    )
  }
}

const noodles: Dish = {
  fixed(k) {
    k.cyl(PLATE_X, FLOOR - 0.005, 0, 0.12, 0.045, walnut, 0.13)
    k.cyl(PLATE_X, FLOOR + 0.02, 0, 0.13, 0.036, red, 0.19)
    ring(k, PLATE_X, FLOOR + 0.035, 0, 0.196, BOWL_TOP - FLOOR - 0.035, 0.026, 14, red)
    ring(k, PLATE_X, BOWL_TOP - 0.02, 0, 0.196, 0.038, 0.036, 14, cream)
    // A little broth and a few onion rings stay behind.
    k.cyl(PLATE_X, FLOOR + 0.03, 0, 0.176, 0.05, 0xb9772f, 0.18)
    k.cyl(PLATE_X + 0.06, FLOOR + 0.06, 0.05, 0.016, 0.042, leaf)
    k.cyl(PLATE_X - 0.07, FLOOR + 0.06, -0.03, 0.016, 0.042, leafDark)
  },
  food: [
    k => k.cyl(PLATE_X, FLOOR + 0.065, 0, 0.18, BROTH_Y - FLOOR - 0.065, 0xe3a147, 0.182),
    noodleBundle(-0.07, 0.065, 0.35),
    noodleBundle(0.05, 0.085, -0.5),
    noodleBundle(-0.075, -0.05, -0.2),
    noodleBundle(0.02, 0.005, 1.2),
    k => {
      k.cyl(PLATE_X + 0.095, BROTH_Y - 0.03, -0.045, 0.062, 0.084, white, 0.056)
      k.cyl(PLATE_X + 0.095, BROTH_Y, -0.045, 0.034, 0.072, orange, 0.03)
    },
    k => {
      k.flat(PLATE_X - 0.02, BROTH_Y - 0.03, -0.13, 0.13, 0.11, 0.026, 0x23513b, 0, -0.2)
      for (const [x, z] of [[-0.09, 0.02], [-0.03, 0.09], [0.03, -0.07], [0.09, 0.06], [-0.02, -0.02]] as const) {
        k.cyl(PLATE_X + x, BROTH_Y + 0.02, z, 0.017, 0.062, leaf)
      }
    },
  ],
  plate: [PLATE_X, BROTH_Y + 0.05, 0],
  steam: [PLATE_X, BROTH_Y + 0.1, 0],
}

const steakStrip = (index: number) => (k: Kit): void => {
  const x = PLATE_X - 0.135 + index * 0.058
  k.box(x, PLATE_Y, 0.035, 0.054, 0.075, 0.17, index === 0 ? 0x5b2a17 : 0x7a3a1e)
  // Grill marks on the crust, and the pink inside that shows once the slice in front has gone.
  for (const z of [-0.012, 0.075]) k.flat(x, PLATE_Y + 0.05, z, 0.042, 0.046, 0.018, 0x32160d)
  k.flat(x + 0.02, PLATE_Y + 0.018, 0.035, 0.022, 0.034, 0.14, 0xd8685a)
}

const steak: Dish = {
  fixed(k) {
    dinnerPlate(k, 0x2d3b4e)
    k.flat(PLATE_X - 0.03, PLATE_Y - 0.01, 0.035, 0.16, 0.032, 0.09, 0x6b2f16, 0, 0, 0.2)
    k.cyl(PLATE_X + 0.07, PLATE_Y - 0.01, 0.075, 0.03, 0.032, 0x6b2f16)
    k.flat(PLATE_X + 0.05, PLATE_Y - 0.01, -0.09, 0.024, 0.032, 0.02, leaf, 0, 0, 0.6)
  },
  food: [
    steakStrip(0),
    k => {
      for (const [x, z, turn] of [[-0.075, -0.1, 0.3], [-0.02, -0.115, -0.4], [-0.045, -0.075, 1.1]] as const) {
        k.box(PLATE_X + x, PLATE_Y, z, 0.085, 0.045, 0.034, yellow, 0, 0, turn)
      }
    },
    steakStrip(1),
    k => {
      k.cyl(PLATE_X + 0.125, PLATE_Y, 0.04, 0.034, 0.05, orange, 0.028)
      k.cyl(PLATE_X + 0.1, PLATE_Y, 0.105, 0.032, 0.05, orange, 0.026)
    },
    steakStrip(2),
    k => {
      k.cyl(PLATE_X + 0.085, PLATE_Y, -0.085, 0.026, 0.06, 0x9bcf6a)
      k.box(PLATE_X + 0.085, PLATE_Y + 0.045, -0.085, 0.105, 0.06, 0.085, leafDark, 0, 0, 0.4)
      k.box(PLATE_X + 0.08, PLATE_Y + 0.08, -0.08, 0.06, 0.05, 0.058, leaf, 0, 0, 1)
    },
    steakStrip(3),
  ],
  plate: [PLATE_X, PLATE_Y + 0.08, 0.02],
  steam: [PLATE_X, PLATE_Y + 0.13, 0.02],
}

const riceBlock = (z: number, h: number) => (k: Kit): void => {
  k.box(PLATE_X - 0.085, PLATE_Y, z, 0.14, h, 0.088, white)
  k.flat(PLATE_X - 0.1, PLATE_Y + h - 0.02, z, 0.052, 0.044, 0.05, 0xfff7dc)
}

const curryBlock = (z: number, chunk: number, chunkX: number) => (k: Kit): void => {
  k.box(PLATE_X + 0.061, PLATE_Y, z, 0.15, 0.052, 0.09, 0xb9691c)
  k.box(PLATE_X + chunkX, PLATE_Y + 0.02, z, 0.056, 0.06, 0.052, chunk, 0, 0, z * 4 + 0.4)
}

const curry: Dish = {
  fixed(k) {
    dinnerPlate(k, mint)
    k.flat(PLATE_X + 0.055, PLATE_Y - 0.01, 0.01, 0.13, 0.032, 0.15, 0xc98534, 0, 0, 0.25)
    k.flat(PLATE_X + 0.01, PLATE_Y - 0.01, -0.09, 0.06, 0.032, 0.04, 0xc98534, 0, 0, -0.5)
    for (const [x, z] of [[-0.1, 0.05], [-0.075, -0.06], [-0.12, -0.02]] as const) {
      k.flat(PLATE_X + x, PLATE_Y - 0.012, z, 0.026, 0.056, 0.016, 0xfff7dc, 0, 0, z * 14)
    }
  },
  food: [
    riceBlock(0, 0.1),
    curryBlock(0, 0xf2cf6b, 0.08),
    riceBlock(-0.09, 0.076),
    curryBlock(-0.092, orange, 0.045),
    riceBlock(0.09, 0.076),
    curryBlock(0.092, leaf, 0.065),
  ],
  plate: [PLATE_X, PLATE_Y + 0.07, 0],
  steam: [PLATE_X + 0.04, PLATE_Y + 0.13, 0],
}

const CAKE_Z = 0.095
const cakeBlock = (ix: number, iz: number) => (k: Kit): void => {
  const x = PLATE_X - 0.062 + ix * 0.062
  const z = CAKE_Z - 0.033 + iz * 0.066
  k.flat(x, PLATE_Y - 0.01, z, 0.058, 0.05, 0.062, 0xf3c06a)
  k.flat(x, PLATE_Y + 0.04, z, 0.061, 0.02, 0.065, white)
  k.flat(x, PLATE_Y + 0.06, z, 0.058, 0.042, 0.062, 0xf3c06a)
  k.flat(x, PLATE_Y + 0.102, z, 0.061, 0.028, 0.065, 0xffc4d2)
  if ((ix + iz) % 2 === 0) k.cyl(x, PLATE_Y + 0.12, z, 0.026, 0.05, red, 0.014)
}

const tea: Dish = {
  fixed(k) {
    k.cyl(PLATE_X, FLOOR - 0.005, CAKE_Z, 0.11, 0.035, 0xff9db5, 0.15)
    k.cyl(PLATE_X, FLOOR + 0.01, CAKE_Z, 0.11, 0.041, white, 0.126)
    k.flat(PLATE_X + 0.03, PLATE_Y - 0.02, CAKE_Z + 0.02, 0.06, 0.036, 0.03, 0xffc4d2, 0, 0, 0.5)
    for (const [x, z] of [[-0.05, 0.03], [-0.02, -0.05], [0.06, -0.035]] as const) {
      k.flat(PLATE_X + x, PLATE_Y - 0.02, CAKE_Z + z, 0.02, 0.038, 0.018, 0xf3c06a, 0, 0, x * 20)
    }
    // Teapot behind the plate, spout towards the cup.
    const x = PLATE_X - 0.01
    const z = -0.145
    k.cyl(x, FLOOR - 0.005, z, 0.072, 0.075, sky, 0.094)
    k.cyl(x, FLOOR + 0.065, z, 0.094, 0.075, sky, 0.068)
    k.cyl(x, FLOOR + 0.13, z, 0.062, 0.03, white, 0.05)
    k.cyl(x, FLOOR + 0.155, z, 0.022, 0.034, yellow, 0.018)
    k.box(x + 0.115, FLOOR + 0.045, z, 0.1, 0.036, 0.036, sky, 0.75)
    for (const y of [0.03, 0.095]) k.box(x - 0.115, FLOOR + y, z, 0.06, 0.025, 0.028, white)
    k.box(x - 0.14, FLOOR + 0.035, z, 0.025, 0.08, 0.034, white)
  },
  food: [
    cakeBlock(0, 0), cakeBlock(0, 1), cakeBlock(1, 0), cakeBlock(1, 1), cakeBlock(2, 0), cakeBlock(2, 1),
  ],
  plate: [PLATE_X, PLATE_Y + 0.13, CAKE_Z],
  // Over the spout.
  steam: [PLATE_X + 0.13, FLOOR + 0.14, -0.145],
}

const DISHES: Readonly<Record<MealMenuId, Dish>> = { toast, noodles, steak, curry, tea }

const CUPS: Readonly<Record<MealMenuId, { body: number; drink: number }>> = {
  toast: { body: 0xffd1dc, drink: 0xff9d2e },
  noodles: { body: 0x4a7f8c, drink: 0x9cc65a },
  steak: { body: 0xdfeef5, drink: 0x8c1f3f },
  curry: { body: 0xffe08a, drink: 0xfff3dd },
  tea: { body: white, drink: 0xc4681f },
}

// =============================================================================
// Tray, cup, cutlery
// =============================================================================

function tray(k: Kit): void {
  k.box(0, 0, 0, TRAY_WIDTH - 0.02, FLOOR, TRAY_DEPTH - 0.02, oak)
  for (const s of [-1, 1]) {
    k.box(0, 0.006, s * (TRAY_DEPTH / 2 - 0.018), TRAY_WIDTH, 0.062, 0.036, oakDark)
    k.box(s * (TRAY_WIDTH / 2 - 0.018), 0.006, 0, 0.036, 0.084, TRAY_DEPTH - 0.076, oakDark)
  }
}

function napkin(k: Kit): void {
  k.flat(UTENSIL_X, FLOOR - 0.01, 0, 0.116, 0.032, 0.4, 0xf27f72)
}

function cupKit(menu: MealMenuId): Kit {
  const k = new Kit()
  const { body } = CUPS[menu]
  k.cyl(0, -CUP_GRIP, 0, 0.056, DRINK_BOTTOM, body)
  ring(k, 0, -CUP_GRIP, 0, 0.061, CUP_HEIGHT, 0.016, 10, body)
  if (menu === 'tea' || menu === 'toast') {
    for (const y of [-0.035, 0.02]) k.box(0, y, 0.08, 0.024, 0.02, 0.05, body)
    k.box(0, -0.033, 0.1, 0.028, 0.071, 0.02, body)
  }
  return k
}

function utensilKit(menu: MealMenuId): Kit {
  const k = new Kit()
  if (menu === 'noodles') {
    for (const x of [-0.02, 0.02]) {
      k.cyl(x, -0.2, 0, 0.007, 0.36, walnut, 0.012)
      k.cyl(x, 0.12, 0, 0.014, 0.05, red)
    }
    return k
  }
  k.box(0, -0.05, 0, 0.034, 0.2, 0.02, chrome)
  k.box(0, -0.11, 0, 0.02, 0.08, 0.018, chrome)
  if (menu === 'curry') {
    k.box(0, -0.2, 0, 0.066, 0.11, 0.02, chrome)
    k.box(0, -0.212, 0, 0.04, 0.12, 0.018, chrome)
    return k
  }
  k.box(0, -0.145, 0, 0.074, 0.045, 0.02, chrome)
  for (const x of [-0.028, 0, 0.028]) k.box(x, -0.21, 0, 0.016, 0.08, 0.017, chrome)
  return k
}

// `material` draws every brick. The caller owns it.
export function createMealSet(menu: MealMenuId, material: T.Material): MealSet {
  const dish = DISHES[menu]
  const root = new T.Group()
  root.name = `meal-${menu}`

  const kit = new Kit()
  tray(kit)
  napkin(kit)
  dish.fixed(kit)
  // Remember which instances of each shape belong to which bite.
  const runs: { shape: string; start: number; count: number }[][] = []
  for (const bite of dish.food) {
    const before = new Map<string, number>()
    for (const [shape, list] of kit.parts) before.set(shape, list.length)
    bite(kit)
    const own: { shape: string; start: number; count: number }[] = []
    for (const [shape, list] of kit.parts) {
      const start = before.get(shape) ?? 0
      if (list.length > start) own.push({ shape, start, count: list.length - start })
    }
    runs.push(own)
  }
  const board = dress(kit.build(false), material)
  // build() adds one mesh per shape, in Map order.
  const shapes = [...kit.parts.keys()]
  const bites: Brick[][] = runs.map(own => own.flatMap(({ shape, start, count }) => {
    const mesh = board.children[shapes.indexOf(shape)] as T.InstancedMesh
    return Array.from({ length: count }, (_, i) => {
      const matrix = new T.Matrix4()
      mesh.getMatrixAt(start + i, matrix)
      return { mesh, index: start + i, matrix }
    })
  }))
  root.add(board)

  const cup = new T.Group()
  cup.name = 'meal-cup'
  cup.add(dress(cupKit(menu).build(false), material))
  const drinkKit = new Kit()
  drinkKit.cyl(0, 0, 0, DRINK_RADIUS, 1, CUPS[menu].drink)
  const drinkGroup = dress(drinkKit.build(false), material)
  const drink = drinkGroup.children[0] as T.InstancedMesh
  drink.frustumCulled = false
  cup.add(drinkGroup)

  const utensil = new T.Group()
  utensil.name = 'meal-utensil'
  utensil.add(dress(utensilKit(menu).build(false), material))

  const steam = new T.Group()
  steam.name = 'meal-steam'
  steam.position.set(dish.steam[0], dish.steam[1], dish.steam[2])
  steam.visible = false
  const puffGeometry = new T.BoxGeometry(0.07, 0.07, 0.07)
  const puffs = Array.from({ length: STEAM_COUNT }, () => {
    const puff = new T.Mesh(puffGeometry, steamMaterial())
    puff.raycast = noPick
    steam.add(puff)
    return puff
  })
  root.add(steam)

  let foodLeft = 1
  let drinkLeft = 1
  let shown = bites.length
  let disposed = false

  const pourMatrix = new T.Matrix4()
  function pour(): void {
    drink.visible = drinkLeft > 0.02
    const h = DRINK_HEIGHT * drinkLeft
    const side = DRINK_RADIUS * 2
    pourMatrix.makeScale(side, h, side).setPosition(0, DRINK_BOTTOM - CUP_GRIP + h / 2, 0)
    drink.setMatrixAt(0, pourMatrix)
    drink.instanceMatrix.needsUpdate = true
  }

  function setFood(left: number): void {
    if (disposed) return
    foodLeft = T.MathUtils.clamp(left, 0, 1)
    const next = Math.ceil(foodLeft * bites.length - 1e-6)
    if (next === shown) return
    for (let i = Math.min(next, shown); i < Math.max(next, shown); i++) {
      for (const { mesh, index, matrix } of bites[i]) {
        mesh.setMatrixAt(index, i < next ? matrix : HIDDEN)
        mesh.instanceMatrix.needsUpdate = true
      }
    }
    shown = next
  }

  function setDrink(left: number): void {
    if (disposed) return
    const next = T.MathUtils.clamp(left, 0, 1)
    if (next === drinkLeft) return
    drinkLeft = next
    pour()
  }

  // Hot until half eaten, then it dies down.
  function update(timeSec: number, strength = 1): void {
    if (disposed) return
    const heat = strength * T.MathUtils.clamp(((menu === 'tea' ? drinkLeft : foodLeft) - 0.15) / 0.35, 0, 1)
    steam.visible = heat > 0
    if (!steam.visible) return
    for (let i = 0; i < puffs.length; i++) risePuff(puffs[i], i, timeSec, heat)
  }

  let bricks = material
  function setMaterial(next: T.Material): void {
    if (disposed || next === bricks) return
    bricks = next
    restore()
    root.traverse((node) => {
      if (node instanceof T.InstancedMesh) node.material = next
    })
  }

  function restore(): void {
    if (disposed) return
    root.add(cup, utensil)
    cup.position.set(CUP_X, FLOOR - 0.002 + CUP_GRIP, 0)
    cup.rotation.set(0, 0, 0)
    cup.scale.setScalar(1)
    cup.visible = true
    // On its back, working end away from the diner.
    utensil.position.set(UTENSIL_X, FLOOR + (menu === 'noodles' ? 0.036 : 0.032), 0.03)
    utensil.rotation.set(HALF_PI, 0, 0)
    utensil.scale.setScalar(1)
    utensil.visible = true
  }

  function dispose(): void {
    if (disposed) return
    restore()
    disposed = true
    release(root)
    puffGeometry.dispose()
    for (const puff of puffs) puff.material.dispose()
  }

  pour()
  restore()

  return {
    root,
    menu,
    cup,
    rim: { y: CUP_HEIGHT - CUP_GRIP, r: 0.069 },
    utensil,
    showUtensil: null,
    plate: new T.Vector3(dish.plate[0], dish.plate[1], dish.plate[2]),
    setFood,
    setDrink,
    update,
    setLaid() {},
    setMaterial,
    restore,
    dispose,
  }
}

// =============================================================================
// The table's own things
// =============================================================================

// Lets the plate and the glass of a setting fit inside the rim of the tray.
const CARRIED_SCALE = 0.85

// The place setting of one seat. The robot brings it on a tray. On the table the tray gives way to the
// things that belong there: the middle of the table and this one setting, each in its own place.
// `fadeMaterial` is the see-through twin of `material`. The caller owns both.
// Of two settings on the same table only one brings the middle.
export function createTableSet(
  tableId: string, seat: number, material: T.Material, fadeMaterial: T.Material, withMiddle = true,
): MealSet {
  const { middle, setting, places }: TableTop = tableTops[tableId as keyof typeof tableTops]
  const { food, cup: cupAt } = setting
  const place = places[seat]
  const { tray: trayAt, yaw } = DINING[tableId].seats[seat]

  const root = new T.Group()
  root.name = 'meal-table-set'
  const board = new Kit()
  tray(board)
  const carried = dress(board.build(false), material)
  root.add(carried)

  // From the table to the tray's own coordinates.
  const toTray = new T.Matrix4().makeRotationY(yaw + PI).setPosition(trayAt.x, trayAt.y, trayAt.z).invert()
  const middleKit = new Kit()
  if (withMiddle) middle(middleKit)
  const centre = dress(middleKit.build(false), material)
  toTray.decompose(centre.position, centre.quaternion, centre.scale)
  root.add(centre)

  const spot = new T.Group()
  const laidAt = new T.Vector3()
  const laidTurn = new T.Quaternion()
  new T.Matrix4().makeRotationY(place.ry).setPosition(place.x, place.y, place.z)
    .premultiply(toTray).decompose(laidAt, laidTurn, spot.scale)
  spot.quaternion.copy(laidTurn)
  root.add(spot)
  const dishKit = new Kit()
  setting.dish(dishKit)
  spot.add(dress(dishKit.build(false), material))

  let foodMesh: T.InstancedMesh | null = null
  if (food) {
    const kit = new Kit()
    kit.box(0, food.y, 0, food.w, food.h, food.d, food.color)
    const group = dress(kit.build(false), material)
    foodMesh = group.children[0] as T.InstancedMesh
    spot.add(group)
  }

  const grip = cupAt.h / 2
  const cup = new T.Group()
  cup.name = 'meal-cup'
  const cupKit = new Kit()
  setting.drawCup(cupKit, 0, -grip, 0)
  cup.add(dress(cupKit.build(false), material))
  let drink: T.Group | null = null
  if (setting.drawDrink) {
    const kit = new Kit()
    setting.drawDrink(kit, 0, -grip, 0)
    drink = dress(kit.build(false), material)
    cup.add(drink)
  }

  const utensil = new T.Group()
  utensil.name = 'meal-utensil'
  utensil.add(dress(utensilKit('toast').build(false), material))

  let foodLeft = 1
  let bricks = material
  let isLaid: boolean | null = null
  let disposed = false

  function showUtensil(opacity: number): void {
    if (disposed) return
    utensil.visible = opacity > 0.004
    if (opacity < 1) fadeMaterial.opacity = opacity
    utensil.traverse((node) => {
      if (node instanceof T.InstancedMesh) node.material = opacity < 1 ? fadeMaterial : material
    })
  }

  function restore(): void {
    if (disposed) return
    spot.add(cup, utensil)
    cup.position.set(cupAt.x, cupAt.y + grip, cupAt.z)
    cup.rotation.set(0, 0, 0)
    cup.scale.setScalar(1)
    // Tells which hand takes it: the one away from the cup.
    utensil.position.set(-0.29, 0.1, -0.1)
    utensil.rotation.set(0, 0, 0)
    utensil.scale.setScalar(1)
    utensil.visible = false
  }

  function setLaid(laid: boolean): void {
    if (disposed || laid === isLaid) return
    isLaid = laid
    carried.visible = !laid
    centre.visible = laid
    if (laid) spot.position.copy(laidAt)
    else spot.position.set(0, FLOOR - 0.005, 0)
    spot.scale.setScalar(laid ? 1 : CARRIED_SCALE)
  }

  const foodMatrix = new T.Matrix4()
  function setFood(left: number): void {
    const next = T.MathUtils.clamp(left, 0, 1)
    if (disposed || !food || !foodMesh || next === foodLeft) return
    foodLeft = next
    foodMesh.visible = next > 0.02
    // Eaten from the side of the fork.
    foodMatrix.makeScale(food.w * next, food.h, food.d)
      .setPosition(food.w * (1 - next) / 2, food.y + food.h / 2, 0)
    foodMesh.setMatrixAt(0, foodMatrix)
    foodMesh.instanceMatrix.needsUpdate = true
  }

  restore()
  setLaid(false)

  return {
    root,
    menu: food ? 'plate' : drink ? 'coffee' : 'glass',
    cup,
    rim: { y: cupAt.h - grip, r: cupAt.rim },
    utensil,
    showUtensil,
    plate: new T.Vector3(0, food ? food.y + food.h : 0.08, 0)
      .applyQuaternion(laidTurn).add(laidAt),
    setFood,
    setDrink(left) {
      if (!disposed && drink) drink.visible = left > 0.02
    },
    update() {},
    setLaid,
    setMaterial(next) {
      if (disposed || next === bricks) return
      bricks = next
      restore()
      root.traverse((node) => {
        if (node instanceof T.InstancedMesh) node.material = next
      })
    },
    restore,
    dispose() {
      if (disposed) return
      restore()
      disposed = true
      release(root)
    },
  }
}

// =============================================================================
// Steam, shared with the pots on the stove
// =============================================================================

export function steamMaterial(): T.MeshBasicMaterial {
  return new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })
}

export function risePuff(
  puff: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>, index: number, timeSec: number, strength: number, size = 1,
): void {
  const t = (timeSec * STEAM_RATE + index / STEAM_COUNT) % 1
  const side = index * 2.4 + 0.6
  const sway = 0.035 + 0.03 * Math.sin(t * PI)
  puff.position.set(
    Math.cos(side) * sway * size + Math.sin(timeSec * 1.7 + index) * 0.018 * size,
    t * STEAM_RISE * size,
    Math.sin(side) * sway * size,
  )
  puff.rotation.set(t * 1.2 + index, t * 1.7, 0)
  puff.scale.setScalar((0.55 + 0.75 * t) * size)
  puff.material.opacity = 0.46 * strength * Math.sin(t * PI)
}
