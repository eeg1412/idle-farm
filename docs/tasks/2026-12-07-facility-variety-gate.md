# 设施购买品种门槛与研究引导去前置

## 需求来源

玩家反馈：买了鱼塘没鱼种，买了矿洞被提示先研究鸡蛋；矿洞空状态写着「购买后即可开采」，买完才知道还差条件。用户确认以下决定（2026-12-07）：

1. 研究抽取有随机性，管理员引导中的「前置」说明全部去掉，也不再点名要抽的具体项目；研究页配方详情「前置条件」、研究树前置图例与经营改良前置保留。
2. 引导统一为「多研究几次，有机会解锁某类品种／配方」口径，不承诺下一抽可抽中。
3. 养殖场、鱼塘、矿洞：该类已解锁品种数为 0 时禁止购买（旧档已有设施同样禁止再购），升级不受影响。页脚购买按钮置灰，点击浮动提示原因与解锁方法。
4. 设施页空状态分两种：已有该类品种但无设施 → 提示购买；该类无品种 → 提示去研究、有机会解锁，并带「前往研究」按钮。
5. 无品种时，三类设施的购买类管理员台词、角色气泡、机器人台词改为研究版本，提示去研究并告知有机会解锁；按各角色性格书写，机器人中性陈述。
6. 新手任务采用方案 A：任务 ID、顺序、条件、奖励不变。支线建造／入库／增建任务在无该类品种时，引导与「前往」指向研究页，并说明原因（还没有可用品种）。
7. 任务讲解（任务页讲解按钮）按点击时有无该类品种分支。
8. 13 种语言同步；完成后 PM 执行 `npm run build`（用户已授权）。

## 任务拆分

| 任务 | 所有者 | 成果物 | 依赖 |
|---|---|---|---|
| A 逻辑、视图与简体中文 | 子代理 A | `src/game/world.js`（facilityOffer／buyFacility）、`src/view/production-pages.js`、`src/view/manager-help.js`、`src/view/manager-help-text.js`、任务讲解分支所需视图文件、`src/locales/zh-CN/{help,production,onboarding}.js`；交付新增／修改键清单 | 无 |
| B 式样文档 | 子代理 B | `docs/game-design.md` §3.1 与支线任务表附注、`docs/expansion/01-operations.md` 设施购买段 | 无，与 A 并行 |
| C 其余 12 种语言 | 子代理 C | `src/locales/<非 zh-CN>/{help,production,onboarding}.js` | A 交付键清单后开始 |
| 最终编译 | PM | `npm run build` | A、B、C 交付并经 PM 核对 diff |

## 冻结接口

- `facilityOffer(world, kind)`（购买报价，`index === null`）新增布尔字段 `varietyLocked`：`kind` 为 `L`／`F`／`M` 且 `world.unlocked` 中没有 `catalog.items[id].kind === kind` 的项时为 `true`，此时 `affordable` 为 `false`。`C` 恒为 `false`。`buyFacility` 经 `affordable` 拒绝。升级报价不变。
- 视图优先级：购买禁用原因先判 `varietyLocked`，再判上限与金币。

## 未验证项

除 PM 最终 `npm run build` 外不做测试、预览或运行检查；画面排版与字数实测未验证。
