# 人物工作流（管理员、行脚商）

适用对象：大地图上巡游的 12 个角色（estate、tasks、field、livestock、fish、mine、processing、refining、warehouse、research、merchant、orders）各女／男两版。建筑见 [建筑工作流](buildings.md)。风格硬规则见 [风格规范](style.md)。

## 1. 文件位置

| 内容 | 路径 |
| --- | --- |
| 通用人物模型 | `assets/source/art/estate-managers/model.mjs`（`drawManager`） |
| 角色色板与造型参数 | `assets/source/art/estate-managers/profiles-farm.mjs`、`profiles-town.mjs` |
| 任务管理员女版专用模型 | `assets/source/art/estate-managers/tasks-female.mjs`（`drawTaskManager`） |
| 行脚商睡眠与营地 | `assets/source/art/estate-managers/merchant-sleep.mjs` |
| 导出脚本 | `scripts/export-estate-live-managers.mjs` |
| 成品 | `public/art/estate-live-managers/<role>-<female\|male>.glb` |
| 立绘对照 | `public/art/managers/portraits/<role>/<female\|male>-<angry\|happy\|sad\|smile>.webp` |

导出命令形式（需用户授权才运行）：`node scripts/export-estate-live-managers.mjs node_modules/@shapeshift-labs/ink-studio [角色ID…]`；不带角色 ID 时导出全部，未知 ID 抛错（`export-estate-live-managers.mjs:10-19`）。

## 2. 结构：无骨骼，按姿势换网格

- 人物 GLB 不含骨骼、蒙皮或 glTF 动画。每个姿势是一个独立网格节点 `Pose N`（`export-estate-live-managers.mjs:28-34`）。
- 标准 8 个姿势：`phases = [null, 0, 1/6, 2/6, 3/6, 4/6, 5/6, 'reach']`（`:22`）→ `Pose 0` 站立、`Pose 1`–`Pose 6` 行走一周 6 帧、`Pose 7` 伸手。运行时行走帧为 `1 + floor(gait / 0.86 * 6) % 6`（`src/view/estate-manager-roaming.js:292`），`poseCount = 8`（`:10`）。
- 行脚商追加：`Pose 8` 睡姿、`Pose 9`–`Pose 20` 进入睡铺 12 帧、`Pose 21`–`Pose 32` 起身 12 帧（首末帧复用站立／睡姿网格），以及 `Camp Packed` 收起的铺盖（`export-estate-live-managers.mjs:35-54`）。
- 场景：默认场景 `Idle` 只含 `Pose 0`，第二场景 `Poses` 含全部节点（`:56-58`）；运行时以 `'Poses'` 场景载入（`estate-manager-roaming.js:201`）。
- 动作由 `walk = { forward: cos(2πphase), up: sin(2πphase), reach }` 驱动（`model.mjs:312-317`），腿、臂按 `part()` 分件绘制（`model.mjs:300-323`）。

## 3. 比例

- 模型坐标为任意单位，运行时把 `Pose 0` 包围盒高度缩放到 1.76（`estate-manager-roaming.js:8`、`:213-216`）。所以 `Pose 0` 的最高点（发顶或帽顶）决定全身缩放；改帽子高度会改变整个人的显示大小。
- 通用模型关键高度（`model.mjs`）：靴底 0.012（`:65`），腰带 1.65（`:121`），肩 2.35–2.73（`:86`），脖 2.84（`:87`），下巴约 3.05，头顶约 4.97（`:151-152`），帽顶最高 5.31（`:264`）。按此推算约 2.6 头身（未经审图核对）。
- 头部宽度 0.88–1.09，肩宽女 0.63／男 0.73（`model.mjs:151-152`、`:318`）。

## 4. 男女差异（通用模型）

性别由 `profile.id` 以 `-female` 结尾判定（`model.mjs:305`）。

| 项 | 女 | 男 | 位置 |
| --- | --- | --- | --- |
| 默认发型 | `bob` | `short` | `model.mjs:307` |
| 肩宽 | 0.63 | 0.73 | `:318` |
| 下颌宽 | 0.65 | 0.72 | `:152` |
| 眼高 | 0.35 | 0.30 | `:214` |
| 眉高 | 3.976 | 3.941 | `:216` |
| 腮红 | 有 | 无 | `:218` |
| 披风下摆 | 全长裙摆 | 短摆 | `:81` |

`tasks-female` 不走通用模型，改用 `drawTaskManager(m, 'final', phase, 'roam')`（`model.mjs:301-304`），专用色板在 `tasks-female.mjs:1-22`。

## 5. 角色参数

- 每个角色在 `profiles-*.mjs` 写一条 `{ id, skin, hair, hairLight, cloth, trim, accent, hairStyle, hat, hatColor?, outfit, glasses?, goggles?, headTie?, facialHair?, brow?, eye? }`（`profiles-farm.mjs:1-40`）。
- 现用取值：`hairStyle` ∈ short／swept／bob／long／bun／braid／curly（另有 `beard` 分支，`model.mjs:228`）；`hat` ∈ none／beret／kerchief／wide／helmet／cap（`hood` 有代码分支，`model.mjs:249-257`）；`outfit` ∈ coat／dress／cape／vest／apron／work／uniform。未列出的 `hat` 值按通用帽檐帽绘制（`model.mjs:259-272`）。
- `prop` 字段在档案中存在（例如 `profiles-farm.mjs:6`），`model.mjs` 与导出脚本不读取它，地图人物不绘制手持物。

## 6. 建模步骤

1. 新角色或改角色：先打开同角色 `public/art/managers/portraits/<role>/` 四张立绘，列出发型、发色、肤色、服装款式与主色、帽子、眼镜／护目镜／头巾、胡须等特征，写入任务卡。
2. 只改 `profiles-*.mjs` 的参数即可表达时，不改 `model.mjs`；需要新部件时在 `model.mjs` 增加由档案字段开关的分支，不改变其他角色的输出（需 PM 确认 `model.mjs` 所有权，因为它影响全部 23 个通用角色）。
3. 颜色只取档案字段与共用色，派生色只用 `darken`／`lighten`（`model.mjs:18-19`）。
4. 不改 8 个标准姿势的数量与顺序，行脚商不改 `Pose 8`–`Pose 32` 与 `Camp Packed` 的结构；运行时按序号和名称查找（`estate-manager-roaming.js:209-211`、`:220-221`）。
5. 正面朝 +Z（`src/view/estate-live-scene.js:275`），双脚落在 y≈0，人物原点在两脚中间。

## 7. 审图要点

- 同相机（大地图等距相机：偏航 45°、俯角 30°、正交）下，新模型与同角色另一性别、以及至少一个已认可角色并排；8 个姿势各一张，行脚商另加睡眠序列关键帧。证据图仅本地保存在 `assets/source/art/estate-grid/review/`。
- 与立绘逐项核对特征：发型轮廓、发色、服装款式与主色、帽子、配件；不一致即退回。
- 按 [风格规范 · 核对清单](style.md#3-风格核对清单) 第 1–11 项填写，第 11 项必填。
