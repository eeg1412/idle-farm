# 程序架构

| 模块 | 职责 |
| --- | --- |
| `src/content/game-data.json` | 925 项品类与产出、738 条生产配方和 923 项研发 |
| `src/game/world.ts` | 四类设施及两类工位、事件调度、库存与保留量、报价与周回 |
| `src/game/advancement.ts` | 品种与配方研发、品质计价、45 项经营改良及叠加规则 |
| `src/game/quality.ts` | 品质抽取报价与事务；普通点发放在 `src/game/orders.ts` 的 `deliverOrder` |
| `src/game/market.ts` | 有效自然日、三轮行情、市场科技效果、倍率校验、重置与预测、成交计价 |
| `src/game/managers.ts` | 各岗位好感、每日心愿、共用送礼额度、送礼报价和回礼结算 |
| `src/game/development-tools.ts` | 本地开发服务器和 `build-dev` 动态加载的开发发放动作，正式构建排除 |
| `src/game/objectives.ts` | 17 项入门主线、28 项产业支线、84 项成就与一次性奖励结算，记录成就达成时间 |
| `src/game/daily-task-pool.ts` | 每日任务池与全清奖励定义、成功经营事件的每日进度和账户累计统计 |
| `src/game/daily-tasks.ts` | 按当地日期与开放条件抽取三项任务、换日、查询和自动结算 |
| `src/platform/world-save.ts` | IndexedDB 读写、字段白名单与结构校验、修订号保护和备份恢复 |
| `src/platform/cloud-save.ts` | 云存档同步：本机同步记录、上传调度与重试、判定使用哪份存档、落选存档补传。仅 `VITE_CLOUD_SAVE=1` 的构建动态加载 |
| `src/platform/cloud-transport.ts` | 云存档请求帧、超时、错误码映射、存档压缩与解包校验 |
| `src/platform/cloud-save-types.ts`、`src/platform/sync-code.ts` | 界面与同步核心共用的类型；同步码的规范化与显示格式 |
| `src/view/cloud-save-page.ts`、`src/view/cloud-save-indicator.ts` | 存档管理的云存档区块、同步码、历史存档与选择存档；角落保存提示 |
| `functions/` | Cloudflare Pages Functions 云存档接口与 D1 建表语句，部署见[Cloudflare Pages](cloudflare.md) |
| `src/platform/layout.ts` | 竖屏响应式布局与横屏最大宽度 |
| `src/platform/farm-audio.ts` | 游戏音乐、操作音效和音量 |
| `src/gl-ui/` | 界面画布的渲染与输入层，结构见[界面画布](#界面画布gl-ui) |
| `src/view/canvas-ui.ts` | 界面画布上的页面与 Dialog、响应式排版、滚动、键盘焦点、按需贴图和按脏标记渲染 |
| `src/view/manager-page.ts`、`src/view/manager-dialogue.ts` | 各岗位关系区、统一管理列表、资料、送收礼及 22 套姓名与独立对白 |
| `src/view/manager-speech.ts` | 对白抢占与基础进度恢复、逐字时序、红色标记和中文换行 |
| `src/view/manager-help.ts` | 按当前任务选择单条教学步骤，按既有报价提供六类产线升级指导 |
| `src/view/production-pages.ts` | 田地、畜牧、鱼塘、矿洞、料坊与工房 |
| `src/view/research-page.ts` | 品种与配方、品质、经营改良 |
| `src/harbor/` | Three.js 三维海港：场景、建筑、角色、交通，以及大地图与产线管理页共用的六类产线模型（作物 `crops/`、畜牧 `line-ranch.ts`／`livestock-traits.ts`、鱼塘 `line-water.ts`／`pond-fish.ts`／`pond-species.ts`、矿洞 `line-mine.ts`、料坊与工房 `line-machines.ts`／`conveyor.ts`）；按批次展示，缺三维登记时报错，不产生经营事件。见[海港地图交付记录](harbor-delivery.md) |
| `src/content/harbor-crops.json`、`src/content/harbor-fish.json` | 按目录 ID 键入的作物采收方式与鱼的栖息地／体型登记 |
| `scripts/export-mining-art.mjs` | 矿业物品图标与界面图标导出 |
| `src/view/research-tree.ts` | 研究节点布局、可见范围和拖动缩放 |
| `src/view/management-pages.ts` | 经营入口、仓库、图鉴、任务、成就、设置、出售庄园。图鉴按同 ID 跳转生产线及研发 |
| `src/view/management-records.ts` | 当前与累计统计、按次数倒序的出售历史 |
| `src/main.ts` | 时间推进、交互提交、离线汇总和存档边界。提交时依次结算每日奖励、主线支线与成就奖励、同步每日任务，保存成功后分组提示 |
| `scripts/generate-game-data.mjs` | 将 1.14 式样表转换为运行数据 |
| `scripts/export-choice-icons.mjs` | 牲畜与鱼选择图导出，源图与成品 sha256 写入 `assets/source/art/choices/registration.json` |
| `.agents/skills/farm-content/` | 新增品项的式样、图标、选择图与三维产线登记流程 |

v1.14 使用 `schemaVersion=3`、`prestigeLedgerVersion=LT-2026-11-v7`，存档交换使用 `formatVersion=2`。数量和金额在运行时使用 BigInt，写入 IndexedDB 时编码为十进制字符串。模拟与动作使用同一存档提交边界。备份与修订号校验在同一事务中处理。

开启云存档的构建在 IndexedDB `records` 中另有两个键：`cloud` 保存同步码、设备 ID、操作累计数与云端版本，`cloud-replaced` 保存等待补传到云端历史的落选存档。两者与世界存档在同一事务写入，不进入世界存档，也不随导出存档导出。

`src/platform/world-save.ts` 的 `saveBuild` 是存档构建号。发布的版本写入上一版不能读取或会丢失的内容时加 1，`schemaVersion` 不变时也要加；数值只增不减，判定与旧档转换见[存档兼容](development.md#存档兼容)。构建号低于云端的客户端不下载、不覆盖云端存档，避免旧版页面丢失新字段。

`vite.config.js` 在开发服务器和 `build-dev` 中启用 `__DEV_TEST_MODE__`。设置页标题连点和大地图测试面板通过 `src/main.ts` 的同一动作队列发放并提交存档事务。两种开发入口均使用 `idle-farm-v7-development` 数据库，正式构建使用 `idle-farm-v7`。正式构建的排除检查覆盖开发入口、奖励模块、地图测试面板和手动演出接口。

牲畜体型登记决定每栏展示只数，鱼塘每塘一条鱼，详见[三维产线](development.md#三维产线)。选择网格用 `public/ui-icons/livestock-<ID>.webp`、`fish-<ID>.webp` 活体图。三维畜牧牌共用牲畜选择图，其余五类产线的牌子与仓库共用 `public/wiki/icons/<ID>.webp` 产出图。路径中的 `wiki` 为历史目录名。用户报告选择图不可辨识后，相关反馈已重新打开；完整资源链或构建通过不代表实际选择界面已经验收。

## 界面画布（gl-ui）

`src/gl-ui/` 用 TypeScript 实现 pixi.js 8.23 的一个子集 API，后端为 three.js（`three` 0.180.0）的 `WebGLRenderer`。文字度量与换行、矢量细分、事件分发、批处理与模板遮罩移植自 pixi.js 8.23.0 的 MIT 源码，多边形三角化移植自 earcut（ISC），出处写在各文件头。界面代码从 `src/gl-ui/index.ts` 导入，可用能力与未实现的 pixi.js 功能见 [farm-canvas](../.agents/skills/farm-canvas/SKILL.md)。

| 位置 | 内容 |
| --- | --- |
| `core/` | 节点树 `Container`、`ViewContainer`、`Sprite`；`Texture`／`TextureSource`；矩阵、点、矩形与包围盒；`scene.ts` 的 `updateRenderGroup`；`types.ts` 的提交契约（批元素、`RenderCollector`、四个遮罩钩子） |
| `graphics/` | `Graphics`、`GraphicsContext`、`GraphicsPath`、`FillGradient`，矢量细分 `buildCommands.ts` 与 `earcut.ts` |
| `text/` | `Text`、`TextStyle`、`CanvasTextMetrics`（度量与换行）、`CanvasTextGenerator`（绘制到离屏 canvas）、`CanvasTextSystem`（文字纹理、引用计数与纹理池） |
| `events/` | `EventSystem`（DOM 监听与坐标映射）、`EventBoundary`（命中测试、捕获与冒泡）、Federated 事件、`EventsTicker` |
| `render/` | `Renderer`（持有 `THREE.WebGLRenderer`、context 丢失恢复、纹理 GC）、`SceneSource`（把 three.js 场景画成界面纹理）、`BatchCollector`（CPU 侧打包与断批）、`GlBatchRenderer`（WebGL2 绘制与模板遮罩）、`shader.ts`、`Ticker` |
| `app.ts` | `Application`：初始化渲染器与事件系统，`resizeTo`，ticker 注册 |
| `sources.ts` | `ImageSource`、`CanvasSource`、`BufferImageSource` |
| `assets.ts` | `Assets.load`／`get`／`unload`，每个地址按图片纹理加载 |
| `color/` | `Color`：颜色解析与换算，矢量、文字与背景色共用 |
| `THIRD_PARTY_LICENSES.md` | 移植来源的许可原文（pixi.js、eventemitter3、earcut、colord、tiny-lru）；构建时输出为 `dist/gl-ui-THIRD_PARTY_LICENSES.md`；three.js 的许可原文同时从 `node_modules/three/LICENSE` 输出为 `dist/three-LICENSE.txt` |

每帧数据流：

1. `app.ticker` 按优先级调用监听。`canvas-ui.ts` 移除 `Application` 默认注册的 `app.render`，改挂 `UPDATE_PRIORITY.LOW` 监听：画面变脏或距上次渲染满 1 秒时调用 `app.render()`。
2. `Renderer.render` 调用 `updateRenderGroup(stage)`，只沿变化路径刷新节点相对舞台的变换、颜色、透明度与可见状态。context 丢失期间只执行这一步，命中测试继续使用最新变换，不收集、不绘制。
3. `stage.collectRenderables(collector)` 按绘制顺序提交元素：`Sprite` 与 `Text` 为四边形，`Graphics` 为三角网格；带遮罩的容器前后插入 `pushMaskBegin`／`pushMaskEnd`／`popMaskBegin`／`popMaskEnd`。`Text` 在被收集时生成或复用文字纹理。
4. `BatchCollector` 收到元素即打包顶点并分批：一批至多 16 张不同纹理（取 16 与 `MAX_TEXTURE_IMAGE_UNITS` 的较小值），纹理槽满、混合模式变化或遇到遮罩钩子时断批。每次渲染都重新收集，不复用上一帧的批次。
5. `GlBatchRenderer.draw` 经 `three.initTexture` 上传本帧引用的纹理，再用原始 WebGL2 调用逐批绘制；遮罩写入模板缓冲（INCR／EQUAL／DECR）；结束时调用 `three.resetState()` 恢复 three.js 状态缓存。

两块画布：

- `index.html` 的 `<canvas id="game">` 是界面画布。`src/main.ts` 以透明背景、抗锯齿、`autoDensity` 和分辨率 `min(devicePixelRatio, 2)` 调用 `Application.init`。gl-ui 只支持 WebGL2（three.js r180 的 `WebGLRenderer` 只创建 WebGL2 context），不回退到 Canvas 或 WebGL1。
- 海港画布由 `src/harbor/interface.ts` 插在界面画布之前，设 `aria-hidden="true"` 与 `pointer-events: none`，由海港自己的 `THREE.WebGLRenderer` 绘制。
- 两个 `WebGLRenderer` 各持一个 context，不共享纹理或缓冲。gl-ui 不修改 three.js 的全局 `ColorManagement`，界面纹理使用 `NoColorSpace`。
- 产线管理页的三维卡片由海港渲染器画到离屏渲染目标，读回像素后写入界面画布的 `BufferImageSource`（`src/harbor/line-cards.ts`）；装饰选择卡读回后写入 `CanvasSource`（`src/harbor/decoration-cards.ts`）。庄园主三维小人由界面渲染器经 `SceneSource` 直接绘制（`src/harbor/manor-owner-preview.ts`）。
- 输入只由界面画布接收。指针与滚轮由 `EventSystem` 在界面画布上监听，`EventBoundary` 在界面节点树上做命中测试；键盘由 `canvas-ui.ts` 在获得焦点的界面画布上监听 `keydown`。大地图的拖动、缩放与点击先由界面画布处理，再交给地图。

gl-ui 各模块与 pixi.js 8.23.0 黄金数据比对的单元测试为 `tests/gl-ui-*.test.js`，数据位于 `tests/fixtures/gl-ui/`。真机 GPU 与移动端浏览器上的渲染：未验证。

[开发规范](development.md) · [1.14 式样](expansion/README.md) · [界面参考图](ui-references/v1.14/README.md)
