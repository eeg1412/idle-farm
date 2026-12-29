# 新牲畜（L）工作流

共通规则、研发声明、图标、三维产线登记与分工见 [SKILL.md](../SKILL.md)。三维运行规则见[三维产线](../../../../docs/development.md#三维产线)。一个 L 品项 = 养殖对象（活体，`subject`）+ 仓库产物（蛋／奶／肉等，`name`）。

## 0. 输入决定（目录所有者，冻结后下发）

| 项 | 取值 |
| --- | --- |
| ID | 当前最大 L 编号 +1（现为 L33） |
| 对象／产物 | 如「肉用山鸡」／「山鸡肉」；产物名不与已有物品重名 |
| 基础周期下界秒 s | 1–43,200 整秒，参照同期品项及 [工时公式](../../../../docs/expansion/07-balance-validation.md) |
| 体型 | `small`／`medium`／`large`，每栏分别显示 3／2／1 只 |
| 研发前置 | 同类上一项牲畜（L01 接 C01） |

## 1. 式样（目录所有者）

1. `docs/expansion/02-livestock-fish.md`「## 畜牧业」对象表，在最后一个 L 行后追加 `| L33 | <对象> | <产物> |`。
2. `docs/expansion/05-catalog.md`「## 原料」表在最后一个 L 行后追加 `| L33 | <产物> | <s> | — |`，产物名与 02 一致。
3. `docs/expansion/06-research.md` 在最后一个 L 行后追加 `| L33 | <产物> | <上一项 L> |`。
4. 计数文字：02 首段牲畜种数、README、08 第 8 行总数、07 §7.1/§7.5 与新增 ID 记录、01。`kindCounts.L` +1。

## 2. 生成（需授权）

`npm run content:generate`。核对原料周期等于 s，批量与 U 档相符，研发前置与 06 一致，研发只含金币。记录对已有产线和任务上限的影响。

## 3. 图标与选择图（在第 2 步之后导出）

- 产物物品图（图标所有者）：`assets/source/items/overrides/L33.png` + `overrides.json` → `public/wiki/icons/L33.webp`。画可交易的养殖产出，仓库、三维收集箱与完工飘字共用此图。
- 活体选择图（选择图所有者）：用 imagegen 技能调用内置 `image_gen` 独立生成该牲畜普通抬头站立的透明全身 PNG，存为 `assets/source/art/choices/livestock-L33.png`；运行 `node scripts/export-choice-icons.mjs livestock L33` 导出 `public/ui-icons/livestock-L33.webp`（96×96 透明），登记写入 `assets/source/art/choices/registration.json`（源图与成品 sha256）。源图带透明通道、四角完全透明、主体不贴边；ID 须已由第 2 步写入 `game-data.json`，否则导出脚本拒绝。画活体本体，不带棚舍、饲料或地面投影，不用蛋、奶、肉代替；与同类已有选择图保持脸型、毛色、比例与画风统一：像素色块、阶梯轮廓、离散明暗，保留五官、羽毛分组或毛团与身体结构。

## 4. 三维产线登记（三维产线所有者）

- `src/harbor/livestock-layout.ts` 的牲畜体型登记 `livestockSizeById`：`L33: 'small' | 'medium' | 'large'`。
- `src/harbor/line-ranch.ts` 的 `coats`：按目录顺序追加 `[躯体, 斑纹或翅, 口鼻]`，取色自该品种的选择图。
- `src/harbor/livestock-traits.ts`：对照选择图登记局部颜色 `looks`、角 `horns` 与其他专属造型 `features`。
- `line-ranch.ts` 的形体分组：按形态加入禽类、毛用、长颈编号列表；不属于任何分组时使用通用四足造型。
- 形态不适合通用棚舍造型时（现有兔、蜜蜂、家蚕），另写专用模块并在 `ranch` 中按编号分流；极小牲畜在 `src/content/tiny-livestock.json` 登记飞行路线或站位。

## 5. 审图（farm-art-review）

产物图与选择图按各自用途审。三维模型按三维产线离屏抽帧审站位数量、近远缩放、毛色与形体辨识度。

## 6. 视图接入

研究页与选择网格按 `kind: 'L'` 自动使用 `public/ui-icons/livestock-<ID>.webp`；三维展示只需第 4 步登记。任务 `livestockTop` 不改。

## 7. PM 收尾

核对第 4 步登记齐全；`tests/harbor-catalog.test.js`、编译与 `npm run art:check` 只在用户提到时执行，未提到时不询问。

## 完成清单

- [ ] 05 周期与配方、06 前置；02／03／04／08 按品类同步；更新计数。
- [ ] 生成器写出目录及动态任务上限，运行周期和基础批量符合 07，并通过[跨品类周期差校验](../../../../docs/expansion/07-balance-validation.md#新增品项周期差)。
- [ ] 产物图 overrides 与发布图、活体选择图原稿与发布图。
- [ ] 体型、`coats`、`livestock-traits.ts` 品种特征、形体分组（或专用模块）。
- [ ] 审图结论；差异说明。
