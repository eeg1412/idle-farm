# 首次加载优化（集成显卡）

状态：已实装，项目经理已逐文件核对差异，最终 `npm run build` 退出码 0。未运行测试、类型检查、预览与性能剖析（用户未授权），实际加载耗时未验证。

## 用户要求

1. 集成显卡设备首次加载时没有背景图，只有 LOGO 和进度条，随后长时间卡住才进入。用户同意以下五项全部实装，并提出集成显卡从低画质起步。
2. 首次进入没有存档，背景图不得等待存档。

## 原因（源码核对，耗时未实测）

1. `openingScreen.setWorld` 在新庄园写入存档之后才调用，背景图此时才开始下载。
2. 地图模块与背景图同时开始，地图构建不等背景图显示。
3. 地图首帧在主线程同步链接首批着色器，随后 `Backdrop.prepareOutputs` 一次提交两种输出与全部隐藏网格的着色器。提交 7f7f6ded 增加了提交数量。
4. 进度条把整个地图计为一项。
5. 自动画质初始档只看指针类型、核心数与内存，不看显卡型号。

## 时间线

1. 打开页面 → 载入语言包与主程序 → 显示 LOGO 与进度条。
2. 读取存档。没有存档时在内存新建庄园；有存档时使用读到的庄园。随即选定背景图并开始下载，同时下载地图模块。离线结算与存档写入在此之后进行。
3. 背景图画出一帧 → 开始构建地图。背景图失败，或从请求地图起满 4 秒仍未显示时，直接开始构建。
4. 地图构建分片执行，进度条随步骤前进。
5. 首帧所需着色器分批提交，浏览器后台编译，期间每帧查询完成状态，界面照常绘制。全部完成或满 20 秒后绘制地图首帧。
6. 开屏按原规则淡出 → 新手开场或庄园。
7. 首帧之后，其余着色器（另一种输出、隐藏网格）每帧至多处理一个网格的新程序，前一批完成后才提交下一批。全部完成后画质检测才开始预热与采样。

## 补齐的环节

1. 旧存档玩家同样在离线结算之前选图。背景人物按存档中的性别选取。
2. 浏览器不支持后台编译查询时，每帧完成一个着色器，界面仍有机会刷新。
3. 加载途中切到后台：构建暂停，回到前台继续。
4. 加载途中丢失图形上下文：放弃等待，按原有恢复流程重建。
5. 重试加载：背景图已显示或已失败时不再等待。
6. 集成显卡从低档起步时允许逐档试升到高档，不达标退回上一档。
7. 显卡识别在共用渲染器创建时执行，直达房屋同样生效。

## 冻结接口

- `harborFactory(sharedHost?, options?: { onProgress?: (value: number) => void })`：`value` 为 0–1 的构建进度，单调不减。
- `harborInput.load(options: { ready: Promise<void>, onProgress: (value: number) => void })`：模块立即下载，`ready` 完成后才调用 `harborFactory(undefined, { onProgress })`。
- 地图挂载对象新增只读属性 `openingProgress`：0–1，首帧着色器的完成比例，首帧画出后为 1。
- 界面对象新增 `prepareOpening(world)`：选定背景图并开始下载图与地图模块，重复调用无效果。
- `identifyGpu(renderer)`：由 `graphics-detect.ts` 导出，`shared-renderer.ts` 构造时调用。

## 所有权

| 代理 | 目标 | 文件 |
| --- | --- | --- |
| L1 | 显卡识别与初始档 | `src/platform/graphics-detect.ts`、`src/harbor/shared-renderer.ts` |
| L2 | 选图时机、构建等待、进度条 | `src/main.ts`、`src/view/canvas-ui.ts`、`src/view/loading-screen.ts` |
| L3 | 地图分片与着色器分批 | `src/harbor/scene.ts`、`backdrop.ts`、`startup.ts`、`interface.ts`、`local-light-pass.ts`、`atmosphere.ts` |
| 项目经理 | 核对差异、文档、最终编译 | `docs/` |

## 必须保留

1. 玩法、数值、存档内容、各档画质数值、最终画面不变。
2. 开屏至少完整显示 1 秒、300 毫秒淡出、失败重试、存档问题入口不变。
3. 手机与独立显卡的初始档判定不变，手动画质不受影响。
4. `tests/harbor-startup.test.mjs` 所覆盖的分片、暂停与重试行为不变。

## 交付记录

1. L1、L2、L3 均已交回，所有权结束。新增 `src/harbor/program-warmup.ts`。
2. 项目经理修改 `scripts/capture-decoration-lights.mjs`：循环等待首个实际绘制的帧再截图。
3. 编译时工作区含另一任务未提交的道路与存档改动（`harbor-land.ts`、`harbor-parks.ts`、`world.ts`、`world-save.ts`、`coast.ts`、`forest.ts`、`inspection-paths.ts`、`inspection-town.ts`、`parking-drive.ts`、`production-roads.ts`、`traffic-network.ts`），不属于本任务。
4. 旁证：2026-12-23 的 Node 启动测试测得接入 WebGL 前的场景构造合计 81.86 毫秒，不含着色器编译。集成显卡设备上的实际阻塞来源未测量。

## 未覆盖

1. 直达房屋时室内首帧的着色器编译方式不变。
2. 阴影深度材质、工作灯阴影图集与天空光照贴图的着色器仍在首次使用时编译。
3. 延后队列完成前出现的新材质变体仍会同步编译。
4. 显卡名不在识别清单内的集成显卡按原规则起步，例如 Firefox 归并后的 AMD 通用名。
