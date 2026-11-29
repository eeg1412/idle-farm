---
name: farm-ink-3d
description: 用 Ink Studio 为《放置庄园》大地图新建、改模或导出 3D 建筑、动件、装饰与人物 GLB 时使用；统一风格硬规则，区分建筑与人物两条工作流，并接入 PixiJS 3D 运行时与审图。
---

# Ink Studio 大地图 3D 建模

下述路径以仓库根目录为基准。先读 `AGENTS.md`、本次任务卡，以及大地图格子化任务的 [素材清单第 1 节](../../../docs/tasks/2026-11-29-estate-grid-assets.md)。本 skill 只记录从现有代码确认的做法；代码行号对应写作时的 `development-bigmap` 分支，改动后以代码为准。

## 何时使用

- 大地图建筑、建筑动件（门、卷帘、水车、旗、灯、烟、泡泡、矿车）、装饰、道路的建模、改模与 GLB 导出。
- 大地图管理员与行脚商的人物模型、姿势帧与 GLB 导出。
- 不用于物品图标、设施场景平面图、作物／牲畜／鱼的平面动画（分别见 `farm-crops`、`farm-livestock`、`farm-fish`）。

## 共用规则

1. **依赖**：devDependency `@shapeshift-labs/ink-studio`，提交 `8e4b878322fce7d377a208d7ca31574eac72cea9`（`assets/source/art/estate-ink/manifest.json` 的 `inkStudioCommit`），安装于 `node_modules/@shapeshift-labs/ink-studio`。现有导出脚本第一个参数是 Ink Studio 路径，统一传 `node_modules/@shapeshift-labs/ink-studio`。
2. **建模方式**：模型是 `{ draw(m) }` 对象，`draw` 只调用 `scripts/estate-ink-kit.mjs` 的 `estateModel` 提供的图元（`box`、`beam`、`face`、`triangle`、`rock`、`branch`、`canopy`、`gable`、`gableCross`、`window`、`door`、`paving`、`ground`、`turn` 等）。不直接调用 Ink Studio 底层 API，不手写顶点缓冲。
3. **导出**：统一经 `scripts/estate-live-glb.mjs` 的 `createEstateGlb(upstream)` → `addSurface()` → `doc.add('nodes', …)` → `finish()`。流程、压缩与材质细节见 [管线](references/pipeline.md)。
4. **风格统一**：调色板、明暗阶、像素密度、描边、相机、尺度与面数是硬规则，新模型必须与指定的已认可参考 GLB 并排对照，任一项不一致即退回。规则与核对清单见 [风格规范](references/style.md)。
5. **分流**：
   - 建筑、动件、装饰、道路 → [建筑工作流](references/buildings.md)。
   - 管理员、行脚商 → [人物工作流](references/characters.md)。
6. **坐标**：+Y 向上，正面朝 +Z（`assets/source/art/estate-ink/README.md:3`，`src/view/estate-live-scene.js:275`）。格子化新模型：1 格 = 3.2 个 ink 单位（2×2 格 = 6.4×6.4 单位，3×3 格 = 9.6×9.6 单位，人物仍为 1.76 单位高），占地中心在原点，底面 y=0，主体不越出占地。
7. **成品路径**：现有建筑 `public/art/estate-live/<id>.glb`，动件 `public/art/estate-live/motion/<id>.glb`，人物 `public/art/estate-live-managers/<role>-<female|male>.glb`；格子化新模型源场景 `assets/source/art/estate-grid/`，导出脚本 `scripts/export-estate-grid.mjs`，成品 `public/art/estate-grid/<ID>.glb`（素材清单 1.1）。
8. **资源登记**：`docs/assets.md` 的 3D 地图 GLB 登记小节由 PM 补充（待确认：小节名称与字段，PM 补充后以 `docs/assets.md` 为准）。
9. **动作状态**：`idle`、`work` 用现有动件做法实现，`Pose N` 节点切换或 glTF 动画二选一，节点名或动画名以 `idle`、`work` 开头（见 [管线 · 动画](references/pipeline.md#动画)）。

## 审图与验证权限

- 按 [farm-art-review](../farm-art-review/SKILL.md) 审图。每个模型交正交截图与 130px 缩小截图，并与参考 GLB 同相机并排对照（素材清单 1.1、[风格规范](references/style.md)）。
- 证据图（截图、合成、对照、关键帧）只在本地生成和保存，不提交；证据目录为 `assets/source/art/estate-grid/review/`（已由 `.gitignore` 忽略 png/webp/jpg/jpeg）。`docs/art-reviews/` 报告与 json 清单照常提交，记录本地路径与 sha256，并注明“证据图仅本地保存”。
- 运行导出脚本、渲染截图、试编译、`npm run art:check` 及任何测试或运行时检查，都需要用户针对当前任务的明确授权；未获授权时只编写源场景与脚本，在报告中标注“未验证”。最终编译只由 PM 执行。不推送。
