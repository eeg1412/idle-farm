# 房屋三维室内界面图标审阅

2026-12-21 · `house-exit`、`house-decorate`、`house-rotate-left`、`house-rotate-right`、`house-wall-full`、`house-wall-half`、`house-wall-low`、`house-reset-view`、`house-light-on`、`house-light-off`、`house-apply-all`

## 1. 审阅范围与已认可参考

- **用途**：房屋三维室内场景的工具按钮与装修操作图标（共 11 个运行 ID）。
- **已认可画风参考**：[harbor-actions.png](../../assets/source/ui-icons/raw/harbor-actions.png) 与 [harbor-build.webp](../../public/ui-icons/harbor-build.webp)（封闭深棕色外轮廓线、圆润高光、立体色块与明快暖色体系）。
- **导出脚本与参数**：`node scripts/export-harbor-icons.mjs house`；按 2×2 象限等分裁切（512×512），逐格以 `sharp` 缩放为 96×96 透明 WebP（`fit: 'contain'`、`quality: 70`、`alphaQuality: 100`）。
- **提示词与处理登记**：[house-icons-prompt.txt](../../assets/source/ui-icons/house-icons-prompt.txt)。

## 2. 原图来源与透明归一化说明

三张原画由 Nano Banana 生成 1024×1024 2×2 图表，归一化输出为三张 1024×1024 透明 RGBA PNG（每象限 512×512，主体按 `alpha > 16` 包围盒裁切并居中至 82% 安全区 `420×420`，四周留白 ≥ 46px）：

1. **[house-icons-1.png](../../assets/source/ui-icons/raw/house-icons-1.png)**（来自 `house_ui_icons_sheet_v3_1797837454302.jpg`，原为 3 通道白底 JPEG）：
   - 逐格从四边边界执行 4-邻域 BFS 洪水填充去除近白背景（`r>235 && g>235 && b>235 && max-min<22`），并在右上格 `house-decorate` 滚筒支架与扶手椅围成的封闭纯白三角空洞（像素 `(445, 300)`，面积 547px）补充种子点连通去底，避免封闭背景残留。
   - 仅对紧邻透明背景的 2 像素外沿环按深棕色轮廓做白底反混合（un-premultiply）去白晕，不触及轮廓内侧。
   - 内部奶油色扶手椅靠背与座垫完全隔离于外轮廓之内，保持 100% 不透明。
2. **[house-icons-2.png](../../assets/source/ui-icons/raw/house-icons-2.png)**（来自 `house_icons_2_v2_1797837348086.png`，原画已含真透明 Alpha 通道）：
   - 保留原生 Alpha 通道，清理 `alpha <= 4` 边缘噪点；`house-wall-full`、`house-wall-half`、`house-wall-low` 统一采用全墙比例因子（`420/414 = 1.0145`）并在各自象限内居中对齐，三档墙面图标保持完全一致的木地板宽度；`house-reset-view` 按 `420×420` 居中（房屋左侧与蓝箭头之间的内部空洞为原生透明，共 1,619px）。
3. **[house-icons-3.png](../../assets/source/ui-icons/raw/house-icons-3.png)**（来自 `house_icons_3_v3_1797837384713.png`，原画已含真透明 Alpha 通道）：
   - 保留原生 Alpha 通道，清理 `alpha <= 4` 边缘噪点；`house-light-on` 与 `house-light-off` 统一采用开灯图比例因子（`420/448 = 0.9375`）并在各自象限内居中，避免开关灯切换时灯泡本体尺寸跳变；`house-apply-all` 按 `420×420` 居中；右下格油漆桶为保留未启用格，脚本标记 `null` 不导出。

## 3. 技术核验数据

### 3.1 归一化透明 PNG 原图（1024×1024 RGBA）

| 文件 | 大小 (bytes) | 四角 Alpha | 外沿 1px 最大 Alpha | 非透明主体不透明率 (`a=255 / a>0`) | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `assets/source/ui-icons/raw/house-icons-1.png` | 983,614 | `[0,0,0,0]` | 0 | 94.7% | `5d358ccd4714241888ade83c898cb1d3e08d6842d5841deb7e11e10bef6552a3` |
| `assets/source/ui-icons/raw/house-icons-2.png` | 989,181 | `[0,0,0,0]` | 0 | 97.4% | `e3862f8258d7db0440437b09c6751d04879b9a8334c5935e3805c1b684d70204` |
| `assets/source/ui-icons/raw/house-icons-3.png` | 915,577 | `[0,0,0,0]` | 0 | 92.9% | `a436256f5d45fa007ef065733742b389f3c49955a46e944dfd671c63e69dcce8` |

### 3.2 导出成品 WebP（96×96 RGBA，quality 70 / alphaQuality 100）

| ID | 路径 | 大小 (bytes) | 四角 / 边缘最大 Alpha | 非透明包围盒 (`a>16`) | 主体不透明像素 / 占比 | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| `house-exit` | `public/ui-icons/house-exit.webp` | 2,486 | `[0,0,0,0]` / 0 | `[11,8,84,87]` | 2,437 / 71.3% | `0564bbb23b38e8910771abdd892b5093cc88685c98535cdb1f9d537abafece4e` |
| `house-decorate` | `public/ui-icons/house-decorate.webp` | 3,506 | `[0,0,0,0]` / 0 | `[8,10,87,85]` | 3,629 / 77.8% | `db7eb828835415bbe3fcdcfdc96fdc7257424dbafaf6b164041c3e01e43cf20d` |
| `house-rotate-left` | `public/ui-icons/house-rotate-left.webp` | 3,212 | `[0,0,0,0]` / 0 | `[11,8,84,87]` | 2,280 / 64.2% | `e2a8b825e52f310305955dd17e06c557494a90e3af36e342f5df7c2109036dd8` |
| `house-rotate-right` | `public/ui-icons/house-rotate-right.webp` | 3,220 | `[0,0,0,0]` / 0 | `[11,8,84,87]` | 2,282 / 64.2% | `82843a978926c9db2417e3eaf0b873643fd5e68a8b5136bf67db143c6095b4f4` |
| `house-wall-full` | `public/ui-icons/house-wall-full.webp` | 2,396 | `[0,0,0,0]` / 0 | `[9,8,87,87]` | 4,211 / 81.0% | `a78e510070cb008efaeaa002f71196755e2098617ba6b99bab3a58a69117ae97` |
| `house-wall-half` | `public/ui-icons/house-wall-half.webp` | 2,020 | `[0,0,0,0]` / 0 | `[8,18,86,77]` | 2,798 / 77.3% | `ed808c0d23024ddabcf2f3131edc4c9813fa822a3768a219920989bef26075d0` |
| `house-wall-low` | `public/ui-icons/house-wall-low.webp` | 1,898 | `[0,0,0,0]` / 0 | `[9,23,87,72]` | 2,030 / 73.3% | `b0e962ed5fe6397e3d4123e58bf0e984d57d14793508c6192a879eb442d573df` |
| `house-reset-view` | `public/ui-icons/house-reset-view.webp` | 3,602 | `[0,0,0,0]` / 0 | `[9,8,86,87]` | 3,169 / 72.6% | `d9e95dbaa41f87076c2d32452be4e9b632f69d5d456dd0a967c9ad0c333aa53f` |
| `house-light-on` | `public/ui-icons/house-light-on.webp` | 2,756 | `[0,0,0,0]` / 0 | `[11,8,84,87]` | 1,718 / 62.1% | `b18e0ca91e48fe6aacf903ffe9395071dc85836559ac8ded052a1311f60037b0` |
| `house-light-off` | `public/ui-icons/house-light-off.webp` | 1,674 | `[0,0,0,0]` / 0 | `[26,15,69,80]` | 1,654 / 74.9% | `9f06de7dec54d5af5b98508627f6ef07ff68a548f0d72418d4be5b472908f7b7` |
| `house-apply-all` | `public/ui-icons/house-apply-all.webp` | 3,824 | `[0,0,0,0]` / 0 | `[8,9,87,86]` | 2,779 / 66.7% | `c101e11bb5ce3ead0741062670bab6fcf0d07b36866e1f07055364515343e331` |

### 3.3 浅色主体内部不透明抽检（96×96 WebP 实测）

| ID | 抽检区域 | 像素坐标 | 抽检像素数 | 最小 Alpha |
| --- | --- | --- | --- | --- |
| `house-decorate` | 奶油色座垫 | `[36..54, 54..66]` | 247 | 255 |
| `house-decorate` | 奶油色拉扣靠背 | `[40..56, 26..44]` | 323 | 255 |
| `house-wall-full` | 右侧奶油白墙面 | `[54..76, 28..54]` | 621 | 255 |
| `house-wall-half` | 右侧半墙墙面 | `[54..76, 38..48]` | 253 | 255 |
| `house-light-on` | 灯泡亮芯与高光 | `[38..56, 40..56]` | 323 | 255 |
| `house-light-off` | 灯泡灰蓝玻璃与白色高光 | `[36..56, 30..48]` | 399 | 255 |

## 4. 视觉审阅与证据图

已直接打开并检查全部 3 张 1024×1024 透明 PNG 源图、全部 11 张 96×96 WebP 成品，以及两张本地合成审图证据图（证据图仅本地保存，不提交仓库）：

- **多底色与多尺寸对照图**：`C:/Users/eb231/.gemini/antigravity/brain/b0701d41-33be-46ff-b561-79046234db49/scratch/house-icons-proof.png`（SHA-256: `0a6bda20fb6d42f146bccc85ef5b56388a6f6e36edfabf4cb8a9308edfd45d98`）。将 11 张成品分别合成于深灰底（`#222730`）、按钮金底（`#ffce45`）与暖米白底（`#f5eee0`）的 96×96 排布，以及深灰底与金底的 36×36 实装按钮尺寸排布。
- **Sheet 1 去底边缘 2× 最近邻放大图**：`C:/Users/eb231/.gemini/antigravity/brain/b0701d41-33be-46ff-b561-79046234db49/scratch/sheet1-dark-zoom2x.png`（SHA-256: `c7616b765480e32d1b3f9db06d90525cac4467cf788b6b260c4ef8e1f653e854`）。将去白底后的 4 张成品以最近邻放大至 192×192 合成于深色底（`#181c24`）。

视觉核验结果：
- 11 张图标轮廓完整、无截断、无邻格污染，与 `harbor-actions.png` / `harbor-build.webp` 深棕描边与立体高光风格一致。
- 在深色底 2× 最近邻放大下，Sheet 1 四张图标外沿平滑干净，无可见白边残留；`house-decorate` 滚筒支架内三角空洞、`house-reset-view` 房屋与蓝箭头间空洞、`house-apply-all` 滚筒支架空洞均已正确透出底色。
- 三档墙面（全墙／半墙／低墙）木地板宽度一致、居中自然；开关灯两张灯泡本体比例一致；36×36 尺寸下 11 项功能含义均可直接辨识。

## 5. 审阅结论与边界

- **归一化透明 PNG 原图（3 张）与导出 WebP 成品（11 张）静态审阅**：**通过**（范围限于静态图像质量、透明通道、尺寸规格与导出复现）。
- **未验证项**：浏览器游戏室内界面实际显示与交互、生产构建与 `npm run art:check` 本次均未运行；用户最终认可待确认。
- **复查触发条件**：任意源图版本更换、导出缩放策略调整或按钮显示尺寸变化后须重新审阅。
