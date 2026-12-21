# 房屋操作气泡图标与进入室内加载背景审阅

2026-12-21 · `harbor-house-edit`、`harbor-house-enter`、`villa-{portrait,landscape}`、`villaLuxury-{portrait,landscape}`、`villaPalace-{portrait,landscape}`

## 1. 审阅范围与已认可参考

- **用途 A（房屋操作气泡图标，2 项）**：大地图点击已摆放房屋后弹出的快捷操作气泡按钮图标，对应运行 ID `harbor-house-edit`（编辑／移动房屋）与 `harbor-house-enter`（进入房屋室内）。
  - **已认可画风参考**：[harbor-actions.png](../../assets/source/ui-icons/raw/harbor-actions.png)、[house-icons-1.png](../../assets/source/ui-icons/raw/house-icons-1.png) 与 [harbor-build.webp](../../public/ui-icons/harbor-build.webp)（封闭深棕色外轮廓线、圆润高光、立体色块与暖色调体系）。
  - **导出脚本与参数**：`node scripts/export-harbor-icons.mjs house-map-actions`（并归入 `house` 组）；按 2×2 象限等分裁切（512×512），逐格以 `sharp` 缩放为 96×96 透明 WebP（`fit: 'contain'`、`quality: 70`、`alphaQuality: 100`）。
  - **提示词与去底登记**：[house-map-actions-prompt.txt](../../assets/source/ui-icons/house-map-actions-prompt.txt)。
- **用途 B（房屋室内进入加载背景，6 项）**：进入 `villa`（乡间别墅）、`villaLuxury`（法式庄园别墅）与 `villaPalace`（圆顶宫殿庄园）三维室内场景时的竖版／横版全屏加载背景图。
  - **已认可尺寸与编码参考**：`public/art/loading/scenes/estate-female.webp`（1024×1536，RGB WebP）与 `public/art/loading/scenes-landscape/estate-female.webp`（2048×1152，RGB WebP）。
  - **输出规格**：原生无损源图保存于 `assets/source/art/loading/houses/*.png`（竖版 832×1248、横版 1344×756），发布图以 `sharp` Lanczos3（`fit: 'cover'`）缩放至 1024×1536（竖版）与 2048×1152（横版），编码为 WebP（`quality: 82`）输出至 `public/art/loading/houses/*.webp`。

## 2. 原图来源与处理说明

1. **房屋操作气泡图标表 [house-map-actions.png](../../assets/source/ui-icons/raw/house-map-actions.png)**：
   - 原始生成稿：`villa_action_icons_sheet_1797845258875.jpg`（Nano Banana 生成，1024×1024 RGB 白底 JPEG，SHA-256: `f65f2fdb5fca208d9cee4ddd1a1879792a2d8e133802ea49e78780e1b33e0152`）。
   - 去底与归一化：拆分左上与右上两个 512×512 象限（下排两格保持全透明 `alpha=0`）；从每格四边边界执行 4-邻域 BFS 洪水填充去除近白低彩度背景（`r>235 && g>235 && b>235 && max-min<20`），在 `harbor-house-enter` 门洞底部暖黄光晕边界（`y=446..449`，`b<=223`、`chroma>=32`）干净截止，无渗漏进门洞内部。
   - 内部封闭背景空洞同步补种去底：
     - `harbor-house-edit`：十字青蓝箭头与斜向铅笔之间 4 处封闭三角白底空洞，种子坐标 `(145, 300)`（233px）、`(298, 147)`（31px）、`(366, 211)`（29px）及 `(213, 368)`（2px，限定局部窗 `210..217 × 365..370`）；铅笔金属箍白色高光完全隔离于主体轮廓内，保持 100% 不透明。
     - `harbor-house-enter`：门框右侧与弯曲绿色进入箭头尾环之间的 1 处封闭白底空洞，种子坐标 `(423, 249)`（9px）。
   - 边缘去白晕：对紧邻透明背景的 2 像素外沿环按局部深层前景加权色执行白底反混合（un-premultiply），清除低 Alpha 杂边（`alpha<=8` 清零），同时消除深棕轮廓线与门洞底部暖黄门槛处的白边残留。
   - 裁切居中：按 `alpha > 16` 包围盒裁切并等比缩放至 82% 安全区（`420×420`，四周留白 ≥ 46px）：`harbor-house-edit` 原包围盒 `[42,44,469,471]` → `420×420`（偏移 `(46,46)`，比例 `0.9813`）；`harbor-house-enter` 原包围盒 `[89,45,463,466]` → `373×420`（偏移 `(69,46)`，比例 `0.9953`）。
2. **6 张房屋加载背景图**：
   - 全部 6 张原稿均由 Nano Banana 生成（竖版 832×1248 精确 2:3、横版 1344×756 精确 16:9，均无画面裁切损失），直接无损转存为 PNG 归档于 `assets/source/art/loading/houses/`，再按对应方向等比放大至 1024×1536 / 2048×1152 并编码为 WebP（质量 82）发布于 `public/art/loading/houses/`。

## 3. 技术核验数据

### 3.1 房屋操作气泡图标原图（1024×1024 RGBA PNG）与发布图（96×96 RGBA WebP）

| 资源 / ID | 路径 | 尺寸 | 大小 (bytes) | 四角 / 外沿最大 Alpha | 非透明包围盒 (`a>16`) | 主体不透明占比 (`a=255 / a>0`) | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 归一化源图 | `assets/source/ui-icons/raw/house-map-actions.png` | 1024×1024 | 604,061 | `[0,0,0,0]` / 0（下半幅最大 Alpha=0） | `[46,46,953,465]` | 95.4%（207,080 / 217,034） | `a90cba8fb8528201efaedcc81c6cae0564a023312c4a62f66a7cb6edbb0c9b21` |
| `harbor-house-edit` | `public/ui-icons/harbor-house-edit.webp` | 96×96 | 3,126 | `[0,0,0,0]` / 0 | `[8,8,87,87]` | 69.6%（2,436 / 3,500） | `35973400303e572019f3781fe2b6384748bb73dfa5b5bfded9a600455c67f95f` |
| `harbor-house-enter` | `public/ui-icons/harbor-house-enter.webp` | 96×96 | 2,590 | `[0,0,0,0]` / 0 | `[12,8,82,87]` | 81.2%（4,028 / 4,962） | `8eb109ca11664ca93bc5998a9add4cd45e224246b6d5b6e82a863d0ebf64aaf7` |

### 3.2 浅色与暖光内部区域不透明抽检（96×96 WebP 实测）

| ID | 抽检区域 | 像素坐标 | 抽检像素数 | 最小 Alpha |
| --- | --- | --- | --- | --- |
| `harbor-house-edit` | 铅笔金属箍白色高光 | `[60..68, 26..34]` | 81 | 255 |
| `harbor-house-enter` | 门洞内部暖黄光晕 | `[34..42, 42..80]` | 351 | 255 |

`harbor-house-enter` 门洞底沿（`x=36..58`）在 96×96 WebP 中的 Alpha 垂直过渡为：`y=82` 全 255 → `y=83` 227–232 → `y=84` 15–22 → `y=85` 全 0，门槛直线过渡平滑且无背景渗漏。

### 3.3 房屋进入加载背景源图与发布图（6 套）

| 名称 | 原始 JPEG 文件与 SHA-256 | 源图 PNG 路径 / 尺寸 / 大小 / SHA-256 | 发布图 WebP 路径 / 尺寸 / 大小 / SHA-256 |
| --- | --- | --- | --- |
| `villa-portrait` | `countryside_villa_loading_1797845306331.jpg`<br>`193f9c3da85038d942b0f17cabd463623d74634971e3b9acf390074cf0f1b225` | `assets/source/art/loading/houses/villa-portrait.png`<br>832×1248 · 2,723,127 B<br>`0588be6f10d0cf3d97bb62c0284c0bc37c11afe2872be5299f4749df1298f2ed` | `public/art/loading/houses/villa-portrait.webp`<br>1024×1536 · 312,594 B<br>`36e0fe639f551a76cb8e1aa1b66a3aa2a1377cc953028d0bc0d64cf3f5ca14e4` |
| `villa-landscape` | `countryside_villa_landscape_1797845293655.jpg`<br>`1c371053e2599f419529dcaeaaa0afaec1102bc4498e457ba0ab674f8066a616` | `assets/source/art/loading/houses/villa-landscape.png`<br>1344×756 · 2,561,838 B<br>`3057563702742977949a987f628142c55bfd908aa755ee83d5114b7ed543c31a` | `public/art/loading/houses/villa-landscape.webp`<br>2048×1152 · 309,180 B<br>`fafd0b934dfc50dd4379d2e15bc2a314632ae92d346490c3ccec960a1af9d8e1` |
| `villaLuxury-portrait` | `french_villa_loading_1797845321895.jpg`<br>`eaa5694011d4f6890d81cb30f7676941124b52e3a375c126f07f6626776fbca2` | `assets/source/art/loading/houses/villaLuxury-portrait.png`<br>832×1248 · 2,623,434 B<br>`b099dfa3cfccd047e5061e8eb7c5acfccd445ff8948207e0a2b4395df61368e1` | `public/art/loading/houses/villaLuxury-portrait.webp`<br>1024×1536 · 289,654 B<br>`2932dd09d52ca8f7e41a313aefc7d6b678a5e29452355cd9e87257777429e99e` |
| `villaLuxury-landscape` | `french_villa_loading_landscape_1797845338968.jpg`<br>`296a29dadf1c78c9a6e001888c5cdc97a073061ce7c73bee52ace9c4b03e3ef5` | `assets/source/art/loading/houses/villaLuxury-landscape.png`<br>1344×756 · 2,548,464 B<br>`cde533339ea3f13d61343141cda3e066ee228526f14ee68ff84c95009fd4e154` | `public/art/loading/houses/villaLuxury-landscape.webp`<br>2048×1152 · 341,228 B<br>`87db004b0b07f04a19473b179abd92a02cc84740db2422908468b662cfb2903a` |
| `villaPalace-portrait` | `grand_domed_palace_manor_loading_1797845359411.jpg`<br>`dc449d39fe0fb69bf2e0881051cd54e8b14b8808524692e32b20269087dcb75b` | `assets/source/art/loading/houses/villaPalace-portrait.png`<br>832×1248 · 2,392,631 B<br>`229e74c4ff7f17049e217ecf7e74a57a7b0628735c3289601770db154d53f435` | `public/art/loading/houses/villaPalace-portrait.webp`<br>1024×1536 · 213,382 B<br>`5fdcdfe1076f5bfa49e53f0f22899554fdedf500600c546e9b8e9a7637d0a884` |
| `villaPalace-landscape` | `grand_domed_palace_manor_loading_1797845369422.jpg`<br>`403ce9699a5412d8117cd2481e48645fd8c76c66f138b1264f69f5dee3778157` | `assets/source/art/loading/houses/villaPalace-landscape.png`<br>1344×756 · 2,417,196 B<br>`e698d097e89b24a9f8b0b2160a1d2d5e556fd319ded7433274c6cab219821dce` | `public/art/loading/houses/villaPalace-landscape.webp`<br>2048×1152 · 268,928 B<br>`28a5236ef62b41d83ca5a1dabf857506fd310e13e4310e3573bed6551cee21d7` |

## 4. 视觉审阅与证据图

已直接打开并核查全部原始生成稿（7 张 JPEG）、归一化透明 PNG 源图（1 张）、导出气泡图标 WebP 成品（2 张）、全部发布加载背景 WebP 成品（6 张），以及本地合成审图证据图（证据图仅本地保存，不提交仓库）：

- **气泡图标多底色与 2× 放大对照图**：`C:/Users/eb231/.gemini/antigravity/brain/963073ca-bbc7-4d55-b142-a801d0af6de1/scratch/house-map-actions-proof.png`（SHA-256: `d80ee45613a4034bf00ef0d2719a7ec9a0d97f977497ebcae7eb5978ff485498`）。将 `harbor-house-edit.webp` 与 `harbor-house-enter.webp` 分别合成于深灰底（`#181c24`）、暖米白气泡底（`#fff6df`）与按钮金底（`#ffce45`）的 96×96 与 36×36 实装尺寸，并附深灰底与暖米白底上的 2× 最近邻放大图（192×192）。

视觉核验结果：
- **气泡图标（2 张）**：轮廓完整、无截断、无邻格污染，与 `harbor-actions.png`、`house-icons-1.png`、`harbor-build.webp` 深棕外轮廓与立体高光风格一致；在深灰底、暖米白底与金底的 2× 最近邻放大下外沿平滑无白晕；`harbor-house-edit` 四处箭头与铅笔间空洞、`harbor-house-enter` 右侧绿箭头环内空洞均已透出底色；`harbor-house-enter` 门洞暖光完整保留且底沿利落；36×36 尺寸下“编辑／移动”与“进入室内”功能一眼可辨。
- **房屋加载背景（6 张）**：三款建筑外观特征明确区分（红瓦白墙乡间小屋、蓝灰孟莎顶法式石砌别墅、绿铜圆顶古典宫殿庄园），横竖版各自同建筑材质与庭院元素连贯一致；画面顶部天空与底部石路留有开阔区域，色彩、线条与暖色调光照统一，WebP 质量 82 压缩后无明显块效应或色带。

## 5. 审阅结论与边界

- **房屋操作气泡图标归一化 PNG（1 张）与导出 WebP（2 张）静态审阅**：**通过**（范围限于静态图像质量、透明通道、去白晕与孔洞透底、尺寸规格与脚本导出复现）。
- **房屋进入加载背景源图 PNG（6 张）与发布图 WebP（6 张）静态审阅**：**通过**（范围限于静态图像质量、建筑身份辨识度、目标分辨率与 WebP 编码规格）。
- **运行与构建状态**：**已验证（生产构建、素材检查与浏览器实景截图均通过）**。`npm run build`（manifest 共 2,360 文件）与 `npm run art:check` 均以退出码 `0` 通过；Headless Chromium 加载生产 `dist/` 实拍验证了大地图「编辑」「进入」双气泡图标清晰无白边、竖屏/横屏直达田园别墅与游戏内进入法式别墅加载背景图铺满与序号标题排版正常（本地证据图位于 `scratch/e2e/`，不提交仓库）；三款中的穹顶庄园加载图已通过静态审图与清单校验，运行实拍仅覆盖田园别墅（竖/横）与法式别墅（横）；用户最终认可待确认。
- **复查触发条件**：任意源图版本更换、去底或缩放参数调整、气泡显示尺寸变化或加载背景构图需求变更后须重新审阅。
