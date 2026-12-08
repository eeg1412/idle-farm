# 横竖屏响应式布局任务卡（RL）

## 需求

用户原话：「当前项目只支持竖屏设备，我想作成响应式。你帮我改成响应式，如果需要重新画图请整理成一份详细清单，我会让绘制AI进行绘制。」

PM 解释：取消「横屏以 390:844 竖屏游戏区居中、两侧留黑」，任何朝向与窗口尺寸下画布铺满视口；平板与桌面按视口放大界面；大地图与加载页在横屏下使用现有素材完成画面，专用横屏素材另列[重绘清单](2026-12-08-responsive-art-list.md)，交付后另开接入任务。

## 冻结设定

1. 布局对象（`src/platform/layout.js` → `src/main.js` → `view.resize`）：
   `{ x: 0, y: 0, width, height, scale, inset }`。`width`、`height` 为整块画布 CSS 像素；`inset` 为 CSS 像素安全区；`scale` 为界面缩放：
   `scale = clamp(min(安全区可用宽 ÷ 480, 安全区可用高 ÷ 900), 1, 2)`。
   竖屏手机（宽 ≤ 480 或高 ≤ 900）缩放为 1，与现行一致。不再有黑边与非交互区。
2. 逻辑画面：`frame = width ÷ scale × height ÷ scale`，逻辑安全区 = `inset ÷ scale`。`canvas-ui.js` 内凡以逻辑坐标使用安全区处，统一使用逻辑安全区。加载页继续接收 CSS 像素的布局对象。
3. 功能页：沿用「逻辑宽 > 550 时内容列 520 居中」；页面纸色背景铺满整个画面。`warehouse-sale`、`facility-upgrade` 等全宽弹窗在逻辑宽 > 550 时限制在内容列两侧各外扩 6 以内，不再横贯整屏。
4. 大地图：逻辑宽 ≤ 逻辑高时地图宽 = 逻辑宽（现行）。逻辑宽 > 逻辑高时，地图宽 `mapWidth = min(逻辑宽, max(390, round(逻辑高 × 0.75)))`，水平居中；左右剩余区域显示「侧景」：取地图同一滚动位置的背景条带左右边缘，水平镜像后贴在两侧（与地图接缝连续），覆盖半透明暗层（alpha 0.35），随地图同步纵向滚动；侧景不可交互、不挂建筑、角色、天气与灯光层，昼夜按地图当前日光系数同步加深。首页 HUD（金币、胶囊、菜单、开发按钮）锚定在地图列内。
5. 方向或尺寸变化：只更新布局，保留当前页面、弹窗、输入值、滚动与经营状态；大地图宽度变化时按「滚动量 ÷ 地图总高」的比例换算滚动位置。
6. 加载页：逻辑宽 ≥ 逻辑高时，按现有 1024×1536 场景图「适应高度」放在居中的竖向列中，LOGO、进度条、重试与问题按钮在该列内按现行竖屏规则排版；列外两侧以同一场景图覆盖铺满（cover）并叠 55% 黑色暗层。竖屏规则不变。专用横屏加载图交付后另开接入任务。
7. PWA manifest 未设置 `orientation`，保持不设。

## 任务分派

| 任务 | 代理 | 目标 | 可编辑文件 | 上下文 |
|---|---|---|---|---|
| RL-1 | rl_core | 冻结设定 1–5 | `src/platform/layout.js`、`src/main.js`（仅 `resize`）、`src/view/canvas-ui.js`、`src/view/estate-map.js`、新建 `src/view/estate-side-scenery.js`、`src/view/onboarding-overlay.js`、`src/view/navigation.js`、`src/view/estate-editor.js` | 新建（无关旧任务） |
| RL-2 | rl_loading | 冻结设定 6 | `src/view/loading-layout.js`、`src/view/loading-screen.js` | 新建 |
| RL-3 | rl_docs | 长期文档改为响应式设定 | `AGENTS.md`（仅竖屏条）、`docs/game-design.md`（§平台适配相关段与验收 A16）、`docs/verification.md`、`docs/architecture.md`（layout.js 行）、`docs/ui.md` 与 `docs/ui/` 下描述横屏黑边的段落 | 新建 |
| RL-ART | PM | 重绘清单 | `docs/tasks/2026-12-08-responsive-art-list.md` | — |

## 补齐的环节

- 安全区单位随缩放换算；滚轮步长按 `layout.scale` 已有换算保留。
- 横屏矮屏（逻辑高约 360–430）下弹窗最小高度、引导立绘与气泡、导航菜单网格不得溢出可视区。
- 引导聚光圈与任务指引箭头随地图列水平偏移。
- 侧景与地图共用纹理，不新增纹理加载；侧景只在横屏地图列窄于画面时挂载。

## 执行权限

用户未授权测试、冒烟、预览、试编译、语法或运行时检查。子代理不运行任何验证。全部成果交齐后由 PM 执行最终 `npm run build`。不提交、不推送。
