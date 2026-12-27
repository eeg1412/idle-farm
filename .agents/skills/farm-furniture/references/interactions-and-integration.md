# 机器人互动、庄园主使用、分类扩展、存档与多语言接入

本文档定义三维家具在机器人互动、庄园主使用、室内对话状态判定、新增大类／小类 UI 接入、持久化字段扩展及 12 语种本地化中的集成要求。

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
| `action` | `'sweep' \| 'wipe' \| 'dust' \| 'water' \| 'trim' \| 'tidy' \| 'tinker' \| 'inspect'` | 全部为站立上半身动作；禁止设计坐姿，防止女版机器人裙摆穿模 |
| `height` | `'low' \| 'mid' \| 'high'` | 按家具操作面高度选择 |
| `approach` | `'front' \| 'frontOrSides' \| 'anySide' \| 'onCell'` | 决定机器人寻路停靠格；`'onCell'` 仅用于可行走的 `'floor'` 层家具 |
| `tool` | `'none' \| 'broom' \| 'cloth' \| 'duster' \| 'wateringCan' \| 'shears'` | 动作期间手持道具 |
| `particle` | `'none' \| 'dust' \| 'water' \| 'leaf'` | 动作伴随粒子，需与 `action` 语义一致 |
| `minSec` / `maxSec` | 正数秒值 | 单次互动持续时长区间（常规 `2.8–6.8` 秒） |

### 寻路碰撞与地毯互动

- 室内寻路网格仅把 `layer === 'solid'` 的家具格视为障碍物。
- `'floor'` 层家具（如地毯）不阻塞寻路；在 `ID_INTERACTION_OVERRIDES` 或 `SUB_INTERACTIONS` 中配置 `approach: 'onCell'`（如 `SWEEP_RUG`）时，机器人会直接站入地毯占地格内执行清扫。

## 庄园主使用登记（`src/harbor/interior/owner-use.ts`）

`SPECS` 中登记的家具由庄园主自动走近并使用，未登记的家具不作为庄园主的目标，庄园主不会走近观察。使用位、尺寸与行为时间线见[庄园主使用兴趣房家具](../../../../docs/tasks/2026-12-27-owner-hobby-use.md)与[客厅沙发、厨房用餐与人物避让](../../../../docs/tasks/2026-12-27-living-kitchen-use.md)。

登记或修改一件可使用的家具时：

1. **使用位**：在 `SPECS` 登记坐姿、进入方式、时长、使用位与停靠点。坐标为家具局部坐标，`from` 各点所在格必须可站立。
2. **动作**：在 `ACTIONS` 登记同一 ID 的动作。使用时被移动的坐具在 `SEATS` 登记位移。
3. **活动零件**：需要移动、旋转或隐藏的构件用 `part(name, px, py, pz, options)` 构建，静止时与原外观一致。未登记的零件名抛出错误。不离开原位的零件（坐具、转盘）标 `parked: true`，保留阴影贴图内的影子；在台面上移动的零件标 `disc: { y, r }`，使用期间显示软影；其余零件使用期间没有影子。
4. **手持道具**：在 `PROPS` 登记，外形与家具上对应零件一致。手能伸到原处拿起的，用 `carry` 取放；体积大或手够不到的，登记 `fades` 并用 `fadeOver` 在两处淡入淡出。
5. **坐标同步**：修改 `furniture-part1.ts`、`furniture-part2.ts`、`furniture-part3.ts` 中已登记家具的座面高度、零件转轴或操作面位置时，同步修改 `owner-use.ts` 的使用位、道具转轴与手部目标点。

庄园主正在使用的家具、正在睡的床，以及伴随沙发播放的电视或音响列入 `OwnerActorState.occupiedFurnitureUids`，机器人不选其为目标。

新增或修改以下小类时，同步登记：

| 小类 | 登记位置 |
| --- | --- |
| `livingSofa` | `owner-use.ts` 的 `SPECS`、`ACTIONS`、`SOFAS` |
| 电视 | `tv-screen.ts` 的 `TV_SCREENS`、`owner-use.ts` 的 `DEVICES` |
| 音响 | `owner-use.ts` 的 `DEVICES`，零件 `record`、`arm`、`coneL`、`coneR` |
| `kitchenDining` | `kitchen-spots.ts` 的 `DINING`，活动座椅的零件名与座位顺序一致 |
| `kitchenCounter` | `kitchen-spots.ts` 的 `COOKING`，锅、砧板的高度与效果在 `meal-service.ts` |

## 室内机器人对话缺失检测（`src/harbor/interior/scene.ts`）

室内场景向机器人对话系统上报当前房屋已摆放的关键功能设施，现行判定基于 `def.sub`：

- `hasBed`：`def.sub === 'bedroomBed'`
- `hasToilet`：`def.sub === 'toiletFixture'`
- `hasKitchen`：`def.sub === 'kitchenCounter' || def.sub === 'kitchenDining'`

若新增家具小类承担床铺、厕所洁具或厨房灶台／餐桌功能，必须同步更新 `src/harbor/interior/scene.ts` 中的对应条件，避免房屋已摆齐对应家具仍触发缺失台词。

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
  1. 读档校验：对字段类型、取值范围做严格校验，非法值回退为省略／默认态，保证旧存档无该字段时正常加载。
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
- `src/game/house-interior.ts`（摆放与碰撞校验自动读取 `furnitureById`）
- `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()`（家具无静态 2D 图标文件）
- `src/platform/world-save.ts`（未新增 `PlacedFurniture` 字段时）
- `src/view/house-interior-ui.ts`（未新增大类时）
