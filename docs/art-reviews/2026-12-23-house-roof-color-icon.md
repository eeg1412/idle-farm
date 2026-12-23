# 房屋屋顶换色气泡图标审阅

2026-12-23 · `harbor-house-roof-color`

## 1. 审阅范围与已认可参考

- **用途与运行 ID（1 项）**：
  - `harbor-house-roof-color`（红蓝渐变双坡瓦顶＋木柄蓝色油漆滚筒）：大地图点击已摆放房屋后弹出的快捷操作气泡「更换屋顶颜色」按钮图标；气泡内实际显示尺寸为 `32×32` 逻辑像素（[roof-bubble.ts](../../src/harbor/roof-bubble.ts) 按 `32 / max(width, height)` 缩放，气泡入口为 [house-actions.ts](../../src/harbor/house-actions.ts)）。
- **已认可画风参考**：
  - 原图：[house-map-actions.png](../../assets/source/ui-icons/raw/house-map-actions.png)、[house-name-exit.png](../../assets/source/ui-icons/raw/house-name-exit.png)
  - 发布图：[harbor-house-edit.webp](../../public/ui-icons/harbor-house-edit.webp)、[harbor-house-rename.webp](../../public/ui-icons/harbor-house-rename.webp)、[harbor-house-enter.webp](../../public/ui-icons/harbor-house-enter.webp)（暖深棕封闭外轮廓线、利落赛璐璐高光、圆润立体色块与暖色调体系）。
- **导出脚本与参数**：[export-harbor-icons.mjs](../../scripts/export-harbor-icons.mjs) 已登记 `['house-roof-color', 2, ['harbor-house-roof-color', null, null, null], 'house', 'house-roof-color.png']`（归入 `house` 组）。执行 `node scripts/export-harbor-icons.mjs house-roof-color`（或 `node scripts/export-harbor-icons.mjs house`），按 2×2 象限裁切左上 `512×512` 格（其余三格为 `null` 不导出），经 `sharp` 等比缩放为 `96×96` 透明 WebP（`fit: 'contain'`、`background: '#00000000'`、`quality: 70`、`alphaQuality: 100`）。
- **提示词与处理登记**：[house-roof-color-prompt.txt](../../assets/source/ui-icons/house-roof-color-prompt.txt)。

## 2. 原图来源与去底处理说明

- **原始生成稿**：`C:/Users/eeg14/.gemini/antigravity/brain/5ea51c59-d8b7-43b0-8d74-e09d9f5b2561/house_roof_color_icon_1798009948097.jpg`（Nano Banana 生成，1024×1024 RGB 纯白底 JPEG，379,855 bytes，SHA-256: `232fa35cd9ec83c8f22eb8401ce84d094f916310ac0a7f0b1eb0bf7b9de7633d`）。
- **外沿去底**：从四边边界执行 4-邻域 BFS 洪水填充去除近白低彩度背景（`r > 235 && g > 235 && b > 235 && max - min < 20`），清除 787,709 像素背景，含左侧山墙屋檐下方的开放三角底空；深棕外轮廓完全闭合，未向屋瓦、滚筒或高光区域渗漏。
- **内部空洞核查**：油漆滚筒金属支架围合区域下方为蓝色瓦片实体，全图不存在封闭白底空洞；滚筒筒身与金属支架上的浅色／银白高光全部保留 `alpha = 255`。
- **边缘去白晕**：对紧邻透明背景的 2 像素外沿环执行 8-邻域距离场白底反混合（un-premultiply），配合局部暗色加权前景采样、smoothstep 边缘过渡与 `alpha <= 8` 清零。
- **包围盒裁切与 84% 安全区归一化**：按 `alpha > 16` 原包围盒 `[103, 213, 920, 810]`（818×598）裁切，以 Lanczos3 等比缩放至左上 512×512 格内 `430×314`（偏移 `(41, 99)`，缩放比 `0.5257`，四周留白 ≥ 41 px）；右上、左下、右下三个象限保持严格全透明（`alpha = 0`）。

## 3. 技术核验数据

### 3.1 归一化透明源图（1024×1024 RGBA PNG）与导出成品（96×96 RGBA WebP）

| 资源 / ID | 路径 | 尺寸 | 大小 (bytes) | 四角 / 外沿最大 Alpha | 非透明包围盒 (`a>16`) | 主体不透明占比 (`a=255 / a>0`) | 半透明高亮残边数 (`16<a<240, luma>180`) | 内部封闭透底孔 (`a<128`) | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 归一化源图 | `assets/source/ui-icons/raw/house-roof-color.png` | 1024×1024 | 239,151 | `[0,0,0,0]` / 0（其余三象限最大 Alpha=0） | `[41,99,470,412]`（430×314） | 94.1%（69,448 / 73,826） | 0 | 0 | `2f905eef38120c26320e83000f7941f0339f9943fcf6bf874b7a0b655d6f6cab` |
| `harbor-house-roof-color` | `public/ui-icons/harbor-house-roof-color.webp` | 96×96 | 2,714 | `[0,0,0,0]` / 0 | `[7,18,88,77]`（82×60） | 72.2%（2,120 / 2,938） | 0 | 0 | `941302a8fbb32f72a4574c9228f8a21f26cca8dcf45088beafb232d8b450358c` |

- **导出脚本复现核验**：按 `scripts/export-harbor-icons.mjs` 相同裁切与 `sharp` 参数在内存重算输出，生成 WebP 的 SHA-256 为 `941302a8fbb32f72a4574c9228f8a21f26cca8dcf45088beafb232d8b450358c`，与仓库成品 `public/ui-icons/harbor-house-roof-color.webp` 逐字节一致。

### 3.2 高光与开放檐底抽检

| 资源 / ID | 抽检区域 | 像素坐标 | 抽检像素数 | 最小 Alpha | 最大 Alpha | 判定 |
| --- | --- | --- | --- | --- | --- | --- |
| 归一化源图（左上格） | 蓝漆滚筒筒身与高光 | `[280..350, 220..275]` | 3,976 | 255 | 255 | 100% 不透明，无误删高光 |
| 归一化源图（左上格） | 滚筒金属支架核心区 | `[360..395, 220..265]` | 1,656 | 255 | 255 | 100% 不透明，无漏扣或误删 |
| 归一化源图（左上格） | 湿蓝漆漆面区 | `[260..345, 275..320]` | 3,956 | 255 | 255 | 100% 不透明 |
| 归一化源图（左上格） | 左侧山墙开放檐底 | `[120..195, 340..405]` | 5,016 | 0 | 0 | 透底干净 |
| `harbor-house-roof-color` (96×96) | 蓝漆滚筒筒身与高光 | `[52..65, 42..52]` | 154 | 255 | 255 | 100% 不透明 |
| `harbor-house-roof-color` (96×96) | 滚筒金属支架核心区 | `[68..74, 42..50]` | 63 | 255 | 255 | 100% 不透明 |
| `harbor-house-roof-color` (96×96) | 湿蓝漆漆面区 | `[49..65, 52..60]` | 153 | 255 | 255 | 100% 不透明 |
| `harbor-house-roof-color` (96×96) | 左侧山墙开放檐底 | `[24..36, 65..76]` | 156 | 0 | 0 | 透底干净 |

### 3.3 四枚大地图房屋气泡图标体量对照（96×96 WebP 实测）

| ID | 路径 | 非透明包围盒 (`a>16`) | 包围盒尺寸 | 非零像素 (`a>0`) | 全不透明像素 (`a=255`) |
| --- | --- | --- | --- | --- | --- |
| `harbor-house-edit` | `public/ui-icons/harbor-house-edit.webp` | `[8,8,87,87]` | 80×80 | 3,500 | 2,436（69.6%） |
| `harbor-house-roof-color` | `public/ui-icons/harbor-house-roof-color.webp` | `[7,18,88,77]` | 82×60 | 2,938 | 2,120（72.2%） |
| `harbor-house-rename` | `public/ui-icons/harbor-house-rename.webp` | `[8,12,87,83]` | 80×72 | 4,277 | 3,267（76.4%） |
| `harbor-house-enter` | `public/ui-icons/harbor-house-enter.webp` | `[12,8,82,87]` | 71×80 | 4,962 | 4,028（81.2%） |

## 4. 视觉审阅与本地证据图

已直接打开并逐项核查原始生成稿（JPEG）、归一化透明源图（PNG）、导出 WebP 成品、两张风格参考原图（`house-map-actions.png`、`house-name-exit.png`）、三张既有气泡图标 WebP，以及本地合成多底色对照证据图（**证据图仅本地保存，不提交仓库**）：

- **多底色与多尺寸对照证据图（证据图仅本地保存）**：`C:/Users/eeg14/.gemini/antigravity/brain/5ea51c59-d8b7-43b0-8d74-e09d9f5b2561/scratch/house-roof-color-proof.png`（SHA-256: `0c66c57624c044414465d5c1fa55ee9eccb3f3059f08d2dcaf510a7449503b89`）。包含 `harbor-house-roof-color.webp` 在深灰（`#181c24`）、暖米白气泡（`#fff6df`）与金底（`#ffce45`）上的 192×192（2× 最近邻）、96×96 原尺寸及 32×32 实装尺寸对照，以及与 `edit`、`rename`、`enter` 四枚气泡图标在 96×96 与 32×32 模拟气泡框中的并排对比。新环境复现时读取该 4 张发布 WebP 按上述底色与尺寸合成并核对 SHA-256；不一致时以新生成版本重新审阅。

视觉核验结果：
- **轮廓闭合度**：屋顶坡面、左侧山墙木檐、底部檐板、蓝色滚筒、金属支架与木质握柄四周均由连续暖深棕色外轮廓完整闭合，无断点、缺口或截断。
- **去白晕与边缘平滑度**：在深灰 `#181c24`、暖米白 `#fff6df`、金底 `#ffce45` 的 2× 最近邻放大下，外沿及开放檐底内沿过渡平滑，无白雾、白晕、灰边或离散杂点；半透明高亮残边数均为 0。
- **无误删高光或漏扣孔洞**：左侧山墙下方的开放三角背景透底干净；滚筒金属支架围合处覆盖蓝瓦实体，无漏扣背景洞；滚筒白色／亮蓝光泽高光与金属支架银白高光均完整保留 100% 不透明。
- **32×32 实际气泡尺寸可辨识度**：在 32×32 实装尺寸下，双坡屋顶外形、左红右蓝的明确分色以及右上方斜出的木柄油漆滚筒均清晰可辨，能直观传达「屋顶换色」语义。
- **与既有三枚气泡图标风格与体量一致性**：暖深棕描边、木纹质感、赛璐璐明暗高光与高饱和主体配色同 `edit`、`rename`、`enter` 保持一致；96×96 宽度 `82 px` 与 `edit`／`rename`（`80 px`）对齐，因双坡屋顶天然呈横长构图（纵横比约 `1.37:1`），纵向高度 `60 px` 垂直居中排布，在四图标同排气泡中视觉重心协调。

## 5. 审阅结论与未验证边界

- **通过范围（静态审阅与导出复现）**：**通过**。范围限于归一化透明源图（`assets/source/ui-icons/raw/house-roof-color.png`）、导出成品（`public/ui-icons/harbor-house-roof-color.webp`）的画风、对象身份、轮廓闭合、去白晕与边缘平滑、高光与孔洞完整性、32×32 可辨识度、体量一致性及 `scripts/export-harbor-icons.mjs` 导出字节级复现。
- **运行与构建状态**：**未验证**（由 PM 在全部模块整合完成后统一执行最终编译；本次独立审图未运行测试、构建、`npm run art:check` 与浏览器运行验证；另记审阅时 `src/harbor/house-actions.ts` 与 `src/harbor/roof-bubble.ts` 尚未接入第 4 格入口，大地图实景显示待整合后验证）；**用户最终认可待确认**。
- **复查触发条件**：源图重绘、去底或安全区缩放参数调整、导出脚本参数变更，或房屋气泡图标显示尺寸变化后须重新审阅。
