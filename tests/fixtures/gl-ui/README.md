# gl-ui 黄金数据

本目录保存 pixi.js 一侧的固定输出，供 gl-ui 测试逐值比较。

- 数据来源：pixi.js 8.23.0。`core.json` 的 `EventEmitter matches eventemitter3` 一项来自 eventemitter3 5.0.4（pixi.js 8.23.0 的依赖）。
- 生成日期：2026-12-16（`render.json` 同日在删除 pixi.js 前补录）。
- 生成方式：原差分测试（pixi.js 与 gl-ui 同跑、原断言全部通过）运行时记录 pixi.js 一侧的值。生成脚本依赖 pixi.js，不在仓库内。
- **pixi.js 删除后无法再生成。任何修改都必须经过评审**，并在评审记录中写明修改的测试名、键名与理由。

## 文件

| 文件 | 使用者 | 内容 |
| --- | --- | --- |
| `core.json` | `tests/gl-ui-core.test.js` | 矩阵、点、矩形、变换、包围盒、遮罩、子节点事件、销毁、渲染组、收集顺序、纹理几何、EventEmitter |
| `graphics.json` | `tests/gl-ui-graphics.test.js` | 每个绘制场景的批次、索引、顶点、uv、包围盒与命中网格；渐变、颜色换算、批次元素、共享上下文 |
| `text.json` | `tests/gl-ui-text.test.js` | 文字度量、换行、度量调用序列、TextStyle、Text 节点尺寸、画布绘制调用、文字纹理 |
| `events.json` | `tests/gl-ui-events.test.js` | 监听器日志、DOM 监听注册、系统 ticker 注册、光标变化、preventDefault 记录 |
| `render.json` | `tests/gl-ui-render.test.js` | Ticker 调用日志与计时字段、UPDATE_PRIORITY／RendererType 枚举、批处理打包（每个种子的顶点 u32、索引、批次边界与纹理序号）、getTexelRangeRects 分段、BufferImageSource 局部上传的矩形 |
| `golden.js` | 上述 5 个测试 | 编解码与读取 |

## 格式

- 顶层键为测试名，与测试文件中的 `test()` 名称完全一致；第二层键为该测试内的记录名（如 `pixi`、绘制场景名、`round 0`）。
- 有限数值由 `JSON.stringify` 写出，读回后与记录时的双精度值逐位相同。`-0`、`NaN`、`±Infinity`、`undefined` 与类型化数组写成 `{"$": 标签}` 形式，由 `golden.js` 还原。
- `render.json` 的批处理记录只存顶点数据的 u32 视图，测试用同一字节还原 f32 视图（pixi.js 两个视图共用一块缓冲）；批次纹理记为该场景纹理列表中的序号（纹理 uid 依赖运行顺序）。getTexelRangeRects 每种尺寸按循环顺序每个 (start, end) 一行 `[个数, x, y, width, height, …]`。
- `graphics.json` 的命中网格 `hits` 是 `'0'`/`'1'` 字符串的游程编码（`packBits`），测试用 `unpackBits` 还原后整串比较。
- 数值容差沿用原差分测试：`graphics` 中原用 `near()` 比较的项（索引、顶点、uv、包围盒、渐变输出、批次元素）为 `max(1e-4, |期望值| × 1e-6)`，其余全部严格相等。

## 体积

| 文件 | 字节 | gzip -9 |
| --- | --- | --- |
| `core.json` | 376,631 | 138,018 |
| `graphics.json` | 1,836,684 | 494,414 |
| `text.json` | 2,336,399 | 95,904 |
| `events.json` | 3,256,699 | 109,356 |
| `render.json` | 2,989,607 | 975,811 |
