# 留存数量与原料分配：改名、说明与「？」讲解

## 用户要求

「加工保留量」和工位「用料优先级」缺少说明，玩家看不懂用途。用户采纳以下方案：

1. 改名，并用一句话说明用途。
2. 加「？」：点击后由当前页面的管理员举例讲解。仓库页由仓库管理员讲解；工坊页由该工位所属的料坊或工房管理员讲解。

## 两项功能的实际规则（读码确认）

- 留存数量（`world.reserves`）：料坊、工房开批时，库存中只有超出留存数量的部分可用；订单排产与管理员送礼也只计这部分。手动出售、卖给行脚商可以动用留存库存，界面会提示；订单交付不受留存数量限制。
- 原料分配（`station.priority`）：工位开批顺序为「优先」在前，其次按购买先后，料坊与工房共用一个队列。只有多个工位争用同一种原料且原料不够分时，这个设置才影响结果。

## 文案定稿（简体中文）

| 键 | 现文 | 新文 |
|---|---|---|
| `management.warehouse.reserve.title` | 加工保留量 | 留存数量 |
| `management.warehouse.reserve.hint` | 工位开批后，库存仍须达到此数量。 | 料坊、工房只用超出这个数的部分，出售和交单不受限。 |
| `management.warehouse.reserve.amount` | 保留数量 | 留存数量 |
| `management.warehouse.reserve.placeholder` | 请输入保留量 | 请输入留存数量 |
| `production.station.priority` | 用料优先级 | 原料分配 |
| `production.station.reserved` | 材料已预留 | 被留存占用 |
| `production.station.adjustReserve` | 调整保留量 | 调整留存 |
| `production.station.adjustReserveOf` | 调整保留量 · {item} | 调整留存 · {item} |
| `objective.reserveStock.title` | 设置保留量 | 设置留存数量 |
| `objective.reserveStock.condition` | 为任一物品设置大于 0 的加工保留量 | 为任一物品设置大于 0 的留存数量 |

其余提到该功能的玩家文字（出售与行脚商的「保留库存」「常驻保留量」、任务讲解、帮助与管理员指导）统一改用「留存数量」或「留存库存」，语义不变。游戏里其他含「保留」的文字（周回保留等）不改。

新增词条（PH-1 与 PH-2 之间冻结的接口）：

| 键 | 文字 |
|---|---|
| `production.station.priorityHint` | 原料不够分时，优先的工位先开工。 |
| `management.warehouse.reserve.help.female` | 比如小麦留 100，料坊只磨多出来的，这 100 份留着卖或交订单。设成 0 就是不留。 |
| `management.warehouse.reserve.help.male` | 设了留存数量，料坊和工房只用超出的部分。例如小麦留 100，这 100 份可留着出售或交单。设为 0 即不留。 |
| `production.station.priorityHelp.female` | 几个工位抢同一种原料时，标了优先的先拿。比如面粉不够，先供做面包的那台。原料够用时不用管。 |
| `production.station.priorityHelp.male` | 多个工位争用同一原料时，优先的工位先开工。例如面粉不足，先供做面包的工位。原料充足时无需设置。 |

## 任务卡

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| PH-1 | 子代理 page-help | `src/view/canvas-ui.js`、`src/view/management-pages.js`、`src/view/production-pages.js`、`src/view/onboarding-text.js` | 通用「？」讲解机制，接入留存数量弹窗和工位详情的「原料分配」行；工位详情新增 `priorityHint` 灰字 |
| PH-2 | 子代理 reserve-text | 12 个语言的 `management.js`、`production.js`、`game.js`、`help.js`、`onboarding.js`、`merchant.js`；`docs/ui/pages/warehouse.md`、`docs/ui/pages/workshop.md`、`docs/game-design.md` | 改名、新增词条（12 种语言）、文档 |

两项任务没有共享文件。接口为上表中的新增键名，可以并行进行。

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| 留存数量弹窗「？」 | 从仓库或工坊打开 | 当前页面的管理员升起，讲一句 | 讲完回到原弹窗，内容与输入不变 | 弹窗输入、保存、键盘录入 | diff |
| 工位详情「原料分配」行「？」 | 料坊或工房工位 | 该工位所属类型的管理员讲一句 | 同上 | 切换优先、升级按钮 | diff |
| 订单页「？」 | 原有 | 仅迁移到通用机制 | 行为不变 | 标准完成时间讲解 | diff |

补齐的环节：

- 管理员夜班时由机器人讲解，沿用订单讲解的规则。
- 讲解进行中再点「？」不叠加；讲解期间弹窗保留。
- 管理员没有形象数据时不显示「？」，与订单页一致。

## 验证

未授权，本次不运行测试、预览或编译。
