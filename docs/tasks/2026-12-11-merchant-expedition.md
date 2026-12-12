# 远征商队（行脚商页签）式样书

- **文档状态**：已实装。构建、测试及运行未验证。实装与本文差异见[第 10 节](#10-实装差异与衔接)。
- **关联文档**：[全品行情与远征出货口](2026-12-12-market-all-items-expedition-outlet.md) · [远征装货即上车与进页固定上下限](2026-12-13-expedition-staged-cargo.md) · [行脚商页面](../../docs/ui/pages/merchant.md) · [经济与数值准则](../economy-guidelines.md) · [经营式样](../expansion/01-operations.md) · [时空胶囊式样](../expansion/10-time-capsule.md) · [管理员岗位专属被动](2026-12-11-manager-role-passives.md) · [多语言](../i18n.md)

---

## 1. 功能目标与不变量

在行脚商页面现有 `买入 ｜ 卖出` 页签之前新增页签 **`远征`**，允许玩家将仓库存货打包委托行脚商派出商队，经由固定时长的在线/离线行程换取货款金币与非金币成长资源（普通研发点、时空胶囊）。

### 核心不变量
1. **远征开放条件**：本周目真实完工过的一级、二级物品合计至少 10 个不同品种（同 `merchantProductionGate`）即开放远征，不要求仓库销售额；行脚商买入、卖出的开摊条件不变。行脚商页面始终显示 `远征 ｜ 买入 ｜ 卖出` 三个页签，未开放的页签可点开并显示各自开放条件卡（远征为生产条件一项，买入／卖出为现行两项条件）；未指定页签时默认打开「远征」，有待领取奖励时从入口进入同样打开「远征」。远征开放后大地图行脚商摊车显示开摊模型。
2. **完全确定性**：远征耗时与奖励均按 BigInt 整数公式精确计算，不含随机波动、不含品质提升奖励，出发前预览与返程实发严格一致。
3. **世界时钟推进**：远征计时严格使用 `world.clockMs`，在线与离线结算（受现有代管时长上限截断）均正常推进；时空胶囊建筑快进不推进 `world.clockMs`，不影响远征倒计时；远征加速是独立入口，见 [5.5](#55-时空胶囊加速)。
4. **经济口径隔离**：
   - 装货从仓库取出与出发都不计入仓库出货件数、首次出货或销售额。
   - 远征返还金币在领取事务内计入 `world.coins`、经营收入 `stats.revenue` 与 `stats.lifetimeRevenue`，**不计入** `world.productionValue`、`T`、活动权益、`stats.warehouseRevenue`、`stats.orderRevenue`、`merchant.sales`、`merchant.directSales`。
   - 远征普通研发点计入 `world.basicResearchPoints`，**不乘**订单研发点科技倍率或订单管理员被动倍率。
   - 远征时空胶囊通过 `grantCapsules` 入账（账号级资源，无上限）。
5. **零跨周目金币套利**：`sellFarm` 时清空 `world.expedition.active`（不退货、不发奖）与车上货物 `world.expedition.cargo`（随库存一起清除），同时保留当日已用发车次数 `usedToday` 与 `day`。
6. **存档兼容**：保持主档 `schemaVersion=3` 与导出封套 `formatVersion=2` 不变，新增可选字段 `world.expedition`（含车上货物 `cargo`）并提供缺省迁移。
7. **装货即上车**：装上的货立即从仓库取出放到商队车上并存档，离开页面、切后台与关闭游戏都保留，直到出发，或移除／清空后放回仓库。生产、订单交付、仓库贩卖、行脚商卖出与管理员送礼只使用仓库现有数量，不动车上货物。
8. **进页固定上下限**：进入远征页时记录当时的生产总值 `P`，页面停留期间起运下限、装载上限、货值进度条与预估奖励都按 `P` 计算，换日也不重算；出发以 `P` 结算。

---

## 2. 固定商路配置

同时至多派出 **1 支**商队，每日至多出发 **3 次**（按当地自然日刷新，跨周目保留当日已用次数）。三条商路固定常驻，随时任选：

| 路线 ID | 路线名（zh-CN） | 耗时 `durationMs` | 允许货品等级 `allowedTiers` | 最低货值下限 `minFloor` | 动态门槛比例 `minRateBp` | 货款倍率 `coinRateBp` | 普通研发点（最低→满载） | 时空胶囊（最低→满载） |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `suburb` | 近郊集市 | `7_200_000`（2 小时） | `1, 2, 3` | `200_000n` | `100n`（1%） | `13000n`（1.30×） | `60n → 100n` | `0n → 0n` |
| `harbor` | 临海商港 | `14_400_000`（4 小时） | `1, 2, 3` | `500_000n` | `200n`（2%） | `11500n`（1.15×） | `160n → 260n` | `60n → 100n` |
| `capital` | 王都远贸 | `28_800_000`（8 小时） | `1, 2, 3` | `1_000_000n` | `400n`（4%） | `11000n`（1.10×） | `220n → 360n` | `160n → 260n` |

三条商路都收一、二、三级货，不设货品等级组合要求。

品项等级沿用 `src/game/merchant.js` 的 `merchantItemTier(id)` 定义（`1` = `C/L/F/M` 原料，`2` = `I/IL/IF/IM` 中间产物，`3` = `P/PD/PL/PF/PM/PT` 商品）。

---

## 3. 估值、门槛与奖励公式（全 BigInt）

### 3.1 货值与门槛
- **单件估值**：使用无行情品质单价 `qualityUnitPrice(world, id)`（即 `p + floor(((q - 1) * p + 50) / 100)`，不含当日市场行情倍率），防止利用单日暴涨行情虚抬货值。
- **装货总值**：
  $$V = \sum_{i=1}^{k} \text{count}_i \times \text{qualityUnitPrice}(\text{world}, \text{id}_i), \quad k \ge 1$$
- **固定生产总值 `P`**：进入远征页（导航到行脚商页并显示远征页签，或从其他页签切回远征页签）时记录当时的 `world.productionValue`。页面停留期间 `V_min`、`V_cap`、货值进度条与预估奖励都按 `P` 计算，换日也不重算。出发时以 `P` 结算，`P` 必须为不大于当前 `world.productionValue` 的非负 BigInt，否则拒绝出发。`P` 只存在界面本地，不存档。
- **最低发车门槛**：
  $$V_{\min} = \max\left(\text{route.minFloor},\ \left\lfloor \frac{P \times \text{route.minRateBp}}{10000} \right\rfloor\right)$$
- **满载上限**：
  $$V_{\text{cap}} = V_{\min} \times 3$$
- **有效计奖货值**：
  $$V_{\text{eff}} = \min(V,\ V_{\text{cap}})$$

### 3.2 装货封顶约束
- 单次装货的品项种类不设上限，品项互不重复，每种件数 `count_i > 0n` 且不超过「仓库现有 `world.inventory[id_i] ?? 0n` ＋ 车上同品件数」。
- 若当前已装货总值已达到或超过 `V_cap`，不可继续追加件数或新增品项。
- 若单个合规品项的单件估值已超过 `V_cap`，仍允许装入 `1n` 件（仅该 1 件），计奖按 `V_eff = V_cap` 封顶并在界面标示「已达满载上限」。

### 3.3 奖励结算公式（出发时锁定）
设 `span = V_cap - V_min`（恒为 `2n * V_min > 0n`），`fill = V_eff - V_min`（满足 `0n <= fill <= span`）：

1. **货款金币**：
   $$\text{coinReward} = \left\lfloor \frac{V_{\text{eff}} \times \text{route.coinRateBp}}{10000} \right\rfloor$$
2. **基础特产奖励（线性插值，向下取整）**：
   $$\text{baseResearch} = \text{researchMin} + \left\lfloor \frac{(\text{researchMax} - \text{researchMin}) \times \text{fill}}{\text{span}} \right\rfloor$$
   $$\text{baseCapsule} = \text{capsuleMin} + \left\lfloor \frac{(\text{capsuleMax} - \text{capsuleMin}) \times \text{fill}}{\text{span}} \right\rfloor$$
3. **行脚商管理员被动加成**：
   取行脚商管理员（`merchant`）有效好感等级 `L = Math.min(managerAffinityLevel(world.managers.roles.merchant.affinity), 10)`（`0..10`，同步见 [管理员岗位专属被动](2026-12-11-manager-role-passives.md#38-merchant-行脚商赛琳--洛缇熟客议价)）：
   $$\text{researchReward} = \left\lfloor \frac{\text{baseResearch} \times (100 + 3L)}{100} \right\rfloor$$
   $$\text{capsuleReward} = \left\lfloor \frac{\text{baseCapsule} \times (100 + 3L)}{100} \right\rfloor$$
   - 行脚商 10 级时特产奖励提升 **+30%**（例如王都远贸满载：普通研发点 `360 → 468`，时空胶囊 `260 → 338`）。
   - `coinReward` 不乘行脚商好感加成。
   - 若管理员被动模块尚未合入，有效等级函数缺省返回 `0`，公式无缝退化为基础值。

---

## 4. 一键装货算法

在 `src/game/expedition.js` 提供纯函数 `suggestExpeditionCargo(world, routeId)`，用于前端「一键装货」按钮：

1. 按固定生产总值 `P` 计算当前路线 `V_min` 与 `V_cap`。
2. 候选：仓库现有与车上同品件数合计大于 0 的已解锁物品，计算避开常驻保留量后的可装件数：
   $$\text{avail}_i = \max(0,\ (\text{inventory}_i ?? 0) + (\text{cart}_i ?? 0) - (\text{reserves}_i ?? 0))$$
   其中 `cart_i` 为车上该品项件数。
   过滤掉 `avail_i === 0n` 的品项；排除已接受、未交付订单的商品（未接受订单不排除），以及当前带「排产」徽章产线的配方产物。每项记 `unit = qualityUnitPrice(world, id)`、`total = avail_i * unit`。
3. 候选排序：按当前成交倍率 `marketRate(world, id)` 升序（跌幅大在前，涨幅大在后，新品涨价按其 `rate` 参与），同倍率按 `total` 降序，再按 `id` 字典序升序。
4. 分配件数（不超过 `V_cap`）：按排序依次装入，对当前品项计算剩余额度 `rem = V_cap - currentValue`；若 `rem <= 0n` 停止；取 `take = min(avail_i, rem / unit)`；首项单件超过 `V_cap`（`currentValue === 0n` 且 `take === 0n`）时取 `take = 1n`。品项种类不设上限。
5. 剔除分配件数为 `0n` 的项，返回 `[{ id, count }]`。若最终总值 `< V_min`，照常返回结果，由界面显示「还差 X 达到门槛」。界面以该清单提交 `loadExpeditionCargo`，整单替换车上货物。

手动装货不受第 2 步的订单与排产排除限制。

---

## 5. 数据结构、事务与持久化

### 5.1 世界状态结构
`world.expedition` 结构如下：
```js
{
  day: null,          // string | null，最近同步的有效当地自然日 'YYYY-MM-DD'
  usedToday: 0,       // integer 0..3，当日已发车次数（跨周目保留）
  routeId: null,      // 玩家选中的路线 id，null 表示第一条路线（跨周目保留）
  cargo: [],          // 车上货物 [{ id, count }]，count 为 BigInt（存档为十进制字符串）
  active: null,       // null 或进行中/待领取的远征对象
}
```
车上货物已从 `world.inventory` 取出，不计入仓库库存。
`active` 非空时结构为：
```js
{
  routeId: 'suburb' | 'harbor' | 'capital',
  startMs: 0,          // 出发时 world.clockMs（非负安全整数）
  endMs: 7200000,      // startMs + route.durationMs（安全整数，严格大于 startMs）
  cargoValue: 0n,      // 出发时装货总值（BigInt，存档为十进制字符串）
  coinReward: 0n,      // 出发时锁定的金币返还（BigInt，存档为十进制字符串）
  researchReward: 0n,  // 出发时锁定的普通研发点（BigInt，存档为十进制字符串）
  capsuleReward: 0n,   // 出发时锁定的时空胶囊（BigInt，存档为十进制字符串）
}
```

### 5.2 核心纯逻辑 API（`src/game/expedition.js`）
- `newExpedition(day = null)`：返回初始结构。
- `synchronizeExpedition(world, day)`：复用 `validCalendarDay(day)`；当 `day` 严格晚于 `world.expedition.day`（或原为 `null`）时更新 `day` 并重置 `usedToday = 0`。日期回拨不重置。接入 `advanceWorld` 及自然日同步路径。
- `expeditionStatus(world)`：返回：
  - `unlocked`（[§1](#核心不变量) 不变量 1 的远征开放条件），以及 `producedCount` 与 `requiredProduced`
  - `day`、`usedToday`、`remainingToday`（`Math.max(0, 3 - usedToday)`）
  - `active`、`state`（`'idle' | 'active' | 'ready'`，当 `active !== null` 时 `world.clockMs >= active.endMs ? 'ready' : 'active'`）
  - `remainingMs`（`active ? Math.max(0, active.endMs - world.clockMs) : 0`）
  - `routes`（三条路线按固定生产总值 `P` 计算的 `vMin`、`vCap` 及静态参数）
- `loadExpeditionCargo(cargo, routeId?)`（动作）：传入 `routeId` 时同时把选中路线写入 `world.expedition.routeId`（切换路线使用）。装货、改件数、移除、清空与一键装货都通过此动作整单替换车上货物。同一事务内先把车上旧货全部退回 `world.inventory`，再按新清单从 `world.inventory` 扣出并写入 `world.expedition.cargo`；任一项件数超过「仓库现有＋车上原有」或清单不合法则整笔拒绝，世界不变。远征在途或待领取时拒绝装货；当日发车次数用完时拒绝非空清单（清空仍可）。当日发车次数用完时远征页只显示发车次数与「今日发车次数已用完」占位，换日后恢复装货区。
- `expeditionOffer`：按当前世界状态、车上货物与固定生产总值 `P` 校验并计算发车报价（返回 `valid`、`reason`、`cargoValue`、`vMin`、`vCap`、`fillPercent`、`coinReward`、`researchReward`、`capsuleReward`、`reserveAffected` 列表等）。
- `startExpedition`：
  - 校验 `unlocked`、`active === null`、`usedToday < 3`、`P` 为不大于当前 `world.productionValue` 的非负 BigInt、`expeditionOffer` 合法且关键字段（`routeId`、`cargoValue`、`coinReward`、`researchReward`、`capsuleReward`、`reserveAffected` 不超预期）匹配。
  - 在同一事务内：使用车上货物出发（不再从 `world.inventory` 扣除）、清空 `world.expedition.cargo`、写入 `world.expedition.active`、`usedToday += 1`、调用 `settleProduction(world)`。
  - **出发后不可取消或退货**。
- `claimExpedition(world)`：
  - 校验 `active !== null && world.clockMs >= active.endMs`。
  - 在同一事务内：
    - `world.coins += active.coinReward`
    - `world.basicResearchPoints += active.researchReward`
    - 若 `active.capsuleReward > 0n`，调用 `grantCapsules(world, active.capsuleReward)`
    - 置 `world.expedition.active = null`
  - 返回本次领取明细 `{ routeId, coinReward, researchReward, capsuleReward }` 供 UI 展示到账反馈。
- `resetExpeditionRun(world)`：由 `sellFarm` 调用，置 `world.expedition = { ...world.expedition, cargo: [], active: null }`（车上货物随库存一起清除，不退回仓库），保留 `day` 与 `usedToday`。

### 5.3 售庄衔接（`src/game/world.js` 与售庄确认弹窗）
- `farmSaleOffer(world)` 新增字段 `expeditionState: 'idle' | 'active' | 'ready'`。
- 售庄确认弹窗：
  - `expeditionState === 'ready'` 时显示一行短提示（有未领取的远征奖励，售庄后将清空）。
  - `expeditionState === 'active'` 时显示一行短提示（进行中的远征将在售庄后中止）。
- `sellFarm` 校验并调用 `resetExpeditionRun(world)`。

### 5.4 存档序列化与白名单校验
- 主档与导出均序列化/反序列化 `world.expedition`（`cargo[].count`、`cargoValue`、`coinReward`、`researchReward`、`capsuleReward` 为非负整数十进制字符串）。
- 校验规则：
  - `day` 为 `null` 或 `validCalendarDay(day)`。
  - `usedToday` 为 `0..3` 的安全整数。
  - `cargo` 为数组，各项 `id` 互不重复，`count` 为正整数 BigInt。
  - `routeId` 为 `null` 或三条固定路线之一；旧档缺省为 `null`。
  - `active` 为 `null` 或满足：`routeId` 在三条固定路线内、`startMs` 与 `endMs` 为非负安全整数且 `endMs > startMs`、四项奖励/估值均为非负 BigInt 且 `cargoValue > 0n`。
- 缺省迁移：旧档不含 `expedition` 字段时，按 `{ day: world.merchant?.day ?? null, usedToday: 0, cargo: [], active: null }` 补齐；含 `expedition` 但缺 `cargo` 时按空数组补齐。

### 5.5 时空胶囊加速
- **入口**：状态 B（远征中，剩余时间 > 0）远征卡进度条下方的「时空胶囊加速」按钮，与订单页胶囊加速按钮一致：显示时空胶囊图标与所需数量，所需数量随剩余时间实时变化，持有不足时灰显；点按打开确认弹窗。
- **价格**：剩余时间每开始的 1 分钟 100 个时空胶囊，由 `capsuleRushCostAt(active.endMs, world.clockMs)` 计算，与挑战冷却加速、订单检查点加速同价；不受任务管理员（`tasks`）岗位专长影响。
- **确认弹窗**：按当前时刻实时重算价格。确认时提交所见价格，与提交时刻价格不一致时刷新价格，等待玩家再次确认。持有胶囊不足时按钮与确认均禁用。弹窗打开期间商队到点时，弹窗显示已到点，回到正常领取流程。
- **结算**：`rushExpedition(world, expectedCost)` 在同一事务内扣除胶囊，按出发时锁定的 `coinReward`、`researchReward`、`capsuleReward` 发放金币、普通研发点与时空胶囊，并置 `world.expedition.active = null`。到账反馈与正常领取相同。
- **不变项**：世界时钟、当日已用发车次数 `usedToday` 与每日 3 次上限保持不变；不新增存档字段。

---

## 6. UI 布局与操作流程设计（PixiJS 单画布）

### 6.1 玩家操作流程

```mermaid
flowchart TD
    A[大地图摊车 / 菜单行脚商入口] -->|待领奖时点亮红点| D[顶部页签：远征 ｜ 买入 ｜ 卖出]
    D -->|切至「远征」| E[释放 merchantHold 临时预留]
    E --> B{远征是否开放}
    B -->|未开放| C[显示远征开放条件卡]
    B -->|已开放| F{远征状态}
    F -->|idle 待发车| G[选商路 → 一键装货或手动选货（货物即从仓库取出上车）→ 点击「出发」]
    G -->|车上货物出发并锁定奖励| H[active 远征中]
    F -->|active 远征中| H[显示倒计时、进度条与已锁定奖励]
    H -->|时空胶囊加速| J
    H -->|world.clockMs >= endMs| I[ready 可领取（入口与页签亮红点）]
    F -->|ready 可领取| I
    I -->|点击「领取奖励」| J[原子入账金币/研发点/胶囊 → 简短到账反馈 → 回到 idle]
    H -.->|期间执行售庄| K[售庄弹窗提示将中止/清空 → 售庄后清空 active，保留 usedToday]
    I -.->|期间执行售庄| K
```

### 6.2 页面结构与三态线框布局

- **入口与页签行为**：
  - 行脚商入口（大地图摊车与 `renderMerchantEntry`）：当 `managerStatus(ui.w, 'merchant')?.claim` 或 `expeditionStatus(ui.w).state === 'ready'` 时点亮指示点。
  - 页签为 `远征 ｜ 买入 ｜ 卖出` 三项，远征在最前，开摊前后都显示；未开放的页签可点开并显示各自开放条件卡；未指定页签时默认打开「远征」；「行脚商已换货」提示只在买入或卖出页打开时触发；「远征」页签在 `state === 'ready'` 时显示指示点。
  - 切换到「远征」页签时，按 `switchMerchantTab` 释放买入/卖出的数量编辑器与 `merchantHold` 临时预留；**不显示**「手动换货」按钮，不受货架是否为空影响。

#### 状态 A：待发车（`state === 'idle'`）
```text
┌──────────────────────────────────────┐
│ 余额：XXX 金币                        │
│ [ 远征 ● ]   [ 买入 ]   [ 卖出 ]     │  ← 吸顶 framed tabs
├──────────────────────────────────────┤
│ 今日剩余发车：3 / 3 次                │
│ ┌──────────┐┌──────────┐┌──────────┐ │
│ │ [徽标]   ││ [徽标]   ││ [徽标]   │ │  ← 三格并排商路选择块，选中格高亮
│ │ 近郊集市 ││ 临海商港 ││ 王都远贸 │ │
│ │ 2小时    ││ 4小时    ││ 8小时    │ │
│ └──────────┘└──────────┘└──────────┘ │
│ 任意 1-3 级货 · 门槛 200K             │  ← 只显示选中路线详情
│ 货款 ×1.30 · 研发点 60-100            │
│ 胶囊 60-100                           │  ← 胶囊范围上限 > 0 时显示
├──────────────────────────────────────┤
│ 装货清单             [一键装货][清空]│
│ 车上的货已从仓库取出，移除或清空即放回仓库 │  ← 车上有货时显示
│ [卡][卡][卡][卡][卡][ + ]            │  ← 最小卡片网格，种类不限；点卡调整数量，[ + ] 打开选货弹层
│ 货值进度：[███│███░░░░] 240K          │  ← 最低门槛处画刻度
│ 门槛 200K · 满载 600K                 │
├══════════════════════════════════════┤  ← 底部固定 ui.footer
│ 预计返还：金币 XXX ｜ 研发点 XX      │  （有胶囊时同行或次行显示胶囊 XX）
│           [      出 发      ]        │  ← 未达门槛或次数用尽时置灰并附短原因
└──────────────────────────────────────┘
```
- **商路选择**：三条商路以三格并排选择块显示，每格含徽标、路线名与时长，选中格高亮。选择块下方只显示选中路线的详情：货品规则与门槛、货款倍率与普通研发点范围；时空胶囊范围上限大于 0 时另显示胶囊范围。
- **装货清单**：显示车上货物 `world.expedition.cargo`，使用现有最小卡片网格样式（`choiceGrid` 缩略模式）列出，不新增卡片样式，种类不设上限。装货、改件数、移除、清空与一键装货各自立即提交 `loadExpeditionCargo` 整单替换车上货物；离开页面、切后台与关闭游戏后再进入，车上货物原样保留。
- **车上提示**：车上有货时，装货区显示一句「车上的货已从仓库取出，移除或清空即放回仓库」（词条 `merchant.expedition.onCart`）。地图、页签、产线卡与仓库不加标记。
- **固定上下限**：进入远征页时记录生产总值 `P`（见 [3.1](#31-货值与门槛)）；页面停留期间门槛、满载、货值进度条与预计返还都按 `P` 显示，生产推进与换日不改变这些数值。
- **切换商路**：车上货物按清单顺序把各项件数夹到新路线下的可装上限，夹后为 0 的项移除，截掉的件数退回仓库；有货品被移除时显示短提示。
- **选货弹层**：仅列出「仓库现有＋车上同品件数」`> 0` 且符合该路线 `allowedTiers` 的品项。每行显示「最多可装 N 件 · 估值 X」，N 为该品项在当前车上货物下的可装上限（按仓库现有＋车上同品件数计算），X 为 N 件按无行情品质单价计算的估值；按 X 降序排列，同值按 `id` 字典序升序。点选品项装上车，默认件数为 `min(可装上限, max(1, 仓库现有＋车上同品件数 − 常驻保留量))`。再点该卡片，用现有进度条与 `1 / 25% / 50% / 100%` 快捷按钮调整数量。若选量动用仓库常驻保留量（按仓库现有＋车上同品件数判定），在槽位或底部显示简短保留量影响提示。
- **货值不足提示**：当前货值低于最低门槛时，底栏与出发确认弹窗共用提示「还差 X 达到门槛」，X 为门槛减当前货值。
- **320px 窄屏适配**：三格商路选择块等分宽度，徽标 `40×40` 居中，路线名与时长在徽标下方；货槽金额与操作按钮右对齐防裁切。

#### 状态 B：远征中（`state === 'active'`）
```text
┌──────────────────────────────────────┐
│ [徽标] 王都远贸 · 远征中              │
│ 剩余时间：05:18:42                    │  ← 实时倒计时
│ [████████░░░░░░░░░░░] 33%            │
├──────────────────────────────────────┤
│ 预计带回                              │
│ 货款金币          XXX                │
│ 普通研发点        XXX                │
│ 时空胶囊          XXX（仅 >0 时显示） │
└──────────────────────────────────────┘
```
- 无取消按钮，不显示装货区。
- 进度条下方显示「时空胶囊加速」按钮，按钮显示时空胶囊图标与所需胶囊数，规则见 [5.5](#55-时空胶囊加速)。

#### 状态 C：可领取（`state === 'ready'`）
```text
┌──────────────────────────────────────┐
│ [徽标] 王都远贸 · 商队已归来          │
├──────────────────────────────────────┤
│ 本次收获                              │
│ 货款金币          +XXX               │
│ 普通研发点        +XXX               │
│ 时空胶囊          +XXX（仅 >0 时显示）│
├──────────────────────────────────────┤
│         [    领取奖励    ]           │  ← 金色主按钮，点击提交 claimExpedition
└──────────────────────────────────────┘
```

### 6.3 多语言与文案规范
- 所有玩家可见文字写入全部已支持语言的 `src/locales/<lang>/merchant.js`（售庄提示写入对应 `estate.js` / `management.js`），经 `src/i18n` 读取；每条词条附用途与全角/半角上限注释。
- 文案保持简短直接，禁止堆砌机制说明长文。

---

## 7. 美术素材与绘图规格（需调用绘图技能）

- **绘图需求结论**：
  - **需新增绘制（3 张商路徽标图标）**：调用内置绘图技能（`image-generator`）绘制 1 张透明 2×2 网格原图（含 3 枚像素风商路徽标 + 1 留白格），使用 Node.js（`sharp`）裁切导出 3 张 `96 × 96` WebP 发布图，并经 `farm-art-review` 独立审图验收。
  - **直接复用（无需新画）**：货物图标复用 `public/wiki/icons/<ID>.webp`；金币/研发点/胶囊及行脚商摊车图标复用既有 `public/ui-icons/` 与大地图资源；不新增商队行进动画。

| 路线 ID | 徽标画面描述 | 源图与提示词路径 | 发布图路径 |
| --- | --- | --- | --- |
| `suburb` | 近郊集市：木质篷顶小推车与乡间路标（暖棕/草绿主色） | 透明 2×2 原图：`assets/source/ui-icons/raw/expedition-routes.png`（前 3 格依次为近郊/商港/王都，第 4 格留白）<br>提示词：`assets/source/ui-icons/expedition-routes-prompts.md` | `public/ui-icons/expedition-suburb.webp` |
| `harbor` | 临海商港：白帆木质商船与港湾灯塔（晴蓝/米白主色） | 同上 | `public/ui-icons/expedition-harbor.webp` |
| `capital` | 王都远贸：带金饰顶棚的远行商队马车与城门塔楼（暖金/绛红主色） | 同上 | `public/ui-icons/expedition-capital.webp` |

- **绘图与导出硬规格**（遵循 [界面图标规范](../assets.md#界面图标)）：
  1. **画风一致性**：像素风界面图标，清晰阶梯轮廓与离散明暗，与既有 `public/ui-icons/` 菜单图标视觉统一；禁止写实插画或带方框底板。
  2. **构图与留白**：透明背景，无烘焙外框或地面影，校正后主体占单格宽高的 `64%` 以内，四周留透明安全边。
  3. **导出规格**：单张 `96 × 96` 透明 PNG 裁切导出 WebP（有损质量 `70`、Alpha 质量 `100`）；页面卡片内以 `40 × 40` 逻辑像素展示。
  4. **审图与无回退**：通过 `farm-art-review` 核对 `40 × 40` 显示尺寸下的辨识度、三枚区分度及透明底干净度；加载失败或未就绪时留空不显示，**禁止**程序占位图回退。

---

## 8. 影响文件与任务拆分建议

实装时按以下互斥文件所有权拆卡：

1. **核心逻辑与存档卡**（`src/game/expedition.js`、`src/game/world.js`、存档读写与校验模块、运行时动作路由）：
   - 实现路线常量、报价/一键装货/出发/领取/日同步/售庄重置与存档校验迁移。
   - 联动行脚商管理员有效等级读取。
2. **商路徽标美术与审图卡**（`assets/source/ui-icons/raw/expedition-routes.png`、`public/ui-icons/expedition-*.webp`、`docs/art-reviews/`）：
   - 用绘图技能出图、Node.js（`sharp`）裁切导出并完成 `farm-art-review`。
3. **行脚商页与售庄 UI 卡**（`src/view/merchant-page.js`、行脚商路由/tab 切换状态、售庄确认弹窗与入口指示点）：
   - 扩展 `远征 ｜ 买入 ｜ 卖出` 三页签、三态布局、装货交互、倒计时/领奖视图与售庄提示。
4. **多语言词条卡**（全部已支持语言的 `src/locales/<lang>/merchant.js` 及售庄提示语言包）：
   - 按 `farm-i18n-text` 规范补齐全部文案与注释。

---

## 9. 验收清单

- [ ] 行脚商页面始终按 `远征 ｜ 买入 ｜ 卖出` 顺序显示三页签，未开放页签显示各自开放条件卡，未指定页签时默认打开「远征」，切换页签正常释放 `merchantHold`；远征开放后大地图摊车显示开摊模型。
- [ ] 三条路线均接受一、二、三级货，装货种类不设上限。
- [ ] 装货估值使用无行情品质单价，不受当日行情涨跌影响；货值低于 `V_min` 不可发车，超过 `V_cap` 按 `V_cap` 封顶。
- [ ] 一键装货避开仓库常驻保留量，排除已接受订单商品与「排产」徽章产线产物，按成交倍率升序装货。
- [ ] 行脚商好感 0–10 级使远征普通研发点与时空胶囊按 `+3L%` 向下取整加成，金币返还不变；出发前预览与领取实发严格一致。
- [ ] 离线推进 `world.clockMs` 正常推进远征进度；时空胶囊快进生产建筑不推进远征倒计时。
- [ ] 每日发车上限 3 次，自然日向前切换刷新，日期回拨不刷新；跨周目保留 `usedToday`。
- [ ] 远征金币计入 `stats.revenue` 与 `stats.lifetimeRevenue`；远征金币与扣货不计入 `productionValue`、`T`、活动权益、`stats.warehouseRevenue`、`merchant.sales`、`merchant.directSales`、`stats.sold` 与首次出货。
- [ ] 售庄确认弹窗按 `idle / active / ready` 显示对应提示；售庄清空 `active` 并保留 `day` 与 `usedToday`。
- [ ] 含 `expedition` 的主档与导出可正常保存/回读，缺 `expedition` 的旧档可无损迁移。
- [ ] 装货、改件数、移除、清空与一键装货立即整单替换车上货物并存档；离开页面、切后台、关闭游戏后车上货物保留；出发使用车上货物且不再扣仓库；出售庄园清除车上货物；生产、订单交付、仓库贩卖、行脚商卖出与管理员送礼不动车上货物。
- [ ] 进入远征页后门槛、满载、进度条与预计返还按进页时的生产总值固定，页面停留期间与换日不变，出发按该值结算。
- [ ] 车上有货时远征页装货区显示「车上的货已从仓库取出，移除或清空即放回仓库」。
- [ ] 远征中按剩余时间每开始 1 分钟 100 个胶囊加速，扣胶囊与发放锁定奖励在同一事务；任务管理员好感不改变价格；世界时钟与 `usedToday` 不变；持有不足时禁用。

---

## 10. 实装差异与衔接

- 远征普通研发点写入 `world.basicResearchPoints`；仓库中 `world.researchPoints` 为高级研发点。第 1 节与 5.2 节已按实装修正。
- 有待领取奖励时，从大地图摊车、右上菜单或角色页入口进入行脚商，直接打开「远征」页签（用户 2026-12-11 确认保留）。
- 出发确认弹窗不显示「报价已更新」提示（用户要求移除）：报价变化时直接刷新货值、奖励与留存影响；出发重核失败时只保留最新预览。
- 一键装货无候选时保留当前清单并提示。
- 货值进度条在最低门槛处画刻度，条下显示「门槛 X · 满载 Y」（见 6.2 状态 A）。待发车底栏标题为「预计返还」，远征中卡片标题为「预计带回」。
- 页签顺序为「远征 ｜ 买入 ｜ 卖出」（用户要求远征在最前）。未指定页签时默认打开「远征」（用户要求），有待领取奖励时从入口进入同样打开「远征」。「行脚商已换货」提示只在买入或卖出页打开时触发。
- 货架换货不打断远征页签；远征装货与报价独立于货架换货。
