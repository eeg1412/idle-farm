# 其他语言角色台词

用户要求「接下来 调整其他语言的台词」。PM 以本轮工作区简中修订稿、[反馈清单](../feedback-checklist.md) 的简体中文复查项与[角色设定](../npc-personalities.md) 为输入。输出供原语言包的同键调用，PM 负责清单、整合与最终编译。只改台词有问题的地方，保留自然且传意准确的当地表达。

## 分工与交接

每行是一组独立任务卡。各语言新建干净上下文，译者独占该行目录的人类台词。同语种同一译者连续处理 A → B → C，共用词表和角色声线。A 为 dialogue.ts 的 tasks、estate、livestock、field、mine、fish。A 完成向 PM 报告并释放该文件，等 PM 明确结束 A 所有权并授予 C 才能续写。等待时直接处理 B，即下表其余八个文件。C 接上 A 的同一文件处理 processing、refining、warehouse、research、orders、construction、merchant，通读接续结果。无其他前置、共享资产或生成。

| 卡号及译者 | 目标目录 |
|---|---|
| tw | src/locales/zh-TW |
| en | src/locales/en-US |
| ja | src/locales/ja-JP |
| ko | src/locales/ko-KR |
| de | src/locales/de-DE |
| fr | src/locales/fr-FR |
| es | src/locales/es-ES |
| pt | src/locales/pt-BR |
| hi | src/locales/hi-IN |
| tr | src/locales/tr-TR |
| vi | src/locales/vi-VN |

## 输入与边界

按 AGENTS.md、docs/i18n.md 及 .agents/skills 下 farm-task-dispatch、farm-i18n-text、farm-i18n-language、farm-character-dialogue 执行。先读角色技能及 references/voices-zh.md、references/locales-style.md。PM 冻结每个目标目录修改前的 managers.ts 和 docs/i18n-glossary/<code>.md 为译名基准，nav.ts、页面按钮、help.ts 顶部映射、强调词与已有「」为界面术语基准。先按技能 §4.2 从上述原文提取对照。以 src/locales/zh-CN 同键同下标为语义依据。下表为 PM 根据实际触发流程补齐的衔接。

| 入口 | 条件 | 只允许修改 | 结束与衔接 | 保留 | 证据 |
|---|---|---|---|---|---|
| 管理员横幅、地图 | 当班人类 | dialogue.ts 人类池 | 普通礼物与心愿分开，回礼提示到玩家领到回礼，地图许愿 {item} 可含一到三项，送其中一项即可 | 不假设礼物用途、大小、容器或位置，逐条同下标 | manager-dialogue.ts、canvas-ui.ts 的 startMapChat |
| 开场与任务 | 任务男女声 | onboarding.ts 人类 | 次日回礼与送礼当天同一人好感增加 300 后额外胶囊机会分开，任务奖励门槛区别于售庄条件 | 逐步教学顺序 | onboarding-text.ts、game/managers.ts |
| 玩法教学 | 人类询问、指路与收尾 | playGuide.ts 的人类 talk、tips | ask 以问号结束，done 肯定动作并点明结果，种养对象的产出入库，工位升级下批生效，留存、售庄只打开面板，行脚商两种确认报价共用指引 | 亮圈及控件原名，严格控制短句长度 | task-guide.ts、guideClosingLine |
| 横幅帮助 | 人类岗位 | help.ts 技能列出的人类分支及 lineDetail | 按 §3.4 连读拼接，点数可能只够一次，区分已接与未接挑战交付 | 强调词精确大小写、完整参数 | manager-help-text.ts、manager-speech.ts |
| 问号、建造页 | 当班人类 | management.warehouse.reserve.help、orders.help.standardTime、production.station.priorityHelp、research.quality.fixedUnlockHelp、harbor.constructionHelp 各自男女声 | 100 小麦仅举加工用量例，留存不限制卖货与交单，填 0 保存取消。手动优先先于订单，标准时间非期限，按建造页签说明操作 | 不改其余 UI | manager-page.ts 及同名语言包 .ts |

接手复述边界，完成各阶段报告实际路径、关键改动、剩余项与所有权。仅改分配目录的上述人类字符串。保留所有机器人、非台词、注释、键、池长度顺序、占位符、标红与 UTF-8 无 BOM，不覆盖其他人的修改。超范围先报 PM。仅普通读写与人工审阅源码及 diff，交付注明超长项、缺口与未验证项。验证及推送授权均无，禁止测试、预览、脚本核验、试编译、语法或运行时检查、推送。最终编译仅由 PM 在全部交付后执行。
