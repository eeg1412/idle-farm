# 新作物（C）工作流

共通规则、研发声明、图标、三维产线登记与分工见 [SKILL.md](../SKILL.md)。三维运行规则见[三维产线](../../../../docs/development.md#三维产线)。

## 0. 输入决定（目录所有者，写进任务卡后冻结）

| 项 | 取值 |
| --- | --- |
| ID | 当前最大 C 编号 +1（现为 C88） |
| 名称 | 不与已有物品重名 |
| 基础周期下界秒 s | 1–43,200 整秒，参照同期品项及 [工时公式](../../../../docs/expansion/07-balance-validation.md) |
| 研发前置 | 所属作物组（食用、纺织染料、药草、酿造、树木）的上一项作物；新组首项接 C01 |
| 株型 | `grain`／`orchard`／`garden`／`exotic`／`flowers`／`herbs` 之一 |
| 种植地表 | 耕地、果园（林木另记 `timber`）或水田 |
| 采收方式 | `wholePlant` 或 `retainedPlant`，并写明实际采收部位 |
| 农业用途（可选） | 纺织与染料／药草／酿造，或无 |

## 1. 式样（目录所有者）

1. `docs/expansion/05-catalog.md`「## 原料」表，在最后一个 C 行之后、L01 之前插入：
   `| C88 | <名称> | <s> | — |`
2. `docs/expansion/06-research.md`「## 种子、牲畜与鱼类」表，在最后一个 C 行之后插入：
   `| C88 | <名称> | <同组上一项作物ID> |`
3. 属于农业用途时在 `08-crop-uses.md` 用途表补作物名；不改「图标格序」。
4. 计数文字：README、08 第 8 行总数、07 §7.1/§7.5 与新增 ID 记录、01 品项总数。
5. `scripts/catalog-rules.mjs`：`kindCounts.C` +1。

## 2. 生成（目录所有者，需任务卡授权）

`npm run content:generate`。核对原料周期等于 s，批量与 U 档相符，研发前置与 06 一致，研发只含金币。记录对已有产线和任务上限的影响。

## 3. 物品图标（图标所有者；在第 2 步之后导出）

`assets/source/items/overrides/C88.png` + `overrides.json` → 图标导出器 → `public/wiki/icons/C88.webp`。图标画收获原态。新源图使用 imagegen 技能。

## 4. 三维产线登记（三维产线所有者）

- `src/harbor/crops/catalog.ts`：`register(<株型>, …, 88)`，每个编号只登记一次。
- `src/harbor/crops/<株型>.ts`：按编号写逐 ID 造型，覆盖播种、幼苗、成长、成熟四期与远近景；成熟期带收获部位。`retainedPlant` 另在株型函数的 `stage === -2` 绘制成年采后造型（无果、无花或采后叶态）：保留成年枝干与株形，去掉收获部位，不用幼株放大代替。
- `src/harbor/crop-surface.ts`：果园加入 `orchard`（林木同时加入 `timber`），水田加入 `paddy`。水田作物遵守[积木凸点与水面](../../../../docs/development.md#积木凸点与水面)第 6 条。
- `src/content/harbor-crops.json`：`"C88":{"harvestMode":"wholePlant"}` 或 `"retainedPlant"`。
- 根位按株型共享田面布置，四期共用同一组根位，苗架与植株共用底座。

## 5. 审图（farm-art-review）

物品图标按「物品」用途审。三维模型按三维产线离屏抽帧审四期、远近景、采收前后和留株续批的成年状态。

## 6. 视图接入

界面按 `game-data.json` 自动列出新作物；三维展示只需第 4 步登记，不改其他视图代码。

## 7. PM 收尾

核对第 4 步四项登记齐全；授权后运行 `tests/harbor-catalog.test.js` 与 `tests/harbor-crops.test.js`，最终编译与 `npm run art:check`。

## 完成清单

- [ ] 05 周期与配方、06 前置；02／03／04／08 按品类同步；更新计数。
- [ ] 生成器写出目录及动态任务上限，运行周期和基础批量符合 07，并通过[跨品类周期差校验](../../../../docs/expansion/07-balance-validation.md#新增品项周期差)。
- [ ] 图标 overrides 与发布图。
- [ ] 株型 `register`、逐 ID 四期造型、种植地表、`harvestMode`。
- [ ] 审图结论；差异说明。
