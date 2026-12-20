# 智能排产实装派工（2026-12-19）

式样：[智能排产式样书](2026-12-19-smart-production-plan.md)（用户第 4 轮审阅后回复「开始」）。本文冻结各任务共用的接口与词条键，记录 agent↔objective↔artifact 对应。

## PM 对式样的实装裁定

1. 确认弹窗标题区上限全角 7 字：智能排产线确认标题用「改动智能排产线」，订单排产线确认标题改为「改动订单排产线」；两者合并时标题为「改动产线」。
2. 订单排产第二档「智能排产线」与第四档同样排除配方或批次物品在本订单链内的产线（否则取走后本订单链的供给计算失真）；属于其他订单完整链的智能排产线可以取用，取用后由自动重新配平补缺。
3. 「手动产线」= 原为普通产线或链路缺损的订单线的改动；智能排产面板卡片上，普通产线带「手动」徽章，链路缺损的订单线带「订单」徽章。
4. 「已调整 A 条产线」浮字由 `src/main.ts` 的动作结果浮字给出（同订单排产「已排产」）。

## 冻结接口

```ts
// src/game/auto-plan.ts（新增，负责：任务 C）
export const autoPlanKinds = ['C', 'L', 'F', 'M', 'I', 'P'];
export function autoPlanSettings(world): { price: 'base' | 'market', kinds: string[] }  // 读存档设置，缺省 market、六类全选
export function autoPlanCounts(world): Record<string, number>                        // 每类可调产线条数（§1，不看范围勾选）
export function planAutoLines(world, { price, kinds }): {
  changes: Array<{ kind, index, from: string | null, to: string, running: boolean, origin: 'idle' | 'auto' | 'manual' | 'orderLine' }>,
  manual: number,            // origin 为 manual 或 orderLine 的改动条数
  valueBefore: bigint,       // §7.3，每小时净收益（金币）
  valueAfter: bigint,
}
export function applyAutoLines(world, changes): boolean   // §7.4 复核，失败 world 不变；只读取 kind/index/from/to

// src/game/order-plan.ts（任务 C）
// planOrderLines(world, id, { completion: true }) 的 ok 结果增加可选字段
//   rebalance?: { count: number, manual: number }   // §8.3：模拟后会触发自动重新配平且改动条数 > 0 时才有
// applyOrderLines 在同一事务内按 §8.2 执行自动重新配平。

// src/main.ts（任务 C）
// 动作 'applyAutoLines'，参数 (changes)；成功浮字 t('boot.toast.autoPlanned', { count: changes.length })，音效 success。
// 'updateSettings' 接受 { autoPlan: { price, kinds } }。

// 存档（任务 C）：slot.auto === true；settings.autoPlan = { price, kinds }（§10）。
```

## 冻结词条键（中文为准，任务 E 写 12 语言，任务 D 引用）

| 键 | 中文 | 说明 |
|---|---|---|
| production.common.planTag | 订单排产 | 改名 |
| production.common.autoTag | 智能排产 | 新增，徽章 teal |
| production.choose.planCount | 订单排产×{count} | 改名 |
| production.choose.filter.plan | 订单排产 | 改名 |
| production.planChange.title | 改动订单排产线 | 改名 |
| production.planChange.single | 这条线将不再给订单供货，也不会随订单自动撤下。 | 不变 |
| production.planChange.batch | 选中的产线里有 {count} 条订单排产线，改动后不再给订单供货，也不会随订单自动撤下。 | 改名 |
| production.autoChange.title | 改动智能排产线 | 新增 |
| production.autoChange.mixedTitle | 改动产线 | 新增，两种确认合并时 |
| production.autoChange.single | 这条线将不再由智能排产调整。 | 新增 |
| production.autoChange.batch | 选中的产线里有 {count} 条智能排产线，改动后不再由智能排产调整。 | 新增 |
| production.manage.autoPlan | 智能排产 | 新增，按钮 |
| production.manage.noAutoLines | 没有可调产线 | 新增，灰按钮原因浮字 |
| production.autoPlan.title | 智能排产 | 弹窗标题 |
| production.autoPlan.price | 价格 | 小标题 |
| production.autoPlan.priceBase | 按原价 | 单选 |
| production.autoPlan.priceMarket | 按行情 | 单选 |
| production.autoPlan.scope | 范围 | 小标题 |
| production.autoPlan.kindCount | {count} 条 | 类别按钮下方条数 |
| production.autoPlan.changes | 改动 {count} 条 | 汇总 |
| production.autoPlan.manual | 含手动产线 {count} 条 | 汇总第二行 |
| production.autoPlan.value | 每小时净收益 | 行名 |
| production.autoPlan.valueChange | {from} → {to} | 行值 |
| production.autoPlan.manualTag | 手动 | 卡片徽章 |
| production.autoPlan.confirm | 执行 | 按钮 |
| production.autoPlan.noChange | 已是最佳排产 | 灰按钮原因浮字 |
| ~~production.autoPlan.changed~~ | （第 3 轮删除） | — |
| orders.plan.title | 订单排产 | 改名 |
| orders.action.plan | 订单排产 | 改名 |
| orders.plan.autoRebalance | 智能排产将调整 {count} 条 | 新增 |
| orders.plan.autoRebalanceManual | 智能排产将调整 {count} 条（含手动产线 {manual} 条） | 新增 |
| boot.toast.autoPlanned | 已调整 {count} 条产线 | 新增 |

类别名沿用 `nav.lineTabs.{C,L,F,M,I,P}`；「取消」沿用 `common.cancel`；确认按钮「再想想」「改吧」沿用 `production.planChange.keep/confirm`；空槽名沿用 `orders.plan.idle`。

## agent↔objective↔artifact

| 任务 | 目标 | 可编辑文件 | 上下文 |
|---|---|---|---|
| C | 排产核心、订单排产衔接、存档、动作 | src/game/auto-plan.ts（新）、src/game/order-plan.ts、src/game/world.ts、src/platform/world-save.ts、src/main.ts | 新建干净上下文 |
| D | 产线页按钮／面板／徽章／确认弹窗，订单排产预览提示，任务引导 | src/view/production-pages.ts、src/view/order-page.ts、src/view/task-guide.ts、src/view/canvas-ui.ts（只限新增缺失的绘制原件） | 新建干净上下文 |
| E | 12 语言词条 | src/locales/*/production.ts、orders.ts、boot.ts | 新建干净上下文 |
| F | 长期文档 | docs/game-design.md、docs/ui/**、docs/tasks/2026-12-19-smart-production-plan.md、docs/tasks/2026-12-12-order-plan-binding.md | 新建干净上下文 |

验证授权：无（不测试、不试编译）。最终 `npm run build` 由 PM 在四项交付后执行。推送授权：无。

## 实装期间追加裁定

5. 收益填充只安排净收益 V > 0 的配方包，没有时停止，剩余产线保持原状（依据用户原话「真的智能不了就不用动产线」）；配平补缺不受此限制。
6. 带「订单」标签且订单链完整的智能排产线按固定产线处理；链路缺损的智能排产线可调，来源记为 auto，不计入手动产线。
7. 订单中心按钮改名后，引用该按钮或以「排产」指代订单排产功能的引导句（help.ts orderPlan 三句、onboarding.ts orderPlan 两句）同步改为「订单排产」；泛指安排生产的「排产」、确认按钮「确认排产」、「已排产」浮字与成就名不改。

## 交付状态

C、D、E、F 均已交付，PM 已按边界核对 diff；`npm run build` 通过（vite 构建不做类型检查）。未运行测试，未在游戏内验证。

## 第 2 轮：后台线程计算（2026-12-19）

用户原话：「智能排产面板的按钮在面对 几百条产线时操作很卡，如果无法解决性能问题 应该把计算放到 其他线程计算，前端界面显示计算中的样式」

PM 定位：卡顿来自主线程同步计算——智能排产面板每次切换价格口径或范围都同步执行 planAutoLines（逐轮重建全部候选配方包、复制世界、两次 actualHourlyProduction）；订单排产预览每次拉杆同步模拟重新配平；确认订单排产时 applyOrderLines 在动作内再算一遍。决定：两处预览计算移到后台 Worker，界面显示「计算中…」；确认订单排产时直接执行预览给出的重新配平改动（复核，不重算）。

### 冻结接口（第 2 轮）

```ts
// src/platform/plan-worker.ts（新增，任务 C）：模块 Worker，常驻；消息 { id, type: 'auto', world, price, kinds } 回 planAutoLines 结果；
//   { id, type: 'order', world, orderId, rootLines } 回 planOrderLines(world, orderId, { completion: true, rootLines }) 结果。
// src/platform/plan-compute.ts（新增，任务 C）：
export function computeAutoPlan(world, { price, kinds }): Promise<ReturnType<typeof planAutoLines>>
export function computeOrderPlan(world, orderId, { rootLines }): Promise<any>   // planOrderLines completion:true 结果
//   懒建单个常驻 Worker，请求带递增 id；Worker 不可用或出错时回退到主线程同步计算（同 main.ts settleInWorker 的回退口径）。
//   调用方自行丢弃过期结果。
// src/game/order-plan.ts（任务 C）：
//   planOrderLines 的 rebalance 改为 { count, manual, changes }（changes 为智能排产改动，形状同 planAutoLines.changes）。
//   applyOrderLines(world, orderId, changes, autoChanges = [])：订单改动与绑定之后，autoChanges 非空时在同一副本上
//   按 applyAutoLines 复核并执行，任一不成立则整笔拒绝；autoChanges 为空时不做重新配平（不在动作内重算）。
// 视图（任务 D）：面板与订单排产预览改为异步：计算中显示「计算中…」并禁用「执行」／「确认排产」；新请求覆盖旧请求，过期结果丢弃。
//   确认订单排产时 panel.action('applyOrderLines', id, plan.changes, plan.rebalance?.changes ?? [])。
```

### 冻结词条键（第 2 轮，任务 E）

| 键 | 中文 | 说明 |
|---|---|---|
| production.autoPlan.computing | 计算中… | 面板汇总区占位，也作「执行」灰显原因 |
| orders.plan.computing | 计算中… | 订单排产预览占位，也作「确认排产」灰显原因 |

### 第 2 轮交付状态

C、D、E、F 均已交付，PM 已核对 diff；`npm run build` 通过并产出 `plan-worker` 分块。C 另做一项等价优化：收益填充按配方缓存配方包，每轮只作废链上物品或类别受本轮提交影响的配方包。Worker 出错一次后本会话改走主线程同步计算。未运行测试，未实测卡顿改善与 Worker 加载。

## 第 3 轮：确认时强制执行（2026-12-19）

用户原话：「说了多少次了！禁止出现这种恶心人的提示！强行覆盖有问题吗？？」（针对「预览到确认之间产线变了就整笔不执行，提示『情况有变，请重新排产』」）。历史同类反馈：docs/feedback-checklist.md 2026-12-01、2026-12-07 两条。

### 规则（冻结）

1. 「确认排产」「执行」直接执行预览给出的改动，不因预览后世界变化整笔拒绝，不浮任何「情况有变」类提示。
2. 逐条执行，只跳过物理上无法执行或会破坏其他订单的单条改动，静默跳过、其余照常：
   - 产线不存在、同一产线重复、`to` 未研发或类别不符；
   - 撤线（`to` 为 null）时该产线配方已不是 `from`；
   - 安排时该产线现为手动「优先」工位，或绑定了本订单以外的订单（订单排产）／现为固定产线中的订单排产线或手动「优先」工位（智能排产）。
   其余情况（原配方与 `from` 不同、档位或标签变化等）一律覆盖为 `to`。
3. 订单排产：订单仍锁定即执行；删除「缺口 ≤ 0 时拒绝」。订单已不再锁定（已交付或放弃）时返回 false，视图静默关闭弹窗，不浮字。重新配平改动（autoChanges）按第 2 条同样强制执行，在订单改动与绑定之后。
4. 智能排产：输入形状合法即执行，返回实际执行条数；「已调整 N 条产线」的 N 为实际执行条数；N 为 0 时不浮字。
5. 删除词条 `production.autoPlan.changed`、`orders.plan.changed`（12 种语言）及视图中的使用；动作返回 false 时视图静默刷新或关闭，不浮字。
6. 「已排产」等成功反馈不变。

### 第 3 轮交付状态

C、D、E、F 均已交付，PM 已核对 `applyOrderLines` 与视图确认分支；全仓 `src` 不再引用两个已删词条；`npm run build` 通过。任务 F 曾违反授权执行一条 `node -e`（路径错误报错，未写入文件）。未运行测试，未实机验证。

## 第 4 轮：本链过量产线可改排（2026-12-19）

用户原话：「我上一批做了乡村面包的订单。这一批准备做焦糖饼干的订单。但是上一批已经提交的乡村面包仍然占用产线无法排产，找到根因，解决。我不知道是因为面粉霸占还是面包霸占。」

根因：乡村面包（P01＝面粉×2）交付时，面粉、小麦线按继承规则改绑到已锁定的焦糖饼干订单（P02＝面粉×1＋I02×1）；这些线以及无绑定的手动／智能排产面粉、小麦线对饼干过量，订单排产只计为现有供给、从不作为候选，饼干要开的 I02 与 C02 线取不到产线（noSlot）。霸占者为面粉／小麦线，不是面包线。修复（任务 C，order-plan.ts）：第五来源「本链过量产线」，见 order-plan.ts 文件头「Excess lines of this chain」与 game-design.md 订单排产选线条。未覆盖：面包订单仍锁定时其绑定线不可取用（待第 5 轮评估）。

## 第 5 轮：场景脚本穷举与优化（2026-12-19）

用户原话：「可以 你写脚本 然后自动给出方案 最后优化代码。反正都写脚本了，你把所有分支可能都想想。排产要智能且符合直觉」

授权：在仓库外（scratchpad）编写并运行场景脚本，导入仓库 `src/game` 模块构造世界、执行订单排产与智能排产并检查不变量与耗时；据结果修改代码。场景脚本不进仓库。

### 第 5 轮场景脚本结果（任务 T）

脚本：scratchpad `plan-harness/`（仓库外）。随机 1000 世界、模糊 40×200 步、用户场景 360 个、确定性分支 28 个、最小复现 12 个（`repro.mjs`，冻结输入）。通过：O2 不碰受保护产线、O5/O5f 预览即执行与强制执行、O6 少打断、S2、S5、存档结构。失败：智能排产贪心致整链停摆与收益下降（S3、S4b、X1b）、重复执行不稳定（S1）、第 1 步抢走供料线；订单排产附带的重新配平改本订单链线与突破拉杆（R2、R4、O3）、无订单改动却带重新配平且无法确认（R1）、过剩消费者抬高需求致虚假缺口／noSlot（O1b）、拉杆上限偏低（O1c）。性能：800 线全部候选时智能排产约 1.0 s、完整预览约 1.1 s（大部分是重新配平）。

### 第 5 轮 PM 裁定

1. D1 采纳：某商品库存（减行脚商预留）不少于该商品全部锁定订单件数之和时，只绑定该订单、非手动优先的产线对其他订单可用：商品线按第三档（普通线），在对方链上的上游线按本链线（现有供给／第五来源）；被取用的线去掉原订单绑定。
2. D2 采纳：智能排产改为从现状出发的增量算法（现有可调线保留配方并计入 S、D；空闲线与无法供料的线待分配；配方包按类别机会成本计价；改动已有配方的线只在撤掉其原贡献及下游损失后模型收益仍严格上升时进行），外加收益守门（执行后每小时净收益不得低于执行前；第 1 步补缺例外，但第 1 步先做同物品保留，见第 6 条）。修订式样 §6.2。
3. D3 采纳：订单排产只在订单改动非空时计算重新配平；只修复本次方案造成的智能排产线失衡（被取走的智能线，或智能线原料结余由 ≥0 变为 <0 或更负）；本订单链与本次方案改动过的产线固定；不做收益填充。
4. D4 采纳：订单排产需求改用有效需求 D_eff（消费者按产出被需要的比例计入），削减、释放、上限试算、short 同一口径。显示的缺口会变少。
5. D5 采纳：重新配平时全部锁定订单链上的产线视为固定；普通智能排产维持式样（链路缺损的订单线可调）。
6. 问题 6 采纳：智能排产第 1 步先把配方正是缺口物品的可调线保留给该物品。
7. 问题 7 采纳：取线顺序改为等级高者先，同等级内原配方相同者先，再空闲、智能、普通、订单线。
8. 问题 8 采纳：未完全配平时把本链所有可释放线一次放回候选池（同配方优先，拿回原配方不算改动）整体重算；须保持终止性与 O2。
9. 问题 9 采纳：重新配平排除本方案改动或撤下的产线。
10. D6：T<E 维持现状。问题 10 记录在案不改。
11. 性能：移植原型 A（auto-plan 精确失效、上界剪枝、两层 Map）与 B（order-plan 每次计算内缓存 lineFor／lineDraw），须在新算法上保持等价或给出差异说明。

### 第 5 轮分工与所有权转交

- `src/game/auto-plan.ts`：所有权由任务 C 转交任务 T（C 结束对该文件的所有权；T 接手第 2、3（auto-plan 侧）、5、6、7、9、11A 条）。
- `src/game/order-plan.ts`：任务 C 继续（第 1、3（触发与调用侧）、4、8、11B 条）。
- 冻结接口：`rebalanceAfterOrderPlan(world, before, touched)`——world 为执行订单改动与绑定后的副本（会被修改），before 为执行前世界（只读），touched 为本次订单排产改动或撤下的产线 `{ kind, index }[]`；返回 `{ count, manual, changes } | null`。order-plan 只在订单改动非空时调用。
- 完成后 T 用 `repro.mjs`、`s-random.mjs`、`s-fuzz.mjs`、`perf.mjs` 复跑，交付通过表。文档由任务 F 同步。

### 第 5 轮复跑结果与追加裁定

T 交付：repro 14 项全部通过（含新增 OP-6a 借用库存已够订单的线、OP-6b 未够不可借）；随机 1000 中 R1–R4、S3、S4、S4b、X1 归零，S1 71→5、O3 142→10、O1b 741→95。剩余：S3a 第 1 步补缺降收益、O3 订单撤线与重新配平乒乓、O1b/O1c/O4/O6b 少量订单排产项。性能：800 线全部候选智能排产约 0.9–1.0 s（后台线程），订单完整预览降至约 10 ms。

12. S3a 取方案 (a)：第 1 步补缺只在被取线的现有贡献低于补回价值时取有配方的线，否则只用空闲线。
13. O3 乒乓取方案 (a)：订单排产撤线校验把智能排产线消费者的用量全额计入，不撤给智能线供料的线。
14. R4s 接受：重新配平不改订单链上的线，可以用空闲线新开订单链上游物品的线给智能线补料。
15. 订单排产默认产线数改为 clamp(max(E, 1))：订单商品尚无产线时预览默认排 1 条，不再默认 0 条无改动。
16. 智能排产单次改动条数：T 统计改动收益分布并提出「改动已有配方的线」的最小收益门槛，避免为微小收益大面积改动，PM 再定。

### 计算中卡片（Task D2）

用户反馈：重新计算时也要显示居中的「计算中…」卡片，同时布局不得高度抖动。前任 Task D 已结束，`src/view/production-pages.ts`（智能排产对话框段）与 `src/view/order-page.ts`（订单排产预览段）所有权转交 Task D2。

17. 重新计算期间用与首次计算相同的「计算中…」卡片替换旧结果区域，不显示旧结果，不另行重复「计算中…」文字；订单排产「预计完成」单行槽计算中保持同高留白。
18. 触发重算的控件及其上方内容在进入计算中与结果返回时屏幕位置不变；卡片填满最后控件到页脚的可见空间；滚动后重算不得因内容变短夹紧滚动位置。

### 第 5b 轮 C 交付与裁定

C 交付：第 13、15 条已实现；seed 212、644 乒乓消除；seed 674 两处根因（第 A 步跨品取放回线、转借后原料未复查）已修，O6b 5→0；repro 14 项通过。O3 剩余 39 条中 36 条为检查器在 T=min 时以默认 T 再排的口径问题，3 条为 seed 251 重新配平按全速、订单排产按 D_eff 计订单链线用量的口径差。O1b、O1c、O4 余项为等级分配局限或检查口径。

19. 采纳 C 决策 1：订单排产增加第三种候选运行（放回线与池合并分配、不优先同配方），只在严格减少缺口时采用。由 C 实施。
20. 采纳 C 决策 2：重新配平判断智能线缺料时，订单链线（重新配平不可改）按 D_eff 计用量，与订单排产一致。由 T 实施。
21. 订单排产从池取线补缺口时，同一候选档内取产出不低于剩余缺口的最低等级线；没有这样的线时取最高等级线后继续。候选档次序（空闲→智能→普通→未完整链订单线）不变。由 C 实施，与第 19 条一并设计。
22. 检查器口径由 T 修正：O3 在 T=min 时以同一 T 再排；O4 对 T<E（含 T=0）跳过；O1b/O1c 的清空基准保留不可撤的无绑定消费者线；放回线受 keep 拒绝而 oracle 利用 need 上限的情况标为口径差。
23. 复跑以 C（第 19、21 条）与 T（第 20、22 条及第 12、16 条）均完成后为准，PM 在 C 完成时通知 T。

D2 交付（PM 已读 diff）：两个对话框计算中均以居中卡片替换结果区；卡片高度计入当前滚动偏移，结果返回后按需补留白，防止滚动位置被夹紧；订单排产「预计完成」槽计算中留空值；确认按钮点击时实时检查是否已发起新计算。未验证：极矮横屏视口下页脚不固定时的高度假设。待文档同步：docs/game-design.md、docs/tasks/2026-12-19-smart-production-plan.md、docs/ui/pages/fields.md、orders.md、workshop.md 中「计算中」的描述，并入第 5 轮结束后的 F 文档同步任务。

### 第 5c 轮 C 交付与裁定

C 交付：第 19、21 条已实现。O1b、O1c 在新检查器下均为 0；seed 323、724、807、93、455 的缺口与上限改善；seed 251 稳定；repro 14 项通过。O3 新增 6 条，其中 seed 250、512、963 待第 20 条复核，seed 854 为补线后原有可撤线多余。800 条产线订单完整预览约 19–45 ms（后台线程）。

24. 采纳「先补后修」：同一品补线后，原有可撤线按 keep(x) 再修剪一遍，一次到位；规格「补线与修剪二选一」相应改写。由 C 实施。
25. 确认合并运行解释：(a) 放回线计入空闲档；(b) 他品正在运行的放回线只在其他候选都不能结束缺口时取用。
26. 不做 max 试算二分，保持 rootRange.max 逐个试算的定义；当前耗时在后台线程内可接受。

C 第 5d 轮交付：裁定 24 已实现（每品先补后修，修剪不计虚拟线，新排的线不参与修剪），seed 854 再排 0 改动；random 1000 中 O1–O6 除「O1b~口径」外为 0；repro 14 项通过。C 对 order-plan.ts 的工作结束，PM 已通知 T 开始最终复跑。

### 第 5 轮最终复跑（T）与裁定

T 交付：第 12、20、22 条完成，第 16 条统计完成；同级空闲位改名精确失效与无缓存参考实现对比 1236 例 0 差异。repro 14/14；s-matrix 28 场景无检出；random 1000 只剩 S3a 9（稳态模型与即时收益口径差）、X1c-chain 227（链上智能线由订单排产按数量模型供料）、O1b~口径 25；seed 250、512、963、854、251 再排与重新配平均为 0。fuzz 余 O3 2、O4 3、O6 1，未经重新配平，属订单排产。性能：智能排产 800 线全部候选约 0.73–0.97 s，订单完整预览 800 线约 19–22 ms。

27. 确认：带订单标记（在锁定订单链上）的智能线视为订单链线，重新配平不以其为保护对象，与第 20 条一致。
28. 第 16 条门槛取相对 10%：改动已有配方的线时，收益提升须达到该线原贡献的 10% 以上；原贡献为 0 的线不受门槛限制。由 T 实施。
29. X1c-chain 不改：链上智能线的供料以订单数量模型为准，订单排产不为产速口径补线。
30. fuzz 剩余 O3（seed 1002、1038）、O4（seed 1014）、O6（seed 1027）交回 C 定位根因，属缺陷的修复。C 与 T 完成后由 T 做一次收尾复跑。

C 第 5e 轮交付：seed 1002 O3 为缺陷已修（合并轮借来的线在本品自有留线足够后退还；新增「不退还」合并轮，结果「松」时不采用）；repro 14 项通过，random 1000 与 5d 逐条一致；订单完整预览 800 线约 16 ms。

31. seed 1027 O6 接受：被打断的运行线是唯一完全配平方案所需，空闲线补不平缺口时允许取他品运行中的放回线。检查器对此类标为口径差。
32. 采纳 C 提案：T≥1 时允许 A、B 两步为上游补线并报缺口；第 0 步（订单商品线）仍只在 T>E 时增加。减线时可同时补齐上游缺失环节（seed 1038：不再先撤 C02、再排又加回）。由 C 实施。
33. 检查器 O4 的跳过条件加上 T=0（`p.rootLines === 0`）。由 T 实施。

C 第 5f 轮交付：裁定 32 已实施（T≥1 时 A、B 两步补线，T<E 未配平时报缺口；第 0 步仍只在 T>E 时增线）；seed 1038 一次到位，再排 0 改动；random 1000 无差异，fuzz O3 清零。未验证：T<E 且确有缺口的实例。PM 已通知 T 收尾复跑，O4 跳过条件改为只跳过 T=0。

### 文档同步（F2）与口径确认

F2 已同步规格、game-design、ui/pages、旧任务文档修订注记、feedback-checklist 与 performance。代码与裁定措辞不一致处，PM 确认以代码为准：

34. 第 28 条门槛按配方包判定：G 不小于该包所取富余线成本之和的 10%。
35. 第 7 条「同等级原配方相同者先」由「已在产出本链物品的产线不被该包取用」实现。
36. 第 3 条重新配平只修复受保护智能线的缺料，被订单排产取走的智能线原产出不单独重建。
37. 第 1 条借用：借用线改排他配方时去除原绑定，留在原配方时追加本订单绑定；配方与批次物品都不在本订单链上的可借用线归入第三档。
38. D2 补正：智能排产「执行」点击时实时检查是否已发起新计算，与订单排产一致。

### 畜牧空闲位不排产（用户反馈）

用户反馈：「畜牧作为一级产线为空时居然出现智能排产不排产」。T 定位根因：第 2、3 步根配方只取 `orders.capacity` 中产能大于 0 的商品及其订单链（auto-plan.ts 713–719 行，规格 §5.1 第 66、68 行）；本周目未生产过含该原料的商品时，空闲原料位不会被填，新周目尤甚，田地、鱼塘、矿洞同理。

39. 采用方案 A：第 3 步（收益填充）的根配方在本周目物品之外，加入范围内各类别已研发的原料（无投入物品）；第 2 步根配方与 λ 不变。规格 §5.1 同步。料坊、工房空闲位的根配方范围不变（待用户确认是否扩至全部已研发物品）。由 T 实施，新增 repro LV-1a/1b/1c。

用户纠正（2026-12-20）：「所有产线的普通智能排产只能排本周目已经生产过的产物。防止订单生成那里出问题。」「我前面遇到的情况是连本周目产过的畜牧都没有排上」「哪怕最后空了一个一级产线，他不能闭环整个生产链，那也可以填充一个当前选择价值最高的一级产线呀。除非用户本周目一个畜牧都没产过。」

40. 裁定 39「加入全部已研发原料」撤销。智能排产安排的配方只取本周目已生产过的物品：以 `world.merchant.produced`（真实完工时记录、售庄 `resetMerchantRun` 清空、覆盖全部类别）为准，与所选类别取交集。原「本周目物品＝orders.capacity 商品及其订单链」的定义废止，畜牧等原料只要本周目产过即可作为根配方。空闲原料位因此可单独填入本周目产过、所选口径下价值最高的原料，不要求闭环；本周目一种都没产过的类别保持空闲。由 T 实施。

用户追加（2026-12-20）：「二级产物也不一定要闭环，可以判断一级产物有没有多余，如果有多余的，那么二级即使没有闭环到三级商品，也可以智能排产」

41. 一级原料有结余时，空闲料坊位可排本周目产过的二级中间产物消耗结余，不要求有三级商品线消费；中间产物有结余时空闲工房位同理。条件：收益提升为正；不得抢占其他线的原料，也不得使原有消费线断料。由 T 核对现行代码，不满足即修，新增 repro LV-2a/2b/2c。

T 交付（裁定 40、41）：auto-plan.ts 以 `runItems`＝merchant.produced ∩ 已研发 过滤全部新线（含重新配平），第 2、3 步对每个本周目物品单独做根，不再读 orders.capacity；裁定 41 现行代码已满足（配方包用上游现有结余、按上游售价扣除，增益为正才排，不取会使原物品结余为负的线）。repro 24/24，等价验证 1236 例 0 差异；random 1000 不变，S6/S6r/X1c-unrun 为 0。fuzz 新增 O3 1 条（seed 1027 第 79 步），与裁定 40 无关，属 order-plan.ts，交回 C。

42. 原料结余不足一条中间产物线满速、且无空闲原料位时，不排该中间产物（部分供料线在分配次序中会与原有消费线争料）；待用户确认是否改为允许。

C 第 5g 轮交付：seed 1027 第 79 步 O3 为缺陷已修（释放轮中已还给本品且只绑本订单的释放线纳入修剪候选，修剪后变空闲，无人取用时末尾撤下），一次到位、再排 0 改动；repro 24/24，random 1000 逐条无差异，fuzz 无 O3/O4/O6。

## 第 6 轮：几百条产线时操作不跟手（2026-12-20）

用户反馈：「几百条产线时，智能排产的操作依然不跟手。会卡一下再切换界面。之前提到过做成子线程计算……似乎没有奏效？」

PM 定位（读码与脚本计时，未在浏览器实测）：排产计算已在子线程；800 条产线时主线程上的复制世界约 1 ms、可调条数 0.4 ms、结算 2 ms，均不是卡顿来源。主线程开销在界面：

1. 价格、范围按钮点击后先 `await quietAction('updateSettings')`（整份世界复制、结算、写存档），存档完成后才切换按钮并显示「计算中」。
2. 智能排产改动列表 `scrollList` 未用虚拟模式，结果到达及之后每次重绘都重建全部改动卡片（几百张）。
3. 对话框打开时下层功能页同帧重绘（canvas-ui.ts 重绘先画页面再画对话框）；产线页设施、工位列表同样未用虚拟模式，每秒或每次完工重绘都重建全部产线卡。

43. 第 6 轮目标：几百条产线时，智能排产面板的打开、价格与范围切换、结果显示都在点击的同一帧有反馈，不因存档与全量列表重建卡顿；排产结果、执行语义（预览→确认强制执行）、画面与存档内容不变。由 D3 实施（任务卡见下）。

### 任务卡 D3（新建上下文）

- 目标：上述 1–3 三处根因。
- 所有权：`src/view/production-pages.ts`、`src/view/order-page.ts`（只限订单排产改动列表）、`src/view/canvas-ui.ts`（只限 `scrollList` 虚拟模式所需能力）、`docs/performance.md` §5 第 4 条。
- 成果物：代码改动、等价论证（画面、命中、焦点定位、引导目标、三维产线预览与进度显示不变）、PM 可核对的 diff 说明。
- 禁止：测试、冒烟、预览、编译；改变排产算法、执行语义或存档字段。

### D3 交付与第 6b 轮裁定

D3 交付：智能排产点击即时反馈（本地待存选择、存档推迟到反馈帧之后、执行前先补存）；智能排产与订单排产改动列表、产线页设施与工位列表（完整卡、紧凑卡）改用虚拟模式，内容键为 `autoChangeKey`、`planChangeGrid` 的键、`facilityCardKey`、`stationCardKey`、`compactCardKey`；canvas-ui 虚拟行补记倒计时监视的产线（产量飘字）；performance §5 第 4 条同步。canvas-ui.ts、production-pages.ts 中管理员横幅、`lineDetailKind` 与详情 `source` 的改动不属于本任务。

44. 动作进行中的重绘，未建行沿用非等待状态已缓存的行形状；已建行照常按等待状态绘制；等待状态下的控件数差异不删除缓存。依据：等待期间输入全部被拒，占位控件收不到输入，画面相同。
45. 后台存档因另一动作进行中被拒时不回退选择，动作结束后重试；只有不忙时失败才回退到已存设置。

D3 第 6b 轮交付：裁定 44（等待状态下未建行沿用非等待形状，等待状态的控件数差异不删缓存）、裁定 45（面板新增 `isBusy`，正忙时等待重试，不忙仍失败才回退）。核实结论：等待状态只改变控件与点击区域登记、焦点描边、按钮颜色，不影响行高与几何。已知差异：动作进行的窗口内，Tab 序号与静默动作期间的引导标记可能落在未建行的占位上，动作结束重绘即恢复。PM 读 diff 后执行 `npm run build` 通过（仅分块体积警告）。浏览器实测未进行。

## 第 7 轮：排产物品范围由玩家选择（2026-12-20）

用户：「是根据本周目已经生成过的物品进行智能排产，还是用以研发的物品进行智能排产，应该由用户来决定。那么对应的应该给用户一个选项来控制。默认是本周目已经生成过的物品。」

46. 智能排产设置新增物品范围 `items`：`'produced'`（本周目产过，裁定 40 的口径，默认）或 `'researched'`（全部已研发物品）。智能排产安排的配方（第 1–3 步新线与重新配平）只取所选范围内的物品：`produced`＝`world.merchant.produced` ∩ 已研发，`researched`＝已研发。其余规则（第 1 步缺口、第 2 步订单链 λ、第 3 步收益填充、10% 门槛、收益保护、执行语义）不变；订单排产不受影响。
    - 存档：`settings.autoPlan` 为 `{ price, kinds, items }`；旧档缺 `items` 或值不在两项内时读作 `produced`；`items` 只有两种合法值，其余视为无效设置并整体读作默认（与现行 `price` 规则一致：缺 `items` 合法，值非法则整个设置无效）。`schemaVersion` 不变。
    - 接口：`autoPlanSettings(world)` 返回 `{ price, kinds, items }`；`planAutoLines(world, { price, kinds, items })`；`computeAutoPlan(world, { price, kinds, items })`；`updateSettings({ autoPlan: { price, kinds, items } })`。
    - 界面：智能排产面板「价格」分段之后新增一行分段单选（两项），切换方式与价格相同（即时反馈、后台存档）。

### 任务卡
- T3（新建上下文）：`src/game/auto-plan.ts`、`src/platform/plan-compute.ts`、`src/platform/plan-worker.ts`、`src/platform/world-save.ts`（autoPlan 规整处）、`src/main.ts`（updateSettings 的 autoPlan 处）、场景脚本（scratchpad）。
- D3（续用，同一面板连续成果物）：`src/view/production-pages.ts` 面板 UI、12 语言 `src/locales/*/production.ts` 新词条。
- F2（待 T3、D3 完成后）：规格、game-design、ui/pages 同步。

T3 交付（裁定 46 逻辑）：`autoPlanItems`、`validAutoPlanSettings`／`autoPlanSettings` 带 `items`，`planItems(world, items)` 取代 `runItems`，重新配平按存档 `items`；plan-compute、plan-worker、main.ts（updateSettings 写入 `items`，缺省写 `'produced'`）、world-save（有效时保留 `items`，旧档不写）同步。`'produced'` 与缺省调用对改前基线逐字节一致（random 1000、fuzz 40×200、repro）。repro 新增 IT-1a/1b/1c、IT-2a/2b，共 29 项通过。D3 交付面板「物品」分段（`production.autoPlan.items`、`itemsProduced`、`itemsResearched`，12 语言），中文用「本轮产过」与现有「本轮」用语一致。

47. `'researched'` 偶尔比 `'produced'` 收益低（贪心所致，随机 5/1000，800 线最多低约 17%）。裁定：`'researched'` 时同时计算 `'produced'` 预览，取执行后每小时净收益较高者，相等取 `'produced'`；重新配平不适用。由 T3 实施。

T3 第 7b 轮交付（裁定 47）：`researched` 低于 `produced` 降为 0（新不变量 S7）；物品集合相同时直接返回 `produced`（确定性等价）。遗留：少数世界首次取 `produced`，再排取 `researched` 仍有小幅提升（单向，无交替）。

48. 排产一次到位：`'researched'` 选出较优方案后，在其执行后的副本上继续按裁定 47 排产，直到无改动或收益不再严格上升（设轮数上限），各轮改动合成一份预览（同线多次改动取原 `from`、最终 `to`，回到原配方的去掉），执行合成预览与逐轮执行结果相同。由 T3 实施。

T3 第 7c 轮交付（裁定 48）：`researchedRounds = 8`；多轮合成预览；stab 4000 次与 t3-r48 6000 次中，执行后再排 0 改动；S7 为 0；repro 29 项通过；`'produced'` 逐字节一致；800 线 `researched` 约 1.1–1.4 s（子线程）。合成执行与逐轮执行 12 例一致。PM 裁定可接受两处理论差异：先改 B 再改回 A 的线在合成中不动（不打断原批次）；分组顺序不同导致的开批先后差异与单轮执行相同性质。PM 执行 `npm run build` 通过。待 F2 同步文档（裁定 43–48）。

F3 交付：规格（§3 物品行与切换存档、§5 排产物品、§6.2 第 6 条比较与多轮、§8.2.4、§10.3、§11、§12、§14）、game-design、ui/pages/fields.md、workshop.md、feedback-checklist 已按代码同步裁定 43–48；措辞以代码为准（items 非法时整个设置无效；轮数上限 8 含第一轮；合成执行与逐轮执行仅各线最终配方相同）。PM 接手 performance.md §2 耗时一句（D3 已结束），补「全部已研发」约 1.1–1.4 秒。

用户反馈：「你用一个tab的形式给用户选择是 本轮还是全部 太浪费空间了」

49. 「物品」小标题加两项分段改为一行开关（`panel.toggle`，与批量升级「平均分配」相同形式），打开＝`'researched'`，默认关；词条改为一条开关文字。由 D3 实施；F3 之后同步规格 §3、ui/pages 措辞。

用户：「放到范围下面去，这个switch」

50. 「含未产过的物品」开关移到「范围」类别按钮两行之下、预览汇总（或「计算中…」框）之上。D3 已结束，PM 接手 production-pages.ts 此处移动；F3 同步文档位置描述。

F3 第 7d 轮交付：裁定 49、50 的开关写法与位置已同步规格、game-design、ui/pages、feedback-checklist。F3 执行替换命令时 shell 反引号误触发两次 `npm run build`（dist 已忽略，无仓库文件变化）。PM 在裁定 49、50 改动后各执行一次 `npm run build`，均通过。
