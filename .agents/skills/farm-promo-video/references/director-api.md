# 宣传片录制器与导演 API 完整参考

本文档与 `scripts/record-promo.mjs` 及 `scripts/lib/promo-recorder/`（`client.mjs`、`director.mjs`、`ffmpeg.mjs`）保持严格一致，作为编写 `promo-work/scripts/<campaign>.mjs` 一次性导演脚本与核对成片参数的完整参考。

## 1. CLI 命令与参数

```sh
node scripts/record-promo.mjs promo-work/scripts/<campaign>.mjs --tag <tag> [options]
```

| 参数 | 类型与默认值 | 说明与约束 |
| --- | --- | --- |
| `<campaign>.mjs` | 必填位置参数 | 一次性导演脚本路径，存放于 `promo-work/scripts/<campaign>.mjs`（`.mjs` ES Module） |
| `--tag <name>` | 字符串；默认 `promo-YYYYMMDD-HHMMSS` | 输出目录标签，字符集限定 `[a-z0-9-]+`，输出目录为 `promo-work/output/<tag>/`。目录已存在且未传 `--overwrite` 时报错退出 |
| `--overwrite` | 布尔开关；默认 `false` | 允许覆盖已存在的 `promo-work/output/<tag>/` 目录 |
| `--size <WxH>` | 字符串；默认 `1920x1080` | 录制画布与成片分辨率（竖屏使用 `1080x1920`）。`W` 与 `H` 必须为正偶数 |
| `--fps <n>` | 整数；默认 `60` | 录制与成片目标帧率，允许范围 `24–120` |
| `--bitrate <bps>` | 正整数；默认 `24000000` | 游戏内 `MediaRecorder` 母带视频码率（默认 24 Mbps） |
| `--locale <code>` | 语言代码；默认 `zh-CN` | 游戏界面语言代码，与 `src/locales/` 对应 |
| `--ui <off\|bubbles\|on>` | 枚举；默认 `off` | 控制录制画布中游戏 UI 层的可见性。`off`（默认）仅采集纯三维世界画面与宣传片叠层，隐藏顶部信息栏、金币／铂金币栏、菜单按钮、半墙／开灯／重置视角／装修按钮及底部导航按钮；`bubbles` 仅保留角色头顶情境气泡（如迎宾气泡），继续隐藏四周 HUD 按钮；`on` 完整叠加游戏 UI 画布，仅用于展示菜单或功能界面交互 |
| `--bgm <trackId\|file\|none>` | 字符串；默认 `field` | 指定后期铺底 BGM 来源。支持 `src/content/page-bgm.ts` 曲目 ID（`field`、`tasks`、`management`、`research`、`warehouse`、`merchant`、`processing`、`orders`、`livestock`、`fish`）、`random`（随机选取游戏内置曲目）、本地音频文件路径（外部 BGM）或 `none`（无配乐） |
| `--audio <on\|off>` | 枚举；默认 `off` | 是否捕获游戏内 Web Audio 音效与环境音。默认 `off` 仅录纯画面；需保留交互音效／环境音时设为 `on`，此时 `promo.seedSave` 默认关闭实时音乐（`world.settings.music = 0`）仅保留音效（`world.settings.sound = 80`），禁止在实时录屏阶段录制游戏内正在播放的 BGM |
| `--encoder <auto\|gpu\|nvenc\|amf\|qsv\|videotoolbox\|cpu>` | 枚举；默认 `auto` | 指定 FFmpeg 后期压制视频的 H.264 编码器策略。`auto`（默认）按 `h264_nvenc` → `h264_amf` → `h264_qsv`（macOS 为 `h264_videotoolbox`）探测本机可用 GPU 硬件编码器，无可用硬件编码器时自动回退 CPU `libx264`；`gpu` 仅允许 GPU 硬件编码器（均不可用时报错退出）；其余取值显式锁定对应硬件或 CPU 编码器 |
| `--dev-ui <off\|on>` | 枚举；默认 `off` | 是否显示开发测试界面元素。默认 `off` 隐藏大地图开发测试扳手按钮，保持正式版界面 |
| `--allow-sw` | 布尔开关；默认 `false` | 无头硬件 GPU 不可用时默认中止报错；仅本地调试链路时允许传 `--allow-sw` 回退软件渲染，正式出片严禁启用 |
| `--ffmpeg <path>` | 文件路径；默认未设置 | 显式指定 `ffmpeg` 可执行文件路径。解析优先级：`--ffmpeg` → 项目本地 `.tools/ffmpeg/bin/` → 环境变量 `FFMPEG_PATH` → 系统 `PATH`。未安装时运行 `node scripts/install-ffmpeg.mjs` 安装至 `.tools/ffmpeg/bin/` |

## 2. 导演脚本约定

一次性导演脚本必须为 `.mjs` 文件，默认导出单个异步函数：

```js
export default async function (promo) {
  // 1. 准备存档与打开页面
  // 2. 调用 promo.shot() 录制各分镜
  // 3. 调用 promo.compose() 拼片、转场、混音并导出 MP4
  // 4. 按需调用 promo.poster() 抽取封面
}
```

### 2.1 只读属性

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `promo.page` | `Playwright Page` | 当前无头浏览器页面实例 |
| `promo.size` | `{ width: number, height: number }` | 当前录制的逻辑/输出分辨率 |
| `promo.fps` | `number` | 当前目标录制帧率 |
| `promo.locale` | `string` | 当前生效的语言代码 |
| `promo.uiMode` | `'off' \| 'bubbles' \| 'on'` | 当前生效的录制 UI 显示模式（初始值由 CLI `--ui` 决定，默认 `'off'`） |
| `promo.bgm` | `string` | 当前 CLI `--bgm` 配置值（曲目 ID、`'random'`、外部文件路径或 `'none'`，默认 `'field'`） |
| `promo.encoder` | `string` | 当前 CLI `--encoder` 编码器策略（`'auto'`、`'gpu'`、`'nvenc'`、`'amf'`、`'qsv'`、`'videotoolbox'` 或 `'cpu'`，默认 `'auto'`） |
| `promo.tag` | `string` | 当前输出标签 |
| `promo.outputDir` | `string` | 当前成片与清单输出目录（`promo-work/output/<tag>`） |
| `promo.rawDir` | `string` | 当前分镜母带输出目录（`promo-work/output/<tag>/raw`） |
| `promo.shots` | `Array<ShotResult>` | 已完成录制的分镜结果列表（按录制顺序追加） |

## 3. 导演 API 详细说明

### 3.1 存档与开屏

#### `await promo.seedSave(mutatorFn, args, { settleRewards = true } = {})`

构造跳过新手引导与玩法教学的全新存档，并写入当前独立环境对应的 IndexedDB，不影响用户本机正常游玩存档。

- `mutatorFn({ world, game, save, objectives, guides, devTools, args })`：在页面上下文中执行，可对存档状态、大地图布局、建筑、产线与资源做定制修改。
- `args`：可序列化的参数对象，透传给 `mutatorFn` 的 `args` 字段。
- `settleRewards`：布尔值，默认 `true`。为 `true` 时，在 `mutatorFn` 执行完毕、写入存档前自动执行任务与成就奖励静默结算（`settleTaskRewards` 与 `settleDailyTasks`），防止批量解锁图鉴、升满科技、建造建筑或摆放家具后把未结算奖励带入录制会话触发「任务奖励 · 成就达成」全屏弹窗（`reward-notice`）；仅当需要测试或拍摄奖励结算弹窗触发链路时显式设为 `false`。
- 约束：`mutatorFn` 经序列化后在浏览器端运行，不能捕获 Node.js 侧外部闭包变量；所有外部数据必须通过 `args` 传入。

#### `await promo.grant({ unlockAll = true, coins, platinum, capsules } = {})`

经 `promo.seedSave` 构造满解锁与指定资源的存档，不依赖启用 `--dev-ui`。

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `unlockAll` | `true` | 是否解锁全品类、配方与经营改良 |
| `coins` | 宿主预设值 | 自定义金币数（数值或十进制字符串） |
| `platinum` | 宿主预设值 | 自定义高级研发点（数值或十进制字符串） |
| `capsules` | 宿主预设值 | 自定义时空胶囊持有数 |

#### `await promo.open(hash = '', { intro = false, fresh = false, keepRewards = false, waitStable = true, stableOpts } = {})`

打开指定路由并等待开屏动画与大地图三维场景就绪（`openingReady`）。当 CLI 传入 `--audio on` 时，自动触发页面音频上下文解锁。

| 参数/选项 | 默认值 | 说明 |
| --- | --- | --- |
| `hash` | `''` | 目标页面路由，如 `''`（大地图）、`'#/workshop'`、`'#/orders'` |
| `intro` | `false` | `false` 跳过开场新手引导；`true` 保留新手引导流程 |
| `fresh` | `false` | `true` 强制清空已有种子存档，以全新空档启动 |
| `keepRewards` | `false` | `false` 在场景就绪后自动清理残留的 `reward-notice` 全屏弹窗；仅当专门拍摄奖励弹窗本身时显式设为 `true` |
| `waitStable` | `true` | `true` 在场景就绪后先自动执行一次静默内存编码器预热（`warmEncoder`，预热 `captureStream` GPU 回读与 `MediaRecorder` 编码线程池，不落盘）并触发大地图微幅预热重绘以消化首动 `Backdrop`／阴影缓存重建，再执行 `promo.waitStableFps(stableOpts)` 等待帧率连续达标后返回；仅当需紧接加载幕淡出瞬间抢拍首帧动画时显式设为 `false` |
| `stableOpts` | 未设置 | 可选对象，透传给 `promo.waitStableFps()`，可覆写 `targetFps`、`consecutiveFrames`、`maxFrameMs`、`minWarmupMs`、`timeoutMs` |

### 3.2 环境与叠层控制

#### `await promo.setTime(hour, { rate = 0 } = {})` / `await promo.clearTime()`

- `hour`：`0–24` 浮点数，锁定游戏昼夜时刻（例：`10.5` 上午、`16.75` 黄昏、`21.5` 夜景）。
- `rate`：默认 `0`（静止锁定）；设置大于 `0` 的数值时按该倍速平滑推进游戏日照时刻（用于制作延时日落、昼夜流转镜头）。
- `promo.clearTime()`：解除时间覆写，恢复游戏默认时钟。

#### `await promo.setWeather(rain)` / `await promo.clearWeather()`

- `rain`：`0–1` 浮点数。`0` 为晴天，`0.35` 为细雨，`1` 为大雨。
- `promo.clearWeather()`：解除天气覆写，恢复游戏自然天气状态。

#### `await promo.setUiMode(mode)`

动态切换录制画布的游戏 UI 显示模式（更新 `promo.uiMode`）：

- `'off'`（默认）：仅采集纯三维世界画面与宣传片字幕／转场叠层，不叠加顶部信息栏、金币／铂金币栏、菜单按钮、半墙／开灯／重置视角／装修按钮及底部导航按钮。
- `'bubbles'`：保留角色头顶情境气泡（如家政机器人迎宾气泡），继续隐藏四周 HUD 按钮。
- `'on'`：完整叠加游戏 `src/gl-ui` 界面画布，仅在专门展示游戏菜单或功能界面交互的镜头启用。

#### `await promo.setOverlay({ fadeAlpha, caption })` / `await promo.fadeTo(alpha, durationMs)`

- `promo.setOverlay({ fadeAlpha, caption })`：直接设置合成录制画布的叠层状态。
  - `fadeAlpha`：`0–1`，黑场遮罩不透明度（`0` 全透，`1` 全黑）。
  - `caption`：可选叠层字幕配置或文本，绘制在录制画布顶层。
- `promo.fadeTo(alpha, durationMs)`：在 `durationMs` 毫秒内将黑场遮罩平滑过渡至目标 `alpha`（如镜头开场由 `1` 淡入到 `0`，结尾由 `0` 淡出到 `1`）。

#### `await promo.showCaption(caption, opts)` / `await promo.hideCaption(opts)` / `await promo.captionTo(alpha, durationMs, easing)`

- `promo.showCaption(caption, opts)`：写入宣传片叠层字幕并平滑淡入显示；`caption` 为文本字符串或字幕配置对象（含 `text`、`subtitle`、`position`、`fontSize` 等），`opts` 可指定淡入时长与缓动。
- `promo.hideCaption(opts)`：将当前叠层字幕平滑淡出并清空；`opts` 可指定淡出时长与缓动。
- `promo.captionTo(alpha, durationMs, easing)`：在 `durationMs` 毫秒内按 `easing` 缓动曲线将叠层字幕不透明度平滑过渡至目标 `alpha`（`0–1`）。

### 3.3 60fps 镜头编排（大地图）

| 接口 | 参数与返回值 | 说明 |
| --- | --- | --- |
| `await promo.camera.get()` | 返回 `{ cx, cz, zoom, angle, elevation }` | 读取当前大地图镜头中心坐标、缩放、方位角与俯仰角 |
| `await promo.camera.set({ cx, cz, zoom, angle })` | 传入需设置的任意子集字段 | 瞬切大地图镜头参数，适用于分镜开拍前定机位 |
| `await promo.camera.home()` | 无 | 复位到默认主视角机位 |
| `await promo.camera.focus(x, z)` | 世界坐标 `(x, z)` | 将镜头焦点对准指定大地图坐标 |
| `await promo.camera.move({ to, durationMs, easing = 'easeInOutCubic' })` | `to`: `{ cx?, cz?, zoom?, angle? }`；`durationMs`: 毫秒；`easing`: 缓动名 | 在 `app.ticker` 逐帧驱动平滑运镜，确保 60fps 帧间连续过渡 |

`camera.move` 支持的 `easing` 取值：

- `linear`
- `easeInOutCubic`（默认）
- `easeOutCubic`
- `easeInCubic`
- `easeInOutSine`

### 3.4 界面与同步辅助

| 接口 | 说明 |
| --- | --- |
| `await promo.wait(ms)` | 等待指定毫秒数 |
| `await promo.settle({ quiet, timeout } = {})` | 等待画布与界面动画进入稳定状态；`quiet` 为静默判定时长，`timeout` 为超时上限 |
| `await promo.waitStableFps(opts)` | 预热双画布合成通路并监测 `app.ticker` 帧间隔，待满足稳定窗口或超时后返回 `stability` 结果对象 |
| `await promo.tap(x, y)` | 点击画布 CSS 像素坐标 `(x, y)`，用于无文字图标或定点交互 |
| `await promo.tapText(wanted, { nth, exact } = {})` | 按字符串或正则匹配画布文字并点击；`nth` 指定第几个命中项（弹窗顶层可用 `-1`）；`exact` 为精确匹配 |
| `await promo.texts()` | 返回当前界面画布上所有可见文字及其位置 |
| `await promo.t(key, params)` | 读取当前 `--locale` 对应词条的渲染文本；多语言复用脚本必须经此接口取按钮文字 |
| `await promo.dismissRewards()` | 关闭当前弹出的全屏奖励提示 |

#### `await promo.waitStableFps({ targetFps, consecutiveFrames = 30, maxFrameMs, minWarmupMs = 300, timeoutMs = 8000 } = {})`

在页面加载、切换路由、进入室内场景或大幅切换机位后，通过 `app.ticker` 预热双画布合成通路并连续监测单帧间隔，隔离着色器编译与纹理上传造成的掉帧抖动期。

| 选项 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `targetFps` | 数值；默认 `promo.fps`（`60`） | 帧率门禁计算基准 |
| `consecutiveFrames` | 正整数；默认 `30` | 判定稳定所需的连续达标帧数 |
| `maxFrameMs` | 数值（毫秒）；默认 `(1000 / targetFps) × 1.35` | 单帧允许的最大间隔上限（60fps 下默认 `22.5 ms`） |
| `minWarmupMs` | 非负数值（毫秒）；默认 `300` | 开始累计连续稳定帧数前的最低预热时长 |
| `timeoutMs` | 正整数（毫秒）；默认 `8000` | 门禁等待上限；超时后结束等待并返回 `stable: false` |

返回值 `stability` 结构：

- `stable`（`boolean`）：是否在 `timeoutMs` 内连续达成 `consecutiveFrames` 帧单帧间隔 `<= maxFrameMs`。
- 其余统计字段记录本次门禁的等待耗时、目标阈值、采样帧数、连续达标帧数及帧间隔实测数据；在 `promo.shot()` 中该对象同步写入 `manifest.json` 对应分镜的 `stability` 字段。

### 3.5 独立分镜录制

#### `await promo.shot(name, fn, { warmupMs = 200, prerollMs = 400, mimeType, keepRewards = false, waitStable = true, stableOpts } = {})`

在页面内激活双画布合成（底层的三维场景画布 + 按 `--ui` / `promo.setUiMode()` 控制的 `src/gl-ui` 界面画布 + 可选叠层），经 `captureStream(promo.fps)` 与 `MediaRecorder` 流式录制单镜母带至 `promo-work/output/<tag>/raw/<name>.<ext>`。

- `name`：分镜名称（用于文件命名与 `manifest.json` 索引），在同次任务中唯一。
- `fn({ pause, resume, elapsed })`：录制期间执行的异步编排回调。
  - `pause()`：暂停录制器写入（期间执行场景切换、等待或布景调整不计入母带）。
  - `resume()`：恢复录制器写入。
  - `elapsed()`：返回当前分镜已录制的有效毫秒时长。
- `warmupMs`：进入录制前的附加等待毫秒数，默认 `200`。
- `prerollMs`：非负数值（毫秒），默认 `400`。在 `MediaRecorder` 启动后先稳态空录 `prerollMs` 毫秒再进入 `fn` 执行分镜动作，并将换算后的秒数写入返回值与 `manifest.json` 的 `prerollSec` 字段，供 `promo.compose()` 自动裁掉开头起步段、消除首帧时间戳抖动与开局卡顿；抢拍加载幕淡出瞬间（如 `03-welcome-home`）显式传 `prerollMs: 0`。
- `mimeType`：可选，显式指定 `MediaRecorder` 编码格式（省略时由宿主按浏览器支持度自动选择高码率 WebM/MP4 格式）。
- `keepRewards`：布尔值，默认 `false`。为 `false` 时，开拍前自动清理残留的 `reward-notice` 全屏弹窗，避免奖励弹窗遮挡镜头；仅当该分镜专门拍摄奖励弹窗本身时显式设为 `true`。
- `waitStable`：布尔值，默认 `true`。为 `true` 时，启动 `MediaRecorder` 前先执行 `promo.waitStableFps(stableOpts)` 完成双画布合成预热与帧率稳定门禁，并将返回结果写入 `ShotResult.stability` 与 `manifest.json`。仅当该镜必须紧接加载幕淡出瞬间抢拍开场动画（如进门迎宾第 0 秒）时，才允许显式传入缩短窗口（`stableOpts: { consecutiveFrames: 10, minWarmupMs: 0 }`）或 `waitStable: false`。
- `stableOpts`：可选对象，透传给 `promo.waitStableFps()`，支持覆写 `targetFps`、`consecutiveFrames`、`maxFrameMs`、`minWarmupMs`、`timeoutMs`。

返回值 `ShotResult`：

```js
{
  name: '01-harbor-dawn',
  path: 'promo-work/output/<tag>/raw/01-harbor-dawn.webm',
  durationMs: 5200,
  prerollSec: 0.4,
  bytes: 15843210,
  mimeType: 'video/webm;codecs=vp9',
  stability: {
    stable: true,
    // 包含等待耗时、采样帧数、达标阈值与帧间隔统计字段；waitStable: false 时跳过门禁
  },
  telemetry: {
    frames: 312,
    actualFps: 59.96,
    targetFps: 60,
    p95FrameMs: 17.1,
    maxFrameMs: 21.4,
    droppedFrames: 0,
    dropRatio: 0
  }
}
```

核对标准：每个启用门禁的正式分镜须满足 `stability.stable === true`，且 `telemetry.actualFps` 接近 `telemetry.targetFps`（默认 60），`dropRatio` 与 `maxFrameMs` 不得出现明显掉帧或卡顿尖峰。

### 3.6 FFmpeg 后期合成、离线游戏 BGM 与封面

#### `await promo.renderGameBgm(opts)`

调用内置离线合成器（基于 `OfflineAudioContext` 复刻游戏原生 `src/platform/farm-audio.ts` 声学参数），将指定的《放置庄园》游戏内置曲目渲染为 48 kHz 立体声整轨 WAV 文件，用于 FFmpeg 后期统一铺底，避免实时录屏阶段录制游戏音乐造成的切镜断音或错拍。

| 选项 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `track` | 字符串；默认 `'field'` | `src/content/page-bgm.ts` 曲目 ID（`field`、`tasks`、`management`、`research`、`warehouse`、`merchant`、`processing`、`orders`、`livestock`、`fish`）或 `'random'`（随机选取） |
| `durationSec` | 正数（秒） | 需要渲染的整轨目标时长（秒） |
| `output` | 文件路径；默认输出至当前 `--tag` 工作目录 | 渲染输出的 48 kHz 立体声 WAV 文件路径 |

返回值包含生成的 WAV 文件路径、实际选定曲目 ID 与时长等信息。常规流程中无需手动调用，`promo.compose()` 会按成片总时长自动调用该函数完成离线渲染。

#### `await promo.compose(options)`

将多个分镜母带统一标准化为恒定帧率（CFR，默认 60fps）、H.264 `yuv420p` 视频流与 48kHz AAC 音频流，按硬切或 `xfade` 转场拼接，并在后期统一铺入 BGM（默认离线合成游戏内置 BGM）及按需混入 `--audio on` 录得的游戏音效，写出最终 MP4（启用 `-movflags +faststart`）与 `promo-work/output/<tag>/manifest.json`。

| 选项 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `clips` | 必填数组 | 参与合成的分镜列表（可传入 `promo.shot()` 返回对象、文件路径字符串，或带 `trimStart`／`trimEnd`／`duration` 等裁剪参数的对象）。当分镜未显式指定 `trimStart` 时，自动按该分镜记录的 `prerollSec`（默认 `0.4` 秒）裁掉开头预卷起步段；显式传入 `trimStart`（含 `0`）时以显式值为准 |
| `output` | 字符串；默认 `'promo.mp4'` | 输出文件名，写入 `promo-work/output/<tag>/<output>` |
| `transition` | 字符串；默认 `'fade'` | 镜头衔接方式：`'none'` 为硬切；其余取值对应 FFmpeg `xfade` 转场名（如 `'fade'`、`'dissolve'`、`'wipeleft'`） |
| `transitionDuration` | 数值（秒）；默认 `0.4` | `xfade` 转场重叠时长（`transition: 'none'` 时忽略） |
| `bgm` | 文件路径、曲目 ID 或 `'none'`；默认沿用 CLI `--bgm` | 指定外部 BGM 音频文件路径、游戏曲目 ID／`'random'`，或 `'none'` 禁用配乐 |
| `bgmTrack` | 字符串；默认沿用 CLI `--bgm`（缺省 `'field'`） | 显式指定游戏内置曲目 ID（`field`、`tasks`、`management`、`research`、`warehouse`、`merchant`、`processing`、`orders`、`livestock`、`fish`）或 `'random'` |
| `bgmVolume` | 数值；默认 `0.85` | BGM 混音音量系数 |
| `bgmFadeIn` | 数值（秒）；默认 `1.0` | BGM 开头淡入时长 |
| `bgmFadeOut` | 数值（秒）；默认 `2.0` | BGM 结尾淡出时长 |
| `gameAudioVolume` | 数值；默认 `0.6` | 开启 `--audio on` 录制游戏内交互音效／环境音时，游戏音效轨在混音中的音量系数 |
| `encoder` | 枚举；默认沿用 CLI `--encoder`（缺省 `'auto'`） | H.264 编码器策略（`'auto'`、`'gpu'`、`'nvenc'`、`'amf'`、`'qsv'`、`'videotoolbox'`、`'cpu'`）；默认自动探测优先使用 GPU 硬件编码器，不可用时回退 CPU `libx264` |
| `crf` | 整数；默认 `18` | H.264 视觉质量目标值（数值越小画质越高、体积越大；GPU 硬件编码器按该值映射对应恒定质量参数） |
| `preset` | 字符串；默认 `'slow'` | CPU `libx264` 编码预设（如 `'slow'`、`'medium'`；`h264_nvenc` 使用高画质 `p7` 预设） |

`bgm` / `bgmTrack` / `--bgm` 三档解析规则：

1. **禁用配乐（`'none'`）**：`bgm: 'none'` 或 CLI `--bgm none`（且脚本未显式指定其他 BGM 或 `bgmTrack`）时，不铺入配乐，输出无配乐版本（仅在 `--audio on` 时保留游戏音效轨）。
2. **外部音频文件**：`bgm` 或 CLI `--bgm` 指向本地音频文件路径（置于本地目录或 `promo-work/`，不提交进仓库）时，直接使用该外部文件交由 FFmpeg 铺底混音。
3. **默认游戏内置 BGM（离线合成）**：其余情况按 `bgmTrack` → `bgm`（曲目 ID 或 `'random'`）→ CLI `--bgm` → `'field'` 解析曲目，调用 `promo.renderGameBgm()` 离线渲染 48 kHz 立体声整轨 WAV 后，由 FFmpeg 统一铺底、执行 `bgmFadeIn` / `bgmFadeOut` 淡入淡出并与可选游戏音效混音输出 AAC。

#### `await promo.poster({ input, output = 'poster.png', atSec = 1 })`

从 `input` 指定的视频文件（通常为 `promo.compose()` 输出的最终成片路径）的 `atSec` 秒处抽取单帧封面图，保存至 `promo-work/output/<tag>/<output>`。

### 3.7 别墅室内场景与串门编排（`promo.interior`）

进入别墅室内三维场景后，通过 `promo.interior` 控制室内镜头、墙体剖切、灯具开关、室内装修演示、庄园主家具互动及管理员串门节奏。所有方法均需在别墅室内场景已打开或即将挂载时调用。

#### 场景就绪、环境与角色互动

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.waitReady(timeoutMs = 30000)` | `timeoutMs`: 等待超时毫秒数 | `{ cx, cz, zoom, angle, wallMode, lightsOn }` | 等待别墅室内三维场景（`HouseInteriorScene`）挂载并完成初始化，进入可交互、可录制状态 |
| `await promo.interior.setWallMode(mode)` | `mode`: `'half' \| 'full' \| 'low'` | 生效后的墙体模式 | 切换室内墙体剖切模式（`'half'` 半墙、`'full'` 全墙、`'low'` 低墙） |
| `await promo.interior.setLightsOn(on)` | `on`: `boolean` | 生效后的灯光开关状态 | 控制室内全部灯具总开关（`true` 开灯、`false` 关灯） |
| `await promo.interior.state()` | 无 | `{ owner, robot, welcomeBubble, mealBubble, visit, guest }` | 读取当前室内场景只读状态快照（包含庄园主、家政机器人、迎宾／用餐气泡、串门控制器与访客状态） |
| `await promo.interior.ownerAct(preferredIds)` | `preferredIds`: `string[]`（家具目录 ID 列表） | `{ ok, id, uid }` | 驱动室内庄园主按 `preferredIds` 顺序优先选取当前室内已摆放且可达的家具执行互动动作 |
| `await promo.interior.parkRobot({ x, z, act, sec, faceYaw })` | `x`、`z`: 室内网格坐标；`act`: 可选动作标识；`sec`: 可选停驻时长（秒）；`faceYaw`: 可选面朝弧度 | 调度结果或机器人状态 | 将家政机器人调度至指定室内工作位停驻或执行动作，用于在玄关迎宾／道别等关键门口镜头中避免机器人挡住门口动线 |
| `await promo.interior.releaseRobot()` | 无 | 释放结果或机器人状态 | 解除 `parkRobot` 定点控制，恢复家政机器人的自主巡检与互动逻辑 |

#### 室内装修演示

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.setLayoutEditMode(active)` | `active`: `boolean` | 生效后的编辑模式状态 | 开启或退出室内装修编辑模式；开启时隐藏角色并显示网格；房屋由未达标变为达标后退出编辑模式会自动触发游戏原生迎宾流程 |
| `await promo.interior.setEditPreview(preview)` | `preview`: `{ furnitureId, x, z, turn, valid } \| null` | 设置结果 | 显示或清除真实 3D 家具摆放预览；传入 `null` 清除当前预览 |
| `await promo.interior.placeFurniture(houseId, furnitureId, x, z, turn)` | `houseId`: 房屋实例 ID；`furnitureId`: 家具目录 ID；`x`、`z`: 网格坐标；`turn`: 朝向（`0–3`） | 动作执行结果 | 通过游戏真实动作 `placeHouseFurniture` 落位家具 |
| `await promo.interior.applySurface(houseId, kind, styleId, targetId)` | `houseId`: 房屋实例 ID；`kind`: 饰面类别（地板／墙面／内门）；`styleId`: 饰面款式 ID；`targetId`: 目标房间或内门标识 | 动作执行结果 | 通过游戏真实动作 `applyHouseSurface` 更换地板、墙面或内门饰面 |

#### 室内镜头编排（`promo.interior.camera`）

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.camera.get()` | 无 | `{ cx, cz, zoom, angle, wallMode, lightsOn }` | 读取当前室内三维镜头中心坐标、缩放倍率、方位角及当前墙体／灯光状态 |
| `await promo.interior.camera.set(state)` | `{ cx?, cz?, zoom?, angle? }` | `{ cx, cz, zoom, angle, wallMode, lightsOn }` | 瞬切室内镜头参数（仅覆写传入字段），用于分镜开拍前定机位 |
| `await promo.interior.camera.reset()` | 无 | `{ cx, cz, zoom, angle, wallMode, lightsOn }` | 将室内镜头复位至当前房屋朝向 `houseTurn` 对应的默认初始视角 |
| `await promo.interior.camera.move(opts)` | `{ to, durationMs = 1500, easing = 'easeInOutCubic' }` | `{ cx, cz, zoom, angle, wallMode, lightsOn }` | 在帧循环中按缓动曲线逐帧平滑过渡室内镜头至目标 `to`；支持 `linear`、`easeInOutCubic`、`easeOutCubic`、`easeInCubic`、`easeInOutSine` |

#### 管理员串门编排（`promo.interior.visit`）

管理员串门状态机阶段包括 `'off'`、`'receive'`、`'door'`、`'enter'`、`'greet'`、`'stay'`、`'farewell'`、`'guestToDoor'`、`'ownerToDoor'`、`'goodbye'`、`'leaving'`；共同互动种类包括 `'use'`（双人共用家具）、`'company'`（庄园主陪伴访客使用单人家具）与 `'talk'`（对话）。

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.visit.getState()` | 无 | 串门状态快照或 `null` | 读取当前别墅串门控制器的实时阶段与访客状态 |
| `await promo.interior.visit.triggerNow(role, gender)` | `role`: 可选访客角色 ID；`gender`: 可选性别 | 触发结果 | 跳过随机等待倒计时，立即触发一名符合条件的管理员上门串门 |
| `await promo.interior.visit.preferJoint(kind, opts)` | `kind`: `'use' \| 'company' \| 'talk'`；`opts`: 可选偏好配置 | 设置结果 | 指定串门停留阶段优先执行的共同互动类型 |
| `await promo.interior.visit.setJointDelay(sec = 0.2)` | `sec`: 非负数值（秒） | 设置结果 | 覆写串门期间共同互动之间的触发间隔秒数，用于收紧分镜节奏 |
| `await promo.interior.visit.triggerFarewell(graceful = true)` | `graceful`: 布尔值，默认 `true` | 触发结果 | 立即结束停留阶段并推进串门进入道别与送客离场流程 |
| `await promo.interior.visit.waitPhase(targetPhases, timeoutMs = 45000)` | `targetPhases`: 阶段字符串、阶段数组或判定函数；`timeoutMs`: 超时毫秒数 | 进入目标阶段时的串门状态快照 | 等待串门状态机满足目标阶段或判定条件后返回，用于精准对齐开门、迎客、共同互动与道别分镜节点 |

## 4. 一次性导演脚本模板

将以下模板复制为 `promo-work/scripts/<campaign>.mjs` 后按本次宣传片需求修改坐标、时长与剪辑参数：

```js
// promo-work/scripts/example-trailer.mjs（一次性专用脚本，已由 .gitignore 忽略）
export default async function (promo) {
  // 1. 构造满解锁高资源存档（跳过新手引导与教学）
  await promo.grant({
    unlockAll: true,
    coins: '1000000000',
    capsules: 12000
  })

  // 可选：通过 seedSave 定制特殊建筑布局或库存状态
  // await promo.seedSave(({ world, args }) => {
  //   // 在浏览器上下文内操作 world，仅使用 args 传入的数据
  // }, { /* custom args */ })

  // 2. 打开大地图并等待场景就绪
  await promo.open('')
  await promo.setWeather(0)

  // 分镜 1：晴朗上午全景俯瞰 + 缓缓推近
  await promo.setTime(10.5, { rate: 0 })
  await promo.camera.home()
  const baseCam = await promo.camera.get()
  await promo.camera.set({
    cx: baseCam.cx - 8,
    cz: baseCam.cz + 6,
    zoom: baseCam.zoom * 0.85,
    angle: baseCam.angle - 0.15
  })
  await promo.setOverlay({ fadeAlpha: 1 })

  const shot1 = await promo.shot('01-morning-overview', async () => {
    await promo.fadeTo(0, 600)
    await promo.camera.move({
      to: {
        cx: baseCam.cx,
        cz: baseCam.cz,
        zoom: baseCam.zoom * 1.15,
        angle: baseCam.angle + 0.1
      },
      durationMs: 4200,
      easing: 'easeInOutCubic'
    })
  })

  // 分镜 2：黄昏到夜晚的日照推进运镜
  await promo.setTime(16.75, { rate: 120 })
  const shot2 = await promo.shot('02-golden-hour-timelapse', async () => {
    await promo.camera.move({
      to: {
        cx: baseCam.cx + 6,
        cz: baseCam.cz - 4,
        zoom: baseCam.zoom * 1.25,
        angle: baseCam.angle + 0.35
      },
      durationMs: 4500,
      easing: 'easeInOutSine'
    })
  })

  // 分镜 3：进入功能页面展示交互（专门展示菜单／界面交互时显式切为 uiMode = 'on'）
  await promo.setTime(14.0, { rate: 0 })
  await promo.setUiMode('on')
  const targetLabel = await promo.t('<词条键>')
  const shot3 = await promo.shot('03-gameplay-ui', async () => {
    await promo.tapText(targetLabel)
    await promo.settle()
    await promo.wait(1800)
    await promo.fadeTo(1, 500)
  })
  await promo.setUiMode('off')

  // 3. FFmpeg 后期合成（CFR 60fps H.264 yuv420p + 48kHz AAC + faststart）
  // 默认离线合成游戏内置 BGM（跟随 CLI --bgm，缺省 'field'）并在后期统一铺底
  const finalVideo = await promo.compose({
    clips: [shot1, shot2, shot3],
    output: 'promo.mp4',
    transition: 'fade',
    transitionDuration: 0.4,
    // bgmTrack: 'field',                  // 可选：指定游戏内置曲目 ID 或 'random'
    // bgm: 'promo-work/assets/bgm.wav',   // 可选：改用外部音频文件，或 'none' 禁用配乐
    bgmVolume: 0.85,
    bgmFadeIn: 1.0,
    bgmFadeOut: 2.0,
    gameAudioVolume: 0.6,
    crf: 18,
    preset: 'slow'
  })

  // 4. 抽取封面图
  await promo.poster({
    input: finalVideo.path ?? finalVideo,
    output: 'poster.png',
    atSec: 1.5
  })
}
```

## 5. FFmpeg 环境与成片核对规范

### 5.1 二进制解析与编码标准

- `ffmpeg` / `ffprobe` 二进制文件不随仓库提交。解析优先级固定为：CLI `--ffmpeg` → 项目本地 `.tools/ffmpeg/bin/` → 环境变量 `FFMPEG_PATH` → 系统 `PATH`。
- 环境未安装 FFmpeg 时，按 `farm-install-ffmpeg` 技能运行 `node scripts/install-ffmpeg.mjs`，将静态可执行文件安装至项目本地 `.tools/ffmpeg/bin/`（不占用 C 盘空间，目录已由 `.gitignore` 忽略）。
- 最终成片封装规范：
  - 容器：MP4（启用 `+faststart` 使 moov atom 前置，支持网页与流媒体即点即播）。
  - 视频流：H.264，像素格式 `yuv420p`，恒定帧率 CFR（与 `--fps` 一致，默认 `60` fps），默认 `crf: 18`。默认采用 `--encoder auto` 优先调用本机可用 GPU 硬件 H.264 编码器（探测顺序：`h264_nvenc` → `h264_amf` → `h264_qsv`／macOS `h264_videotoolbox`，其中 `h264_nvenc` 采用 `p7` + `multipass fullres` + `spatial/temporal AQ` 配置），无可用硬件编码器时自动回退 CPU `libx264`（默认 `preset: 'slow'`）。
  - 音频流：AAC，采样率 `48000` Hz。默认由内置离线合成器（`OfflineAudioContext`）将游戏内置 BGM 渲染为 48 kHz 立体声整轨 WAV 后由 FFmpeg 统一铺底输出（开启 `--audio on` 时与录得的游戏音效混音，实时游戏音乐保持关闭）；仅当显式指定 `--bgm none` / `bgm: 'none'` 且 `--audio off` 时输出无音频轨版本。

### 5.2 成片核对方法

录制与合成完成后，按以下三项完成验证：

1. **检查分镜稳定门禁与帧率清单**：打开 `promo-work/output/<tag>/manifest.json`，逐镜核对 `stability.stable`（确认为 `true`）、`telemetry.actualFps`、`telemetry.droppedFrames`、`telemetry.dropRatio` 与 `telemetry.maxFrameMs`。
2. **检查最终 MP4 封装参数**：
   ```sh
   ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,avg_frame_rate,sample_rate -of json promo-work/output/<tag>/promo.mp4
   ```
   确认视频流 `codec_name` 为 `h264`、`pix_fmt` 为 `yuv420p`、`r_frame_rate` 与 `avg_frame_rate` 均为目标帧率（默认 `60/1`），分辨率与 `--size` 一致；默认配乐模式下必须包含音频流且 `codec_name` 为 `aac`、`sample_rate` 为 `48000`（仅显式禁用配乐 `--bgm none` / `bgm: 'none'` 且 `--audio off` 时无音频流）。
3. **抽取成片关键帧并执行视觉自检**：
   - 使用项目本地 `ffmpeg` 从最终 MP4 抽取各分镜关键帧静态图至 `promo-work/output/<tag>/review-frames/`（已由 `.gitignore` 忽略）：
     ```sh
     # 按固定频率抽取整片关键帧（例：每秒 1 帧，覆盖全片各分镜）
     .tools/ffmpeg/bin/ffmpeg -y -v error -i promo-work/output/<tag>/promo.mp4 -vf "fps=1" promo-work/output/<tag>/review-frames/frame-%03d.png

     # 定点抽取指定分镜时刻单帧（按需核对临界帧或转场前后）
     .tools/ffmpeg/bin/ffmpeg -y -v error -ss 4.5 -i promo-work/output/<tag>/promo.mp4 -frames:v 1 promo-work/output/<tag>/review-frames/shot-02.png
     ```
   - 使用视觉能力逐张打开审阅 `review-frames/` 中的关键帧，逐项确认：
     - 无「任务奖励 · 成就达成」（`reward-notice`）全屏弹窗或其他未预期提示遮挡画面；
     - 非界面展示镜头无残留顶部信息栏、金币栏、菜单／装修／导航等游戏 HUD 按钮；
     - 镜头构图、主体位置、墙体模式与界面元素层级正确；
     - 无异常黑帧、裁切错位、贴图缺失或明显渲染瑕疵。
   - 发现任一问题时，必须修复脚本或参数后换新 `--tag` 或加 `--overwrite` 重拍并重新抽帧复审，全部确认通过后再交付。
