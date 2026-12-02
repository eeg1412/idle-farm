# 庄园地图的 Ink Studio 三维素材

正式地图和布局编辑器使用实时 GLB。建筑模型位于 `scenes/`，独立动件在 `motion/`，经理和行脚商模型在相邻的 `estate-managers/`。建筑的 Y 轴是高度，正面朝 +Z。

`manifest.json` 提供导出用的取景参数与地图锚点。`motion/calibration.json` 提供动件尺寸和比例。实时建筑注册和地面投影三角形保存在 `src/content/estate-live-buildings.json` 与 `src/content/estate-ground-casters.json`。

从项目根目录用 Ink Studio 提交 `8e4b878322fce7d377a208d7ca31574eac72cea9` 的源码检出重新生成：

```sh
node scripts/export-estate-live-buildings.mjs /path/to/ink-studio
node scripts/export-estate-live-mill.mjs /path/to/ink-studio
node scripts/export-estate-live-managers.mjs /path/to/ink-studio
node scripts/export-estate-live-motion.mjs /path/to/ink-studio
```

动件导出可在检出路径后追加动件 ID（如 `tasks orders`），只写出这些 GLB，清单 JSON 仍写全量。任务吊灯笼、订单吊牌和仓库绞盘导出为刚体拆件，运行时按 `motion/live-poses.mjs` 的公式连续变换；经营挂幡、田地稻草人和畜牧羊群导出为单网格加 morph targets，运行时在相邻帧之间插值。

GLB 由 PixiJS 读取，像素材质使用模型内嵌的图集。地面影子由三角形实时投射。
