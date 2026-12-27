# 庄园主使用兴趣房家具

## 需求

- 用户原要求：兴趣房除照明外的全部家具都要有玩家小人（庄园主）对物品的互动；15 件一次做完；小人自动使用；站立与走路时的模型外观不变；坐下时脚悬空可以接受。
- 范围：`hobbyMusicArt`、`hobbyGameMedia`、`hobbyCraftSport` 三个小类共 15 件。`hobbyLighting` 保持现状。
- 只改画面表现。存档、经济数值、家具价格、占地、分层、灯光参数、机器人动作不变。

## 行为时间线

| 阶段 | 起点 → 经过 → 终点 |
| --- | --- |
| 选目标 | `IDLE` 结束 → 可使用的家具单列一类参与抽选 → `WALK` 前往停靠格 |
| 进入（`fade`） | 站在停靠格 → 转向家具并淡出，同时凳子滑到使用位 → 不可见时换到使用位与坐姿网格 → 淡入 → 使用 |
| 进入（`walk`） | 站在停靠格中心 → 走到使用位并转到使用朝向 → 使用 |
| 使用 | 每次 8–16 秒，按家具播放动作、手持道具与活动零件 |
| 退出（`fade`） | 使用位 → 淡出 → 不可见时换回站姿网格与停靠格 → 淡入，同时凳子滑回 → `IDLE` |
| 退出（`walk`） | 使用位 → 走回停靠格中心 → `IDLE` |

庄园主不走到家具前站着观察。没有使用动作的家具不作为目标。空闲时的目标为：使用家具、睡床、看窗外、在屋内走动。有可到达的床时，每次选中睡床的概率：早晨、白天与傍晚 5%，夜里（日落后 40 分钟至日出前 30 分钟）42%。

补齐的环节：

1. 使用位不可达或停靠格被占用时，该家具不进入可使用类，庄园主改选其他目标。
2. 家具在前往、进入、使用、退出期间被移走、移动、旋转、出售，或停靠格被新家具压住时：立即收起道具，活动零件归位，小人回到最近可站立格。
3. 进入摆放编辑、触发迎宾、庄园主停用、换装、场景销毁时：同样收起道具，活动零件归位。
4. 小人正在使用的家具，机器人不选为目标；已经在做的，沿用床的提前收招流程。
5. 使用期间不触发与机器人的闲聊。
6. 使用期间，会离开原位的零件退出阴影贴图；台球、棋子、骰子改用跟随零件的软影。开始与结束使用时各重画一次阴影，坐具滑动时每 100 毫秒重画一次，不逐帧重画。规则见[活动零件的影子](2026-12-27-living-kitchen-use.md#活动零件的影子)。
7. 庄园主、机器人，以及两者的迎宾台词与闲聊间隔共用一个随机种子，每次进屋重新生成，不使用房屋编号。

## 尺寸

单位为室内世界坐标。小人缩放 `0.90`；髋高 `0.892`、肩高 `0.892 + 0.861`、肩 `x = ±0.65`（均为缩放前）。手心在肩下 `(±0.046, -0.70, +0.15)`（缩放前），手臂不能弯。

- 坐姿腿：保持现有粗细 `0.465 × 0.57`。膝轴在缩放前 `y = 0.60`。脚悬空。
- 髋部世界高 = 座面高 `+ 0.2565`；小人原点世界高 = 座面高 `- 0.546`。
- 坐姿膝盖最前端在髋前 `0.52`，鞋尖在髋前 `0.65`、髋下约 `0.54`。大腿顶面 = 座面高 `+ 0.513`。
- 背部在髋后 `0.30`。

## 活动零件

`part(name, px, py, pz)` 返回一个 `Kit`，坐标仍为家具局部坐标，`(px, py, pz)` 是转轴。零件在静止姿势下与现有外观一致。

| 家具 | 零件（转轴） | 说明 |
| --- | --- | --- |
| `hmUprightPiano` | `bench` (0,0,0.67) | 整张琴凳 |
| `hmGrandPiano` | `bench` (-0.22,0,1.55) | 整张琴凳 |
| `hmArtEasel` | `palette` (0.54,0.98,0.56)、`brush` (0.70,1.14,0.42) | 凳面上的调色板连颜料；珊瑚色画笔 |
| `hmGuitarAmp` | `guitar` (0.46,0.55,0.36) | 整把吉他，不含支架 |
| `hmPotteryWheel` | `stool` (-0.16,0,0.60)、`wheel` (-0.18,1.27,-0.28)、`clay` (-0.18,1.35,-0.28) | 轮盘上加两处偏心泥痕，使旋转可见；陶坯为 `clay` |
| `hgRetroArcade` | `stick` (-0.48,1.62,0.50) | 左侧摇杆连球头 |
| `hgPoolTable` | `cue` (-0.10,1.74,1.48)、`cueBack` (0.36,1.74,-1.48)、`cueBall` (-1.34,1.54,0.08)、`ball0`–`ball9`（各球底心） | `cue` 为正面库边球杆连杆尾，`cueBack` 为背面库边球杆，两杆朝向相反；`ball` 按现有循环顺序 |
| `hgBoardGameTable` | `chair0`–`chair3`（`seats` 顺序，座中心）、`pawn0`–`pawn3`（现有顺序，棋子底心）、`die0`、`die1`（骰子中心） | |
| `hgProjectorScreen` | `picture` (0,2.3,-0.67)、`boat` (-0.78,2.2,-0.64) | 天空、晚霞、海面、太阳、远岸为 `picture`；船身、灯塔白件与黄件为 `boat` |
| `hgMiniBar` | `stool0` (-0.92,0,0.66)、`stool1` (0.92,0,0.66)、`glass0` (0.56,1.90,0.08)、`glass1` (1.06,1.90,0.08) | |
| `hcTreadmill` | `tread0`–`tread5`（`i = -3..2` 的防滑条中心） | |
| `hcSpinBike` | `crank`（曲柄轴）、`pedalL`、`pedalR`（各踏板中心）、`flywheel`（飞轮轴） | 见下方改型 |
| `hcDumbbellRack` | `db1` (-0.96,…)、`db2` (-0.48,…) | 上层第 2、3 只哑铃 |
| `hcSewingBench` | `stool` (-0.30,0,0.60)、`needle` (-0.72,1.80,-0.30)、`fabric` (-0.78,1.78,-0.14) | |
| `hcSucculentStand` | 无 | |

动感单车改型：坐垫顶面 `1.38`；曲柄轴 `(-0.10, 1.02)`、曲柄半径 `0.16`；车把与显示器整体降低 `0.10`；座管、车架与飞轮随之衔接，不穿插；左右踏板中心 `z = ±0.26`、相位相反；飞轮加两根交叉镀铬辐条，使旋转可见。侧面 `z = -` 为 `pedalL`（人面朝 `+X` 时的左侧）、`z = +` 为 `pedalR`。

## 冻结接口

```ts
// src/harbor/interior/furniture-part3.ts（furniture.ts 转出）
export type FurniturePart = (name: string, px: number, py: number, pz: number) => Kit
export type FurnitureBuilder = (k: Kit, lamp: Kit, part: FurniturePart) => void

// src/harbor/interior/furniture.ts
export type PartPose = {
  x?: number, y?: number, z?: number      // 相对静止位置的位移
  rx?: number, ry?: number, rz?: number   // 绕转轴旋转，YXZ 顺序
  scale?: number                          // 0 为隐藏
}
export type FurniturePlay = {
  movePart(name: string, pose: PartPose): void   // 未登记的名称抛错；释放后不做事
  tintPart(name: string, factor: number): void   // 实例颜色乘 factor，1 为原色
  pulseLamp(factor: number, floor?: number): void // 自发光 = max(当前亮度, floor) × factor，只影响灯罩材质
  reset(): void                                  // 零件、颜色、灯罩全部还原
}
// FurnitureModel 增加：readonly play: FurniturePlay

// src/harbor/figures/manor-owner/index.ts
export const seatedKneeY = 0.60
export function buildManorOwnerSeatedParts(appearance, expression?): Moulding[] // 骨骼 0–5 不变，6 左小腿，7 右小腿

// src/harbor/interior/owner-use.ts
export type UsePoint = { readonly x: number, readonly z: number }
export type UseSlot = {
  readonly x: number, readonly z: number  // 小人原点，家具局部坐标
  readonly y: number                      // 小人原点的世界高度
  readonly yaw: number                    // 家具局部朝向，0 朝 +Z，π/2 朝 +X
  readonly from: readonly UsePoint[]      // 可用停靠点，按优先顺序；点所在格须可站立
  readonly grounded: boolean              // true 时脚或臀在地面，保留接触阴影与占格
}
export type UseSpec = {
  readonly seated: boolean
  readonly entry: 'walk' | 'fade'
  readonly gait?: number                  // 原地跑步速度
  readonly minSec: number, readonly maxSec: number
  readonly slots: readonly UseSlot[]
}
export function furnitureUse(id: string): UseSpec | null
export type UseBones = {
  readonly root: T.Group                  // actorGroup，缩放 0.90
  readonly hips: T.Bone, readonly body: T.Bone, readonly head: T.Bone
  readonly left: T.Bone, readonly right: T.Bone
  readonly legL: T.Bone, readonly legR: T.Bone
  readonly shinL: T.Bone, readonly shinR: T.Bone
}
export type UseFrame = {
  readonly elapsed: number, readonly duration: number
  readonly distance: number               // gait 累计里程
  readonly timeSec: number
}
export type OwnerUseStage = {
  attach(bones: UseBones): void           // 建模或换装后调用；重复调用时先释放旧的骨骼挂件
  begin(id: string, slot: number, play: FurniturePlay): void
  settle(amount: number): void            // 0 静止，1 凳子到使用位；进入与退出时逐帧调用
  pose(frame: UseFrame): void             // 在基础姿势之后调用
  end(): void                             // 收起道具与特效并 play.reset()；可重复调用
  dispose(): void
}
export function createOwnerUseStage(propMaterial: T.Material): OwnerUseStage

// src/harbor/interior/owner-actor.ts 的 HouseOwnerOptions 增加
furniturePlay?: (uid: number) => FurniturePlay | null
onFurnitureShadow?: () => void
```

坐姿基础姿势由 `owner-actor.ts` 设置：`legL/legR.rotation.x = -π/2`，`shinL/shinR.rotation.x = +π/2`，`hips.position.y = HIP_HEIGHT`。左为 `x < 0`。旋转正方向与现有代码一致：手臂与腿的 `rotation.x` 取负为向前抬。

`OwnerActorState.sleepingBedUid` 与机器人侧同名字段改为 `occupiedFurnitureUids` 数组，包含床、使用中的家具，以及伴随沙发播放的电视或音响。

## 使用位

| 家具 | 坐 | 进入 | 使用位 (x, z)，朝向 | 凳子位移 | 要点 |
| --- | --- | --- | --- | --- | --- |
| `hmUprightPiano` | 是 | fade | (0, 0.76)，π | `bench` z +0.10 | 双手在 y≈1.56、z≈0.05 的琴键上左右移动交替按键；飘音符 |
| `hmGrandPiano` | 是 | fade | (-0.22, 1.58)，π | `bench` z +0.05 | 琴键 z≈0.86；幅度更大，身体随乐句前后摆；飘音符 |
| `hmArtEasel` | 否 | walk | (-0.18, 1.36)，π | 无 | 左手托调色板，右手持笔在画布上挥笔，每隔数秒后仰端详 |
| `hmGuitarAmp` | 否 | walk | (0, 1.60)，0 | 无 | 架上吉他淡出，胸前同款吉他淡入，结束时相反；右手扫弦、左手按弦换把，点头；飘音符 |
| `hmPotteryWheel` | 是 | fade | (-0.17, 0.84)，π | `stool` z +0.24 | 双手扶陶坯两侧缓慢上提，轮盘旋转，陶坯等比略微放大 |
| `hgRetroArcade` | 否 | walk | (0, 1.30)，π | 无 | 左手摇杆、右手拍键，屏幕闪动，每局结束举手庆祝一次 |
| `hgPoolTable` | 否 | walk | (-3.45, -0.36)，π/2；(-1.78, 2.40)，π；(-1.78, -2.40)，0 | 无 | 俯身瞄准、出杆、直起看球；白球撞向球堆或对岸库边再回；最后一杆后移动过的球在原地淡出，再在初始位置淡入；球杆在库边淡出后在手中淡入，结束时相反，手不伸向库边；前两位取 `cue`，第三位取 `cueBack`；手持时球杆缩短到 3.0，避免穿墙 |
| `hgBoardGameTable` | 是 | fade | 四把椅子，髋距桌心 1.73，面向桌心 | 所坐椅子外移 0.36 | 掷骰、骰子弹跳、走子、托腮思考；棋子最后归位 |
| `hgProjectorScreen` | 是 | fade | (0, 2.0)，备选 (±1, 2.0)，π | 无 | 席地坐，腿伸直（小腿相对大腿转角为 0），画面明暗变化，船左右漂，偶尔鼓掌 |
| `hgMiniBar` | 是 | fade | (±0.92, 0.90)，π | 所坐凳子 z +0.40 | 小腿后收约 0.35 弧度；台上对应酒杯隐藏改为手持，举杯、饮用、放回 |
| `hcTreadmill` | 否 | fade | (-0.55, 0)，π/2，y = 0.48 | 无 | `gait` 约 2.6；防滑条按里程向 -X 滚动，在 [-1.70, 1.18] 内循环 |
| `hcSpinBike` | 是 | fade | (-0.40, 0)，π/2，坐在坐垫前半部 | 无 | 身体前倾握把，双脚用两段骨骼反解跟随踏板；腿外撇以避开车架和飞轮；踏板保持水平 |
| `hcDumbbellRack` | 否 | walk | (-0.46, 1.60)，0 | 无 | 架上 `db1`、`db2` 隐藏改为双手各持一只，交替弯举，末段双手推举 |
| `hcSewingBench` | 是 | fade | (-0.30, 0.81)，π | `stool` z +0.20 | 双手扶布向里推，机针上下，布料往复，间隔停下查看 |
| `hcSucculentStand` | 否 | walk | (0, 1.95)，π；另三面同距 | 无 | 沿用机器人的 `water` 动作、水壶与水滴 |

`from` 为使用位外侧的相邻格中心；`walk` 的 `from` 取使用位所在格中心。地面使用位若跨两格（`hgProjectorScreen` 中位），所跨格须全部可站立。

## 状态

15 件家具的动作、坐姿网格、活动零件、状态机与场景接线均已写入代码。未编译、未测试、未渲染。

待看图确认（未验证）：

1. 球杆瞄准与竖持时是否穿过墙面或头部。
2. 吉他的持琴角度。
3. 单车大腿抬到最高处时与腹部的重叠。
4. 裙装席地观影时双手与裙面的间隙。
5. 吧台饮用时杯口与嘴的对位。
