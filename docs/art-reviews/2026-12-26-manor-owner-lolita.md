# 庄园主洛丽塔主题服饰、头饰与新发型素材审图报告（2026-12-26）

> **证据图仅本地保存**：本次审图生成的 24 张 `832×1248` 原图、3 张拼装对照表与 1 张像素化导出对照图均保存于 `.gitignore` 忽略目录 `assets/source/ui-reviews/`，不提交至仓库。新环境需要复现证据图时，可基于对应原图运行 `.agents/skills/idle-farm-manor-owner-parts/scripts/verify_and_composite.mjs` 与 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-lolita --append` 重新生成并核对 sha256。

## 1. 本次交付范围

为玩家庄园主造型设定新增 **15 项 2D/3D 模块化配件**（共 24 张原生透明原图、39 个运行期 WebP 文件，其中 24 个图层 + 15 张 `128×128` 缩略图）：

| 类别 | ID | 风格与配色要点 | 层数 / 闭顶帽 | 2D 审图结论 |
| --- | --- | --- | --- | --- |
| 服装 | `outfit_f6_strawberry_sweet` | 甜美洛丽塔：草莓奶油粉 JSK、奶油泡芙袖、莓红领结、草莓蛋糕裙边与白裙撑 | `body_a` + `body_b` | 通过 |
| 服装 | `outfit_f7_midnight_gothic` | 哥特洛丽塔：午夜黑丝绒 OP、白色荷叶高领、皇家紫系带、银玫瑰胸针、拱门紫蕾丝与黑白裙撑 | `body_a` + `body_b` | 通过 |
| 服装 | `outfit_f8_rose_classic` | 古典洛丽塔：复古勃艮第玫瑰 OP、香槟竖褶胸饰、三层玫瑰结、侧垂褶与古金玫瑰暗纹 | `body_a` + `body_b` | 通过 |
| 服装 | `outfit_f9_sky_alice` | 爱丽丝童话洛丽塔：晴空蓝连衣裙、白蕾丝心形口袋围裙、藏青金钥匙领结、茶杯怀表裙边 | `body_a` + `body_b` | 通过 |
| 服装 | `outfit_f10_matcha_tea` | 抹茶茶会洛丽塔：抹茶绿扇形白蕾丝披肩领、奶油排扣前襟、分片白蕾丝小黄花罩裙与金叶边 | `body_a` + `body_b` | 通过 |
| 头饰 | `headwear_f6_strawberry_kc` | 草莓奶油粉蕾丝大蝴蝶结 KC 发箍（带小草莓吊坠） | 单层 / 开放式 | 通过 |
| 头饰 | `headwear_f7_gothic_headdress` | 午夜哥特黑丝绒白蕾丝长方形发带（紫蝴蝶结 + 脑后黑紫飘带） | 前层 + `_back` / 开放式 | 通过 |
| 头饰 | `headwear_f8_rose_minihat` | 复古勃艮第玫瑰迷你倾斜礼帽（香槟蕾丝檐 + 金边玫瑰花饰） | 单层 / 开放式 | 通过 |
| 头饰 | `headwear_f9_alice_ribbon` | 晴空蓝白蕾丝立式双层爱丽丝大蝴蝶结（藏青内结 + 金怀表） | 单层 / 开放式 | 通过 |
| 头饰 | `headwear_f10_matcha_beret` | 抹茶绿米白蕾丝边贝雷帽（金丝带结 + 奶油小黄花） | 单层 / 闭顶帽 (`closedCrown: true`) | 通过 |
| 发型 | `hair_f6_sakura_twintails` | 樱花粉双螺旋钻头长马尾（薄刘海 + 垂颊前发 + 脑后双卷筒） | 前层 + `_back` | 通过 |
| 发型 | `hair_f7_lavender_hime` | 薰衣草紫齐刘海公主切长直发 | 前层 + `_back` | 成品通过（见第 3 节） |
| 发型 | `hair_f8_mint_doll_bob` | 薄荷青绿侧编发内扣复古短波波头 | 单层 | 通过 |
| 发型 | `hair_f9_sapphire_halfup` | 宝石靛蓝侧编发半扎公主大波浪 | 前层 + `_back` | 通过 |
| 发型 | `hair_f10_rosewood_buns` | 玫瑰可可棕中分微卷鬓角 + 耳后低双编发丸子头 | 单层 | 通过 |

## 2. 技术指标与合规核验

- **Gemini 生图铁律**：24 张原图均由 Nano Banana 直接输出原生 `832×1248 RGBA` 透明 PNG（透明背景占比 `87.8%–99.1%`），全流程未执行任何抠图、色键或反算 Alpha 处理。
- **像素化与导出**：通过 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-lolita --append` 使用 `farm-pixelize` 默认参数像素化并按 `safe_crop.full_body (185, 165, 470, 1020)` 无损裁切导出 WebP 与 `128×128` 缩略图。`src/content/manor-owner.json` 全部 209 条资源路径均已确认在 `public/` 存在（缺失 0 项），并自动纳入 `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()`。
- **闭顶帽压力测试**：5 款新发型均已分别在裸头、`headwear_m5_deerstalker` 与 `headwear_m3_bucket_hat` 下合成检查，零顶帽穿模、零帽外平切；新增闭顶帽 `headwear_f10_matcha_beret` 已在 `hair_m5_mahogany_spiky` 与 `hair_m1_flax_curly` 上压力测试通过。
- **3D 积木同步**：已同步补齐 `src/harbor/figures/manor-owner/{palette.ts,hair.ts,headwear.ts,outfit.ts}` 全部 15 项 ID 与闭顶帽登记，源码核对 ID 100% 一一对应。

## 3. 审图发现与处置记录

- 独立 2D 视觉 QA 子代理复核全部 24 张原图与 3 张拼装表：14/15 项（23/24 原图）零瑕疵一次通过；`hair_f7_lavender_hime_back.png` 位于 `safe_crop (185..655, 165..1185)` 之外的画布右下角 `[688..735, 1104..1151]` 存在半透明角落水印（安全区内残像素为 `0`）。
- 处置：更新 `scripts/export-manor-owner.mjs` 的 `exportThumb()` 在 `.trim()` 前先执行 `extract(CROP)`，确保主图层 WebP 与 `128×128` 缩略图均严格取自 `safe_crop` 内原生透明像素；经查看 `manor-owner-append-preview.png` 确认 `hair_f7_lavender_hime` 成品图层与缩略图完全干净、构图饱满居中。

## 4. 本地证据图清单（仅本地保存）

| 证据图本地路径 | 字节数 | SHA-256 | 用途 |
| --- | ---: | --- | --- |
| `assets/source/ui-reviews/manor-owner-lolita/qa/qa_sets_body_a.png` | 1,120,952 | `4418e8e161067e4c69f6f0c76f0bb5957c4b0a09133ddc9dd150cf37a262c8e3` | Body A 五套完整洛丽塔拼装对照 |
| `assets/source/ui-reviews/manor-owner-lolita/qa/qa_sets_body_b.png` | 1,119,273 | `dd9b29efec5c465588239f9b28709607e0b0a5394f969e6b160ad70492e0224b` | Body B 五套完整洛丽塔拼装对照 |
| `assets/source/ui-reviews/manor-owner-lolita/qa/qa_hair_hat_stress.png` | 1,350,537 | `d57c3fffcfcbcd6f5747092a6d04e2fa9d4091edbfb010ca8e2988d128c928db` | 5 款新发型与闭顶帽压力测试及头饰特写 |
| `assets/source/ui-reviews/pixelize/manor-owner-append-preview.png` | 747,109 | `0a8fb5ca384064b3ddd5ef32935311aedbd6b3c36bdc7bb27e3908a0fa33d910` | 像素化 WebP 完整拼装与 15 张缩略图审阅 |

## 5. 未验证项说明

本次用户未要求执行以下验证项目，按项目规约均未运行，标注为 **未验证**：
- `npm run build` / `npm run build-dev` 与 TypeScript 编译检查（未验证）
- 单元测试（`npm test`）与 `npm run art:check`（未验证）
- 3D 离屏多角度抽帧审图（`render-manor-owner-3d.mjs`）（未验证）
- 实机界面渲染看图（`scripts/render-ui.mjs`）（未验证）
