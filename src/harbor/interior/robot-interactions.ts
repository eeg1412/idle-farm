import type { FurnitureDef } from '../../game/house-catalog.ts'

export type RobotChoreActionId =
  | 'sweep'
  | 'wipe'
  | 'dust'
  | 'water'
  | 'trim'
  | 'tidy'
  | 'tinker'
  | 'inspect'

// 按指派执行的厨房差事，不进入日常家务抽选。
export type RobotErrandAct = 'stir' | 'chop' | 'knead' | 'serve' | 'collect' | 'wash'

export type RobotActionId = RobotChoreActionId | RobotErrandAct

export type ActionHeight = 'low' | 'mid' | 'high'
export type ApproachMode = 'front' | 'frontOrSides' | 'anySide' | 'onCell'
export type ToolId = 'none' | 'broom' | 'cloth' | 'duster' | 'wateringCan' | 'shears'
export type ParticleKind = 'none' | 'dust' | 'water' | 'leaf'

export type InteractionSpec = {
  readonly action: RobotChoreActionId
  readonly height: ActionHeight
  readonly approach: ApproachMode
  readonly tool: ToolId
  readonly particle: ParticleKind
  readonly minSec: number
  readonly maxSec: number
}

const spec = (
  action: RobotChoreActionId,
  height: ActionHeight,
  approach: ApproachMode,
  tool: ToolId,
  particle: ParticleKind,
  minSec: number,
  maxSec: number,
): InteractionSpec =>
  Object.freeze({ action, height, approach, tool, particle, minSec, maxSec })

const WIPE_MID_FRONT = spec('wipe', 'mid', 'front', 'cloth', 'none', 3.5, 6.0)
const WIPE_MID_ANY = spec('wipe', 'mid', 'anySide', 'cloth', 'none', 3.5, 6.0)
const WIPE_LOW_FRONT = spec('wipe', 'low', 'front', 'cloth', 'none', 3.5, 6.0)
const WIPE_LOW_FRONT_SIDES = spec('wipe', 'low', 'frontOrSides', 'cloth', 'none', 3.5, 6.0)
const WIPE_LOW_ANY = spec('wipe', 'low', 'anySide', 'cloth', 'none', 3.5, 6.0)

const DUST_HIGH_FRONT = spec('dust', 'high', 'front', 'duster', 'dust', 3.5, 6.0)
const DUST_MID_FRONT = spec('dust', 'mid', 'front', 'duster', 'dust', 3.5, 6.0)

const TIDY_LOW_FRONT = spec('tidy', 'low', 'front', 'none', 'none', 3.2, 5.5)
const TIDY_LOW_FRONT_SIDES = spec('tidy', 'low', 'frontOrSides', 'none', 'none', 3.4, 5.8)

const TINKER_MID_FRONT = spec('tinker', 'mid', 'front', 'none', 'none', 3.5, 6.5)
const TINKER_MID_ANY = spec('tinker', 'mid', 'anySide', 'none', 'none', 3.5, 6.5)

const INSPECT_HIGH_FRONT = spec('inspect', 'high', 'front', 'none', 'none', 2.8, 5.0)
const INSPECT_HIGH_ANY = spec('inspect', 'high', 'anySide', 'none', 'none', 2.8, 5.0)
const INSPECT_MID_FRONT = spec('inspect', 'mid', 'front', 'none', 'none', 2.8, 5.0)

const WATER_MID_ANY = spec('water', 'mid', 'anySide', 'wateringCan', 'water', 3.5, 5.5)
const SWEEP_RUG = spec('sweep', 'low', 'onCell', 'broom', 'dust', 4.0, 6.8)

/**
 * 第一层：按 25 个 furnitureSubcategories 提供的默认互动规格。
 * 注意：`wall` / `ceiling` 层的家具在 resolveFurnitureInteraction 中会被过滤（仅 ID_INTERACTION_OVERRIDES 中显式放行的特例除外）。
 */
export const SUB_INTERACTIONS: Readonly<Record<string, InteractionSpec>> = Object.freeze({
  // kitchen
  kitchenCounter: WIPE_MID_FRONT,
  kitchenDining: WIPE_MID_ANY,
  kitchenAppliance: TINKER_MID_FRONT,
  kitchenLighting: INSPECT_HIGH_ANY,
  // bedroom
  bedroomBed: TIDY_LOW_FRONT_SIDES,
  bedroomWardrobe: DUST_HIGH_FRONT,
  bedroomVanity: WIPE_MID_FRONT,
  bedroomLighting: INSPECT_HIGH_ANY,
  // living
  livingSofa: TIDY_LOW_FRONT, // 站姿整理靠垫，明确不做坐姿，防止女版裙摆穿模
  livingTableTv: WIPE_LOW_ANY,
  livingDecor: INSPECT_MID_FRONT,
  livingLighting: INSPECT_HIGH_ANY,
  // bathroom
  bathroomTub: WIPE_LOW_FRONT_SIDES,
  bathroomVanity: WIPE_MID_FRONT,
  bathroomLighting: INSPECT_HIGH_ANY,
  // toilet
  toiletFixture: WIPE_LOW_FRONT,
  toiletStorage: DUST_HIGH_FRONT,
  toiletLighting: INSPECT_HIGH_ANY,
  // study
  studyDesk: TINKER_MID_FRONT,
  studyBookcase: DUST_HIGH_FRONT,
  studyLighting: INSPECT_HIGH_ANY,
  // hobby
  hobbyMusicArt: TINKER_MID_FRONT,
  hobbyGameMedia: TINKER_MID_FRONT,
  hobbyCraftSport: TINKER_MID_FRONT,
  hobbyLighting: INSPECT_HIGH_ANY,
})

/**
 * 第二层：按家具 ID 精确覆写的特例表（覆盖 339 件家具中的全部特殊互动形态）。
 */
export const ID_INTERACTION_OVERRIDES: Readonly<Record<string, InteractionSpec | null>> = Object.freeze({
  // 厨房岛台可四面擦拭
  kcMarbleIsland: WIPE_MID_ANY,
  kcMelonIsland: WIPE_MID_ANY,
  // 冰箱站立查验
  kaMintFridge: INSPECT_HIGH_FRONT,
  kaDoubleFridge: INSPECT_HIGH_FRONT,
  kaCatFridge: INSPECT_HIGH_FRONT,
  kaPeachFridge: INSPECT_HIGH_FRONT,
  // 穿衣镜站立检视
  bvFullMirror: INSPECT_HIGH_FRONT,
  bvRabbitMirror: INSPECT_HIGH_FRONT,
  // 电视柜 / 壁炉电视 / 黑胶柜掸尘
  ltMinimalTv: DUST_MID_FRONT,
  ltFireplaceTv: DUST_MID_FRONT,
  ltVinylConsole: DUST_MID_FRONT,
  ltCatTv: DUST_MID_FRONT,
  ltRabbitVinyl: DUST_MID_FRONT,
  ltLemonVinyl: DUST_MID_FRONT,
  ltMelonTv: DUST_MID_FRONT,
  // 地毯站于格内清扫
  ldGeoRug: SWEEP_RUG,
  ldPersianRug: SWEEP_RUG,
  ldRoundPlushRug: SWEEP_RUG,
  ldSheepRug: SWEEP_RUG,
  ldRabbitRug: SWEEP_RUG,
  ldMelonRug: SWEEP_RUG,
  // 猫爬架掸毛
  ldCatTree: DUST_MID_FRONT,
  // 室内盆栽浇水
  ldFiddleFig: WATER_MID_ANY,
  ldMonsteraPot: WATER_MID_ANY,
  ldPeachTree: WATER_MID_ANY,
  // 台球桌与桌游桌四面操作
  hgPoolTable: TINKER_MID_ANY,
  hgBoardGameTable: TINKER_MID_ANY,
  hgSheepBoard: TINKER_MID_ANY,
  hgMelonPool: TINKER_MID_ANY,
  // 投影幕布（wall 层特例）：站于前方格面向墙面观望
  hgProjectorScreen: INSPECT_HIGH_FRONT,
  hgCatScreen: INSPECT_HIGH_FRONT,
  // 多肉花架浇水
  hcSucculentStand: WATER_MID_ANY,
  hcRabbitGarden: WATER_MID_ANY,
  // 健身器材站立巡检
  hcTreadmill: INSPECT_MID_FRONT,
  hcSpinBike: INSPECT_MID_FRONT,
  hcDumbbellRack: INSPECT_MID_FRONT,
  hcHamsterWheel: INSPECT_MID_FRONT,
  hcCatTreadmill: INSPECT_MID_FRONT,
  hcDogDumbbell: INSPECT_MID_FRONT,
  hcPeachBike: INSPECT_MID_FRONT,
  hcMelonTreadmill: INSPECT_MID_FRONT,
})

/**
 * 室内外常规家务动作规格表。
 */
export const CHORE_SPECS = Object.freeze({
  sweepIndoor: spec('sweep', 'low', 'onCell', 'broom', 'dust', 4.0, 7.0),
  sweepOutdoor: spec('sweep', 'low', 'onCell', 'broom', 'dust', 4.5, 7.5),
  waterOutdoor: spec('water', 'mid', 'front', 'wateringCan', 'water', 3.8, 6.2),
  trimOutdoor: spec('trim', 'mid', 'front', 'shears', 'leaf', 4.0, 6.5),
  inspectWindow: spec('inspect', 'high', 'front', 'none', 'none', 3.0, 5.0),
  inspectGarden: spec('inspect', 'high', 'front', 'none', 'none', 3.0, 5.5),
}) satisfies Readonly<Record<string, InteractionSpec>>

export type ChoreId = keyof typeof CHORE_SPECS

/**
 * 解析任意家具的机器人互动规格。
 * - 先查 ID 覆写表（含 `hgProjectorScreen` 墙面特例）；
 * - 其余 `wall` / `ceiling` 层家具不作为贴近互动目标，返回 `null`；
 * - 其余按 `sub` 查默认配置表。
 */
export function resolveFurnitureInteraction(def: FurnitureDef): InteractionSpec | null {
  if (Object.hasOwn(ID_INTERACTION_OVERRIDES, def.id)) {
    return ID_INTERACTION_OVERRIDES[def.id] ?? null
  }
  if (def.layer === 'wall' || def.layer === 'ceiling') {
    return null
  }
  if (Object.hasOwn(SUB_INTERACTIONS, def.sub)) {
    return SUB_INTERACTIONS[def.sub]
  }
  return null
}
