---
name: farm-promo-video
description: 为《放置庄园》制作高画质 60fps 游戏内宣传片与实机演示视频时使用。规定后台无头硬件 GPU 录制、双画布游戏内流式录屏、通用导演脚本与一次性分镜隔离、FFmpeg 后期剪辑混音及 git 隔离规范。
---

# 宣传片制作与游戏内录制

本技能规范《放置庄园》宣传片、实机演示与版本预告视频的录制、运镜、后期剪辑与产物管理。所有路径均以仓库根目录为准，完整接口、脚本模板与 FFmpeg 合成参数见 [导演 API 与后期参考](references/director-api.md)。

## 硬性规范

1. **高画质 60fps 游戏内录制**
   - 默认分辨率 `1920x1080`（横屏 16:9）；竖屏 9:16 规格使用 `--size 1080x1920`。宽高必须为正偶数。
   - 画面画质固定为高画质档（`high`），目标帧率默认 `60` fps（可配范围 `24–120`）。
   - 录制链路在游戏页面内完成：按 `--ui` 模式将三维场景画布、可选 `src/gl-ui` 界面画布及宣传片字幕／转场叠层同帧合成到独立录制画布，再由 `captureStream(fps)` 与 `MediaRecorder` 流式写出分镜母带。
2. **严禁逐帧截图**
   - 禁止通过 Playwright `page.screenshot()`、浏览器截屏循环或任意逐帧导图再拼视频的方案制作宣传片。
3. **后台无感执行，禁止调起可见浏览器窗口**
   - 录制全程在无头硬件 GPU Chromium（`headless: true`）后台执行，不得弹出可见浏览器窗口。
   - 录制宿主自行启停独立 Vite 开发服务器与隔离的浏览器上下文，不得占用、修改或关闭用户正在运行的开发服务器及浏览器存档。
   - 无头环境无法启用硬件 GPU（回退到 SwiftShader 软件渲染）时，宿主默认中止并报错退出，不静默产出低帧率卡顿视频。`--allow-sw` 仅限本地调试功能链路时显式启用，正式出片严禁启用。
4. **工具、依赖与脚本语言边界**
   - 不新增任何 npm 依赖包，复用仓库已有的 `vite`、`playwright-core` 与本机 Chrome。
   - 后期剪辑、分镜拼接、转场、混音、标准 MP4 封装与封面抽取统一调用本机 `ffmpeg` / `ffprobe`。二进制文件不提交进仓库，解析优先级固定为 `--ffmpeg` → 项目本地 `.tools/ffmpeg/bin/` → 环境变量 `FFMPEG_PATH` → 系统 `PATH`。未安装时使用 `farm-install-ffmpeg` 技能运行 `node scripts/install-ffmpeg.mjs` 安装至项目目录 `.tools/ffmpeg/bin/`（不占用 C 盘空间且已被 `.gitignore` 忽略）。
   - FFmpeg 后期合成默认启用 `--encoder auto`，自动探测并优先使用本机可用 GPU 硬件 H.264 编码器（`h264_nvenc` → `h264_amf` → `h264_qsv`／macOS `h264_videotoolbox`），无可用硬件编码器时自动回退 CPU `libx264`；支持通过 `--encoder gpu|nvenc|amf|qsv|videotoolbox|cpu` 显式指定。
   - 仓库禁止新增 `.py` 文件；通用录制宿主与一次性宣传片导演脚本一律使用 Node.js `.mjs`。
5. **代码二分与 Git 隔离铁律**
   - **通用代码（入库）**：`scripts/record-promo.mjs` 与 `scripts/lib/promo-recorder/`（`client.mjs`、`director.mjs`、`ffmpeg.mjs`），承载所有宣传片共用的无头录制宿主、游戏内双画布合成录制器、平滑运镜／时间／天气控制与 FFmpeg 后期合成能力。只有跨宣传片复用的能力才写入通用代码。
   - **本次宣传片专用代码（用完即删，不入库）**：具体某支宣传片的分镜脚本、镜头坐标、定制存档布局、字幕文案、BGM 混音配置，必须写入 `promo-work/scripts/<campaign>.mjs`（已由 `.gitignore` 忽略），严禁放入 `scripts/` 或提交到 git；出片完成后可随时删除。
   - **成片与录制母带（不入库）**：分镜母带 `promo-work/output/<tag>/raw/`、最终 MP4 成片 `promo-work/output/<tag>/*.mp4`、封面图与录制帧率清单 `promo-work/output/<tag>/manifest.json`，全部输出至 `promo-work/`（已由 `.gitignore` 忽略），严禁提交到 git。
   - **零侵入游戏源码**：录制钩子仅通过 `scripts/record-promo.mjs` 的内存 Vite 插件在运行期注入，禁止为制作宣传片直接修改 `src/` 业务逻辑或正式构建产物。
6. **清屏与防弹窗遮挡**
   - 通过 `promo.seedSave` / `promo.grant` 批量解锁图鉴、升满科技、建造建筑或摆放家具时，必须在写档前完成任务与成就奖励静默结算（`settleTaskRewards` 与 `settleDailyTasks`；`promo.seedSave` 默认 `settleRewards: true` 自动执行），禁止将未结算奖励带入录制会话触发「任务奖励 · 成就达成」全屏弹窗（`reward-notice`）遮挡画面。
   - `promo.open()` 与 `promo.shot()` 默认启用 `keepRewards: false`，自动清理残留的 `reward-notice` 弹窗；仅当某分镜专门拍摄奖励弹窗本身时才显式传入 `{ keepRewards: true }`。
7. **默认隐藏游戏画面 UI**
   - 宣传片默认以 `--ui off` 运行（`promo.setUiMode('off')`），录制画布仅采集纯三维游戏世界画面与宣传片字幕／转场叠层，不叠加顶部信息栏、金币／铂金币栏、菜单按钮、半墙／开灯／重置视角／装修按钮及底部导航按钮。
   - 仅当某个镜头需要保留角色头顶情境气泡（如家政机器人迎宾气泡）时，在该镜切换为 `promo.setUiMode('bubbles')`（保留情境气泡，继续隐藏四周 HUD 按钮）；仅当专门展示游戏菜单／功能界面交互时，才显式启用 `--ui on` 或在该镜切换为 `promo.setUiMode('on')`。
8. **帧率稳定门禁与预热**
   - 禁止在页面刚加载、切换路由、进入室内场景或大幅切机位后的着色器编译与纹理上传抖动期直接开始录制。
   - `promo.open()` 在帧率稳定检测前自动执行一次静默内存编码器预热（`warmEncoder`，预热 `captureStream` GPU 回读与 `MediaRecorder` 编码线程池，不落盘），并触发大地图微幅预热重绘以消化首动 `Backdrop`／阴影缓存重建。
   - `promo.open()` 与 `promo.shot()` 默认启用 `waitStable: true`：启动 `MediaRecorder` 前先在 `app.ticker` 预热双画布合成通路并实时监测帧间隔，须在最低预热时长（默认 `300 ms`）后连续达到稳定窗口（默认连续 `30` 帧单帧间隔均 `<= (1000 / targetFps) × 1.35` ms，60fps 下 `<= 22.5 ms`，等待上限 `8000 ms`）才正式开录；等待结果记录在 `manifest.json` 各分镜的 `stability` 字段中。
   - `promo.shot()` 默认启用 `prerollMs: 400`（在 `MediaRecorder` 启动后先稳态空录 `400 ms` 再执行分镜动作），并在 `promo.compose()` 未显式指定 `trimStart` 时自动按 `prerollSec` 裁掉每镜开头起步段，消除首帧时间戳抖动与开局卡顿；抢拍加载幕淡出瞬间（如 `03-welcome-home`）显式传 `prerollMs: 0`。
   - 仅当某镜必须紧接加载幕淡出瞬间抢拍开场动画（如进门迎宾第 0 秒）时，才允许显式传入缩短窗口（`stableOpts: { consecutiveFrames: 10, minWarmupMs: 0 }`）或 `waitStable: false`。
9. **游戏内 BGM 后期统一铺底（音画分离）**
   - 宣传片默认配乐选用《放置庄园》游戏内置 BGM（`src/content/page-bgm.ts` 曲目池：`field`、`tasks`、`management`、`research`、`warehouse`、`merchant`、`processing`、`orders`、`livestock`、`fish`，默认 `field`，支持 `random` 随机选取），但**禁止在实时录屏阶段录制游戏内正在播放的 BGM**（避免多镜头剪辑、切场景与转场造成音乐断音、错拍或重影）。
   - 录制阶段默认 `--audio off` 仅录纯画面；若需保留游戏内交互音效／环境音而开启 `--audio on`，`promo.seedSave` 默认关闭实时音乐（`world.settings.music = 0`）仅保留音效（`world.settings.sound = 80`）。
   - 后期合成阶段 `promo.compose()` 默认调用内置离线合成器（`OfflineAudioContext` 复刻游戏原生 `farm-audio.ts` 声学参数）将选定游戏 BGM 渲染为 48 kHz 立体声整轨 WAV，交由 FFmpeg 统一铺底、淡入淡出并按需与游戏音效混音输出 AAC 音轨；仅当显式指定 `--bgm none` / `bgm: 'none'` 时输出无配乐版本，或指定本地文件路径时改用外部 BGM。

## 目录与所有权边界

| 路径 | 归属类型 | Git 状态 | 内容说明 |
| --- | --- | --- | --- |
| `scripts/record-promo.mjs` | 通用宿主 | 入库 | CLI 入口、内存 Vite 插件注入、无头硬件 GPU 浏览器生命周期与产物编排 |
| `scripts/lib/promo-recorder/client.mjs` | 通用模块 | 入库 | 页面内双画布合成、`captureStream` + `MediaRecorder` 流式录屏与帧率遥测 |
| `scripts/lib/promo-recorder/director.mjs` | 通用模块 | 入库 | 存档构造、昼夜与天气控制、60fps 平滑运镜、叠层淡入淡出与界面交互 |
| `scripts/lib/promo-recorder/ffmpeg.mjs` | 通用模块 | 入库 | 分镜 CFR 标准化、`xfade`/硬切拼接、BGM 与原声混音、MP4 封装与封面抽取 |
| `promo-work/scripts/<campaign>.mjs` | 本次专用 | 忽略 | 单支宣传片的一次性导演脚本、镜头坐标、定制存档与剪辑配置 |
| `promo-work/output/<tag>/raw/` | 录制母带 | 忽略 | 各分镜原始流式录制文件（`<shot>.<ext>`） |
| `promo-work/output/<tag>/` | 成片与清单 | 忽略 | 最终成片 `*.mp4`、封面图 `poster.png`、录制清单 `manifest.json` 与关键帧自检图 `review-frames/` |

## 制作标准工作流

1. **明确宣传片规格**
   - 在写脚本前确定画幅（`1920x1080` 或 `1080x1920`）、目标总时长、界面语言（`--locale`）、分镜表（镜头起止状态、昼夜时刻、天气、运镜路径）、配乐方案（`--bgm`，默认游戏内置 `field`，支持 `src/content/page-bgm.ts` 曲目 ID、`random`、本地音频文件路径或 `none`）以及是否录制游戏交互音效／环境音（`--audio off|on`，禁止录制实时游戏 BGM）。
   - 保持 `--ui off`（默认隐藏游戏画面 UI，仅在情境气泡镜头切换 `'bubbles'` 或菜单展示镜头切换 `'on'`）与 `--dev-ui off`（默认隐藏大地图开发测试扳手按钮）；只有在用户明确要求录制开发面板时才启用 `--dev-ui on`。
2. **核对通用能力边界**
   - 检查 `scripts/record-promo.mjs` 与 `scripts/lib/promo-recorder/` 是否已具备所需录制、导演与合成能力。
   - 仅当缺失的是跨宣传片通用的基础设施能力时，才扩展通用模块；所有与本次宣传片绑定的分镜编排、布景存档、镜头参数与文案配置全部留在 `promo-work/scripts/<campaign>.mjs`。
3. **编写一次性导演脚本**
   - 在 `promo-work/scripts/<campaign>.mjs` 中默认导出 `export default async function (promo) { ... }`。
   - 按「准备定制存档（`promo.seedSave` / `promo.grant`）→ 打开场景（`promo.open`）→ 逐镜编排与录制（`promo.shot`）→ 合成成片与后期铺底配乐（`promo.compose`，默认离线合成游戏内置 BGM；按需显式调用 `promo.renderGameBgm`）→ 抽取封面（`promo.poster`，按需）」组织脚本。
   - 界面文案点击优先经 `await promo.t(key, params)` 取当前语言词条，再交给 `promo.tapText(...)`，确保同一导演脚本可直接切换 `--locale` 录制多语言版本。
4. **后台无感运行与质量核对**
   ```sh
   node scripts/record-promo.mjs promo-work/scripts/<campaign>.mjs --tag <tag>
   ```
   - 运行结束后读取 `promo-work/output/<tag>/manifest.json`，逐镜核对 `stability.stable`（确认开录前已完成预热并通过帧率稳定门禁）与 `telemetry`（确认 `actualFps` 接近目标 `targetFps`（默认 60）、无高 `dropRatio` 与异常长帧 `maxFrameMs`）。
   - 对最终 MP4 运行 `ffprobe` 核对分辨率、恒定帧率（CFR 60fps）、像素格式（`yuv420p`）、视频编码（H.264）、音频编码与采样率（默认含 48 kHz AAC 后期铺底 BGM 音轨；仅 `--bgm none` 且 `--audio off` 时无音轨）及总时长。
   - **成片关键帧视觉自检**：合成成片后，必须使用项目本地 `ffmpeg` 从最终 MP4 抽取各分镜关键帧静态图输出至 `promo-work/output/<tag>/review-frames/`（已被 `.gitignore` 忽略），再用视觉能力逐张审阅，逐项确认无奖励弹窗／提示遮挡、非交互镜头无残留游戏 HUD 按钮、镜头构图正确、无黑帧或明显瑕疵后再交付；发现问题须修复后换新 `--tag` 或显式加 `--overwrite` 重拍并复审。
5. **局部返工与交付收尾**
   - 局部调整镜头时，仅修改对应分镜段落或 `promo.compose()` 剪辑与混音参数，换新 `--tag` 或显式加 `--overwrite` 重跑。
   - 交付给用户成片路径与核对数据后，保留或删除 `promo-work/` 下的本地文件；禁止强制向 git 添加 `promo-work/` 下的任何脚本、母带或成片。

## CLI 与导演 API 速查

### 常用命令

```sh
# 16:9 横屏 1080p 60fps（默认 --encoder auto 优先 GPU 硬件压制）
node scripts/record-promo.mjs promo-work/scripts/launch-trailer.mjs --tag launch-v1

# 9:16 竖屏短视频，显式指定 GPU 硬件编码并覆盖旧标签
node scripts/record-promo.mjs promo-work/scripts/short-vertical.mjs --tag short-v1 --size 1080x1920 --encoder gpu --overwrite

# 录制英文版、后期铺入指定游戏内置 BGM 并保留游戏音效（实时音乐关闭），显式指定 ffmpeg
node scripts/record-promo.mjs promo-work/scripts/launch-trailer.mjs --tag launch-en --locale en-US --bgm management --audio on --ffmpeg C:\tools\ffmpeg\bin\ffmpeg.exe
```

### 核心接口一览

| 分组 | 接口 | 职责 |
| --- | --- | --- |
| 只读属性 | `promo.page`、`promo.size`、`promo.fps`、`promo.locale`、`promo.uiMode`、`promo.bgm`、`promo.encoder`、`promo.tag`、`promo.outputDir`、`promo.rawDir`、`promo.shots` | 访问当前页面实例、分辨率、帧率、语言、UI 显示模式、默认 BGM 配置、编码器策略、输出目录与已录制分镜列表 |
| 存档与开屏 | `promo.seedSave(mutatorFn, args, opts)`、`promo.grant(opts)`、`promo.open(hash, opts)` | 写入跳过引导并默认静默结算奖励的隔离存档、构造满解锁存档、打开页面并等待 `openingReady` |
| 环境与叠层 | `promo.setTime(hour, opts)`、`promo.clearTime()`、`promo.setWeather(rain)`、`promo.clearWeather()`、`promo.setUiMode(mode)`、`promo.setOverlay(opts)`、`promo.fadeTo(alpha, durationMs)`、`promo.showCaption(caption, opts)`、`promo.hideCaption(opts)`、`promo.captionTo(alpha, durationMs, easing)` | 锁定或推进昼夜日照、设置晴雨、切换 UI 显示模式（`off`/`bubbles`/`on`）、控制黑场淡入淡出与叠层字幕淡入淡出 |
| 镜头编排 | `promo.camera.get()`、`promo.camera.set(state)`、`promo.camera.home()`、`promo.camera.focus(x, z)`、`promo.camera.move({ to, durationMs, easing })` | 读取、瞬切与 60fps 逐帧缓动控制大地图三维镜头 |
| 室内编排 | `promo.interior.waitReady()`、`promo.interior.camera.{get,set,reset,move}`、`promo.interior.setWallMode(mode)`、`promo.interior.setLightsOn(on)`、`promo.interior.state()`、`promo.interior.ownerAct(preferredIds)`、`promo.interior.parkRobot({ x, z, act, sec, faceYaw })`、`promo.interior.releaseRobot()`、`promo.interior.visit.{getState,triggerNow,preferJoint,setJointDelay,triggerFarewell,waitPhase}` | 等待别墅室内三维场景就绪、控制室内镜头／墙体模式／灯光开关、读取室内状态、触发庄园主互动、调度或释放室内机器人工作位及编排管理员串门流程 |
| 界面与同步 | `promo.wait(ms)`、`promo.settle(opts)`、`promo.waitStableFps(opts)`、`promo.tap(x, y)`、`promo.tapText(wanted, opts)`、`promo.texts()`、`promo.t(key, params)`、`promo.dismissRewards()` | 等待画面与帧率稳定、按文字或坐标点击画布控件、关闭奖励弹窗 |
| 分镜录制 | `promo.shot(name, fn, opts)` | 游戏内双画布流式录制单镜母带并输出帧率遥测 |
| 后期合成 | `promo.renderGameBgm(opts)`、`promo.compose(opts)`、`promo.poster(opts)` | 离线渲染游戏内置 BGM 整轨 WAV、标准化 CFR 60fps、拼接转场、后期统一铺底混音、封装 MP4 与抽取封面图 |

完整参数签名、默认值、返回结构、一次性脚本模板与 FFmpeg 编码参数见 [references/director-api.md](references/director-api.md)。
