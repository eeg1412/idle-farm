---
name: farm-content
description: 新增或修改《放置农场》的作物、牲畜、鱼类、矿物、中间产物、商品，或调整配方、研发前置、目录式样时使用。给出新增品项的端到端工作流（式样→生成→图标与三维产线登记→审图→接入），并检查材料来源、研发依赖和所有权。
---

# 目录内容与新增品项

路径均以仓库根目录为准。先读 `AGENTS.md`；改数值前读 `docs/economy-guidelines.md`（至少 E-04–E-06、E-12–E-14、E-25、E-26、E-28–E-31）。冲突时以 `AGENTS.md` 和正式式样为准，并在差异说明中列出。

## 选择工作流

| 要新增的品项 | 类别 ID | 工作流 | 美术与三维交付 |
| --- | --- | --- | --- |
| 作物 | `C` | [new-crop.md](references/new-crop.md) | 物品图标 + [三维产线登记](#三维产线登记)；新增树类或花类配方同批交付对应的单株树木或花坛装饰 → farm-art-review |
| 牲畜（含其仓库产物） | `L` | [new-livestock.md](references/new-livestock.md) | 产物图标 + 活体选择图 + 三维产线登记 → farm-art-review |
| 鱼类（渔获与鱼同名） | `F` | [new-fish.md](references/new-fish.md) | 渔获图标 + 活鱼选择图 + 三维产线登记 → farm-art-review |
| 矿物原料 | `M` | 本页冻结规则与[矿业任务卡](../../../docs/tasks/2026-11-17-mining.md) | 物品图标 + 三维产线登记 → farm-art-review |
| 中间产物 | `I` 农业／`IL` 畜牧／`IF` 水产 | [new-intermediate.md](references/new-intermediate.md) | 物品图标（`docs/assets.md`）→ farm-art-review |
| 商品 | `P`／`PL`／`PF`／`PD`／`PT`／`PM` | [new-product.md](references/new-product.md) | 零售包装物品图标（`docs/assets.md`）→ farm-art-review |

一次新增多类（如新鱼 + 鱼汁 + 鱼汁商品）时按依赖顺序串联：原料 → 中间产物 → 商品。式样与生成只开一次，由同一个目录所有者一次写完全部行再生成。

已有 ID 的生产投入、来源与等级以固定 1.14 结构快照校验；研发前置不受快照锁定，按下文分层规则以 06 研发表为准。新增配方会累加投入 U 并可能改变已发布品项的批量、含料工时、售价与研发金币。记录受影响范围和再生成后的验证结果。

## 冻结规则（各工作流共用）

1. **编号**。取同类下一个 ID（如 C88、L33、F34、M36、I128、IL11、IF11、P181）。既有 ID 保持原序，快照内配方不能改用新增品项。同步 `scripts/catalog-rules.mjs` 的 `kindCounts`。
2. **生成**。写式样、计数和商品等级后运行 `npm run content:generate`，产出 `src/content/game-data.json` 与 `src/content/task-coin-caps.json`。运行目录与奖金上限由生成器填写，然后交接图标导出与三维产线登记。
3. **基础周期**。所有品项填 `s`（1–43,200 整秒）。原料实际周期等于 s，按 (1+s/3) 金/秒估算同期位置。配方用 s 作下界，生成器按供料、直接上游周期和同窗要求解最小整秒。43,200 秒仍不满足的品项须调整输入方案。新增品项均须通过[跨品类周期差校验](../../../docs/expansion/07-balance-validation.md#新增品项周期差)。
4. **批量和价格**。全目录先累计消耗，再统一计算 `Q=1+isqrt(floor(U/2))`、含料工时和售价。预先看新增配方是否跨过 `2k²` 用量档，跨档后检查上游批量、直接与间接下游及研究和任务上限。
5. **研发**。每个新 ID 在 06 有一行，前置按下文「声明研发前置」分层填写。生成器强制校验分层前置。研发只收金币，不消耗材料；金币由生成器按含料工时计算，至少覆盖具备配方的前置报价。
6. **美术与三维**。每个新 ID 交付物品图标 `public/wiki/icons/<ID>.webp`；牲畜与鱼另交独立透明选择图；C／L／F／M 交付[三维产线登记](#三维产线登记)。不再交付二维产线动画素材（作物单株、牲畜与鱼的动画图集、饲料、棚舍、鱼塘背景、矿洞图层、工坊正视图）与 `public/art/scene-<ID>.webp`，已有文件保留。三维产线缺登记时报错，禁止新增通用造型、灰色或其他品种模型的回退。`public/` 下的文件保持原名交付，生产构建自动发布为带内容哈希的文件名；运行时经 `assetUrl()` 取址，不手写 `?v=` 或其他缓存标记。新资源路径必须能由 `canvas-ui.ts` 的 `runtimeAssetPaths()` 从目录与视觉登记推导，否则构建失败，见 [发布文件名与资源网址](../../../docs/assets.md#发布文件名与资源网址)。
7. **版本**。PM 按 E-29 判断发布数值变更，07 记录新 ID 与受影响范围。
8. **验证授权**。生成和导出按任务卡授权执行。测试（含 `tests/harbor-catalog.test.js`）、预览、`npm run art:check` 和编译只在用户提到时执行，未提到时不执行也不询问；用户提到编译时由 PM 执行。提交和推送分别遵守本任务的明确授权。

## 式样行的写法

- 05 物品表用 `| ID | 名称 | 基础周期下界秒 | 每批投入 |`，投入为 `N×ID + N×ID` 或原料的 `—`。每项追加在对应类别末尾。
- L/F 在 02 养殖表加 `| ID | 对象 | 产物 |`，产物名称与 05 一致。02 的专用加工、03、04、08 为说明表，按需要同步。
- 06 研发表用 `| ID | 名称 | 前置研发或初始品项 |`，名称与 05 一致，多 ID 用 `、` 分隔。依赖整体须可从初始已解锁的 C01、I01 到达且无环。
- 08 的商品等级表在各类连续追加，沿用品类允许的等级档。08 的图标格序与首发 `docs/game-design.md` §4/§5.2 历史表保持原样。
- 更新扩展 README、01、07、08 的相关计数，07 记录新增 ID 与实际派生变化。PM 或其文件所有者同步经济准则、素材文档等引用计数。

## 声明研发前置

- **原料（C／L／F／M）**：前置为同类上一项原料。作物按食用、纺织染料、药草、酿造、树木分组成链，各组首项接 C01，新增作物接所属组的末项；L01、F01 接 C01，M01 接 L01；新增 L／F／M 接同类上一项。
- **中间产物（I／IL／IF／IM）与商品**：前置等于该品项 05 配方的全部投入 ID，顺序与配方一致。

研发金币由生成器按 [07 §7.4](../../../docs/expansion/07-balance-validation.md#74-研发生成规则) 与 [§7.11](../../../docs/expansion/07-balance-validation.md#711-研发分层与只收金币v14) 统一计算：以该节点前置作为名义材料清单求总价与名义材料现值，研发金币 = 总价 − 名义材料现值；名义材料不向玩家收取，也不写入运行目录。运行目录 `research[id]` 只含 `coins` 与 `requires`。

## 物品图标与选择图（新 ID 通用）

执行者是 Gemini 时，图标与选择图一律用 nano banana 输出原生透明通道，禁止抠图，见 [Gemini 生图](../../../docs/development.md#gemini-生图)。

- 物品图标：96×96 透明 `assets/source/items/overrides/<ID>.png`，在 `assets/source/items/overrides.json` 登记；不改 08「图标格序」。先生成 `game-data.json`，再运行图标导出器（它从 game-data 找追加 ID），产出 `public/wiki/icons/<ID>.webp`。该图同时用于仓库、产物栏、三维收集箱、矿车货物、料坊与工房传送带、完工飘字和产线管理页的紧凑卡与瓷砖。
- 选择图（仅 L／F）：用 `image_gen` 独立生成牲畜普通抬头站立、鱼游动姿态的透明全身 PNG，存为 `assets/source/art/choices/<livestock|fish>-<ID>.png`，运行 `node scripts/export-choice-icons.mjs <livestock|fish> <ID>` 导出 `public/ui-icons/<livestock|fish>-<ID>.webp`（96×96 透明），登记写入 `assets/source/art/choices/registration.json`。源图带透明通道、四角完全透明、主体不贴边；该 ID 须先由第 2 步写入 `game-data.json`，否则导出脚本拒绝。导出时源图与成品的 sha256 写入登记，`npm run art:check` 校验该登记。选择图用于品种选择网格，与同类已有选择图保持脸型、毛色、比例统一。细则见 [new-livestock.md](references/new-livestock.md) 与 [new-fish.md](references/new-fish.md)。

## 三维产线登记

大地图产线与产线管理页的完整卡、批量选择和详情共用 `src/harbor/` 的三维模型，按目录 ID 读取下列登记生成。运行规则（作物四期、牲畜数量与固定体型、鱼塘、矿车行程）见[三维产线](../../../docs/development.md#三维产线)。

| 类别 | 必交项 | 位置与写法 |
| --- | --- | --- |
| C | 株型归属 | `src/harbor/crops/catalog.ts` 的 `register(<株型>, …编号)`，每个编号只登记一次。株型：`grain` 谷物与秆类、`orchard` 果树、`garden` 蔬果、`exotic` 热带植物与林木、`flowers` 花卉与纤维、`herbs` 药草 |
| C | 逐 ID 造型 | 对应株型文件 `src/harbor/crops/<株型>.ts` 按编号写明茎秆、叶序、树冠、花果形状与采收部位，覆盖播种、幼苗、成长、成熟四期及远近景细节。成熟期显示该品种的收获部位；保留植株另需成年采后造型 |
| C | 种植地表 | `src/harbor/crop-surface.ts`：果园作物加入 `orchard`，林木同时加入 `timber`，水田作物加入 `paddy`，其余为耕地 |
| C | 采收方式 | `src/content/harbor-crops.json`，形如 `{"C88":{"harvestMode":"wholePlant"}}`。`wholePlant` 为整株采收、每轮重新播种；`retainedPlant` 为保留植株、采收果、花或叶 |
| L | 体型 | `src/harbor/livestock-layout.ts` 的牲畜体型登记 `livestockSizeById` 填 `small`／`medium`／`large`，决定每栏 3／2／1 只及缩放 |
| L | 毛色 | `src/harbor/line-ranch.ts` 的 `coats` 按目录顺序追加 `[躯体, 斑纹或翅, 口鼻]` 三色，取自该品种的选择图 |
| L | 品种特征 | `src/harbor/livestock-traits.ts`：耳、尾、蹄、头颈等局部颜色写入 `looks`，角写入 `horns`，其他专属造型写入 `features`；对照选择图逐项登记 |
| L | 形体 | 按形态把编号加入 `line-ranch.ts` 的禽类、毛用、长颈分组。形态不符合通用棚舍造型时另写专用模块，现有兔（`line-rabbits.ts`）、蜜蜂与家蚕（`src/content/tiny-livestock.json` 与 `line-silkworms.ts`） |
| F | 栖息地与体型 | `src/content/harbor-fish.json`，形如 `{"F34":{"habitat":"river","size":"small"}}`。`habitat` 为 `river`／`sea`，`size` 为 `small`／`medium`／`large` |
| F | 体色 | `src/harbor/line-water.ts` 的 `scales` 按目录顺序追加侧面色，取自该品种的选择图 |
| F | 形体 | `src/harbor/pond-fish.ts` 的 `looks` 必填背、腹、鳍颜色，按选择图填写宽高、尾形、背鳍与斑纹，专属造型写入 `features`，缺登记时报错。鳗形加入 `pond-species.ts` 的 `eels`。非鱼形水产使用专用造型，现有泥鳅与中华鳖在 `pond-species.ts`，大菱鲆与乌贼在 `pond-fish.ts`，牡蛎在 `line-water.ts` |
| M | 矿石颜色 | `src/harbor/line-mine.ts` 的 `ore` 按目录顺序追加一项 |

- 任一必交项缺失时，生成该产线模型抛出错误，不改用通用造型、灰色或其他品种的模型。
- `tests/harbor-catalog.test.js` 对全目录 C、L、F、M 的每个 ID 生成三维模型，缺登记即失败。运行该测试遵守第 8 条验证授权。
- 造型以品种的可识别特征为准：作物看茎秆、叶序、树冠、花果和采收部位；牲畜看体型、毛色和头角耳；鱼看体型、体色和鳍尾。积木对齐遵守[积木凸点与水面](../../../docs/development.md#积木凸点与水面)。
- 三维模型的视觉验收按 [farm-art-review](../farm-art-review/SKILL.md) 的三维产线离屏抽帧执行。

## 多代理分工（farm-task-dispatch）

| 所有者 | 独占文件 | 成果物 |
| --- | --- | --- |
| 目录所有者（一名） | `docs/expansion/02/03/04/05/06/07/08`、`README.md`、`01` 计数文字、`scripts/catalog-rules.mjs`；授权后运行生成器写 `src/content/game-data.json` 与 `src/content/task-coin-caps.json` | 式样行、计数文字、kindCounts、生成结果 |
| 图标所有者（一名） | `assets/source/items/overrides*`、`public/wiki/icons/` | 物品图标原稿、成品、登记 |
| 选择图所有者（L／F 各一名，可同一人） | `assets/source/art/choices/`（含 `registration.json`）、`public/ui-icons/livestock-*`、`public/ui-icons/fish-*` | 选择图原稿、成品、来源 |
| 三维产线所有者（C／L／F／M 新增时必设，一名） | 本次涉及的 `src/harbor/crops/catalog.ts` 与株型文件、`src/harbor/crop-surface.ts`、`src/content/harbor-crops.json`、`src/harbor/livestock-layout.ts`、`line-ranch.ts`、`livestock-traits.ts`、`line-water.ts`、`pond-fish.ts`、`pond-species.ts`、`line-mine.ts`、`src/content/harbor-fish.json` | 三维登记与逐 ID 造型 |
| 作物装饰所有者（新增树类或花类配方时，可由三维产线所有者兼任） | `src/game/crop-decorations.ts`、任务卡指定的装饰名称语言包 | 逐作物登记款式与名称，复用成熟期模型 |
| 审图者 | `docs/art-reviews/<日期>-<主题>.md` | farm-art-review 结论 |
| 视图所有者（按需） | `src/view/` 下任务卡指定的文件 | 只在任务卡列出界面改动时设此所有者 |
| PM | `AGENTS.md`、`docs/economy-guidelines.md`、`docs/feedback-checklist.md`、任务卡 | 整合，用户提到时执行编译与 `npm run art:check`（检查 C／L／F／M 物品图标、作物采收分类、牲畜与鱼选择图及源 PNG、极小牲畜站位数据、鱼的体型与河海分类、矿业图标） |

顺序：目录所有者冻结 ID／名称／基础周期／配方并生成 → 图标、选择图、三维产线登记与适用的作物装饰登记并行（导出在生成后）→ 审图 → PM 整合核对。

## 通用完成清单

- [ ] 05 追加基础周期与生产投入，06 按分层规则追加前置，L/F 同步 02 对象。
- [ ] `kindCounts`、等级、说明表、计数及 07 新增 ID 记录。
- [ ] 生成并检查目录和任务上限。复算用量跨档后的批量、实际周期、含料工时、售价及研发报价。
- [ ] 核对 12 小时门禁、收益排序、同窗、加工增值与研发前置分层。
- [ ] 物品图标、适用的选择图、C／L／F／M 三维产线登记、独立审图和未验事项齐备。
- [ ] 新增树类（含非果树）或花类作物配方时，按[新作物流程](references/new-crop.md)依据成熟植株形态和产线模型逐项核对装饰分类与实际呈现。开花或采花的树仍交付单株树木。各款随对应配方解锁开放购买。
