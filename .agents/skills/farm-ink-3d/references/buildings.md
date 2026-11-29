# 建筑工作流（建筑、动件、装饰、道路）

适用对象：大地图建筑主体、门与卷帘、建筑动件、格子化生产／管理建筑、住房、道路与装饰。人物见 [人物工作流](characters.md)。风格硬规则见 [风格规范](style.md)，导出与运行时细节见 [管线](pipeline.md)。

## 1. 文件位置

| 对象 | 源场景 | 导出脚本 | 成品 |
| --- | --- | --- | --- |
| 现有建筑 | `assets/source/art/estate-ink/scenes/{civic,rural,industry}.mjs` | `scripts/export-estate-live-buildings.mjs`（水车料坊用 `scripts/export-estate-live-mill.mjs`） | `public/art/estate-live/<id>.glb`，注册 `src/content/estate-live-buildings.json` |
| 现有动件 | `assets/source/art/estate-ink/motion/{civic,rural,industry,vfx}.mjs`，尺寸 `motion/calibration.json` | `scripts/export-estate-live-motion.mjs` | `public/art/estate-live/motion/<id>.glb`，注册 `src/content/estate-live-motion.json` |
| 格子化新模型 | `assets/source/art/estate-grid/` | `scripts/export-estate-grid.mjs` | `public/art/estate-grid/<ID>.glb` |

导出命令形式（需用户授权才运行）：`node scripts/export-estate-live-buildings.mjs node_modules/@shapeshift-labs/ink-studio`，其余脚本同样以该路径为第一个参数。

## 2. 占地与尺度

- 现有建筑：Y 为高度，正面 +Z（`assets/source/art/estate-ink/README.md:3`）；单位按米（人物 1.76 单位高，`src/view/estate-manager-roaming.js:8`）。
- 格子化新模型：1 格 = 3.2 个 ink 单位。生产建筑与住房 2×2 格 = 6.4×6.4 单位，管理建筑 3×3 格 = 9.6×9.6 单位（城镇建筑沿用现有模型，占地见任务卡 docs/tasks/2026-11-29-estate-grid.md 2.1），道路与装饰 1×1 格 = 3.2×3.2 单位；人物仍为 1.76 单位高。占地中心在原点，底面 y=0；主体不越出占地，烟、旗、灯光只向上伸出。
- 不建草地底板、地面阴影贴片和文字招牌（素材清单 1.1）；`ground()` 只设接收面高度、不画草（`scripts/estate-ink-kit.mjs:410-414`）。现有场景中的 `paving` 铺面是建筑地块的一部分（`rural.mjs:158`），格子化模型是否保留铺面：待确认。
- 转向：玩家可把建筑与装饰绕占地中心转 0°／90°／180°／270°（道路除外，按邻接自动拼接）。模型水平外接框不超过占地，转向时与占地一起旋转，不得伸出占地；背面与侧面完整建模，不留空面或未上材质的面。审图时四个朝向各截一张，与已认可参考同相机并排核对。
- 同类共享一份文件，等级与状态用命名节点切换（素材清单 1.1），例如住房 `lv1`–`lv5`、道路 `single`／`end`／`straight`／`corner`／`tee`／`cross`、栅栏 `straight`／`corner`、鱼塘水面 `water`、路灯 `light`。

## 3. 建模步骤

1. 在源场景文件头声明局部色常量（`rural.mjs:6-20` 模式），新增色写入任务卡并按 [风格规范 2.1](style.md#21-调色板) 处理纹理分类。
2. 写 `function <id>(m, part = 'all')`，只用 `estateModel` 图元：结构用 `box`／`beam`，屋顶用 `gable`／`gableCross`，门窗用 `door`／`window`，石块用 `rock`，树用 `branch`＋`canopy`，旋转部件用 `turn`。
3. 需要开合的门：开口参数对象 `{ x, y, z, width, height, hinge }`，结构里 `part === 'frame'` 时不画门扇，门扇写成 `woodLeaf(label, opening)` 形式：`{ label, pivot: estateDoorPivot(opening), angle: hinge * 0.51 * Math.PI, draw }`（`rural.mjs:42-50`）。卷帘等平移件写 `{ label, pivot, travel, hideAt, draw }`（`rural.mjs:230-244`）。
4. 导出 `models[id] = { draw, anchors }`，`anchors` 至少含动件挂点 `prop` 与招牌点 `sign`（`rural.mjs:596-599`）；拆件建筑导出 `liveParts[id] = { structure, doors, passage, clearAt, reachAt, defaultOpen }`（`rural.mjs:612-668`）。`passage` 是管理员进出门的路径点，`reachAt`／`clearAt` 是路径点序号。

## 4. 动件

- 动件模型 `{ frames, anchor, draw(m, phase), yaw?, walkFrames?, drawWalk? }`（`motion/civic.mjs:271-276`）。导出时 `phase = index / count`，每帧一个 `Pose N` 节点，以 `anchor` 为原点（`scripts/export-estate-live-motion.mjs:57-74`）。帧数与尺寸比例写在导出脚本 `props` 表与 `calibration.json`（`:24-32`、`:44-51`）。
- 有枢轴的部件（门、轮、货斗）以 `origin` 减去枢轴，并在节点上设 `translation`（`export-estate-live-buildings.mjs:37-41`、`export-estate-live-motion.mjs:136-142`）。
- 循环动作首帧与末帧衔接无跳变（素材清单 1.1）。
- 格子化模型的 `idle`、`work` 动作状态用现有动件做法实现，二选一：`Pose N` 式逐帧网格节点切换，或 `doc.add('animations', …)` 写 glTF 动画（`export-estate-live-mill.mjs:84-96` 模式）。节点名或动画名以 `idle`、`work` 开头，例如 `idle Pose 0`、`work`。

## 5. 夜间灯光

- 现有建筑夜灯不在 GLB 中：`src/view/estate-night-fixtures.js` 的 `fixtures[id]` 用 `lamp(x, y, z, radius, power, options)` 和 `pane(x, y, z, width, height, yaw)` 登记点光源与发光窗格，坐标对齐源场景中的窗玻璃（`estate-night-fixtures.js:8-19`、`:26-60`）。改动建筑窗户或门灯位置时，必须同步该文件对应坐标（该文件归程序所有者，改动须经 PM 派单）。
- 每个通过 `mountEstateLiveScene` 挂载的 id 都必须有 `fixtures` 条目（`estate-night-fixtures.js:123`）。
- 素材清单要求路灯灯光单独成节点 `light`（1.7），模型按此交付。现有运行时不读取 GLB 灯光节点；格子化夜灯如何读取 `light` 节点并点亮：待确认，由地图运行时实现任务决定。

## 6. 地面投影

- 导出时把遮挡三角形投影到画面，写入 `estate-live-buildings.json` 的 `shadow`（`export-estate-live-buildings.mjs:52-53`）。遮挡源：`expandedBuildings` 中的 id 由图元自动收集 `shadowGeometry.occluders`（`:18`、`:36`），其他 id 用模型自带 `shadow()`（`:52`）。
- 图元是否投影由尺寸决定：盒体中间边 ≥ 0.18、最长边 ≥ 0.42 且顶部 ≥ 0.22（`estate-ink-kit.mjs:198-201`），梁宽 ≥ 0.15、长 ≥ 0.55（`:209`），石块见 `:264`。投影只保留面积 ≥ 0.035、有点高于 0.22 的整组形体，总数上限 256 个三角形（`scripts/estate-shadow-geometry.mjs:1`、`:9-23`）。
- `src/content/estate-ground-casters.json` 由 `src/view/estate-map.js:3` 读取；生成它的脚本未在 `scripts/` 中找到（待确认：来源与更新方式）。
- 格子化模型的地面投影方式：待确认，由地图运行时实现任务决定。

## 7. 交付物

- 源场景、导出脚本改动、GLB 成品、注册 json（现有建筑由导出脚本生成）。
- 审图证据：正交截图、130px 缩小截图、与参考 GLB 的同相机并排对照图、面数统计；证据图仅本地保存在 `assets/source/art/estate-grid/review/`。按 [风格规范 · 核对清单](style.md#3-风格核对清单) 逐项填写。
