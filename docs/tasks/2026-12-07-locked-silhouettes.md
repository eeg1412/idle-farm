# 未解锁剪影、PT50 头图与研究页畜牧图标

## 用户要求

1. 图鉴详情 PT50 的头图改用物品图标。用户认定改用场景图 `scene-composite-gift` 是缺陷。
2. 研究页畜牧配方显示动物名和活体选择图 `livestock-<ID>`。
3. 图鉴和生产链里的未解锁物品，图标显示为剪影。名称照常显示，点击照常可用。

## 用户选定

- 删除 `public/art/scene-composite-gift.webp`，同时删除 `src/content/asset-manifest.json` 中对应条目，以及 `src/view/canvas-ui.js` 预载 `sceneKeys` 中的登记。源图 `assets/source/art/scene-composite-gift.png` 和历史审图报告保留。
- 剪影为单一深褐色 `#3b2f25`，不透明度 0.55，保留图标原有的透明轮廓。
- 剪影范围如下。订单生产链现有的灰底和「未研发」状态文字保留。
  - 图鉴列表格子
  - 图鉴详情头图
  - 图鉴详情材料行
  - 图鉴和仓库的「查看生产链」弹窗（标题图标与树节点）
  - 订单物品详情弹窗（标题图标与树节点）
  - 订单详情生产链
- 研究页显示配方的位置统一使用 `livestock-<ID>`：配方图谱、研究树、配方详情、抽取解锁揭示、配方查找，以及经营改良前置中的「研发「X」」。品质列表按物品计算，继续使用产物图标和产物名。
- 验证：用户自行查看画面，本次不运行测试、预览，也不运行 `npm run build`。

## 已确认事实

- `public/wiki/icons/` 下的 840 个图标均带 alpha 通道，四角透明。
- 研究页名称 `researchName` 已经取动物名（`itemSubject`），只需修改图标。
- `public/ui-icons/livestock-L01.webp` 至 `livestock-L30.webp` 均已存在，并已作为界面图标键在 `canvas-ui.js` 的 `uiIconKeys` 中登记。

## 任务卡

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| SIL-1 | 子代理 silhouette | `src/view/canvas-ui.js`、`src/view/research-tree.js`、`src/view/item-chain.js`、`src/view/order-page.js`、`src/view/management-pages.js`、`src/content/asset-manifest.json`、`public/art/scene-composite-gift.webp`（删除）、`docs/ui/pages/catalog.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/warehouse.md` | PT50 头图改为物品图标；未解锁剪影 |
| RL-1 | 子代理 research-livestock | `src/view/research-page.js`、`docs/ui/pages/research.md` | 研究页畜牧图标统一为 `livestock-<ID>` |

两项任务没有共享文件，可以并行。PM 负责本卡和 `docs/feedback-checklist.md`。

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态与衔接 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| 图鉴详情（PT50） | 任意解锁状态 | 头图由 `scene-composite-gift` 封面改为 PT50 物品图标，与其他物品使用同一路径 | 与其他物品详情一致 | 其余详情字段与按钮 | diff |
| 图鉴列表、详情、材料行 | 物品 ID 不在 `world.unlocked` 中 | 图标改绘剪影 | 抽取解锁后，下一次重绘即显示原图 | 名称、「未解锁」描述、点击、筛选、排序 | diff |
| 生产链（三处树和两个弹窗标题） | 节点或标题物品未解锁 | 图标改绘剪影 | 同上 | 节点名称、状态文字、底色 tone、点击、布局、连线 | diff |
| 研究页配方相关位置 | `kind === 'L'` | 图标改为 `livestock-<ID>` | 30 种畜牧一致 | 品质列表的产物图标与产物名；鱼类和矿物图标 | diff |

补齐的环节：

- 虚拟列表和缓存的行按物品 ID 复用。解锁状态必须进入重绘判断，否则解锁后仍显示剪影。
- 剪影纹理按图标缓存，不在每帧重新生成，并遵守 [性能规约](../performance.md)。
- 原图仍在加载中或加载失败时，沿用现有的占位或留白行为，不新增回退。
- 删除 `scene-composite-gift` 后，代码里不能留下引用。

## 验证

本次未运行任何测试、预览或编译。画面由用户查看。
