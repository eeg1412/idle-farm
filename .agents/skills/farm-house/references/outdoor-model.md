# 大地图 7×7 三维积木外观建模规格

路径均以仓库根目录为准。动工前先核对 [建筑凸点对齐](../../../../docs/development.md#建筑凸点对齐) 与 [房屋室内外对齐](../../../../docs/development.md#房屋室内外对齐)。参考现行已实装示例：`src/harbor/villa.ts`、`src/harbor/villa-luxury.ts`、`src/harbor/villa-palace.ts`。

## 1. 模块位置与导出签名

- 新建独立文件 `src/harbor/<kebab-kind>.ts`（新房型 ID 不限定 `villa*` 前缀，适用于木屋、农舍、联排、公寓、树屋、花房、别墅、庄园等任意建筑题材；例如 `cottageOak` 对应 `src/harbor/cottage-oak.ts`）。
- 导出工厂函数：

```ts
export function <camelKind>(
  view: LampView = 'map',
  roofColor?: HouseRoofColorId,
): {
  root: Group
  setDoorOpen: (fraction: number) => void
  dispose: () => void
}
```

- `dispose` 固定调用 `release(root)` 释放 `Kit` 生成的几何与实例资源。

## 2. 7×7 底板坐标与凸点对齐

依据 `src/harbor/plot-grid.ts` 与[建筑凸点对齐](../../../../docs/development.md#建筑凸点对齐)：

1. **网格基准**：7×7 底板局部坐标范围为 `x, z ∈ [-3.5, +3.5]`；整格凸点中心位于整数 `-3, -2, -1, 0, 1, 2, 3`，整格砖边界位于半整数 `-3.5, -2.5, ..., +3.5`。局部 `+Z` 朝向前方街道（对应室内南墙入口）。
2. **结构对齐**：基座、墙柱、门窗洞口、过梁、屋檐、屋顶与烟囱全部按整格排布。奇数格宽构件居中于整数凸点，偶数格宽构件居中于半整数砖缝。模型绕底板中心执行四向 90° 旋转（`turn = 0 | 1 | 2 | 3`）后仍须严格对齐世界半整数凸点网格。
3. **屋顶凸点**：屋顶外露连接凸点使用 `Kit.gridStud(x, y, z, color)` 绘制，不得拉伸点距或单独偏移凸点位置。仅在屋顶补齐凸点不构成建筑对齐，下方承托砖与墙柱必须同样落格。
4. **防共面 Z-fighting**：相邻或叠放的不同色积木构件禁止共享同一顶面或侧面坐标，垂直或法向高度差必须 `>= 0.02`。
5. **建筑高度与屋顶气泡**：现行已实装示例（`villa`、`villaLuxury`、`villaPalace`）峰值高度区间为 `6.26–7.13`（`src/harbor/interface.ts` 投影名义屋顶高度为 `7.5`）。屋顶操作气泡由 `projectedHeight()` 自动读取模型实际包围盒高度，无需为新房型硬编码高度表。

## 3. 12 色屋顶换色接入

- 调用 `resolveHouseRoofPalette('<kind>', roofColor)`（来自 `src/game/house-catalog.ts`）获取 `{ id, main, light, dark }` 三阶色板。
- 屋顶主瓦面、檐口、屋脊、老虎窗顶或穹顶等屋顶主体必须使用返回的 `palette.main`、`palette.light` 与 `palette.dark`，禁止写死单一屋顶颜色。
- 全部 12 种支持色 ID（与 12 语种 `house.roofColors` 一一对应）：`terracotta`、`slate`、`verdigris`、`crimson`、`amber`、`forest`、`cobalt`、`sky`、`plum`、`rose`、`walnut`、`charcoal`。

## 4. 夜景窗灯与自发光校验

- 全部窗玻璃、门扇窗格玻璃及门廊壁灯发光体写入独立 `glass = new Kit()`，与主体积木 `k = new Kit()` 分离。
- 主体玻璃经 `lawnLamp(root, glass, view)` 挂接；位于活动门扇 `Group` 内的门窗玻璃随各自门扇经 `lawnLamp(leaf, leafGlass, view)` 挂接，确保开门旋转时发光面同步移动。
- 约束检验：在 `lightLines(1)` 开启夜景时，模型内玻璃网格的 `material.emissiveIntensity` 必须 `> 0`，在建造卡片视图（`view === 'card'`）下保持关闭状态，以通过 `tests/decoration-lighting.test.js` 校验。

## 5. 居中双开正门与室内对齐基准

现行已实装示例（`villa`、`villaLuxury`、`villaPalace`）统一采用前墙居中双开内推门，新房型须遵守同一对齐接口：

- **洞口与门槛**：标准正门宽 `doorWidth = 3`（占 `x = -1, 0, 1` 三列，边界 `x ∈ [-1.5, +1.5]`），门洞高 `doorHeight = 3.6`，门槛顶面 `y = 0.033`，门扇底部净空高于门槛防止穿插。
- **活动门扇与铰链**：左右门扇各自以独立 `Group` 置于铰链坐标 `(±1.5, 0, doorZ)`，并标记 `leaf.userData.motion = true`。`setDoorOpen(fraction)` 按开合比例旋转门扇：左扇向内旋转 `+angle`，右扇向内旋转 `-angle`（`fraction = 0` 完全闭合）。
- **室内外唯一对齐基准**：室外正门的门扇造型、主体色、装饰压条、玻璃分格、门框柱式与五金（拉手、铰链、门廊灯）冻结后，直接作为 `src/harbor/interior/materials.ts` 中 `addSouthEntranceDoor` 的唯一复刻基准，室内入口大门必须与之视觉一致。

## 6. 大地图工厂接入与自动继承行为

### 必须修改

在 `src/harbor/decorations.ts` 中：

1. 显式导入新建模型工厂 `import { <camelKind> } from './<kebab-kind>'`；
2. 在 `decorationModel()` 的房屋分派段新增：

```ts
if (kind === '<kind>') return <camelKind>(view, choice.roofColor)
```

> [!WARNING]
> 漏加该分支不会触发 TypeScript 编译错误，运行时会静默落入 `townDecoration(k, kind)` 导致报错或错模。

### 自动继承（无需改代码）

只要 `<kind>` 已登记在 `src/game/house-catalog.ts` 的 `houseKinds` 中，下列功能自动按 `isHouseKind` 生效：

- **建造菜单缩略图卡片**：由 `src/harbor/decoration-cards.ts` 实时从 3D 模型离屏渲染为 `192×160` 卡片，无需单独交付二维建造卡片图；
- **屋顶操作气泡**：点击已摆放房屋后自动显示 4 按钮屋顶气泡（编辑、换顶色、改名、进入）并共用 `src/harbor/roof-bubble.ts`；
- **屋顶换色面板**：自动列出全部 12 种屋顶色并标注 `defaultHouseRoofColor[<kind>]` 为默认色；
- **萤火虫屏蔽区**：`src/harbor/firefly-mask.ts` 自动按房屋占地屏蔽室内区域；
- **交互弹窗**：首次摆放后的房屋命名弹窗、收回有家具房屋的二次确认窗均自动触发。

## 7. 室外模型 6 视角离屏审图

- 参照 `scripts/render-villa.mjs` 编写 Node.js（`.mjs`）离屏抽帧脚本（仓库禁止新增 `.py` 文件），导出四向正交／等轴视角、顶视与夜景发光视图共 6 视角静态图。
- 审图核查项（按 [farm-art-review](../../farm-art-review/SKILL.md) 执行）：
  1. 底板 7×7 边界、四向旋转凸点对齐与砖缝连贯性；
  2. 门框、窗台、屋檐、屋顶与装饰压条无共面闪烁（Z-fighting）；
  3. 12 色屋顶换色覆盖全部预定瓦面，且与墙面配色协调；
  4. 夜景模式下窗玻璃与门廊壁灯自发光正常；
  5. 正门造型、比例、门扇开合方向清晰，可完整对应到室内入口大门。
- 审图证据图仅保存在本地忽略目录，不提交到仓库；`docs/art-reviews/` 报告记录本地路径、SHA-256 并注明“证据图仅本地保存”。运行离屏渲染脚本须有用户验证授权；未执行时在交付报告中如实标注“未验证”。
