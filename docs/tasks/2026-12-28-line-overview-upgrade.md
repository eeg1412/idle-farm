# 全部产线与产线升级

## 用户要求

1. 「现在的批量升级产线太麻烦了。用户希望增加智能升级产线的功能。根据现在持有金币，愿意拨出多少钱，默认全部，给产线升级成最优等级。」
2. 「用户产线时时刻刻都会改的 所以不能限定当前产物进行优化」
3. 六类产线一次升完，不逐类操作。
4. 「智能排产 和 一键升级都是针对所有类型产线」，管全部与管当前一类的功能分开放置；「页面的 头部按钮太多了」；「放大缩小 按钮仍然保持2个按钮」。
5. 从大地图建筑进入产线页时，标题栏左侧返回键的位置改为另一图标，点击切到全部产线；图标用矢量图，要简约，图案为小房子。
6. 「千万别出现因为金币发生变化而导致无法升级。要明白为什么我永远只让你做 拉杆子比例而不是具体数值」：玩家选择的是比例，金币变化不得使升级被拒绝。
7. 「全部产线显示 等级的区间 而不是只显示 最低」。
8. 「全部产线 上面也想加入 管理员header」，方案确认：「可以 就这么改」。
9. 「100 条什么？什么空闲了？什么 xx 级？」：数字与状态必须写出说的是什么。

## 规则

### 入口与导航

| 起点 | 操作 | 终点 |
| --- | --- | --- |
| 大地图 | 点「产线」按钮 | 地图上打开「全部产线」弹窗 |
| 大地图 | 点田地、畜牧等产线建筑 | 该类产线页，标题栏左侧为小房子 |
| 全部产线 | 点某一类卡片 | 该类产线页，标题栏左侧为小房子 |
| 产线页（来源为大地图） | 点小房子 | 页面关闭回到大地图，随即打开「全部产线」 |
| 产线页（来源为全部产线） | 点小房子 | 返回原「全部产线」弹窗 |
| 产线页（来源为其他页面或弹窗） | 标题栏左侧保持 `‹` | 返回来源 |
| 产线页 | 点 `✕`、按 Esc、浏览器后退 | 沿用现行规则 |

- 产线页签切换不改变来源，小房子与 `‹` 的判断不变。
- 小房子由代码绘制，登记为 `drawnIcons['line-home']`，尺寸、底板与 `‹` 相同，无图片文件。
- 产线页按钮行为「批量管理｜缩小｜放大」，「智能排产」移到「全部产线」。
- 大地图「产线」按钮的外观与图标不变。

### 全部产线

弹窗标题「全部产线」，标题栏下方为[管理员横幅](#管理员横幅)。六类按农业、畜牧、水产、矿业、料坊、工房排成两列三行卡片。每张卡片三行：建筑图标与类别名；「100 条产线」，有空闲线（无配方且无批次）时为「100 条产线，3 条空闲」；有产线时「产线等级 51～52 级」，全部同级时「产线等级 51 级」。卡片整张可点，不显示右侧箭头，宽度留给文字。0 条的类别同样可以进入。底部固定两个按钮：「智能排产」与「产线升级」。「智能排产」的可用条件、灰色原因与弹窗不变。六类合计 0 条时「产线升级」为灰色。

### 管理员横幅

- 由庄园管理员（瑟菈／斐洛）当班，22:00–06:00 由夜班代工机器人代班。沿用各页共用的角色横幅：资料、送礼、切换形象、收回礼、点击轮换对白。
- 横幅随卡片一起滚动，底部两个按钮固定。
- 「智能排产」「产线升级」及资料、送礼弹窗打开时不显示横幅，对白会话保留，返回后接续。
- 对白按下列顺序取第一个成立的：

| 情况 | 对白 |
| --- | --- |
| 有可领回礼 | 沿用催领台词 |
| 六类合计 0 条产线 | 引导到大地图点「建造」 |
| 有空闲产线，且「智能排产」可用 | 说明空闲条数，引导点「智能排产」 |
| 其他 | 日常问候 |

### 产线升级

- 弹窗自上而下：说明「先升等级最低的产线」；六类选择按钮，两列三行，第一行为类别名，第二行在该类最低等级会提升时显示「最低等级 1 → 14 级」，否则显示「产线等级 51～52 级」，全部同级时「产线等级 51 级」，没有产线时「没有产线」；「投入金币」进度条，0–100%，默认 100%；「花费」行；底部「取消」「升级」。
- 投入金额为持有金币 × 百分比，向下取整。
- 所选类别的全部产线参与，空闲线与各类排产线相同对待。升级不改变配方、批次起止时刻与排产记号。
- 分配：重复以下步骤，直到所选产线的下一级费用均大于剩余投入：在下一级费用不大于剩余投入的产线中，取等级最低的一条升 1 级；同级按类别顺序、再按产线序号。
- 单级费用与现行升级一致，四类设施沿用本类升级折扣，工位无折扣。实际扣款为各级费用之和，剩余投入保留。
- 类别选择写入存档设置 `settings.lineUpgradeKinds`，缺省为六类全选。投入百分比不保存，每次打开为 100%。
- 点「升级」只提交类别与百分比。事务执行时用当时的持有金币 × 百分比重新计算投入并分配，按重算结果扣费和升级。界面显示的花费与等级是绘制时的预览，与执行结果不同不影响提交：金币增加时按新金额升得更多，减少时升得更少。成功后关闭弹窗，浮字「已升级 {N} 条产线」，返回来源弹窗。
- 田地、畜牧、鱼塘、矿洞的在制批次按现行升级规则立即更新产量；料坊、工房从下一批生效。
- 实际升级条数不少于 1 时计一次每日「升级」任务并浮字；条数为 0 时不计次、不浮字。
- 灰色「升级」的原因：未选类别「先选要升级的种类」；持有金币不足以升任何一级时沿用金币差额提示；投入不足以升任何一级时「投入的金币不够升一级」。

批量管理与批量升级不变。

## 补齐的环节

1. 不同类别单级费用不同，剩余投入升不起等级最低的产线时，继续升仍付得起的最低一条。
2. 弹窗打开期间金币变化：预览与按钮可用状态随金币更新；点击后按执行时的金币与所选百分比计算，不核对预览金额。执行时的金额不足以升任何一级时不扣费、不报错，返回 0 条。
3. 提交期间按钮禁用，重复点击不会重复扣费。
4. 从大地图进入时没有上层弹窗，小房子先回大地图再打开「全部产线」，浏览器后退回到大地图。
5. 类别选择的保存失败时，本次弹窗内的选择仍有效。

## 冻结接口

`src/game/world.ts`

```ts
export const upgradeLineKinds = ['C', 'L', 'F', 'M', 'I', 'P'];
export function validLineUpgradeKinds(value): boolean;   // 六类的子集，无重复，可为空
export function lineUpgradeKinds(world): string[];       // 存档设置，按上列顺序；缺失或非法为六类
export function lineUpgradeOffer(world, kinds, percent: number); // percent 为 0–100 的整数，投入 = world.coins × percent ÷ 100 向下取整
// 参数非法返回 null，否则：
// { budget: bigint, cost: bigint, count: number, nextCost: bigint | null,
//   levels: Record<kind, { from: bigint, to: bigint } | null> }
// count 为等级提高的产线条数；nextCost 为所选产线当前升 1 级的最低费用，无产线时为 null；
// levels 含全部六类，为该类最低等级升级前后值，该类无产线时为 null，未选类别 from 等于 to。
export function upgradeLines(world, kinds, percent: number): number | false; // 按执行时的金币重算并升级，返回升级条数；仅参数非法时返回 false
```

动作名 `upgradeLines`；设置键 `lineUpgradeKinds`。

`src/view/production-pages.ts` 导出 `renderLineOverview(dlg)`，绘制「全部产线」弹窗内容。`src/view/canvas-ui.ts` 的 `openLineOverview()` 以 `{ flow: 'line-overview', lineOverview: true }` 打开。

词条（12 种语言）：

| 键 | 简体中文 |
| --- | --- |
| `production.overview.title` | 全部产线 |
| `production.overview.count` | {count} 条产线 |
| `production.overview.countIdle` | {count} 条产线，{idle} 条空闲 |
| `production.overview.level` | 产线等级 {level} 级 |
| `production.overview.levelRange` | 产线等级 {from}～{to} 级 |
| `production.overview.upgrade` | 产线升级 |
| `production.lineUpgrade.title` | 产线升级 |
| `production.lineUpgrade.note` | 先升等级最低的产线 |
| `production.lineUpgrade.budget` | 投入金币 |
| `production.lineUpgrade.change` | 最低等级 {from} → {to} 级 |
| `production.lineUpgrade.none` | 没有产线 |
| `production.lineUpgrade.pickKind` | 先选要升级的种类 |
| `production.lineUpgrade.lowBudget` | 投入的金币不够升一级 |
| `boot.toast.linesUpgraded` | 已升级 {count} 条产线 |

横幅对白 `help.lineOverview`，参数 `{count}` 为六类空闲产线合计：

| 键 | 简体中文 |
| --- | --- |
| `robot.none` | 未检测到产线。请在大地图按「建造」，选择产线并放置。 |
| `robot.idle` | 检测到 {count} 条产线空闲。按「智能排产」可安排生产。 |
| `female.none` | 庄园里还没有产线呢。你回大地图点「建造」，先添一条吧。 |
| `female.idle` | 有 {count} 条产线还空着呢，你点「智能排产」给它们安排活儿吧。 |
| `male.none` | 咱还没有产线！你去大地图点「建造」，咱先开一条！ |
| `male.idle` | 嘿，有 {count} 条产线正闲着！你点「智能排产」，咱把活儿排上！ |

花费行沿用 `production.common.coinCost`，按钮沿用 `production.manage.autoPlan`、`production.common.upgrade`、`production.common.upgrading`。

## 分工

| 任务 | 可编辑文件 |
| --- | --- |
| A 逻辑与存档 | `src/game/world.ts`、`src/main.ts`、`src/platform/world-save.ts`、`tests/line-upgrade.test.js`（新建） |
| B 界面 | `src/view/production-pages.ts`、`src/view/canvas-ui.ts`、`src/view/drawn-icons.ts` |
| C 词条与文档 | `src/locales/*/production.ts`、`src/locales/*/boot.ts`、`docs/game-design.md`、`docs/ui/pages/{fields,workshop,estate}.md`、`docs/assets.md` |

| D 横幅与卡片文案接入 | `src/view/production-pages.ts`、`src/view/manager-page.ts`、`src/view/canvas-ui.ts` |
| E 横幅与卡片词条 | `src/locales/*/production.ts`、`src/locales/*/help.ts` |

A、B、C 交付后，D 与 E 按同一批接口并行，文档由项目经理修改。A、B、C 三个任务按上述接口并行，目标相同、输出互不重叠，各用新建上下文。本文件与 `docs/feedback-checklist.md` 由项目经理维护。

## 验证

用户未提到编译、测试与界面渲染，均未执行，状态为未验证。
