# 庄园主水果主题（蜜桃、柠檬、西瓜）全套 2D/3D 配件审图报告（2026-12-29）

> **证据图仅本地保存**：本次审图生成的 18 张 `832×1248` 原生透明生图原图、7 张像素级无损拆层后层（共 25 张源图层）、5 张拼装与压力测试对照表、3 张运行期 8 倍袖口/领口特写、4 张双体型 2D／3D 渲染预览图及 1 张像素化导出预览图均保存于 `.gitignore` 忽略目录 `assets/source/ui-reviews/`，不提交至仓库。新环境需要复现证据图时，可基于对应原图运行 `.agents/skills/idle-farm-manor-owner-parts/scripts/verify_and_composite.mjs`、`.agents/skills/idle-farm-manor-owner-parts/scripts/check-outfit-fit.mjs` 与 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-fruits --append` 重新生成并核对 sha256。

## 1. 本次交付范围

为玩家庄园主造型设定新增 **12 项 2D/3D 模块化配件**（3 种水果 × 发型／头饰／服装／鞋子，不含新面部；共 25 张 `832×1248` 源图层、37 个新增运行期 WebP 文件，其中 25 个图层 + 12 张 `128×128` 缩略图）：

| 类别 | ID | 风格与配色要点 | 层数 / 闭顶帽 | 2D 审图结论 |
| --- | --- | --- | --- | --- |
| 发型 | `hair_fr1_peach_twintails` | 蜜桃：蜜桃粉至奶油杏渐变短低双马尾＋嫩绿桃叶发绳 | 单层 | 通过 |
| 发型 | `hair_fr2_lemon_bob` | 柠檬：浅柠檬金至暖蜜黄清爽层次短发（中性 `masculine`） | 单层 | 通过 |
| 发型 | `hair_fr3_watermelon_buns` | 西瓜：暖可可棕底色＋西瓜红挑染发尾＋耳下低双丸子与翠绿发圈 | 单层 | 通过 |
| 头饰 | `headwear_fr1_peach_beret` | 蜜桃：蜜桃粉绒面贝雷帽＋木梗嫩绿桃叶＋奶油侧边蝴蝶结 | 单层 / 闭顶帽 (`closedCrown: true`) | 通过 |
| 头饰 | `headwear_fr2_lemon_cap` | 柠檬：奶油白与明黄拼色软檐果园渔夫帽＋青柠帽带与切片柠檬徽章 | 前层 + `_back` / 闭顶帽 (`closedCrown: true`) | 通过 |
| 头饰 | `headwear_fr3_watermelon_bow` | 西瓜：翠绿瓜皮条纹发箍＋立体三角西瓜切片大蝴蝶结 | 单层 / 开放式 | 通过 |
| 服装 | `outfit_fr1_peach_dress` | 蜜桃：奶油方领泡泡袖衬衫＋蜜桃粉白渐变荷叶边背带蓬蓬裙＋桃子刺绣与草绿腰结 | `body_a/b` 前层 + `_back` | 通过 |
| 服装 | `outfit_fr2_lemon_overalls` | 柠檬：奶油翻领短袖衬衫＋青柠格纹领结＋明黄背带短裤与柠檬切片前兜 | `body_a/b` 前层 + `_back`（近侧袖口内衬） | 通过 |
| 服装 | `outfit_fr3_watermelon_sundress` | 西瓜：西瓜红白边飞袖夏日连衣裙＋黑籽纹样＋奶油白边与翠绿瓜皮条纹裙摆 | `body_a/b` 前层 + `_back` | 通过 |
| 鞋子 | `shoes_fr1_peach_mary_janes` | 蜜桃：蜜桃粉圆头玛丽珍鞋＋小桃叶扣＋奶油蕾丝短袜 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_fr2_lemon_sneakers` | 柠檬：明黄奶油拼色低帮帆布鞋＋柠檬徽标＋双青柠条纹白短袜 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_fr3_watermelon_sandals` | 西瓜：西瓜红包趾绊带鞋＋翠绿鞋底＋绿边奶油短袜 | `body_a/b`（`overOutfit: false`） | 通过 |

## 2. 技术指标与合规核验

- **Gemini 生图铁律**：全部 18 张生图原图均由 Nano Banana 直接输出原生 `832×1248 RGBA` 透明 PNG（透明背景占比 `89.7%–99.5%`），全流程零抠图、零色键、零反算 Alpha。
- **无损双层拆分与袖口/领口核验**：
  - 蜜桃裙与西瓜裙先整图生成再经 `split_outfit_layers.mjs` 做 3px 防缝重叠无损拆层，并将蜜桃裙 B 泡泡袖内衬椭圆、柠檬背带裤 A/B 近侧短袖内衬、西瓜裙 A/B 飞袖背面暗红荷叶边统一归入 `_back` 后层（西瓜裙 B 后层在手臂遮挡区补齐 2px 缝隙并收顺下缘）。
  - `check-outfit-fit.mjs` 源图检查与运行期 WebP 检查均为 **错误 0 处**；8 倍特写人工逐格复核确认双体型 × 浅深双肤色（`porcelain` / `cocoa`）近侧袖口、领口、远侧袖口均无压臂、无断口、无缺描边与无透缝（`outfit_fr1_peach_dress` 与 `outfit_fr3_watermelon_sundress` 的体型 B 袖子位移提醒已通过 8 倍特写核实：内衬移入 `_back` 后袖口从两侧完整包裹体型 B 手臂）。
  - 柠檬渔夫帽（`headwear_fr2_lemon_cap`）将后檐阴影内壁无损拆入 `headwear_fr2_lemon_cap_back.png`，确保搭配披肩长发（如 `hair_f3_silver_long`）时发丝自然垂于后檐前方。
  - 按用户审图反馈，已移除 `hair_fr1_peach_twintails` 多余的后发图层，改为清爽单层短低双马尾并同步调整 3D 蜜桃发型与缩略图。
- **独立 2D 视觉 QA 复核**：由独立只读视觉 QA 子代理逐张审查全部 5 张拼装/压力/深肤色/鞋部对照表与 3 张 8 倍袖口领口特写，结果 **12/12 全部通过（阻塞缺陷 0 项）**。
- **像素化与导出**：通过 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-fruits --append` 按默认参数（`--skin body --eyes eyes`）像素化并导出全部 37 个新增 WebP 文件（25 个图层 + 12 张 `128×128` 缩略图），并核验 `src/content/manor-owner.json` 全部 **349 条**运行期资源路径在 `public/` 存在（缺失 0 项）。
- **3D 积木同步、离屏抽帧审图与强制共面扫描**：
  - 同步在 `src/harbor/figures/manor-owner/{palette.ts,hair.ts,headwear.ts,outfit.ts,shoes.ts}` 登记全部 12 项水果主题 ID（含站姿与坐姿，`headwear_fr1_peach_beret` 与 `headwear_fr2_lemon_cap` 已加入 `CLOSED_CROWN_HEADWEAR_IDS`）。
  - 已按用户要求生成双体型 2D／3D 四角度离屏渲染图并同步微调西瓜红挑染刘海位置、西瓜裙白色方领与蜜桃短低双马尾；全范围小人共面扫描 `node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs` 结果：**`共面：0 处，0／2450 个组合`**（已通过）。
- **存档兼容**：因新增 12 项可写入 `manorProfile.appearance` 的目录 ID，旧档无需转换；`HEAD` 的 `src/platform/world-save.ts` 原为 `saveBuild = 2`，因同次未提交发布已递增为 `3`，按「同一次发布只加 1 次」规范保持 `saveBuild = 3`。

## 3. 本地证据图清单（仅本地保存）

| 证据图本地路径 | 字节数 | SHA-256 | 用途 |
| --- | ---: | --- | --- |
| `assets/source/ui-reviews/manor-owner-fruits/qa/qa_sets_body_a.png` | 1,223,273 | `e6ce4511dcffefc38e74a4cc56c00cf2e4bf5e0ccdc1623a7e5659228a6d3aa9` | Body A 三套完整水果装扮拼装对照 |
| `assets/source/ui-reviews/manor-owner-fruits/qa/qa_sets_body_b.png` | 1,194,009 | `dd97c7ed4af01c0d953014a3d98a942bab8b659524d5ef9b0734fb0fead6aaf0` | Body B 三套完整水果装扮拼装对照 |
| `assets/source/ui-reviews/manor-owner-fruits/qa/qa_cocoa_dual_outfits.png` | 2,314,358 | `d93417729875a4f7c2677c6eb051f4cdf6b618a54421e6d8a96e55336cd6bdf2` | 深肤色 `cocoa` 双体型双层服装遮挡验收 |
| `assets/source/ui-reviews/manor-owner-fruits/qa/qa_hair_hat_stress.png` | 1,060,410 | `9bffc7535d42d45e125ccd389bd7ef6cc8201f3e01c32ab2b3b66830c0b41510` | 3 款新发型 × 闭顶帽与 2 款新闭顶帽 × 刺猬/卷发/长发压力测试 |
| `assets/source/ui-reviews/manor-owner-fruits/qa/qa_feet_closeups.png` | 646,322 | `e366bc47859d35e15a15c37ba5596b05dee0e9dfdc96848b89feacf6de4bb611` | 3 款新鞋 × 双体型 × 浅深肤色包趾跟特写 |
| `assets/source/ui-reviews/manor-owner-fruits/closeups-runtime/outfit_fr1_peach_dress.png` | 400,534 | `591a6805bf0dc833ecb5d170ebe40127d7e3a6c4f4eea2fc0ef56c3fca4f49e6` | 蜜桃裙运行期 WebP 8 倍袖口与领口特写 |
| `assets/source/ui-reviews/manor-owner-fruits/closeups-runtime/outfit_fr2_lemon_overalls.png` | 395,098 | `1912f62eb563cd8b525949862c98dd9c96499e91fe2184ff9a73df8e34c756ca` | 柠檬背带短裤运行期 WebP 8 倍袖口与领口特写 |
| `assets/source/ui-reviews/manor-owner-fruits/closeups-runtime/outfit_fr3_watermelon_sundress.png` | 484,879 | `3500c7b8dce8731cb7aab35c7e1305a84447d0d6cf46bed40d9ffbef86decdae` | 西瓜夏日裙运行期 WebP 8 倍袖口与领口特写 |
| `assets/source/ui-reviews/pixelize/manor-owner-append-preview.png` | 510,244 | `c181610590410996d16b5d719e2d516296bc81493f1207e8ac43bef6f1f16922` | 像素化 WebP 完整拼装与 12 张缩略图审阅 |
| `assets/source/ui-reviews/manor-owner-fruits/review/fruit_2d_body_a.png` | 1,772,536 | `ff0529a90e21462058ae9d7b8312835d23392e3f206e1d6c4733b6b7b745753c` | 体型 A 2D 运行期三套水果装扮（戴帽／露发）终审图 |
| `assets/source/ui-reviews/manor-owner-fruits/review/fruit_2d_body_b.png` | 1,739,171 | `1be3a20edb1c31fcbbf8a8f6121cf8a78db75312e5112983ebfae0bfeadc998e` | 体型 B 2D 运行期三套水果装扮（戴帽／露发）终审图 |
| `assets/source/ui-reviews/manor-owner-fruits/review/fruit_3d_body_a.png` | 283,754 | `4de3e89f81902fbdb0182e9d923cf47d5af34677ab9258bb72f33a18ec562b03` | 体型 A 3D 积木人仔四角度终审图 |
| `assets/source/ui-reviews/manor-owner-fruits/review/fruit_3d_body_b.png` | 284,216 | `23a023f47b12497de44e9659222b91c6b4a610b7c66e7097e981e3c0ec1f36cf` | 体型 B 3D 积木人仔四角度终审图 |

## 4. 未验证项说明

本次用户未要求执行以下验证项目，按项目规约均未运行，标注为 **未验证**：
- `npm run build` / `npm run build-dev` 与 TypeScript 编译检查（未验证）
- 单元测试（`npm test`）与 `npm run art:check`（未验证）
- 实机界面渲染看图（`scripts/render-ui.mjs`）（未验证）
