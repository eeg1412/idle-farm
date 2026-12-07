# 升级任务零设施进度与加速上限原因

## 用户反馈

1. 未建养殖场时，任务「养殖场升级」显示 1/5。
2. 持有 300 个时空胶囊，工房因面粉不足只能快进 1 分钟；超出的快捷按钮只提示「用不了这么多时空胶囊」，没说是原料不够。

## 根因（读码确认）

1. `src/game/objectives.js` 的 `maxLevel` 以 `1n` 为初值，设施列表为空时返回 1。养殖场、鱼塘、矿洞升级与工位升级任务共用此函数。
2. `src/view/production-pages.js` 的 `accelerate` 对超出 `offer.maximum` 的快捷按钮一律使用 `production.capsule.tooMany`。`capsuleUseOffer` 的上限为 min(持有, 12,000, 停工截断, 计算量保护)，offer 中已有 `owned`、`stallMinutes`、`guardMinutes`、`minutes`。

## 用户选定

1. 方案 A：列表为空时最高等级为 0，显示 0/目标。不新增「尚未建造」文字。
2. 只区分原因，不列出缺少的原料名。

## 任务卡

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| UP-1 | 子代理 upgrade-progress | `src/game/objectives.js`、`docs/ui/pages/tasks.md` | 空列表最高等级为 0 |
| CR-1 | 子代理 capsule-reason | `src/view/production-pages.js`、12 种语言的 `production.js`、`docs/expansion/10-time-capsule.md` | 快捷按钮禁用原因按实际限制项显示 |

两项任务没有共享文件，可以并行。上下文选择：均新建干净上下文。PM 负责本卡与 `docs/feedback-checklist.md`。

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态与衔接 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| 任务进度 `maxLevel` | 设施或工位列表为空 | 返回 0 | 任务卡显示 0/目标；建成 1 级设施后为 1/目标 | 完成判定、目标值、奖励、已完成任务的封顶显示；非空列表结果不变 | diff |
| 加速弹窗快捷按钮 | 目标数量超过可选最大值 | 禁用原因按限制项区分 | 见下方优先级 | 「最大」按钮、步进器、确认按钮及其禁用原因；不可用（`!usable`）时沿用 `capsuleReason` | diff |

禁用原因优先级（`offer.minutes` 等于多项时取靠前者）：

1. 等于 `stallMinutes`（料坊、工房停工截断）：新词条，表达原料不够继续快进。
2. 等于单次上限 120 分钟：新词条，表达单次最多 2 小时。
3. 等于 `owned / 100` 取整：沿用 `production.capsule.notEnough`「时空胶囊不够了」。
4. 其他（计算量保护）：沿用 `production.capsule.tooMany`。

补齐的环节：

- 新词条按 farm-i18n-text 写 12 种语言，上限与 `tooMany` 同为浮动提示规格。
- 判定只读 offer 已有字段，不修改 `src/game/capsules.js`。

## 验证

未授权，本次不运行测试、预览或编译。
