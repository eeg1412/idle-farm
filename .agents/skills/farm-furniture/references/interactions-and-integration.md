# 机器人互动、庄园主使用、分类扩展、存档与多语言接入

本文档定义三维家具在机器人互动、庄园主使用、小类功能判定、新增大类／小类 UI 接入、持久化字段扩展及 12 语种本地化中的集成要求。

## 机器人互动登记（`src/harbor/interior/robot-interactions.ts`）

### 三层解析顺序

`resolveFurnitureInteraction(def)` 按固定优先级解析单件家具的机器人互动规格：

1. **精确 ID 覆写表 `ID_INTERACTION_OVERRIDES`**：命中直接返回对应 `InteractionSpec` 或 `null`。
   - 设为 `null`：显式禁用该家具互动。
   - 设为非空 `InteractionSpec`：覆写所属小类的默认动作，或为 `'wall'` / `'ceiling'` 家具开白名单（如 `hgProjectorScreen`）。
2. **高处／墙面过滤**：若 `def.layer === 'wall' || def.layer === 'ceiling'` 且未在 `ID_INTERACTION_OVERRIDES` 中显式放行，直接返回 `null`。
3. **小类默认表 `SUB_INTERACTIONS`**：按 `SUB_INTERACTIONS[def.sub]` 返回默认互动规格。

> **关键约束**：新增小类若未写入 `SUB_INTERACTIONS`，`resolveFurnitureInteraction()` 会静默返回 `null`（不会报错），导致该小类下所有未单独特例化的家具永远不触发机器人互动。每次新增小类必须同步补齐 `SUB_INTERACTIONS[subId]`。

### 合法字段枚举与动作规范

`InteractionSpec = { action, height, approach, tool, particle, minSec, maxSec }`：

| 字段 | 合法枚举值 | 约束说明 |
| --- | --- | --- |
| `action`（`RobotChoreActionId`） | `'sweep' \| 'wipe' \| 'dust' \| 'water' \| 'trim' \| 'tidy' \| 'tinker' \| 'inspect'` | 全部为站立上半身动作；禁止设计坐姿，防止女版机器人裙摆穿模 |
| `height` | `'low' \| 'mid' \| 'high'` | 按家具操作面高度选择 |
| `approach` | `'front' \| 'frontOrSides' \| 'anySide' \| 'onCell'` | 停靠格的选取：`'front'` 只用正面；`'frontOrSides'` 正面优先，其次左右；`'anySide'` 正面优先，其次左右与背面；`'onCell'` 站在家具占地格内，仅用于可行走的 `'floor'` 层家具。允许的各面都被挡住时，机器人不选该家具 |
| `tool` | `'none' \| 'broom' \| 'cloth' \| 'duster' \| 'wateringCan' \| 'shears'` | 动作期间手持道具 |
| `particle` | `'none' \| 'dust' \| 'water' \| 'leaf'` | 动作伴随粒子，需与 `action` 语义一致 |
| `minSec` / `maxSec` | 正数秒值 | 单次互动持续时长区间（常规 `2.8–6.8` 秒） |

现有动作不够用、需要新增时，同步修改 `robot-interactions.ts` 的 `RobotChoreActionId` 与 `robot-motion.ts` 的 `MOTION_REGISTRY`；新增道具同步修改 `ToolId` 与 `TOOL_BUILDERS`；新增粒子同步修改 `ParticleKind` 与 `PARTICLE_COLORS`。

`RobotErrandAct`（`stir`、`chop`、`knead`、`serve`、`collect`、`wash`）是用餐流程指派的差事，不得写入 `SUB_INTERACTIONS` 或 `ID_INTERACTION_OVERRIDES`。

### 寻路碰撞与地毯互动

- 室内寻路网格仅把 `layer === 'solid'` 的家具格视为障碍物。
- `'floor'` 层家具（如地毯）不阻塞寻路；在 `ID_INTERACTION_OVERRIDES` 或 `SUB_INTERACTIONS` 中配置 `approach: 'onCell'`（如 `SWEEP_RUG`）时，机器人会直接站入地毯占地格内执行清扫。

## 庄园主使用登记（`src/harbor/interior/owner-use.ts`）

`SPECS` 中登记的家具由庄园主自动走近并使用，未登记的家具不作为庄园主的目标，庄园主不会走近观察。庄园主与用餐流程只在房屋达标后出现，条件见[小类承担的功能](#小类承担的功能)。使用位、尺寸与行为时间线见[庄园主使用兴趣房家具](../../../../docs/tasks/2026-12-27-owner-hobby-use.md)与[客厅沙发、厨房用餐与人物避让](../../../../docs/tasks/2026-12-27-living-kitchen-use.md)。

### 哪些家具需要互动

新增或修改下表中的家具时，必须同时完成互动并登记：

| 家具 | 互动 | 登记位置 |
| --- | --- | --- |
| 兴趣房 `hobbyMusicArt`、`hobbyGameMedia`、`hobbyCraftSport` | 庄园主使用，每件单独设计动作 | `owner-use.ts` 的 `SPECS`、`ACTIONS`；按需登记 `SEATS`、`PROPS` |
| 沙发 `livingSofa` | 庄园主就坐，同房间有电视或音响时观看或收听 | `owner-use.ts` 的 `SPECS`、`ACTIONS`、`SOFAS` |
| 电视（`livingTableTv` 中） | 庄园主坐在沙发上时开机 | `tv-screen.ts` 的 `TV_SCREENS`、`owner-use.ts` 的 `DEVICES`；节目与插图登记在 `tv-programs.ts` |
| 音响（`livingTableTv` 中） | 庄园主坐在沙发上时播放 | `owner-use.ts` 的 `DEVICES`，零件 `record`、`arm`、`coneL`、`coneR` |
| 床 `bedroomBed` | 庄园主睡觉 | `owner-actor.ts` 的 `BED_SLEEP_SPECS`（睡位与床面高度） |
| 餐桌 `kitchenDining` | 机器人上菜与收拾，庄园主用餐 | `kitchen-spots.ts` 的 `DINING`，活动座椅的零件名与座位顺序一致；`furniture-part1.ts` 的 `tableTops`，`places` 与 `DINING` 的座位同序。只登记 `DINING` 时，上菜会抛出错误 |
| 厨柜灶台 `kitchenCounter` | 机器人做饭 | `kitchen-spots.ts` 的 `COOKING`，并按 `act` 登记 `meal-service.ts`：`stir` 须有 `FIRE`、`LID_ASIDE` 与名为 `lid` 的零件；`chop` 须有 `CHOPPING`；`knead` 的面团位置在 `DOUGH`。家具上与机器人手中重复的刀、擀面杖，在 `startCooking()` 中隐藏 |

- 照明小类（`*Lighting`）没有庄园主互动。
- 其余小类（茶几、地毯与绿植、衣柜、梳妆台、冰箱等厨房电器、卫浴、厕所、书桌、书柜）目前没有庄园主互动，只在用户要求时制作。
- 新增小类时，由任务写明是否需要庄园主互动；需要时在上表补一行。
- 机器人打扫等互动另行登记，不受本表限制，见[机器人互动登记](#机器人互动登记srcharborinteriorrobot-interactionsts)。

### 可互动家具的设计

需要庄园主使用的家具，建模前先按下列顺序定型，再写构建函数。

1. **先定动作**：写明庄园主站或坐、面向哪里、双手各碰什么、哪些构件会动、开始与结束时各物品在哪里。动作须能从家具外形看懂，操作面朝向庄园主。
2. **再定使用位与占地**：使用位周围留出身体空间，停靠点落在占地外的相邻格。家具可能被墙或其他家具挡住一侧时，登记多个停靠点。多个座位各登记一个使用位。
3. **按人物尺寸定高度**：见下表。人物模型的粗细与比例不为单件家具修改。
4. **拆出活动零件**：会移动、旋转、隐藏或被拿走的构件单独用 `part` 构建，转轴放在真实的轴心或握持处；拿走后露出的位置须有完整表面。对称的旋转件加偏心标记或辐条，否则看不出转动。
5. **定取放方式**：手能伸到原处的小件由手拿起；大件或手够不到的物品在两处淡入淡出，不设计空中移动。
6. **定声光反馈**：自发光构件只能随整件灯罩一起变化（`pulseLamp`），不能作为活动零件单独移动。电视类画面使用独立屏幕。

人物尺寸，单位为室内世界坐标，已计入人物缩放 `0.90`：

| 项目 | 数值 |
| --- | --- |
| 坐姿髋部高度 | 座面高 `+ 0.26` |
| 坐姿大腿顶面 | 座面高 `+ 0.51` |
| 坐姿膝盖最前端 | 髋前 `0.52` |
| 坐姿鞋尖 | 髋前 `0.65`、髋下 `0.54`；脚可以悬空 |
| 坐姿背部 | 髋后 `0.30` |
| 肩高 | 站立 `1.58`，坐姿为座面高 `+ 1.03`；两肩在身体中线左右各 `0.585` |
| 手能到达的距离 | 身体不倾斜时距肩 `0.53`–`0.76`；手臂没有肘关节，更近的点够不到，更远的点靠身体前倾或转肩 |

- 坐姿膝盖伸到台面下方时，台面最低构件须高于大腿顶面；做不到时，髋部到台面前沿至少 `0.52`，到同高度的桌腿、横梁至少 `0.65`。
- 座面较深、膝盖越不过前沿时（沙发），小腿平伸在座面上，不向下弯；髋部放在靠背或抱枕前 `0.30`–`0.35`。
- 座椅静止时可以收在台下，使用时用 `SEATS` 滑出，静止外观不因此改变。
- 腿需要贴合家具时（踩踏板、席地伸直），在动作的 `legs` 中处理。

动作编写要求：

- 姿势、零件与道具由已用时间和总时长算出，时长在 `minSec`–`maxSec` 之间变化时均能完整收尾。
- 开始与结束时，零件和道具处于静止位置，双手离开家具。棋子、球等移动过的物品须在结束前复位。
- 使用可在任意时刻被中断（移走家具、进入编辑、迎宾、换装）。中断后由 `reset()` 恢复，不得依赖动作播完才能复位。
- 坐下、上器械等不易衔接的进入方式用 `entry: 'fade'`；在地面走到位的用 `entry: 'walk'`。

### 双人使用与交流

管理员串门时，访客使用与庄园主相同的登记，除床以外的互动无需另行登记。串门期间庄园主不单独使用家具，家具按能否双人使用分两种用法，流程见[管理员串门](../../../../docs/tasks/2026-12-27-manager-visit.md)：

- 已登记 `pairUse` 且两个座位都够得着：两人一起使用。
- 其余家具：访客使用，庄园主站在旁边陪同。陪同的站位由 `visit.ts` 的 `findCompanySpot()` 自动选取，无需登记。

可以双人使用的家具漏登 `pairUse` 时不会报错，庄园主只会站在旁边看。

新增或修改兴趣房家具、沙发时，先判断能否双人使用，两项都满足才登记：

1. 两个使用位的中心相距至少 `1.40`（人宽约 `1.40`），各有自己的停靠格，两个停靠格不相同。
2. 两人各有自己的操作对象，或共同观看同一画面，或能轮流操作。只有一个操作位、一张单人凳或一件器具的家具为单人使用。

满足时在 `owner-use.ts` 登记 `pairUse` 的使用位组合与时长，并在动作中处理 `pair`：

- 两人的已用时间、总时长、随机值相同。动作按 `role` 错开，不同时做同一个姿势。
- 会移动的共用零件（球、骰子）在同一时刻只由一方驱动。各自的坐具、杯子、球杆由各自驱动。
- 只供双人使用的使用位排在最后，用 `soloSlots` 排除在单人使用之外。
- `pair` 为 `null` 时动作与单人使用相同。

坐着交流的座位由 `pairTalk` 登记：已登记双人使用的沙发，以及全部餐桌。新增餐桌时在 `DINING` 登记至少两个座位，并补充 `pairTalk` 的组合，对面座在前。机器人做饭时按访客与庄园主是否各有一个够得着的座位决定做一份或两份。

### 登记步骤

登记或修改一件可使用的家具时，先判断座位、操作面与活动零件是否和现有家具完全相同。相同时，只在 `owner-use.ts` 的 `SAME_USE` 登记新 ID 与参照 ID，使用位、动作、座椅位移、双人使用与交谈全部沿用参照。床、餐桌座位、灶台与电视画面仍在各自文件登记。不相同时：

1. **使用位**：在 `SPECS` 登记坐姿、进入方式、时长、使用位与停靠点。坐标为家具局部坐标，`from` 各点所在格必须可站立。坐姿的高度用 `onSeat(座面高)` 计算。脚或臀部在地面时 `grounded` 为 `true`，使用位半径 `0.35` 内接触到的格须全部可站立；人在家具上时为 `false`。
2. **动作**：在 `ACTIONS` 登记同一 ID 的动作，`SPECS` 与 `ACTIONS` 必须同时登记，缺少动作时使用过程会抛出错误。使用时被移动的坐具在 `SEATS` 登记位移，`SEATS`、`SOFAS` 的顺序与使用位相同。
3. **活动零件**：需要移动、旋转或隐藏的构件用 `part(name, px, py, pz, options)` 构建，静止时与原外观一致。未登记的零件名抛出错误。不离开原位的零件（坐具、转盘）标 `parked: true`，保留阴影贴图内的影子；在台面上移动的零件标 `disc: { y, r }`，使用期间显示软影；其余零件使用期间没有影子。
4. **手持道具**：在 `PROPS` 登记，外形与家具上对应零件一致。手能伸到原处拿起的，用 `carry` 取放；体积大或手够不到的，登记 `fades` 并用 `fadeOver` 在两处淡入淡出。
5. **坐标同步**：修改 `furniture-part1.ts`、`furniture-part2.ts`、`furniture-part3.ts` 中已登记家具的座面高度、零件转轴或操作面位置时，同步修改 `owner-use.ts` 的使用位、道具转轴与手部目标点。

庄园主正在使用的家具、正在睡的床，以及伴随沙发播放的电视或音响列入 `OwnerActorState.occupiedFurnitureUids`，机器人不选其为目标。

## 小类承担的功能

以下三处按 `def.sub` 判断房屋是否具备床、厕所、浴室与厨房，条件各不相同：

| 位置 | 用途 | 床 | 厕所 | 浴室 | 厨房 | 灯 |
| --- | --- | --- | --- | --- | --- | --- |
| `src/game/house-interior.ts` 的 `evaluateHouseQualification()` | 房屋达标，决定庄园主是否出现 | `bedroomBed` | `toiletFixture` | `bathroomTub` | `kitchenCounter` 与 `kitchenDining` 都要有 | 每个房间至少一件有 `def.light` 的家具 |
| `src/game/house-course.ts` 的 `houseFurnishTaskProgress()` | 房屋装修任务进度 | `bedroomBed` | `toiletFixture` | `bathroomTub` 或 `bathroomVanity` | `kitchenCounter` 或 `kitchenDining` | 全屋至少 2 件灯具（`def.lamp`） |
| `src/harbor/interior/scene.ts` 的 `getRobotChatContext()` | 机器人缺少家具的台词 | `bedroomBed` | `toiletFixture` | 不判断 | `kitchenCounter` 或 `kitchenDining` | 机器人所在房间 |

- 新增小类承担其中任一功能时，三处同步更新。遗漏时，玩家摆齐家具后房屋仍不达标、任务不推进，或机器人仍说缺少家具。
- 新增床类小类时，另改 `owner-actor.ts` 与 `robot-nav.ts` 中对 `bedroomBed` 的判断，否则庄园主不会上床。
- 新增沙发类小类时，另改以下三处对 `livingSofa` 的判断：
  - `owner-actor.ts` 的 `pickCompanion()`：遗漏时，单人坐下不会打开电视或音响。
  - `shared-run.ts` 的 `findPairs()`：遗漏时，两人一起坐下不会打开电视或音响。
  - `visit.ts` 的 `findCompanySpot()`：遗漏时，陪同的庄园主会站在沙发正前方挡住电视。

## 大类接入与存档扩展

### 新增家具大类与小类

1. **`src/game/house-catalog.ts`**：
   - 新增小类：追加到 `furnitureSubcategories` 对应大类数组（保留 `<cat>Lighting` 在该大类末尾，以便抽屉排序一致）。
   - 新增大类：追加到 `furnitureCategories`，在 `furnitureSubcategories` 新增该大类的小类列表（末尾包含 `<cat>Lighting`）。
2. **`src/view/house-interior-ui.ts`**（仅新增大类时必改）：
   - 将新大类键名按显示顺序加入 `DRAWER_TABS`，否则抽屉顶栏无法切换至该大类。
   - 仅新增单品或小类时，无需修改 `house-interior-ui.ts`。

### `PlacedFurniture` 持久化字段扩展（`src/platform/world-save.ts`）

- 新增普通家具单品、小类或大类时，**无需修改 `src/platform/world-save.ts`**。
- 仅当为 `PlacedFurniture` 新增可选持久化字段时，必须同步修改 `src/platform/world-save.ts`：
  1. 读档校验：旧存档没有该字段时按默认态加载；字段存在时用 `valid()` 校验类型与取值范围，非法值抛出错误，不静默改写。
  2. 存档序列化：当字段处于默认态时从输出对象中省略，不写入冗余键，保持存档体积与兼容性。

## 12 语种本地化规范（`src/locales/<lang>/house.ts`）

同步遵循 [farm-i18n-text](../../farm-i18n-text/SKILL.md)，一次性补齐全部 12 语种的 `src/locales/<lang>/house.ts`：
`zh-CN`、`zh-TW`、`en-US`、`ja-JP`、`vi-VN`、`pt-BR`、`hi-IN`、`es-ES`、`tr-TR`、`de-DE`、`fr-FR`、`ko-KR`。

| 键路径 | 触发条件 | 控件宽度与字号 | 字数上限 |
| --- | --- | --- | --- |
| `furniture.<id>` | 新增或更名家具单品 | 卡片文字宽 `84.67px`，`14px` 字 | 全角 `6`／半角 `10` |
| `subs.<subId>` | 新增家具小类 | 标签宽 `84px`，`13px` 字 | 全角 `6`／半角 `11` |
| `tabs.<category>` | 新增家具大类 | 抽屉大类栏宽 `68px`，`14px` 字 | 全角 `4`／半角 `8` |

- `zh-CN` 为源语言文件，词条注释写明用途与上限；其他 11 语种保持相同键结构，不得缺键或回退英文占位。
- **总数注释同步**：当家具总件数发生变化时，同步更新 `src/locales/zh-CN/house.ts` 与 `src/harbor/interior/robot-interactions.ts` 注释中的现行家具数量说明。

## 无需修改的文件

以下模块自动从 `house-catalog.ts` 或构建表推导，新增普通三维家具时不作改动：
- `src/game/house-interior.ts`（摆放与碰撞校验自动读取 `furnitureById`；新增小类承担[房屋功能](#小类承担的功能)时除外）
- `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()`（家具无静态 2D 图标文件）
- `src/platform/world-save.ts`（未新增 `PlacedFurniture` 字段时）
- `src/view/house-interior-ui.ts`（未新增大类时）
