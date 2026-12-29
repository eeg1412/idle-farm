---
name: farm-i18n-text
description: 在《放置庄园》新增功能、页面、按钮、提示、弹窗、管理员台词、任务、经营改良或品项，或修改任何玩家可见文字时使用。规定文字写入语言包的位置、键名、注释与字数上限、调用方式、排版与控件身份规则，以及交付前清单。
---

# 新增界面词条

路径均以仓库根目录为准。先读 `AGENTS.md` 与 [多语言](../../../docs/i18n.md)；本技能与二者冲突时以二者为准，并在差异说明中列出。

## 适用范围

玩家能在画面上看到的一切文字：标题、按钮、页签、提示、Toast、弹窗、数量单位、时长、台词、帮助、任务、改良、物品与对象名称、`document.title`。

不属于玩家可见文字、保持原样的内容：代码注释、开发者向 `console` 输出与断言消息、内部标识（页面键、页签键、来源分类值 `农业／畜牧／水产／矿业／通用` 等）、界面节点（gl-ui `Container`）的 `label`、开发测试模式提示。

## 1. 选择分类文件

按[分类表](../../../docs/i18n.md#分类)选择 `src/locales/zh-CN/<分类>.ts`。文字属于哪个页面就放哪个分类；同一文字被多个页面使用时放在最先使用它的页面分类，其他页面引用同一个键，不复制。

| 情形 | 去处 |
| --- | --- |
| 关闭、返回、确认、取消按钮 | 只用 `common.close`／`common.back`／`common.confirm`／`common.cancel` |
| 新页面或新页签名称 | `nav.ts`，并在 `src/i18n/nav-text.ts` 的映射中登记内部键 |
| 新任务（`src/game/objectives.ts`） | `game.ts` 的 `objective.<任务ID>.title`／`.condition`，条件中的目标数写 `{target}`；按规则批量生成的任务系列共用一条带 `{target}` 的词条，不按档位逐条新增（现有例子：图鉴系列 500 档起的 `objective.collectionTier`），任务页把该词条 ID 传给 `objectiveTitle`／`objectiveCondition` |
| 新经营改良（`src/game/advancement.ts`） | `game.ts` 的 `tech.<key>`；新效果键与单位键写入 `techEffect.*`／`techUnit.*` |
| 新来源分类值 | `game.ts` 的 `source.*`，并在 `src/i18n/game-text.ts` 的对照表登记 |
| 新品项名称、养殖／种植对象名称 | 只写目录式样 `docs/expansion/05`／`02`／`08`，运行 `npm run content:generate` 生成 `items.ts`／`subjects.ts`；禁止手改这两个文件，流程见 farm-content |
| 新管理员台词 | `dialogue.ts` 的台词池数组；追加到池末尾，已有台词的位置与条数保持不变 |
| 新页面整体（文字量大且独立） | 新建分类文件，见第 6 节 |

**角色台词联动**：新增或修改 `dialogue.ts`、`help.ts`、`playGuide.ts`、`onboarding.ts` 以及 4 处页面「？」角色讲解（`orders.help.standardTime`、`management.warehouse.reserve.help`、`production.station.priorityHelp`、`research.quality.fixedUnlockHelp`）中的人类角色台词时，必须同步读取 [farm-character-dialogue](../farm-character-dialogue/SKILL.md) 及其 `references/voices-zh.md`。

**文件编码**：语言包与源码一律 UTF-8（无 BOM），任何语言都不改编码。用编辑工具写文件；必须用 PowerShell 写入时，禁止 `Set-Content`、`Add-Content`、`Out-File` 与 `>` 的默认编码，改用 `[System.IO.File]::WriteAllText($path, $text, (New-Object System.Text.UTF8Encoding $false))`。写入后读回，确认文字无乱码、开头无 BOM。

## 2. 键名

- 格式：`<分类>.<页面或组件>.<名称>`，第二段起用英文 camelCase，按页面嵌套成对象。
- 键表达用途，不表达文字内容：用 `orders.detail.deliver`，不用 `orders.deliverButtonText` 或拼音。
- 同一句话的有无条件变体拆成完整句子各占一个键（如 `waitingNext`、`waitingGo`），不在代码里拼接半句。
- 参数用 `{name}`，参数名为英文；数字、金币、时长由调用方先格式化再传入。数字缩写只用 `src/view/numbers.ts` 的 `compact()`（K／M／B／T）。

## 3. 注释与字数上限

每个叶子（或台词数组）上方一行：

```js
// 用途：订单详情弹窗底部主按钮（弹窗宽 284px，16px 字）｜上限：全角 8／半角 16
deliver: '交付',
```

- 「用途」写到具体位置：页面、区块、控件，以及计算所用的容器宽与字号。
- 上限按 320 逻辑像素竖屏下的实际容器宽计算：全角 = ⌊宽 ÷ 字号⌋，半角 = ⌊宽 ÷（字号 × 0.55）⌋。
- 多行文字写「每行全角 N／半角 M，最多 L 行」；不限高度的正文写「多行，单段建议全角 N 以内」并写明容器。
- 容器宽来自读码推算时，在交付报告写明推算依据；未在画面实测的标注「未验证」。
- 中文文案本身超过上限时，先按 `AGENTS.md` 的文案规则精简；精简后仍超出时由排版规则缩字号显示，并在交付报告列出该词条。

## 4. 在代码中读取

```js
import { t, tList } from '../i18n/index.ts';
import { itemName, objectiveTitle } from '../i18n/game-text.ts';
import { pageLabel } from '../i18n/nav-text.ts';
```

- 禁止在模块顶层调用 `t()`／`tList()`／显示函数：模块加载时语言包尚未就绪。模块级常量保存键，绘制时取文字：`const tabs = [{ key: 'raw', labelKey: 'production.tab.raw' }]`。
- `mahjong`、`boardgame`、`entertainment` 三个分类在进入娱乐建筑时由 `loadTextGroup('games')` 加载，只能在麻将馆与桌游社的按需模块中读取。启动时加载的代码（包括 `canvas-ui.ts`）需要的文字放入其他分类。
- 被其他模块导入的文字常量改为函数或 getter，导出名与取值语义保持不变。
- `src/game` 只输出 ID 与数值，不 import `src/i18n`，不含界面文字；视图层用 `itemName`、`itemSubject`、`sourceLabel`、`techName`、`techEffectLabel`、`techUnitLabel`、`objectiveTitle`、`objectiveCondition`、`pageLabel`、`homeLabel` 取显示文字。
- 不读取 `game-data.json` 的 `name`／`subject`（运行数据不含这两个字段）。
- 打开时取一次标题的弹窗，标题传函数 `() => t('…')`，语言切换时随之更新。
- 带缓存的文字（按 world 缓存的引导、测量结果等）缓存键包含 `getLocale()`。

## 5. 排版与控件身份

- 通过 `ui.*` 绘制的文字自动套用[排版规则](../../../docs/i18n.md#排版)：单行超宽缩字号至基准 25%，不显示省略号。直接调用 `textNode` 时用 `wrap: false`（单行）或 `maxLines`／`maxHeight`（限高）声明类型。
- 禁止自写省略号截断；禁止按字数 × 字号估算宽度，宽度一律用 `CanvasTextMetrics` 实测；字体一律取 `localeTypography().fontFamily`。
- 控件身份不得依赖显示文字。页签传 `{ key, label }`，回调与选中比较用 `key`；关闭／返回按钮用 `role: 'close'|'back'` 或 `common.close`／`common.back` 词条。
- 需要红色强调的词用「」括起；帮助与引导正文提到其他按钮或页面时，文字与对应词条一致。

## 6. 新建分类文件

1. 在 `src/locales/zh-CN/` 新建 `<分类>.ts`：`export default { … }`，文件顶部注释写明覆盖范围。
2. 在 `src/locales/zh-CN/index.ts` 静态 import 并加入 `messages`。只由麻将馆与桌游社的按需模块读取的分类，改为加入 `src/locales/zh-CN/games.ts`。
3. 其他已支持语言同步新建同名文件并登记，见 farm-i18n-language。
4. 更新 [分类表](../../../docs/i18n.md#分类)。

## 7. 其他语言

`src/i18n/index.ts` 的 `locales` 中除简体中文外还有其他语言时：

- 新键同时写入每种语言的同名分类文件，注释照抄简体中文的用途与上限。
- 当次任务没有译文的键不写入该语言文件（运行时回退到简体中文，正式版该语言的玩家须多下载一份简体中文包），在交付报告的「待翻译」清单列出键名。
- 修改既有简体中文文字的含义时，列出受影响的键，各语言译文标为「待翻译」。

## 多代理分工

按 farm-task-dispatch 指派时，分类文件跟随使用它的视图文件归同一所有者；`src/locales/zh-CN/index.ts`、`games.ts`、`common.ts`、`src/i18n/*` 只设一名所有者，其他任务通过任务卡交付新增键清单。

## 交付清单

- [ ] 所有新增或修改的玩家可见文字都在语言包，代码中无界面中文字面量。
- [ ] 修改过的文件为 UTF-8（无 BOM），读回无乱码。
- [ ] 每个新词条有「用途｜上限」注释，上限依据写入交付报告。
- [ ] 模块顶层无 `t()` 调用；逻辑层无界面文字。
- [ ] 无自写省略号、无按字数估宽、无按显示文字判断控件身份。
- [ ] 新分类已登记入口与分类表；其他语言已同步或列入「待翻译」。
- [ ] 涉及人类角色台词时，已按 farm-character-dialogue 核对角色声线、自然口语及机器人保护区未误改。
- [ ] 测试、预览、编译按用户授权执行；未执行的写明「未验证」。
