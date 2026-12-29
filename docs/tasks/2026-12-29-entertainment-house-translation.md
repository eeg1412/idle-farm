# 娱乐业与房屋管理员台词翻译

读者：负责翻译的 AI。

把罗莎、卢西、琪珂、诺恩四名新管理员的台词与讲解，从简体中文翻译到其余 11 种语言。功能见[娱乐业与房屋管理栋实装](2026-12-29-entertainment-house-management.md)。

## 1. 状态

2026-12-29 翻译完成：11 种语言的 188 个键已全部补齐，数组条数、占位参数、按钮名、标红词与规则数字经脚本核对一致，四人译名已写入术语表。以下为派工时的状态。

2026-12-29 用脚本把各语言包与 `zh-CN` 逐键比对：11 种语言各缺相同的 188 个键（其中 30 个是数组），共 400 条文字。已有的键没有多余项，数组长度全部一致。

以下内容 11 种语言都已写好，**不要重译或改动**：两个岗位的称号与岗位专长、菜单名、娱乐页和房屋页的标题、按钮与状态文字。

缺键期间，游戏显示简体中文原文。

## 2. 目标语言

`en-US`、`ja-JP`、`ko-KR`、`zh-TW`、`de-DE`、`fr-FR`、`es-ES`、`pt-BR`、`tr-TR`、`vi-VN`、`hi-IN`

## 3. 先读

1. [多语言](../i18n.md)：文件格式、注释与字数上限。
2. [角色台词写作](../../.agents/skills/farm-character-dialogue/SKILL.md)，以及其中的[声线卡](../../.agents/skills/farm-character-dialogue/references/voices-zh.md)与[多语言口语指南](../../.agents/skills/farm-character-dialogue/references/locales-style.md)。
3. [性格设定](../npc-personalities.md)中四人的段落。
4. 目标语言的术语表 `docs/i18n-glossary/<语言代码>.md`。

原文在 `src/locales/zh-CN/`，译文写入 `src/locales/<语言代码>/` 的同名文件，键的位置与简体中文相同。

## 4. 待译键

下文 `<岗位>` 指 `entertainment` 与 `house`，`<性别>` 指 `female` 与 `male`。「条数」是一种语言的文字条数。

| 文件 | 键路径 | 内容 | 条数 | 占位参数 |
| --- | --- | --- | ---: | --- |
| `managers.ts` | `roles.<岗位>.<性别>` | `name`、`bio` | 8 | 无 |
| `dialogue.ts` | `<岗位>.<性别>` | 见下表，每人 62 条 | 248 | `mapWish` 每条含 `{item}` |
| `mahjong.ts` | `lines.<岗位>.<性别>` | `greet`、`riichi`、`call`、`calledChi`、`calledPon`、`calledKan`、`reactAnkan`、`reactKita`、`reactRiichi`、`win`、`dealIn`、`matchWin` | 48 | 无 |
| `boardgame.ts` | `lines.<岗位>.<性别>` | `greet`、`rollSix`、`takeoff`、`shortcut`、`bumpAttack`、`bumped`、`arrive`、`matchWin` | 32 | 无 |
| `boardgame.ts` | `sugoroku.lines.<岗位>.<性别>` | `greet`、`boost`、`bonusRoll`、`slip`、`event`、`useItem`、`rest`、`matchWin` | 32 | 无 |
| `help.ts` | `introductions.{robot,female,male}` | `entertainment`、`house` | 6 | 无 |
| `help.ts` | `introductionEmphasis` | `entertainment`、`house`（标红词数组，各 1 项） | 2 | 无 |
| `help.ts` | `robotCharacter.entertainment`、`character.entertainment.<性别>` | `noBuilding`、`running` | 6 | 无 |
| `help.ts` | `robotCharacter.house`、`character.house.<性别>` | `noHouse`、`unqualified`、`unfurnished`、`ready` | 12 | 无 |
| `entertainmentBusiness.ts` | `help.income` | `female`、`male`、`robot` | 3 | `{base}` |
| `housing.ts` | `help.capsules` | `female`、`male`、`robot` | 3 | `{base}` |

`dialogue.ts` 每人的台词池：

| 键 | 条数 | 场合 |
| --- | ---: | --- |
| `returnPrompts` | 5 | 有回礼待领 |
| `hello` | 10 | 问候 |
| `thanks` | 10 | 收到普通礼物 |
| `wantedThanks` | 10 | 收到心愿礼物 |
| `return` | 1 | 回礼备好 |
| `received` | 1 | 玩家领走回礼 |
| `mapChat` | 10 | 大地图晴天闲聊 |
| `mapRain` | 10 | 大地图雨天闲聊 |
| `mapWish` | 5 | 说出想要的物品 |

## 5. 四人声线

| 人物 | 说话方式 |
| --- | --- |
| 罗莎（娱乐，女） | 病娇：甜而慢，句句绕回「你」，舍不得对方走。不血腥，不威胁。 |
| 卢西（娱乐，男） | 腹黑：礼貌周到，笑着点破他早已看穿的事。不恶毒。 |
| 琪珂（房屋，女） | 小恶魔：俏皮爱捉弄人，先骗一句再揭底，谈房子时很认真。 |
| 诺恩（房屋，男） | 吐槽役：语气平淡，先说离谱的事，停一拍再短评。不挖苦玩家。 |

`robot` 下的句子由夜班机器人说，写成简短的状态播报，不带口语语气词。

译文保留人物性格与笑点，不逐字直译。谐音或俗语在目标语言不成立时，换成效果相同的说法。

## 6. 必须遵守

1. **注释**：每个键上方的「用途｜上限」注释照抄简体中文，不翻译。
2. **字数上限**：拉丁字母、印地语等按注释中的半角数，中文、日文、韩文按全角数。注释给出「每行」与「最多行数」时，两项都要满足。放不下就改短，不缩写按钮名。
3. **数组**：条数与顺序和简体中文相同，第 N 条译第 N 条。
4. **占位参数**：`{item}`、`{base}` 原样保留，不翻译、不增删。`{item}` 会换成任意物品名，句子不得依赖它的词性或单复数。
5. **按钮文字**：强调一律用「」，不换成其他引号。「」内的文字与该语言的实际按钮逐字相同：
   - 「前往建造」取该语言 `commerce.ts` 的 `actions.goBuild`。
   - 「进入」取该语言 `commerce.ts` 的 `actions.enter`。
6. **标红词**：`introductionEmphasis` 里的词要在同一页面的 `robot`、`female`、`male` 三句介绍中逐字出现，区分大小写。简体中文为「营业收入」与「胶囊上限」。
7. **界面用词一致**：提到合格、已布置、上限时，沿用该语言 `housing.ts` 中 `house.qualified`、`house.unqualified`、`house.furnished`、`overview.tomorrow` 的说法。娱乐建筑、停车场、旅店、帐篷、铂金币、时空胶囊沿用该语言现有译名。
8. **规则数字**：讲解中的 5%、1%、2%、每间 2 件不同家具、灯不算、次日生效都要保留。不写「评分」「分数」，不鼓励多放家具。
9. **人名**：四人译名按该语言现有角色译名的方式确定，不与其他角色重名，并补进该语言的术语表。各文件注释里的中文人名保持原样。
10. **引号转义**：用单引号包裹的文字，撇号写成 ’（U+2019）。
11. **文件**：UTF-8 无 BOM。只新增上述键，不改动、不重排已有内容。工作区可能有别人未提交的修改，不得覆盖或撤销。

## 7. 完成条件

- 11 种语言都补齐第 4 节的 188 个键，条数与占位参数和简体中文一致。
- 四个译名已写入各语言术语表。
- 报告中列出改动文件、四人在各语言的译名，以及超出上限未能改短的键。
- 未经用户要求，不运行编译、测试或渲染，并在报告中注明「未验证」。
