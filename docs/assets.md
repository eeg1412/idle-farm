# 图标资源与按需加载

[游戏式样书](game-design.md) · [界面规格](ui.md)

## 物品图标

| 版本 | 位置 | 格式与用途 |
| --- | --- | --- |
| 绘制原图 | `assets/source/items/raw/<起始ID>-<结束ID>.png` | 透明方形 PNG，按目录 ID 从左到右、从上到下排列。绘制提示词见 [prompts.md](../assets/source/items/prompts.md) |
| 裁切用图标表 | `assets/source/items/<起始ID>-<结束ID>.png` | 透明方形 PNG，固定 5 行 × 5 列，每格一件 |
| 发布图 | `public/wiki/icons/<物品ID>.webp` | 每品项一张，96×96，WebP 有损编码质量 70，Alpha 质量 100。发布站点与页面仅使用 WebP |

目录共 925 项。原 525 项保留 21 张历史图标表。各扩展新增品项采用透明网格原稿，逐项覆盖图通过 `assets/source/items/overrides.json` 登记。 第二次扩展逐格的原画、提示词、裁切坐标与图标哈希见[物品图来源登记](../assets/source/items/expansion-2026-11-28.json)。原有 12 张保留原顺序，畜牧水产 6 张按扩展式样书中对应品项的表格顺序从左到右、从上到下排列。先定稿品项和配方并通过内容校验，再根据稳定 ID 绘制。原图保存于 `assets/source/items/raw/`。仅在原图能完整隔离出 25 个主体时，把图标重新居中到规则网格。出现粘连、缺图、越过画布边缘或类别误画时，先返工并重新检查。

- 作物和养殖产出展示收获原态。牲畜条目画可交易的养殖产出，水产条目画对应渔获。木材原料条目画收获的原木。
- 中间产物展示粉、浆、切料、冻坯、面团及无装饰的开口备料容器。
- 所有商品必须是逐件包装的零售成品。名称写明袋装、瓶装、罐装、盒装、礼盒等实际包装。图标在 96×96 下仍要清楚呈现外包装和封口，内容可由透明瓶身、封闭观察窗或包装上的图样辨识。盘、碗、餐用陶盅等器皿只能作为包装内的内容或配件。裸露料理和单纯摆盘不通过审图。
- 校正后的每个图案最多占单格宽高的 64%，相邻主体之间至少保留约三分之一格的透明带。规则网格通过检查后裁成 96×96，使用最近邻缩放，保留透明背景。每个 WebP 必须对应唯一品项 ID。

```sh
python3 scripts/export-item-icons.py --source-dir assets/source/items/raw --normalize-to assets/source/items
python3 scripts/export-item-icons.py
python3 scripts/export-item-icons.py --check
```

导出使用 Python 3 与 Pillow（启用 WebP 支持）。既有 300 个图标沿用 `src/content/catalog.json` 的顺序。现行 925 项依据[扩展配方总表](expansion/05-catalog.md)。修改扩展后运行 `node scripts/validate-expansion-spec.mjs`。

发布图目录 `public/wiki/icons/` 是游戏运行时的物品图标来源，仓库、产物栏、三维产线（产物牌、矿车货物、传送带、完工飘字）、导出脚本和素材检查均引用该路径。路径中的 `wiki` 为历史名称：早期独立配方 Wiki 已删除，该目录与其中图标保留不动。

历史扩展图标表依次为 `L01-IL05`、`IL06-PL10`、`PL11-PF15`、`PF16-PD20`、`PT01-PT25`、`PT26-PT50`、`C51-P160`、`C57-I122`、`I123-P180`。各表各 25 格，具体顺序见同目录提示词和配方总表。

传统医药题材扩展使用 6 张透明主网格及修订原图，86 个逐格裁切的覆盖图进入共用物品目录。原图、绘图提示词、裁切位置和成品哈希记录于[物品图来源登记](../assets/source/items/kampo-tcm-2026-12-10.json)。

## 界面图标

建筑牌匾上的图标使用绘图技能制作。三维模型负责牌框、底板、支座与灯具，牌面图案使用绘制的透明贴图，随建筑转向。旅店的深蓝牌面使用[蓝床与金色弯月图标](../public/ui-icons/inn-sign.webp)，由 [2×2 透明原画](../assets/source/ui-icons/raw/inn-sign-moon.png) 的左上格裁切，见[绘图提示词与裁切参数](../assets/source/ui-icons/inn-sign-moon-prompt.txt)和[审图记录](art-reviews/inn-sign.md)。缺少停车场时另在屋顶上方显示 [needs-parking.webp](../public/ui-icons/needs-parking.webp)，显示尺寸随镜头缩放。

铂金币（原装饰贝）参考 `public/ui-icons/coin.webp` 的像素画风绘制 1024×1024 独立[透明 PNG](../assets/source/ui-icons/raw/platinum-coin.png)（提示词见[platinum-coin-prompt.txt](../assets/source/ui-icons/platinum-coin-prompt.txt)），按 79px 视觉直径居中对齐并经 sharp 无损导出为 96×96 [WebP](../public/ui-icons/decoration-shell.webp)。订单、建造、商业升级、室内装修与交付反馈继续共用 `decoration-shell` 键。见[图标审阅](art-reviews/2026-12-24-platinum-coin.md)（历史装饰贝版本见[旧图标审阅](art-reviews/2026-12-19-decoration-shell.md)）。

大地图「产线」按钮使用 [harbor-lines.webp](../public/ui-icons/harbor-lines.webp)，与「建造」共用 34 逻辑像素的前置图标尺寸。取[透明原画](../assets/source/ui-icons/raw/harbor-lines.png)左上格，单独导出用 `node scripts/export-harbor-icons.mjs lines`。见[绘图提示词](../assets/source/ui-icons/harbor-lines-prompt.txt)与[金色底图标对照记录](art-reviews/2026-12-19-harbor-lines.md)。

房屋三维室内场景操作与装修按钮使用 11 张 96×96 透明 WebP 图标（`public/ui-icons/house-{exit,decorate,rotate-left,rotate-right,wall-full,wall-half,wall-low,reset-view,light-on,light-off,apply-all}.webp`，质量 70，Alpha 质量 100），分别由三张 1024×1024 透明 2×2 原图 [house-icons-1.png](../assets/source/ui-icons/raw/house-icons-1.png)、[house-icons-2.png](../assets/source/ui-icons/raw/house-icons-2.png)、[house-icons-3.png](../assets/source/ui-icons/raw/house-icons-3.png) 裁切导出（第三张右下格留空不导出）。大地图点击已摆放房屋弹出的操作气泡包含编辑与移动（`public/ui-icons/harbor-house-edit.webp`）、进入室内（`public/ui-icons/harbor-house-enter.webp`）、屋顶换色（`public/ui-icons/harbor-house-roof-color.webp`）等 96×96 透明 WebP 图标（质量 70，Alpha 质量 100）：前两张由 1024×1024 透明 2×2 原图 [house-map-actions.png](../assets/source/ui-icons/raw/house-map-actions.png) 的左上格与右上格裁切导出（下排两格留空不导出），单独导出命令为 `node scripts/export-harbor-icons.mjs house-map-actions`；屋顶换色图标由 1024×1024 透明 2×2 原图 [house-roof-color.png](../assets/source/ui-icons/raw/house-roof-color.png) 的左上格裁切导出（其余三格留空不导出），单独导出命令为 `node scripts/export-harbor-icons.mjs house-roof-color`；以上均归入整组导出命令 `node scripts/export-harbor-icons.mjs house`。提示词与归一化参数分别见[室内图标提示词](../assets/source/ui-icons/house-icons-prompt.txt)、[房屋气泡图标提示词](../assets/source/ui-icons/house-map-actions-prompt.txt)与[屋顶换色图标提示词](../assets/source/ui-icons/house-roof-color-prompt.txt)，审图记录见[室内界面图标审阅](art-reviews/2026-12-21-house-interior-icons.md)、[房屋气泡图标与加载背景审阅](art-reviews/2026-12-21-house-bubble-and-loading-art.md)与[房屋屋顶换色气泡图标审阅](art-reviews/2026-12-23-house-roof-color-icon.md)。

房屋玩法入门任务使用 4 张 96×96 透明 WebP 像素风任务图标（质量 70，Alpha 质量 100）：`public/ui-icons/objectives/firstHouseBuild.webp`（左上格）、`public/ui-icons/objectives/firstHouseSurface.webp`（右上格）、`public/ui-icons/objectives/firstHouseFurnish.webp`（左下格）与 `public/ui-icons/objectives/firstHouseComplete.webp`（右下格），均由 1024×1024 原生透明 2×2 RGBA PNG 原图 [house-objectives.png](../assets/source/ui-icons/raw/house-objectives.png) 按各象限非透明包围盒（`alpha >= 16`）直接裁切并等比缩放至 84×84 内居中合成导出，不进行抠图、色键或通道改写。

麻将馆牌匾、界面图标与牌桌背景素材均由 `node scripts/export-mahjong-art.mjs` 导出：建筑牌匾图标 `public/ui-icons/mahjong-sign.webp` 为 96×96 透明 WebP，源图为原生透明 PNG `assets/source/ui-icons/raw/mahjong-sign.png`，提示词记录于 `assets/source/ui-icons/mahjong-sign-prompt.txt`；4 张麻将界面图标 `public/ui-icons/mahjong-{rules,shuffle,riichi,trophy}.webp` 为 96×96 透明 WebP，从 2×2 原生透明 PNG `assets/source/ui-icons/raw/mahjong-ui-icons.png` 裁切导出，提示词记录于 `assets/source/ui-icons/mahjong-ui-icons-prompt.txt`；大厅背景 `public/art/mahjong/parlor-bg.webp` 与牌桌台面 `public/art/mahjong/table-felt.webp` 为 1440×810 WebP（质量 78），源 PNG 保存在 `assets/source/art/mahjong/`。

双六 8 种惊喜事件图标 `public/ui-icons/boardgame-event-<名称>.webp` 为 128×128 透明 WebP，与 6 张道具图标 `boardgame-item-*` 同尺寸，用于战绩窗口的双六「道具」页。原图为 `assets/source/ui-icons/raw/boardgame-event-<名称>.png`，每张单独绘制，导出命令为 `node scripts/export-boardgame-art.mjs events`。见[规格与提示词](tasks/2026-12-28-sugoroku-event-icons.md)与[审图记录](art-reviews/2026-12-28-sugoroku-event-icons.md)。

黑白棋与抽鬼牌的 29 张图均单独绘制，导出命令为 `node scripts/export-boardgame-art.mjs reversi-old-maid`，缺少的原图列出并跳过。规格与提示词见[绘制清单](tasks/2026-12-29-reversi-old-maid-art.md)。

| 用途 | 发布图 | 尺寸 |
| --- | --- | --- |
| 大厅与按钮图标 7 张 | `public/ui-icons/boardgame-{reversi,reversi-pass,old-maid,old-maid-shuffle,old-maid-offer,old-maid-draw,old-maid-skip}.webp` | 96×96 透明 |
| 抽鬼牌牌面 14 张 | `public/art/boardgame/old-maid/card-<图案>.webp` | 256×256 透明 |
| 抽鬼牌牌背 | `public/art/boardgame/old-maid/card-back.webp` | 320×480 |
| 黑白棋棋子徽记 2 张 | `public/art/boardgame/reversi/emblem-{moon,sun}.webp` | 256×256 透明 |
| 黑白棋棋盘绒面 | `public/art/boardgame/reversi/board-felt.webp` | 1024×1024 |
| 两款的桌面与结算底图 | `public/art/boardgame/{reversi,old-maid}/{table,settlement}.webp` | 1440×810 |

大地图选中产线虚影后，底栏删除按钮使用 `public/ui-icons/harbor-delete.webp`，与取消按钮同组加载。图标为 96×96 透明红色像素垃圾桶，桶盖带提手，桶身有三道竖槽。取自透明 2×2 原图 `assets/source/ui-icons/raw/harbor-delete.png` 的左上格，提示词见 `assets/source/ui-icons/harbor-delete-prompt.txt`。单独导出用 `node scripts/export-harbor-icons.mjs delete`，随操作图标整组导出用 `node scripts/export-harbor-icons.mjs actions`。见[原图、发布图与底栏尺寸对照](art-reviews/2026-12-17-harbor-delete.md)。

城镇牌匾和菜单共用 `public/ui-icons/menu-<建筑ID>.webp`。料坊、工房和订单中心分别来自 `assets/source/ui-icons/raw/harbor-production-orders.png` 的左上、右上和左下格。单独导出这三张用 `node scripts/export-harbor-icons.mjs production-orders`。参数 `town` 导出整组城镇图标。房屋管理栋牌匾图标 `menu-house.webp` 由 1024×1024 透明原画 [menu-house.png](../assets/source/ui-icons/raw/menu-house.png) 整张缩放导出，单独导出用 `node scripts/export-harbor-icons.mjs menu-house`，见[提示词](../assets/source/ui-icons/menu-house-prompt.txt)。娱乐业管理栋牌匾使用 `entertainment-hub.webp`。替换城镇贴图时，按 Alpha ≥ 92 的首末行同步更新 `src/harbor/plaques.ts` 的可见范围。见[原画与发布图](art-reviews/2026-12-16-production-orders.md)。

导航、生产设施、任务、操作和设置各使用按用途绘制的图标。`navigation` 图集导出的庄园与经营图标（`nav-ranch`、`nav-management`）及 `nav-fields` 已从发布目录移除，源图仍在 assets/。田地卡画作物生长中的地块，畜牧卡画栏舍和其中的牲畜，鱼塘卡画对应水域中的活鱼。产物栏和仓库中的物品使用对应品项的独立图标。

右上菜单与设置页的语言入口共用地球和对话气泡图标 `public/ui-icons/menu-language.webp`。导出脚本从透明 2×2 原图的右下格裁切。[图标来源与审图记录](art-reviews/2026-12-02-language-menu-icon.md)

大地图右上菜单的存档管理入口与设置页存档管理区块共用软盘图标 `public/ui-icons/menu-save.webp`，从该图标透明 2×2 原图的右下格裁切。[图标来源与审图记录](art-reviews/2026-12-02-save-menu-icon.md)

| 版本 | 位置 |
| --- | --- |
| 透明 5×5 原图 | `assets/source/ui-icons/raw/<图组>.png` |
| 裁切底稿 | `assets/source/ui-icons/<图组>.png`，对齐透明网格或已裁出的头像 |
| 单张发布图 | `public/ui-icons/<界面图标键>.webp`，小图 96×96，仓库头像 144×144，WebP 质量 70，Alpha 质量 100 |

按 `scripts/export-ui-icons.py` 记录的图组顺序裁切。运行 `python3 scripts/export-ui-icons.py <图组>` 可从对应原图重新生成。地块图标 `plot-C02`～`plot-C50`、`plot-generic`（原 `plots-early`／`plots-late` 图组）与 `navigation` 图组的发布图已从发布目录移除，脚本不再导出，源图仍在 assets/。图组提示词与原图同层目录保留。

### 设施场景

`public/art/scene-<ID>.webp` 按原料 ID 发布的设施场景（87 种作物、32 种牲畜、33 种水产、35 种矿石）为二维时代素材，新增 C、L、F、M 品项不再交付，已有文件保留不删，`npm run art:check` 不再检查。场景原图保存在 `assets/source/art/`，小幅场景表及其提示词保存在 `assets/source/art/facility-sheets/`，裁切脚本已删除。空设施初始选择图与首页横幅按各自用途保留。收成明细中的物品图标表示实际产物。

### 三维产线素材

六类产线的三维模型由 `src/harbor/` 程序生成，不使用二维产线动画素材。作物单株与四期图集、牲畜与鱼的动画图集、饲料、棚舍、鱼塘背景、矿洞图层、工坊正视图不再交付，已有文件保留不删，不作为运行回退。畜牧牌读取配方选择图 `public/ui-icons/livestock-<ID>.webp`。其余五类牌面、矿车货物、传送带及六类完工飘字读取物品图标 `public/wiki/icons/<ID>.webp`。新增品项的三维登记见 [farm-content](../.agents/skills/farm-content/SKILL.md#三维产线登记)，运行规则见[三维产线](development.md#三维产线)。

### 牲畜与鱼的选择图

品种选择网格中，牲畜使用 `public/ui-icons/livestock-<ID>.webp`，鱼使用 `public/ui-icons/fish-<ID>.webp`，均为 96×96 透明 WebP。选择图画活体本体：牲畜为普通抬头站立的全身像，鱼为游动姿态的全身像；不带棚舍、饲料、水面或地面投影，不用蛋、奶、肉或渔获代替。仓库、收成和三维产线的产物使用对应物品图标，与选择图分开。

新增或重画时用内置 `image_gen` 独立生成透明全身 PNG，源图为 `assets/source/art/choices/<livestock|fish>-<ID>.png`：带透明通道，四角完全透明，主体不贴边。该 ID 须已在 `src/content/game-data.json` 目录中，运行 `node scripts/export-choice-icons.mjs <livestock|fish> <ID>` 导出发布图，目录外的 ID 被拒绝；导出时把源图与成品的 sha256 写入 `assets/source/art/choices/registration.json`，`npm run art:check` 校验该登记。新选择图按 [farm-art-review](../.agents/skills/farm-art-review/SKILL.md) 审图，核对与同类已有选择图画风统一、96px 可辨。与同类已有选择图保持脸型、毛色、比例统一，画风为兼顾像素边缘和形体细节的像素精灵：实际像素色块、阶梯轮廓与离散明暗，同时保留清楚的五官、羽毛分组／毛团、鳍尾和身体结构；避免细碎写实毛发、柔光或拟真体积，也不能简化成缺少特征的粗块图。不能把旧拟真图降采样或加像素化滤镜称作重绘。

既有选择图的历史来源保留在 `assets/livestock/`（`choice-registration-v7.json`、`choice-prompts-v7.md`、`icons/`）与 `assets/fish/icons/`。用户报告画风或选择图不可辨识时重新打开反馈，实际状态由[反馈清单](feedback-checklist.md)维护。画风须实际查看源图、手机实际图块尺寸和最近邻放大的像素边缘；提示词含 `pixel-art`、素材数量／哈希、像素化滤镜或检查通过都不证明风格合格。

L02 仓库牛奶使用奶桶图：规范透明 96px PNG 持久保存在 `assets/source/items/overrides/L02.png`，`assets/source/items/overrides.json` 显式映射 `{"L02":"overrides/L02.png"}`，常规图集导出后消费覆盖；原 `assets/source/items/L01-IL05.png` 图集保留历史。

### 料坊与工房

三维料坊与工房的传送带按 `src/content/workshop-visuals.json` 的 `conveyor` 参数排布进料与出料，物料与成品使用仓库同款物品图标。二维正视动画素材（[正视动画素材](art-reviews/2026-11-17-workshop-front.md)、木质机器、木板履带、烟囱与烟雾）不再交付，以下历史小节只记录来源。

### 历史素材：料坊与工房木质机器与木板履带

2026-11-16按用户要求用内置image_gen独立重画三份木质原稿，替换旧金属机身／橡胶带面，不能用滤色或程序图形代替新绘图。真实输入及提示词在 `assets/workshop/prompts-wood-v6.md`，原稿在同目录 `raw/`，裁切来源和等比尺度在 `registration-wood-v6.json`。

| 对象 | 发布资源 | 持久PNG |
| --- | --- | --- |
| 木质料坊机 | 已从发布目录移除，源图仍在 assets/（原165×632透明） | `assets/workshop/png/processing-machine-wood-v6.png` |
| 木质工房机 | 已从发布目录移除，源图仍在 assets/（原158×634透明） | `assets/workshop/png/refining-machine-wood-v6.png` |
| 无边木板履带 | 已从发布目录移除，源图仍在 assets/（原104×52不透明） | `assets/workshop/png/belt-surface-wood-v6.png` |

旧导出脚本 `export-wood-v6.mjs` 已删除；原画、PNG、`registration-wood-v6.json` 与 `workshop-visuals-wood-v6-candidate.json` 保留。

### 历史素材：料坊与工房独立烟囱与烟雾

烟囱和烟雾在木质机身之上分层，不修改wood-v6机身原画。`assets/workshop/raw/chimney-smoke-v1.png`由内置image_gen真实生成透明2×2网格，烟囱顶口与三烟团分别裁出。实际提示词、输入与裁切／开口中心登记在同目录 `prompts-chimney-smoke-v1.md`、`registration-chimney-smoke-v1.json`；旧转换脚本 `export-chimney-smoke-v1.mjs` 已删除，原画与登记保留。

原发布的 `chimney-v1.webp`、`smoke-1-v1.webp`、`smoke-2-v1.webp`、`smoke-3-v1.webp`（均为96×96透明纹理）已从发布目录移除，源图仍在 assets/，持久PNG位于 `assets/workshop/png/`。烟囱源顶口中心315,312经400²真实裁切归一到48,48，锚点为0.5,0.5；现行安装与发射点、烟团生命周期等效果参数在 `src/content/workshop-visuals.json` 的 `effects` 中登记（旧 `workshop-effects.json` 已删除）。烟团保留真实Alpha轮廓，再由显示层控制全局透明度，不能把不透明程序圆或整块灰底当烟雾素材。源／成品直接图片审阅与真实漂浮、半透明叠加、130px组合分别验收，未运行部分不得记为通过。

第 2 版效果配置复用烟囱与烟团纹理。料坊与工房齿轮 `gear-v1.webp`（96×96 透明，旋转锚点 0.5,0.5）已从发布目录移除，源图仍在 assets/；空仓图标采用 `public/ui-icons/warehouse-empty-v1.webp`（160×160 透明）。[源图、绘制提示和导出记录](art-reviews/2026-11-16-workshop-warehouse-assets.md)。

## 资源加载

### 矿业

矿业系列共 171 项（M01–M35、IM01–IM41、PM01–PM95）。各 ID 按准确名称交付新绘像素原画和 `public/wiki/icons/<ID>.webp` 的 96×96 透明图标，逐项覆盖源通过 `assets/source/items/overrides.json` 登记。原 25 格图标表保留历史顺序。首轮矿业原稿、提示词、裁切、尺寸、哈希登记及 PNG 位于 `assets/mining/`。

矿洞导航、空设施与7项经营科技图标单独真实绘制并发布透明WebP，质量70、Alpha质量100，PNG原图不进dist。`scripts/export-mining-art.mjs` 只导出矿业物品图标与界面图标。二维矿洞背景、洞口层、矿车、火花与关键帧不再交付，已有原画保留在 `assets/mining/`。三维矿洞的矿车、起吊机与矿石颜色见[三维产线](development.md#矿洞)。

- 田地、畜牧、鱼塘、矿洞、料坊、工房、仓库和图鉴列表连续滚动。列表只绘制进入视口的内容，并在其进入视口时按需请求对应图标和场景图。图片请求按资源 URL 合并并发请求，失败时保留名称及布局。物品图与界面图分别来自 `public/wiki/icons/` 和 `public/ui-icons/`。动画挂载和卸载遵循各场景的既有规则。
- Service Worker 只预缓存启动壳和必需依赖；带哈希的 `public/` 发布文件除气球木匣图 `art/estate/surprise-balloon-*` 外不进入安装清单，首次加载成功后按发布路径缓存并优先读缓存。除游戏首页外的导航走浏览器常规请求。原图不进入 `dist/`。
- 管理员立绘出现时加载所需表情与「微笑」立绘。「高兴」立绘在打开心愿物品的数量弹窗，或一键送礼计划含该管理员的心愿物品时加载。

游戏大幅场景分别保留在 `assets/source/art/*.png`，各页发布图在 `public/art/*.webp`。游戏按当前页面的可见内容请求相应横幅、场景及图标，并沿用已访问发布图片的缓存。

### 发布文件名与资源网址

- `public/` 中的源文件保持原名。生产构建把每个非固定名文件发布为 `name-<8位内容哈希>.ext`，哈希取文件内容 sha256 的前 8 位十六进制；内容不变则发布名不变，同名覆盖图片后发布名随之改变。
- 运行时的全部 `public/` 资源网址一律经 `src/view/asset-url.ts` 的 `assetUrl(path)` 生成，`path` 写 `public/` 下的源路径（接受 `art/x.webp`、`./art/x.webp`、`public/art/x.webp`）。生产构建从打包进 JS 的清单取发布名；路径不在清单中时抛错，不退回无哈希原路径。`npm run dev` 不使用清单，直接返回原路径。禁止在网址上手写 `?v=` 版本号或其他缓存标记，换图后不需要任何手动版本操作。
- 清单为 `src/content/asset-manifest.json`，由 `scripts/build-asset-manifest.mjs` 在 `vite build` 前生成，属于构建生成物，已列入 `.gitignore`，不提交。生成规则位于 `scripts/asset-manifest.mjs`。
- 固定名文件保持原名、不入清单：`index.html`、`sw.js`、`manifest.webmanifest`、`favicon.ico`、`icons/` 目录全部文件、`index.html` 的 `href`／`src` 与 `manifest.webmanifest` 的 `icons`／`screenshots`／`shortcuts` 直接引用的本地文件，以及 Cloudflare Pages 平台文件 `_headers`、`_redirects`、`_routes.json`、`404.html`。平台文件不进入 Service Worker 预缓存。
- 运行时不请求的文件不入清单，并由构建从 `dist/` 删除：`art/plot/crops/` 中已登记作物的旧整田图集（C01 未改为单株模式时除外）、`art/loading/background.webp` 与 `art/loading/managers.webp`。调整这些加载规则时同步修改 `scripts/asset-manifest.mjs`。
- 新增运行时资源时，其路径必须能由 `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()` 推导。构建逐一核对该集合与清单，缺项即构建失败。该函数从物品、作物、牲畜、鱼类、矿业、料坊与工房、管理员、开屏场景、地图建筑与地图气氛的目录及视觉登记推导路径；以下两组是写在 `canvas-ui.ts` 中的固定名单，不由数据推导，新增对应资源时必须同步改名单：
  - 管理员表情：`managerExpressions`（`smile`、`happy`、`sad`、`angry`）× `managerGenders`（`female`、`male`），对应 `art/managers/portraits/<role>/<gender>-<expression>.webp`。
  - 管理员行动图标：`managerActionIcons`（`gift`、`info`、`receive`、`switch`），对应 `art/managers/icons/<name>.webp`。
- 资源加载失败、Service Worker 缓存与更新提示规则见[性能规约 §6](performance.md#6-构建与发布scriptsbuild-offlinemjs)。

### 图标取用

| 类型 | 登记位置 | 取用方式 |
| --- | --- | --- |
| 程序绘制图标 | `src/view/drawn-icons.ts` 的 `drawnIcons` | `drawPixelIcon` 直接绘制，按底色传入 `color`。没有图片文件，`imageAssetPath()` 对这些 ID 返回 `undefined` |
| 图片图标 | `src/view/canvas-ui.ts` 的 `uiIconKeys` 与物品目录 | 普通页面用 `drawImage`，独立场景用传入的 `uiIcon(id)` |

程序绘制图标 `line-home` 为小房子图案，用于产线管理页标题栏左侧，点击打开「全部产线」弹窗，显示条件见[标题栏左侧按钮](ui/pages/fields.md#标题栏左侧按钮)。

新增或修改图标、图片引用时，提交前逐项核对：

1. 在 `drawnIcons` 中查找该 ID。已登记的用 `drawPixelIcon` 绘制，不另做同名图片。
2. 未登记的按图片处理，确认 `public/` 下的源文件存在，文件名与 ID 一致。
3. 确认该路径能由 `runtimeAssetPaths()` 推导。构建只核对该集合，其他代码中直接写出的路径不在核对范围内，正式版运行到该处才会抛错。
4. 图片尚未加载完成时可以暂不显示图标，加载完成后重绘。不得用「×」等文字或符号代替，否则开发环境中缺图与正常显示无法区分。

## 管理员场景 CG 开屏

运行素材为 `public/art/loading/scenes/{role}-{gender}.webp` 共 32 张竖版完整人物场景 CG（1024×1536）、`public/art/loading/scenes-landscape/{role}-{gender}.webp` 共 32 张横版场景 CG（2048×1152，与竖版同角色同场景）与 5 张多语言 Logo（1024×400 透明 WebP：简体中文 `public/art/loading/logo.webp`、繁体中文 `public/art/loading/logo-zh-TW.webp`、英文 `public/art/loading/logo-en-US.webp`、日文 `public/art/loading/logo-ja-JP.webp`、韩文 `public/art/loading/logo-ko-KR.webp`；其余未匹配语言默认使用英文 Logo `public/art/loading/logo-en-US.webp`）。建造、娱乐和房屋管理员的横版图由相应竖图扩画，其他横版图取自分支 `responsive-dev` 提交 dff06444，manifest 中每个场景的 `landscape` 字段登记其路径、尺寸与 faceBounds，faceBounds 状态为 `estimated`（估算值，未逐张实测）。娱乐和房屋管理员的横竖图 faceBounds 均按发布图实测，状态为 `reviewed-source`。人物与环境绘在同一张画中，按当前立绘和角色性格设计工作动作。各幅独立使用内置绘图生成，源文件位于 `assets/source/art/loading/solo/{role}/`。订单中心两张场景以及娱乐、房屋管理员的场景采用 nearest 采样，其余开屏图和 Logo 沿用 linear 采样。

每次启动等存档恢复或新档建立后，从 16 个岗位各自已选形象中均匀选一张并锁定。新档按 `managerDefaultGenders` 默认八女八男，订单中心选男性；旧档保留已有岗位选择，缺订单岗位时补男性，缺建造岗位时补女性，缺商业、房屋岗位时补男性，缺娱乐业岗位时补女性。只加载抽中角色的 CG 和 Logo，与当前可见页面资源并行：视口宽不小于高时加载横版，否则加载竖版；只有首次请求的那一张计入开屏进度与失败重试。开屏期间旋转屏幕时另行加载另一方向的同角色 CG，到达前继续显示已加载的那一张，该次加载失败不影响开屏。真实加载任务全成功且完整开屏可见至少 1000ms 后，以 300ms 淡出。失败继续原重试／查看存档问题，后台页面持续准备；开屏期间原对白与输入阻断保持。

竖版 CG 采用纵向近景构图。顶部 Logo 和底部进度控件避开脸部；横屏时 Logo 置于左上角，进度控件在底部居中、宽度不超过 520px；竖屏时 Logo 居中，宽度以全部竖版 CG 中最高的脸部上缘为限。Logo 与进度控件的位置和大小只由视口决定，与抽中的角色、显示横版还是竖版、图是否已到达无关，加载过程中不跳变；竖版图暂代横屏显示时，裁切下移使脸部位于 Logo 下方。画面边缘可裁切身体与环境。Logo 区域保留窗、天光等自然环境。`loading-layout.ts` 为运行与静态渲染共享几何，manifest 登记实际尺寸与 faceBounds。分别对照角色身份、源图、成品及四尺寸开屏画面审图，运行验收单列。[原 22 套开屏审图](art-reviews/2026-11-20-solo-manager-loading.md) · [订单男女新设计审图](art-reviews/2026-11-22-order-art-redesign-v2.md)

[人物全身立绘](Pixel-Characters-Complete-Pack/立绘/)按编号分目录保存。订单、商业、娱乐和房屋管理员分别在 `12_订单管理`、`14_商业管理`、`16_娱乐业管理` 和 `17_房屋管理`，夜班双人原稿在 [15_夜班代工机器人](Pixel-Characters-Complete-Pack/立绘/15_夜班代工机器人/robot-night-shift.png)。机器人单人高清半身图保留在 `assets/source/art/managers/robot/`。

订单两张开屏原画位于 `assets/source/art/loading/solo/orders/redesign-v2/{female,male}-scene-v3.png`，均为 1024×1536 独立完整场景，各自以对应人物全身立绘作为身份输入。茜梨在室外突风中抬手压住帽子，另一手抓住包裹的蓝签；奥林在乡路篷车旁系稳货物的防雨罩。两场景分别呈现茜梨护好货物的细心和奥林守住交付承诺的耐心。`src/content/loading-scenes.json` 分别登记发布图 `art/loading/scenes/orders-female.webp` 和 `art/loading/scenes/orders-male.webp`，faceBounds 按各自新原画登记。

茜梨以 `docs/Pixel-Characters-Complete-Pack/立绘/12_订单管理/订单管理_女_{微笑,高兴,生气,不高兴}.png` 四张全身原图导出胸像。角色页和管理员列表按岗位、性别与表情读取 `public/art/managers/portraits/orders/{gender}-{expression}.webp`；窗口背景为 `public/art/managers/backgrounds/orders.webp`。[茜梨原画及导出记录](../assets/source/art/managers/orders/anime/female-source.md)

奥林的微笑、高兴、生气和失落全身原画位于 `docs/Pixel-Characters-Complete-Pack/立绘/12_订单管理/订单管理_男_{微笑,高兴,生气,不高兴}.png`。四表情共用裁切范围，以 nearest 缩至 500×283，顶部透明留 6 像素，发布为 500×289 胸像。`assets/source/art/managers/orders/anchors.json` 的 male 字段与 `src/content/manager-portraits.json` 的 orders.male 保持同一登记。四张全身原图、两张 CG 的提示词、真实生成来源、裁切参数及发布图对应记录在 [source-manifest.json](../assets/source/art/managers/orders/redesign-v2/source-manifest.json)，专用导出入口为 `scripts/export-order-redesign-v2.mjs`。

娱乐（岗位 ID `entertainment`）与房屋（`house`）管理员的素材由 `node scripts/export-entertainment-house-art.mjs` 导出，参数 `--portraits`、`--mahjong`、`--backgrounds` 单独导出一类。

- 胸像取全身原图顶部 566 行，四表情共用左右边界，以 nearest 缩小一半，顶部透明留 6 像素，发布为高 289 的 WebP（质量 88，Alpha 质量 100）。不高兴对应 `sad`。脚本同时更新 `src/content/manager-portraits.json` 中这两个岗位的尺寸与锚点。
- 麻将全身图取高兴原图，按可见边界裁切后缩至高 760，发布到 `public/art/mahjong/full-portraits/<岗位>/<性别>-happy.webp`。
- 开屏原画位于 `assets/source/art/loading/solo/{entertainment,house}/`，见[审图记录](art-reviews/house-entertainment-loading.md)。
- 两页横幅背景各 6 张，提示词、参考图与保存路径见[横幅背景提示词](../assets/source/art/managers/entertainment-house-prompts.md)。原图放入 `assets/source/art/managers/backgrounds/<岗位>.png` 与 `assets/source/art/scene-variants/managers/backgrounds/<岗位>-<变体>.png` 后，用 `--backgrounds` 导出 960×320 WebP（质量 84），缺少的原图跳过并列出。
- 菜单「娱乐」与娱乐业管理栋牌匾使用 `entertainment-hub`。
- 房屋页卡片使用四种房屋图标 `public/ui-icons/house-type-{studio-cabin,villa,villa-luxury,villa-palace}.webp`（96×96，质量 70，Alpha 质量 100）。原画位于 `assets/source/ui-icons/raw/` 同名 PNG，提示词见[四种房屋图标提示词](../assets/source/ui-icons/entertainment-house-icons-prompts.md)，导出用 `node scripts/export-harbor-icons.mjs entertainment-house`，房型与图标的对应登记在 `src/view/housing-page.ts` 的 `houseKindIcons`。

旧群像与背景两层仅作历史留存，运行开屏不以它们回退。独立场景 CG 须保留真实背景、角色身份参考与场景登记，禁止程序拼立绘或用纯色背景替代。

### 空庄园图

画面为居中构图的丰收果篮与田园场景，没有人物，用于启动时尚未确定角色的等待图、画布丢失时的遮挡图，以及[状态页](tasks/2026-12-28-cloud-save.md#状态页)的背景。规则见[画布遮挡图与启动等待图](tasks/2026-12-28-canvas-cover.md)。

| 方向 | 源图 | 发布图 | 尺寸 | 取景 |
| --- | --- | --- | --- | --- |
| 竖版 | `assets/source/art/loading/empty/portrait.png` | `public/art/loading/empty/portrait.webp` | 1024×1536 | 铺满裁切，水平 50%、垂直 50% |
| 横版 | `assets/source/art/loading/empty/landscape.png` | `public/art/loading/empty/landscape.webp` | 1672×941 | 铺满裁切，水平 50%、垂直 50% |

源图由用户提供。发布图由 `sharp` 按 WebP 质量 70、effort 6 转换，尺寸不变，采样为 linear。路径、尺寸与取景只登记在 `src/platform/canvas-cover.ts` 的 `coverArt`，铺满位置由 `loading-layout.ts` 的 `coverBox` 计算，开屏与遮挡共用。

### 房屋室内进入加载背景

进入四款房屋（`studioCabin`、`villa`、`villaLuxury`、`villaPalace`）三维室内场景时的加载画面使用 8 张独立场景插画，按视口方向区分竖版与横版：

| 房屋 ID | 方向 | 源图 PNG（原生分辨率） | 发布图 WebP（质量 82） | 发布尺寸 |
| --- | --- | --- | --- | --- |
| `studioCabin` | 竖版 | `assets/source/art/loading/houses/studioCabin-portrait.png`（832×1248） | `public/art/loading/houses/studioCabin-portrait.webp` | 1024×1536 |
| `studioCabin` | 横版 | `assets/source/art/loading/houses/studioCabin-landscape.png`（1344×756） | `public/art/loading/houses/studioCabin-landscape.webp` | 2048×1152 |
| `villa` | 竖版 | `assets/source/art/loading/houses/villa-portrait.png`（832×1248） | `public/art/loading/houses/villa-portrait.webp` | 1024×1536 |
| `villa` | 横版 | `assets/source/art/loading/houses/villa-landscape.png`（1344×756） | `public/art/loading/houses/villa-landscape.webp` | 2048×1152 |
| `villaLuxury` | 竖版 | `assets/source/art/loading/houses/villaLuxury-portrait.png`（832×1248） | `public/art/loading/houses/villaLuxury-portrait.webp` | 1024×1536 |
| `villaLuxury` | 横版 | `assets/source/art/loading/houses/villaLuxury-landscape.png`（1344×756） | `public/art/loading/houses/villaLuxury-landscape.webp` | 2048×1152 |
| `villaPalace` | 竖版 | `assets/source/art/loading/houses/villaPalace-portrait.png`（832×1248） | `public/art/loading/houses/villaPalace-portrait.webp` | 1024×1536 |
| `villaPalace` | 横版 | `assets/source/art/loading/houses/villaPalace-landscape.png`（1344×756） | `public/art/loading/houses/villaPalace-landscape.webp` | 2048×1152 |

发布尺寸与管理员场景开屏一致（竖版 1024×1536、横版 2048×1152，源图纵横比严格为 2:3 与 16:9，缩放无裁切损失）。审图与哈希登记见[房屋气泡图标与加载背景审阅](art-reviews/2026-12-21-house-bubble-and-loading-art.md)与[独栋单间进入加载背景审阅](art-reviews/2026-12-24-studio-cabin-loading-art.md)。

### 电视插图

房屋室内电视的画面为 `public/art/tv/<节目>-<1|2>.webp`，6 套节目各 2 张，`1024×384` 不透明 WebP（质量 92）；源图为 `assets/source/art/tv/` 同名无损 WebP。提示词见[电视插图](tasks/2026-12-27-living-kitchen-use.md#电视插图)，节目登记在 `src/harbor/interior/tv-programs.ts`。

### 二维地图素材（已停用）

二维庄园地图的素材为二维时代素材，三维海港不绘制，已停用：底图 `public/art/estate/background.webp`、`background-top.webp`、`background-bottom.webp`、木牌 `sign.webp`、气氛层 `public/art/estate/atmosphere/`（暖阳与飞鸟）已停用，文件保留；草树与行脚商摊车、小旗、挂灯的发布文件已移除。原画、提示词与生成记录保留在 `assets/source/art/estate-atmosphere/`、`estate-foliage/`、`estate-merchant-cart/`、`estate-merchant-states/`，历史审图见 [地图气氛](art-reviews/2026-11-19-approved-art-atmosphere.md)、[草树](art-reviews/2026-11-19-map-foliage.md)、[行脚商摊车](art-reviews/2026-11-19-estate-merchant-cart.md) 与[开闭状态](art-reviews/2026-11-19-merchant-states.md)。

`public/art/estate/surprise-balloon-{red,gold,blue}.webp` 为现行气球木匣图，仍在使用。

### 网页图标与PWA图标

图标主体由内置绘图工具绘制为透明前景，原图与完整提示词保存在 `assets/source/art/pwa-icon-v3/`。庄园徽记采用砖红屋顶、奶油白墙、明亮窗户、金黄麦穗及底部绿叶，无文字，按32／48像素辨识设计。

`scripts/export-pwa-icons-v3.mjs` 将同一透明主体等比居中，程序合成纯色背景，导出 `public/icons/manor-v3-*` 的32／48／180／192／512 PNG及maskable512，并将32／48封装为 `public/favicon.ico`。背景色由 `assets/source/art/pwa-icon-v3/export-config.json` 的 `backgroundColor` 设置，默认橙色 `#F28C28`；更换配置后重新导出即可换色，原稿保持透明。正式PNG满幅不透明，maskable关键内容位于中央80%直径安全圆内。HTML和manifest使用v3图标引用，应用身份、启动地址和页面主题设定保持原值。

静态审图报告与来源、尺寸、变换和哈希登记保留在仓库，证据图片仅在 `assets/source/art/pwa-icon-v3/reviews/` 本地保存并忽略；图像静态审阅不代表实际安装图标刷新已经验证。

manifest仍为放置庄园，id=idle-manor、start_url=./#/farm、scope=./、standalone及主题不改，不重新建立应用身份。新图地址让浏览器识别图标变更；已安装图标的最终替换仍受浏览器及系统策略影响，可能需要用户在系统提供的更新入口确认，不能由游戏UI保证立即变更。manifest、ICO与`icons/`下PNG为固定名文件，不加内容哈希，由生产Service Worker安装清单预缓存，不另建缓存体系；用户授权的新版本提示在游戏UI中处理，安装提示不在本轮范围。
