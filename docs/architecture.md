# 程序架构

| 模块 | 职责 |
| --- | --- |
| `src/content/game-data.json` | 925 项品类与产出、738 条生产配方和 923 项研发 |
| `src/content/livestock-visuals.json` | 由畜牧布局生成的全部牲畜视觉登记，显式分类与阶段，不进入经营状态 |
| `src/game/world.js` | 四类设施及两类工位、事件调度、库存与保留量、报价与周回 |
| `src/game/advancement.js` | 品种与配方研发、品质计价、38 项经营改良及叠加规则 |
| `src/game/quality.js` | 品质抽取报价与事务；普通点发放在 `src/game/orders.js` 的 `deliverOrder` |
| `src/game/market.js` | 有效自然日、三轮行情、市场科技效果、倍率校验、重置与预测、成交计价 |
| `src/game/managers.js` | 各岗位好感、每日心愿、共用送礼额度、送礼报价和回礼结算 |
| `src/game/development-tools.js` | 本地开发服务器和 `build-dev` 动态加载的开发发放动作，正式构建排除 |
| `src/game/objectives.js` | 17 项入门主线、28 项产业支线、84 项成就与一次性奖励结算，记录成就达成时间 |
| `src/game/daily-task-pool.js` | 每日任务池与全清奖励定义、成功经营事件的每日进度和账户累计统计 |
| `src/game/daily-tasks.js` | 按当地日期与开放条件抽取三项任务、换日、查询和自动结算 |
| `src/platform/world-save.js` | IndexedDB 读写、字段白名单与结构校验、修订号保护和备份恢复 |
| `src/platform/layout.js` | 竖屏响应式布局与横屏最大宽度 |
| `src/platform/farm-audio.js` | 游戏音乐、操作音效和音量 |
| `src/view/canvas-ui.js` | PixiJS 页面与 Dialog、响应式排版、滚动、键盘焦点和按需贴图 |
| `src/view/manager-page.js`、`src/view/manager-dialogue.js` | 各岗位关系区、统一管理列表、资料、送收礼及 22 套姓名与独立对白 |
| `src/view/manager-speech.js` | 对白抢占与基础进度恢复、逐字时序、红色标记和中文换行 |
| `src/view/manager-help.js` | 按当前任务选择单条教学步骤，按既有报价提供六类产线升级指导 |
| `src/view/production-pages.js` | 田地、畜牧、鱼塘、矿洞、料坊与工房 |
| `src/view/livestock-animation.js` | 全部牲畜的阶段、idle 换帧、按真实批次时长的完整／首末／末帧三档和产品淡入淡出，按视觉登记分类，接收显示时钟而不改变经营数据 |
| `src/view/research-page.js` | 品种与配方、品质、经营改良 |
| `src/view/mining-animation.js`、`src/view/mining-layout.js` | 矿车共用时序/布局、分层遮挡；真实时长不足5.3秒最低展示时长时只显示载矿到站帧；不产生经营事件 |
| `src/content/mining-visuals.json` | 矿洞原画路径、轨道/车轮/货载锚点与源登记 |
| `scripts/export-mining-art.mjs`、`scripts/compose-mining-keyframes.mjs` | 矿业素材转换、复用运行时序与布局的关键帧交付 |
| `src/view/research-tree.js` | 研究节点布局、可见范围和拖动缩放 |
| `src/view/management-pages.js` | 经营入口、仓库、图鉴、任务、成就、设置、出售庄园。图鉴按同 ID 跳转生产线及研发 |
| `src/view/management-records.js` | 当前与累计统计、按次数倒序的出售历史 |
| `src/main.js` | 时间推进、交互提交、离线汇总和存档边界。提交时依次结算每日奖励、主线支线与成就奖励、同步每日任务，保存成功后分组提示 |
| `scripts/generate-game-data.mjs` | 将 1.14 式样表转换为运行数据 |
| `scripts/export-livestock-animation.mjs` | 按多来源布局裁切牲畜原画，导出固定脚位图集、透明牲畜选择图及运行视觉登记 |
| `scripts/export-crop-animation.py` | 按目录和固定根位生成四期作物图集，保留 C01 小麦整幅前景例外 |
| `.agents/skills/farm-livestock/`、`.agents/skills/farm-crops/` | 新增和改画时按 ID 交付内容、原画、图标、回退及动画的项目技能 |

v1.14 使用 `schemaVersion=3`、`prestigeLedgerVersion=LT-2026-11-v7`，存档交换使用 `formatVersion=2`。数量和金额在运行时使用 BigInt，写入 IndexedDB 时编码为十进制字符串。模拟与动作使用同一存档提交边界。备份与修订号校验在同一事务中处理。

`vite.config.js` 在开发服务器和 `build-dev` 中启用 `__DEV_TEST_MODE__`。设置页标题连点和大地图测试面板通过 `src/main.js` 的同一动作队列发放并提交存档事务。两种开发入口均使用 `idle-farm-v7-development` 数据库，正式构建使用 `idle-farm-v7`。正式构建的排除检查覆盖开发入口、奖励模块、地图测试面板和手动演出接口。

畜牧视觉布局位于 `assets/livestock/layout.json`，以显式 `slaughter` 区分成年附属产品与三阶段肉用动物；生成数据、资源检查和 UI 使用相同登记，覆盖目录全部牲畜。选择网格用 `public/ui-icons/livestock-<ID>.webp` 活体图，仓库与动画共用 `public/wiki/icons/<ID>.webp` 产出图，动画按视觉登记的产品边界定位。路径中的 `wiki` 为历史目录名。用户报告选择图不可辨识后，相关反馈已重新打开；完整资源链或构建通过不代表实际选择界面已经验收。

[开发规范](development.md) · [1.14 式样](expansion/README.md) · [界面参考图](ui-references/v1.14/README.md)
