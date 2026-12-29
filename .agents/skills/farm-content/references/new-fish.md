# 新鱼类（F）工作流

共通规则、研发声明、图标、三维产线登记与分工见 [SKILL.md](../SKILL.md)。三维运行规则见[三维产线](../../../../docs/development.md#三维产线)。鱼种与仓库渔获同名。

## 0. 输入决定（目录所有者，冻结后下发）

| 项 | 取值 |
| --- | --- |
| ID | 当前最大 F 编号 +1（现为 F34） |
| 鱼种名 | 不与已有物品重名；对象与产物同名 |
| 基础周期下界秒 s | 1–43,200 整秒，参照同期品项及 [工时公式](../../../../docs/expansion/07-balance-validation.md) |
| 栖息地 | `river`／`sea` |
| 体型 | `small`／`medium`／`large` |
| 研发前置 | 同类上一项鱼（F01 接 C01） |

## 1. 式样（目录所有者）

1. `docs/expansion/02-livestock-fish.md`「## 水产业」对象表，在最后一个 F 行后追加 `| F34 | <鱼种> | <鱼种> |`。
2. 同页「### 鱼塘背景分类」把 F34 加到 `river` 或 `sea` 行，与第 4 步 `harbor-fish.json` 的 `habitat` 一致。
3. `docs/expansion/05-catalog.md`「## 原料」表在最后一个 F 行后追加 `| F34 | <鱼种> | <s> | — |`，产物名与 02 一致。
4. `docs/expansion/06-research.md` 在最后一个 F 行后追加 `| F34 | <鱼种> | <上一项 F> |`。
5. 计数文字：02 首段鱼种数、README、08 第 8 行总数、07 §7.1/§7.5 与新增 ID 记录、01。`kindCounts.F` +1。

## 2. 生成（需授权）

`npm run content:generate`。核对原料周期等于 s，批量与 U 档相符，研发前置与 06 一致，研发只含金币。记录对已有产线和任务上限的影响。

## 3. 图标与选择图（在第 2 步之后导出）

- 渔获物品图（图标所有者）：`assets/source/items/overrides/F34.png` + `overrides.json` → `public/wiki/icons/F34.webp`。仓库、三维收集箱与完工飘字共用此图。
- 活鱼选择图（选择图所有者）：用 imagegen 技能调用内置 `image_gen` 独立生成该鱼游动姿态的透明全身 PNG，存为 `assets/source/art/choices/fish-F34.png`；运行 `node scripts/export-choice-icons.mjs fish F34` 导出 `public/ui-icons/fish-F34.webp`（96×96 透明），登记写入 `assets/source/art/choices/registration.json`（源图与成品 sha256）。源图带透明通道、四角完全透明、主体不贴边；ID 须已由第 2 步写入 `game-data.json`，否则导出脚本拒绝。保留完整头、尾、鳍与花纹，不带水面或鱼塘；与同类已有选择图保持体型比例、体色与画风统一。

## 4. 三维产线登记（三维产线所有者）

- `src/content/harbor-fish.json`：`"F34":{"habitat":"river","size":"small"}`。
- `src/harbor/line-water.ts` 的 `scales`：按目录顺序追加侧面色，取自该品种的选择图。
- `src/harbor/pond-fish.ts` 的 `looks`：对照选择图登记背、腹、鳍颜色及宽高、尾形、背鳍、斑纹，专属造型写入 `features`。鳗形改为登记在 `pond-species.ts` 的 `eels`，并在 `line-water.ts` 按编号分流。非鱼形水产另写专用造型（现有泥鳅、中华鳖在 `pond-species.ts`，大菱鲆、乌贼在 `pond-fish.ts`，牡蛎在 `line-water.ts`）。

## 5. 审图（farm-art-review）

渔获图与选择图按各自用途审。三维模型按三维产线离屏抽帧审海／河鱼塘、体型缩放、体色与形体辨识度。

## 6. 视图接入

选择网格、仓库、图鉴、研究页按 `kind: 'F'` 自动覆盖；三维展示只需第 4 步登记。任务 `fishTop` 不改。

## 7. PM 收尾

核对 `harbor-fish.json` 与 02 鱼塘背景分类一致；`tests/harbor-catalog.test.js`、编译与 `npm run art:check` 只在用户提到时执行，未提到时不询问。

## 完成清单

- [ ] 05 周期与配方、06 前置；02／03／04／08 按品类同步；更新计数。
- [ ] 生成器写出目录及动态任务上限，运行周期和基础批量符合 07，并通过[跨品类周期差校验](../../../../docs/expansion/07-balance-validation.md#新增品项周期差)。
- [ ] 渔获图 overrides 与发布图、活鱼选择图原稿与发布图。
- [ ] `harbor-fish.json`、`scales`、`pond-fish.ts` 的 `looks`（或专用造型）。
- [ ] 审图结论；差异说明。
