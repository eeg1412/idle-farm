---
name: farm-twitter-video
description: 将《放置庄园》宣传片或游戏视频压制为 X (Twitter) 平台兼容的高压缩 MP4 时使用。规定未指定规格前先询问单一目标方案、严禁一次性批量输出多套规格、默认 GPU 硬件加速压制、三档预设与 --max-mb 精确控体积、竖屏自适应、项目本地 FFmpeg 与零 C 盘临时文件、压后 ffprobe 自动校验及 Git 隔离规范。
---

# X (Twitter) 高压缩视频压制

本技能规定使用项目通用压制脚本 `scripts/compress-twitter-video.mjs` 将《放置庄园》宣传片或任意游戏视频压制为 X (Twitter) 高兼容、高压缩 MP4 的交互流程、规格标准、工具链联动与压后校验要求。所有路径均以仓库根目录为准。

## 核心硬性规范

1. **未指定选项时先询问用户，禁止一次性批量压出多套规格**
   - 当用户要求将宣传片或视频压制为 X (Twitter) 格式，且请求中**未明确指定压缩档位或目标体积**时，必须先向用户列出下方三档预设（写明最大分辨率、帧率上限与压缩倾向）及 `--max-mb <N>` 控体积模式，请用户选定**单一目标方案**；获得用户确认后再执行压制。
   - **严禁未经用户要求一次性批量压制多个规格文件**。
   - 若用户在请求中已明确指定档位（`hq`、`balanced` 或 `tiny`）或明确目标体积上限（如「压到 10MB 以内」），直接按该单一规格执行，不反问。
2. **X (Twitter) 兼容规格与高度压缩标准（不限时长）**
   - **不限时长**：不对源视频时长做限制或截断，兼容普通账号与 X Premium 任意时长视频。
   - **固定输出编码与封装标准**：输出为 X 平台高度兼容的 MP4：
     - 视频编码：H.264（默认 GPU 硬件编码器，无可用 GPU 时回退 `libx264`），High Profile `@4.2`；
     - 像素格式：8-bit `yuv420p`；
     - 画面尺寸与比例：`setsar=1`、输出宽高均为偶数；
     - GOP 结构：2 秒闭 GOP；
     - 帧率：`<= 60 fps`（不高于源片帧率，不强行插帧）；
     - 音频：AAC-LC、`48000 Hz`、立体声、`<= 128 kbps`（传入 `--mute` 时输出纯画面无音轨）；
     - 流式播放头：`-movflags +faststart`。
   - **默认 GPU 硬件加速压制**：
     - 默认以 `--encoder auto` 运行：通过 1 帧实测自动优先选用本机可用 GPU H.264 硬件编码器（Windows／Linux 顺序为 `h264_nvenc` → `h264_amf` → `h264_qsv`，macOS 优先 `h264_videotoolbox`），仅当无可用硬件编码器时自动回退至 CPU `libx264`。
     - `h264_nvenc` 默认使用 `-preset p7 -tune hq -rc vbr -multipass fullres -spatial-aq 1 -temporal-aq 1 -rc-lookahead 32` 兼顾极速与高压缩画质；`--max-mb` 模式下 GPU 编码器执行硬件单遍多通精确控码率（无需磁盘 2-pass 日志），CPU `libx264` 执行项目同盘 `.tmp/` 磁盘 2-pass。
     - 支持 `--encoder <auto|gpu|nvenc|amf|qsv|videotoolbox|cpu>` 显式切换（追求极限小体积／微幅画质提升时显式传入 `--encoder cpu`）。
   - **竖屏自适应**：源片为竖屏（`height > width`）且未传入 `--size` 时，预设的最大画框自动转置为竖屏尺寸（如 `720×1280`、`1080×1920`），保留原始纵横比且不放大低分辨率源片。
3. **零 C 盘占用、项目本地 FFmpeg 与 Git 隔离**
   - 通用压制脚本为纯 Node.js `.mjs`：`scripts/compress-twitter-video.mjs`（入库管理，零新增 npm 依赖，严禁新增 `.py` 文件）。
   - 脚本复用 `scripts/lib/promo-recorder/ffmpeg.mjs` 的工具解析顺序，优先调用项目本地 `.tools/ffmpeg/bin/`（仅次于显式传入的 `--ffmpeg` 参数，优先于 `FFMPEG_PATH` 环境变量与系统 `PATH`）。若项目本地缺失 FFmpeg，先按 [farm-install-ffmpeg](../farm-install-ffmpeg/SKILL.md) 执行 `node scripts/install-ffmpeg.mjs` 安装。
   - CPU `libx264` 的 2-pass 临时日志文件固定写入输出文件同目录 `.tmp/`（位于项目盘，禁止使用系统 C 盘临时目录），并在压制完成或异常退出时自动删除；GPU 编码器在 `--max-mb` 模式下不生成磁盘 2-pass 日志。
   - 默认输出路径为输入文件同目录 `<原名>-twitter.mp4`。当输入位于 `promo-work/output/<tag>/` 时，默认输出自动受 `.gitignore` 忽略；所有压制产物严禁提交到 git。
4. **压后自动核对与交付报告**
   - 压制脚本执行完毕后自动调用 `ffprobe` 校验输出视频编码（`h264`）、像素格式（`yuv420p`）、偶数尺寸、帧率（`<= 60`）与音轨参数，并输出压前／压后体积、压缩比及实际使用的编码器。
   - 向用户交付时，明确报告输出文件路径、实际文件体积、压缩比、实际使用的编码器（如 `h264_nvenc (GPU)` 或 `libx264 (CPU)`）与编码规格。

## 三档标准预设与精确控体积模式

| 选项 | 适用场景 | 最大分辨率（横/竖） | 帧率上限 | 编码与码率策略（默认 GPU，无 GPU 回退 CPU `slow`） | 音频 |
| --- | --- | --- | --- | --- | --- |
| `balanced`（推荐默认项） | 推特时间线兼顾清晰度与高压缩率 | `1280×720` / `720×1280` | `60 fps` | 恒定质量 `24`（GPU VBR CQ / CPU CRF）+ VBV 上限 `2.8 Mbps` | AAC `96 kbps` |
| `hq` | 保留 1080p 细节的高画质压缩 | `1920×1080` / `1080×1920` | `60 fps` | 恒定质量 `23`（GPU VBR CQ / CPU CRF）+ VBV 上限 `4.5 Mbps` | AAC `128 kbps` |
| `tiny` | 追求极致小体积与快速上传 | `1280×720` / `720×1280` | `30 fps` | 恒定质量 `26`（GPU VBR CQ / CPU CRF）+ VBV 上限 `1.6 Mbps` | AAC `96 kbps` |
| `--max-mb <N>` | 严格控制最终文件不超过指定 MB | 沿用所选预设（默认 `balanced`）或 `--size` | 沿用所选预设或 `--fps` | GPU 硬件单遍多通／CPU 磁盘 **2-pass** 精确目标码率（预留 4% 封装余量） | 沿用预设或 `--audio-bitrate` / `--mute` |

## CLI 命令与参数

```sh
# 按三档预设执行高压缩压制（默认 --encoder auto 优先 GPU）
node scripts/compress-twitter-video.mjs <input.mp4> --preset <hq|balanced|tiny> [options]

# 按目标体积上限执行精确控体积压制（GPU 硬件单遍多通 / CPU 磁盘 2-pass）
node scripts/compress-twitter-video.mjs <input.mp4> --max-mb <N> [--preset <hq|balanced|tiny>] [options]
```

| 参数 | 说明 |
| --- | --- |
| `--preset <hq\|balanced\|tiny>` | 指定压缩预设。与 `--max-mb` 同用时提供最大分辨率、帧率与音频基线（未指定时默认 `balanced`）。 |
| `--max-mb <N>` | 启用精确控体积模式，目标最终文件不超过 `N` MB（预留 4% 封装余量）；GPU 走硬件单遍多通，CPU `libx264` 走磁盘 2-pass。 |
| `--encoder <auto\|gpu\|nvenc\|amf\|qsv\|videotoolbox\|cpu>` | 指定 H.264 编码器；默认 `auto`（1 帧实测优先 GPU，不可用时回退 CPU `libx264`）。追求极限小体积／微幅画质提升时可显式传入 `cpu`。 |
| `-o, --output <path>` | 指定输出文件路径；省略时写入输入文件同目录 `<原名>-twitter.mp4`。 |
| `--overwrite` | 输出路径已存在文件时允许覆盖。 |
| `--size <WxH>` | 显式指定最大输出画框尺寸，覆盖预设默认分辨率及竖屏自动转置。 |
| `--fps <n>` | 显式指定输出帧率上限（不超过 `60` 且不高于源片帧率）。 |
| `--crf <n>` | 显式覆盖预设模式下的质量参数（GPU 对应 CQ／QP，CPU 对应 CRF）。 |
| `--audio-bitrate <kbps>` | 指定音频 AAC 码率（单位 `kbps`，上限 `128`），覆盖预设音频码率。 |
| `--mute` | 去除音轨，输出纯画面 MP4。 |
| `--ffmpeg <path>` | 显式指定 `ffmpeg` 可执行文件路径。 |
| `-h, --help` | 输出命令行参数与用法说明。 |

## 执行流程

1. **确认单一目标方案**：核对输入视频路径。若用户未明确指定压缩档位（`hq` / `balanced` / `tiny`）或目标体积上限（`--max-mb`），先向用户展示预设表与控体积选项，待用户选定单一方案后再继续。
2. **检测项目本地 FFmpeg**：运行 `node scripts/install-ffmpeg.mjs --check`；返回非零状态码时，先按 [farm-install-ffmpeg](../farm-install-ffmpeg/SKILL.md) 执行 `node scripts/install-ffmpeg.mjs` 完成安装。
3. **执行压制与自动校验**：按选定单一方案运行 `node scripts/compress-twitter-video.mjs`（默认 `--encoder auto` 优先 GPU 压制），确认退出码为 `0` 且脚本内置 `ffprobe` 校验全部通过、临时目录 `.tmp/`（如启用 CPU 2-pass）已清理。
4. **交付结果**：向用户报告输出文件路径、压前与压后文件体积、压缩比、实际使用的编码器（如 `h264_nvenc (GPU)` 或 `libx264 (CPU)`）以及输出视频编码规格，确保产物不加入 git 提交。
