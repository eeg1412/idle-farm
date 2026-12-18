# 田园装饰

需求与流程见[反馈清单](../feedback-checklist.md#2026-12-18-可选品种的农田鱼塘牧场装饰)。用户确定新建为空景，卡片展示静态全景，地图动物保持标准大小并活动。与原装饰的差异为每块独立选种和农田定期展示。既有拆除、覆盖、周目与装饰免费规则沿用。

## 接口与任务卡

各项为同一目标的独立输出，均新建干净上下文，无转交。PM 持有本页与反馈清单。各负责人仅持有下列范围，自接手至交付。无测试、预览或推送授权。

| 负责人 | 入口与边界 | 交接成果 |
| --- | --- | --- |
| art | 原按钮风格 → 新绘选种图标，不改旧图 | 原图与 public/ui-icons/harbor-variety.webp |
| review | 对照现有摆放按钮审阅透明原图及 34px 图标 | docs/art-reviews/2026-12-18-harbor-variety.md 和同名 JSON |
| data | 田园分类 → 选种校验、确认、读档，保留旧装饰和虚影规则 | game/production-lines.ts、game/harbor.ts、platform/world-save.ts、tests/farm-decor.test.js、tests/harbor-building.test.js |
| ui | 摆放 → 选种 → 返回预览，沿用抽屉输入及返回 | view/canvas-ui.ts、view/production-pages.ts、harbor/interface.ts、tests/view-pages-regressions.test.js |
| words | 三种名称、页签、选种和空景 → 各语言短文案 | locales/*/harbor.ts |
| models | 空景与品种 → 三种专用底座、共用品种模型，不改生产 | harbor/farm-decor.ts、对应三类产线模型、tests/harbor-catalog.test.js |
| scene | 模型 → 地图、摆放、静态卡片，按配置刷新、释放，保留遮挡 | harbor/scene.ts、decorations.ts、decoration-cards.ts |

分类 farmTab，farmField / farmPond / farmRanch 对应 C / F / L。装饰记录与摆放草稿可带 variety 和 stage，空景两字段省略，农田有品种时 stage 取 0–3。选种仅修改草稿，确认由 placeDecoration 末参传入配置。新建与改种都复核品种已解锁。未选品种与缺失模型登记分别处理。

## 补齐的环节与规格差异

- 原装饰只有种类、地块与朝向。新装饰在原位只换品种或生长期也要提交。移动、旋转沿用草稿，收回按原物身份复核，若原物已变更则拒绝提交。
- 新建先摆空景。空农田打开选种抽屉时预览成熟期，切换页签仅更改卡片。关闭抽屉保留原草稿。选中卡片后可再改选，选空景卡清空品种及生长期。
- 选种后的保存沿用放置事务。目标有虚影时先确认覆盖，取消覆盖回到原草稿，确认成功才移除虚影。产线覆盖与恢复只改变可见性。
- PM 整合[庄园交互](../ui/pages/estate.md)与[存档字段](../game-design.md)。新配置不创建产线、生产批次或任务事件。

## 交付记录

各项均已交付并释放所有权。ui 接续同一选种抽屉的回归用例。art 在导出图标后交由 review 独立[审图](../art-reviews/2026-12-18-harbor-variety.md)。PM 核对入口与调用链，负责最终构建及生成资源清单。

- 农田以纸风车和花径围绕田床，鱼塘设错缝石岸与跌水，牧场用花藤架与矮栏。固定植株沿用产线建模函数，阶段 0–3 对应模型姿态 0、1、2、4。鱼塘和牧场复用生产模型的动物组，按成年比例取姿态。三款均独立装配底座，不调用生产牌、工作灯和进度轨。
- 卡片按种类、品种和阶段区分，按可见范围排队，按模型边界等比取景。未挂载卡片按最近使用顺序淘汰，缓存超过 40 张时保护仍挂载的卡片。地图复用静态合批，按可见范围更新鱼畜动作，遮挡或移出装载范围时释放模型。经营时钟与地图动画分离。
- 已编写装饰编辑与读档、各类选种卡片、全目录三维模型对照用例。源码核对和二维图标审阅不证明三维运行画面。

## 装饰渲染图

render 负责本次离屏导出，独立输出使用干净上下文，独占 `assets/plot/reviews/farm-decor/` 及导出脚本。PM 持有审阅报告、清单和交付记录。选种卡片三维模型 → 固定相机与静态姿态 → 三种空景及品种对照、农田四期。补齐同角度对照和品种标注。用户本次授权生成建筑渲染图，保持游戏画面与存档不变。

render 已交付 `scripts/render-farm-decor.mjs` 与 21 张 PNG 并释放所有权。PM 已审阅[两张对照图](../art-reviews/2026-12-18-farm-decor.md)。

## 装饰农田补齐田角

用户指出装饰田无需沿用生产牌座缺口，按种植规则判断是否补种。复用 models 接续同一模型和对应回归用例，持有 `src/harbor/farm-decor.ts`、`line-field.ts`、`crops/` 下相关株型与根位、`tests/harbor-catalog.test.js`。PM 整合交互规格、反馈和静态证据。

按原行距和列距延伸前排。空田补土垄与凸点，密植补为 5×3，隔格补为 3×3，果园补草地并保持 2×2。水田同步延伸泥底、水面、挡板及对应沟段，移开相交的路砖。建造卡片 → 四期选种 → 摆放预览 → 地图及再次载入共用该造型，不改生产田或存档。

render 接续原选种卡片的离屏出图，负责 `scripts/render-farm-decor.mjs`、`assets/plot/reviews/farm-decor/` 和更新后的对照图。只在 models 交付后导出。PM 依据 `farm-art-review` 更新本地证据记录。

models 和 render 均已交付并释放所有权。装饰显式选择方形田面，生产田保留原缺口。根位差异只涉及前排末端，果树的四个种植位不变。已补写全目录四期模型、播种位置与地表凸点用例，未执行。更新后的三张合成图与 19 张透明图见[审图记录](../art-reviews/2026-12-18-farm-decor.md)。

## 建造至落地的界面流程图

用户授权本次完整流程渲染。render 接续三种装饰成图，独占 `scripts/capture-farm-decor.mjs` 和 `assets/plot/reviews/farm-flow/frames/`。sheets 独立新建上下文，独占 `scripts/compose-farm-flow.mjs` 及 `assets/plot/reviews/farm-flow/` 顶层合成图。PM 整合审阅记录和图片交付。

隔离示例存档 → 右下角建造 → 装饰 → 田园 → 选择装饰进入空景摆放 → 选种抽屉 → 点卡返回预览 → 确认后地图。农田展示切换生长期，鱼塘和牧场分别展示对应品种。补齐过渡结束、卡片加载完成与最终无遮挡落地画面。保留现有运行代码、用户存档和原始画面。

render 和 sheets 已交付并释放所有权。入口四屏、农田五屏、鱼塘四屏、牧场四屏合成四张流程图。连续摆放后的同框图顶部麦穗被遮挡，render 接续同一输出，在独立示例庄园按相同坐标和品种补拍全景后交还。共 19 张原图与 4 张流程图，见[流程图审阅](../art-reviews/2026-12-18-farm-flow.md)。本次只出图，未改运行代码和玩家存档。
