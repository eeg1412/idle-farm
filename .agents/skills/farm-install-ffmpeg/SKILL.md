---
name: farm-install-ffmpeg
description: 在《放置庄园》项目目录内（.tools/ffmpeg/bin/）安装与检测官方安全版 FFmpeg 与 FFprobe 时使用。强制执行零 C 盘临时文件、官方源下载、SHA256 严格校验及与宣传片录制工具的联动规则。
---

# 项目本地 FFmpeg 安装与检测

本技能规定《放置庄园》项目本地 FFmpeg／FFprobe 二进制工具的安装位置、零 C 盘临时文件约束、官方下载源与 SHA256 强制校验流程，以及与 [farm-promo-video](../farm-promo-video/SKILL.md) 录制工具链的联动方式。所有路径均以仓库根目录为准。

## 硬性规范

1. **项目本地安装目录与 Git 隔离**
   - 二进制文件固定安装至 `.tools/ffmpeg/bin/`（Windows 为 `ffmpeg.exe`、`ffprobe.exe` 及压缩包内随附的 `LICENSE`）。
   - 安装元信息固定写入 `.tools/ffmpeg/install-meta.json`，记录来源 URL、校验来源、期望与实际 SHA256、安装时间、`ffmpeg -version` 首行及 `ffprobe -version` 首行。
   - `.tools/` 已在 `.gitignore` 中忽略，禁止将 `.tools/` 下的任何二进制文件、缓存压缩包或元信息提交到 git。
2. **零 C 盘空间与临时文件占用**
   - 下载缓存固定位于项目目录内 `.tools/.tmp/`，禁止使用系统临时目录（`$env:TEMP`、`$env:TMP` 或 `os.tmpdir()`）。
   - 安装完成或异常中止时，脚本在 `finally` 阶段立即删除下载压缩包及整个 `.tools/.tmp/` 目录。
   - Windows 解压通过 PowerShell 调用 .NET `System.IO.Compression.ZipFile::OpenRead()` 直接按流逐个提取 `ffmpeg.exe`、`ffprobe.exe` 和 `LICENSE`（若存在）到 `.tools/ffmpeg/bin/`，并将子进程环境变量 `TEMP`、`TMP`、`TMPDIR` 重定向至 `.tools/.tmp/`，不向 C 盘写入任何临时文件。
3. **官方来源与 SHA256 强制校验**
   - 默认下载源固定为 FFmpeg 官网（ffmpeg.org）官方推荐的 Windows 发布构建：Gyan.dev `ffmpeg-release-essentials.zip`（`https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip`），并同步拉取其官方校验文件（`https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip.sha256`）。
   - 通过 `--url <zipUrl>` 与 `--sha256 <hex|url>` 覆盖内网镜像或固定版本时，同样必须通过 SHA256 校验；未指定 `--sha256` 时默认请求 `<zipUrl>.sha256`，校验文件缺失则报错中止。
   - 脚本使用 Node.js 原生 `fetch()`、`node:stream` 与 `node:crypto` 在流式写入期间同步计算 SHA256，并与期望摘要严格比对。摘要不匹配时立即删除下载文件与 `.tools/.tmp/` 并以非零状态码退出，严禁解压或执行。
4. **纯 Node.js 实现与平台边界**
   - 安装脚本为纯 Node.js `.mjs`（`scripts/install-ffmpeg.mjs`），不新增任何 npm 依赖，不创建 `.py` 文件。
   - 自动下载解压流程适用于 Windows（`win32`）。非 Windows（macOS／Linux）环境下，`--check` 照常检测 `.tools/ffmpeg/bin/ffmpeg` 与 `ffprobe`；需安装时手动将可执行文件放入 `.tools/ffmpeg/bin/`，或使用系统包管理器安装后通过 `--ffmpeg`／`FFMPEG_PATH` 指定路径。

## CLI 命令

```sh
# 离线检测项目本地 FFmpeg 是否已就绪（不发起网络请求）
node scripts/install-ffmpeg.mjs --check

# 默认安装：已就绪时直接返回成功，未安装时执行下载、SHA256 校验、解压与清理
node scripts/install-ffmpeg.mjs

# 强制重新下载并覆盖现有 .tools/ffmpeg/
node scripts/install-ffmpeg.mjs --force

# 指定镜像或固定版本并显式提供 SHA256 摘要或校验文件 URL
node scripts/install-ffmpeg.mjs --url <zipUrl> --sha256 <hex|url>

# 查看命令行参数说明
node scripts/install-ffmpeg.mjs --help
```

- `--check` 与 `--force` 互斥，同时传入时报错退出。
- 执行默认安装或 `--force` 需要外网访问权限（默认源位于 `www.gyan.dev`）。

## 与 `farm-promo-video` 的联动

- `promo-recorder`（`scripts/lib/promo-recorder/ffmpeg.mjs`）在解析 `ffmpeg` 与 `ffprobe` 时，优先查找项目本地 `.tools/ffmpeg/bin/`（仅次于显式传入的 `--ffmpeg` 参数与 `FFMPEG_PATH` 环境变量，优先于系统 `PATH` 与全局目录）。
- 执行 `farm-promo-video` 宣传片录制与后期合成前，先运行 `node scripts/install-ffmpeg.mjs --check` 核对本地二进制状态；返回非零退出码时执行 `node scripts/install-ffmpeg.mjs` 完成安装，再运行 `scripts/record-promo.mjs`。
