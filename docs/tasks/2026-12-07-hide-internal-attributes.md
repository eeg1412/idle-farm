# 隐藏商品等级与来源类别

## 用户要求

1. 商品等级和来源类别（单类／双类／三类／四类）属于内部开发属性，不向玩家展示。
2. 图鉴详情不显示这两个属性，并删除「商品」页签下的来源类别筛选。
3. 图鉴详情与仓库物品详情的标题副行统一为：原料显示「原料 · 来源」，中间产物只显示「中间产物」，商品只显示「商品」。
4. 工房工位卡不显示来源类别标签。料坊工位卡不显示来源标签（用户认定为冗余）。
5. 语言包中的来源类别文案一并清理。

## 已确认事实

- 显示位置：
  - 图鉴详情商品徽章：`management-pages.js` 的 `renderCatalogDetail`
  - 图鉴筛选：`showFilters`、`matchesFilters`
  - 仓库详情副行：`warehouseDetail`（当前为「来源 · 类型」）
  - 工坊工位卡：`production-pages.js` 第 1036–1041 行
- `complexityLabel`、`productComplexity` 由 `management-pages.js` 导出，只有上述位置使用。文案为 12 个 `src/locales/<语言>/management.js` 中的 `management.filters.complexity`（single／double／triple／quad）。
- 「商品」页签按 `item.level` 升序排序。等级不显示，排序保持不变。
- 工位卡上的「N 级」是工位升级等级，属于玩家信息，保留。

## 任务卡

| 任务 | 负责人 | 可编辑文件 | 输出 |
|---|---|---|---|
| HA-1 | 子代理 hide-attrs | `src/view/management-pages.js`、`src/view/production-pages.js`、12 个 `src/locales/*/management.js`、`docs/ui/pages/catalog.md`、`docs/ui/pages/warehouse.md`、`docs/ui/pages/workshop.md` | 隐藏两个属性并统一副行 |

## 行为边界

| 触发入口 | 适用条件 | 只允许改变 | 结束状态 | 必须保留 | 证据 |
|---|---|---|---|---|---|
| 图鉴详情头部 | 全部物品 | 删除商品徽章；副行按类型显示 | 原料「原料 · 来源」，中间产物「中间产物」，商品「商品」 | 「树种」／「养殖对象」行、价格、周期、批量、剪影 | diff |
| 图鉴列表筛选 | 「商品」页签 | 删除来源类别页签和过滤 | 只保留类型与来源筛选 | 等级排序、吸附、滚动、返回快照中的其余字段 | diff |
| 仓库物品详情 | 全部物品 | 副行与图鉴规则相同 | 同上 | 行情标记、数值行、按钮 | diff |
| 工坊工位卡 | 已排配方的料坊位与工房位 | 删除来源类别或来源徽章 | 只剩工位等级、状态、「订单」 | 空工位卡、动画、点击 | diff |

补齐的环节：

- 返回快照 `catalogViewSnapshot` 中的 `complexity` 字段和 `local.complexity` 同步删除。
- 不再被引用的导出、常量和 import 同步删除。
- 文档中关于来源类别筛选、徽章的描述改为现状。

## 验证

未授权，本次不运行测试、预览或编译。
