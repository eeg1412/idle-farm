---
name: farm-house
description: 新增或修改《放置庄园》房屋装饰建筑（木屋、农舍、联排、公寓、树屋、花房、别墅、庄园等任意建筑题材）时使用。覆盖必需输入参数「规格大小」（极小／小／中／大）与四档布局标准、大地图 7×7 三维积木建模、独立三维室内入口与屋顶阴影、庭院绿化与机器人路网、无内门单间房 UI 门禁、使用绘图工具（image-generator / Nano Banana）独立绘制的横竖屏进入加载插画、12 语种翻译、硬编码测试同步与整合核对。
---

# 新增房屋全流程

路径均以仓库根目录为准。房屋不限定建筑题材（木屋、农舍、联排、公寓、树屋、花房、别墅、庄园等均适用同一流程），新房型 ID 不限定 `villa*` 前缀。动工前先读 [AGENTS.md](../../../AGENTS.md) 与 [开发规范](../../../docs/development.md) 中的[建筑凸点对齐](../../../docs/development.md#建筑凸点对齐)、[房屋室内外对齐](../../../docs/development.md#房屋室内外对齐)及[房屋室内三维建模与灯光规范](../../../docs/development.md#房屋室内三维建模与灯光规范)。

## 输入参数（动工前必核）

- **必需参数——规格大小**：必须明确指定新房屋属于 `极小`、`小`、`中`、`大` 四档中的哪一档。**调用方或用户未传入规格大小时，必须先向用户询问确认，禁止擅自默认档位后再进入布局设计。**

| 规格档位 | 标准占地（室内凸点） | 默认参考房间数（内门数） | 默认基础定价（铂金币） | 现行已实装示例 |
| --- | --- | --- | --- | --- |
| 极小 | `6 × 8` 至 `8 × 8`（48–64 格，室内 `12×16` 至 `16×16` 凸点） | `2–3` 间（内门 `1–2` 扇） | `25,000n` | 暂无 |
| 小 | `10 × 10`（100 格，室内 `20×20` 凸点） | `4–5` 间（内门 `4–5` 扇） | `50,000n` | `villa`（`10×10`，5 房） |
| 中 | `14 × 12`（168 格，室内 `28×24` 凸点） | `6–7` 间（内门 `6–8` 扇） | `100,000n` | `villaLuxury`（`14×12`，7 房） |
| 大 | `18 × 14`（252 格，室内 `36×28` 凸点） | `8–9` 间（内门 `9–12` 扇） | `200,000n` | `villaPalace`（`18×14`，9 房） |

- **同档微调边界**：在满足偶数 `width`、南墙居中入口（`entrance.span = 2`）及单间净空 `>= 3×3`（或 `2×6` 卫生间）的前提下，可按建筑题材调整具体房间拆分。
- **用户覆写优先规则**（上表「房间数」「基础定价」与「单类地图并存上限 `3` 栋」均为默认参考值／默认公式）：
  - **用户未额外指定时**：房间数取对应档位参考区间；基础价取极小 `25,000n`／小 `50,000n`／中 `100,000n`／大 `200,000n`，按默认公式 `base * (1n << owned)` 翻倍（回收不重置）；单类地图并存上限取默认 `3` 栋。
  - **用户提出额外要求时**（如指定基础价为 `1000` 铂金币、指定特定房间数、或指定不同于 `3` 的地图上限），**一律以用户要求为准**：
    1. **覆写基础价／定价公式**：将 `src/game/decoration-economy.ts` 的 `decorationPrices[<kind>]` 直接设为指定值（如 `1000n`）；若同时指定不翻倍或其他递增公式，同步在 `decorationUnitPrice()` 为该 `<kind>` 增加专属分支，并同步 `tests/decoration-economy.test.js` 与 `tests/construction-passive.test.js` 断言；
    2. **覆写房间数量**：按用户指定房间数切分，仍须遵守矩形全覆盖、南门居中、连通性及条件门禁（`1` 间房 `doors: []` 须同步修改 `src/view/house-interior-ui.ts`；`> 9` 间房须同步修改 `src/harbor/interior/scene.ts` 阴影图集分母）；
    3. **覆写单类地图最大上限**：在 `src/game/decoration-economy.ts` 的 `decorationAtLimit()` 中、置于 `if (isHouseKind(kind)) return count >= 3n;` 之前为 `<kind>` 增加专属上限分支（`harbor.ts`、`interface.ts`、`canvas-ui.ts`、`production-pages.ts` 共用此函数，无需改动 UI），并同步更新 `tests/decoration-economy.test.js` 上限断言。
- **极小规格／单间房（0 扇内门）条件门禁**：极小规格默认采用 `2–3` 间房（至少 `1` 扇内门），零改 UI 直接复用现行装修抽屉；若新房屋采用 `1` 间开放式布局（`doors: []`，`layoutDoorKeys(layout)` 为空），必须同步修改 `src/view/house-interior-ui.ts` 在无内门时隐藏或禁用「门」页签，防止玩家在「门」页签选中款式后点击确认或全部应用仅弹“无改动”死交互。

## 端到端阶段总览

| 阶段 | 核心产出 | 涉及位置 | 详细规格 |
| --- | --- | --- | --- |
| 1. 数据、经济与布局 | 房型 ID、默认屋顶色、房间网格与门窗定义、基础售价 | `src/game/house-catalog.ts`、`src/game/decoration-economy.ts` | [室内布局与庭院](references/interior-layout-and-courtyard.md#1-数据经济与房间布局) |
| 2. 大地图 7×7 三维模型 | 凸点对齐建筑、12 色屋顶换色、夜景窗灯、双开正门、工厂接入与 6 视角离屏审图 | `src/harbor/<kebab-kind>.ts`、`src/harbor/decorations.ts` | [大地图室外模型](references/outdoor-model.md) |
| 3. 独立三维室内与庭院 | 庭院锚点、围栏、绿化、步道、固定入口大门、屋顶阴影轮廓、机器人路网、超 9 房图集门禁及无内门 UI 门禁 | `src/harbor/interior/{courtyard,materials,robot-nav,scene}.ts`；`doors: []` 时含 `src/view/house-interior-ui.ts` | [室内布局与庭院](references/interior-layout-and-courtyard.md#3-室内与庭院-8-处必改清单) |
| 4. 进入加载背景插画与审图 | 绘图工具独立绘制的横竖屏场景插画、WebP 导出、加载清单与审图报告 | `assets/source/art/loading/houses/`、`public/art/loading/houses/`、`src/content/house-loading-scenes.json`、`docs/art-reviews/`、`docs/assets.md` | [插画、翻译与测试](references/assets-i18n-and-tests.md#1-房屋进入加载背景插画与审图) |
| 5. 12 语种、测试同步与构建 | 12 语种建筑与房间名称、3 个硬编码测试文件同步、PM 整合核对 | `src/locales/<lang>/{harbor,house}.ts`、`tests/` | [插画、翻译与测试](references/assets-i18n-and-tests.md#2-12-语种翻译) |

## 各阶段强制规则

### 阶段 1：数据、经济与房间布局

1. **房型登记**（`src/game/house-catalog.ts`）：将 `<kind>`（英文 camelCase，不限定 `villa*` 前缀，如 `cottageOak`）追加到 `houseKinds`，自动派生 `HouseKind`、`isHouseKind`、`decorationKinds`、非观光排除 `isNonSightDecoration`、独立 `instanceId`、`isProtectedDecoration`、1×1 占地、售庄保留与建造页房屋分类卡片。在 `defaultHouseRoofColor` 中从 12 种 `HouseRoofColorId` 中指定一种默认屋顶色。
2. **布局五项硬约束**（`houseLayouts[<kind>]`）：
   - 按已确认的规格档位确定 `width × depth`，房间数默认取对应档位参考区间，用户指定房间数时按用户要求切分；`rooms` 无重叠、无空洞地完全覆盖 `[0, width) × [0, depth)`，同房内 `RoomDef.id` 唯一；
   - 入口固定位于南墙居中：`entrance.wall === 'south'`、`entrance.z === depth - 1`、`entrance.x + entrance.span / 2 === width / 2`（确保 `entCenterX === 0`）；
   - `doors` 仅登记房间之间的内门（不含入口大门），每扇内门位于两不同房间共享边上，且所有房间从入口房间经 `doors` 连通可达（仅 `1` 间开放式时 `doors: []` 并触发 `src/view/house-interior-ui.ts` 门禁）；
   - `windows` 落在对应外墙范围内，南墙外窗严禁与 `[entrance.x, entrance.x + entrance.span - 1]` 重叠；
   - 房屋发布后受 `src/platform/world-save.ts` 严格读档校验，日后修改已发布房型的 `rooms` 或 `doors` 必须配套存档迁移逻辑。
3. **价格与上限登记**（`src/game/decoration-economy.ts`）：在 `decorationPrices` 登记 `<kind>` 的 `bigint` 铂金币基础价格（默认按四档参考值：极小 `25000n`、小 `50000n`、中 `100000n`、大 `200000n`；用户指定价格时直接设为指定值）。`decorationPrices` 类型为 `Record<string, bigint>`，漏写不会触发 TypeScript 编译错误。未覆写时自动继承默认单类地图上限 `3` 栋、默认每栋基础价翻倍（`base * (1n << owned)`，回收不重置）、售庄保留及建造管理员被动折扣规则；用户覆写递增公式或单类上限时，同步在 `decorationUnitPrice()` 或 `decorationAtLimit()`（位于 `if (isHouseKind(kind)) return count >= 3n;` 之前）添加 `<kind>` 专属分支。

### 阶段 2：大地图 7×7 三维积木建模

1. 在 `src/harbor/<kebab-kind>.ts` 实现 `<camelKind>(view: LampView = 'map', roofColor?: HouseRoofColorId)`，返回 `{ root, setDoorOpen, dispose }`。
2. 建筑严格对齐 7×7 底板整数凸点网格（`x, z ∈ [-3.5, +3.5]`，`+Z` 朝前街），绕中心四向 90° 旋转保持对齐，相邻不同色构件留出 `>= 0.02` 高度或法向差以杜绝 Z-fighting。
3. 通过 `resolveHouseRoofPalette('<kind>', roofColor)` 接入 12 色屋顶换色；全部窗玻璃、门窗玻璃与门廊壁灯写入独立 `glass = new Kit()` 并经 `lawnLamp` 挂接；采用居中双开内推正门，其造型、配色、门框与五金作为室内 `addSouthEntranceDoor` 的唯一对齐基准。
4. 在 `src/harbor/decorations.ts` 的 `decorationModel()` 显式接入 `<kind>`，否则静默落入 `townDecoration`。详规见 [outdoor-model.md](references/outdoor-model.md)。

### 阶段 3：独立三维室内场景、庭院与机器人路网

室内地板、墙面、内门与家具均不绘制积木风格凸点，房外绿地保留 1.0 间距半整数凸点。必须完整补齐以下 **8 处分支**（前 6 处无 TypeScript 漏项报错，漏写会静默套用 `villaPalace` 样式或退化为平顶盒阴影）：

1. `src/harbor/interior/courtyard.ts`：`courtyardLayout` 新增 `case '<kind>':`；
2. `src/harbor/interior/materials.ts`：`addCourtyardFence` 围栏与大门门柱；
3. `src/harbor/interior/materials.ts`：`addCourtyardGarden` 花坛、灌木、装饰件与围栏外树木；
4. `src/harbor/interior/materials.ts`：`buildSurroundings` 石砌台基色板与南向入户步道；
5. `src/harbor/interior/materials.ts`：`addSouthEntranceDoor` 固定入口大门（与大地图正门严格一致，不可被玩家在「门」页签更换）；
6. `src/harbor/interior/materials.ts`：`buildShadowEnclosure` 上层屋顶阴影轮廓（无 `else` 兜底）；
7. `src/harbor/interior/robot-nav.ts`：`buildOutdoorGraph` 室外路网节点、双向边与 4 类家务点；
8. `src/harbor/interior/scene.ts`：当新房屋 `rooms.length > 9` 时，将 `RoomShadows` 单格尺寸从 `Math.floor(maxTex / 3)` 改为按实际网格 `Math.max(columns, rows)` 计算并核对显存占用；`rooms.length <= 9` 时不改此文件。

详规与坐标边界见 [interior-layout-and-courtyard.md](references/interior-layout-and-courtyard.md)。

### 阶段 4：房屋进入加载背景插画与审图（强制绘图工具绘制）

> [!CAUTION]
> **强制铁律**：每种房屋的**竖版**与**横版**进入室内加载背景图，**必须根据该房屋实际三维模型的外观、配色、屋顶造型与庭院风格，使用绘图工具（`image-generator` / Nano Banana）独立绘制整幅场景插画**。**严禁**使用代码程序硬画、SVG/Canvas 拼接、纯色占位、复用其他房屋插画模板或直接用 3D 渲染截图替代。

- 源图保存为无损 PNG：`assets/source/art/loading/houses/<kind>-portrait.png`（2:3，原生 `832×1248`）与 `<kind>-landscape.png`（16:9，原生 `1344×756`）；
- 使用 `sharp`（Lanczos3、`fit: 'cover'`、`quality: 82`）导出至 `public/art/loading/houses/<kind>-portrait.webp`（`1024×1536`）与 `<kind>-landscape.webp`（`2048×1152`）；
- 在 `src/content/house-loading-scenes.json` 新增 `<kind>` 键（无 TypeScript 校验，漏填会退化为纯深绿底并跳过构建资源核验）；
- 按 [farm-art-review](../farm-art-review/SKILL.md) 完成独立审图，记录报告至 `docs/art-reviews/` 并同步 [docs/assets.md](../../../docs/assets.md#房屋室内进入加载背景) 表格。详规见 [assets-i18n-and-tests.md](references/assets-i18n-and-tests.md)。

### 阶段 5：12 语种翻译、测试同步与整合核对

- 遵守 [farm-i18n-text](../farm-i18n-text/SKILL.md)，12 语种全部同步 `src/locales/<lang>/harbor.ts` 的 `<kind>` 词条；仅当引入新 `RoomDef.id` 时同步 `src/locales/<lang>/house.ts` 的 `rooms`；
- 同步 3 个硬编码测试文件：`tests/decoration-economy.test.js`、`tests/decoration-lighting.test.js`、`tests/construction-passive.test.js`；
- 编译与验证执行条件：用户提到编译时，由 PM 在所有模块、素材与翻译完成后执行 `npm run build`（自动核验资源清单与加载图存在性）。`npm test`、`npm run art:check`、离屏渲染脚本运行与浏览器实景预览只在用户提到时执行。用户未提到的项目不执行也不询问。详规见 [assets-i18n-and-tests.md](references/assets-i18n-and-tests.md)。

## 多代理分工（farm-task-dispatch）

按 [farm-task-dispatch](../farm-task-dispatch/SKILL.md) 划分互斥文件所有权与依赖顺序：

| 所有者 | 独占可写文件 | 核心成果物 |
| --- | --- | --- |
| 数据所有者（一名） | `src/game/house-catalog.ts`、`src/game/decoration-economy.ts` | `<kind>`、默认屋顶色、房间门窗布局、基础售价 |
| 室外模型所有者（一名） | `src/harbor/<kebab-kind>.ts`、`src/harbor/decorations.ts` | 7×7 积木模型、12 色屋顶、夜景灯、正门与工厂接入 |
| 室内庭院所有者（一名） | `src/harbor/interior/courtyard.ts`、`src/harbor/interior/materials.ts`、`src/harbor/interior/robot-nav.ts`；仅 `rooms.length > 9` 时含 `src/harbor/interior/scene.ts` | 庭院布局、围栏绿化步道、固定正门、屋顶阴影、室外路网 |
| 室内界面所有者（条件设置，一名） | 仅单间开放式房屋（`doors: []`）时设置：`src/view/house-interior-ui.ts` | 无内门时隐藏或禁用「门」页签，避免死交互 |
| 加载插画所有者（一名） | `assets/source/art/loading/houses/<kind>-*.png`、`public/art/loading/houses/<kind>-*.webp`、`src/content/house-loading-scenes.json` | 绘图工具绘制的横竖屏原图、WebP 发布图与清单登记 |
| 审图者（一名） | `docs/art-reviews/<日期>-<主题>.md` | 室外 6 视角与加载插画的 `farm-art-review` 独立审图结论 |
| 多语言所有者（一名） | `src/locales/<12语种>/harbor.ts`；引入新房间 ID 时含 `src/locales/<12语种>/house.ts` | 12 语种建筑与房间名称及用途上限注释 |
| 测试所有者（一名） | `tests/decoration-economy.test.js`、`tests/decoration-lighting.test.js`、`tests/construction-passive.test.js` | 3 处硬编码测试同步 |
| PM | `docs/assets.md`、任务卡与整合交接 | 规格参数确认、接口冻结、diff 核对，用户提到时执行 `npm run build` |

依赖顺序：确认房屋规格大小 → 数据所有者冻结 `<kind>`、房间布局与基础价 → 室外模型所有者交付 7×7 模型并冻结正门与屋顶外观 → 室内庭院所有者、条件设置的室内界面所有者、加载插画所有者（依据已冻结的室外 3D 模型外观与庭院风格绘图）、多语言所有者与测试所有者并行 → 审图者验收 → PM 同步 `docs/assets.md` 并整合核对。

## 通用完成清单

- [ ] 已向用户确认房屋规格大小（`极小`／`小`／`中`／`大`）；占地、房间数、基础定价与单类地图上限默认按四档参考与现行公式执行，用户提出额外要求时已严格按用户覆写值落地。
- [ ] `src/game/house-catalog.ts` 已登记 `houseKinds`、`defaultHouseRoofColor` 与满足 5 项硬约束的 `houseLayouts[<kind>]`；`src/game/decoration-economy.ts` 已登记 `decorationPrices[<kind>]`，若用户覆写了递增公式或单类上限已同步新增 `decorationUnitPrice()`／`decorationAtLimit()` 专属分支。
- [ ] 若为单间开放式房屋（`doors: []`），已同步修改 `src/view/house-interior-ui.ts` 在无内门时隐藏或禁用「门」页签。
- [ ] `src/harbor/<kebab-kind>.ts` 完成 7×7 凸点对齐、12 色屋顶换色、`lawnLamp` 夜景与双开正门，并接入 `src/harbor/decorations.ts`。
- [ ] `src/harbor/interior/` 全部 8 处分支（`rooms.length <= 9` 时前 7 处）齐备，入口大门与大地图正门一致且不可在「门」页签更换，屋顶阴影与 7×7 屋顶造型一致，室外路网含 `out_steps` 且满足 `>= 0.45` 净空。
- [ ] 横竖屏加载背景图由绘图工具（`image-generator` / Nano Banana）对照实际 3D 模型独立绘制，导出至 `public/art/loading/houses/` 并在 `src/content/house-loading-scenes.json` 登记，完成 `farm-art-review` 审图与 `docs/assets.md` 同步。
- [ ] 12 语种 `harbor.ts`（及新增房间 ID 时的 `house.ts`）与 3 个硬编码测试文件同步完毕。
- [ ] 用户提到编译时，PM 执行 `npm run build` 通过；用户未提到的编译、测试、审图脚本或实景预览已如实标注“未验证”。
