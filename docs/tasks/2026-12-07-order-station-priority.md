# 工位开批顺序：手动优先、订单、普通

## 用户要求

1. 订单排产不再把工位设为「优先」。带「订单」标签的工位默认按订单档优先开批，订单结束后自动回到普通。
2. 开批顺序：手动设为「优先」的工位 → 订单工位 → 普通工位。
3. 旧存档已有的优先标记保留，按手动优先处理。
4. 工位详情「原料分配」行：未手动优先且为订单工位时，值显示「订单」。
5. 工位卡「优先」标签改为橙红色。

## 现状（读码确认）

- `orderedStations`（`src/game/world.js`）按 `station.priority` 降序、再按购买序号 `order` 升序排列料坊与工房工位；正常结算、离线结算（`advanceWorld` 进入时取一次）、时空胶囊快进与产能估算都使用它。
- 订单标签由 `orderItemTags(world)`（`src/game/orders.js`）计算：已接受（`locked`）订单的商品，及其沿配方追溯的全部上游原料。锁定订单只因玩家动作（接受、交付、放弃、出售庄园）增减，不在 `advanceWorld` 推进期间变化。
- `executeChanges`（`src/game/order-plan.js`）确认排产时先对涉及的工位调用 `setStationPriority(..., true)`。

## 规则

- 档位：`station.priority` 为真 → 第 1 档；否则 `station.recipe` 属于订单标签（商品或上游原料）→ 第 2 档；其他 → 第 3 档。档内按购买序号 `order` 升序。
- 订单档按调用时的订单状态计算，不写入存档，`station.priority` 只表示手动设置。
- 确认排产只安排配方，不修改 `station.priority`。
- 工位详情「原料分配」行的值：手动优先为「优先」；否则订单工位为「订单」（新词条）；其他为「普通」。切换按钮只改手动设置。工位卡「优先」标签只表示手动优先，订单工位已有「订单」标签，不重复。
- 「优先」标签使用橙红色。
- 「？」讲解（`production.station.priorityHelp`）补述顺序：手动优先的工位先拿原料，其次是订单工位，最后是其他工位。

## 任务卡

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| SP-1 | 子代理 station-order | `src/game/world.js`、`src/game/order-plan.js` | 三档排序；排产不设优先 |
| SP-2 | 子代理 station-priority-ui | `src/view/production-pages.js`、`src/view/canvas-ui.js`、12 种语言的 `production.js` | 详情行「订单」值；橙红「优先」标签；「？」讲解文字 |

接口：SP-2 判断订单工位沿用 `production-pages.js` 已有的 `orderLine(world, station.recipe)`，与 SP-1 的判定口径相同（`orderItemTags` 的商品与原料并集），两任务无共享文件，可并行。上下文选择：均新建干净上下文。PM 负责本卡、`docs/game-design.md`、`docs/ui/pages/workshop.md`、`docs/ui/pages/orders.md`、`docs/tasks/2026-11-28-order-line-plan.md`、`docs/tasks/2026-12-07-order-plan-execute-preview.md` 与 `docs/feedback-checklist.md`。

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态与衔接 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| `orderedStations` | 所有调用方 | 排序键改为三档 + 购买序号 | 订单结束后该工位下一次排序即回到普通档 | 料坊与工房共用一个队列；设施不参与；存档格式 | diff |
| 确认排产 | `applyOrderLines` | 删除设优先步骤 | 只安排配方 | 预览改动核对、运行中批次作废或退料、副本执行 | diff |
| 工位详情与工位卡 | 料坊、工房 | 行值三态显示、标签颜色、讲解文字 | 切换优先只改手动设置 | 「？」位置、切换浮字、行位置 | diff |

补齐的环节：

- 性能：`orderItemTags` 每次排序只计算一次（排序前把标签集合算好，不在比较函数内重复计算）；`advanceWorld` 进入时取一次顺序，因锁定订单在推进期间不变，结果与逐事件计算等价，按[性能规约](../performance.md)在 diff 说明中写明此等价论证。
- 订单商品或上游原料在接受订单前已有工位在做时，接受后这些工位即进入订单档。

## 验证

未授权，本次不运行测试、预览或编译。
