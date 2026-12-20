---
name: farm-character-dialogue
description: 编写、润色或翻译《放置庄园》角色台词、新手引导、玩法引导、管理员帮助气泡及页面「？」讲解时使用。规定全仓角色台词分布、机器人与人类台词隔离、24 人自然口语声线、多语言口语本地化工作流、标红与占位符语法避坑及交付核对清单。
---

# 角色台词写作与多语言口语本地化

路径均以仓库根目录为准。先读 `AGENTS.md`、[多语言](../../../docs/i18n.md) 与 [管理员与行脚商性格设定](../../../docs/npc-personalities.md)；本技能与前述文档冲突时以前述文档为准，并在差异说明中列出。

职责分工：
- **本技能**：规定人类角色台词的口语写作规范、24 人声线一致、机器人台词隔离、拼接句衔接以及多语言口语本地化工作流。
- [farm-i18n-text](../farm-i18n-text/SKILL.md)：规定词条分类归属、键名规范、注释格式、排版上限计算与代码中 `t()`/`tList()` 调用规则。
- [farm-i18n-language](../farm-i18n-language/SKILL.md)：规定语言包 `code`/`matches` 登记、目录建包、专有名词术语表查证、字体排版与离线缓存配置。

## 1. 适用范围与全仓台词分布

全仓含人类角色台词的语言包文件共 8 个（位于 `src/locales/<code>/`）。编写、润色或翻译下列范围时适用本技能：

| 语言包文件 | 人类角色台词键范围 | 说话人 | 气泡容器与排版上限（320px 竖屏） |
| --- | --- | --- | --- |
| `dialogue.ts` | 12 岗位（`tasks`、`estate`、`livestock`、`field`、`mine`、`fish`、`processing`、`refining`、`warehouse`、`research`、`orders`、`merchant`）下 `female`/`male` 的 `returnPrompts`、`hello`、`thanks`、`wantedThanks`、`return`、`received`、`mapChat`、`mapRain`、`mapWork.*`、`mapWish` | 对应岗位当班人类管理员或行脚商 | 横幅气泡：每行全角 11／半角 21，最多 3 行（单句不超过全角 30）；大地图头顶气泡（`mapChat`/`mapRain`/`mapWork`/`mapWish`）：每行全角 17／半角 32，最多 4 行，单句不超过全角 34 |
| `help.ts` | `production.<岗位>.{female,male}`、`research.{female,male}`、`tasks.{female,male}`、`tasks.roles.<岗位>.{female,male}`、`destination.{female,male}`、`otherStation.<岗位>.{female,male}`、`researchHelp.{female,male}`、`introductions.{female,male}`、`context.<设施>.{female,male}`、`character.<岗位>.{female,male}` | 对应页面或任务当班人类角色；未专设分角色条目的通用句由当前岗位男女声共用 | 管理员横幅气泡：每行全角 11／半角 21，3 行内基准 14px 字（超行整体缩字号）；完整单段不超过全角 33／半角 60，拼接分句严格遵守对应词条注释上限 |
| `playGuide.ts` | `talk.<talkKey>.{female,male}.{ask,lead}`、`tips.<role>.{female,male}.*` | 对应课程引导岗位的当班人类管理员或行脚商 | `talk` 与 `tips.*.done*`（头顶气泡）：每行全角 17／半角 32，最多 4 行；`talk.*.ask`/`lead` 单句不超过全角 24，`done*` 固定部分不超过全角 22；其余 `tips`（亮圈旁小气泡）：最多 2 行，固定部分不超过全角 12 |
| `onboarding.ts` | `intro.{female,male}`、`taskPage.{female,male}`、`tasks.<taskId>.{female,male}`、`varietyLocked.{L,F,M}.{female,male}` | 任务管理员女声（露斐）／男声（维诺） | 管理员头顶气泡：每行全角 17／半角 32，最多 4 行；支线任务注释标明上限为单段全角 33／半角 60 的按该上限控制 |
| `orders.ts` | `help.standardTime.{female,male}` | 订单管理员（茜梨／奥林） | 管理员头顶气泡：每行全角 17／半角 32，最多 4 行 |
| `management.ts` | `warehouse.reserve.help.{female,male}` | 当前页面当班管理员（多岗位共用男女声） | 管理员头顶气泡：每行全角 17／半角 32，最多 4 行 |
| `production.ts` | `station.priorityHelp.{female,male}` | 料坊或工房当班管理员（两类工位共用男女声） | 管理员头顶气泡：每行全角 17／半角 32，最多 4 行 |
| `research.ts` | `quality.fixedUnlockHelp.{female,male}` | 研发管理员（芙缇／伊珞） | 管理员头顶气泡：每行全角 17／半角 32，最多 4 行 |

## 2. 机器人与非角色保护区（严禁口语化或误改）

夜班代工机器人（穗序／衡尺，游戏时钟 22:00–06:00 当班）保持机械播报与指令风格，不使用人类语气词，不套用人类口语规则。下列节点及非角色界面词条一律划为保护区，角色台词润色或口语本地化任务中不得修改其内容或风格：

1. **`dialogue.ts`**：`robot` 整个子树（`guided`、`taskPage`、`female.*`、`male.*`）。
2. **`onboarding.ts`**：`robotIntro` 整个子树（`greeting.female`、`greeting.male`、`lines`）。
3. **`playGuide.ts`**：
   - `ask`（询问按钮文字）
   - `decline`（「不再提示」确认窗标题、正文、确认按钮）
   - `lessonNames`（课名表）
   - `talk.*.robot`（各课夜班机器人询问句与引导句）
   - `tips.robot`（夜班机器人亮圈提示与收尾句）
4. **`help.ts`**：
   - 顶部非台词映射与强调词表：`format`、`places`、`purchases`、`additions`、`assignments`、`replacements`、`buttons`、`emphasis`、`facilityEmphasis`、`introductionEmphasis`、`research.targets`、`mixedProduct`
   - 全部机器人节点：`production.robot`、`research.robot`、`tasks.robot`、`destination.robot`、`otherStation.robot`、`researchHelp.robot`、`introductions.robot`、`robotCharacter`
5. **4 个页面文件**：`orders.ts`（除 `help.standardTime` 外）、`management.ts`（除 `warehouse.reserve.help` 外）、`production.ts`（除 `station.priorityHelp` 外）、`research.ts`（除 `quality.fixedUnlockHelp` 外）的全部按钮、标签、标题、浮字与状态词条。
6. **其他分类文件**：`managers.ts`（角色名、称号、简介 `bio`）、`common.ts`、`nav.ts`、`game.ts`、`items.ts`、`subjects.ts` 等非对话文本由 `farm-i18n-text` 与 `farm-i18n-language` 管辖，不在此流程中口语化。

## 3. 简体中文角色台词写作原则

写作前必读 [简体中文 24 人声线卡](references/voices-zh.md) 与 [管理员与行脚商性格设定](../../../docs/npc-personalities.md)。

### 3.1 必须消除的四类失真写法

1. **电报碎片短句**：禁止将完整话语切碎为冰冷词组与密集句号（如「……外面。亮。」「回礼备好了，请来取。」）。寡言角色（诺珥）也须写完整自然短句，以轻停顿与极轻语气词体现克制。
2. **说明书与公文腔**：禁止在新手引导、玩法引导、帮助气泡与「？」讲解中使用「流程如下」「目标为……」「可扩充产量」「请执行第一项」等说明文或公文句式；须以角色面对面口吻把操作步骤讲清、讲短。
3. **跨角色复读模板**：禁止 24 位角色共用同一句式骨架（如所有人在 `playGuide.ts` 中都套用同一提问模板）。不同角色在询问、带路、提醒、道谢与收尾上须各自体现性格与职业习惯。
4. **翻译腔与机械口吃**：禁止直译式书面腔（如「我想不出准确的词」「这是验证过的结论」）；腼腆角色（米昂）通过轻声措辞、微顿（`那个……`、`不好意思呀`）表达拘谨，禁止高频叠加「请、请」「卖、卖」式机械口吃。

### 3.2 性格化口语与语气词边界

- 按角色性格选用匹配句末语气词（`啊、呀、呢、吧、嘛、啦、哦、呐、咯、呗、咧、哈、哟`）与自然口语衔接词（`哎、哎呀、哟、嘿、嗯、喏、瞧、说起来、可别、干脆、顺手、省得、行吧、得嘞`）。
- **严禁千人一面**：沉稳（维诺、赛穆、奥林）、寡言（诺珥）、洁净克制（塞菈）、硬朗匠人（诺铎）、朴实节俭（芮可）、傲娇（茜梨）、元气（米绒）、豪爽（缇澜、赛琳）各有独立句长、词汇与语气词密度，禁止统一套用软萌语气词。
- 遵守 `AGENTS.md` 简短文案规约：每句只说当前操作或对话必需的内容，不堆砌机制解释或多余教程。

### 3.3 拼接句自然衔接规则

下列 `help.ts` 词条在运行时由代码按固定顺序拼接，写作时须把前句与后句连读核对，确保语义、主语与语气自然衔接，不出现重复主语或生硬断裂：

| 前段键 | 后段键 | 衔接要求 |
| --- | --- | --- |
| `tasks.*.recipeNext` / `collectLocked` / `processingLocked` / `mixedLocked` / `purchaseLocked`（含 `tasks.roles.*` 对应键） | `research.{female,male}.{here,go,away}` | 前段点明当前缺口并以完整句号／感叹号／问号收尾，后段自然承接「去研究页／在这儿多点几次『研究一次』」 |
| `tasks.*.breadLack`（含 `tasks.roles.research.*.breadLack`） | `research.{female,male}.lack` | 前段只说明「{name} 暂不能解锁」，不提前抢说「普通研发点不够」，由后段承接缺点数原因与「交付订单」动作 |
| `researchHelp.{female,male}.quality` | `researchHelp.{female,male}.qualityAll` | 前段独立成句且完整；后段只在可研究多次时追加，顺势补充「全部研究」选项 |
| `destination.{female,male}` | `{text}`（具体任务引导正文） | 前缀简短自然引出去处（如 `先去「{place}」吧。{text}`），不与后段重复「先去某页」 |
| `tasks.*.orderWaitingNext` / `orderWaitingGo`（含 `tasks.roles.orders.*`） | `{next}`（下一项任务引导正文） | 前段说明下一单等待分钟数并自然转场到 `{next}`，收尾标点完整 |

## 4. 多语言角色台词本地化流程

**触发条件**：翻译上述 8 个文件中的人类角色台词，或新增／修订任意非 `zh-CN` 语言包中的角色对话、引导与讲解时，执行以下流程。

### 4.1 必读参考

动手前完整阅读：
1. [简体中文 24 人声线卡](references/voices-zh.md)（对齐 24 人性格基调与说话习惯）
2. [多语言口语本地化指南](references/locales-style.md)（对齐目标语言口语策略、声线分化与语法避坑清单）

### 4.2 冻结对照表（开工前必做）

修改任意台词文件前，先从目标语言现有语言包与术语表抽取并冻结以下四类基准，确保全包逐字一致：

1. **24 位人类角色译名与 2 位机器人译名**：核对 `src/locales/<code>/managers.ts` 与 `docs/i18n-glossary/<code>.md`。
2. **设施名、按钮名、页签名与页面名**：核对目标语言 `help.ts` 顶部映射表（`places`/`purchases`/`additions`/`assignments`/`replacements`/`buttons`/`emphasis`/`research.targets`）、`nav.ts`、`production.ts`、`management.ts`、`orders.ts`、`research.ts`。
3. **额外标红关键词**：核对目标语言 `help.ts` 的 `introductionEmphasis` 与 `facilityEmphasis`。
4. **既有 `「」` 标红词**：核对目标语言现有 `help.ts`、`playGuide.ts`、`onboarding.ts` 中全部用 `「」` 括起的界面名词与按钮名，翻译时逐字复用，不另造近义译法。

### 4.3 多语言硬性约束

1. **统一标红引号**：所有语言需要红色强调的界面词一律使用 `「」`，严禁替换为 `«»`、`""`、`“”`、`''`、`『』` 或半角方括号。
2. **关键词精确命中**：`src/view/manager-speech.ts` 对 `introductionEmphasis` 与 `facilityEmphasis` 执行**区分大小写的 `indexOf` 精确子串匹配**。翻译 `help.ts` 的 `introductions.{female,male}` 时，对应 `introductionEmphasis.<page>` 中的关键词须按完全相同的拼写与大小写出现在正文中（无法保持原词形时同步核对是否需要调整该语种的 `introductionEmphasis`，并作为行为变更先报 PM）；`character.<facility>.none` 与 `facilityEmphasis.<facility>` 同理。
3. **数组结构锁定**：`dialogue.ts` 各台词池数组、`onboarding.ts` 的 `intro.{female,male}` 与 `taskPage.{female,male}` 数组的条数与下标顺序必须与 `zh-CN` 100% 一致，第 N 条译第 N 条。
4. **`playGuide.ts` 句式与上限**：全部人类 `talk.<talkKey>.{female,male}.ask` 必须以目标语言规范问号结尾（如 `?`、`？`），且严守 `talk`、`tips` 与 `tips.*.done*` 的字符上限；`tips.*.done*` 先肯定玩家做对了，再说明接下来会发生什么。
5. **占位符完整保留**：全部 `{...}` 占位符（`{item}`、`{name}`、`{slot}`、`{button}`、`{purchase}`、`{place}`、`{target}`、`{what}`、`{minutes}`、`{left}`、`{branch}`、`{next}`、`{task}`、`{text}`、`{count}`、`{value}`、`{action}`、`{buy}`、`{time}`）严禁增删、改名或翻译，并按 [多语言口语本地化指南](references/locales-style.md) 规避黏着语／屈折语占位符直连语法冲突。
6. **字符串引号转义**：使用单引号 `'...'` 包裹字符串时，英文／法文／德文／土文等撇号统一使用弯撇号 `’`（U+2019）或正确转义 `\'`，防止 TypeScript 语法断串；若文件采用双引号 `"..."`，正文内双引号须转义或改用弯引号。

### 4.4 多代理并行与串行分工规则

遵循 [farm-task-dispatch](../farm-task-dispatch/SKILL.md) 的互斥文件所有权原则：

- **跨语言隔离**：每种目标语言独立分配所有者，不跨语言共享写权限。
- **单语言内并行**：同一语言包下可将以下三组互斥文件并行派发给不同子代理（均携带同一份已冻结对照表）：
  1. `onboarding.ts` + 4 个页面文件对应 `help` 节点（`orders.ts`、`management.ts`、`production.ts`、`research.ts`）
  2. `playGuide.ts`
  3. `help.ts`
- **`dialogue.ts` 大批量串行接力**：单个 `dialogue.ts` 约 2,400 行、涵盖 12 岗位 24 人；大批量改写或翻译时拆分为两段串行接力，禁止两代理同时写同一文件：
  1. **前 6 岗位**：`tasks`、`estate`、`livestock`、`field`、`mine`、`fish` → 交付并由 PM 明确结束所有权；
  2. **后 6 岗位**：`processing`、`refining`、`warehouse`、`research`、`orders`、`merchant` → 接手同一文件继续完成并核对全文。

## 5. 交付核对清单

交付前逐项核对，任一项不满足即修正后重检：

- [ ] **保护区零改动**：`dialogue.ts` 的 `robot`、`onboarding.ts` 的 `robotIntro`、`playGuide.ts` 的 `ask`/`decline`/`lessonNames`/`talk.*.robot`/`tips.robot`、`help.ts` 顶部映射表与所有 `robot`/`robotCharacter`、以及 4 个页面文件除指定 `help` 外的全部词条均未改动。
- [ ] **结构与数组一致**：无增删键；`dialogue.ts` 与 `onboarding.ts` 所有数组长度与下标顺序与 `zh-CN` 100% 一致。
- [ ] **占位符 100% 匹配**：每条译文／改写句的 `{...}` 集合与 `zh-CN` 对应词条完全一致，且未在黏着语／屈折语中出现占位符直连变格／收音／省音错误。
- [ ] **`「」` 成对且逐字一致**：全语言标红仅使用 `「」`、左右配对闭合；括起的按钮名、页签名、设施名与目标语言对应词条逐字一致。
- [ ] **强调词可命中**：`help.ts` 的 `introductions.{female,male}` 包含对应 `introductionEmphasis` 中的精确匹配词（区分大小写）；`character.<facility>.none` 包含对应 `facilityEmphasis` 词项。
- [ ] **问句与上限达标**：`playGuide.ts` 全部人类 `talk.*.ask` 以问号结尾；所有台词符合对应容器全角／半角上限，超限项已改短或列入交付报告。
- [ ] **声线与拼接自然**：24 位人类角色各自符合声线设定，无电报碎片、说明书腔、跨角色复读或千人一面；`help.ts` 所有拼接句连读通顺。
- [ ] **文件编码正确**：全部修改文件为 UTF-8 无 BOM，写后读回无乱码、无未转义引号断串。
- [ ] **验证权限合规**：严格遵从 [farm-task-dispatch](../farm-task-dispatch/SKILL.md)，未获用户明确授权前不运行测试、试编译、语法或运行时校验脚本，并在交付报告标注「未验证」；最终编译由 PM 统一执行。
