# 庄园主可爱动物主题（兔子、绵羊、猫猫、狗狗、仓鼠）全套 2D/3D 配件审图报告（2026-12-29）

> **证据图仅本地保存**：本次审图生成的 58 张 `832×1248` 源图（含 51 张原生透明生图 + 7 张无损拆层后层）、逐项单图复核放大图、5 张拼装与压力测试对照表及 1 张像素化导出对照图均保存于 `.gitignore` 忽略目录 `assets/source/ui-reviews/`，不提交至仓库。新环境需要复现证据图时，可基于对应原图运行 `.agents/skills/idle-farm-manor-owner-parts/scripts/verify_and_composite.mjs` 与 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-animals --append` 重新生成并核对 sha256。

## 1. 本次交付范围

为玩家庄园主造型设定新增 **25 项 2D/3D 模块化配件**（5 种动物 × 面部／发型／头饰／服装／鞋子；共 58 张 `832×1248` 原生透明源图、83 个新增运行期 WebP 文件，其中 58 个图层 + 25 张 `128×128` 缩略图）：

| 类别 | ID | 风格与配色要点 | 层数 / 闭顶帽 | 2D 审图结论 |
| --- | --- | --- | --- | --- |
| 面部 | `eyes_a1_rabbit` | 兔子：草莓粉红宝石柔萌大眼（`smile / happy / unhappy / angry`，高兴带轻淡珊瑚斜线腮红） | 4 表情共用 | 通过 |
| 面部 | `eyes_a2_sheep` | 绵羊：暖蜂蜜金慵懒温柔微垂杏眼（4 表情，高兴带轻淡珊瑚斜线腮红） | 4 表情共用 | 通过 |
| 面部 | `eyes_a3_cat` | 猫猫：翠绿金柠微挑竖瞳猫眼＋`:3` 猫嘴（无胡须，4 表情，高兴带张口猫嘴与轻淡珊瑚斜线腮红） | 4 表情共用 | 通过 |
| 面部 | `eyes_a4_dog` | 狗狗：清爽哈士奇钴蓝至天青蓝元气少年眼（无雀斑，4 表情，高兴带轻淡珊瑚斜线腮红） | 4 表情共用 | 通过 |
| 面部 | `eyes_a5_hamster` | 仓鼠：乌亮黑糖大圆豆眼（4 表情，高兴带轻淡珊瑚斜线腮红） | 4 表情共用 | 通过 |
| 发型 | `hair_a1_rabbit_twintails` | 兔子：奶油浅粉垂耳感双低长马尾＋粉色细丝带结 | 前层 + `_back` | 通过 |
| 发型 | `hair_a2_sheep_curls` | 绵羊：米白奶油羊毛蓬松耳下小卷短中发 | 单层 | 通过 |
| 发型 | `hair_a3_cat_flick` | 猫猫：奶茶浅棕灵动外翘猫尾中短发 | 单层 | 通过 |
| 发型 | `hair_a4_dog_waves` | 狗狗：暖焦糖棕耳侧蓬松垂耳感柔顺波浪短发 | 单层 | 通过 |
| 发型 | `hair_a5_hamster_bob` | 仓鼠：蜂蜜浅金圆润内扣苹果短发 | 单层 | 通过 |
| 头饰 | `headwear_a1_rabbit_ears` | 兔子：奶油白蕾丝发箍＋折垂毛绒兔耳＋粉蝴蝶结与迷你胡萝卜 | 单层 / 开放式 | 通过 |
| 头饰 | `headwear_a2_sheep_bonnet` | 绵羊：米白蓬松卷毛羊羔绒包头软帽＋焦糖螺旋羊角与垂耳＋奶油结 | 单层 / 闭顶帽 (`closedCrown: true`) | 通过 |
| 头饰 | `headwear_a3_cat_ears` | 猫猫：细窄深棕发箍＋奶白焦糖毛绒猫尖耳＋酒红蝴蝶结金铃铛 | 单层 / 开放式 | 通过 |
| 头饰 | `headwear_a4_puppy_beret` | 狗狗：暖焦糖毛呢贝雷帽＋深栗棕垂耳＋奶油骨头徽章 | 单层 / 闭顶帽 (`closedCrown: true`) | 通过 |
| 头饰 | `headwear_a5_hamster_hat` | 仓鼠：蜂蜜浅棕奶油拼色圆耳毛绒小圆帽＋小仓鼠脸与向日葵徽章 | 单层 / 闭顶帽 (`closedCrown: true`) | 通过 |
| 服装 | `outfit_a1_rabbit_dress` | 兔子：奶油泡泡袖衬衫＋浅粉背带蓬蓬裙＋肩后垂落兔耳帽兜＋胡萝卜口袋与毛球裙边 | `body_a/b` 前层 + `_back` | 通过 |
| 服装 | `outfit_a2_sheep_cape` | 绵羊：米白卷毛羊羔绒短斗篷（木扣＋金铃）＋暖杏短袖＋层叠云朵百褶裙 | `body_a/b` 前层 + `_back` | 通过 |
| 服装 | `outfit_a3_cat_sailor` | 猫猫：奶黑水手领短袖卫衣（肩后垂落猫耳帽兜＋猫爪领结金铃）＋焦糖奶黑格纹百褶短裙 | `body_a/b` 前层 + `_back` | 通过 |
| 服装 | `outfit_a4_dog_overalls` | 狗狗：奶油短袖衬衫＋草绿领结＋焦糖格纹翻边背带短裤（狗爪骨头口袋） | `body_a/b` 单层 | 通过 |
| 服装 | `outfit_a5_hamster_romper` | 仓鼠：米黄条纹短袖 T 恤＋蜂蜜棕灯笼短裤背带装＋向日葵瓜子口袋与毛绒小尾球 | `body_a` 单层、`body_b` 前层 + `_back` | 通过 |
| 鞋子 | `shoes_a1_rabbit_mary_janes` | 兔子：浅粉圆头玛丽珍鞋＋奶油毛球与金兔耳扣＋白蕾丝短袜 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_a2_sheep_boots` | 绵羊：暖焦糖麂皮短靴＋厚实米白卷毛羊羔绒靴口与奶油绳结 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_a3_cat_shoes` | 猫猫：深炭黑绒面踝带短鞋＋浅粉猫爪肉垫与金铃＋细条纹短袜 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_a4_dog_sneakers` | 狗狗：奶油焦糖拼色低帮帆布鞋＋奶油小骨头贴布＋滚边白短袜 | `body_a/b`（`overOutfit: false`） | 通过 |
| 鞋子 | `shoes_a5_hamster_slippers` | 仓鼠：蜂蜜暖棕圆滚毛绒仓鼠脸懒人鞋＋米黄罗纹短袜 | `body_a/b`（`overOutfit: false`） | 通过 |

## 2. 技术指标与合规核验

- **Gemini 生图铁律**：51 张生图原图均由 Nano Banana 直接输出原生 `832×1248 RGBA` 透明 PNG（全部 57 张源图经 `auditPng` 检测通过率 57/57，透明背景占比 `92.7%–99.8%`），全流程零抠图、零色键、零反算 Alpha。
- **无损双层拆分与手臂遮罩**：3 款蓬蓬裙／格裙（`outfit_a1_rabbit_dress`、`outfit_a2_sheep_cape`、`outfit_a3_cat_sailor`）按整图生成后由 `split_outfit_layers.mjs` 做 3px 防缝重叠无损拆层，在浅肤色 `porcelain` 与深肤色 `cocoa` 双体型下均确认近景右臂自然叠于裙摆前方、零白边光晕与缺肉。
- **独立 2D 视觉 QA 复核**：由独立只读视觉审图子代理逐张复核全部 5 张拼装与压力对照表（双体型五套拼装、20 档表情特写、5 新发型 × 猎鹿帽／渔夫帽＋3 新闭顶帽 × 刺猬头／卷发压力测试、深肤色双层遮挡），结果 **25/25 项全部通过（缺陷 0 项）**。
- **像素化与导出**：通过 `node scripts/export-manor-owner.mjs --src assets/source/ui-reviews/manor-owner-animals --append`（同步补齐增量模式下眼睛缩略图的 `body_b_porcelain` 脸底叠加支持）导出全部 83 个新增 WebP 文件，并核验 `src/content/manor-owner.json` 全部 312 条运行期资源路径在 `public/` 存在（缺失 0 项）。
- **3D 积木同步与强制共面扫描**：
  - 已同步更新 `src/harbor/figures/parts.ts`（`FaceOptions.animalStyle` 极简积木印刷扩展，未传时对 30 位管理员及原 10 款面部零变更）及 `src/harbor/figures/manor-owner/{palette.ts,face.ts,hair.ts,headwear.ts,outfit.ts,shoes.ts}` 全部 25 项 ID。
  - 运行 `node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs` 全范围扫描结果：**`共面：0 处，0／1952 个组合`**（已通过）。
- **存档兼容**：因新增 25 项可写入 `manorProfile.appearance` 的目录 ID，旧档无需转换，已将 `src/platform/world-save.ts` 的 `saveBuild` 从 `1` 递增为 `2`。

## 3. 过程修订记录

- `headwear_a1_rabbit_ears` 初版直立兔耳顶缘位于 `y = 106`（超出 `safe_crop` 上沿 `y = 165`）；重绘为折垂安全高度版（`bbox y = 190..313`），避免裁切。
- `outfit_a3_cat_sailor` 初版 Body A 裙摆左下缘存在手型缺口；补绘完整连续裙摆版后同步完成双层拆层与复核。
- 用户反馈 `outfit_a3_cat_sailor` 左袖口阴影内壁误留在前层遮挡手臂：已使用 `split_outfit_layers.mjs` 的 `backPolys` 将 `outfit_a3_cat_sailor`（Body A/B）与一并排查发现的 `outfit_a2_sheep_cape`（Body A/B）左袖口背面阴影内衬均划归 `_back` 后层，使近景手臂自然从袖口内部穿出，并重新像素化导出运行期 WebP。
- 全面渲染排查 5 套服装（A/B 双体型领口、肩部、袖口、腰线）、5 款头饰 × 全仓 20 款发型（100 组合）＋ 3 款旧闭顶帽回归，以及 5 款新面部 × 4 档肤色：
  - **闭顶帽压发误裁修复**：`src/view/manor-owner-2d.ts` 与 `.agents/skills/idle-farm-manor-owner-parts/scripts/verify_and_composite.mjs` 的 `measureHatColumnBounds` / `tuckHairUnderClosedHat` 原先取整列最底像素 `yBotByCol`，导致护颊／垂耳型闭顶帽（`headwear_a2_sheep_bonnet`、`headwear_a4_puppy_beret`、`headwear_a5_hamster_hat`）跨越面部开口误擦额前刘海（出现方形缺块或鬓角缺口）。现改为逐列仅追踪帽冠连续段 `yCrownBotByCol`（透明开口 `> 9px` 即停止，不跨越面部开口），经全 20 款发型 × 5 款新头饰及经典闭顶帽回归验证，零刘海缺块、零发尖穿模。
  - **5 款新动物面部（20 张表情图）全量 Nano Banana 原生重绘与逐张单图终检**：放弃全部脚本微调方案，严格遵守 Gemini 生图铁律，串行调用 Nano Banana 直接输出全部 20 张 `832×1248` 原生 RGBA 透明 PNG（透明背景占比 `99.62%–99.90%`，零抠图、零脚本后处理）：`smile`／`unhappy`／`angry` 脸颊保持完全透明，`happy` 仅绘轻淡半透明暖珊瑚粉斜线腮红（与原版官方 `eyes_f5_amethyst_happy` 同规格）。按用户二次审图意见，已将 `eyes_a4_dog`（4 表情）去除雀斑重绘为清爽哈士奇钴蓝至天青蓝元气犬系脸，并将 `eyes_a3_cat`（4 表情）彻底去除脸颊胡须、保留 `:3` 猫嘴，同步更新 3D 人仔面部并通过强制共面扫描（`0／1952`）。全部 20 张在生成后与导出 `public/` 成品后均逐张单独输出 4× 放大图并在 `peach`／`cocoa` 双肤色下目检通过，导出 WebP 外框全部紧凑收敛于面部区域（`x: 193..290, y: 117..200`）。
  - **三件 Body B 服装领口与袖口专项修复（逐张 5× 单图放大核验）**：
    - `outfit_a4_dog_overalls`（Body B）：清除领口 V 形开口内遮挡颈部的不透明灰色后领壁，使脖子自然连续衔接领口（与 Body A 对齐），彻底消除头部悬空观感。
    - `outfit_a5_hamster_romper`（Body B）：将原先盖在左臂前方的袖口内壁椭圆形拆至 `outfit_a5_hamster_romper_back.png` 并登记 `body_b_back`，使左臂自然从袖口穿出。
    - `outfit_a3_cat_sailor`（Body B）：补齐 `outfit_a3_cat_sailor_back.png` 左臂后方约 6px 的袖口暗色内衬缺口，曲线连续过渡至手臂后方。
- 用户反馈部分服装的袖口与领口未对齐体型，逐套放大复核后修正源图并重新导出：
  - `outfit_a4_dog_overalls`（Body B）：前次清除后领壁时误删左领口描边，并留下领尖缺口与右侧浅色竖条；取 Body A 同位置领口像素补回。
  - `outfit_a1_rabbit_dress`（Body B）：近侧袖口内衬未接到手臂，右侧有残线；内衬移至 `_back` 并延伸到手臂后方，清除残线。
  - `outfit_a5_hamster_romper`（Body A）：近侧袖口内衬遮挡手臂轮廓线；清除重叠像素。
  - `outfit_a1`～`outfit_a4`（Body A/B）：补实脖子与领口交界处 1px 半透明细缝。
  - 修正前源图备份于本地目录 `assets/source/ui-reviews/manor-owner-animals/raw_cuff_neck_backup/`。同次导出写入了 17:01–17:17 更新、尚未导出的 6 张表情源图（5 款微笑与兔子高兴）及 5 张眼睛缩略图。

## 4. 本地证据图清单（仅本地保存）

| 证据图本地路径 | 字节数 | SHA-256 | 用途 |
| --- | ---: | --- | --- |
| `assets/source/ui-reviews/manor-owner-animals/qa/qa_sets_body_a.png` | 812,699 | `6b7a26bdaacfb6c0d1037352c7ad870740fb031995035375f55bfeef44932eb0` | Body A 五套完整动物装扮拼装对照 |
| `assets/source/ui-reviews/manor-owner-animals/qa/qa_sets_body_b.png` | 773,024 | `474ab405de94616501ead217c9e5678ab0f08091c6dd6f908b3d0eb86afbb516` | Body B 五套完整动物装扮拼装对照 |
| `assets/source/ui-reviews/manor-owner-animals/qa/qa_expressions_20.png` | 425,787 | `c853dd473a01a83e241c60d7934cf7a29849ec2a02850f8f63db8335cc8f6c20` | 5 款动物面部 × 4 档表情特写对照 |
| `assets/source/ui-reviews/manor-owner-animals/qa/qa_hair_hat_stress.png` | 634,768 | `184027342a462c02d1706deaa110fb4da8ba7db176bd67de743fadbc0d8dcd44` | 5 款新发型与 3 款新闭顶帽压力测试 |
| `assets/source/ui-reviews/manor-owner-animals/qa/qa_cocoa_dual_outfits.png` | 375,987 | `c7038db2e5c5817c04fba95580d963332b5b61b3271d7b0e8b38c0a9c07697cb` | 深肤色 `cocoa` 双层裙装 A/B 手臂遮挡验收 |
| `assets/source/ui-reviews/pixelize/manor-owner-append-preview.png` | 824,369 | `9be49be6e7bf7a5e077181571fdc4a3f4f481887c4e1e4506775246aa0d11e4f` | 像素化 WebP 完整拼装与 25 张缩略图审阅 |

## 5. 未验证项说明

本次用户未要求执行以下验证项目，按项目规约均未运行，标注为 **未验证**：
- `npm run build` / `npm run build-dev` 与 TypeScript 编译检查（未验证）
- 单元测试（`npm test`）与 `npm run art:check`（未验证）
- 3D 离屏多角度抽帧审图（`render-manor-owner-3d.mjs`）（未验证）
- 实机界面渲染看图（`scripts/render-ui.mjs`）（未验证）
