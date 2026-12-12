# 2026-12-01 排产确认减少「情况有变」

> 修订（2026-12-12）：「不新增存档字段」已被替换：产线新增可选字段 `plans`，见[排产绑定](2026-12-12-order-plan-binding.md)。

PM：主代理。允许验证：无（未授权测试、预览、试编译）。推送授权：无。交齐后 PM 执行最终编译。基线 `c0e81c0`。

## 用户原话与确认

问：「现在排产的时候 会出现 情况有变 重新排产的 提示，是怎么出来的？」确认：「你推荐A+B的话 就先按照这个方案走」。

## 现状（源码）

- 排产弹窗打开时固定一份方案（`order-page.js` `planSnapshot`）。确认时 `main.js` 先把世界推进到当前时刻，再由 `applyOrderLines`（`src/game/order-plan.js`）按同一 `rootLines` 重算，逐项比较设施、序号、原配方、新配方，任一不同返回 false，界面浮出「情况有变，请重新排产」并重取方案。
- 选线顺序（`candidatePool`）中运行中的产线按「(当前时刻 − 批次开始) ÷ 批次时长」从少到多排序，时长不同的两条运行中产线的先后随时间交换，库存与工位状态不变时也会使序号不同。

## 规则

### B. 选线顺序以预览时刻为准

- `planOrderLines` 结果增加 `clockMs`（计算方案所用世界的 `clockMs`）。
- `applyOrderLines(world, orderId, expectedChanges, rootLines, previewClockMs)`：运行中产线的进度比例改用 `previewClockMs` 计算（缺省或非有限值时用 `world.clockMs`，与现行相同）。预览后才开始的批次，进度按负值计入，排在运行中一档的最前；比较规则、同进度时等级高优先、再按序号均不变。
- `planOrderLines` 自身仍用当前 `world.clockMs`，预览不变。

### A. 方案实质相同即执行

- 确认时重算的方案满足以下全部条件即执行**重算的方案**（按其自身的序号）：状态 ok；实际采用的 `rootLines` 与传入值相同；改动条数与预览相同；按（设施类型、原配方、新配方）计的多重集合与预览相同。序号不同、批次是否运行中不同不影响。
- 任一条件不满足时返回 false，世界不变，界面仍浮出「情况有变，请重新排产」并重取方案（现行行为）。
- 执行仍在副本上进行，失败不改动世界（现行行为）。

### 界面

- `order-page.js` 确认时把方案快照的 `plan.clockMs` 作为第 5 个参数传给 `applyOrderLines`；其余显示不变。

## 必须保留

- 缺口、上游拆解、推荐数量、指定数量拉杆、「订单」标签产线不参与改排、执行顺序（先设优先再排配方）、运行中批次作废或退料、预计完成时间算法。
- 成功浮字「已排产」与失败浮字文案；忙碌或世界重置时的失败路径。
- 存档格式与事务；不新增存档字段。

## 任务卡

| 任务 | 所有者 | 可编辑文件 | 上下文 |
|---|---|---|---|
| OPC-1 | 新子代理（单一所有者，两文件接口直接相连） | `src/game/order-plan.js`、`src/view/order-page.js` | 新建干净上下文 |

文档（本卡、`docs/game-design.md` 订单排产段、`docs/tasks/2026-11-28-order-line-plan.md`、`docs/feedback-checklist.md`）由 PM 维护。

## 状态

OPC-1 已交付：PM 已读 diff，与规则 A、B 一致；最终 `npm run build` 成功。改动集合按 `[kind, from, to]` 计数比较；`expectedChanges` 每项须为含字符串 `kind`、`to` 与字符串或 null `from` 的对象，否则拒绝；`previewClockMs` 非有限值时用 `world.clockMs`。

未验证：未运行测试与实机。
