# 玩法引导翻译任务

[玩法引导式样](2026-12-17-guided-play.md) · [多语言](../i18n.md) · [管理员性格](../npc-personalities.md) · [新增语言与翻译技能](../../.agents/skills/farm-i18n-language/SKILL.md)

## 1. 目标

把 `src/locales/zh-CN/playGuide.ts` 翻译成其余 11 种语言，并在各语言包入口注册。翻译前这些语言运行时回退显示简体中文。

| 语言包 | 文件 |
|---|---|
| zh-TW、en-US、ja-JP、vi-VN、pt-BR、hi-IN、es-ES、tr-TR、de-DE、fr-FR、ko-KR | `src/locales/<code>/playGuide.ts`（新建）、`src/locales/<code>/index.ts`（注册） |

源文件只有 `src/locales/zh-CN/playGuide.ts`。不改源文件，不改 `src/view`、`src/game` 下的任何文件。

## 2. 词条结构

键名、对象嵌套与 zh-CN 完全一致，前缀为 `playGuide.`：

| 键 | 内容 |
|---|---|
| `ask.teach`、`ask.skip` | 询问气泡下的两个按钮「教教我」「不用了」 |
| `decline.title`、`decline.body`、`decline.confirm` | 「不再提示」确认窗的标题、正文（含 `{lesson}`）、确认按钮。取消按钮用 `common.cancel`，本分类不含 |
| `lessonNames.<课ID>` | 14 个课名，代入确认窗正文的 `{lesson}` |
| `talk.<talkKey>.<female／male／robot>.<ask／lead>` | 讲解者立绘头顶气泡：询问句与引导句 |
| `tips.<岗位>.<female／male>.<tipKey>`、`tips.robot.<tipKey>` | 亮圈旁小气泡的一句台词 |

`talkKey`：field、processing、refining、ordersAccept、ordersDeliver、upgrade、livestock、fish、mine、capsule、expeditionStart、expeditionClaim、merchantTrade、market、tech、sellFarm。

各岗位的 `tipKey`：

| 岗位 | tipKey |
|---|---|
| field、processing、refining、livestock、fish、mine | building、open、assign、filterAll、choice、confirmPlan、buy、pick、place、upgrade、confirmUpgrade |
| orders | building、openOrder、deliverNow、deliver、accept |
| tasks | building、accelerate、confirmAccelerate |
| merchant | building、tabExpedition、route、autoLoad、start、startConfirm、claim、tabSell、chooseAmount、amount、confirmSell |
| warehouse | building、market、tabRising、marketItem、closeMarket、filterAll、sell、amount、confirmSale、detail、reserve |
| research | building、tabTech、filterReady、node、confirmTech |
| estate | building、sellFarmEntry |
| robot | 以上全部键的并集，同名键只有一份 |

以 zh-CN 文件的实际键为准；与本表不一致时按 zh-CN 文件翻译，并在交付报告中列出差异。

## 3. 讲解者与语气

- `female`／`male` 为该岗位管理员的女声与男声版本，人物对应见下表；语气按[管理员性格](../npc-personalities.md)该人物的描述，与该语言包 `dialogue.ts` 中同一人物已有台词的口吻一致。
- `robot` 为夜班代工机器人，男女外观共用一套，程序式语气：短、平、不带情绪，不加称呼。
- 人物名字不出现在台词中。需要时以该语言包 `managers.ts` 的现有译名为准。

| 岗位 | female | male |
|---|---|---|
| tasks | 露斐 | 维诺 |
| estate | 瑟菈 | 斐洛 |
| field | 莉芙 | 芮可 |
| livestock | 米绒 | 塔珀 |
| fish | 缇澜 | 泊恩 |
| mine | 诺珥 | 赛穆 |
| processing | 芮塔 | 柯斐 |
| refining | 塞菈 | 诺铎 |
| warehouse | 薇珀 | 米昂 |
| research | 芙缇 | 伊珞 |
| orders | 茜梨 | 奥林 |
| merchant | 赛琳 | 洛缇 |

## 4. 引用界面文字

台词里「」括起的词是界面上的按钮、页签或名称，显示为红色强调。译文保留「」（所有语言都用这对括号），括号内的文字必须与该语言包里对应词条的现有译文逐字一致。先在目标语言包中查下表的键，再写台词：

| zh-CN | 语言包键 |
|---|---|
| 选择位置 | `harbor.pick` |
| 确认放置 | `harbor.place` |
| 升级 | `production.common.upgrade` |
| 确认升级 | 生产页 `production.*.confirmUpgrade`；研究页 `research.*.confirmUpgrade` |
| 立即交付、交付、接受 | `orders.*.deliverNow`、`orders.*.deliver`、`orders.*.accept` |
| 加速 | `production.*.accelerate` |
| 远征 | `nav.merchantExpedition` |
| 近郊集市 | `merchant.*.name`（路线 suburb） |
| 一键装货、出发、领取奖励 | `merchant.*.auto`、`merchant.*.start`、`merchant.*.claim` |
| 卖出 | `nav.merchantSell` |
| 选择数量 | `merchant.wanted.choose` |
| 确认卖出 | `merchant.*.sell`（确认按钮） |
| 市场行情、出售、详情 | `management.warehouse.market`、`management.warehouse.sell`、`management.warehouse.details` |
| 确认出售 | `management.*.confirm`（出售弹窗） |
| 留存数量 | `management.warehouse.reserve.title` |
| 全部 | 仓库筛选的「全部」；生产岗位 `filterAll` 为选择弹窗的 `production.choose.filter.all` |
| 改吧 | `production.planChange.confirm` |
| 经营改良 | `nav.efficiency` |
| 可升级 | `research.tree.readyToggleTech` |
| 代管时长 | `game.tech.delegation` |
| 出售庄园 | `nav.farmSale` |
| 100、教教我、不用了、不再提示 | 本分类内，按本文规则翻译 |

表中带 `*` 的键，用 zh-CN 文件中该文字所在的完整路径到目标语言包中查找。查不到对应译文时，在交付报告中列出，不自造。

## 5. 占位符

占位符原样保留，名称不翻译，可以调整位置：

| 占位符 | 代入内容 |
|---|---|
| `{action}` | 安排按钮文字（播种、安排养殖、开采、选择配方、换种等） |
| `{item}` | 品项名 |
| `{buy}` | 购买按钮文字（购地、购买养殖场等） |
| `{building}` | 建筑所在页面的导航名 |
| `{place}` | 时空胶囊加速的类别名 |
| `{lesson}` | 课名（`lessonNames`） |

`{action}`、`{item}`、`{buy}` 代入的是完整按钮或物品名，台词中把它们放在「」内（与 zh-CN 相同）。

## 6. 长度

- `ask`、`lead`：显示在立绘头顶气泡，320 逻辑像素竖屏下 15px 字，每行全角 17／半角 32，最多 4 行；每句目标长度为全角 24／半角 44 以内。
- `tips`：小气泡最大宽 240 逻辑像素（含头像），14px 字，最多 2 行；固定部分目标为全角 12／半角 22 以内，代入占位符后不超过 2 行。
- 按钮与确认窗：按 zh-CN 文件中各词条注释的上限。
- 超出上限时改写为更短的表达；仍超出的列入交付报告。
- 每条词条上方的「用途｜上限」注释原样保留，不翻译。

## 7. 其他规则

- 只保留当前操作所需的信息，与原文语义一致，不添加解释。
- 资源名（时空胶囊、高级研发点等）与该语言包现有译法一致。
- 专有名词先查 `docs/i18n-glossary/<code>.md`，表中已有的直接沿用；新译名登记到术语表。
- 文件为 UTF-8（无 BOM），换行符与现有语言包文件一致；写入后读回确认无乱码。
- `index.ts` 中按 zh-CN 入口的位置加入 `playGuide` 的 import 与 `messages` 项，其他内容不动。
- 用户未授权时不运行测试、编译、类型检查或预览。
- 不向远端推送。

## 8. 交付清单

- [ ] 11 个 `playGuide.ts` 的键集合与 zh-CN 完全一致。
- [ ] 11 个 `index.ts` 已注册 `playGuide`。
- [ ] 每条「」内文字与该语言包对应词条一致；查不到的已列出。
- [ ] 占位符逐条核对，无增减、无翻译。
- [ ] 超出长度上限的词条已列出。
- [ ] 新译名已登记术语表。
- [ ] 文件编码与换行已读回确认。
- [ ] 未运行的验证写明「未验证」。

## 9. 交给翻译 AI 的提示词

按语言拆分时，每个翻译 AI 负责一种或几种语言，把下文 `<code>` 替换为负责的语言包代码。

```
你负责《放置庄园》玩法引导台词的翻译，语言包：<code>。

1. 先读：
   - docs/tasks/2026-12-17-guided-play-i18n.md（本任务的全部规则，以此为准；收尾句见第 10 节）
   - .agents/skills/farm-i18n-language/SKILL.md 的「翻译规则」「专有名词与查证」两节
   - src/locales/zh-CN/playGuide.ts（源文）
   - docs/npc-personalities.md（人物语气）
   - docs/i18n-glossary/<code>.md（术语表）
2. 在 src/locales/<code>/ 新建 playGuide.ts，键与嵌套与 zh-CN 完全一致，保留每条注释原文；在 src/locales/<code>/index.ts 注册 playGuide。
3. 台词里「」内的界面词，必须先在 src/locales/<code>/ 中查到对应词条的现有译文，逐字照用（对照表见任务文档第 4 节）。
4. 占位符 {action} {item} {buy} {building} {place} {lesson} {time} 原样保留。
5. 按任务文档第 6 节控制长度；人物语气参照该语言包 dialogue.ts 中同一人物的已有台词。
6. 只编辑 src/locales/<code>/playGuide.ts、src/locales/<code>/index.ts、docs/i18n-glossary/<code>.md。不运行测试、编译或预览，不 git commit/push。
7. 收尾句（tips 下以 done 开头的 15 个键）按任务文档第 10 节翻译：占位符 {item} {time} 原样保留，固定部分目标全角 22／半角 40 以内，语气与同一人物的其他台词一致。src/locales/<code>/playGuide.ts 已存在时，只在对应岗位的 female／male 与 robot 末尾补齐 zh-CN 有而本文件缺少的 done 键，已有词条不改。
8. 交付报告：变更文件；查不到对应界面译文的词；超出长度上限的词条；新增术语；未验证项。
```

## 10. 收尾句（追加）

zh-CN 新增 15 个收尾键，放在 `tips` 下，与其他 tipKey 同级，键名以 `done` 开头。讲解者在玩家完成一步关键操作后从画面底部升起，在立绘头顶气泡说一句，玩家点按后退下（式样 §6.5）。已交付 `playGuide.ts` 的语言只补这些键。

| 键 | 说话时机 | 占位符 |
|---|---|---|
| `doneAssign` | 安排生产成功，产线已开始生产 | `{item}`、`{time}` |
| `doneAssignWait` | 安排生产成功，产线等材料备齐再开工 | `{item}`（zh-CN 只有莉芙一句使用） |
| `doneBuy` | 购买产线并「确认放置」后 | — |
| `doneUpgrade` | 产线「确认升级」后 | — |
| `doneAccept` | 订单「接受」后 | — |
| `doneDeliver` | 订单「立即交付」或「交付」后 | — |
| `doneAccelerate` | 胶囊加速弹窗「加速」后 | — |
| `doneStart` | 远征出发确认后 | `{time}` |
| `doneClaim` | 远征「领取奖励」后 | — |
| `doneSell` | 行脚商「确认卖出」后 | — |
| `doneSale` | 仓库「确认出售」后（含行情出售） | — |
| `doneReserve` | 点开「留存数量」面板后 | — |
| `doneTech` | 经营改良「确认升级」后 | — |
| `doneDraw` | 「研究一次」的结果弹窗关闭后 | — |
| `doneSellFarmEntry` | 点开「出售庄园」页后 | — |

各岗位的收尾键：

| 岗位 | 收尾键 |
|---|---|
| field、processing、refining、livestock、fish、mine | doneAssign、doneAssignWait、doneBuy、doneUpgrade |
| orders | doneAccept、doneDeliver |
| tasks | doneAccelerate |
| merchant | doneStart、doneClaim、doneSell |
| warehouse | doneSale、doneReserve |
| research | doneTech、doneDraw |
| estate | doneSellFarmEntry |
| robot | 以上全部 15 键，各一份 |

female 与 male 各一套，共 85 条：生产六岗 48、orders 4、tasks 2、merchant 6、warehouse 4、research 4、estate 2、robot 15。第 2 节 tipKey 表未列这些键，以本节为准。

占位符：

| 占位符 | 代入内容 |
|---|---|
| `{item}` | 品项名，由程序代入；台词中放在「」内（与 zh-CN 相同） |
| `{time}` | 剩余时间，由程序按该语言的时长格式代入（zh-CN 如「1分30秒」）；台词中不加「」，译文语序按「在这段时间之后」组织 |

长度：显示在立绘头顶气泡，排版同第 6 节 `ask`、`lead`（每行全角 17／半角 32，最多 4 行）；固定部分目标为全角 22／半角 40 以内。

语气：

- 每句先肯定玩家做对了，再说接下来会发生什么；需要等待的句子保留等多久、等完会怎样（如「{time}后回来」「自动进仓库」「料一到马上开工」）。
- female／male 按第 3 节人物表与该人物已有台词的口吻：例如诺珥简短、句首带「……」，米昂说话结巴，赛穆与机器人用陈述式报告。每个人物各写一句，不统一成同一句式。
- `robot` 沿用第 3 节的程序式语气。
- 不添加机制解释或 zh-CN 原文没有的信息。
