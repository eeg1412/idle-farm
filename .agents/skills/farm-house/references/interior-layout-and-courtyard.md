# 房间布局、独立三维室内场景与庭院规格

路径均以仓库根目录为准。动工前先核对 [房屋室内外对齐](../../../../docs/development.md#房屋室内外对齐) 与 [房屋室内三维建模与灯光规范](../../../../docs/development.md#房屋室内三维建模与灯光规范)。

## 1. 数据、经济与房间布局

### 1.1 规格档位与 `src/game/house-catalog.ts`

1. **必需前置——规格大小**：动工前必须已确认新房屋所属规格档位（`极小`、`小`、`中`、`大`）；未传入规格大小时先向用户询问确认，禁止擅自默认档位。四档参考基线如下（表中「房间数」「基础定价」及后文「单类地图并存上限 `3` 栋」均为**默认参考值／默认公式**）：

| 规格档位 | 标准占地（室内凸点） | 默认参考房间数（内门数） | 默认基础定价（铂金币） | 现行已实装示例 |
| --- | --- | --- | --- | --- |
| 极小 | `6 × 8` 至 `8 × 8`（48–64 格，室内 `12×16` 至 `16×16` 凸点） | `2–3` 间（内门 `1–2` 扇） | `25,000n` | 暂无 |
| 小 | `10 × 10`（100 格，室内 `20×20` 凸点） | `4–5` 间（内门 `4–5` 扇） | `50,000n` | `villa`（`10×10`，5 房） |
| 中 | `14 × 12`（168 格，室内 `28×24` 凸点） | `6–7` 间（内门 `6–8` 扇） | `100,000n` | `villaLuxury`（`14×12`，7 房） |
| 大 | `18 × 14`（252 格，室内 `36×28` 凸点） | `8–9` 间（内门 `9–12` 扇） | `200,000n` | `villaPalace`（`18×14`，9 房） |

- **同档微调边界**：在满足偶数 `width`、南墙居中入口（`entrance.span = 2`）及单间净空 `>= 3×3`（或 `2×6` 卫生间）的前提下，可按建筑题材调整具体房间拆分。
- **用户覆写优先规则**：
  - **用户未额外指定时**：按上表参考基线与默认公式执行（房间数取对应档位参考区间；基础价取极小 `25,000n`／小 `50,000n`／中 `100,000n`／大 `200,000n` 且按 `base * (1n << owned)` 翻倍；单类地图并存上限取 `3` 栋）。
  - **用户提出额外要求时**（例如指定基础价为 `1000` 铂金币、指定特定房间数、或指定不同于 `3` 的单类地图上限），**一律以用户要求为准**：
    1. **覆写基础价／定价公式**：见 1.2 节，将 `decorationPrices[<kind>]` 直接设为指定值；若同时指定不翻倍或其他递增公式，同步在 `decorationUnitPrice()` 为该 `<kind>` 增加专属分支，并同步 `tests/decoration-economy.test.js` 与 `tests/construction-passive.test.js` 断言；
    2. **覆写房间数量**：按用户指定房间数切分，仍须遵守下文全部 5 项布局硬约束及条件门禁（`1` 间开放式 `doors: []` 须同步 `src/view/house-interior-ui.ts` 隐藏或禁用「门」页签；`> 9` 间房须同步 `src/harbor/interior/scene.ts` 阴影图集分母）；
    3. **覆写单类地图最大上限**：见 1.2 节，在 `decorationAtLimit()` 中、置于 `if (isHouseKind(kind)) return count >= 3n;` 之前为 `<kind>` 增加专属上限分支，并同步更新 `tests/decoration-economy.test.js` 上限断言。
- **极小规格／单间房（0 扇内门）条件门禁**：极小规格默认采用 `2–3` 间房（至少 `1` 扇内门），零改 UI 直接复用现行装修抽屉；若房屋采用 `1` 间开放式布局（`doors: []`，`layoutDoorKeys(layout)` 为空），必须同步修改 `src/view/house-interior-ui.ts` 在无内门时隐藏或禁用「门」页签，防止玩家在「门」页签选中款式后点击确认或全部应用仅弹“无改动”死交互。

2. **`houseKinds`**：追加英文 camelCase 标识 `<kind>`。新房型 ID 不限定 `villa*` 前缀，适用于木屋、农舍、联排、公寓、树屋、花房、别墅、庄园等任意建筑题材（例如 `cottageOak`）。
3. **`defaultHouseRoofColor`**：为 `<kind>` 指定 12 种 `HouseRoofColorId` 中的一种作为默认屋顶色。
4. **`houseLayouts`**：登记 `HouseLayoutDef = { kind, width, depth, rooms, entrance, doors, windows }`。每 1 格对应 `2×2` 积木风格凸点（`cellSize = 2`），地板世界坐标范围为 `x ∈ [-width, +width]`、`z ∈ [-depth, +depth]`。

现行已实装示例布局对照：

| 现行已实装示例 ID | 规格档位 | `width × depth` | 世界地板范围 | 房间数 | 内门数 | 外窗数 | 入口 (`entrance`) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `villa` | 小 | `10 × 10` | `x ∈ [-10, 10], z ∈ [-10, 10]` | 5 | 5 | 10 | `{ wall: 'south', x: 4, z: 9, span: 2 }` |
| `villaLuxury` | 中 | `14 × 12` | `x ∈ [-14, 14], z ∈ [-12, 12]` | 7 | 7 | 12 | `{ wall: 'south', x: 6, z: 11, span: 2 }` |
| `villaPalace` | 大 | `18 × 14` | `x ∈ [-18, 18], z ∈ [-14, 14]` | 9 | 11 | 16 | `{ wall: 'south', x: 8, z: 13, span: 2 }` |

**房间布局 5 项硬约束**：

1. **全覆盖与唯一房间 ID**：`rooms` 必须无重叠、无空洞地完全覆盖 `[0, width) × [0, depth)` 的每一格；同一房屋内 `RoomDef.id` 唯一。现行 9 种可直接复用的房间 ID：`living`、`kitchen`、`bedroom`、`guestBedroom`、`bathroom`、`guestBathroom`、`toilet`、`study`、`hobby`。新增不在此列表中的 ID 时，必须同步在 12 语种 `src/locales/<lang>/house.ts` 的 `rooms` 中追加词条。
2. **南墙居中入口**：`entrance.wall` 固定为 `'south'`，`entrance.z === depth - 1`，且必须满足 `entrance.x + entrance.span / 2 === width / 2`，以保证入口世界中心 `entCenterX === 0`，与南门台阶、入户步道及庭院大门中轴严格对齐（即 `width` 与 `entrance.span` 同奇偶；标准规格均为偶数 `width` 配 `span: 2`、`x: width / 2 - 1`）。入口格落入客厅或玄关所在房间，作为门净空区（禁止摆放 `solid` 家具）和室内机器人默认出生点。
3. **内门共享边与连通性**：`doors` 仅列出房间之间的内门，严禁包含入口大门。`axis: 'x'` 表示 `z - 1` 与 `z` 之间的横向隔墙，`axis: 'z'` 表示 `x - 1` 与 `x` 之间的纵向隔墙。每扇内门必须位于两个不同房间的共享边上，且全部房间从入口房间出发经 `doors` 连通可达，确保室内机器人寻路无孤岛。单间开放式（`rooms.length === 1`）时允许 `doors: []`，但必须同步满足上述 `src/view/house-interior-ui.ts` 无内门 UI 门禁。
4. **外窗合法边界**：`windows` 的 `offset` 与 `offset + span` 必须位于 `[0, width)`（`north`/`south` 墙）或 `[0, depth)`（`east`/`west` 墙）内；南墙外窗严禁与 `[entrance.x, entrance.x + entrance.span - 1]` 区间重叠。
5. **存档不可逆约束**：`src/platform/world-save.ts` 在读档时校验每栋房屋的房间数量、房间 ID、`layoutDoorKeys(layout)` 内门键与家具坐标边界。房型一经发布，后续修改其 `rooms` 或 `doors` 必须同步编写存档迁移逻辑。

### 1.2 `src/game/decoration-economy.ts`

- **基础价格登记**：在 `decorationPrices` 为 `<kind>` 登记基础价格（`bigint` 铂金币）。用户未额外指定时取四档默认参考值（极小 `25000n`、小 `50000n`、中 `100000n`、大 `200000n`；现行已实装示例对照：`villa: 50000n`、`villaLuxury: 100000n`、`villaPalace: 200000n`）；用户指定具体基础价时直接设为指定值（如 `1000n`）。
- **漏写风险**：`decorationPrices` 类型为 `Record<string, bigint>`，漏写 `<kind>` 不会产生 TypeScript 编译错误，运行时报价会失效。
- **默认规则（用户未覆写时自动继承）**：默认单类地图并存上限 `3` 栋（`decorationAtLimit`）；第 `k+1` 栋默认按公式 `base * (1n << owned)` 翻倍（回收保留 `owned` 不重置翻倍价，库存再摆放免费）；售庄保留拥有数与已摆房屋；购买受建造管理员被动折扣加成。
- **用户覆写落点**：
  1. **覆写定价递增公式**：若用户指定不翻倍或其他递增公式，在 `decorationUnitPrice()` 中为 `<kind>` 增加专属分支，并同步更新 `tests/decoration-economy.test.js` 与 `tests/construction-passive.test.js`；
  2. **覆写单类地图最大上限**：若用户指定不同于 `3` 的地图上限，在 `decorationAtLimit()` 中、置于 `if (isHouseKind(kind)) return count >= 3n;` 之前为 `<kind>` 增加专属上限分支（`src/game/harbor.ts`、`src/harbor/interface.ts`、`src/view/canvas-ui.ts`、`src/view/production-pages.ts` 均共用此函数，无需改动 UI），并同步更新 `tests/decoration-economy.test.js` 对该房型的上限断言。

## 2. 室内外三维共用硬约束

1. **凸点边界**：室内地板、墙面、内门与家具均不绘制积木风格凸点；房外草地保留 `1.0` 间距的积木风格凸点，草地凸点中心位于半整数 `x + 0.5, z + 0.5`。室外摆件按宽度对齐草地凸点：奇数宽物件锚定在 `.5`，偶数宽物件锚定在整数坐标。
2. **镜头与自然光**：进入室内与重置视角时，初始镜头方位由 `defaultViewQuarter() = (4 - houseTurn) % 4` 自动按室外房屋摆放朝向对齐；室内外太阳光、昼夜与天气光照由共享的 `applyNaturalLighting` 与 `applyDirectSunFilter` 自动与大地图同步，无需为新房型单独适配。
3. **积木风格比例与防共面**：室内建筑壳与庭院构件沿用积木风格 ABS 高饱和色系与厚实积木块面，相邻或叠放的不同色构件保持 `>= 0.02` 高度或法向差，杜绝 Z-fighting。室内家具贴墙净空 `z >= -0.86`，吸顶灯贴合 `y = 4.20` 且 `castShadow = false`。

## 3. 室内与庭院 8 处必改清单

以下前 6 处为条件分支或隐式 `else`，漏改不会报 TypeScript 错误，会静默套用 `villaPalace` 样式或退化为平顶盒阴影；全部 8 处必须逐项核对：

### 第 1 处：`src/harbor/interior/courtyard.ts` — `courtyardLayout`

- 在 `switch (kind)` 新增 `case '<kind>':`，返回 `as const` 庭院几何锚点对象。
- 必含字段：
  - `kind`、`gateX`（南院大门门柱中心 X，现行 `3.5`）、`entryX`（入口花盆 X，现行 `3.5`）、`entryZ`（入口花盆 Z，现行 `D + 2.5`）；
  - `fx`、`fz`（庭院围栏半宽与半深，须对齐草地半整数凸点，如 `W + 5.5`、`D + 6.5`）；
  - 本房型花坛、灌木、水景等成对摆件的东侧 X／南侧 Z 共享锚点（对侧取反）。
- 该函数返回值由 `materials.ts` 与 `robot-nav.ts` 共用，禁止在两处各自硬编码庭院坐标。

### 第 2 处：`src/harbor/interior/materials.ts` — `addCourtyardFence`

- 基于 `courtyardLayout` 返回的 `fx`、`fz`、`gateX`，为 `<kind>` 实现与建筑风格匹配的围栏段、普通立柱与南门门柱。
- 检查原有 `if (cottage) ... else if (luxury) ... else ...` 结构，改为按 `kind` 显式分支，消除未知 `kind` 静默落入 `villaPalace` 的风险。

### 第 3 处：`src/harbor/interior/materials.ts` — `addCourtyardGarden`

- 基于 `courtyardLayout` 锚点布置 `<kind>` 的入口花盆、前／侧／后院花坛、灌木、装饰水景与围栏外乔木。
- 夜间微光：低矮花卉、灌木与乔木统一通过 `GardenKit`（`underLeaves`、`tree`）挂接夜间庭院灯光，不直接新增场景光源。
- 净空与遮挡边界：
  - 全部庭院摆件必须避开外墙外缘 `W + 0.8 .. W + 2.0` 与 `D + 0.8 .. D + 2.0` 的石砌台基与散步道范围；
  - 全部高大乔木（`addParkTree` / `parkTree`）必须置于围栏（`fx`, `fz`）之外，留足树冠间距，防止树冠穿墙进入室内视野。

### 第 4 处：`src/harbor/interior/materials.ts` — `buildSurroundings`

- **石砌台基色板**：为 `apronPalette` 增加 `layout.kind === '<kind>'` 的独立色板（消除原三元表达式静默落入 `APRON_PAL`）。
- **南向入户步道**：在 `walkStartZ = D + 2` 至 `walkEndZ = plotHalf` 区间为 `layout.kind === '<kind>'` 铺设风格化步道与路缘，与南门阶梯（`z = D + 0.8 .. D + 2.0`，高度 `y: 0 → -0.34`）顺滑衔接，且路缘宽度窄于大门开口 `2 * gateX`。

### 第 5 处：`src/harbor/interior/materials.ts` — `addSouthEntranceDoor`

- 按[房屋室内外对齐](../../../../docs/development.md#房屋室内外对齐)为 `kind === '<kind>'` 新增显式分支，严格复刻大地图 7×7 模型正门的门扇造型、主体色、装饰压条、玻璃格数、门框柱式与五金（拉手、铰链、门廊壁灯）。
- 尺寸与运动接口保持一致：门洞宽 `openW = Math.min(ent.span * cellSize - WIN_MARGIN * 2, 3.32)`（即 `Math.min(ent.span * 2 - 0.36, 3.32)`），门洞顶高 `EXT_DOOR_TOP = 3.6`，通过 `buildLeaf` 返回 `{ leftPivot, rightPivot }` 以支持机器人经过时自动双开。
- 入口大门固定跟随房屋型号渲染，不加入 `layoutDoorKeys(layout)`，玩家在室内「门」装修页签中不可更换入口大门款式。

### 第 6 处：`src/harbor/interior/materials.ts` — `buildShadowEnclosure`

- 在 `1b` 段新增 `else if (layout.kind === '<kind>')`，构建与大地图 7×7 屋顶造型一致的不可见上层屋顶阴影轮廓（坡顶、山花、孟莎顶、穹顶、女儿墙或烟囱等）。
- 全部阴影几何严格位于 `y >= EXT_WALL_H`（`4.6`）且水平投影在 `[-roofHalfW, +roofHalfW] × [-roofHalfD, +roofHalfD]` 内，仅设置 `castShadow = true`（使用 `materials.shadowOnly`），总高度适配太阳阴影视锥 `far = 135`。
- **漏写风险**：此函数没有 `else` 兜底；漏写 `<kind>` 分支会导致房屋室内外太阳阴影退化为平顶方盒。

### 第 7 处：`src/harbor/interior/robot-nav.ts` — `buildOutdoorGraph`

- 基于 `courtyardLayout(layout)` 返回的锚点，为 `yard.kind === '<kind>'` 构建室外路网节点 `rawNodes`、双向边 `rawEdges` 与园艺家务停靠点 `choreSpots`。
- 强制要求：
  1. 节点列表必须包含 `['out_steps', entCenterX, D + 2.1]`（与 `buildGraph` 中固定的 `stepsNodeId: 'out_steps'` 一致），并经双向边连通全部院内通行通道；
  2. 家务点覆盖 `sweepOutdoor`、`waterOutdoor`、`trimOutdoor`、`inspectGarden` 四类动作，每个停靠点设置准确的 `lookX`、`lookZ` 朝向目标摆件或步道；
  3. 每一条通行边与花坛、灌木、水景、围栏立柱及门柱之间保持 `>= 0.45` 凸点净空，避免机器人穿模。

### 第 8 处：`src/harbor/interior/scene.ts` — 超过 9 间房的阴影图集门禁与地面边界

- **房间数 `<= 9` 时**：`RoomShadows` 默认使用最大 `3×3` 阴影图集网格，无需修改 `src/harbor/interior/scene.ts`。
- **房间数 `> 9` 时（必须同步修改）**：
  1. `RoomShadows` 按 `columns = Math.ceil(Math.sqrt(roomCount))`、`rows = Math.ceil(roomCount / columns)` 切分阴影图集，但当前 `scene.ts` 硬编码了按 `3` 切分单格上限 `Math.floor(maxTex / 3)`，仅安全容纳 `<= 9` 间房；当新房屋 `layout.rooms.length > 9` 时，必须改为按 `Math.max(columns, rows)` 计算单格尺寸 `tile`，防止超出 GPU `maxTextureSize`；
  2. 核对 `RoomLightVolume` 烘焙三维纹理显存占用，公式为 `(width * 8) * (depth * 8) * 60 * 8` 字节（参照现行已实装示例 `villaPalace` `18×14` 为 `7,741,440` 字节，即 `7.38 MiB`），超大图幅须在设计评审阶段确认显存预算。
- **地面尺寸边界**：`buildSurroundings` 中外围草地半宽 `outerHalf = 120`、`plotHalf = Math.ceil((Math.max(W, D) + 32) / 8) * 8`，要求 `Math.max(width, depth) <= 80`（现行最大为 `18`），超过时必须同步扩大 `outerHalf`。
