# 室内饰面工作流（地板／墙面／内门）

本文档定义房屋室内地板、墙面与房间内门饰面的独立新增与修改流程。室内饰面不走三维家具建模链路，不涉及 `FurnitureBuilder` 或 `robot-interactions.ts`。

## 权限边界与旧款保护

1. **内门与入口大门隔离**。室内「门」饰面、`layoutDoorKeys(layout)` 与存档字段 `houseInteriors.<id>.doors` 仅作用于房间之间的内门。房屋入口大门固定跟随所属房型（含现行已实装房型及后续新增房型）与大地图室外正门对齐，玩家不可更换，饰面目录禁止覆盖入口大门。
2. **保留前 5 款旧款原序与手写几何**。地板、墙面、内门各自的前 5 款历史基础款采用独立手写几何与色板分支，禁止修改其 ID 顺序或重写其手写分支；其中 `ceramicTile`、`sageWainscot`、`frostedBathDoor` 被装修课程 `houseCourseSteps` 引用。新增与扩展款式一律走 `new*Catalog` 与 `SurfacePattern` 管线。
3. **无凸点与高饱和积木风格 ABS 色系**。所有室内饰面均不绘制积木风格凸点，配色延续大地图高饱和 ABS 积木风格。

## 1. 目录登记（`src/game/house-catalog.ts`）

将新款式对象 `{ id: string, price: bigint }` 追加到对应扩展数组末尾（顺序即抽屉展示顺序）：

| 饰面类别 | 追加数组 | 自动派生表 | 全屋解锁存档字段 | 现行装饰贝价格档位 |
| --- | --- | --- | --- | --- |
| 地板 | `newFloorCatalog` | `floorCatalog`、`floorById` | `houseFloorsUnlocked` | `300n–650n` |
| 墙面 | `newWallCatalog` | `wallCatalog`、`wallById` | `houseWallsUnlocked` | `300n–800n` |
| 内门 | `newDoorCatalog` | `doorCatalog`、`doorById` | `houseDoorsUnlocked` | `300n–700n` |

- 价格货币为装饰贝（`world.decorationShells`，`bigint`），一次性解锁后可在全屋各房间／各内门反复应用。

## 2. 归一化浮雕图案登记（`src/harbor/interior/surface-patterns.ts` 及三类 `*-patterns.ts`）

### 强穷尽绑定与渲染复用机制

- `src/harbor/interior/surface-patterns.ts` 通过 `PatternSet<typeof newFloorCatalog>`、`PatternSet<typeof newWallCatalog>`、`PatternSet<typeof newDoorCatalog>` 将目录 ID 与图案字典做 TypeScript 强穷尽校验；目录新增 ID 后若未在对应 `*-patterns.ts` 补齐同名键，编译阶段直接报错。
- 统一数据结构 `SurfacePattern`：

```ts
export type SurfacePattern = {
  readonly base: number
  readonly trim: number
  readonly parts: readonly (readonly [
    x: number, y: number, width: number, height: number,
    color: number, level: 1 | 2 | 3 | 4, angle?: number,
  ])[]
}
```

- **坐标系**：`x, y, width, height` 为 `[0, 1]` 归一化值（矩形中心与全宽／全高），原点位于饰面左上角，`+y` 向下；`angle` 为可选物理空间顺时针弧度（缩放至真实面尺寸后旋转）。
- **双端共用与零重编**：同一份 `SurfacePattern` 同时驱动三维房间外壳浮雕与抽屉二维色板 `surfaceCard()`。玩家更换地板、墙面或内门款式时，场景只重建室内外壳，不重建室外庭院，不重编着色器。

动物主题饰面的毛色与五官颜色取自 `src/harbor/interior/animal-motifs.ts` 的 `COATS`、`INK`、`PINK` 等常量，与动物家具一致。水果主题饰面的颜色取自 `src/harbor/interior/fruit-motifs.ts` 的 `FRUITS`、`SEED`、`BLOSSOM` 等常量，与水果家具一致。同一 `level` 的不同色零件禁止重叠。

### 三类饰面的绘图网格与辅助函数

#### 地板（`src/harbor/interior/floor-patterns.ts`）

- **单元与网格**：单格 `2×2` 世界单位平铺，使用 `100×100` 绘图网格（`+y` 向下）。
- **层级与收边**：`level` 取 `1 | 2 | 3`；无 `trim` 字段（由 `surface-patterns.ts` 在模块加载时自动令 `trim = base`）。
- **内置辅助函数**：
  - `rect(x, y, w, h, color, level = 1, angle = 0)`：按中心 `(x, y)` 与尺寸 `(w, h)` 归一化到 `100×100`。
  - `square(x, y, side, color, level = 1, angle = 0)`、`diamond(x, y, side, color, level = 1)`（45° 菱形）。
  - `frame(side, band, color, level = 1)`（四边方框）、`spokes(count, radius, length, width, color, level = 1, start = 0)`（放射辐条）。
  - `paw(x, y, s, color, level = 1)`（趾头朝上的爪印）、`bone(x, y, len, knob, angle, color, level = 1)`（骨头）。
  - `octagon(x, y, side, color, level = 1)`（相差 45° 的两个正方形，用于圆形水果）、`radial(x, y, count, r, len, w, color, level, start = 0)`（绕任意点的放射条）。
  - `pattern(base, ...parts)`：包装为 `floorPatterns` 条目，按绘制顺序从底到顶排布 `parts`。

#### 墙面（`src/harbor/interior/wall-patterns.ts`）

- **网格与半墙裁切**：使用 `20×44` 绘图网格（`1` 格 = `0.1` 世界单位，对应全高 `4.4` 墙面）。半高墙（高 `1.6`）自动保留底部第 `28–43` 行，设计腰线与墙裙图案时须保证下半区独立成景；三维渲染自动裁切门洞与外窗洞口。
- **层级与踢脚线**：`level` 取 `1 | 2 | 3`。
- **内置辅助函数**：
  - `rect(left, top, width, height, color, level = 1)`：按左上角 `(left, top)` 与宽高归一化到 `20×44`。
  - `band(y, h, color, level = 1)`（通宽横带）、`pair(x, y, w, h, color, level = 1)`（左右对称成对矩形）。
  - `sparkle(x, y, color)`（十字星光，占 `2` 与 `3` 级）、`heart(y, color)`（居中爱心，占 `1` 与 `2` 级）。
  - `wall(base, trim, ...parts)`：自动追加底部第 `42–43` 行踢脚线 `band(42, 2, trim)`，并按 `level` 升序排序输出。

#### 内门（`src/harbor/interior/door-patterns.ts`）

- **网格与纵横比**：使用 `100×200` 绘图网格，铰链固定在左侧（`x = 0` 侧），把手在右侧（`x ≈ 85..89`）。物理纵横比换算系数 `yScale = (3.46 / 200) / (1.7 / 100)`，双面装饰随门轴开合转动。
- **层级与把手**：`level` 取 `1 | 2 | 3 | 4`（内置 `lever`/`pull` 将把手背板置于 `3` 级、执手／拉手置于 `4` 级）。
- **内置辅助函数**：
  - `block(x, y, w, h, color, level = 1, angle = 0)`：按中心 `(x, y)` 与尺寸归一化到 `100×200`。
  - `bar(x0, y0, x1, y1, thickness, color, level)`、`diamond(x, y, span, color, level)`、`rays(...)`：自动按 `yScale` 校正物理角度与斜边厚度。
  - `panel(...)`、`pane(...)`：门芯板与带高光玻璃窗格。
  - `lever(metal, plate)`、`pull(metal, plate)`：标准执手与拉手组件。
  - `eyes(d, y, w, h, level)`：以 `x = 50` 对称、带高光的一对眼睛。
  - `door(base, trim, parts, handle = lever(brass, bronze))`：自动合并把手并按 `level` 升序排序输出。

## 3. 12 语种登记（`src/locales/<lang>/house.ts`）

同步更新全部 12 语种（`zh-CN`、`zh-TW`、`en-US`、`ja-JP`、`vi-VN`、`pt-BR`、`hi-IN`、`es-ES`、`tr-TR`、`de-DE`、`fr-FR`、`ko-KR`）的 `src/locales/<lang>/house.ts`：

- 地板写入 `floors.<id>`
- 墙面写入 `walls.<id>`
- 内门写入 `doors.<id>`
- 注释格式与 `zh-CN/house.ts` 一致：卡片文字宽 `84.67px`，`14px` 字｜上限：全角 `6`／半角 `10`。

## 无需改动的文件

以下文件全部自动从 `house-catalog.ts` 与 `surface-patterns.ts` 推导，新增或修改室内饰面时禁止改动：
- `src/game/house-interior.ts`
- `src/view/house-interior-ui.ts`
- `src/platform/world-save.ts`
- `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()`
- `npm run art:check` 相关登记文件

## 饰面交付检查清单

- [ ] 前 5 款旧款顺序与手写几何分支未被修改；新增款追加至 `newFloorCatalog` / `newWallCatalog` / `newDoorCatalog` 末尾。
- [ ] `*-patterns.ts` 键名与目录 ID 完全一致，通过 `PatternSet` 强穷尽对应；墙面下半区（第 `28–43` 行）在半墙裁切下完整协调，内门铰链在左侧、把手在右侧。
- [ ] 入口大门未纳入内门饰面或目录覆盖范围。
- [ ] 全部 12 语种 `src/locales/<lang>/house.ts` 已补齐对应 `floors` / `walls` / `doors` 条目且未超全角 `6`／半角 `10` 上限。
