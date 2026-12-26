---
name: farm-canvas
description: 修改田地、工坊、仓库、研究、任务面板或画布布局时使用，按 `src/gl-ui` 开发界面画布，验证单画布与方向切换。
---

1. 先读式样书第 8 节及 `docs/verification.md`。界面放在 `src/view`，经营修改通过动作入口提交。
2. 控件画在界面画布上，由 `src/gl-ui` 绘制；大地图场景由 `src/harbor/` 的 Three.js 画布绘制。横竖屏均铺满视口并按可用宽高重排，功能页为底部抽屉。切换视口时保留当前页面、弹窗和输入。
3. 只有用户在当前任务中明确指示时，才按 [farm-ui-review](../farm-ui-review/SKILL.md) 渲染并逐张看图审查。未获指示时不询问，直接交付并注明画面「未验证」。
4. `npm run check`、编译与浏览器验证只在用户提到时执行，未提到时不执行也不询问；编译由项目经理执行。用户提到浏览器验证时，核对受影响的触控与键盘路径，记录实际尺寸及结果。

## 同类界面复用

按[同类界面复用](../../../docs/development.md#同类界面复用)追踪功能相近的现有入口。已有组件直接复用，尚未共用时先提取组件，让相关原入口和本次入口共用同一实现。交付时列出组件路径和各入口的调用位置。

## 用 gl-ui 开发界面

模块结构与每帧数据流见[程序架构](../../../docs/architecture.md#界面画布gl-ui)，渲染与纹理的性能规则见[性能规约](../../../docs/performance.md)。

### API 来源

- 界面代码只从 `src/gl-ui/index.ts` 导入。除本文「未实现」所列功能外，导出的类与函数和 pixi.js 8.23 同名 API 语义相同：`Container`、`Sprite`、`Graphics`、`GraphicsContext`、`GraphicsPath`、`FillGradient`、`Text`、`TextStyle`、`CanvasTextMetrics`、`Texture`、`TextureSource`、`CanvasSource`、`ImageSource`、`BufferImageSource`、`Assets`、`Rectangle`、`Point`、`Matrix`、`Application`、`Ticker`、`UPDATE_PRIORITY` 及 Federated 事件类。
- 需要 `index.ts` 未导出或本文「未实现」所列的能力时，先在 `src/gl-ui` 中实现并导出，再在界面代码中使用。
- 节点按 `children` 顺序绘制，后加入的在上层。整棵树只有舞台一个渲染组，对已挂在舞台下的节点设 `isRenderGroup = true` 或调用 `enableRenderGroup()` 会抛错。

### 命中

- 指针事件由 `EventSystem` 在界面画布上接收，`EventBoundary` 在节点树上做命中测试与捕获、冒泡。节点设 `eventMode = 'static'`（或 `'dynamic'`）后用 `on('pointertap' | 'pointerdown' | …)` 接收事件；纯展示节点设 `eventMode = 'none'`。
- 有 `hitArea` 时按 `hitArea.contains` 判定；没有时 `Graphics` 按几何判定，`Sprite` 与 `Text` 按包围盒判定。`interactiveChildren = false` 跳过子节点。
- 带遮罩的容器只在遮罩形状内命中。不可见或 `renderable = false` 的节点不命中。
- 命中使用最近一次渲染时刷新的 `worldTransform`。移动节点后要等下一次 `app.render()` 才按新位置命中，改动后标脏（`requestRender` 或现有脏标记）。

### 遮罩

- `container.mask = node` 一律是模板遮罩：遮罩节点的几何写入模板缓冲，用 `Sprite` 作遮罩时按其四边形裁切，不按贴图透明度。
- 遮罩节点不单独绘制，不计入包围盒测量；同一个遮罩节点可供多个容器使用。
- 遮罩节点自身或其祖先不可见时，被遮内容全部不显示。每个遮罩在被遮内容前后各断批一次。

### 文字

- `Text` 配 `TextStyle`。修改 `text`、`style`、`anchor` 或 `resolution` 后，读取 `width`／`height`／包围盒时同步重新度量；独立测量用 `CanvasTextMetrics.measureText(text, style)`，结果含 `lines`、`width`、`height`。
- 换行用 `wordWrap`、`wordWrapWidth`、`breakWords`，行为与 pixi.js 8.23 相同。`resolution` 不设置时跟随渲染器分辨率。
- 文字纹理在节点被收集绘制时生成，相同文本、样式与分辨率的节点共享一张纹理。
- `TextStyle` 的填充与描边只支持纯色；`dropShadow` 计入度量但不绘制；`tagStyles` 不解析标记；`filters` 不生效；`trim` 被忽略。

### 纹理加载与释放

- 图片用 `Assets.load(url)` 取得 `Texture`，同一地址只请求一次；`Assets.get(url)` 取已加载的纹理。淘汰用 `Assets.unload(url)`，它销毁纹理与纹理源并释放 GPU 副本；不对 Assets 纹理直接调用 `destroy()`。
- 用 2D 画布生成的图像放进 `CanvasSource`，绘制后调用 `source.update()`。字节缓冲放进 `BufferImageSource`，局部改动调用 `update(start, end)` 只上传纹素区间。
- 界面中跟随操作变化的三维预览放进 `SceneSource`（传入 three.js 的 `scene` 与 `camera`）。改变场景后调用 `source.invalidate()` 并标脏，界面渲染器在下一次渲染时绘制。
- `Texture.from` 只接受 `Texture`、`TextureSource`，或画布、图片、`ImageBitmap`、类型化数组等资源，不接受字符串地址，也没有全局纹理缓存。
- `ImageSource`（含 `Assets` 加载的图片）60 秒未绘制时自动释放 GPU 副本，下次绘制重新上传。`CanvasSource`、`BufferImageSource`、`SceneSource` 与文字纹理不自动释放，不再使用时调用 `destroy()`。

### 未实现

以下 pixi.js 功能在 gl-ui 中不存在，设置相应属性不产生效果，或调用时抛错：

- 场景：`filters`、`blendMode`、`zIndex`／`sortableChildren`、`cacheAsTexture`、剔除（culling）、render layers、`onRender`、嵌套渲染组、`Sprite` 的透明度遮罩。
- 纹理：`Texture.from(string)` 与全局纹理缓存、纹理旋转（groupD8）、`TextureMatrix`。
- 矢量：`texture()` 填充、`FillPattern`、`pixelLine` 描边、`svg()`、`save`／`restore` 与变换栈、`arcTo`、`arcToSvg`、`bezierCurveTo`、`regularPoly`、`roundPoly`、`roundShape`、`filletRect`、`chamferRect`、`star`、`clone()`、自定义着色器。
- 文字：`TextStyle` 渐变或图案填充、阴影绘制、`tagStyles` 标记、`filters`、`trim`、v7 样式选项换算；`Text` 的 `textureStyle`。
- 应用与资源：`AccessibilitySystem` 只保留名称，不生成 DOM 覆盖层；`extensions` 的注册调用被忽略；`Assets` 只按图片加载，没有 bundle、manifest 与其他解析器；渲染器只有 WebGL2，没有 WebGPU、Canvas 或 WebGL1 路径。
