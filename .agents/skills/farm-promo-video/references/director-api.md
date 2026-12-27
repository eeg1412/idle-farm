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
| `--audio <on\|off>` | 枚举；默认 `off` | 是否捕获游戏内 Web Audio（BGM 与音效）。后期通过 FFmpeg 铺独立 BGM 时保持 `off`；需要保留游戏原声时设为 `on` |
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

#### `await promo.open(hash = '', { intro = false, fresh = false, keepRewards = false } = {})`

打开指定路由并等待开屏动画与大地图三维场景就绪（`openingReady`）。当 CLI 传入 `--audio on` 时，自动触发页面音频上下文解锁。

| 参数/选项 | 默认值 | 说明 |
| --- | --- | --- |
| `hash` | `''` | 目标页面路由，如 `''`（大地图）、`'#/workshop'`、`'#/orders'` |
| `intro` | `false` | `false` 跳过开场新手引导；`true` 保留新手引导流程 |
| `fresh` | `false` | `true` 强制清空已有种子存档，以全新空档启动 |
| `keepRewards` | `false` | `false` 在场景就绪后自动清理残留的 `reward-notice` 全屏弹窗；仅当专门拍摄奖励弹窗本身时显式设为 `true` |

### 3.2 环境与叠层控制

#### `await promo.setTime(hour, { rate = 0 } = {})` / `await promo.clearTime()`

- `hour`：`0–24` 浮点数，锁定游戏昼夜时刻（例：`10.5` 上午、`16.75` 黄昏、`21.5` 夜景）。
- `rate`：默认 `0`（静止锁定）；设置大于 `0` 的数值时按该倍速平滑推进游戏日照时刻（用于制作延时日落、昼夜流转镜头）。
- `promo.clearTime()`：解除时间覆写，恢复游戏默认时钟。

#### `await promo.setWeather(rain)` / `await promo.clearWeather()`

- `rain`：`0–1` 浮点数。`0` 为晴天，`0.35` 为细雨，`1` 为大雨。
- `promo.clearWeather()`：解除天气覆写，恢复游戏自然天气状态。

#### `await promo.setOverlay({ fadeAlpha, caption })` / `await promo.fadeTo(alpha, durationMs)`

- `promo.setOverlay({ fadeAlpha, caption })`：直接设置合成录制画布的叠层状态。
  - `fadeAlpha`：`0–1`，黑场遮罩不透明度（`0` 全透，`1` 全黑）。
  - `caption`：可选叠层字幕配置或文本，绘制在录制画布顶层。
- `promo.fadeTo(alpha, durationMs)`：在 `durationMs` 毫秒内将黑场遮罩平滑过渡至目标 `alpha`（如镜头开场由 `1` 淡入到 `0`，结尾由 `0` 淡出到 `1`）。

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

### 3.4 界面交互辅助

| 接口 | 说明 |
| --- | --- |
| `await promo.wait(ms)` | 等待指定毫秒数 |
| `await promo.settle({ quiet, timeout } = {})` | 等待画布与界面动画进入稳定状态；`quiet` 为静默判定时长，`timeout` 为超时上限 |
| `await promo.tap(x, y)` | 点击画布 CSS 像素坐标 `(x, y)`，用于无文字图标或定点交互 |
| `await promo.tapText(wanted, { nth, exact } = {})` | 按字符串或正则匹配画布文字并点击；`nth` 指定第几个命中项（弹窗顶层可用 `-1`）；`exact` 为精确匹配 |
| `await promo.texts()` | 返回当前界面画布上所有可见文字及其位置 |
| `await promo.t(key, params)` | 读取当前 `--locale` 对应词条的渲染文本；多语言复用脚本必须经此接口取按钮文字 |
| `await promo.dismissRewards()` | 关闭当前弹出的全屏奖励提示 |

### 3.5 独立分镜录制

#### `await promo.shot(name, fn, { warmupMs = 200, mimeType, keepRewards = false } = {})`

在页面内激活双画布合成（底层的 Three.js 大地图画布 + 顶层的 `src/gl-ui` 界面画布 + 可选叠层），经 `captureStream(promo.fps)` 与 `MediaRecorder` 流式录制单镜母带至 `promo-work/output/<tag>/raw/<name>.<ext>`。

- `name`：分镜名称（用于文件命名与 `manifest.json` 索引），在同次任务中唯一。
- `fn({ pause, resume, elapsed })`：录制期间执行的异步编排回调。
  - `pause()`：暂停录制器写入（期间执行场景切换、等待或布景调整不计入母带）。
  - `resume()`：恢复录制器写入。
  - `elapsed()`：返回当前分镜已录制的有效毫秒时长。
- `warmupMs`：正式开始录屏前的渲染预热毫秒数，默认 `200`，用于避免首帧着色器编译抖动进入成片。
- `mimeType`：可选，显式指定 `MediaRecorder` 编码格式（省略时由宿主按浏览器支持度自动选择高码率 WebM/MP4 格式）。
- `keepRewards`：布尔值，默认 `false`。为 `false` 时，开拍前自动清理残留的 `reward-notice` 全屏弹窗，避免奖励弹窗遮挡镜头；仅当该分镜专门拍摄奖励弹窗本身时显式设为 `true`。

返回值 `ShotResult`：

```js
{
  name: '01-harbor-dawn',
  path: 'promo-work/output/<tag>/raw/01-harbor-dawn.webm',
  durationMs: 5200,
  bytes: 15843210,
  mimeType: 'video/webm;codecs=vp9',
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

核对标准：每个正式分镜的 `telemetry.actualFps` 须接近 `telemetry.targetFps`（默认 60），`dropRatio` 与 `maxFrameMs` 不得出现明显掉帧或卡顿尖峰。

### 3.6 FFmpeg 后期合成与封面

#### `await promo.compose(options)`

将多个分镜母带统一标准化为恒定帧率（CFR，默认 60fps）、H.264 `yuv420p` 视频流与 48kHz AAC 音频流，按硬切或 `xfade` 转场拼接，并按配置混入外部 BGM 或保留游戏原声，写出最终 MP4（启用 `-movflags +faststart`）与 `promo-work/output/<tag>/manifest.json`。

| 选项 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `clips` | 必填数组 | 参与合成的分镜列表（可传入 `promo.shot()` 返回对象、文件路径字符串，或带裁剪/音量参数的对象） |
| `output` | 字符串；默认 `'promo.mp4'` | 输出文件名，写入 `promo-work/output/<tag>/<output>` |
| `transition` | 字符串；默认 `'fade'` | 镜头衔接方式：`'none'` 为硬切；其余取值对应 FFmpeg `xfade` 转场名（如 `'fade'`、`'dissolve'`、`'wipeleft'`） |
| `transitionDuration` | 数值（秒）；默认 `0.4` | `xfade` 转场重叠时长（`transition: 'none'` 时忽略） |
| `bgm` | 文件路径；默认未设置 | 可选外部 BGM 音频文件路径（置于本地目录或 `promo-work/`，不提交进仓库） |
| `bgmVolume` | 数值；默认 `0.85` | BGM 混音音量系数 |
| `bgmFadeIn` | 数值（秒）；默认 `1.0` | BGM 开头淡入时长 |
| `bgmFadeOut` | 数值（秒）；默认 `2.0` | BGM 结尾淡出时长 |
| `gameAudioVolume` | 数值；默认 `0.6` | 开启 `--audio on` 时，游戏原声在混音中的音量系数 |
| `crf` | 整数；默认 `18` | `libx264` 视觉质量参数（数值越小画质越高、体积越大） |
| `preset` | 字符串；默认 `'slow'` | `libx264` 编码预设（如 `'slow'`、`'medium'`） |

#### `await promo.poster({ input, output = 'poster.png', atSec = 1 })`

从 `input` 指定的视频文件（通常为 `promo.compose()` 输出的最终成片路径）的 `atSec` 秒处抽取单帧封面图，保存至 `promo-work/output/<tag>/<output>`。

### 3.7 别墅室内场景与串门编排（`promo.interior`）

进入别墅室内三维场景后，通过 `promo.interior` 控制室内镜头、墙体剖切、灯具开关、庄园主家具互动及管理员串门节奏。所有方法均需在别墅室内场景已打开或即将挂载时调用。

#### 场景就绪、环境与角色互动

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.waitReady(opts?)` | 可选超时配置（如 `{ timeout }`） | 就绪后的室内场景状态 | 等待别墅室内三维场景（`HouseInteriorScene`）挂载并完成初始化，进入可交互、可录制状态 |
| `await promo.interior.setWallMode(mode)` | `mode`: `'half' \| 'full' \| 'low'` | 生效后的墙体模式 | 切换室内墙体剖切模式（`'half'` 半墙、`'full'` 全墙、`'low'` 低墙） |
| `await promo.interior.setLightsOn(on)` | `on`: `boolean` | 生效后的灯光开关状态 | 控制室内全部灯具总开关（`true` 开灯、`false` 关灯） |
| `await promo.interior.state()` | 无 | 室内场景状态快照对象 | 读取当前室内场景只读状态（包含镜头状态、墙体模式 `wallMode`、灯光开关 `lightsOn`、角色及串门概览等） |
| `await promo.interior.ownerAct(preferredIds)` | `preferredIds`: `string[]`（家具目录 ID 列表） | 触发结果对象或布尔状态 | 驱动室内庄园主按 `preferredIds` 顺序优先选取当前室内已摆放且可达的家具执行互动动作 |

#### 室内镜头编排（`promo.interior.camera`）

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.camera.get()` | 无 | `{ cx, cz, zoom, angle, ... }` | 读取当前室内三维镜头中心坐标、缩放倍率与方位角等视角参数 |
| `await promo.interior.camera.set(state)` | `{ cx?, cz?, zoom?, angle? }` | 更新后的镜头状态对象 | 瞬切室内镜头参数（仅覆写传入字段），用于分镜开拍前定机位 |
| `await promo.interior.camera.reset()` | 无 | 复位后的镜头状态对象 | 将室内镜头复位至当前房屋朝向 `houseTurn` 对应的默认初始视角 |
| `await promo.interior.camera.move(opts)` | `{ to, durationMs = 1500, easing = 'easeInOutCubic' }` | 结束时的镜头状态对象 | 在帧循环中按缓动曲线逐帧平滑过渡室内镜头至目标 `to`；支持 `linear`、`easeInOutCubic`、`easeOutCubic`、`easeInCubic`、`easeInOutSine` |

#### 管理员串门编排（`promo.interior.visit`）

管理员串门状态机阶段包括 `'off'`、`'receive'`、`'door'`、`'enter'`、`'greet'`、`'stay'`、`'farewell'`、`'guestToDoor'`、`'ownerToDoor'`、`'goodbye'`、`'leaving'`；共同互动种类包括 `'use'`（双人共用家具）、`'company'`（庄园主陪伴访客使用单人家具）与 `'talk'`（对话）。

| 接口 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `await promo.interior.visit.getState()` | 无 | 串门状态快照（含 `phase`、访客与互动信息） | 读取当前别墅串门控制器的实时阶段与访客状态 |
| `await promo.interior.visit.triggerNow(opts?)` | 可选触发参数（如指定访客角色） | 触发后的串门状态或结果 | 跳过随机等待倒计时，立即触发一名符合条件的管理员上门串门 |
| `await promo.interior.visit.preferJoint(kind)` | `kind`: `'use' \| 'company' \| 'talk'` | 设置生效状态 | 指定串门停留阶段优先执行的共同互动类型 |
| `await promo.interior.visit.setJointDelay(sec)` | `sec`: 非负数值（秒） | 设置生效状态 | 覆写串门期间共同互动之间的触发间隔秒数，用于收紧分镜节奏 |
| `await promo.interior.visit.triggerFarewell()` | 无 | 触发后的串门状态或结果 | 立即结束停留阶段并推进串门进入道别与送客离场流程 |
| `await promo.interior.visit.waitPhase(targetPhase, opts?)` | `targetPhase`: 阶段字符串或阶段数组；`opts`: 可选超时配置（如 `{ timeout }`） | 进入目标阶段时的串门状态快照 | 等待串门状态机进入指定阶段后返回，用于精准对齐开门、迎客、共同互动与道别分镜节点 |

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

  // 分镜 3：进入功能页面展示交互（通过 promo.t 取当前语言文案，支持多语言复用）
  await promo.setTime(14.0, { rate: 0 })
  const targetLabel = await promo.t('<词条键>')
  const shot3 = await promo.shot('03-gameplay-ui', async () => {
    await promo.tapText(targetLabel)
    await promo.settle()
    await promo.wait(1800)
    await promo.fadeTo(1, 500)
  })

  // 3. FFmpeg 后期合成（CFR 60fps H.264 yuv420p + 48kHz AAC + faststart）
  const finalVideo = await promo.compose({
    clips: [shot1, shot2, shot3],
    output: 'promo.mp4',
    transition: 'fade',
    transitionDuration: 0.4,
    // bgm: 'promo-work/assets/bgm.wav',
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
  - 视频流：H.264（`libx264`），像素格式 `yuv420p`，恒定帧率 CFR（与 `--fps` 一致，默认 `60` fps），默认 `crf: 18`、`preset: 'slow'`。
  - 音频流：AAC，采样率 `48000` Hz（当配置 `bgm` 或启用 `--audio on` 时混音输出）。

### 5.2 成片核对方法

录制与合成完成后，按以下三项完成验证：

1. **检查分镜帧率清单**：打开 `promo-work/output/<tag>/manifest.json`，逐镜核对 `telemetry.actualFps`、`telemetry.droppedFrames`、`telemetry.dropRatio` 与 `telemetry.maxFrameMs`。
2. **检查最终 MP4 封装参数**：
   ```sh
   ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,avg_frame_rate,sample_rate -of json promo-work/output/<tag>/promo.mp4
   ```
   确认视频流 `codec_name` 为 `h264`、`pix_fmt` 为 `yuv420p`、`r_frame_rate` 与 `avg_frame_rate` 均为目标帧率（默认 `60/1`），分辨率与 `--size` 一致；有音轨时确认 `codec_name` 为 `aac`、`sample_rate` 为 `48000`。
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
     - 镜头构图、主体位置、墙体模式与界面元素层级正确；
     - 无异常黑帧、裁切错位、贴图缺失或明显渲染瑕疵。
   - 发现任一问题时，必须修复脚本或参数后换新 `--tag` 或加 `--overwrite` 重拍并重新抽帧复审，全部确认通过后再交付。
