---
name: farm-furniture
description: 新增或修改《放置庄园》房屋室内三维家具、灯具、室内盆栽、家具大类与小类，以及新增或修改室内地板、墙面、房间内门饰面时使用。按路由表隔离三维家具与室内饰面两套工作流，覆盖目录登记、无凸点积木风格 ABS 三维建模、灯光与夜光、机器人互动、存档扩展与 12 语种本地化。
---

# 房屋室内家具与饰面

仓库路径均以仓库根目录为准。动工前先读 `AGENTS.md` 与 `docs/development.md` 中的[房屋室内外对齐](../../../docs/development.md#房屋室内外对齐)及[房屋室内三维建模与灯光规范](../../../docs/development.md#房屋室内三维建模与灯光规范)；涉及玩家可见文字同步遵循 [farm-i18n-text](../farm-i18n-text/SKILL.md)。

## 选择工作流

三维家具与室内饰面分属两套独立机制，动工前按目标路由至对应文档，禁止混用。

| 任务类型 | 目标对象 | 主工作流文档 | 必交内容 |
| --- | --- | --- | --- |
| 新增或修改三维家具单品 | `src/game/house-catalog.ts`、`src/harbor/interior/furniture-part1/2/3.ts` | [modeling-and-lighting.md](references/modeling-and-lighting.md) + [interactions-and-integration.md](references/interactions-and-integration.md) | 目录条目、无凸点三维构建函数、机器人互动覆写（与小类默认不同或墙挂白名单时）、庄园主互动（属于[必须互动的家具](references/interactions-and-integration.md#哪些家具需要互动)时）、12 语种名称 |
| 新增或修改灯具／自发光家具／夜光盆栽 | 上述家具文件 + `furniture-lighting.ts` / `potted-light.ts` | [modeling-and-lighting.md](references/modeling-and-lighting.md) | `def.light` 与 `lamp` Kit 配对或 `potted-light.ts` 叶底灯登记、12 语种名称 |
| 新增家具大类或小类 | `house-catalog.ts`、`robot-interactions.ts`、`scene.ts`、`house-interior-ui.ts` | [interactions-and-integration.md](references/interactions-and-integration.md) | 分类数组、小类互动映射、[功能判定三处](references/interactions-and-integration.md#小类承担的功能)（承担床／厕／浴／厨／照明功能时）、大类 Tab（新增大类时）、12 语种分类名 |
| 新增或修改室内饰面 | 地板、墙面、房间之间的内门 | [interior-finishes.md](references/interior-finishes.md) | `new*Catalog` 追加条目、`*-patterns.ts` 归一化浮雕图案、12 语种款式名 |

一次任务同时包含家具与饰面时，拆成独立子流程或独立所有者执行，不把饰面当作三维家具建模，也不把入口大门当作内门饰面修改。

## 通用冻结规则

1. **入口大门权限边界**。室内「门」饰面与 `layoutDoorKeys(layout)`、`houseInteriors.<id>.doors` 仅作用于房间之间的内门。房屋入口大门的位置、门宽比例与外观款式固定跟随房型渲染，禁止通过饰面或家具目录修改。
2. **室内禁止凸点与 ABS 积木风格**。室内地板、墙面、内门与家具一律不绘制积木风格凸点，三维构建中严禁调用 `k.stud`、`k.studs`、`k.gridStud`、`k.plate`、`k.brick`。造型沿用大地图高饱和积木风格 ABS 色系、厚实积木块面与人仔玩具比例，禁止做成低饱和细杆写实低模。
3. **禁止三维共面 Z-fighting**。两块不同色积木朝向相同、互相重叠且外露的面，间距须 `>= 0.02`。顶面与四个侧面逐一核对，包括横梁与层板的端面、圆柱的端盖，以及穿入其他构件的零件。圆柱的侧面同样核对。同色的方块与圆柱、错开的两个圆柱受光不同，按不同色处理。写完或改动零件后，按[共面核对](references/modeling-and-lighting.md#共面核对)逐件算出边界坐标。
4. **无静态二维图标文件**。三维家具抽屉卡片由 `furnitureCards()` 离屏渲染，室内饰面色板由 `surfaceCard()` 从 `SurfacePattern` 实时绘制。两者均不新增 `public/` 下的静态图标文件，不纳入 `runtimeAssetPaths()`，不走 `npm run art:check`。
5. **12 语种同步**。所有玩家可见文字写入全部 12 语种的 `src/locales/<lang>/house.ts`（`zh-CN`、`zh-TW`、`en-US`、`ja-JP`、`vi-VN`、`pt-BR`、`hi-IN`、`es-ES`、`tr-TR`、`de-DE`、`fr-FR`、`ko-KR`），严格遵守各栏字数上限。
6. **已上线条目不改占地与 ID**。已摆放的家具在读档时重新校验，修改 `id`、`w`、`d`、`layer` 或删除条目会使旧存档无法读取。详见[修改已上线家具的限制](references/modeling-and-lighting.md#修改已上线家具的限制)。
7. **验证授权**。测试、构建、预览、试编译或任何验证脚本只在用户提到时执行，未提到时不执行也不询问；用户提到编译时由 PM 在全部模块完成后执行。唯一例外是共面扫描脚本：新增或修改家具三维模型后必须运行，无须用户提到。

## 三维家具工作流概览

1. **目录与尺寸定型**：在 `src/game/house-catalog.ts` 通过 `item()` 登记 `FurnitureDef`（类别、小类、占地 `w×d`、分层 `solid | floor | wall | ceiling`、装饰贝价格、`lightSpec`），按目标房间最小净空校核尺寸。详见 [modeling-and-lighting.md](references/modeling-and-lighting.md#目录定义与房间尺寸约束)。
2. **三维建模与灯光**：先定每块零件的六面坐标，再写构建函数，完成后做[共面核对](references/modeling-and-lighting.md#共面核对)并运行扫描脚本，结果须为 0 对。按大类将 `FurnitureBuilder` 写入 `furniture-part1.ts`、`furniture-part2.ts`、`furniture-part3.ts` 或 `furniture-lighting.ts`（统一由 `furniture.ts` 的 `furnitureBuilders` 汇总）。带 `def.light` 的家具必须同步绘制 `lamp` Kit；需夜间叶底发光的室内盆栽在 `potted-light.ts` 登记 `fittings`。详见 [modeling-and-lighting.md](references/modeling-and-lighting.md#三维建模坐标与分层净空)。
3. **机器人互动与场景上下文**：核对 `src/harbor/interior/robot-interactions.ts` 的 `SUB_INTERACTIONS` 与 `ID_INTERACTION_OVERRIDES`；若新增小类承担床、厕所、浴室、厨房或照明功能，同步更新房屋达标、装修任务与机器人对话三处判定，见[小类承担的功能](references/interactions-and-integration.md#小类承担的功能)。详见 [interactions-and-integration.md](references/interactions-and-integration.md#机器人互动登记srcharborinteriorrobot-interactionsts)。
   先按[哪些家具需要互动](references/interactions-and-integration.md#哪些家具需要互动)判断是否必须制作庄园主（玩家小人）互动。需要时，建模前先读[可互动家具的设计](references/interactions-and-integration.md#可互动家具的设计)，定好动作、使用位、高度与活动零件，再按同一文档登记。
   修改 `src/harbor/interior/owner-use.ts` 已登记家具的几何时，同步核对庄园主使用位、活动零件与手持道具。详见 [interactions-and-integration.md](references/interactions-and-integration.md#庄园主使用登记srcharborinteriorowner-usets)。
4. **分类 Tab 与存档扩展（条件触发）**：新增大类须同步加入 `src/view/house-interior-ui.ts` 的 `DRAWER_TABS`；仅当为 `PlacedFurniture` 新增可选持久化字段时，同步修改 `src/platform/world-save.ts`。详见 [interactions-and-integration.md](references/interactions-and-integration.md#大类接入与存档扩展)。
5. **本地化与注释同步**：更新 12 语种 `house.ts` 的 `furniture.<id>`（及新增的 `subs.<subId>`、`tabs.<category>`）；变更家具总数时，同步更新 `src/locales/zh-CN/house.ts` 与 `src/harbor/interior/robot-interactions.ts` 注释中的数量说明。

## 室内饰面工作流概览

1. **目录追加**：在 `src/game/house-catalog.ts` 保留前 5 款旧款原序不动，将新款式追加至 `newFloorCatalog`、`newWallCatalog` 或 `newDoorCatalog`。
2. **图案登记**：在 `src/harbor/interior/floor-patterns.ts`、`wall-patterns.ts` 或 `door-patterns.ts` 编写同 ID 的归一化浮雕图案，经 `surface-patterns.ts` 的 `PatternSet` 强穷尽校验绑定，同时驱动三维房间外壳与抽屉二维色板。
3. **12 语种登记**：在全部 12 语种 `src/locales/<lang>/house.ts` 的 `floors`、`walls` 或 `doors` 下写入对应 ID 译名。

完整网格坐标系、辅助函数、`level` 排序与禁改边界见 [interior-finishes.md](references/interior-finishes.md)。

## 多代理分工（farm-task-dispatch）

| 所有者 | 独占文件 | 成果物 |
| --- | --- | --- |
| 目录与互动所有者 | `src/game/house-catalog.ts`、`src/harbor/interior/robot-interactions.ts`、`src/harbor/interior/scene.ts`（仅 `getRobotChatContext()`）、`src/game/house-interior.ts` 与 `src/game/house-course.ts`（仅小类功能判定）、`src/view/house-interior-ui.ts`（仅新增大类）、`src/platform/world-save.ts`（仅新增持久化字段） | 冻结目录 ID／尺寸／分层／灯光参数、互动映射与 UI／存档接入 |
| 庄园主使用所有者（家具需要庄园主使用时） | `src/harbor/interior/owner-use.ts`、`kitchen-spots.ts`、`meal-service.ts`、`tv-screen.ts`、`owner-actor.ts`（仅床的睡位与小类判断）；只包括本次涉及的文件 | 使用位、动作、道具；与三维建模所有者先冻结零件名、转轴与座面高度 |
| 三维建模所有者 | 本次涉及的 `src/harbor/interior/furniture-part1/2/3.ts`、`furniture-lighting.ts`、`potted-light.ts` | 无凸点三维构建函数、灯罩 `lamp` Kit、盆栽夜光登记与共面核对结果 |
| 室内饰面所有者 | `src/game/house-catalog.ts`（仅 `new*Catalog`，与家具所有者串行交接）、`src/harbor/interior/floor-patterns.ts`、`wall-patterns.ts`、`door-patterns.ts` | 饰面目录追加与归一化浮雕图案 |
| 本地化所有者 | 全部 12 语种 `src/locales/<lang>/house.ts` | 全语种译文、注释字数上限与家具总数注释同步 |
| PM | 任务卡、跨所有者接口冻结 | 整合核对，用户提到时编译 |

执行顺序：先冻结目录 ID、分层、尺寸与分类；需要庄园主使用的家具，同时冻结动作、使用位、零件名、转轴与座面高度 → 并行推进三维建模（或饰面图案）、互动接入与 12 语种翻译 → PM 整合核对。

## 通用交付清单

- [ ] 已按目标区分三维家具与室内饰面工作流，未修改入口大门款式或前 5 款旧饰面手写几何。
- [ ] 已按[共面核对](references/modeling-and-lighting.md#共面核对)检查全部新增和改动的零件，扫描脚本已运行且结果为 0 对，报告写明结果。
- [ ] 三维家具未使用任何凸点原语，贴墙 `z >= -0.86`、吸顶 `y = 4.20`、地毯总高 `<= 0.07`。
- [ ] `def.light` 与 `lamp` Kit 严格一一配对，灯光 `priority` 与强度处于对应档位，未在每帧或镜头移动中重算灯光；需夜光的盆栽已登记 `potted-light.ts`。
- [ ] 新增家具小类已在 `SUB_INTERACTIONS` 登记互动；需覆盖或禁用互动的单品已写入 `ID_INTERACTION_OVERRIDES`；承担床／厕所／浴室／厨房／照明功能的新小类已同步 `house-interior.ts`、`house-course.ts` 与 `scene.ts` 三处判定。
- [ ] 未修改已上线家具的 `id`、`w`、`d`、`layer`，未删除条目或去掉灯光；修改了装修课程引用的条目时已核对课程步骤与赠送额度。
- [ ] 已按「哪些家具需要互动」核对；需要庄园主使用的家具已登记使用位、动作、活动零件与道具；高度与间距符合人物尺寸；动作开始、结束与中断后全部物品回到静止位置。
- [ ] 新增家具大类已同步 `DRAWER_TABS`；新增 `PlacedFurniture` 字段已同步 `world-save.ts` 读档校验（非法值抛错）与默认态省略序列化。
- [ ] 全部 12 语种 `src/locales/<lang>/house.ts` 已补齐且满足宽度／字数上限；家具总数变化时已同步相关注释。
