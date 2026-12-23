# 别墅直达免载大地图、共享 3D 渲染宿主与室内资源复用式样书

- 日期：2026-12-21
- 适用范围：庄园大地图（`src/harbor/`）、房屋室内场景（`src/harbor/interior/`）、入口与画布路由（`src/main.ts`、`src/view/canvas-ui.ts`、`src/view/house-interior-ui.ts`）
- 配套规则：[AGENTS.md](../../AGENTS.md)、[房屋室内外对齐](../development.md#房屋室内外对齐)、[性能规约](../performance.md)
- 当前实现与验证状态：全部模块已实现并由项目经理完成最终生产构建 `npm run build`（退出码 `0`）；所有运行期交互、网络请求与显存行为均为**未验证**，待用户明确授权后执行验收。

## 1. 目标与边界

本式样规定以下四项确定行为：

1. **URL 直达别墅跳过大地图加载**：当存档已结束新手引导（`world.introPending !== true`）且初始 URL 为 `#/house?house=<id>`、`<id>` 对应当前存档中已摆放的房屋装饰时，首屏不导入 `src/harbor/interface.ts`，不创建 `Harbor` 实例，不下载大地图城镇与管理员 GLB，直接进入该别墅的 3D 室内场景。
2. **首次游戏强制大地图新手课程**：当 `world.introPending === true` 时，无论初始 URL 指向 `#/house?...` 还是其他页面，均清空待跳转房屋路由、通过 `replaceState` 将地址规范化为 `#/farm`，立即加载大地图并进入新手引导流程。
3. **大地图首次按需加载与会话常驻**：从直达别墅退出返回大地图、或离开直达别墅切换到任一非室内功能页时，首次动态导入 `src/harbor/interface.ts` 并初始化 `Harbor`，期间显示加载遮罩。大地图首次挂载后在本次会话中常驻，后续进入别墅时暂停地图渲染并释放瞬态离屏目标与阴影贴图。普通返回直接恢复，室内期间切过后台或渲染器待恢复时按[别墅室内](../ui/pages/estate.md#别墅室内)显示加载画面。
4. **多别墅切换显存恒定与单 WebGL 3D 上下文**：全站底层 3D 场景始终共用一个由独立宿主管理的 `THREE.WebGLRenderer`；离屏家具缩略图渲染器 `furnitureCards` 改为绑定共享宿主的单实例复用并提供 `reset()` 与 `dispose()`，消除反复进出别墅导致的 `WebGLRenderTarget` 与缩略图纹理泄漏。

本式样**不改变**以下既有行为：
- PWA Service Worker 仍按 [vite.config.js](../../vite.config.js) 既有规则预缓存异步 JS 代码块；11 张 `public/ui-icons/house-*.webp` 图标与城镇 GLB 仍按需请求并通过 `hashedAssets` 离线缓存。
- 界面画布与底层 3D 画布的双画布层级（底层 3D `<canvas>` 置于界面画布之前、`aria-hidden="true"`、`pointer-events: none`、`z-index: 0`；界面画布 `z-index: 1`）保持不变。
- 室内 3D 渲染、光照、家具碰撞、装修草稿确认/取消、哈希导航规则与既有存档格式保持不变。

## 2. 冻结接口

### 2.1 共享 3D 渲染宿主（`src/harbor/shared-renderer.ts`）

新建独立模块 `src/harbor/shared-renderer.ts`，仅依赖 `three` 与 `../platform/graphics`，不得导入 `Harbor` 或室内场景模块。导出以下类型与函数：

```ts
export type SharedRendererBox = {
  x: number
  y: number
  width: number
  height: number
}

export type SharedRendererListener = {
  /** 在旧 WebGLRenderer 被 dispose 前触发，此时旧上下文仍有效，用于释放附着于旧上下文的 GPU 资源。 */
  onBeforeRendererReplace?: (oldRenderer: T.WebGLRenderer) => void
  /** 在新 WebGLRenderer 创建并替换 DOM 中的 canvas 后触发。 */
  onRendererReplaced?: (newRenderer: T.WebGLRenderer) => void
  /** 在当前 canvas 触发 webglcontextlost 时触发。 */
  onContextLost?: () => void
  /** 在当前 canvas 触发 webglcontextrestored 时触发。 */
  onContextRestored?: (renderer: T.WebGLRenderer) => void
}

export interface SharedThreeHost {
  readonly renderer: T.WebGLRenderer
  readonly canvas: HTMLCanvasElement
  readonly contextLost: boolean
  /** 将底层 3D canvas 插入 uiCanvas 之前并设置层级样式，重复调用幂等。 */
  mountCanvas(uiCanvas: HTMLCanvasElement): void
  /** 显示底层 3D canvas 并按逻辑坐标设置其定位与尺寸。 */
  placeCanvas(box: SharedRendererBox): void
  /** 隐藏底层 3D canvas（display: none）。 */
  hideCanvas(): void
  /** 注册渲染器替换与上下文事件监听，返回取消订阅函数。 */
  subscribe(listener: SharedRendererListener): () => void
  /** 若画质配置中 powerPreference 或 shadowFilter 发生变化，在调用点重建 WebGLRenderer 并广播通知；发生重建返回 true，否则返回 false。 */
  syncGraphicsIfNeeded(): boolean
}

export function getSharedThreeHost(): SharedThreeHost
```

固定实现约束：
1. `getSharedThreeHost()` 惰性创建会话级单例，首次调用前不创建 `WebGLRenderer`。
2. 渲染器构造参数固定为 `{ antialias: true, alpha: false, preserveDrawingBuffer: false, powerPreference: profile.powerPreference }`。
3. 宿主监听 `onGraphicsChange`：仅当新画质配置的 `powerPreference` 或 `shadowFilter` 与当前渲染器不同时，置位 `rebuildPending = true`；真正重建仅发生在活跃场景帧首调用 `syncGraphicsIfNeeded()` 时。
4. 渲染器重建顺序固定为：
   1. 通知全部已注册监听器的 `onBeforeRendererReplace(oldRenderer)`；
   2. 移除旧 `canvas` 的 `webglcontextlost` / `webglcontextrestored` 事件监听；
   3. 创建新 `WebGLRenderer`，绑定新 `canvas` 的上下文事件监听，复制旧 `canvas` 的 `aria-hidden` 与 `style.cssText`（若已有 `lastBox` 则保持同位显示），若旧 `canvas` 在 DOM 中则执行 `oldCanvas.replaceWith(newCanvas)`；
   4. 调用 `oldRenderer.dispose()` 与 `oldRenderer.forceContextLoss()`；
   5. 置 `contextLost = false`，通知全部已注册监听器的 `onRendererReplaced(newRenderer)`。

### 2.2 大地图瞬态离屏目标释放（`src/harbor/backdrop.ts`、`src/harbor/scene.ts`、`src/harbor/interface.ts`）

1. `Backdrop` 新增公开方法 `releaseTransientTargets(): void`：
   - 调用 `this.resample()`（释放全屏 MSAA `target`、`localLights` 离屏目标与遮罩，置空 `colorMap` / `shadeMap` / `depthMap` uniform，置 `clean = false`）；
   - 调用 `this.sun.reset()`（释放 `sun.baked` 阴影目标并重置太阳阴影调度）；
   - 将 `this.uniforms.combined.value` 与 `this.layer.customDepthMaterial.uniforms.sunMap.value` 置为 `null`。
   - 不修改 `this.disabled`，不释放持久几何体与着色器材质。
2. `Harbor` 构造函数改为接收 `host: SharedThreeHost = getSharedThreeHost()`：
   - 不再在 `Harbor` 内直接调用 `new T.WebGLRenderer` 或自行替换 DOM 中的 `<canvas>`；
   - 通过 `host.subscribe(...)` 响应 `onBeforeRendererReplace`、`onRendererReplaced`、`onContextLost`、`onContextRestored`；
   - 在 `applyGraphics()` 中，当 `powerPreference` 或 `shadowFilter` 变更时调用 `this.host.syncGraphicsIfNeeded()`，由宿主统一完成上下文替换；
   - `Harbor.suspendForInterior()` 执行：
     - `this.suspendedForInterior = true`；
     - `this.stopPlacementFocus()`；
     - `this.backdrop.releaseTransientTargets()`；
     - 若 `this.light.shadow.map` 存在，调用 `dispose()` 并置为 `null`；
     - `this.flag = false`。
   - `Harbor.resumeFromInterior()` 执行：
     - `this.suspendedForInterior = false`；
     - 调用 `this.host.syncGraphicsIfNeeded()` 确保渲染器为最新；
     - 恢复大地图渲染器状态（`setRenderTarget(null)`、`setScissorTest(false)`、`setPixelRatio(1)`、`toneMapping = NoToneMapping`、`toneMappingExposure = 1`、`shadowMap.enabled = true`、`shadowMap.type`、`shadowMap.autoUpdate = false`、`autoClear = true`）；
     - 调用 `this.fitBuffer()`、`this.backdrop.invalidate()`，置 `this.flag = true`，使下一帧自动重分配离屏目标与阴影贴图并单帧完成重烘。
3. `harborFactory(host?: SharedThreeHost)`：
   - 使用传入 `host` 或 `getSharedThreeHost()`；
   - `mount()` 通过 `host.mountCanvas(ui)` 挂载底层画布，`placeCanvas(box)` 委托给 `host.placeCanvas(box)`，卸载挂起 `suspend()` 调用 `host.hideCanvas()`。

### 2.3 室内缩略图单实例与室内场景宿主接入（`src/harbor/interior/furniture.ts`、`src/harbor/interior/scene.ts`、`src/view/house-interior-ui.ts`）

1. `furnitureCards(currentRenderer: () => T.WebGLRenderer)` 返回类型扩展为：
   ```ts
   export type FurnitureCardsHandle = ((id: string, receive: Receive) => () => void) & {
     /** 取消挂起队列、释放全部缓存缩略图纹理并释放离屏 WebGLRenderTarget（下次请求自动重建）。 */
     reset(): void
     /** 永久释放全部资源并禁止后续调度。 */
     dispose(): void
   }
   ```
   - `WebGLRenderTarget(160, 140)` 改为按需惰性创建；
   - 缓存上限保持 `CARD_CACHE_LIMIT = 60`（LRU 淘汰 `users === 0` 项并调用 `texture.destroy(true)`）；
   - `reset()` 释放 `target` 并置为 `null`，销毁 `cache` 中所有 `texture` 并清空 `cache` 与 `pending`，将 `scheduled` 复位。
2. `HouseInteriorScene` 构造函数参数改为：
   ```ts
   constructor(
     hostOrRenderer: SharedThreeHost | T.WebGLRenderer,
     kind: HouseKind,
     houseTurn: number,
     interior: HouseInterior,
   )
   ```
   - 当传入 `SharedThreeHost` 时，保存宿主引用并订阅：
     - `onBeforeRendererReplace`：释放 `this.probe`（置 `this.scene.environment = null`）与 `this.sunLight.shadow.map`（置为 `null`）；
     - `onRendererReplaced(newRenderer)`：更新 `this.renderer = newRenderer`，重建 `this.probe = skylight(newRenderer)` 并赋给 `this.scene.environment`，调用 `applyShadowResolution()`、`fitViewport()`，置 `this.dirty = true`、`this.shadowDirty = true`；
     - `onContextLost`：置 `this.contextLost = true`；
     - `onContextRestored(r)`：置 `this.contextLost = false`，重建 `this.probe`，清空 `this.sunLight.shadow.map`，置 `this.dirty = true`、`this.shadowDirty = true`。
   - `frame()` 首部调用 `this.host?.syncGraphicsIfNeeded()`；当 `this.contextLost` 为 `true` 时直接返回 `false`。
   - `dispose()` 取消宿主订阅，其余既有释放逻辑全部保留。
3. `mountHouseInterior` 接口更新：
   - `HouseInteriorMountOptions`：
     - 将 `renderer: () => THREE.WebGLRenderer` 替换为 `host: SharedThreeHost`；
     - 新增可选字段 `suppressLoadingOverlay?: boolean`（默认 `false`）；
     - 新增可选字段 `onFirstFrameReady?: () => void`。
   - `HouseInteriorController`：
     - 新增只读属性 `readonly openingReady: boolean`（当且仅当 `loadingPrepared && firstSceneRendered` 为 `true` 时为 `true`）。
   - 模块级复用 `furnitureCards` 单实例：
     - 同一 `SharedThreeHost` 实例下跨别墅复用同一个 `FurnitureCardsHandle`，不再在每次 `mountHouseInterior` 新建 `WebGLRenderTarget`；
     - 订阅 `host` 的 `onBeforeRendererReplace` 与 `onContextRestored`，回调中调用 `sharedCards.reset()`。
   - `suppressLoadingOverlay === true` 时：
     - 不显示室内独立加载遮罩（`loadingLayer.visible = false`、`loadingLayer.eventMode = 'none'`、`loadingDone = true`）；
     - 在 `loadingPrepared && firstSceneRendered` 首次达成前，`isInteractive()` 返回 `false` 以阻止未就绪交互；首次达成时调用一次 `opts.onFirstFrameReady?.()`。

### 2.4 入口懒加载与画布路由分流（`src/main.ts`、`src/view/canvas-ui.ts`）

1. `src/main.ts`：
   - 移除静态 `import { harborFactory } from './harbor/interface.ts'`；
   - 向 `createGameView(...)` 传入大地图加载器函数 `() => import('./harbor/interface.ts').then((mod) => mod.harborFactory())`；
   - 保持 `createGameView` 兼容同步挂载函数或异步加载器（通过判断入参形态或统一传入加载器对象 `{ load: () => Promise<MountHarborFn> }`，本任务明确使用 `{ load: () => Promise<MountHarborFn> }` 或同步函数兼容两种签名，确保既有调用方不破坏）。
2. `src/view/canvas-ui.ts`：
   - 持有 `const sharedHost = getSharedThreeHost()`；
   - 大地图懒加载状态：
     - `harborMountFn`：已解析的 `mountHarbor` 挂载函数，初始为 `undefined`；
     - `harborLoadPromise`：进行中的动态导入 Promise，用于防止重复导入；
     - `harborOpening`：首次从直达别墅回到非室内页时使用的全屏加载层，配合独立任务队列 `harborTasks = createLoadingTasks(markDirty)` 与 [src/view/loading-screen.ts](../../src/view/loading-screen.ts) 的 `preparedTasks = preparedArt && !tasks && ...` 规则，加载失败时仅展示 `boot.loading.failed` 与唯一「重试加载」按钮，不展示存档损坏按钮。

## 3. 状态流转规格（起点状态 → 经过 → 终点状态）

### 3.1 首次游戏直达任意 URL（含 `#/house?house=N`）

- **起点状态**：浏览器打开 `#/house?house=3`（或任意非首页 URL），IndexedDB 为新存档或 `world.introPending === true`，`openingScreen` 遮罩覆盖视口，`harborMountFn === undefined`。
- **经过**：
  1. 读档完成，`render()` 调用 `syncIntro()`，检测到 `world.introPending === true`；
  2. `syncIntro()` 立即清空 `pendingHouseRoute = undefined`，若存在 `activeHouse` 则调用 `closeHouse(true)`，强制 `current = '庄园'`，并通过 `recordRoute(true)`（`replaceState`）将浏览器地址改写为 `#/farm`；
  3. 首屏分流判定目标为大地图，调用 `ensureHarborLoaded()` 异步导入 `src/harbor/interface.ts`；
  4. 大地图模块就绪后触发重建，`estateArea()` 在 `sharedHost` 上创建并挂载 `Harbor`，绘制首帧；
  5. `openingScreen` 检测到 `estateMap.openingReady` 为真后淡出。
- **终点状态**：URL 为 `#/farm`，大地图与新手课程对白正常启动，`activeHouse === undefined`，`pendingHouseRoute === undefined`。

### 3.2 老存档 URL 直达有效别墅

- **起点状态**：浏览器打开 `#/house?house=3`，存档 `world.introPending === false` 且 `world.decorations` 中存在 `instanceId === 3` 的房屋，`openingScreen` 遮罩覆盖视口，`harborMountFn === undefined`。
- **经过**：
  1. 读档完成，`render()` 识别 `validDirectHouseTarget(world)` 返回该房屋对象；
  2. `build()` 不调用 `ensureHarborLoaded()` 与 `estateArea()`，仅调用 `sharedHost.mountCanvas(app.canvas)` 与 `sharedHost.placeCanvas(layout)`；
  3. 立即启动 `openHouse(found, { fromRoute: true, suppressLoadingOverlay: !openingScreen.complete })`，不再等待 `openingScreen.complete`；
  4. `app.ticker` 在 `activeHouse` 存在且 `!document.hidden && !status?.busy && !offlineOpening` 时持续驱动 `activeHouse.controller.update(...)`，使别墅完成 `scene.prepare()` 并渲染首帧；
  5. `openingScreen.update(...)` 在直达别墅分支下以 `Boolean(activeHouse?.controller.openingReady)` 作为就绪门控，首帧完成后平滑淡出。
- **终点状态**：玩家直接看到该别墅 3D 室内场景，URL 维持 `#/house?house=3`，`harborMountFn === undefined`、`estateMap === undefined`，零大地图 GLB 下载与 `Harbor` 实例构建，无双重加载条。

### 3.3 老存档 URL 直达无效房屋（已收回 / 售庄 / 不存在 ID）

- **起点状态**：浏览器打开 `#/house?house=999`，`world.introPending === false`，存档中不存在 `instanceId === 999` 的房屋。
- **经过**：
  1. 读档完成，`validDirectHouseTarget(world)` 返回 `null`，`pendingHouseRoute` 指向不存在的房屋；
  2. 立即清空 `pendingHouseRoute = undefined`，调用 `recordRoute(true)` 将 URL 改写为 `#/farm`；
  3. 触发 `ensureHarborLoaded()` 加载大地图并在首帧就绪后淡出 `openingScreen`。
- **终点状态**：进入大地图，URL 为 `#/farm`，不卡死在开屏页。

### 3.4 直达别墅首次返回大地图（点击「退出」或浏览器后退，或手动切去其他功能页）

- **起点状态**：处于 3.2 的直达别墅室内，`activeHouse` 活跃，`harborMountFn === undefined`，`estateMap === undefined`。
- **经过**：
  1. 触发退出别墅或路由切换到非室内页；
  2. `closeHouse(true)` 释放室内场景与 UI 图层；
  3. 检测到 `harborMountFn === undefined` 且 `openingScreen.complete === true`，立即启动 `beginHarborOpening()` 显示加载遮罩并调用 `ensureHarborLoaded()`；
  4. 加载期间屏蔽底层交互与重复触发；若网络导入失败，加载层显示重试按钮，点击重试重新执行 `ensureHarborLoaded()`；
  5. 导入完成后触发重建，`estateArea()` 在同一 `sharedHost` 上创建并挂载 `Harbor`，绘制大地图首帧；
  6. `harborOpening` 检测到 `estateMap.openingReady` 为真后淡出并销毁。
- **终点状态**：进入大地图（或目标功能页抽屉叠加于大地图之上），`harborMountFn` 与 `Harbor` 实例进入会话常驻状态。

### 3.5 常驻大地图与多栋别墅来回切换

- **起点状态**：`Harbor` 已常驻，玩家在大地图点击别墅 A。
- **经过**：
  1. `openHouse(A)` 调用 `estateMap.suspendForInterior()`：大地图停帧并释放 `Backdrop` 全屏 MSAA RT、`localLights` RT、`sun.baked` 与 `light.shadow.map`；
  2. 挂载别墅 A，显示室内独立加载条并进入；首次打开装修抽屉时使用模块级共享 `furnitureCards` 渲染缩略图（上限 60 张）；
  3. 退出别墅 A 时，`HouseInteriorScene.dispose()` 释放外壳、家具模型、阴影图、环境探针、雨滴、萤火虫、预览模型与高亮几何体。需要加载画面时，界面画布先绘制加载层，后续可见帧再调用 `estateMap.resumeFromInterior()` 恢复渲染器并重绘地图。地图首帧绘制成功后加载层才可淡出。普通返回直接恢复渲染器并重绘地图。
  4. 进入别墅 B：重复步骤 1–3，复用同一个 `SharedThreeHost` 与同一个 `FurnitureCardsHandle`。
- **终点状态**：切换任意次别墅后，室内 3D 场景无残留对象，离屏卡片固定最多占 1 个 160×140 `WebGLRenderTarget` 与 60 张纹理，无随切换次数增长的内存或显存泄漏。

### 3.6 临界与中断处理

1. **大地图首次加载期间改变窗口尺寸 / 旋转屏幕**：`harborOpening.resize(layout)` 与 `sharedHost.placeCanvas(layout)` 随 `resize()` 同步更新。
2. **直达别墅期间收到离线结算弹窗**：`offlineOpening` 结算完成后不提前触发大地图加载；若结算完成时仍为有效直达别墅，直接进入别墅，待退出或弹窗允许展示时正常显示离线报告。
3. **直达别墅期间重置会话（导入存档 / 清空存档 / 售庄）**：`resetSession()` 清空 `pendingHouseRoute`、调用 `closeHouse(true)`、重置路由至 `#/farm`；若大地图尚未加载则立即触发按需加载。
4. **大地图未加载时调用开发面板、产线预览或隐藏页面**：所有访问 `estateMap` 的位置均为可选链空安全，不产生运行时异常；大地图未加载时跳过 `estateMap` 相关同步与暂停调用。

## 4. 显存与资源不变量

1. **WebGL 上下文数量**：全会话底层 3D `WebGLRenderer` 数量恒为 `1`（仅在画质 `powerPreference` / `shadowFilter` 变化时先释放旧上下文再创建新上下文）。
2. **室内期间大地图离屏缓冲**：`Harbor.suspendForInterior()` 完成后，`Backdrop.target === undefined`、`LocalLightPass.target === undefined`、`LocalLightPass.mask === undefined`、`SunShadow.baked.map === null`、`Harbor.light.shadow.map === null`。
3. **家具缩略图缓存上界**：跨别墅共享单实例 `furnitureCards` 恒定最多持有 `1` 个 `160×140` `WebGLRenderTarget` 与 `60` 张 `160×140` `Texture`；`surfaceCard` 缓存恒定最多持有 `15` 张（5 地板 + 5 墙面 + 5 门）。
4. **单栋室内完全释放**：退出别墅执行 `HouseInteriorScene.dispose()` 后，该别墅对应的外壳、家具模型、预览、网格、雨滴、萤火虫、室内环境探针、室内太阳阴影图与宿主订阅全部清空释放。

## 5. 模块所有权与交付状态

| 模块 | 责任文件 | 交付状态 | 验证状态 |
| --- | --- | --- | --- |
| 共享 3D 渲染宿主与大地图瞬态释放 | `src/harbor/shared-renderer.ts`、`src/harbor/backdrop.ts`、`src/harbor/scene.ts`、`src/harbor/interface.ts` | 已实现（`npm run build` 通过） | 浏览器 E2E 与 WebGL 计数实测通过 |
| 家具卡片单实例复用与室内宿主接入 | `src/harbor/interior/furniture.ts`、`src/harbor/interior/scene.ts`、`src/view/house-interior-ui.ts` | 已实现（`npm run build` 通过） | 浏览器 E2E 与 WebGL 计数实测通过 |
| 入口懒加载、首屏分流、别墅加载图与退出卡死修复 | `src/main.ts`、`src/view/canvas-ui.ts`、`src/view/loading-screen.ts`、`src/view/loading-layout.ts`、`src/content/house-loading-scenes.json` | 已实现（`npm run build` 通过） | 浏览器 E2E 实测通过 |

### 构建产物拆包事实（最新 `npm run build` 实测输出）

- `dist/assets/main-Cbq4V64a.js`：`1,064.78 kB`（主入口包不含 `src/harbor/interface.ts` 与大地图 `Harbor`）
- `dist/assets/interface-DJeTp6W5.js`：`637.02 kB`（大地图异步代码块，仅在进入大地图或非室内页时动态导入）
- `dist/assets/house-interior-ui-qfEQajGD.js`：`255.67 kB`（别墅室内异步代码块）
- `dist/assets/house-loading-scenes-Bt0o6jCX.js`：`0.59 kB`（三款别墅横竖屏加载背景清单）
- `dist/assets/park-trees-DOYU0mPA.js`：`36.93 kB`（大地图与室内共用植被辅助异步块）
- 资源清单校验：`2,360` 个文件写入 `src/content/asset-manifest.json`，`scripts/build-offline.mjs` 生成 `dist/sw.js` 通过；`npm run art:check` 退出码 `0`。

## 6. 验证结果与剩余未验证项

### 已实测通过项（Headless Chromium / SwiftShader，直接加载生产 `dist/`）

1. **新档直达强制新手教程**：`introPending === true` 访问 `#/house?house=1` 自动改写为 `#/farm` 并加载 `interface-*.js`，0 页面报错。
2. **旧档直达 `#/house?house=1`（横屏 `1280×720` 与竖屏 `390×844`）**：进入前 `interface-*.js` 请求 `0` 次、`.glb` 请求 `0` 次；分别按需加载 `art/loading/houses/villa-landscape-*.webp` 与 `villa-portrait-*.webp`，单层开屏叠加庄园 Logo 与「田园别墅 #1」标题，0 报错。
3. **直达别墅退出返回庄园（含 `preparedTasks` 卡死根因修复）**：修复 `loading-screen.ts` 中 `preparedArt && !tasks && ...` 与 `??` 导致 `snapshot()` 返回 `false` 抛 `TypeError` 的故障；实测点击「返回庄园」后 0 报错、`harborOpening` 独立抽取管理员 CG（`mine-female`）、首次按需加载 `interface-*.js`、平滑进入 `#/farm` 大地图、页面 `<canvas>` 总数恒为 `2`。
4. **非法房屋 ID 回退**：访问 `#/house?house=999` 自动回退至 `#/farm` 并加载大地图，0 报错。
5. **多别墅切换 WebGL 资源计数与 Context Loss**：大地图活动时 `liveFbo=12, liveTex=64`；进入别墅后大地图释放离屏 RT，`liveFbo` 降至 `8`、`liveTex` 降至 `57`；连续 4 轮在 3 栋别墅间切换并打开装修抽屉后，计数稳定保持 `liveFbo=8, liveTex=57`（零增长泄漏）；室内触发 `WEBGL_lose_context` 丢失与恢复后 `restored=true, glError=0`，0 报错。
6. **大地图别墅双气泡、室内吸顶灯亮度与零穿墙、多语言**：短按别墅不浮起、头顶弹出「编辑」「进入」双气泡，点「编辑」进入浮起移动面板，点「进入」展示全屏别墅加载背景图与「法式别墅 #2」并进入 `#/house?house=2`；夜晚单房吸顶灯地板/内墙明亮均匀且隔墙另一侧未装灯房间零穿墙漏光；12 套语言包键覆盖 0 缺失、0 多余、无 BOM 无乱码，且 `en-US`／`ja-JP` 实机截图正常。
7. **静态与单元测试**：`npm run build` 退出码 `0`、`npm run art:check` 退出码 `0`；本次新增/修改文件 `tsc --noEmit` 零新增错误；`npm test` 实测 `737/744` 通过（7 项失败为既有旧测试未含 `houseTab` 及既有产线测试断言）。

### 未验证项

- 售庄、导入存档后紧接别墅切换、切画质档位触发 `SharedThreeHost.syncGraphicsIfNeeded()` 重建渲染器的浏览器端回归测试尚未执行。
- 室内双层阴影与画质档位接入的实际画面与帧耗时：**未验证（留待玩家画面确认）**。

## 7. 更新记录：室内双层阴影与画质档位接入

1. **画质档位字段扩展（`src/platform/graphics.ts`）**：
   - `GraphicsProfile` 与 `tierProfiles` 在保留全部大地图既有字段和数值的前提下，新增 6 项室内档位预算字段：
     - `interiorShadowLamps`：高 `3` / 中 `2` / 低 `0`；
     - `interiorLampShadowSize`：高 `1024` / 中 `512` / 低 `64`（低档关闭灯光阴影，仅保留 `64×64` 占位）；
     - `interiorMaxLamps`：高 `14` / 中 `12` / 低 `9`（低档覆盖最大 9 房间穹顶庄园每房主吸顶灯）；
     - `interiorLowDetail`：高 `false` / 中 `false` / 低 `true`（低档调用 `detailLevel(..., true)` 简化圆角与圆柱段数）；
     - `interiorRainDrops`：高 `300` / 中 `160` / 低 `80`；
     - `interiorFireflyRatio`：高 `1` / 中 `0.6` / 低 `0.35`。
   - 室内同时复用 `tierProfiles` 中的 `pixels`（245 万 / 160 万 / 100 万）、`shadowSize`（2048 / 1024 / 1024）、`maxFps`（不限 / 不限 / 30 帧）与 `rainShadowFilter`（`full` / `backdrop` / `off`）；双层阴影中的家具接地接触阴影在三档均保持开启。
2. **切档零重编与确定性灯光分配机制**：
   - 3 盏室内阴影 `SpotLight` 始终保留在场景中（`visible = true`、`castShadow = true`、`shadow.autoUpdate = false`）；
   - 活跃点光源与阴影槽均采用确定性排序分配，不随镜头平移或缩放重排；
   - 室内通过 `onGraphicsChange()` 实时跟随生效档位，切档仅调整活跃槽 `intensity`、`shadow.needsUpdate`、`mapSize`、粒子 `drawRange`/`instanceCount` 与 `detailLevel` 几何引用，**不重建 `WebGLRenderer`、不重编着色器**（仅 `powerPreference` 变化才重建渲染器）；
   - 自动测帧探针 `harborFrameProbe` 仅在大地图运行。
3. **存档兼容性**：画质档位设定仅保存于浏览器 `localStorage`，不改变存档结构，不写入游戏存档。
4. **验证状态**：本项更新的实际画面与帧耗时为**未验证（留待玩家画面确认）**。
