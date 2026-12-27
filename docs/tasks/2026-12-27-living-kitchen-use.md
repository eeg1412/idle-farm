# 客厅沙发、厨房用餐与人物避让

## 需求

- 用户原要求：
  1. 台球桌的球移动后影子不动；检查所有可交互家具，修复同类问题。
  2. 庄园主有时与机器人卡在一起，并排来回走动，需要优化。
  3. 客厅：庄园主随机坐沙发。沙发所在房间有电视时，电视打开；有音响时，坐在沙发上听音乐。电视画面的插图由其他 AI 绘制，本次先完成电视效果并提供提示词。
  4. 厨房：餐桌的渲染图仍然有物品，实际摆放后没有物品。整栋房屋内有厨柜灶台时，机器人在厨柜灶台做饭，将饭菜端到餐桌；庄园主就坐，吃东西或喝茶；吃完后机器人收拾餐具。
- 只改画面表现。存档、经济数值、家具价格、占地、分层、灯光参数不变。
- 沿用[庄园主使用兴趣房家具](2026-12-27-owner-hobby-use.md)的坐标约定、坐姿网格与使用状态机。

## 对象

| 用语 | 家具 |
| --- | --- |
| 沙发 | `livingSofa` 全部 5 件 |
| 电视 | `ltMinimalTv`、`ltFireplaceTv` |
| 音响 | `ltVinylConsole` |
| 厨柜灶台 | `kitchenCounter` 全部 5 件 |
| 餐桌 | `kitchenDining` 全部 5 件 |

## 行为

### 活动零件的影子

阴影贴图只在变化时重画，不逐帧重画。

| 零件 | 使用期间的影子 |
| --- | --- |
| 停驻零件（坐具、绕自身竖轴或轮轴旋转的零件） | 留在阴影贴图内。坐具滑动时每 100 毫秒重画一次，滑动结束再重画一次 |
| 在台面上移动的零件（台球、棋子、骰子） | 退出阴影贴图，改用跟随零件的圆形软影 |
| 其余活动零件 | 退出阴影贴图，不画软影 |

`begin()` 时退出阴影贴图并重画，`reset()` 时恢复并重画。静止时的外观与影子不变。

### 取放的过渡

以下物品不在空中移动，先在原处淡出，再在目标位置淡入：

| 物品 | 两处位置 |
| --- | --- |
| 球杆 | 球桌库边 ↔ 手中 |
| 台球 | 最后停下的位置 → 初始位置 |
| 吉他 | 支架 ↔ 胸前 |
| 托盘 | 机器人手中 ↔ 餐桌。做好饭时在手中淡入，收回灶台时在手中淡出 |
| 锅盖 | 锅上 ↔ 锅后 |

画笔、调色盘、酒杯、哑铃由手伸到原处拿起，保持原来的取放动作。

### 人物避让

庄园主有路权，机器人单方让路。

1. 庄园主行走时，满足任一条件，机器人开始让路：庄园主前方 `4` 格内的路线经过机器人；两者距离小于 `2.6` 且机器人正朝庄园主移动；距离小于 `2.6` 且同向并行超过 `0.5` 秒。机器人只是横穿路线时，只看前方 `1` 格。两者距离小于 `1.2` 时，不论庄园主是否行走都让路。放下或端起托盘的动作中不让路。
2. 机器人走到最近的、不在庄园主剩余路线上的格，站定并面向庄园主。庄园主离开 `3.0` 以外且路线不再经过机器人附近，或停下超过 `1` 秒时，机器人恢复原来的行动。让路最长 `6` 秒，结束后 `1` 秒内不再触发。找不到让路格时机器人原地不动，由庄园主绕行。
3. 庄园主被挡住时原地等待：机器人正在让路时最长 `2.5` 秒，否则 `0.9` 秒。超时后绕行；无法绕行时放弃目标并停 `1`–`2` 秒。
4. 机器人让路结束后仍有差事（做饭、端菜、收拾）时，从原进度继续。

### 沙发

- 庄园主把沙发作为可使用的家具，淡出后坐下，每次 12–20 秒。
- 同一房间有电视或音响时使用其一；两者都有时随机选一个；都没有时靠着休息。
- 看电视：坐下后开机，画面切换，头转向电视，偶尔大笑、前倾、鼓掌；起身前关机。
- 听音乐：唱片旋转，唱臂落下，喇叭随节拍起伏，音符从音箱飘出；庄园主点头、用脚打拍子；起身前唱臂归位。
- 使用期间，机器人不选该沙发与该电视或音响为目标。

### 电视

- 屏幕为独立平面，关机时不可见，露出现有的黑屏外观。
- 节目共 6 套，每套 2 张画面，每张显示 4–6 秒，缓慢平移或推近，切换时有短暂的闪白。
- 开机为横线展开，关机为收成横线。
- 屏幕前地面有一片加色光斑，随画面亮度变化。该光斑不计入房间灯光。
- 画面为 `public/art/tv/` 的 12 张插图，开始使用沙发时加载本套节目的 2 张。两张都未就绪时电视保持黑屏，任意一张就绪后按横线展开开机；轮到的一张未就绪时继续显示另一张。下载失败沿用全局的资源重试提示。
- 插图为像素风，按邻近采样显示，不生成 mipmap。

### 用餐

| 阶段 | 起点 → 经过 → 终点 |
| --- | --- |
| 等待 | 首次在进屋迎宾结束后 12–25 秒，之后每次间隔 50–90 秒。条件：庄园主在场、机器人空闲、有可到达的厨柜灶台与餐桌空位。条件不满足时 8 秒后再查 |
| 做饭 | 机器人走到灶台 → 按家具炒煮、切菜或揉面 9–12 秒 → 双手端起托盘 |
| 上菜 | 端托盘走到餐桌 → 把托盘放在座位前 → 恢复平常行动 |
| 入座 | 庄园主做完手头的事 → 走到餐桌 → 淡出，椅子滑出，淡入坐下 |
| 用餐 | 吃东西或喝茶 14–20 秒，食物逐块减少 → 淡出起身，椅子归位 |
| 收拾 | 机器人空闲后走到餐桌 → 端起空托盘 → 走回灶台放下 → 擦洗 3–4 秒 → 结束 |

- 上桌的表现有两种，每次随机选一种，概率各半：

| 表现 | 桌上的物品 |
| --- | --- |
| 料理 | 托盘与一份料理，菜单见下 |
| 餐桌原有物品 | 与卡片渲染图相同的桌子中间摆设，加上庄园主座位正对的一份餐具；其他座位不摆餐具。位置、造型、颜色与渲染图一致，桌上没有托盘 |

- 餐桌原有物品的过渡：机器人用托盘端来该座位的餐具（按 0.85 倍缩小以放入托盘）。托盘在手中淡出后，中间摆设与餐具在桌上原位淡入；收拾时相反。
- 餐桌原有物品的用餐动作按该桌餐具决定：盘中有食物的（`kdOakFour`、`kdFrenchWhite`、`kdBanquetMarble`）吃盘中食物并用玻璃杯喝；没有食物的（`kdRoundCafe`、`kdLongFarm`）只喝。渲染图中没有叉子，叉子在手中淡入，用完淡出，不放在桌上。
- 料理的菜单 5 种，每次随机：`toast`（吐司煎蛋）、`noodles`（汤面）、`steak`（牛排）、`curry`（咖喱饭）、`tea`（茶与蛋糕）。`tea` 以喝茶为主，其余以吃为主，途中喝一口。下午（10 时至日落前 45 分钟）`tea` 的权重为 2，其余为 1。
- 卡片渲染图照旧显示餐具、食物、花瓶、烛台。摆放后与摆放预览不显示这些物品，桌旗、桌布保留。
- 房屋内没有厨柜灶台时没有用餐流程。没有托盘的餐桌，庄园主不会自行就坐。

补齐的环节：

1. 饭菜上桌后庄园主 90 秒内未能入座（例如座位被堵住），机器人直接收拾。
2. 流程涉及的灶台、餐桌被移动、旋转、出售，或座位停靠格被堵住：流程取消，托盘消失，椅子归位。
3. 进入摆放编辑、触发迎宾、庄园主停用、场景销毁：流程取消。
4. 收拾途中灶台被移走：托盘原地淡出，流程结束。
5. 点机器人对话：机器人停在原处端着托盘说话，对话结束后继续。更换机器人外观时托盘保留。
6. 用餐流程中，机器人与庄园主不触发闲聊。机器人不选正在使用的餐桌为打扫目标。

## 冻结接口

座位、托盘与灶台站位的数据在 `src/harbor/interior/kitchen-spots.ts`，由项目经理维护，各任务只读。

```ts
// furniture-part3.ts（furniture.ts 转出）。part1、part2 改用同一类型
export type PartOptions = {
  parked?: boolean                 // 使用期间不离开原位，保留阴影贴图内的影子
  disc?: { y: number, r: number }  // 软影所在台面高度与半径
}
export type FurniturePart = (name: string, px: number, py: number, pz: number, options?: PartOptions) => Kit
export type FurnitureBuilder = (k: Kit, lamp: Kit, part: FurniturePart, display: Kit) => void

// furniture.ts
furnitureModel(id, { ..., placed?: boolean })   // true：不生成 display 内的物品
FurniturePlay 增加：
  castParts(cast: boolean): void                // false：非停驻零件退出阴影贴图，显示软影。reset() 恢复为 true
  fadeParts(names: readonly string[], opacity: number): void        // 一组零件淡入淡出，1 为实体。每次传入同一数组。reset() 恢复
  showScreen(power: number, program: number, timeSec: number): void // power 0–1；无屏幕的家具抛错。reset() 关机

// tv-screen.ts
export const TV_PROGRAM_COUNT = 6

// robot-actor.ts
RobotPeerContext：occupiedFurnitureUid 改为 occupiedFurnitureUids: readonly number[]；
  增加 pathAhead: readonly { x: number, z: number }[]
RobotActorState 增加：yielding: boolean
export type RobotErrandAct = 'stir' | 'chop' | 'knead' | 'serve' | 'collect' | 'wash'
export type RobotErrand = {
  readonly key: string
  readonly cell: { readonly x: number, readonly z: number } // 寻路终点格
  readonly standWx: number, readonly standWz: number         // 从格中心直线走到的站位，结束后走回格中心
  readonly faceYaw: number
  readonly act: RobotErrandAct
  readonly sec: number
}
export type RobotErrandPhase = 'none' | 'going' | 'acting' | 'leaving' | 'done' | 'failed'
HouseRobotController 增加：
  startErrand(errand: RobotErrand): boolean  // 对话、迎宾、闲聊、隐藏中或不可到达时返回 false
  cancelErrand(): void                       // 停下并回到空闲；同时放下双手
  getErrand(): { readonly key: string, readonly phase: RobotErrandPhase, readonly progress: number }
  readonly carryAnchor: T.Object3D           // 托盘挂点，双手前方，更换外观后仍为同一对象
  setCarrying(carrying: boolean): void       // 双臂保持端托盘姿势

// owner-actor.ts
OwnerPeerContext 增加：yielding: boolean
OwnerActorState：occupiedFurnitureUid 改为 occupiedFurnitureUids: readonly number[]；
  增加 pathAhead: readonly { x: number, z: number }[]（当前格起最多 8 格；不移动时为空）
export type OwnerMeal = { readonly uid: number, readonly seat: number, readonly set: MealSet }
export type OwnerMealPhase = 'none' | 'wanted' | 'going' | 'dining' | 'done'
HouseOwnerController 增加：
  requestMeal(meal: OwnerMeal): void   // 保留到用餐结束或取消；空闲后立即前往
  cancelMeal(): void                   // 立即起身
  getMealPhase(): OwnerMealPhase       // 入座淡入开始为 'dining'，起身并站定后为 'done'

// furniture-part1.ts。卡片渲染图与上桌的原有物品共用同一份数据
export const tableTops: Record<餐桌 ID, TableTop>  // middle 中间摆设，setting 一份餐具，places 各座位位置（与 DINING 座位同序）

// meal-props.ts。坐标原点为托盘底面中心，用餐者坐在 +Z 侧、面朝 -Z，单位为世界尺寸
export type MealMenuId = 'toast' | 'noodles' | 'steak' | 'curry' | 'tea'
export type MealSet = {
  readonly root: T.Group
  readonly menu: MealMenuId | 'plate' | 'coffee' | 'glass' // 后三种为餐桌原有物品
  readonly cup: T.Group                  // 原点为握持点
  readonly rim: { y: number; r: number } // 杯口相对握持点的高度与半径
  readonly utensil: T.Group              // 原点为握持点，工作端朝 -Y
  readonly showUtensil: ((opacity: number) => void) | null // 餐具不在桌上时，在手中淡入淡出；在托盘上时为 null
  readonly plate: T.Vector3              // 食物顶面中心，托盘坐标
  setFood(left: number): void            // 1 全满，0 吃完；食物逐块消失
  setDrink(left: number): void
  update(timeSec: number, strength?: number): void // 热气，strength 为浓度，默认 1
  setLaid(laid: boolean): void           // true 在桌上，false 在机器人手中
  setMaterial(material: T.Material): void // 整套换材质，淡入淡出时换透明材质
  restore(): void                        // 杯子与餐具回到托盘
  dispose(): void
}
export function createMealSet(menu: MealMenuId, material: T.Material): MealSet
export function createTableSet(tableId: string, seat: number, material: T.Material, fadeMaterial: T.Material): MealSet
```

`collect`、`serve` 期间，托盘在 `progress` 的 `0.35`–`0.75` 之间由 `meal-service.ts` 在一处淡出、在另一处淡入，不在空中移动；机器人只负责双臂与身体姿势。

灶台活动零件：`kcGasStove` 的 `lid`、`kcBrickHearth` 的 `lid`、`kcSteelPrep` 的 `knife`、`kcBakeryBench` 的 `pin`。音响活动零件：`record`、`arm`、`coneL`、`coneR`。单人沙发 `lsGreyArmchair` 的抱枕为 `pillow`。

## 分工

| 任务 | 文件 | 成果 |
| --- | --- | --- |
| A 家具 | `furniture.ts`、`furniture-part1.ts`、`furniture-part2.ts`、`furniture-part3.ts`、`tv-screen.ts`（新） | 软影、活动零件、桌面物品分离、电视屏幕 |
| B 机器人 | `robot-actor.ts`、`robot-motion.ts`、`robot-nav.ts`、`robot-interactions.ts` | 让路、差事、做饭与端托盘动作 |
| C 庄园主 | `owner-actor.ts`、`owner-use.ts` | 沙发、用餐、让路配合、阴影重画时刻 |
| D 场景 | `scene.ts`、`meal-service.ts`（新）、`meal-props.ts`（新） | 用餐流程、餐具、接线 |

## 电视插图

每套节目 2 张，共 12 张。成品为 `public/art/tv/<节目>-<1|2>.webp`，`1024 × 384`（8:3），不透明，画面铺满，不含文字、台标、真实人物与品牌。主体放在中央 80% 范围内，两台电视的屏幕宽高比为 2.61 与 2.68，边缘会被裁去少量。

生成时使用 21:9 或 3:1 的横幅画幅，再居中裁切为 8:3。原图同时以 WebP 保留。

通用要求（每条提示词前附上）：

> Wide cinematic TV still for a cozy toy-brick farming game, bright saturated colors, clean cel-shaded illustration with bold simple shapes, strong silhouettes that stay readable when the image is only 200 pixels wide, soft glow lighting, full-bleed background, main subject inside the central 80 percent, no text, no letters, no logos, no channel marks, no frame, no real people or brands, aspect ratio 8:3.

| 文件 | 提示词 |
| --- | --- |
| `ocean-1` | Nature documentary shot: a huge blue whale gliding from left to right through sunlit turquoise water, light rays from above, small silver fish school in the foreground. |
| `ocean-2` | Nature documentary shot: a colorful coral reef with an orange clownfish and a green sea turtle in the center, bubbles rising, deep blue background. |
| `kitchen-1` | Cooking show: a cheerful chubby cartoon chef in a white hat tossing vegetables in a flaming wok, warm orange kitchen studio, copper pans on the wall. |
| `kitchen-2` | Cooking show close-up: a steaming golden roast chicken on a round plate with herbs and lemon slices, warm studio light, dark wooden table. |
| `cartoon-1` | Children's cartoon: a small red fox in a yellow scarf chasing a round blue bird across green rolling hills, puffy clouds, playful motion lines. |
| `cartoon-2` | Children's cartoon: the same small red fox in a yellow scarf and the same round blue bird sharing a big slice of watermelon under a tree, sunset sky. |
| `space-1` | Science fiction film: a sleek white spaceship flying past a giant ringed purple planet, starfield, cyan engine trails. |
| `space-2` | Science fiction film: a tiny astronaut in an orange suit standing on a glowing turquoise alien desert, two moons on the horizon. |
| `football-1` | Sports broadcast: a cartoon football player in a plain red shirt kicking a ball toward the goal, bright green pitch, blurred stadium crowd, dynamic low angle. |
| `football-2` | Sports broadcast: a goalkeeper in a plain yellow shirt diving full stretch to the ball in front of the net, floodlights, confetti in the air. |
| `concert-1` | Music show: a cartoon singer with teal hair at a microphone on a stage, pink and violet spotlights, silhouettes of a cheering crowd in front. |
| `concert-2` | Music show: a drummer and a guitarist as bold silhouettes against a large glowing golden sunburst, sparks and stage smoke. |

节目清单、图片路径与地面光斑颜色登记在 `src/harbor/interior/tv-programs.ts`，`runtimeAssetPaths()` 从该清单取路径。

## 状态

代码已实装，电视画面已接入 12 张插图，原代码绘制的画面已删除。未编译、未测试、未渲染。
