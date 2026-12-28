---
name: idle-farm-manor-owner-3d
description: 根据《放置庄园》庄园主（Manor Owner）的 2D 模块化拼装配件（体型、肤色、眼睛与表情、发型、服装、鞋子、头饰），同步制作并验收对应的 3D 积木风格模块化人仔模型（src/harbor/figures/manor-owner/）。用于为庄园主新增或修改任意 2D 配件后同步补齐 3D 积木造型、调整 3D 发帽避让防穿模、或执行多角度离屏抽帧审图。
---

# 庄园主 2D→3D 积木风格人仔模块化建模规范

路径均以仓库根目录为准。执行本技能前，先读 [AGENTS.md](../../../AGENTS.md)、[parts.ts](../../../src/harbor/figures/parts.ts)、[citizens.ts](../../../src/harbor/citizens.ts) 与 [compositing_spec.md](../idle-farm-manor-owner-parts/references/compositing_spec.md)。

## 1. 管理员与庄园主共通建模与骨骼管线

庄园主 3D 人仔与全部 30 位大地图管理员**共用同一套建模底座、面部印刷与 6 骨骼蒙皮管线**，禁止另起独立骨架或第二套面部画风：

1. **共用 [parts.ts](../../../src/harbor/figures/parts.ts) `mould()` 与 `printFace()`**：
   - `buildManorOwnerParts()` 直接调用 `mould(build, female, brow, faceOptions)`，不再自建独立 `Head` 类或手拼 `Moulding[]`。
   - `printFace(k, female, brow, options?)` 在不传 `options` 时保持全部管理员的原始极简印刷零变更；传入 `FaceOptions` 时基于同一套积木风格圆豆眼坐标（`x = ±0.191, y = 2.414, z = 0.517, r = 0.068`）叠加下半圆瞳色微光（`r = 0.040`）、奶油高光（`0xfff6d9`）与 4 种极简表情（`smile` / `happy` / `unhappy` / `angry`）。
   - **禁止绘制方形白眼白、粗方块睫毛或方块露白牙大嘴**。
2. **共用 [citizens.ts](../../../src/harbor/citizens.ts) `createSkinnedFigure()`**：
   - `citizen()` 与 `createManorOwnerPreview()` 共用 `createSkinnedFigure(name, parts, phase)`，共享 `bake(parts, true)`、`brickPlastic(true)` 积木风格 ABS 材质、6 骨骼层级（`hips → body / legL / legR`、`body → head / left / right`）以及同一套待机呼吸与轻缓张望姿态 `pose(t, 0, 0)`。
3. **严格对齐管理员比例与关键坐标基准（局部空间）**：
   - 脚底：`y = 0`；鞋底与靴面：`y = 0 .. 0.30`（`bootCenter = 0.064`, `bootDepth = 0.723`）
   - 双腿：统一 `leg(s).box(s * 0.25, 0.23, 0, 0.465, 0.69, 0.57, ...)`，髋关节高 `hipHeight = 0.892`
   - 躯干核心：所有服装统一沿用管理员标准 `body.box(0, 0.854, 0, 1.0, 1.026, 0.66, ...)`（`body_b` 仅通过略收袖径 `0.32`、柔美领腰饰和腮红区分，不压扁或拉长躯干）
   - 高腰裙摆：所有裙装（`f1_olive_apron`、`f2_harbor_sailor`、`f3_vineyard_cardigan`、`f4_apricot_tea`）裙摆范围严格落在 `y = 0.68 .. 0.92`（宽 `1.08 .. 1.18`，厚 `0.74 .. 0.80`），完整露出下方修长双腿与鞋袜
   - 双臂中心：`x = ±0.665`；手掌由 `parts.ts` `hand()` 统一生成，为实心片状，侧面轮廓呈 U 形：上端接袖口，两侧竖直，下端圆角，无缺口（`x = ±0.696`、厚 `0.2`、`y = 0.91..1.185`、`z = -0.185..0.185`，位于袖口正下方居中）；抬手与持物动作另加 `handLift` 抬角，使手掌落在握持点
   - 颈与圆柱头：`neck y = 1.868 (r=0.301)`；`head y = 1.997..2.846 (r=0.546, h=0.849)`；双耳 `x = ±0.536, y = 2.24`
   - 面部印刷基准：`z = +0.517 .. +0.555`（眼睛 `y = 2.414, x = ±0.191`；眉毛 `y = 2.533`；嘴 `y = 2.183..2.202`；腮红 `y = 2.313, x = ±0.308`）
4. **禁止共面 Z-fighting**：
   - 两块不同色积木朝向相同、互相重叠且外露的面，单侧间距须 `>= 0.005`。金属圆扣 `disc()`、领结、条纹、口袋、帽带、眼部高光与基层之间同样适用。核对方法见[共面核对](#5-共面核对)。

## 2. 2D 配件 → 3D 模块映射架构

所有 3D 庄园主部件集中在 `src/harbor/figures/manor-owner/`，与 [src/content/manor-owner.json](../../../src/content/manor-owner.json) 的全部 ID 严格一一对应：

| 模块文件 | 职责 | 关键工艺与防穿模约束 |
| --- | --- | --- |
| `palette.ts` | 5 档肤色（`porcelain`/`peach`/`wheat`/`caramel`/`cocoa`）及闭顶帽/长靴登记 | 与大地图管理员暖阳光照一致，兼顾高光层次与深肤色饱和度 |
| `face.ts` | 10 款眼型 ID → `parts.ts` `mould()` 所需 `{ female, brow, faceOptions }` 映射 | 不自绘独立面部几何，统一由 `parts.ts` `printFace()` 绘制圆豆眼与 4 表情 |
| `hair.ts` | 10 款 3D 发型构建器，接收 `underClosedHat: boolean` | 均配主/亮/暗三色与斜切刘海/圆锥发束（`head.cyl`）；注意 `citizens.ts` `bake()` 会通过 `variant(geo, 2)` 把圆柱转成 10 边直圆台，圆柱头在 `y = 2.846` 仍保持完整顶点半径 `r = 0.546`。**非帽态（`underClosedHat === false`）使用同主色三段圆润内发帽（`y = 2.61..3.13`，`y = 2.846` 处内切半径 `>= 0.575 >> 0.546` 杜绝 360° 露皮环）+ 圆弧圆柱后脑与后发束（禁止平直大后脑方砖），顶面叠放厚实立体积木风格发瓣/编发环/波浪/卷发/呆毛/放射尖刺（总高 `y ≈ 3.18..3.32`，禁止贴面薄片导致碎三角 Z-fighting）**；`underClosedHat === true` 时严格压低发冠至 `y = 2.62..2.705, r <= 0.560`、后脑 `z >= -0.575` 并收短刘海与隐藏蓬松顶发，长发后片置于 `z <= -0.40` 避免穿入背部与手臂 |
| `headwear.ts` | 9 款 3D 头饰构建器（闭顶帽 + 发饰/护目镜） | 闭顶帽采用多层渐收圆台帽冠与优雅倾角（如草帽 `tilt = 0.11, lift = -0.05` + 6 瓣雏菊 `disc`），且在 `y = 2.846` 处内切半径留足余量完整包覆 10 边头顶与压低发冠；非帽头饰（花环、发箍、发夹、护目镜）紧贴饱满发顶轮廓（花环 `r = 0.645, y ≈ 2.85`、发箍 `rX = 0.665, rY = 0.605`、樱桃发夹 `x = -0.53`、护目镜绑带 `r = 0.662..0.642, y = 2.73`） |
| `outfit.ts` | 10 款 3D 服装（标准躯干、双袖、高腰裙摆与裤腿） | 躯干 `1.0 × 1.026 × 0.66`，双腿 `0.465 × 0.57`，裙装裙摆 `y = 0.68..0.92`，金属扣/胸针优先用 `disc()`，返回 `LegCoverage` 供 `shoes.ts` 协调袜筒 |
| `shoes.ts` | 10 款 3D 鞋子/靴子/袜子 | 遵循 `bootCenter`/`bootDepth` 并对齐 `0.465 × 0.57` 腿柱；`shoes_m2_riding_boots` 靴筒 `0.491 × 0.615`（`x = ±0.252`）完全包覆裤脚无 Z-fighting |
| `index.ts` | `buildManorOwnerParts()` 与 `createManorOwnerPreview()` | 经 `parts.ts` `mould()` 与 `citizens.ts` `createSkinnedFigure()` 构建人仔；使用贴地双层半透明柔和椭圆影（无厚重木底座）；缺任一 ID 直接抛出错误 |

## 3. 实时预览舞台与光照规约

- [manor-owner-preview.ts](../../../src/harbor/manor-owner-preview.ts) 必须**复用大地图共享 `WebGLRenderer`**，离屏渲染到单个 `WebGLRenderTarget` 后转 `CanvasSource` 交给 `src/gl-ui`，严禁新建第二个 `WebGLRenderer`。
- **光照与构图与大地图管理员对齐**：
  - 左前上暖阳主光 `DirectionalLight(0xfff1d6, 2.05)` 位于 `(-5.5, 9.0, 5.5)`；
  - 右后上冷色轮廓补光 `DirectionalLight(0xc8e7ff, 0.85)` 位于 `(4.5, 5.5, -5.0)`；
  - 半球环境光 `HemisphereLight(0xfff9ee, 0x9aa47e, 1.15)`；禁止添加过曝正面平光；
  - 默认偏角 `DEFAULT_YAW = 0.26`（微向右看，与 2D 立绘一致），配合透明落地柔影自然承托于石板露台背景。
- 仅在配件、表情、旋转角度变化或待机动画帧按需重绘，面板关闭或销毁时立即释放几何、骨骼、渲染目标与 `CanvasSource`。

## 4. 新增 2D 配件同步 3D 工作流

每当通过 `idle-farm-manor-owner-parts` 新增或修改庄园主 2D 配件时，按以下顺序同步完成 3D：

1. **核对 2D 视觉特征**：打开目标配件的 2D 原图与拼装图，提取主色、亮色、暗色、点缀色、廓形关键特征（如领口、扣子、蝴蝶结、帽檐倾角、鞋袜高度）与是否属于 `closedCrown` 或 `overOutfit`。
2. **实现对应 3D 构建函数**：在 `src/harbor/figures/manor-owner/` 对应模块登记同一 ID，遵循第 1、2 节的共通管线、管理员比例与防穿模约束。
   写完后按[共面核对](#5-共面核对)逐件检查新增和改动的零件，并运行扫描脚本，结果须为 0 处。
3. **执行多角度离屏抽帧审图**（需确认验证/审图授权；界面任务审图走 `farm-ui-review`）：
   ```bash
   node .agents/skills/idle-farm-manor-owner-3d/scripts/render-manor-owner-3d.mjs --preset <presets|all> --tag <标签>
   ```
   输出多角度拼图（正面、左前 45°、右前 45°、背面 3/4）到 `assets/source/ui-reviews/manor-owner-3d/<标签>/`（不入库）。
4. **逐项视觉审查**：
   - 脸部圆豆眼、服装比例、裙摆高度、头发三色层次、帽子倾角与整体塑料质感与大地图管理员 100% 统一；
   - 2D 与 3D 的配色、发型轮廓、服装辨识度、头饰特征一眼可对应；
   - 360° 四个角度下无头发穿出帽顶、无长发穿入躯干、无长靴与裤腿 Z-fighting、无脸部眼嘴漂浮或穿模；
   - 切换 `body_a` / `body_b`、5 肤色、4 表情和「无头饰」均无异常。
5. **未通过则修订重拍**，直至全部通过。

## 5. 共面核对

适用于庄园主、30 位管理员（`src/harbor/figures/*.ts`）、游客（`visitor-model.ts`）和手持道具。两面深度相等时，显示哪一面随镜头和动作变化，画面就会闪烁。边界坐标的算法与常见接法见 [farm-furniture 的共面核对](../farm-furniture/references/modeling-and-lighting.md#共面核对)，小人另有以下要求：

- **间距**：单侧 `>= 0.005`。尺寸 `w`、`h`、`d` 改动会平分到两侧，宽度差 `0.01` 才得到单侧 `0.005`。飞行棋类棋盘把小人缩到约 `0.4` 倍，间距过小在远镜头下无法分辨。
- **网格**：`bake()` 把最长边不超过 `0.57` 的方块改为直角方块、圆柱改为 7 边，其余保留圆角方块、圆柱改为 10 边。圆柱侧面是平面，会与方块侧面或同轴圆柱的侧面重合。

| 接法 | 共面位置 | 处理 |
| --- | --- | --- |
| 披肩、马甲、背带套在躯干外 | 肩部顶面 | 外层顶面高出躯干顶面 `0.005` 以上 |
| 领口、领结、前襟贴在躯干前 | 顶面与前表面 | 顶面低于躯干顶面，前表面逐层向外 |
| 袖口、裤脚、鞋帮、袜口环绕肢体 | 左右与前后侧面 | 外层宽、深各比内层大 `0.01` 以上 |
| 同尺寸小方块斜向交错成辫子、麻花 | 前后面 | 相邻方块的深度相差 `0.01` 以上 |
| 长发后片与帽子后片、披肩 | 背面 | 对全部发型核对，优先调整帽子一侧 |
| 腿部饰条与躯干下摆 | 左右侧面。双腿只前后摆动，侧面始终平行 | 躯干与腿的外侧面相差 `0.005` 以上 |

- **坐姿**：管理员的坐姿由 `figures/seated.ts` 从站姿自动裁出，庄园主的坐姿写在 `outfit.ts` 与 `shoes.ts`。站姿改动后，坐姿一并核对。
- **搭配**：服装、鞋、发型、头饰可任意组合。新增一件配件，须与其他类别的全部配件核对。

扫描脚本覆盖以上小人、姿势、搭配和道具，输出每处共面的方向、间距和零件参数。新增或修改小人、手持道具的模型后必须运行，无须用户提到；有共面时修正后重新运行，报告写明结果。修改 `parts.ts`、`citizens.ts`、`seated.ts` 等共用文件后，检查全部范围：

```bash
node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs                          # 全部
node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs owner --only outfit_f9   # 庄园主指定配件
node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs managers --near          # 列出间距小于 0.005 的面
```

- 范围参数为 `managers`、`owner`、`visitors`、`props`，省略时检查全部。
- 默认模式列出单侧间距不超过 `0.0024` 的面，交付时必须为 0 处。`--near` 用于核对本次新增和改动的零件，这些零件不得出现在结果中。
- 脚本不检查动作过程中不同骨骼之间短暂出现的共面，也不检查道具与手、小人与家具之间的共面。手持道具各零件组单独检查。
