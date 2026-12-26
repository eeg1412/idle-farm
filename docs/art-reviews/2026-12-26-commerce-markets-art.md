# 原料集市与材料市场像素店标审图记录 · 2026-12-26

## 交付范围与导出结论

本批交付新增两座商业建筑的 2 枚像素店标（同时用于商业页、仓库／图鉴「可售商店」徽章、建造菜单与大地图 3D 店铺牌匾），由 Nano Banana（`image-generator`）直接输出原生 RGBA 透明通道 PNG，并经无抠图脚本 `scripts/export-commerce-art.mjs --single-icons`（纯 Node.js + `sharp`）裁切缩放为 96×96 RGBA WebP（`quality: 70, alphaQuality: 100`）。

- **参考基准**：`public/ui-icons/shop-bakery.webp`、`public/ui-icons/shop-general.webp`（已认可 2026-12-23 商业店标像素画风）。
- **零抠图核验**：两张源图均为 1024×1024 原生 4 通道 RGBA PNG，四角 `alpha = 0`（`tlA = 0`），导出仅基于原生 alpha 包围盒（`alpha >= 16`）裁切并以 `kernel: 'nearest'` 等比缩至 84px 内居中合成到 96×96 透明画布，未做任何色键、泛洪或 AI 去背。
- **静态审图结论**：两枚图标源图与 96×96 WebP 成品静态验收**通过**（风格、描边、辨识度、构图留白与透明边缘均合格）。大地图实机 3D 牌匾渲染光照、界面运行态显示及用户最终认可为**未验证／待确认**。

## 成品 `read_file` 抽查记录

| 成品路径 | 分辨率与通道 | 抽查结论 |
| --- | --- | --- |
| `public/ui-icons/shop-raw-market.webp` | 96×96 RGBA | 木板货箱、金黄麦穗、红苹果、青叶、银蓝鲜鱼与铜／金原矿块轮廓清晰，暖深棕像素描边与 `shop-bakery.webp` 一致，透明边缘无白边无截断，居中留白均匀（内容 `84×77 @ (6,9)`）。 |
| `public/ui-icons/shop-material-market.webp` | 96×96 RGBA | 堆叠刨光木板、扎口面粉麻袋、青蓝布匹卷与银／铜金属铸锭层次分明，像素颗粒锐利，透明底干净无残边，居中留白均匀（内容 `84×65 @ (6,15)`）。 |

## 源图与成品清单（SHA-256）

| 类别 | 路径 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| 源图（原料集市） | `assets/source/ui-icons/raw/shop-raw-market.png` | 1024×1024 | 4ch | 0 | 1,674,160 | `7dc4c7e02cb0b8c11b8b473e6fe2adead28b1ce0bae18fdd378c64c6a757a82f` |
| 源图（材料市场） | `assets/source/ui-icons/raw/shop-material-market.png` | 1024×1024 | 4ch | 0 | 1,536,064 | `d56abf738f9677293121fff3668447260e29adb9e6aa24206d589f2af639311f` |
| 成品（原料集市） | `public/ui-icons/shop-raw-market.webp` | 96×96 | 4ch | 0 | 2,646 | `b7b25094257f705d3e231b1551aab0b422e6c3c99eaba180dfed4287d51357a0` |
| 成品（材料市场） | `public/ui-icons/shop-material-market.webp` | 96×96 | 4ch | 0 | 1,874 | `566d7702064fad4164fecf7d99874a70cfc98094c349cd7aeacd6c9c02a464e1` |
