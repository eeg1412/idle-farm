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

GLB 由 PixiJS 读取，像素材质使用模型内嵌的图集。地面影子由三角形实时投射。
