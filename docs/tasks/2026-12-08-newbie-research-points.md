# 新手任务发放普通研发点

## 用户目标

新手任务增加普通研发点奖励，提高前期留存，让研究抽取更有收获。入门主线与产业支线都增加。

## 用户决定

1. 入门主线与产业支线任务按下表发放固定普通研发点。
2. 抽数增加后，新配方挑战订单增多，每种商品首次完成挑战订单发放的时空胶囊随之增加；用户接受，时空胶囊规则不改。
3. 已领取新手任务奖励的存档不补发普通研发点。
4. 任务所发普通研发点不乘普通研发点倍率，与该任务金币在同一次任务结算入账。

## 数值

单位为普通研发点。

| 组 | 任务与数值 | 小计 |
|---|---|---:|
| 入门主线 | firstFlour 100（不变）、firstOrder 300、firstSale 300、firstPlot 500、firstUpgrade 500、firstSeed 1,000（原 200）、firstSwitch 1,000、reserveStock 500、addProcessor 1,000、addRefinery 1,000、stationUpgrade 1,000、recipeTrio 1,500、fieldLevel10 2,000、codex20 3,000；firstHarvest、breadRecipe、firstBread 为 0 | 13,700 |
| 畜牧支线 | livestockIntro 500、collectLivestock 500、buildLivestock 300、livestockUpgrade 500、firstLivestockProcessing 1,000 | 2,800 |
| 水产支线 | fishIntro 500、collectFish 500、buildFish 300、fishUpgrade 500、firstFishProcessing 1,000 | 2,800 |
| 矿业支线 | miningIntro 500、collectMining 500、buildMine 300、miningUpgrade 500、firstMiningProcessing 1,000 | 2,800 |
| 复合与经营支线 | firstMixedProduct 2,000、newFarm 2,000、firstTech 500、delegationTech 500 | 5,000 |
| 新手合计 | 入门主线 13,700 + 产业支线 13,400 | 27,100 |

长期 38 项不变（24,200）。`taskBasicResearchPointRewards` 全部条目合计 51,300。金币、高级研发点与时空胶囊的任务奖励数值不变。

## 补齐环节

- 首单同时结算：首张订单交付在同一次任务结算中达成「完成1件订单」与「第一次出货」，两项共发 600 普通研发点，另加该订单按奖励时长与高额保底 100 计算的普通研发点。
- 固定解锁：乡村面包 → 甘蔗 → 糖浆 → 焦糖饼干按配方状态判定，与单次发放点数无关。首抽用「磨出面粉」的 100 点固定解锁乡村面包；首单交付后的下一抽固定解锁甘蔗并达成「研发甘蔗」（1,000 点）；糖浆与焦糖饼干随后依次固定解锁。
- 可解锁池抽空：前期点数增多时，前置已满足的可解锁池抽空后剩余抽数按现行规则提升品质，本卡不改此规则。
- 已领取回执：任务回执已存在的存档不补发，读档不迁移。

## 改动文件

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| T-CODE | 子代理（代码） | `src/game/objectives.js` | `taskBasicResearchPointRewards` 新手条目按数值表 |
| T-DOC-1 | 子代理（文档） | 本卡、`AGENTS.md`、`docs/game-design.md`、`docs/economy-guidelines.md`、`docs/tasks/2026-12-08-long-term-basic-research.md` | 入门主线与产业支线任务表新增「普通研发点」列并写明合计；§5.3、首几抽说明、验收 A14、E-22 与 AGENTS.md 同步；长期任务卡加修订注记；三张任务表金币列按 `objectives.js` 的 `taskCoinRewards` 对齐 |

上下文选择：两张任务卡各自新建干净上下文。

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态与衔接 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| 任务结算 | 入门主线或产业支线任务首次满足完成条件 | 按数值表发放固定普通研发点 | 普通研发点与金币在同一事务入账；任务卡奖励行显示普通研发点 | 金币、高级研发点、时空胶囊数值；长期任务奖励；不乘倍率；已领取任务不补发 | diff |

## 未验证项

- 未验证（用户未授权测试/编译）：测试、编译与实机均未运行。
- 新手任务卡奖励行同时显示金币、时空胶囊与普通研发点时的排版未验证。
