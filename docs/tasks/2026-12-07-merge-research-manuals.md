# 2026-12-07 四类研发手册并入配方笔记

PM：主代理。允许验证：无（未授权测试、冒烟、预览、试编译、语法或运行时检查）。推送授权：无。交齐后 PM 执行最终编译。基线 `6d06050`，前置改版见[研究抽取解锁任务卡](2026-12-07-research-draw-unlock.md)。

## 用户原话与确认

- 「调查 如果我把 4个手册并入 配方笔记科技会怎么样」→ PM 给出方案 A（只删手册，满级 13%）、B（配方笔记扩到 75 级，每级 +0.2%，满级 25%）、C（15 级每级 +1%）。
- 「按照方案B来改吧」。
- 用户未对「畜牧、水产、矿业手册的 L01／F01／M01 前置随合并消失」另作要求；配方笔记保持无前置，不新增分段前置。

## 冻结规则

1. 删除科技 `cropResearch`、`livestockResearch`、`fishResearch`、`miningResearch`。经营改良 42 项→38 项；农业、畜牧、水产、矿业各 7 项→各 6 项。
2. 配方笔记 `recipeDiscount`：通用组、无前置，75 级，每级研究抽取解锁概率 +0.2%。解锁概率（万分比）= `1000 + 20 × 配方笔记等级`，满级 2500（25%）。效果显示沿用 `['unlockChance', 0, 2, 'percent', 10]`。
3. 费用曲线：原 15 级曲线 `25, 64, 181, 376, 649, 1000, 1429, 1936, 2521, 3184, 3925, 4744, 5641, 6616, 7709` 每级连续重复 5 次，共 75 级、合计 200,000 高级研发点。该序列等于原五项各自按最便宜下一级购买的顺序，每 +0.2% 的价格与原最优购买路径一致。
4. 总量：38 项共 1,587 级、6,298,660 高级研发点（与合并前相同）。「科技全满」`techLevel1200` 仍按 `techTotalLevels` 判定。
5. 读档迁移（存档回执字段 `researchManualsMerged: true`）：
   - 有该字段（必须为 `true`）：按现行定义校验，不迁移。
   - 无该字段（本版之前的全部存档）：
     1. 五个旧键（`recipeDiscount` 与四个已删键）各自等级大于 15 且不超过 50 时，按旧 50 级曲线（`techCostCurve({ key: 'recipeDiscount', budget: 125_000n })`）把第 16 级起已付点数折回高级研发点，等级设为 15（沿用现有规则）。
     2. 合计 `S = 五个旧键等级和`（0–75）。旧付费 `paid = Σ 原 15 级曲线前 level_i 级之和`；新费用 `cost = 新 75 级曲线前 S 级之和`。`paid ≥ cost` 恒成立，差额 `paid − cost` 折回高级研发点。
     3. 删除四个旧键，`recipeDiscount = S`（S 为 0 时可省略该键，按现有 tech 对象惯例处理）。
     4. 输出 `researchManualsMerged: true`。
   - 新建档 `createWorld` 直接写入 `researchManualsMerged: true`。
   - 迁移不弹提示、不改其他字段；解锁概率在迁移前后相同。
6. 研究页：经营改良各行业组少一项，通用组配方笔记显示 n/75。未使用的 `mining-research` 图标资源保留在资源目录，不再被引用。
7. 语言包：12 种语言删除四个已删键在 `game.js`（科技名）与 `research.js`（效果标签）中的词条；配方笔记名称与效果词条不变。

## 用户未提、为使目标成立而补齐的环节

| 环节 | 处理 |
|---|---|
| 旧存档含已删键会被校验拒绝 | 读档迁移合并等级并删除旧键 |
| 配方笔记 16–50 级在旧档（旧 50 级曲线）与新档（新 75 级）含义不同 | 以回执字段 `researchManualsMerged` 区分 |
| 合并后同等级的新曲线费用低于旧档实际付费 | 差额折回高级研发点，概率不变、点数不损失 |
| 旧档在合并前已超过 15 级的手册 | 先按现有规则折回，再合并 |
| 存档导出／导入 | 与读档共用同一迁移路径 |
| 开发满科技发放 | 按定义逐项升满，自动升到 75 级，不改代码 |
| 前置门槛 | 畜牧、水产、矿业手册的品项前置随删除消失；配方笔记无前置，玩家可更早提高概率 |

## 任务分配

| 任务 | 所有者 | 可编辑文件 | 依赖 |
|---|---|---|---|
| MR-1 逻辑与存档迁移 | 子代理 mr1-logic | `src/game/advancement.js`、`src/game/world.js`（仅新建档回执字段）、`src/platform/world-save.js` | 无 |
| MR-2 研究页与语言包 | 子代理 mr2-ui | `src/view/research-page.js`、`src/locales/*/game.js`、`src/locales/*/research.js`（仅删四键词条） | 无 |
| MR-3 测试 | 子代理 mr3-tests | `tests/mining-game.test.js`、`tests/order-center.test.js`、`tests/research-market-regressions.test.js`、`tests/time-price-runtime.test.js` | 冻结规则 |
| MR-4 长期文档 | 子代理 mr4-docs | `AGENTS.md`、`docs/economy-guidelines.md`、`docs/expansion/01-operations.md`、`docs/game-design.md`、`docs/ui/pages/research.md` | 冻结规则 |
| 需求追踪 | PM | 本任务卡、`docs/feedback-checklist.md` | — |

四项任务改不同文件，按冻结规则并行。历史任务卡与审查记录（`docs/tasks/`、`docs/reviews/` 既有文件）保留原文不改。

## 状态

见[反馈清单](../feedback-checklist.md#2026-12-07-四类研发手册并入配方笔记)。
