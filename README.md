# 放置庄园 · Idle Manor

面向公开 ChatGPT Sites 的生产线管理游戏。界面、输入与弹窗由项目自带的 `src/gl-ui`（基于 three.js）在界面画布上绘制，大地图为 Three.js 绘制的三维积木海港小镇，横竖屏均铺满视口。游戏包含种植、畜牧、水产、矿业、料坊、工房、交易、研发、品质、经营改良、任务和周回。经营记录保存在浏览器的 IndexedDB。正式玩法与发布范围见 [游戏式样书](docs/game-design.md)。[LT-2026-11-v14 经济式样](docs/expansion/README.md)的目录包含 925 项，按含料工时定价。种子与配方由消耗普通研发点的研究抽取解锁，游戏使用独立 v7 存档。

项目仓库：[eeg1412/idle-farm](https://github.com/eeg1412/idle-farm)。

## 运行

需要 Node.js 22.12 或更高版本。

```sh
npm ci
npm run build
```

`npm run dev` 启动带热更新的本地开发服务器。`npm run build` 和 `npm run build-dev` 都生成带离线缓存的 `dist/`。`npm run preview` 提供当前 `dist/`，开发工具是否启用由生成该产物的构建命令决定。

`npm run dev` 和 `npm run build-dev` 启用大地图测试面板和设置页的开发发放入口。在 `/#/settings` 连续点击页头「设置」11 下，即可解锁全部品种与配方、将全部 45 项经营改良升至各自上限、按各类扩建等级差额补足永久产线、追加 1T 金币和 100 万装饰贝，并把时空胶囊设为 144,000。开发存档独立保存。具体规则见[开发测试模式](docs/development.md#开发测试模式)。

## ChatGPT Sites 发布

GPT 每次发布或更新 ChatGPT Sites 都必须执行 `npm run build-dev`，上传该次构建生成的 `dist/`。详见 [Sites 发布](docs/sites.md)。

## Cloudflare 发布

完成 [Cloudflare Pages 配置](docs/cloudflare.md)后，先运行 `npm run build`，再运行 `npm run publish:cloudflare`，将正式版 `dist/` 上传到 Pages 项目 `idle-farm`。发布指令只上传当前构建产物。

## 从哪里开始

| 内容 | 入口 |
| --- | --- |
| AI 开发入口与项目配置 | [AGENTS.md](AGENTS.md)、[开发规范](docs/development.md)、[Codex 配置说明](docs/codex.md) |
| 产品、配方与任务 | [游戏式样书](docs/game-design.md) |
| 农业、畜牧、水产与矿业设计 | [1.14 扩展式样书](docs/expansion/README.md) |
| 当前经济式样与调整依据 | [LT-v8 经营](docs/expansion/01-operations.md) · [价格算法](docs/expansion/07-balance-validation.md) · [LT-v7 历史方案](docs/reviews/2026-11-16-time-cost-balance.md) |
| 历史年度估算 | [1.13数值平衡归档](docs/balance.md)，不作为现版完成天数 |
| 物品图标与资源加载 | [图标技术规格](docs/assets.md) |
| 页面、按钮与反馈 | [界面与交互规格](docs/ui.md) |
| 三维海港大地图 | [海港地图交付记录](docs/harbor-delivery.md)；入口 `src/harbor/interface.ts`，地块与落位 `src/game/harbor-land.ts`、`src/game/harbor.ts`，场景与产线模型在 `src/harbor/`；产线运行规则与新增品项登记见[三维产线](docs/development.md#三维产线) |
| 已实现范围及后续模块 | [架构](docs/architecture.md) |
| 验证 | [验收步骤](docs/verification.md) |
| 用户反馈与交付状态 | [反馈清单](docs/feedback-checklist.md) |
| 公开部署 | [Cloudflare Pages](docs/cloudflare.md) · [Sites](docs/sites.md) |



