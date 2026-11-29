# 研发树分层与研发只收金币

## 用户确认的需求（2026-11-29）

- 研发前置分层：一级产物（原料 C/L/F/M）的前置只用一级产物；二级产物（I/IL/IF/IM）的前置为其配方全部投入（可为一级或二级）；三级产物（商品）的前置为其配方全部投入（二级）。去掉商品之间的串联（含 P01–P07 新手链、P169、PT50）。
- 一级产物前置用「同类上一项」，不必严格按编号；L01、F01、M01 保持现前置（C01、C01、L01）。
- 研发去掉全部材料，只收金币；不把材料价值折算进金币。研发报价公式去掉材料相关项。
- 五项研发手册（配方笔记，农业／畜牧／水产／矿业研发手册）改为减少研发金币，满级 50%；已升等级保留，不返还。
- 任务金币上限重算；修改生成器（放宽 1.14 快照对研发前置与耗材的锁定）；经济版本升级 LT-2026-11-v14；规约、界面、引导、测试同步修改；新手节奏（E-13）用新报价重算，不达标先调研发报价。
- 挑战订单研发缺口随前置变小，接受。
- 旧研发顺序资料（game-design §5.2 串联表、`docs/research-pacing.json`、`scripts/compile-content.mjs`）标为历史停用。
- 授权：运行 `npm run content:generate`、`npm run balance:check` 与测试；修改测试与 `scripts/lib/time-cost-scenarios.mjs`（含修正主线／支线／长期计数断言）。

## 冻结规则（PM 决定）

### 一级产物前置

| 组 | 链 |
|---|---|
| 食用作物 | C02←C01，C03←C02，…，C50←C49 |
| 纺织染料 | C51←C01，C52←C51，C57←C52，C58←C57，C59←C58，C60←C59，C61←C60 |
| 药草 | C53←C01，C54←C53，C62←C54，C63←C62，C64←C63，C65←C64 |
| 酿造 | C55←C01，C56←C55，C66←C56，C67←C66，C68←C67 |
| 树木 | C69←C01，C70←C69，…，C73←C72 |
| 畜牧 | L01←C01，L(n)←L(n−1) |
| 水产 | F01←C01，F(n)←F(n−1) |
| 矿产 | M01←L01，M(n)←M(n−1) |

### 二级、三级产物前置

- 等于该品项生产配方的全部投入 ID（顺序与 05 配方一致）。

### 研发报价

- 「单纯去掉材料」：研发金币沿用原公式中扣除材料后的金币部分，不把材料价值加回金币。计算时以该节点的新前置作为名义材料清单，按原 `researchPrices` 的规则（总价下限、继承前置报价、等分预算、产能件数上限）求出总价与名义材料现值，研发金币 = 总价 − 名义材料现值；名义材料不向玩家收取，也不写入运行目录。
- （修正记录：首版生成按「研发金币 = 总价」实装，等于把材料价值折进金币，与用户「不要折算」不符，已退回重算。）
- 运行目录 `research[id]` 只含 `coins` 与 `requires`（不再有 `costs`）。06 研发表去掉「耗材 ID」列。

### 研发手册

- 原「降研发材料件数」改为降研发金币：`coins × (10000 − reduction) / 10000` 向上取整，`reduction` 沿用现有技能曲线（满级 5000 基点）。覆盖范围不变（农业手册：C 与 I；畜牧／水产／矿业手册：各自 L/IL、F/IF、M/IM；配方笔记：其余商品配方）。

### 界面

- 研究页去掉「研发所需材料」展示与「材料不足」状态；研发按钮禁用原因：前置未完成为「前置研发还没完成」，金币不足为「金币还差 X」。
- 管理员指导中研发材料不足的分支与台词删除或改为只讲金币。

## 任务卡

| 任务 | 所有者 | 可编辑文件 | 成果 | 依赖 |
|---|---|---|---|---|
| RT-1 目录与生成 | 子代理 rt-catalog（新上下文） | `docs/expansion/`（02、05、06、07、08、01 的版本与研发文字、README）、`scripts/generate-game-data.mjs`、`scripts/long-term-balance.mjs`、`scripts/validate-expansion-spec.py`、`scripts/compile-content.mjs`（仅停用注释）、`docs/research-pacing.json`（不改内容；停用说明写在 07）、`src/content/game-data.json`、`src/content/task-coin-caps.json`（由生成器写） | 新前置、新报价、v14 目录与任务上限 | — |
| RT-2 研发规则 | 子代理 rt-rules（新上下文） | `src/game/advancement.js`（及 `src/game` 内其他读取研发材料的代码） | 研发只扣金币、手册降金币 | 接口：`research[id] = {coins, requires}` |
| RT-3 界面与引导 | 子代理 rt-view（新上下文） | `src/view/research-page.js`、`src/view/research-tree.js`、`src/view/manager-help.js`、`src/view/manager-help-text.js`、`docs/ui/pages/research.md` | 去材料展示、新提示、引导台词 | 接口同上；`researchOffer` 不再返回材料 |
| RT-4 长期正文 | 子代理 rt-docs（新上下文） | `docs/game-design.md`、`README.md` | 研发与手册设定、§5.2 历史停用备注、版本号 | — |
| RT-5 测试与模拟 | 子代理 rt-tests（新上下文） | `tests/`、`scripts/lib/time-cost-scenarios.mjs`、`scripts/check-time-cost-balance.mjs` | 断言更新；运行 balance:check 与测试并报告 | RT-1～RT-3 完成后 |
| RT-6 规约 | PM | `AGENTS.md`、`docs/economy-guidelines.md`、`docs/feedback-checklist.md`、本文件 | 规约同步 | — |

PM 读 diff 并执行最终编译。E-13 不达标时由 RT-1 调整研发报价（经 PM 确认方案）。

## 状态

- RT-1～RT-7 已完成；v14 目录与任务上限已生成，`content:check` 通过。死科技检查：839 项全部可达，配方投入均在前置内，分层规则零违规。
- E-13 实测（`balance:check`）：首面包 57 秒、首畜牧 102 秒、首水产 150 秒、首复合商品 551 秒，均达标。首复合场景采用「研发一项后立即生产一批」的策略（PM 认可：符合真实玩家行为；旧脚本靠采购研发材料附带的产线收入，去材料后不复存在）。
- 用户决定（2026-11-29）：游戏初期的旧测试标为历史。`tests/canvas-input-regressions.test.js` 移至 `tests/legacy/canvas-input-regressions.legacy.js`，不参与 `npm test`；`balance:check` 默认只跑目录检查与新档开局，长期场景 `checkScenarios` 仅在 `--legacy-scenarios` 下运行；`docs/verification.md` 与 07 §7.11 同步。
- 移交后（用户取消再测前已跑完）：`npm test` 242 项全部通过；`balance:check` 退出码 0。
- 用户确认（2026-11-29）：离线超过代管上限的部分不生产、不出单，回来时日期直接切换到当天、只换日一次，跳过的日期不补发；已写入 docs/game-design.md 离线结算段。
