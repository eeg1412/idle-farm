# 麻将馆素材正式审图报告

2026-12-24 · `mahjong-sign`、`mahjong-rules`、`mahjong-shuffle`、`mahjong-riichi`、`mahjong-trophy`、`parlor-bg`、`table-felt`

## 1. 审阅范围、来源与已认可参考

- **审阅对象（共 7 项发布素材，对应 4 张源图 PNG 与 7 张发布图 WebP）**：
  1. 建筑牌匾图标：`assets/source/ui-icons/raw/mahjong-sign.png`（提示词：[mahjong-sign-prompt.txt](../../assets/source/ui-icons/mahjong-sign-prompt.txt)）→ `public/ui-icons/mahjong-sign.webp`（96×96 透明 WebP）
  2. 4 张麻将界面图标：2×2 原生透明源图 `assets/source/ui-icons/raw/mahjong-ui-icons.png`（提示词：[mahjong-ui-icons-prompt.txt](../../assets/source/ui-icons/mahjong-ui-icons-prompt.txt)）→
     - 左上 `public/ui-icons/mahjong-rules.webp`（96×96 透明 WebP）
     - 右上 `public/ui-icons/mahjong-shuffle.webp`（96×96 透明 WebP）
     - 左下 `public/ui-icons/mahjong-riichi.webp`（96×96 透明 WebP）
     - 右下 `public/ui-icons/mahjong-trophy.webp`（96×96 透明 WebP）
  3. 大厅背景图：`assets/source/art/mahjong/parlor-bg.png` → `public/art/mahjong/parlor-bg.webp`（1440×810 不透明 WebP）
  4. 牌桌台面图：`assets/source/art/mahjong/table-felt.png` → `public/art/mahjong/table-felt.webp`（1440×810 不透明 WebP）
- **导出脚本与规格核对（[export-mahjong-art.mjs](../../scripts/export-mahjong-art.mjs)）**：
  - `mahjong-sign`：检测四角 `alpha < 16` 为原生透明，不执行抠图改写；按 `alpha >= 16` 裁切紧致包围盒，以 `lanczos3` 等比缩放至 `84×84` 内并居中合成到 `96×96` 透明画布，输出 WebP（`quality: 70, alphaQuality: 100`）。
  - `mahjong-rules` / `mahjong-shuffle` / `mahjong-riichi` / `mahjong-trophy`：检测四角 `alpha < 16` 为原生透明，按 `512×512` 均分四个象限，各自按 `alpha >= 16` 裁切包围盒，以 `lanczos3` 等比缩放至 `82×82` 内并居中合成到 `96×96` 透明画布，输出 WebP（`quality: 70, alphaQuality: 100`）。
  - `parlor-bg` 与 `table-felt`：1344×756（精确 16:9）无损 PNG 经 `resize(1440, 810, { fit: 'cover' })` 等比放大 `1.0714×`（无画面裁切）并输出 WebP（`quality: 78`）。
- **已认可画风参考**：
  - 牌匾与像素界面图标对照基准：[inn-sign.webp](../../public/ui-icons/inn-sign.webp)（96×96 RGBA WebP，5,210 bytes，SHA-256 `ebdc03da8cda1bd346a6e73b50cdd5f7a4a49aec2f0917546fcb5ec1a66bfbbd`；暖深棕阶梯像素外轮廓、高饱和暖木／金／绿配色与离散像素明暗）。
- **运行时资产链静态核对**：
  - `mahjong-sign.webp`：[mahjong-sign.ts](../../src/harbor/mahjong-sign.ts#L24)（三维麻将馆牌匾贴图，经 [mahjong-parlor.ts](../../src/harbor/mahjong-parlor.ts#L4) 挂装、[decoration-cards.ts](../../src/harbor/decoration-cards.ts#L6) 等待加载）、[entertainment-catalog.ts](../../src/game/entertainment-catalog.ts#L23)、[canvas-ui.ts](../../src/view/canvas-ui.ts#L124)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L752)。
  - `mahjong-rules.webp`：[canvas-ui.ts](../../src/view/canvas-ui.ts#L124)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L733)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L1723)、[mahjong-overlays.ts](../../src/view/mahjong-overlays.ts#L1043)。
  - `mahjong-shuffle.webp`：[canvas-ui.ts](../../src/view/canvas-ui.ts#L124)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L1017)。
  - `mahjong-riichi.webp`：[canvas-ui.ts](../../src/view/canvas-ui.ts#L124)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L1444)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L1751)。
  - `mahjong-trophy.webp`：[canvas-ui.ts](../../src/view/canvas-ui.ts#L124)、[mahjong-overlays.ts](../../src/view/mahjong-overlays.ts#L1618)。
  - `parlor-bg.webp` 与 `table-felt.webp`：[canvas-ui.ts](../../src/view/canvas-ui.ts#L215-L216)、[mahjong-parlor-ui.ts](../../src/view/mahjong-parlor-ui.ts#L123-L124)。
- **溯源缺口（待确认）**：`assets/source/art/mahjong/` 未保存 `parlor-bg.png` 与 `table-felt.png` 对应的独立提示词文本文件（导出脚本中登记的原始生成文件名为 `parlor_bg_1798096957994.jpg` 与 `table_felt_1798096958441.jpg`）；该两张大图的完整提示词文本及原始 JPEG 哈希标注为「待确认」。

## 2. 技术与像素核验数据

### 2.1 文件元数据、尺寸、透明通道与 SHA-256

| 项 | 角色 | 路径 | 格式与尺寸 | 通道 / Alpha | 体积 (bytes) | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 牌匾源图 | `assets/source/ui-icons/raw/mahjong-sign.png` | PNG 1024×1024 | 4ch / RGBA (`hasAlpha: true`) | 1,949,235 | `431807651718d46f00b06cbd7970678d8e510564d8a398ed82ee91f64e92f401` |
| 1 | 牌匾发布图 | `public/ui-icons/mahjong-sign.webp` | WebP 96×96 | 4ch / RGBA (`hasAlpha: true`) | 3,044 | `3d7ae32b699e1df7bfafd0d6e4188b3cc7cb263675addf35ce36c1cd762546dc` |
| 2 | 界面 2×2 源图 | `assets/source/ui-icons/raw/mahjong-ui-icons.png` | PNG 1024×1024 | 4ch / RGBA (`hasAlpha: true`) | 2,056,249 | `c153917972d9b57761a06c9f6c108de7b5d1fdff2aff19f3824ee9a12ace90f0` |
| 2a | 规则发布图 | `public/ui-icons/mahjong-rules.webp` | WebP 96×96 | 4ch / RGBA (`hasAlpha: true`) | 2,988 | `dd02981db69014391bcdb744fb05dd7cefd95a957531222d84bee1802c99be4c` |
| 2b | 骰子发布图 | `public/ui-icons/mahjong-shuffle.webp` | WebP 96×96 | 4ch / RGBA (`hasAlpha: true`) | 3,284 | `db799dfa4384fed849c9beaa644a0a5d4ca040d105cd7b58fffe2e7a65164f0f` |
| 2c | 立直发布图 | `public/ui-icons/mahjong-riichi.webp` | WebP 96×96 | 4ch / RGBA (`hasAlpha: true`) | 2,180 | `10c163ef51082b5d398ce67a55575326d9751706c9e8f84962284bd8a3ac8976` |
| 2d | 奖杯发布图 | `public/ui-icons/mahjong-trophy.webp` | WebP 96×96 | 4ch / RGBA (`hasAlpha: true`) | 3,438 | `87116423419c4a320468395932129648677271102e0f96ecb72a3e50a5a8eeb8` |
| 3 | 大厅背景源图 | `assets/source/art/mahjong/parlor-bg.png` | PNG 1344×756 | 3ch / RGB (`hasAlpha: false`) | 2,142,397 | `195d6d439aff81923c594603148f49b4f6f6f7043895a3aee6fb97961cfa580e` |
| 3 | 大厅背景发布图 | `public/art/mahjong/parlor-bg.webp` | WebP 1440×810 | 3ch / RGB (`hasAlpha: false`) | 73,468 | `228a0a842940012577b50bc4a84440fbbb76fa6c64a2a07d47a9e00b62beec27` |
| 4 | 牌桌台面源图 | `assets/source/art/mahjong/table-felt.png` | PNG 1344×756 | 3ch / RGB (`hasAlpha: false`) | 1,496,528 | `1cad6ac0d6d517f39f27c32989746008d94ef988f472984371626bf09451bf63` |
| 4 | 牌桌台面发布图 | `public/art/mahjong/table-felt.webp` | WebP 1440×810 | 3ch / RGB (`hasAlpha: false`) | 54,852 | `7ff7549c7627c659570ab24ea5689055a46ff8a5eb79d50794f5b7cc6bd799bd` |

### 2.2 透明图标边缘、留白与 2×2 格间隔离核查

| 图标文件 | 四角 Alpha | 外沿非零像素 (`borderNonZero` / 最大 Alpha) | 有效包围盒 (`a>16`) | 四周留白 (左/右/上/下 px) | 全不透明占比 (`a=255 / a>0`) | 中性亮色半透明残边 (`16<a<240, luma>180, chroma<30`) | `a>8` 孤立噪点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `mahjong-sign.png` | `[0,0,0,0]` | 33 / `maxA=2`（不可见微噪） | `[238,151,802,842]` (565×692) | 238 / 221 / 151 / 181 | 96.9% | 0 | 0 |
| `mahjong-sign.webp` | `[0,0,0,0]` | 0 / `0` | `[13,6,81,89]` (69×84) | 13 / 14 / 6 / 6 | 79.5% | 0 | 0 |
| `mahjong-ui-icons.png` | `[0,0,0,0]` | 9 / `maxA=2`（不可见微噪） | `[120,119,904,912]` (785×794) | 120 / 119 / 119 / 111 | 88.5% | 0 | 0 |
| `mahjong-rules.webp` | `[0,0,0,0]` | 0 / `0` | `[8,7,86,88]` (79×82) | 8 / 9 / 7 / 7 | 82.1% | 0 | 0 |
| `mahjong-shuffle.webp` | `[0,0,0,0]` | 0 / `0` | `[8,7,87,88]` (80×82) | 8 / 8 / 7 / 7 | 70.1% | 0 | 0 |
| `mahjong-riichi.webp` | `[0,0,0,0]` | 0 / `0` | `[7,7,88,88]` (82×82) | 7 / 7 / 7 / 7 | 64.1% | 1（见下说明） | 0 |
| `mahjong-trophy.webp` | `[0,0,0,0]` | 0 / `0` | `[9,7,85,88]` (77×82) | 9 / 10 / 7 / 7 | 68.3% | 0 | 0 |

- **2×2 象限隔离（`mahjong-ui-icons.png`）**：水平中线带 `y ∈ [508..515]` 与垂直中线带 `x ∈ [508..515]` 内最大 Alpha 均为 `2`（分别为 13 个与 7 个 `a <= 2` 不可见底噪像素，`a > 2` 像素为 `0`），四格之间无跨格粘连、无网格线与文字污染。各 512×512 象限内有效包围盒（`a > 16`）留白均 `>= 103 px`：
  - 左上 `mahjong-rules`：`[120..392, 119..400]`（273×282，留白 120 / 119 / 119 / 111 px）
  - 右上 `mahjong-shuffle`：`[127..384, 127..392]`（258×266，留白 127 / 127 / 127 / 119 px）
  - 左下 `mahjong-riichi`：`[120..408, 103..392]`（289×290，留白 120 / 103 / 103 / 119 px）
  - 右下 `mahjong-trophy`：`[120..392, 111..400]`（273×290，留白 120 / 119 / 111 / 111 px）
- **半透明像素核查说明**：
  - 5 张发布 WebP 均无 `a > 8` 孤立噪点，外沿像素全透明。
  - `mahjong-riichi.webp` 唯一落入 `16 < a < 240, luma > 180, chroma < 30` 阈值的像素位于 `(59, 25)`，像素值 `(188, 182, 163, a=233)`，为点棒象牙白斜边紧邻深棕描边的正常过渡像素，非外部白边残雾。
  - `mahjong-sign.webp`（48 px）、`mahjong-shuffle.webp`（89 px）、`mahjong-riichi.webp`（27 px）中其余 `luma > 180` 半透明像素均为暖金色闪光或象牙白高光边（`chroma >= 30`）。

## 3. 逐项视觉审阅与本地对照证据

已高分辨率直接打开并查看 1 张风格参考（`inn-sign.webp`）、4 张 PNG 源图、7 张发布 WebP 成品，并生成本地多底色多尺寸图标对照证据图进行放大与小尺寸并排检查：

- **本地多底色与多尺寸图标对照证据图（证据图仅本地保存，不提交仓库）**：`C:/Users/eb231/.gemini/antigravity/brain/69d54ad5-6161-4d77-9de2-0fdb36ad35d7/scratch/mahjong-icons-review-proof.png`（380,710 bytes，SHA-256 `5be0e268839247bfda83e95d2c7fdb3040af4c00ad6976be5d72bfd4b53c027b`）。
- **复现方法**：横向并排 6 列（`inn-sign` 参考与 5 张麻将透明 WebP），第 1–3 行分别在深灰 `#181c24`、暖米白 `#fff9ee`、牌桌深绿 `#1b4d34` 底色上以最近邻放大 `2×`（`192×192`）排列，第 4 行在暖沙底 `#f6e9d0` 上并排放置 `96×96`、`48×48`、`36×36` 预览。新环境复现时核对 SHA-256，不一致须按新版本重新审阅。

### 3.1 逐项审阅记录与结论

| 项 | 对象 / 成品 | 视觉审查事实（画风、轮廓、裁切、残边、清晰度） | 静态审图结论 |
| --- | --- | --- | --- |
| 1 | 建筑牌匾图标<br>`mahjong-sign.png` → `mahjong-sign.webp` | 3/4 视角单张象牙白配翡翠绿背立直麻将牌，正面居中粗绿「發」字，右上配两枚暖金四角小星光；暖深棕闭合阶梯像素轮廓，与 `inn-sign.webp` 风格统一。深底、浅底、深绿底 2× 放大下均无白边、灰雾或裁切缺损；96 / 48 / 36 px 下绿背轮廓与「發」字清晰可辨。 | **源图与发布图通过** |
| 2a | 规则手册图标<br>`mahjong-ui-icons.png` (TL) → `mahjong-rules.webp` | 暖棕精装硬壳手册，配金色护角、书页厚度层次与封面居中绿色麻将牌徽章；暖深棕像素外轮廓闭合干净，三底色 2× 放大无残边，96 / 48 / 36 px 下书本与绿牌徽记辨识度明确。**注记**：提示词描述为 `open rules handbook`，实绘为合拢微露书页的精装手册封面加绿色麻将牌；该形态在 36–96 px 小图标尺寸下轮廓更聚焦、未削弱「规则／役种手册」对象识别，判定不影响使用。 | **源图与发布图通过** |
| 2b | 随机对手／骰子图标<br>`mahjong-ui-icons.png` (TR) → `mahjong-shuffle.webp` | 两枚等距翻滚象牙白麻将骰子，带红色一点与暖金色星点点缀；深棕闭合像素描边、离散高光阴影自然，三底色 2× 放大无白边或邻格污染，96 / 48 / 36 px 下双骰轮廓清楚。 | **源图与发布图通过** |
| 2c | 立直点棒图标<br>`mahjong-ui-icons.png` (BL) → `mahjong-riichi.webp` | 对角斜置的象牙白 1,000 点立直棒，正中醒目猩红圆点，右上角配一枚小金星；深棕闭合外轮廓在深灰、米白、牌桌绿底上边缘锐利无雾边，96 / 48 / 36 px 下立直棒特征一目了然。 | **源图与发布图通过** |
| 2d | 战绩奖杯图标<br>`mahjong-ui-icons.png` (BR) → `mahjong-trophy.webp` | 双耳黄金奖杯，杯身居中镶嵌翡翠绿宝石，阶梯底座与暖金离散像素高光和 `inn-sign.webp` 金属／暖木像素笔法一致；三底色 2× 放大无残边，96 / 48 / 36 px 下奖杯与绿宝石特征清楚。 | **源图与发布图通过** |
| 3 | 大厅背景图<br>`parlor-bg.png` → `parlor-bg.webp` | 对称和风木构麻将馆大厅：顶梁木构、左右对称暖光和纸吊灯、对开障子门外望见海港夕照海湾与绿丘（契合庄园海港世界观），左右木质博古架陈列盆景与茶器，暖木地板与榻榻米镶边透入日照光斑，底部前景低位压出木框绿毡麻将桌沿，画面中段留白充足便于叠放选桌控件。对比源 PNG 与 `1440×810` WebP（质量 78），木纹、障子格与夕阳渐变平顺，无明显色带、块效应或锐度塌陷。 | **源图与发布图通过** |
| 4 | 牌桌台面图<br>`table-felt.png` → `table-felt.webp` | 深翡翠绿细呢绒麻将桌台面，柔和中心提亮与四角微暗晕影，外沿环绕细双金线框与四角日式青海波纹饰和回纹转角；中央牌局区干净无杂物，可为象牙白麻将牌与界面控件提供高对比度底面。对比源 PNG 与 `1440×810` WebP（质量 78），绒面颗粒细腻、细金线角花清晰完整，无压缩糊边或条纹伪影。 | **源图与发布图通过** |

## 4. 分类结论、未验证项与复查触发条件

| 维度 | 状态 | 范围与说明 |
| --- | --- | --- |
| 4 张源图 PNG（`mahjong-sign`、`mahjong-ui-icons`、`parlor-bg`、`table-felt`） | **通过** | 静态原图画风、题材准确性、象限隔离、构图留白与技术规格全部达标。 |
| 7 张发布图 WebP（牌匾 1 + 界面图标 4 + 场景背景 2） | **通过** | 静态成品尺寸、格式、透明边缘质量、WebP 压缩保真度与多底色小尺寸辨识度全部达标；源码消费路径静态核对一致。 |
| `parlor-bg`、`table-felt` 提示词全文与原始 JPEG 哈希 | **待确认** | 仓库当前未收录这两张大图的独立提示词文本文件与原始 JPEG 哈希。 |
| 三维麻将馆模型与牌匾挂装离屏抽帧 | **未验证** | 本次审图范围仅限上述 7 项二维素材，未执行三维建筑与牌匾挂装离屏抽帧。 |
| `npm run art:check`、`npm test`、`npm run build` | **未验证** | 依据本次任务约束未执行任何自动校验、测试或构建命令。 |
| 浏览器实机与手机端运行体验 | **未验证** | 未启动浏览器或手机端实机验证大厅背景铺满裁切、牌桌台面叠牌对比度、三维牌匾贴图与触控清晰度。 |
| 最终用户认可 | **待确认** | 内部静态审图通过不代表最终用户认可。 |

- **复查触发条件**：任意源图重绘、导出脚本裁切／缩放／WebP 质量参数变更、或实机预览发现界面叠层对比度与裁切问题时，须针对新版本重新执行审图。
