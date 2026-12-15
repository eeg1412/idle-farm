# 2026-12-14 每日任务与成就式样书

本文是面向实现代理的正式式样书。所有 ID、数值、字段名、调用位置、界面行为和素材规格均为强制要求。未列明允许改变的现有行为一律保持不变。

## 1. 用户目标

用户原话如下：

- 「现有的任务系统中的长期任务，与其说是长期任务不如说是成就。那么请将当前的任务中的长期任务部分挪到 经营->成就」
- 「任务这边用日常任务来顶替原来长期任务的定位。所谓的日常任务就是每个自然日不管玩家是否完成了多少都强制更换。」
- 「你需要设计一套覆盖当前游戏的日常任务的内容和奖励，每天随机3件。」
- 「研发100 和 研发200 属于同类成就，对于同类成就的未完成，应该只显示最接近的成就。」
- 「项目追加了许多新的玩法了，需要增加新的成就」
- 「如果需要增加图标素材的，请一并附上图标的设计」

## 2. 已定方案

PM 在上一轮列出 14 项默认方案。用户没有提出异议，并指示编写式样书。以下为定稿：

1. 原 42 项长期任务整体改为成就。ID、完成条件、奖励数值和产值门槛不变，达成时仍自动到账。
2. 旧存档沿用 `taskRewards` 回执。已领取的长期任务直接显示为已达成成就，不补发，也不重复发放。
3. 「未达成」页签中，每个系列只显示第一个未达成的档位。「已达成」页签列出全部已达成档位。
4. 经营页在「角色管理」之后新增「成就」卡（用户 2026-12-14 指定位置），右上菜单可直达。成就卡不带「前往」按钮，也不带「？」讲解。成就不设红点提示（用户 2026-12-14 指定）。
5. 新增 42 项成就，覆盖订单、挑战订单、远征、行脚商、行情、时空胶囊、庄园拾遗、管理员好感、每日任务，以及四行业融合商品、永久产线扩建、订单排产与回礼（后四个系列为用户 2026-12-14 追加确认）。新成就不发金币，只发普通研发点和时空胶囊。
6. 每日任务以设备当地自然日换日，与行情、订单、行脚商一致。离线超过代管时长时直接切到当天，跳过的日期不补发。
7. 入门主线完成后开放每日任务，入门期间不显示。
8. 每日任务每项发固定的普通研发点和时空胶囊。三项全部完成后，另发一次全清奖励。每日任务不发金币。
9. 每日任务达标即自动到账，与现有任务、成就一致，不设领取按钮（用户 2026-12-14 指定）。
10. 只抽当前已开放的玩法。目标全部为固定次数。同一天的 3 项任务不重复同一类别。
11. 进度只统计抽出之后发生的成功经营事件。出售庄园后，当天的任务和进度保留。
12. 任务页按「入门主线 → 产业支线 → 今日任务」排列，「未完成」页签改名为「当前」（用户 2026-12-14 指定）。每日任务卡带「前往」按钮，不带「？」讲解，显示换日倒计时，不参与管理员横幅的动态指导。
13. 以 `docs/game-design.md` 和代码为准，修正 `AGENTS.md` 中长期任务的项数与合计。
14. 先交付本式样书，再按任务卡分派实现。
15. 新手任务未覆盖的新玩法补为 9 项产业支线任务（用户 2026-12-14 要求，见 §5）。
16. 「庄园拾遗」是文档与代码的内部名称，游戏界面从未向玩家显示。玩家可见的任务、成就与台词文字一律称「气球木匣」（用户 2026-12-14 确认）；ID、类别名与文档名称不变。

## 3. 成就

### 3.1 范围与 ID

成就由两部分组成，现行目录 925 项时共 84 项：

- **迁移成就**：`src/game/objectives.js` 中原 `longTerm` 列表的 42 项（固定 37 项，加图鉴 500–900 五档）。ID、计数函数、目标、奖励与 `taskProductionGates` 均不变。
- **新增成就**：§3.3 列出的 42 项。

成就继续使用 `world.taskRewards` 作为领取回执，并在 `settleTaskRewards` 中与入门主线、产业支线同一次结算。所有新增 ID 都必须登记到 `taskCoinRewards`（金币为 `0n`），否则 `src/platform/world-save.js` 的 `taskRewardIds` 校验会拒绝这些回执。

代码改动要求：

- `objectives.js` 中的 `longTerm` 改名为 `achievements`。每项元组追加系列键，形式为 `[id, destination, count, required, branch, series]`。
- `objectives(world)` 的返回值由 `{ guide, active, long }` 改为 `{ guide, active, achievements }`。现有调用方要同步修改：`src/view/management-pages.js:786` 和 `scripts/lib/time-cost-scenarios.mjs:407-411`。

### 3.2 系列与显示规则

**系列键**

| 系列键 | 成员（按目标升序） |
| --- | --- |
| `collection` | collection100 … collection900（随目录档位增加） |
| `qualityDraws` | qualityCollection(6)、quality25(30)、quality50(120)、qualityMaster(360)、quality200(1,080)、quality400(3,240) |
| `facilityLevel` | facilityLevel50、100、200、400 |
| `stationLevel` | stationLevel10、50、100、200 |
| `techLevel` | techLevel25、100、300、600、900、1200 |
| `runs` | runs5、20、50、100 |
| `orders` | orders10、100、500、2000 |
| `challenges` | challenge5、20、50 |
| `expeditions` | expedition1、10、50、200 |
| `merchantTrades` | merchant10、100、500 |
| `marketSales` | marketSale10、100、500 |
| `capsulesSpent` | capsule10k、100k、1m |
| `surprises` | surprise10、100、500 |
| `affinityAny` | affinityAny5、affinityAny10 |
| `affinityAll` | affinityAll5、affinityAll10 |
| `dailyClears` | daily7、30、100、365 |
| `lineExpansion` | lineExpansion10、100、300、600 |
| `orderPlans` | orderPlans10、100、500 |
| `returnGifts` | returnGifts10、100、365 |

moreFields、farmIncome、recipeCollection、milleCrepe、threeSectorGift、livestockTop、fishTop、miningTop、miningProduct、fourSectorProduct 这 10 项各自独立成系列，系列键等于各自的 ID。

**显示规则**

- **「未达成」页签**：按 `achievements` 列表顺序，取每个系列中第一个 `done === false` 的成员。系列内成员按 `required` 升序排列；`qualityDraws` 按上表的抽数升序。`runs` 系列的成员次数已达标但产值门槛未达时，`done` 仍为 false，所以该成员仍是本系列当前显示的档位，奖励行之后照常显示「需累计产值 X」。
- **「已达成」页签**：按列表顺序列出全部 `done === true` 的成员。

### 3.3 新增成就

新增成就全部不发金币、不发高级研发点、不设产值门槛。奖励单位分别为普通研发点和时空胶囊（个）。

| ID | 系列 | 完成条件（计数 ≥ 目标） | 目标 | 普通研发点 | 胶囊 | 卡片配图 |
| --- | --- | --- | ---: | ---: | ---: | --- |
| orders10 | orders | `stats.ordersCompleted` | 10 | 300 | 1,000 | `objectives/orders10` |
| orders100 | orders | 同上 | 100 | 500 | 2,000 | `objectives/orders100` |
| orders500 | orders | 同上 | 500 | 800 | 4,000 | `objectives/orders500` |
| orders2000 | orders | 同上 | 2,000 | 1,000 | 8,000 | `objectives/orders2000` |
| challenge5 | challenges | `challengeCapsuleItems.length` | 5 | 300 | 1,000 | `objectives/challenge5` |
| challenge20 | challenges | 同上 | 20 | 500 | 2,000 | `objectives/challenge20` |
| challenge50 | challenges | 同上 | 50 | 800 | 4,000 | `objectives/challenge50` |
| expedition1 | expeditions | `achievementStats.expeditions` | 1 | 300 | 1,000 | `objectives/expedition1` |
| expedition10 | expeditions | 同上 | 10 | 500 | 2,000 | `objectives/expedition10` |
| expedition50 | expeditions | 同上 | 50 | 800 | 4,000 | `objectives/expedition50` |
| expedition200 | expeditions | 同上 | 200 | 1,000 | 8,000 | `objectives/expedition200` |
| merchant10 | merchantTrades | `achievementStats.merchantTrades` | 10 | 300 | 1,000 | `objectives/merchant10` |
| merchant100 | merchantTrades | 同上 | 100 | 500 | 2,000 | `objectives/merchant100` |
| merchant500 | merchantTrades | 同上 | 500 | 800 | 4,000 | `objectives/merchant500` |
| marketSale10 | marketSales | `achievementStats.marketSales` | 10 | 300 | 1,000 | `objectives/marketSale10` |
| marketSale100 | marketSales | 同上 | 100 | 500 | 2,000 | `objectives/marketSale100` |
| marketSale500 | marketSales | 同上 | 500 | 800 | 4,000 | `objectives/marketSale500` |
| capsule10k | capsulesSpent | `achievementStats.capsulesSpent` | 10,000 | 300 | 1,000 | `objectives/capsule10k` |
| capsule100k | capsulesSpent | 同上 | 100,000 | 500 | 2,000 | `objectives/capsule100k` |
| capsule1m | capsulesSpent | 同上 | 1,000,000 | 800 | 4,000 | `objectives/capsule1m` |
| surprise10 | surprises | `estateSurprise.sequence` | 10 | 300 | 1,000 | `objectives/surprise10` |
| surprise100 | surprises | 同上 | 100 | 500 | 2,000 | `objectives/surprise100` |
| surprise500 | surprises | 同上 | 500 | 800 | 4,000 | `objectives/surprise500` |
| affinityAny5 | affinityAny | 13 个角色中 `managerAffinityLevel(affinity)` 的最大值 | 5 | 300 | 1,000 | `objectives/affinityAny5` |
| affinityAny10 | affinityAny | 同上 | 10 | 500 | 2,000 | `objectives/affinityAny10` |
| affinityAll5 | affinityAll | 13 个角色中 `managerAffinityLevel(affinity)` ≥ 5 的个数 | 13 | 800 | 4,000 | `objectives/affinityAll5` |
| affinityAll10 | affinityAll | 13 个角色中 `managerAffinityLevel(affinity)` ≥ 10 的个数 | 13 | 1,000 | 8,000 | `objectives/affinityAll10` |
| daily7 | dailyClears | `achievementStats.dailyClears` | 7 | 300 | 1,000 | `objectives/daily7` |
| daily30 | dailyClears | 同上 | 30 | 500 | 2,000 | `objectives/daily30` |
| daily100 | dailyClears | 同上 | 100 | 800 | 4,000 | `objectives/daily100` |
| daily365 | dailyClears | 同上 | 365 | 1,000 | 8,000 | `objectives/daily365` |
| fourSectorProduct | fourSectorProduct | `stats.produced` 中 `sources.length ≥ 4` 的商品产出合计（现行目录 14 种：PM21–PM23、PM74–PM83、PM95） | 1 | 1,000 | 3,000 | `objectives/fourSectorProduct` |
| lineExpansion10 | lineExpansion | `lineTechKeys` 六项（cropLines、livestockLines、fishLines、miningLines、processorLines、refineryLines）的 `world.tech` 等级合计 | 10 | 300 | 1,000 | `objectives/lineExpansion10` |
| lineExpansion100 | lineExpansion | 同上 | 100 | 500 | 2,000 | `objectives/lineExpansion100` |
| lineExpansion300 | lineExpansion | 同上 | 300 | 800 | 4,000 | `objectives/lineExpansion300` |
| lineExpansion600 | lineExpansion | 同上（六项满级合计 600） | 600 | 1,000 | 8,000 | `objectives/lineExpansion600` |
| orderPlans10 | orderPlans | `achievementStats.orderPlans`（§5.2） | 10 | 300 | 1,000 | `objectives/orderPlans10` |
| orderPlans100 | orderPlans | 同上 | 100 | 500 | 2,000 | `objectives/orderPlans100` |
| orderPlans500 | orderPlans | 同上 | 500 | 800 | 4,000 | `objectives/orderPlans500` |
| returnGifts10 | returnGifts | `achievementStats.returnGifts`（§5.2） | 10 | 300 | 1,000 | `objectives/returnGifts10` |
| returnGifts100 | returnGifts | 同上 | 100 | 500 | 2,000 | `objectives/returnGifts100` |
| returnGifts365 | returnGifts | 同上 | 365 | 800 | 4,000 | `objectives/returnGifts365` |

**计数说明**

- 「13 个角色」指 `managerIds` 的全部 13 项（12 个岗位加夜班代工机器人）。好感等级读取原始好感 `roles[id].affinity`，不使用 10 级封顶的有效等级。
- affinityAll5 与 affinityAll10 的进度显示「满足条件的角色数 / 13」，条件文案里写出等级（见 §9）。
- 新增成就按出现顺序追加在 `achievements` 列表末尾，顺序同上表。
- fourSectorProduct 的奖励与三行业产品成就 threeSectorGift 的普通研发点、胶囊相同。fourSectorProduct 与 lineExpansion 系列读取已存档的数据，旧档直接生效；orderPlans、returnGifts 系列从 0 起算。
- `taskArt`（`management-pages.js:688`）要登记全部 42 项配图。`time-capsule` 通过 `resourceIconKeys` 从 `wiki/icons/` 加载；`task-surprise` 加入 `uiIconKeys`，从 `ui-icons/` 加载。所有新增成就图标使用 `objectives/<id>`，详见 §10。

**存量数据**

- 已有数据的计数（`ordersCompleted`、`challengeCapsuleItems`、`estateSurprise.sequence`、好感）对旧档直接生效，读档后的下一次成功提交即点亮并发奖。
- `achievementStats` 的各项（含 §5.2 新增的两项）为本版新增的统计，旧档一律从 0 起算，不补算历史。

### 3.4 账户统计 `achievementStats`

`world.achievementStats` 是账户级字段，出售庄园时保留，共七项，均为 BigInt。下表列出其中五项，`orderPlans` 与 `returnGifts` 见 §5.2：

| 字段 | 增加时机（在该函数的成功分支内、同一事务） | 增量 |
| --- | --- | --- |
| `expeditions` | `payExpedition`（`expedition.js:318`；claimExpedition 与 rushExpedition 都经过这里） | 1 |
| `merchantTrades` | `buyMerchant` 成功、`sellMerchant` 成功 | 每次 1 |
| `marketSales` | `sellBatch` 成功，且本次 `quotes` 中至少一项在扣库存之前 `marketRate(world, id) > 0` | 每次调用 1 |
| `capsulesSpent` | `useCapsules` 成功（`capsules`）；`rushOrder` 返回 true（`cost`）；`rushChallengeCooldown` 成功（`cost`）；`rushExpedition` 成功（`cost`） | 实际扣除的胶囊数 |
| `dailyClears` | `settleDailyTasks` 发放全清奖励时（§4.5） | 1 |

补充规则：

- `rushOrder` 失败时会回滚 `capsules`，这种情况不计数。
- 开发测试发放（`grantDevelopmentTools`）不调用上述函数，因此不改变 `achievementStats`。
- `sell` 内部调用 `sellBatch`，一次 `sell` 只计 1 次。

### 3.5 结算与 Toast

`settleTaskRewards` 的结算范围与时机不变：入门主线、产业支线和成就三类一起结算，结果写入 `taskRewards`。

返回值在原有合计之外，增加按类别拆分的两组数据：

```js
{ ids, coins, researchPoints, basicResearchPoints, capsules, capsuleOverflow,
  task: { ids, coins, researchPoints, basicResearchPoints, capsules },
  achievement: { ids, coins, researchPoints, basicResearchPoints, capsules } }
```

- `task` 组统计入门主线和产业支线，`achievement` 组统计成就。
- 两组中各数值之和等于顶层对应字段。

`progressToast`（`main.js:365`）按类别分组显示奖励：

- `task` 组的标签沿用 `boot.toast.taskRewards`。
- `achievement` 组使用新键 `boot.toast.achievementRewards`，标签为「成就达成」。
- 每组只在有大于 0 的奖励项时显示。
- 奖励项顺序与格式沿用 `taskRewardItems`：金币、高级研发点、普通研发点、时空胶囊。

入门主线完成时的 Toast 文字由 `boot.toast.longGoals`（「长期目标已开放」）改为新键 `boot.toast.dailyTasks`（「每日任务已开放」）。删除全部 12 种语言中的 `longGoals` 键，并把 `main.js:76` 的常量改名为 `dailyTasksToast`。

### 3.6 红点

成就不设红点提示（用户 2026-12-14 指定）。不新增已查看记录字段与相关动作。经营木牌、右上菜单「经营」「成就」两格与经营页「成就」卡的红点条件都不因成就改变；回礼红点的现有条件保持不变。成就达成时的提示只有 §3.5 的「成就达成」Toast。

### 3.7 成就页界面

**路由与导航**

- 页面键为 `成就`，网址 `#/achievements`。页签为「未达成」「已达成」，`?tab=` 取值分别为 `active`、`done`；没有有效页签时打开「未达成」。切换页签时替换当前浏览器记录，并回到列表顶部。
- 需要登记的位置：
  - `src/view/canvas-ui.js` 的 `pages`：插在 `角色管理` 之后，右上菜单中「成就」格紧随「角色管理」格。
  - `menuIcons`：`成就: 'menu-achievements'`。
  - `defaultParent` 名单：加入 `成就`，父页为 `经营`。
  - `src/view/navigation.js` 的 `routes`：`成就: ['achievements', { 未达成: 'active', 已达成: 'done' }]`。
  - `src/i18n/nav-text.js` 的 `pageKeys`，以及各语言 `nav.js` 中的页面名。
  - 经营页 `managementEntries`：在 `角色管理` 之后插入 `{ page: '成就', icon: 'menu-achievements', description: 'management.hub.achievements' }`。

**页顶与管理员**

- 页顶由庄园管理员讲页面介绍。需要登记 `managerPages`、`estateIntroductionPages`、`introductionKeys`（键名 `achievements`），并在 12 种语言的 `help.js` 中提供 robot、female、male 三套介绍。
- 介绍下方显示标题行「已达成 {count} / {total}」：`count` 为已达成成就数，`total` 为成就总数（现行 84）。标题行下方是吸顶分段页签。

**成就卡**

- 布局与任务卡相同：左侧配图（`taskArt`）、标题、完成条件、奖励行、进度行。标题与条件读取 `game.objective.<id>`。
- 奖励行与任务卡一致，未达成时为灰色；`techLevel1200` 达成后仍不显示奖励行。
- 进度行显示「当前 / 目标」，已达成时显示「目标 / 目标」。
- 已达成且有时间记录的成就，在完成条件下方、奖励行上方显示一行「达成于 {time}」（§3.8）。未达成的成就和没有时间记录的旧成就不显示该行。
- 未达成卡的进度行不显示按钮。已达成卡显示禁用按钮「已达成」，点击时的浮动提示为「这个成就已经达成了」。

**空状态**

两个页签的空状态分别为「全部成就已达成。」「暂无已达成成就。」，图标为 `menu-achievements`。

**任务页的对应调整**

- 「当前」页签（原「未完成」，见 §4.6）不再列出成就。
- 「已完成」页签只列入门主线与已显示的产业支线。
- 原有的 `featuredGoals` 排序保持不变。
- 「？」按钮和 `fromTask` 的判定由「非长期任务」改为「入门主线或产业支线」。

### 3.8 达成时间

用户要求：已达成的成就显示达成时间（2026-12-14）。

- 新增账户级字段 `world.achievementTimes`，类型为对象，键为成就 ID，值为毫秒时间（非负安全整数）。出售庄园时保留。
- `settleTaskRewards` 在把某项成就 ID 首次写入 `taskRewards` 的同一次结算中，写入 `achievementTimes[id] = world.wallAnchorMs`。游戏逻辑不读取真实时钟，时间取当次提交的墙钟锚点，即奖励到账的时刻。
  - 离线期间达成的成就，在回到游戏后结算的那次提交中写入时间。
  - 入门主线与产业支线不记录时间。
- 旧档中已领取、但没有时间记录的成就不补造时间，卡片不显示时间行。这与[出售庄园历史](2026-11-19-manager-expansion.md)不补造旧时间的做法一致。
- 显示格式与出售庄园历史相同：本地时间 `YYYY-MM-DD HH:mm`，直接复用 `src/view/management-records.js:90` 导出的 `saleDate`，文案为「达成于 {time}」。

## 4. 每日任务

### 4.1 开放与换日

新增账户级字段 `world.dailyTasks`，出售庄园时保留：

```js
{ day: 'YYYY-MM-DD' | null, tasks: [{ id, progress, rewarded }], bonusRewarded: boolean }
```

- `progress` 为 0 至该任务目标的整数（number）。
- `rewarded` 表示该任务奖励已到账，`bonusRewarded` 表示全清奖励已到账。
- `tasks` 为空数组时 `day` 必为 null；`tasks` 非空时恰好 3 项，且 ID 互不相同。

新增 `synchronizeDailyTasks(world, day)`，按顺序执行：

1. `day` 无效（`validCalendarDay` 不成立）时不处理。
2. `activeGuideTask(world) !== null`（入门主线未完成）时不处理。
3. `world.dailyTasks.day === null` 或 `day > world.dailyTasks.day` 时，先调用一次 `settleDailyTasks(world)`（§4.5），把旧日已达标但尚未到账的奖励结算入账，再按 §4.3 为 `day` 抽取 3 项任务。写入时 `progress` 全为 0、`rewarded` 全为 false、`bonusRewarded` 为 false。旧日未达标的进度随之清除。
4. 其余情况不处理。系统时间回拨不会回退日期，也不会重抽。

调用位置：

- `synchronizeWorldCalendar`（`world.js:782`）的最后一步，即 `synchronizeManagerCalendar` 之后。这样抽取时读取的是当天行脚商货架和当天回礼状态。
- `commit`（`main.js:270`）中，按「`settleDailyTasks` → `settleTaskRewards` → `synchronizeDailyTasks`」的顺序，以 `localCalendarDay(draft.wallAnchorMs)` 调用一次。这样入门主线完成的那次提交就立即抽出当天任务。

`advanceWorld` 内部的午夜步进不调用 `synchronizeDailyTasks`，因为每日任务只统计 §4.4 列出的玩家操作，离线完工不产生每日进度。离线超过代管时长的情况由 `updateWorldWallTime` 末尾的 `synchronizeWorldCalendar(world, now)` 直接切到当天，跳过的日期不补抽。

### 4.2 任务池

奖励为每项普通研发点 150 和时空胶囊 200，全清奖励为普通研发点 300 和时空胶囊 600。每日任务不发金币、不发高级研发点，不乘普通研发点倍率。

| ID | 类别 | 条件 | 目标 | 抽取资格（抽取时刻判定） | 前往 | 配图 |
| --- | --- | --- | ---: | --- | --- | --- |
| dailyOrders | 订单 | 交付订单 | 2 | 始终 | 订单中心 | `objectives/dailyOrders` |
| dailySell | 仓库 | 在仓库出售 | 3 | 始终 | 仓库 | `objectives/dailySell` |
| dailyMarket | 仓库 | 在仓库出售涨价物品 | 1 | `marketIsActive(world)` 为真 | 仓库 | `objectives/dailyMarket` |
| dailyResearch | 研究 | 研究抽取 | 5 | 始终 | 研究 | `objectives/dailyResearch` |
| dailyUpgrade | 升级 | 升级设施或工位 | 3 | 始终 | 庄园 · 田地 | `objectives/dailyUpgrade` |
| dailyCapsules | 胶囊 | 消耗时空胶囊 | 500 | `world.capsules ≥ 500n` | 庄园 · 田地 | `objectives/dailyCapsules` |
| dailyGift | 角色 | 向角色送礼 | 3 | 始终 | 角色管理 | `objectives/dailyGift` |
| dailyReturn | 角色 | 领取回礼 | 1 | 至少一个角色的 `managerStatus(world, id)?.claim` 为真 | 角色管理 | `objectives/dailyReturn` |
| dailyMerchant | 行脚商 | 与行脚商买卖 | 1 | `merchantStatus(world).lockedReason === undefined` | 行脚商 | `objectives/dailyMerchant` |
| dailyExpedition | 行脚商 | 派出远征 | 1 | `expeditionStatus(world).unlocked` 为真 | 行脚商 · 远征 | `objectives/dailyExpedition` |
| dailySurprise | 拾遗 | 在大地图点开气球木匣 | 2 | 始终 | 庄园（大地图） | `task-surprise`（新图标） |

- 「始终」可抽的类别有订单、仓库、研究、升级、角色、拾遗，共 6 类，因此每天必定抽满 3 项。
- 全清奖励卡的配图为 `objectives/bonus`。
- 任务池定义放在新模块 `src/game/daily-task-pool.js` 中（见 §4.4）。界面的「前往」目的地与配图登记在视图层。

### 4.3 抽取算法

1. 按 §4.2 表格顺序筛出抽取资格成立的任务，得到候选列表。
2. 创建随机流 `rng = accountRandom(world.accountSeed, 'daily-tasks:' + day, 0n)`。
3. 重复 3 次：
   - 从候选列表中取第 `Number(rng(BigInt(候选数)))` 项，加入结果。
   - 从候选列表中移除与它同类别的全部任务。
4. 结果按抽中顺序保存。

随机流固定序号为 `0n`，因此同一天的结果与出售庄园次数无关。该随机流不消费、也不扰动其他任何随机流。不使用 `Math.random()`。

### 4.4 进度计数

新模块 `src/game/daily-task-pool.js` 不导入其他模块，导出以下内容：

- `dailyTaskPool`：冻结的任务表，字段为 `id`、`category`、`target`、`basicResearchPoints`、`capsules`。
- `dailyBonusReward`：全清奖励。
- `recordDailyEvent(world, id, amount)`：找到 `world.dailyTasks.tasks` 中 ID 匹配的项，把 `progress` 增加 `amount`，并以目标封顶。ID 不在今日任务中时不做任何事。`amount` 以 number 传入。
- `recordAchievementStat(world, key, amount)`：BigInt 累加。

各业务函数在成功分支内、与该操作同一事务调用 `recordDailyEvent`：

| 任务 | 调用位置 | amount |
| --- | --- | --- |
| dailyOrders | `deliverOrder`（`orders.js:596`）成功；`deliverOfferedOrder` 经由它计入，只计一次 | 1 |
| dailySell | `sellBatch` 成功 | 1 |
| dailyMarket | `sellBatch` 成功，且满足 §3.4 中 `marketSales` 的同一条件 | 1 |
| dailyResearch | `drawQuality` 成功 | 本次抽数 `offer.count` |
| dailyUpgrade | `upgradeFacility`、`upgradeStation`、`upgradeProductionBatch` 成功 | 每次 1 |
| dailyCapsules | 与 §3.4 中 `capsulesSpent` 相同的四个位置 | 实际扣除的胶囊数，按 number 传入（单次扣除上限为 12,000，可安全转换） |
| dailyGift | `giftManager` 成功；`giftAllManagers` 对每份礼物调用 `giftManager`，按份计数 | 每份 1 |
| dailyReturn | `claimManagerGift` 成功；`claimAllManagerGifts` 对每个角色调用它，按角色计数 | 每次 1 |
| dailyMerchant | `buyMerchant`、`sellMerchant` 成功 | 每次 1 |
| dailyExpedition | `startExpedition` 成功 | 1 |
| dailySurprise | `claimEstateSurprise` 成功 | 1 |

补充规则：

- `giftAllManagers` 会先在模拟世界上调用 `giftManager` 校验，这部分计数随模拟世界一起丢弃，只有真实世界上的调用生效。
- `rushOrder` 只在返回 true 时计数。
- 每日任务与成就统计只跟随成功经营事件，在同一事务中提交，失败的操作不留下计数。
- 开发测试发放不调用以上函数。

### 4.5 自动结算

每日任务与成就一样，达标即自动到账，不设领取按钮、不新增领取动作。

新增 `settleDailyTasks(world)`，按顺序执行：

1. 对今日每项 `progress === target` 且 `rewarded === false` 的任务：`basicResearchPoints += 150n`，以 `grantCapsules(world, 200n)` 发放胶囊，并置 `rewarded = true`。
2. 若今日 3 项都已达标且 `bonusRewarded === false`：`basicResearchPoints += 300n`，以 `grantCapsules(world, 600n)` 发放胶囊，置 `bonusRewarded = true`，并令 `achievementStats.dailyClears += 1n`。
3. 返回 `{ ids, bonus, basicResearchPoints, capsules }`。`ids` 是本次到账的任务 ID，`bonus` 表示全清奖励是否在本次到账。没有任何奖励到账时，`ids` 为空数组。

调用位置：

- `commit`（`main.js:270`）中 `settleTaskRewards` 之前（顺序见 §4.1）。全清使 `dailyClears` 增加的那次提交，可以在同一次 `settleTaskRewards` 中点亮 daily7 等成就。
- `synchronizeDailyTasks` 换日前（见 §4.1 第 3 步）。这一调用的结果不显示 Toast。正常游玩时，每次达标都在该动作自身的 `commit` 中结算，所以换日前不存在未到账的奖励；这一调用只是为了保证奖励不会因换日丢失。

**结算时机**：奖励与使进度达标的那次成功经营动作在同一次 `commit` 中提交，失败保存时一并回滚。读档、导入与进度查询不结算。

**Toast**：`commit` 返回的 Toast 增加「每日奖励」组，标签为新键 `boot.toast.dailyRewards`，奖励项格式沿用 `taskRewardItems`，只在 `basicResearchPoints` 或 `capsules` 大于 0 时显示。分组顺序为：任务奖励、每日奖励、成就达成。

### 4.6 任务页界面

**页签改名**：任务页的「未完成」页签改名为「当前」（用户 2026-12-14 指定）。只改两条显示文字：`management.tasks.tabs.open` 与 `nav.tasksActive`。代码内部的页签键 `未完成`（`src/view/management-pages.js:715` 的 `taskTabs`、`src/view/navigation.js:13` 的路由、`src/i18n/nav-text.js:31` 的映射）和网址参数 `?tab=active` 都不变；「已完成」页签不变。

**入门期间**：「当前」页签只显示未完成的入门任务和已显示的产业支线，不显示今日任务。

**入门主线完成后**的「当前」页签：

1. 先列未完成的产业支线（现有排序不变）。
2. 其后是标题行「今日任务」，右侧显示「{time}后刷新」。`time` 为距下一个当地自然日零点的剩余时间，按[数字显示](../ui/numbers.md)的时长格式，用设备当前时间计算，只用于显示。
3. 标题行之后依次显示今日 3 张任务卡和 1 张全清卡。已完成的卡片留在列表中，不移出。

**每日任务卡**：布局同任务卡。

- 标题与条件读取 `game.daily.<id>.title`、`game.daily.<id>.condition`。
- 奖励行显示普通研发点和胶囊，规则同任务卡：未到账时为灰色。
- 进度行显示「progress / target」，按钮按状态变化：
  - 未完成：「前往{place}」，导航到 §4.2 的目的地。不带 `fromTask`，不触发前往演出。
  - 已完成：禁用的「已完成」，浮动提示沿用 `management.tasks.alreadyDone`。

**全清卡**：

- 标题与条件读取 `game.daily.bonus.title`、`game.daily.bonus.condition`。
- 进度为「已完成项数 / 3」。
- 未满 3 项时，进度行不显示按钮。全清奖励到账后，显示禁用的「已完成」。

**「已完成」页签**：不显示每日任务。

**不变的部分**：

- 每日任务卡与全清卡不显示「？」按钮。
- 任务管理员横幅的动态指导与庄园地图任务气泡只讲入门主线和产业支线，保持现状。
- 页顶的待领时空胶囊标题行保持现状。

## 5. 产业支线补充

### 5.1 覆盖核对

用户要求：「增加了一些新的玩法，但是新手任务似乎也没有覆盖，你看看是否全覆盖 没有的话要加上」。

PM 对照入门主线 17 项与产业支线 19 项（`objectives.js` 的 `mainGuide`、`introductionBranches`）逐项核对：

**已覆盖**：种植、加工、商品、研究抽取、订单交付、仓库出售、扩建、升级、换种、留存数量、工位、图鉴、畜牧、水产、矿业、复合商品、出售庄园、经营改良、代管时长。

**未覆盖**：订单排产、挑战订单、远征、行脚商买卖、市场行情、角色送礼、回礼、时空胶囊加速、庄园拾遗。

本节为这 9 项各补一项产业支线任务。

以下玩法不单独新增任务：

| 玩法 | 不新增的原因 |
| --- | --- |
| 永久产线扩建 | 属于经营改良，已由 `firstTech` 覆盖 |
| 料坊／工房独立提速 | 属于经营改良，已由 `firstTech` 覆盖 |
| 品质提升 | 与研究抽取是同一动作，已由 `breadRecipe`、`firstSeed`、`recipeTrio` 覆盖 |
| 订单检查点加速、挑战冷却加速、远征加速 | 都是消耗时空胶囊的操作，由 `firstCapsule` 的计数口径覆盖 |

### 5.2 新增支线任务

**分组**：新增 3 个支线分组「订单」「行商」「角色」，插在现有「复合」与「经营」之间。`introductionBranches` 的顺序为：畜牧、水产、矿业、复合、订单、行商、角色、经营。各组内顺序同下表。

**显示与结算**：与现有支线相同。首次成功出货（`stats.sold > 0`）后显示，达成即自动到账，回执写入 `taskRewards`，出售庄园后保留。

**奖励**：每项不发金币、不发高级研发点，发普通研发点 500 和时空胶囊 500。由于金币为 0，不进入 `coinCaps` 与 `task-coin-caps.json`；但 ID 仍要登记到 `taskCoinRewards`，值为 `0n`。

| 分组 | 序 | ID | 名称 | 完成条件 | 目的地 | 配图 |
| --- | ---: | --- | --- | --- | --- | --- |
| 订单 | 1 | orderPlan | 订单排产 | `achievementStats.orderPlans ≥ 1` | 订单中心 | `objectives/orderPlan` |
| 订单 | 2 | firstChallenge | 完成挑战订单 | `challengeCapsuleItems.length ≥ 1` | 订单中心 | `objectives/firstChallenge` |
| 行商 | 1 | firstExpedition | 完成一次远征 | `achievementStats.expeditions ≥ 1` | 行脚商 · 远征 | `objectives/firstExpedition` |
| 行商 | 2 | merchantTrade | 与行脚商交易 | `achievementStats.merchantTrades ≥ 1` | 行脚商 · 买入 | `objectives/merchantTrade` |
| 行商 | 3 | marketSale | 逢涨出货 | `achievementStats.marketSales ≥ 1` | 仓库 | `objectives/marketSale` |
| 角色 | 1 | firstGift | 给角色送礼 | 13 个角色中至少一个 `roles[id].affinity > 0n` | 角色管理 | `objectives/firstGift` |
| 角色 | 2 | firstReturnGift | 收下回礼 | `achievementStats.returnGifts ≥ 1` | 角色管理 | `objectives/firstReturnGift` |
| 角色 | 3 | firstCapsule | 使用时空胶囊 | `achievementStats.capsulesSpent ≥ 1` | 庄园 · 田地 | `objectives/firstCapsule` |
| 角色 | 4 | firstSurprise | 气球木匣 | `estateSurprise.sequence ≥ 1` | 庄园（大地图） | `objectives/firstSurprise` |

**计数来源**：

- `achievementStats` 在 §3.4 的五项之外新增两项：
  - `orderPlans`：`applyOrderLines`（`order-plan.js:478`）成功时 +1。
  - `returnGifts`：`claimManagerGift` 成功时 +1。`claimAllManagerGifts` 对每个角色调用它，所以按角色计数。
- 其余计数沿用 §3.3、§3.4 的定义。
- 现有数据直接生效的项：firstChallenge、firstGift、firstSurprise 读取的是已存档的数据，旧档读档后的下一次成功提交即点亮。
- 从 0 起算的项：其余 6 项使用本版新增的统计，旧档从 0 起算。

**分支名称**：`sourceKeys`（`src/i18n/game-text.js`）新增 `订单: 'orders'`、`行商: 'merchant'`、`角色: 'managers'`，对应 `game.source.orders`「订单」、`game.source.merchant`「行商」、`game.source.managers`「角色」。

### 5.3 任务卡、讲解与指导

**任务卡**：

- 9 项的任务卡与现有支线卡相同，带「前往…」与「？」。`taskArt` 按上表登记。
- 「前往」导航到目的地页签：`destination('行脚商', '远征')`、`destination('行脚商', '买入')`、`destination('庄园', '田地')`、`destination('庄园')`（大地图）。

**「？」讲解**：

- 读取 `onboarding.tasks.<id>.female／male`，固定文案见 §9。
- 加入后，任务讲解由 36 项变为 45 项。

**任务页横幅的动态指导**：

- 入门主线全部完成后，任务页横幅仍讲第一个未完成的支线任务（`guideState`）。
- `manager-help.js` 的 `taskStep` 按下表返回 `taskHelpCopy` 类型；新类型加入 `manager-help-text.js` 的 `generalTaskTypes`，并同时进入 `robotTaskTypes`。
- 各类型在 `help.tasks.robot`、`help.tasks.female`、`help.tasks.male` 中各有一条文案。

| ID | 判定（按顺序取第一条成立的） | 文案类型 |
| --- | --- | --- |
| orderPlan | — | `orderPlan` |
| firstChallenge | — | `firstChallenge` |
| firstExpedition | `expeditionStatus(world).unlocked` 为假 | `expeditionLocked`，参数 `{count}` 为 `expeditionStatus(world).producedCount` |
| firstExpedition | 其他 | `firstExpedition` |
| merchantTrade | `merchantStatus(world).unlocked` 为假 | `merchantLocked` |
| merchantTrade | 其他 | `merchantTrade` |
| marketSale | `marketIsActive(world)` 为假 | `marketLocked`，参数 `{value}` 为 `compact(marketProductionGate)` |
| marketSale | 其他 | `marketSale` |
| firstGift | — | `firstGift` |
| firstReturnGift | 至少一个角色的 `managerStatus(world, id)?.claim` 为真 | `returnReady` |
| firstReturnGift | 其他 | `returnWait` |
| firstCapsule | `world.capsules < 100n` | `capsuleLack` |
| firstCapsule | 其他 | `firstCapsule` |
| firstSurprise | — | `firstSurprise` |

**前往演出**：

- `managerTaskGuide` 在到达目的地页时讲同一条 `taskStep` 文案。
- 页面匹配规则：
  - 目的地是行脚商的任务，用 `task.target`（「行脚商」）与页面比较，因为行脚商页签不是独立页面键。
  - 其余任务沿用 `task.tab ?? task.target`。
- `pageRoles`（`manager-help.js:301`）新增 `行脚商: 'merchant'`、`角色管理: 'estate'`。
  - 两个角色没有专属的任务文案表（`roleTaskTypes`），所以 `taskHelpCopy` 使用该性别的通用表。
- 大地图没有管理员横幅，firstSurprise 到达大地图时不演出。
- `taskGuideChain`（`task-guide.js`）对这 9 项返回 null，不加深层按钮亮圈。

## 6. 存档

`schemaVersion = 3` 与 `prestigeLedgerVersion = 'LT-2026-11-v7'` 均不变。在 `src/platform/world-save.js` 的 `amounts()` 白名单中加入三个新字段，旧档缺字段时按下表补默认值：

| 字段 | 序列化 | 缺字段默认值 | 校验 |
| --- | --- | --- | --- |
| `achievementStats` | 七项各为十进制字符串 | 七项全为 `0n` | 七项均为非负整数，且字段集合恰好为七项（`expeditions`、`merchantTrades`、`marketSales`、`capsulesSpent`、`dailyClears`、`orderPlans`、`returnGifts`） |
| `achievementTimes` | 对象，值为整数 | `{}` | 键均为成就 ID 且已在 `taskRewards` 中；值为非负安全整数 |
| `dailyTasks` | `day` 字符串或 null；`progress` 为整数；`rewarded`、`bonusRewarded` 为布尔 | `{ day: null, tasks: [], bonusRewarded: false }` | `day` 为 null 时 `tasks` 为空；`day` 有效时 `tasks` 恰好 3 项且 ID 互不相同、均在任务池内；`0 ≤ progress ≤ target`；`rewarded` 为真时要求 `progress === target`；`bonusRewarded` 为真时要求 3 项都为 `rewarded` |

其他要求：

- **胶囊校验上限**：`pendingTaskCapsules` 的读档上限继续取 `taskCapsuleRewardTotal + 20_000n`。该合计由代码求和，新成就与新支线加入后自动变为 357,600，上限为 377,600。
- **出售庄园**：`sellFarm` 不修改上述三个字段。
- **导出与导入**：沿用现有编码，开发环境与正式环境的数据库分离保持不变。

## 7. 数值汇总与准则核对

**任务与成就的奖励合计**（现行目录 925 项）

| 项目 | 改版前 | 改版后 |
| --- | ---: | ---: |
| 固定表普通研发点（`fixedTaskBasicResearchPointRewardTotal`） | 54,200 | 83,900 |
| 普通研发点总计（`taskBasicResearchPointRewardTotal`） | 64,200 | 93,900 |
| 固定表胶囊（`fixedTaskCapsuleRewardTotal`） | 166,100 | 297,600 |
| 胶囊总计（`taskCapsuleRewardTotal`） | 226,100 | 357,600 |
| `pendingTaskCapsules` 读档上限 | 246,100 | 377,600 |
| 入门主线与产业支线普通研发点合计 | 27,100 | 31,600 |
| 成就项数（原长期任务） | 42 | 84 |
| 成就普通研发点合计 | 37,100 | 62,300 |
| 任务页任务项数 | 78 | 45（主线 17 + 支线 28） |
| 回执 ID 总数 | 78 | 129 |

`objectives.js` 的两处断言要改为 83,900 和 297,600。`tests/task-capsules.test.js` 的对应断言同步修改。新增 42 项成就合计普通研发点 25,200、胶囊 127,000；新增 9 项支线合计普通研发点 4,500、胶囊 4,500。

**每日任务**

- 每天上限为普通研发点 750、时空胶囊 1,200。
- 750 点等于 7.5 抽，低于一张 24 小时高额订单在无科技时的 820 点。
- 1,200 个胶囊等于 12 岗位全部 1 级时一天的期望回礼（[时空胶囊式样 §10.8.3](../expansion/10-time-capsule.md#1083-回礼区间与好感成本)），相当于 12 分钟单类快进（无任务管理员加成时）。

**[经济与数值准则](../economy-guidelines.md)核对**

- **E-19、E-21**：每日任务与新成就都不发高级研发点，任务高级点仍为 `collection200` 500 与 `runs5` 200。
- **E-22**：普通研发点新增「每日任务」来源，金额固定、不乘倍率、不随在线或离线时间累计，所以 E-22 要补写这一来源。
- **E-24**：成就奖励仍在 `settleTaskRewards` 的同一事务中提交。每日奖励在使进度达标的那次经营动作的同一次 `commit` 中提交。两者都不计入出货、收入、T 或活动权益。
- **E-25**：任务覆盖改为主线 17 项与支线 28 项，成就为原固定 37 项（含图鉴 100–400 四档）加图鉴 500 档起的动态系列及新增 42 项。E-25 要按此改写。
- 目录、基础批量、周期、基价、研发表、任务金币上限与 `task-coin-caps.json` 都不受影响，因为新成就金币为 0，不进入 `coinCaps`。

## 8. 文档同步

文档所有者同步以下文件：

| 文件 | 修改内容 |
| --- | --- |
| `docs/game-design.md` | §8.3：任务项数；产业支线表追加 §5.2 的 9 项与分组顺序，入门主线与产业支线普通研发点合计改为 31,600，任务讲解改为 45 项；把「长期任务」节改为「成就」，加入系列规则、达成时间与新增 42 项表；新增「每日任务」节；§5.3 的普通研发点来源；所有「长期任务」字样 |
| `docs/ui/pages/tasks.md` | 去掉长期目标；产业支线新增「订单」「行商」「角色」分组；「未完成」页签改名「当前」；加入今日任务区与每日奖励的自动到账 |
| `docs/ui/pages/achievements.md` | 新建成就页说明 |
| `docs/ui/pages/management.md` | 入口表加「成就」 |
| `docs/ui.md` | 新增成就页一行，任务行改为「入门、支线与每日任务」 |
| `docs/economy-guidelines.md` | E-22（入门主线与产业支线合计 31,600、新增每日任务来源）、E-25（主线 17、支线 28） |
| `docs/expansion/10-time-capsule.md` | §10.5 新增每日任务来源；§10.6 表追加新成就；§10.7 上限 377,600；§10.6 表追加 9 项新支线（各 500）；§10.8.4 合计 |
| `docs/expansion/01-operations.md`、`docs/expansion/README.md`、`docs/architecture.md`、`docs/ui/feedback.md`、`docs/ui/numbers.md`、`docs/ui/qa.md`、`docs/verification.md` | 将其中的「长期任务／长期目标」改为「成就」，数字按 §7 更新 |
| `AGENTS.md` | 第 16 行（以「永久经营改良 38 项」开头的段落）原文「41 项长期任务按任务表各发 300–2,000 固定普通研发点（合计 35,100…）」改为「84 项成就各发 300–2,000 固定普通研发点（合计 62,300，图鉴系列每 100 种一档，项数与合计随目录增加）」，并补一句每日任务每项 150 普通研发点、200 个胶囊，全清 300 普通研发点、600 个胶囊；同段「入门主线与产业支线任务……合计 27,100」改为「合计 31,600」 |
| `docs/feedback-checklist.md` | 追加本需求条目 |

`docs/ui-references/` 下是历史参考截图说明，不修改。

## 9. 文案（简体中文基准）

其他 11 种语言由语言包所有者按 [farm-i18n-text](../../.agents/skills/farm-i18n-text/SKILL.md) 翻译。每条词条都要写明用途与全角／半角上限。

**成就标题与条件**：写入 `game.objective.<id>`。

- 标题上限：每行全角 8／半角 14，最多 2 行。
- 条件上限：多行，每行全角 12／半角 21。

| ID | 标题 | 条件 |
| --- | --- | --- |
| orders10 / 100 / 500 / 2000 | 订单十张／订单百张／订单五百张／订单两千张 | 累计交付 {target} 张订单 |
| challenge5 / 20 / 50 | 挑战五种／挑战二十种／挑战五十种 | 完成 {target} 种商品的挑战订单 |
| expedition1 / 10 / 50 / 200 | 首次远征／远征十次／远征五十次／远征两百次 | 累计完成 {target} 次远征 |
| merchant10 / 100 / 500 | 行商交易十次／行商交易百次／行商交易五百次 | 与行脚商买卖 {target} 次 |
| marketSale10 / 100 / 500 | 逢涨出货十次／逢涨出货百次／逢涨出货五百次 | 在仓库出售涨价物品 {target} 次 |
| capsule10k / 100k / 1m | 胶囊一万／胶囊十万／胶囊百万 | 累计消耗 {target} 个时空胶囊 |
| surprise10 / 100 / 500 | 木匣十个／木匣百个／木匣五百个 | 在大地图点开 {target} 个气球木匣 |
| affinityAny5 / 10 | 好感五级／好感十级 | 任一角色好感达到 {target} 级 |
| affinityAll5 | 全员好感五级 | 全部 {target} 位角色好感达到 5 级 |
| affinityAll10 | 全员好感十级 | 全部 {target} 位角色好感达到 10 级 |
| daily7 / 30 / 100 / 365 | 每日全清七次／每日全清三十次／每日全清百次／每日全清三百六十五次 | 每日任务全清 {target} 次 |
| fourSectorProduct | 四业合一 | 生产 {target} 份同时用到农业、畜牧、水产、矿业的商品 |
| lineExpansion10 / 100 / 300 / 600 | 产线扩建十级／产线扩建百级／产线扩建三百级／产线扩建六百级 | 六项产线扩建累计 {target} 级 |
| orderPlans10 / 100 / 500 | 排产十次／排产百次／排产五百次 | 为已接的订单排产 {target} 次 |
| returnGifts10 / 100 / 365 | 回礼十份／回礼百份／回礼三百六十五份 | 收下 {target} 次回礼 |

`{target}` 由 `game-text.js` 以已格式化数字代入。affinityAny 两项的 target 为等级，affinityAll 两项的 target 为 13。

**每日任务**：写入 `game.daily.<id>.{title, condition}`，上限同成就。

| ID | 标题 | 条件 |
| --- | --- | --- |
| dailyOrders | 交付订单 | 交付 {target} 张订单 |
| dailySell | 仓库出货 | 在仓库出售 {target} 次 |
| dailyMarket | 逢涨出货 | 在仓库出售涨价物品 {target} 次 |
| dailyResearch | 研究抽取 | 研究抽取 {target} 次 |
| dailyUpgrade | 设施升级 | 升级设施或工位 {target} 次 |
| dailyCapsules | 使用胶囊 | 消耗 {target} 个时空胶囊 |
| dailyGift | 送礼 | 向角色送礼 {target} 次 |
| dailyReturn | 领取回礼 | 领取 {target} 次回礼 |
| dailyMerchant | 行商交易 | 与行脚商买卖 {target} 次 |
| dailyExpedition | 派出远征 | 派出 {target} 次远征 |
| dailySurprise | 气球木匣 | 在大地图点开 {target} 个气球木匣 |
| bonus | 每日全清 | 完成今日全部 {target} 项任务 |

**界面词条**

| 键 | 文字 | 上限 |
| --- | --- | --- |
| `nav.<成就页键>` | 成就 | 菜单格全角 6／半角 10；顶栏全角 7／半角 14 |
| `management.hub.achievements` | 查看已达成与待达成的成就 | 全角 14／半角 25 |
| `management.achievements.tabs.open` | 未达成 | 全角 8／半角 16 |
| `management.achievements.tabs.done` | 已达成 | 全角 8／半角 16 |
| `management.achievements.summary` | 已达成 {count} / {total} | 全角 11／半角 21 |
| `management.achievements.emptyOpen` | 全部成就已达成。 | 全角 18／半角 32 |
| `management.achievements.emptyDone` | 暂无已达成成就。 | 全角 18／半角 32 |
| `management.achievements.achievedAt` | 达成于 {time} | 全角 18／半角 32（成就卡文字区约 180px，15px 字；{time} 为 16 个半角字符） |
| `management.achievements.achieved` | 已达成 | 全角 5／半角 10（按钮约 88px，16px 字） |
| `management.achievements.alreadyAchieved` | 这个成就已经达成了 | 全角 16／半角 29 |
| `management.tasks.tabs.open` | 当前（原「未完成」，12 种语言同步改译） | 全角 8／半角 16 |
| `nav.tasksActive` | 当前（原「未完成」，12 种语言同步改译） | 全角 6／半角 11 |
| `management.tasks.dailyTitle` | 今日任务 | 全角 8／半角 14 |
| `management.tasks.dailyRefresh` | {time}后刷新 | 全角 9／半角 16 |
| `boot.toast.dailyTasks` | 每日任务已开放 | 沿用 `longGoals` 的上限 |
| `boot.toast.achievementRewards` | 成就达成 | 沿用 `taskRewards` 的上限 |
| `boot.toast.dailyRewards` | 每日奖励 | 沿用 `taskRewards` 的上限 |

- 每日任务卡与全清卡完成后的禁用按钮沿用 `management.tasks.completed`（「已完成」），浮动提示沿用 `management.tasks.alreadyDone`。
- 「前往」按钮沿用 `management.tasks.goTo`；目的地为大地图时，`{place}` 取 `homeLabel()`。

**成就页介绍**：写入 `help.introductions.<variant>.achievements`，单段全角 33 以内。

| 角色 | 文字 |
| --- | --- |
| robot | 成就记录已载入。可查阅已达成与待达成的成就。 |
| female（瑟菈） | 一路走来的成绩都记在这里。下一个目标在哪，看一眼就知道。 |
| male（斐洛） | 这儿是你的功劳簿。还差哪些？挑一个盯着做吧。 |

**新增支线任务**：标题与条件写入 `game.objective.<id>`，沿用支线任务现有词条的上限（标题全角 6／半角 10，条件每行全角 12／半角 21）。分支名称写入 `game.source.orders`「订单」、`game.source.merchant`「行商」、`game.source.managers`「角色」，上限全角 3／半角 6。

| ID | 标题 | 条件 |
| --- | --- | --- |
| orderPlan | 订单排产 | 为已接的订单排产 {target} 次 |
| firstChallenge | 完成挑战订单 | 完成 {target} 张挑战订单 |
| firstExpedition | 完成一次远征 | 完成 {target} 次远征 |
| merchantTrade | 与行脚商交易 | 与行脚商买卖 {target} 次 |
| marketSale | 逢涨出货 | 在仓库出售涨价物品 {target} 次 |
| firstGift | 给角色送礼 | 给任一角色送礼 {target} 次 |
| firstReturnGift | 收下回礼 | 收下 {target} 次回礼 |
| firstCapsule | 使用时空胶囊 | 用时空胶囊加速一次 |
| firstSurprise | 气球木匣 | 在大地图点开 {target} 个气球木匣 |

**「？」讲解**：写入 `onboarding.tasks.<id>.female` 与 `.male`，由任务管理员讲，单段全角 33 以内。

| ID | 女（露斐） | 男（维诺） |
| --- | --- | --- |
| orderPlan | 排产会把产线绑在订单上，专门为它生产。接单后在订单卡点「排产」就行。 | 排产就是让产线专门给订单干活。接了单，点「排产」。 |
| firstChallenge | 挑战订单要还没做过的商品，报酬多，首次完成还送时空胶囊。 | 挑战订单要新商品，给得多，头一回完成还有时空胶囊。 |
| firstExpedition | 远征把仓库的货装车运去远方，回来带金币和研发点。 | 远征就是装车去远处卖货，回来有金币和研发点。 |
| merchantTrade | 行脚商卖稀罕货，也收你的东西。买卖开放后来做一笔吧。 | 行脚商能买也能卖，条件达标后去交易一次。 |
| marketSale | 仓库行情每天都在变，涨价的东西卖出去更划算。 | 每天总有东西涨价，挑涨价的卖最划算。 |
| firstGift | 送礼能提升角色好感，好感高了，大家帮的忙也更大。 | 送礼涨好感，好感越高，角色帮的忙越大。 |
| firstReturnGift | 送过礼的角色第二天会带回礼，当天好感涨够 300 点还附带时空胶囊。 | 送礼第二天有回礼，当天好感涨够 300 点还送时空胶囊。 |
| firstCapsule | 时空胶囊能让一类设施一起快进，产出照常入库。 | 胶囊能让一类设施直接快进，东西照样入库。 |
| firstSurprise | 在大地图上逛的时候，偶尔会有气球木匣飘过来，里面有小礼物。 | 大地图上时不时飘来气球木匣，里面有点小东西。 |

**横幅与前往指导**：写入 `help.tasks.robot.<类型>`、`help.tasks.female.<类型>`、`help.tasks.male.<类型>`，单段全角 33 以内。`{count}`、`{value}` 为已格式化数字。

| 类型 | 女 | 男 | 机器人 |
| --- | --- | --- | --- |
| orderPlan | 在已接的订单卡上点「排产」，再按「确认排产」，产线就会给它备货。 | 接下的订单点「排产」，再「确认排产」，让产线专门给它供货。 | 排产目标：在已接订单卡上按「排产」，再按「确认排产」。 |
| firstChallenge | 订单中心出现「挑战订单」时接下来，备齐货再点「交付」。 | 等「挑战订单」出现就接，货够了点「交付」。 | 挑战目标：接受「挑战订单」，备齐后按「交付」。 |
| expeditionLocked | 远征还没开放。生产过的原料或中间产物要有10种，现在{count}种。 | 远征得先生产够10种原料或中间产物，现在才{count}种。 | 远征未开放。已生产原料与中间产物{count}种，需10种。 |
| firstExpedition | 在「远征」点「一键装货」，选好商路按「出发」，回来后点「领取奖励」。 | 「远征」里点「一键装货」，挑条商路「出发」，回来再「领取奖励」。 | 远征流程：按「一键装货」，选择商路后按「出发」；返程后按「领取奖励」。 |
| merchantLocked | 行脚商还没开始买卖，「买入」里的「买卖条件」两项都达标才行。 | 买卖还没开，先看「买入」的「买卖条件」，两项都得达标。 | 买卖未开放。请查看「买入」页签的「买卖条件」。 |
| merchantTrade | 在「买入」挑件货按「确认买入」，或到「卖出」按「确认卖出」。 | 跟行脚商做一笔，「确认买入」或「确认卖出」都算。 | 交易目标：在「买入」按「确认买入」，或在「卖出」按「确认卖出」。 |
| marketLocked | 本轮生产总值到{value}后，仓库才有「市场行情」，先接着生产吧。 | 本轮生产总值得到{value}，仓库才有「市场行情」，继续生产。 | 市场行情未开放。本轮生产总值需达到{value}。 |
| marketSale | 打开仓库的「市场行情」，在「涨价」里挑一样有库存的卖出去。 | 仓库点「市场行情」，看「涨价」，挑有货的卖一次。 | 出售目标：查看「市场行情」的「涨价」页签，出售其中一项。 |
| firstGift | 在「角色管理」选一位角色点「送礼」，挑好礼物按「确认送礼」。 | 「角色管理」里挑个人「送礼」，选好东西「确认送礼」。 | 送礼目标：在「角色管理」选择角色，按「送礼」，再按「确认送礼」。 |
| returnReady | 有角色带回礼来了。在「角色管理」打开他的资料，点「收回礼」。 | 回礼到了，「角色管理」里打开资料点「收回礼」。 | 存在可领回礼。请在「角色管理」打开该角色资料，按「收回礼」。 |
| returnWait | 送过礼的角色，第二天会带回礼来。今天先送一份吧。 | 今天送礼，明天就有回礼可收。 | 回礼在送礼次日可领。请先送礼。 |
| capsuleLack | 时空胶囊还不到100个。回礼、气球木匣和一些任务都会给。 | 胶囊不够100个，回礼和气球木匣都能攒。 | 时空胶囊不足100个。来源：回礼、气球木匣、任务。 |
| firstCapsule | 有产线在生产时，点设施页底部的「加速」，选好数量再按「加速」。 | 产线开工时点页面底部「加速」，挑好数量再「加速」。 | 加速目标：生产中按页面底部「加速」，选择数量后按「加速」。 |
| firstSurprise | 大地图上偶尔会飘来气球木匣，看到就点一下收下吧。 | 大地图上会飘来气球木匣，点一下就收下了。 | 大地图会随机出现气球木匣，点击即可领取。 |

`firstCapsule` 的条件文案不含 `{target}`；其余条件中的 `{target}` 均为 1。

## 10. 图标素材

用户在实装时更正范围。成就入口 1 枚、新增成就 42 枚、每日任务 11 枚、全清 1 枚、新支线 9 枚，共 64 枚。每项用内置绘图工具参照同类图标独立绘制，同系列各档分别构图。原 42 项迁移成就保留原配图。

| 发布键 | 用途 | 显示尺寸 |
| --- | --- | --- |
| `menu-achievements` | 右上菜单「成就」格（32 逻辑像素），经营页「成就」卡，成就页空状态 | 27–96 |
| `task-surprise` | 每日任务 dailySurprise 卡 | 卡片配图，按任务卡 `ratio: 0.32` 显示 |
| `objectives/<id>` | §3.3 全部 42 项、§4.2 中除 dailySurprise 外的 10 项、全清 bonus、§5.2 全部 9 项 | 卡片配图，与任务卡一致 |

**任务卡配图修订**

新增成就 42 项、每日任务 11 项与全清卡分别重绘，另补齐「加工矿业原料」支线的 `objectives/firstMiningProcessing`。这 55 项使用 [卡片原图清单 A](../../assets/source/ui-icons/card-v2-a.json) 和 [清单 B](../../assets/source/ui-icons/card-v2-b.json)。§5.2 新增的 9 张支线卡使用[清单 C](../../assets/source/ui-icons/card-v2-c.json)的独立插画，顺序与支线表一致。

[卡片导出脚本](../../assets/source/ui-icons/export-card-v2.mjs) 生成 64 张 96×96 透明图。按[任务卡使用尺寸](../ui.md#任务与成就配图)与石磨、礼盒、仓库及研究书等同类图对照，见[首批复审](../art-reviews/2026-12-14-task-card-revision.md)和[支线复审](../art-reviews/2026-12-14-branch-card-revision.md)。成就入口保留初版奖杯。

**初版原图**

- 成就入口与每日气球木匣由内置绘图生成 1 张透明 2×2 原图，保存为 `assets/source/ui-icons/raw/achievements-daily.png`。
- 左上格为 `menu-achievements`，右上格为 `task-surprise`，下排两格全透明。
- 提示词保存为 `assets/source/ui-icons/achievements-daily-prompt.txt`。
- 另 62 枚使用独立透明网格原画。各格构图、参考与 ID 按 [图标清单](../../assets/source/ui-icons/objectives.json) 对应，输出至 `assets/source/ui-icons/objectives/<id>.png` 与 `public/ui-icons/objectives/<id>.webp`，遵循相同的 96×96 画布与 WebP 规格。
- 风格参考使用 `assets/source/ui-icons/menu-entries.png`；`task-surprise` 另以 `public/art/estate/surprise-balloon-red.webp` 作为造型参考。

**设计**

- **menu-achievements**：正面直立的金色奖杯，带两只对称杯耳。杯身正中有一颗凸起的小五角星浮雕，杯身下接短杯柄。底座是深胡桃色木质方台，木台正面系一条暖红色短绶带，两条带尾向下垂。
  - 用深棕像素轮廓，金色部分 2–3 级明暗，左上留 1–2 簇高光。
  - 整体轮廓要明显区别于 `coin` 的圆币，不出现文字、数字、星以外的符号、背板或投影。
  - 27 和 32 像素下要能认出杯形、杯耳和木座。
- **task-surprise**：一只暖红色圆气球，高光位于左上，与庄园气球参考一致。气球下端打结，一根细麻绳垂直向下，吊着一个带铜扣的小木匣。木匣为正面略带俯视，木纹分层，铜扣居中。
  - 配色和造型与大地图庄园拾遗红色气球木匣一致，像素密度按任务卡原有插画确定。
  - 不画地面、云、文字或投影。

**导出**

- 新写 Node.js 脚本 `assets/source/ui-icons/export-achievements-daily.mjs`，使用已有依赖 `sharp`，不新增 `.py` 文件。
- 导出步骤：
  1. 每格按 Alpha ≥ 16 取前景边界，四周各留 2 个原图像素。
  2. 清除 Alpha < 12 的杂边。
  3. 用最近邻等比缩入 88×88 容纳框，居中放到 96×96 透明画布。
  4. 输出 `public/ui-icons/menu-achievements.webp` 和 `public/ui-icons/task-surprise.webp`，WebP 参数为 quality 70、alpha_quality 100、method 6。
  5. 同时输出透明 PNG `assets/source/ui-icons/menu-achievements.png` 和 `assets/source/ui-icons/task-surprise.png`。
- 脚本带 `--review` 参数时，在本地证据目录生成以下对照图：原尺寸，以及 27、32、96 像素奶油底并列图（`menu-achievements` 与 `menu-tasks`、`menu-catalog`、`coin` 并列；`task-surprise` 与 `menu-orders`、`market-up` 并列）。证据图不提交。

**审图**

- 按 [farm-art-review](../../.agents/skills/farm-art-review/SKILL.md) 独立审阅，报告为 `docs/art-reviews/2026-12-14-achievements-daily-icons.md`，并附同名 `.json` 证据清单。
- 原图、成品与运行体验分别记录。缺少证据不算通过；不合格时退回素材所有者重画。

## 11. 任务卡

各任务卡新建干净上下文，只传本卡所需资料。

| 卡 | 所有者 | 独占文件 | 输入 | 输出 |
| --- | --- | --- | --- | --- |
| T1 逻辑 | 子代理（代码） | `src/game/objectives.js`、新建 `src/game/daily-task-pool.js` 与 `src/game/daily-tasks.js`；`src/game/world.js` 中的 `synchronizeWorldCalendar`、`sellBatch`、`upgradeFacility`、`upgradeStation`、`upgradeProductionBatch`；`orders.js` 中的 `deliverOrder`、`rushOrder`、`rushChallengeCooldown`；`quality.js` 中的 `drawQuality`；`merchant.js` 中的 `buyMerchant`、`sellMerchant`；`expedition.js` 中的 `startExpedition`、`payExpedition`、`rushExpedition`；`managers.js` 中的 `giftManager`、`claimManagerGift`；`order-plan.js` 中的 `applyOrderLines`；`capsules.js` 中的 `useCapsules`；`estate-surprise.js` 中的 `claimEstateSurprise`；`world.js` 的 `newWorld` 初始字段；`tests/task-capsules.test.js` 断言；`scripts/lib/time-cost-scenarios.mjs:407-411` | 本文 §3.1–3.5、§3.8、§4.1–4.5、§5、§7 | 成就列表与系列、新增成就、§5.2 的 9 项支线任务、计数、每日任务抽取／同步／结算函数、`settleTaskRewards` 分组返回值 |
| T2 存档 | 子代理（代码） | `src/platform/world-save.js` | §6，T1 冻结的字段形状 | 三个字段的序列化、默认值与校验 |
| T3 界面 | 子代理（代码） | `src/view/management-pages.js`、`src/view/canvas-ui.js`、`src/view/navigation.js`、`src/i18n/nav-text.js`、`src/i18n/game-text.js`、`src/view/manager-page.js`、`src/view/manager-help-text.js`、`src/view/manager-help.js`、`src/main.js` | §3.5–3.8、§4.5–4.6、§5.3，T1 的函数接口；只读引用 `src/view/management-records.js` 的 `saleDate` | 成就页、任务页今日任务区、新支线的配图／横幅指导／前往演出、Toast 分组 |
| T4 语言包 | 子代理（文案） | `src/locales/*/`（12 种语言） | §9 | 全部新词条；删除 `longGoals` |
| T5 图标 | 子代理（美术） | `assets/source/ui-icons/raw/achievements-daily.png`、`achievements-daily-prompt.txt`、`export-achievements-daily.mjs`、其余 62 枚的图集、清单与导出脚本、64 张透明 PNG、64 张发布 WebP | §10 | 原图与成品 |
| T6 审图 | 子代理（审图） | `docs/art-reviews/2026-12-14-achievements-daily-icons.{md,json}` | T5 成品 | 审图报告 |
| T7 文档 | 子代理（文档） | §8 所列文件（`docs/tasks/` 下仅本文由 PM 维护） | 本文 | 文档同步 |

**接口冻结**：T1 先交付以下接口，T2、T3 再开工：

- 字段形状：`achievementStats`、`achievementTimes`、`dailyTasks`。
- 导出函数：`objectives`、`settleTaskRewards`、`dailyTaskStatus(world)`（返回今日 3 项的 `{ id, target, progress, rewarded, basicResearchPoints, capsules }`、全清状态与 `day`）、`settleDailyTasks`、`synchronizeDailyTasks`。
- 页面键 `成就` 与发布图标键。

**实装衔接**

- T1 在 `claimAllManagerGifts` 用私有草稿处理批量回礼，防止第二份及以后的回执失效时，前面已处理的回礼与计数进入时间推进事务。
- T3 在 `src/view/task-guide.js` 将 `marketSale` 排除在仓库通用出售亮圈之外。玩家从每日研究和行商交易前往时，分别进入品质和买入页签。经营改良原有的「行脚商」使用 `game.source.merchantTech`，新支线「行商」使用 `game.source.merchant`。
- T8 在 `tests/` 的 `world-regressions`、`research-market-regressions`、`mining-game`、`world-save-regressions`、`view-pages-regressions`、`time-price-runtime` 六份测试中同步成就接口和相应断言。

T4 与 T5 可以与 T1 并行。

**验证**：用户授权前，任何任务卡都不运行测试、预览、试编译或语法检查。全部交付后，本次按用户要求仅由 PM 执行 [Sites 最终构建](../sites.md) `npm run build-dev` 并发布。

## 12. 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态与衔接 | 必须保留 | 证据 |
| --- | --- | --- | --- | --- | --- |
| 任务结算 `settleTaskRewards` | 任意成功提交 | 返回值增加 `task`／`achievement` 分组；新增 42 项成就与 9 项支线参与结算；成就到账时写入达成时间 | 成就与任务回执同存于 `taskRewards` | 原 78 项的条件、奖励、门槛与只结算一次 | diff |
| 成就页 | 进入 `#/achievements` | 新页面 | 返回经营页 | 经营页原 5 张卡与回礼红点；任何红点条件不变 | diff |
| 任务页 | 入门主线完成后 | 移除长期目标，加入今日任务区；首次出货后显示新增的订单、行商、角色三组支线 | 已完成页签只有主线与支线 | 主线、支线、？讲解、前往演出、横幅指导、待领胶囊栏 | diff |
| 日期同步 | 前台同步与提交 | 抽取或保留今日任务 | 换日前结算旧日已达标奖励，再替换任务；旧日未达标进度清除 | 订单、远征、行情、行脚商、管理员的换日顺序与结果 | diff |
| 各经营动作 | 动作成功 | 累加每日进度与账户统计 | 同一事务保存 | 动作原有结算、随机流与失败回滚 | diff |
| 横幅与前往指导 | 第一个未完成支线属于新分组，或从新支线任务卡前往 | 按 §5.3 讲新文案；`pageRoles` 增加行脚商与角色管理 | 讲完后横幅管理员照常 | 现有支线与主线的指导、深层按钮亮圈 | diff |
| 出售庄园 | `sellFarm` | 不改三个新字段 | 新周目继续今日任务 | 原有重置与保留清单 | diff |

## 13. 为使目标成立而补齐的环节

1. 成就页「已达成 N / M」计数：成就不设红点，玩家在页内看到整体进度。
2. 换日前先结算旧日已达标的奖励：保证每日奖励不会因换日丢失。
3. 入门主线完成的那次提交立即抽出当天任务：避免任务页出现空白区。
4. Toast 按任务、成就、每日分组：成就从任务页移走后，「任务奖励」标签不能再代表成就。
5. `taskCoinRewards` 登记新 ID（金币 0）：存档校验依赖这张表。
6. 换日倒计时：每日任务会强制更换，玩家需要知道剩余时间。
7. 新支线在玩法未开放时（远征、买卖、行情、胶囊不足、尚无回礼）讲开放条件或来源：任务卡在玩法开放前就会显示，玩家需要知道该先做什么。
8. `pageRoles` 增加行脚商与角色管理：从新支线任务卡前往这两页时才有当班角色讲指导。

## 14. 未验证项

- 未运行独立测试、实机与长语言排版验证。
- 成就页、今日任务区和全清卡在 320 逻辑像素竖屏、长语言下的排版未验证。
- 菜单格数从 21 增加到 22 后的网格排布未验证。
- 每日任务的 150／200 与全清 300／600 是按 §7 现有收入对照定出的数值，玩家实测节奏未验证。
- 图标静态审阅见[审图报告](../art-reviews/2026-12-14-achievements-daily-icons.md)。运行体验未验证。
- 成就卡增加「达成于」一行后，在 320 逻辑像素竖屏与长语言下的卡片高度未验证。
- 新增支线的每项 500 普通研发点、500 个胶囊参照现有支线（300–2,000 点、入库类 500–1,000 个胶囊）定出，玩家实测节奏未验证。
- 新增 3 组支线插在「复合」之后，入门主线完成后横幅讲的第一个支线会随之改变；实际引导顺序的体验未验证。
