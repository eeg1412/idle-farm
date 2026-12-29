# 庄园主海洋主题三套配件美术验收记录（2026-12-29）

## 1. 交付范围

本次为《放置庄园》庄园主（Manor Owner）新增 **3 套海洋主题**（珊瑚贝壳、航海小船长、梦幻水母）共 **12 件模块化配件**（3 发型、3 头饰、3 服装、3 鞋子），覆盖 2D 原生透明 PNG、默认参数 `farm-pixelize` 像素化导出（`470×1020` WebP + `128×128` 缩略图）、`src/content/manor-owner.json` 登记与 `src/harbor/figures/manor-owner/` 3D 积木人仔同步建模（含站姿与坐姿）。

| 主题 | 类别 | ID | 风格 | 2D 分层与属性 | 3D 模块 | 验收结论 |
| --- | --- | --- | --- | --- | --- | --- |
| 珊瑚贝壳 | 发型 | `hair_oc1_coral_waves` | `feminine` | 单层 | `hair.ts` | PASS |
| 珊瑚贝壳 | 头饰 | `headwear_oc1_shell_crown` | `feminine` | 单层，`closedCrown: false` | `headwear.ts` | PASS |
| 珊瑚贝壳 | 服装 | `outfit_oc1_shell_dress` | `feminine` | 体型 A/B 均双层（含 `_back`） | `outfit.ts` | PASS |
| 珊瑚贝壳 | 鞋子 | `shoes_oc1_shell_sandals` | `feminine` | 体型 A/B 单层，`overOutfit: false` | `shoes.ts` | PASS |
| 航海小船长 | 发型 | `hair_oc2_captain_crop` | `masculine` | 单层 | `hair.ts` | PASS |
| 航海小船长 | 头饰 | `headwear_oc2_captain_cap` | `masculine` | 单层，`closedCrown: true` | `headwear.ts` / `palette.ts` | PASS |
| 航海小船长 | 服装 | `outfit_oc2_captain_suit` | `masculine` | 体型 A 单层；体型 B 双层（近侧深蓝袖口内衬移入 `_back`） | `outfit.ts` | PASS |
| 航海小船长 | 鞋子 | `shoes_oc2_captain_loafers` | `masculine` | 体型 A/B 单层，`overOutfit: false` | `shoes.ts` | PASS |
| 梦幻水母 | 发型 | `hair_oc3_jellyfish_bob` | `feminine` | 单层 | `hair.ts` | PASS |
| 梦幻水母 | 头饰 | `headwear_oc3_jellyfish_beret` | `feminine` | 单层，`closedCrown: true` | `headwear.ts` / `palette.ts` | PASS |
| 梦幻水母 | 服装 | `outfit_oc3_jellyfish_dress` | `feminine` | 体型 A/B 均双层（含 `_back`） | `outfit.ts` | PASS |
| 梦幻水母 | 鞋子 | `shoes_oc3_jellyfish_shoes` | `feminine` | 体型 A/B 单层，`overOutfit: false` | `shoes.ts` | PASS |

## 2. 合规与技术检查

1. **原生透明通道（Gemini 生图铁律）**：全部 18 张源图均由 Nano Banana 直接输出 `832×1248` 4 通道原生透明 RGBA PNG（透明占比 `90.5%–99.7%`），零抠图、零去底脚本。
2. **双层无损拆分与袖口／领口核对**：
   - 使用 `split_outfit_layers.mjs`（`overlap: 3`）无损拆分连衣裙裙摆及体型 B 近侧袖口内衬（`outfit_oc1_shell_dress`、`outfit_oc2_captain_suit`、`outfit_oc3_jellyfish_dress`），并修补 `outfit_oc2_captain_suit` 体型 B 右领口 1–2 px 半透明抗锯齿缝隙。
   - `check-outfit-fit.mjs` 源图复查：**共 3 套，错误 0 处，提醒 0 处**。
   - `check-outfit-fit.mjs` 导出后运行时 WebP 复查：**共 3 套，错误 0 处，提醒 0 处**。
3. **独立 2D 审图子代理验收**：覆盖 5 张拼图与 3 张 8× 特写（含深色 `cocoa` 肤色、双闭顶帽发帽压力测试、四组合鞋袜特写），结果 **12/12 PASS，0 阻塞缺陷**（非阻塞记录：`shoes_oc3_jellyfish_shoes` 体型 A 蝴蝶结偏鞋带外侧、体型 B 居中，各自拼装自然）。
4. **像素化与目录一致性**：
   - 经 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-ocean --append` 使用 `farm-pixelize` 默认参数增量转换 23 张图层并导出 35 个新 WebP（23 图层 + 12 缩略图），全库共 384 个 WebP 文件。
   - 核对 `src/content/manor-owner.json` 全部 **384** 条 `manor-owner/` 资源路径均存在于 `public/`，缺失数为 `0`。
5. **3D 积木人仔与强制共面扫描**：
   - 初次扫描发现 2 处共面（`outfit_oc2_captain_suit` 领巾尾 `+z`、`headwear_oc1_shell_crown` 贝壳圆盘侧面）与 3 处新件近共面（`< 0.005`），全部修正后重跑全量扫描：
   - `node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs`：**`共面：0 处，0／3020 个组合`**。
   - 离屏多角度渲染（`0° / -40° / 40° / 155°`）目视核对体型 A、体型 B 整套穿戴及 3 款发型无帽态，均无穿模、露皮或发帽干涉。
6. **存档兼容**：本工作树当前发布周期已在 `src/platform/world-save.ts` 将 `saveBuild` 自 `2` 递增至 `3`，按「同一次发布包含多项修改时只加 1 次」保持 `saveBuild = 3`。

## 3. 本地审图证据索引（`.gitignore` 忽略，不入库）

| 文件路径 | SHA-256 |
| --- | --- |
| `assets/source/ui-reviews/manor-owner-ocean/qa/qa_sets_body_a.png` | `31ef37d1b3c3b0ab0685d063c1c8213c97d0ea11e9b98d69e94465cd1d97a9fa` |
| `assets/source/ui-reviews/manor-owner-ocean/qa/qa_sets_body_b.png` | `b512654af7cca52e2d05a8954652f4898c248aab87ac3af4f51b0dc231ddf54f` |
| `assets/source/ui-reviews/manor-owner-ocean/qa/qa_cocoa_dual_outfits.png` | `0da93e0d592ecb3c0c8d7887e982c5fcba1ca8565b3c8c7a45bca8859098664d` |
| `assets/source/ui-reviews/manor-owner-ocean/qa/qa_hair_hat_stress.png` | `fd0137aa63256e139bc341fbc0f04bb4656cb9d6ad1c6bade9627c29cba85380` |
| `assets/source/ui-reviews/manor-owner-ocean/qa/qa_feet_closeups.png` | `48efddea75d0f3bafd5f0f8f20148747dfc7ccc32b235551f05cbf609948e805` |
| `assets/source/ui-reviews/manor-owner-ocean/closeups-runtime/outfit_oc1_shell_dress.png` | `9beba66a5feb0d5421e4330dc93316d9b35b7363fb695c4cce56ab1597005221` |
| `assets/source/ui-reviews/manor-owner-ocean/closeups-runtime/outfit_oc2_captain_suit.png` | `19d3935b8a1276e2722559ed5613cba9e0cf7bcb30a9939fbfe604ae20f3e27e` |
| `assets/source/ui-reviews/manor-owner-ocean/closeups-runtime/outfit_oc3_jellyfish_dress.png` | `76aafa32d93873b24d4daf65faa0e458a9d63cb1d1060e1cedad65c53befbbcf` |
| `assets/source/ui-reviews/manor-owner-ocean/review/ocean_2d_body_a.png` | `709eca234c9414e819931ff963c0e888f491bd10d58b765d8db6d57bd854fb11` |
| `assets/source/ui-reviews/manor-owner-ocean/review/ocean_2d_body_b.png` | `31a27b4d0df1512c88ad259af568df73905043d8a585aea5ecd38576984aec32` |
| `assets/source/ui-reviews/manor-owner-ocean/review/ocean_3d_body_a.png` | `d86e2dadb998034d396267d79f46f24448ef5d7fac09dc8cf17ea6fbfd5af45d` |
| `assets/source/ui-reviews/manor-owner-ocean/review/ocean_3d_body_b.png` | `ed92d28a4ed328d8cd36ed807fec49061e5196815628693b6de765e714cee87c` |
| `assets/source/ui-reviews/manor-owner-ocean/review/ocean_3d_bare.png` | `4164b4fdc2f6e1d62978e27e9a6cacad12089968e77edc89257dc8edb166cd53` |
| `assets/source/ui-reviews/pixelize/manor-owner-append-preview.png` | `013ada09a03ad8b7cd0522dd8ff9267b2e02c63cb14ebd6e3101680f2b56bb92` |

## 4. 未验证项

以下项目用户本次未要求，均**未验证**：

- `npm run build` / `npm run build-dev` 与 TypeScript 编译检查
- `npm test` 自动化测试套件
- `npm run art:check`
- 游戏内实时 UI 界面渲染截图审查（`scripts/render-ui.mjs`）
