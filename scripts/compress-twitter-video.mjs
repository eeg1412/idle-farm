#!/usr/bin/env node
// Pure Node.js CLI to compress promo videos into X (Twitter) compliant MP4 files
// using local FFmpeg/FFprobe (zero extra npm dependencies, zero OS temp dir writes).
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, rm, rmdir, stat } from 'node:fs/promises'
import { dirname, join, parse, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildH264VideoArgs,
  probeMedia,
  resolveFfmpeg,
  resolveFfprobe,
  resolveVideoEncoder,
} from './lib/promo-recorder/ffmpeg.mjs'

export const ENCODER_MODES = Object.freeze([
  'auto',
  'gpu',
  'nvenc',
  'amf',
  'qsv',
  'videotoolbox',
  'cpu',
])

export const PRESETS = Object.freeze({
  hq: Object.freeze({
    name: 'hq',
    width: 1920,
    height: 1080,
    fps: 60,
    crf: 23,
    maxrateK: 4500,
    bufsizeK: 9000,
    x264Preset: 'slow',
    audioBitrateK: 128,
    summary: '1080p60 (竖屏 1080x1920), CRF 23, VBV 4500k/9000k, AAC 128k — 高清高质感',
  }),
  balanced: Object.freeze({
    name: 'balanced',
    width: 1280,
    height: 720,
    fps: 60,
    crf: 24,
    maxrateK: 2800,
    bufsizeK: 5600,
    x264Preset: 'slow',
    audioBitrateK: 96,
    summary: '720p60 (竖屏 720x1280), CRF 24, VBV 2800k/5600k, AAC 96k — 画质与体积均衡',
  }),
  tiny: Object.freeze({
    name: 'tiny',
    width: 1280,
    height: 720,
    fps: 30,
    crf: 26,
    maxrateK: 1600,
    bufsizeK: 3200,
    x264Preset: 'slow',
    audioBitrateK: 96,
    summary: '720p30 (竖屏 720x1280), CRF 26, VBV 1600k/3200k, AAC 96k — 极致小体积',
  }),
})

const MIN_2PASS_VIDEO_KBPS = 300
const CONTAINER_OVERHEAD_RATIO = 0.96

function sameFilePath(a, b) {
  const ra = resolve(a)
  const rb = resolve(b)
  return process.platform === 'win32' ? ra.toLowerCase() === rb.toLowerCase() : ra === rb
}

function formatPresetsBlock() {
  return [
    '可选预设档位 (--preset):',
    ...Object.values(PRESETS).map(p => `  - ${p.name.padEnd(8)} : ${p.summary}`),
  ].join('\n')
}

export function formatHelp() {
  return [
    '用法:',
    '  node scripts/compress-twitter-video.mjs <input-video> --preset <hq|balanced|tiny> [options]',
    '  node scripts/compress-twitter-video.mjs <input-video> --max-mb <N> [--preset <hq|balanced|tiny>] [options]',
    '',
    '说明:',
    '  将宣传片压制为 X (Twitter) 高兼容、高压缩比 MP4 (H.264 High@4.2, yuv420p, 2s 闭 GOP, faststart, AAC-LC 48kHz)。',
    '  默认优先使用本机可用 GPU 硬件编码器 (--encoder auto)，不可用时自动回退至 CPU (libx264)。',
    '  必须至少指定 --preset 或 --max-mb 之一；仅传 --max-mb 时基础分辨率/帧率/音频默认采用 balanced 档。',
    '  本脚本不对视频时长设上限或拦截。',
    '',
    formatPresetsBlock(),
    '',
    '选项:',
    '  --preset <hq|balanced|tiny>  压缩预设档位',
    '  --max-mb <N>                 目标体积上限 (正数 MB)；GPU 使用硬件多通直出，CPU 使用 2-pass 精确控码率',
    '  --encoder <mode>             编码器模式: auto|gpu|nvenc|amf|qsv|videotoolbox|cpu (默认 auto，优先 GPU)',
    '  -o, --output <path>          输出 MP4 路径 (默认在源片同目录生成 <原文件名>-twitter.mp4)',
    '  --overwrite                  允许覆盖已存在的输出文件',
    '  --size <WxH>                 覆盖最大画框尺寸 (正偶数，如 1280x720；传入后不自动转置竖屏)',
    '  --fps <n>                    覆盖目标帧率 (整数 15-60；不高于源片帧率)',
    '  --crf <n>                    覆盖质量值 CRF/CQ (16-32，仅单遍质量模式生效)',
    '  --audio-bitrate <kbps>       覆盖 AAC 音频码率 (整数 64-128)',
    '  --mute                       丢弃音轨 (-an)，仅输出纯画面 MP4',
    '  --ffmpeg <path>              显式指定 ffmpeg 可执行文件路径',
    '  -h, --help                   显示本帮助信息并退出',
  ].join('\n')
}

function parsePositiveNumber(text, flagName) {
  const raw = String(text).trim()
  if (raw === '') {
    throw new Error(`Invalid ${flagName} "${text}". Expected a positive number.`)
  }
  const value = Number(raw)
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Invalid ${flagName} "${text}". Expected a positive number.`)
  }
  return value
}

function parseNumberInRange(text, flagName, min, max) {
  const raw = String(text).trim()
  if (raw === '') {
    throw new Error(`Invalid ${flagName} "${text}". Expected a number between ${min} and ${max}.`)
  }
  const value = Number(raw)
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new Error(`Invalid ${flagName} "${text}". Expected a number between ${min} and ${max}.`)
  }
  return value
}

function parseIntInRange(text, flagName, min, max) {
  const raw = String(text).trim()
  if (!/^-?\d+$/.test(raw)) {
    throw new Error(`Invalid ${flagName} "${text}". Expected an integer between ${min} and ${max}.`)
  }
  const value = Number(raw)
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`Invalid ${flagName} "${text}". Expected an integer between ${min} and ${max}.`)
  }
  return value
}

function parseSize(text) {
  const raw = String(text).trim()
  const match = /^(\d+)[xX](\d+)$/.exec(raw)
  if (!match) {
    throw new Error(`Invalid --size "${text}". Expected <WxH> with positive even integers (e.g. 1280x720).`)
  }
  const width = Number(match[1])
  const height = Number(match[2])
  if (
    !Number.isInteger(width) || width < 2 || width % 2 !== 0 ||
    !Number.isInteger(height) || height < 2 || height % 2 !== 0
  ) {
    throw new Error(`Invalid --size "${text}". Width and height must be positive even integers (>= 2).`)
  }
  return { width, height }
}

export function parseCliArgs(argv) {
  const opts = {
    input: null,
    preset: null,
    maxMb: null,
    encoder: 'auto',
    output: null,
    overwrite: false,
    size: null,
    fps: null,
    crf: null,
    audioBitrate: null,
    mute: false,
    ffmpeg: null,
    help: false,
  }

  let positionalOnly = false

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]

    if (!positionalOnly && arg === '--') {
      positionalOnly = true
      continue
    }

    if (!positionalOnly && (arg === '-h' || arg === '--help')) {
      opts.help = true
      return opts
    }

    if (!positionalOnly && arg.startsWith('-')) {
      const eqIdx = arg.indexOf('=')
      const flag = eqIdx === -1 ? arg : arg.slice(0, eqIdx)
      const inlineValue = eqIdx === -1 ? undefined : arg.slice(eqIdx + 1)

      const readValue = () => {
        if (inlineValue !== undefined) return inlineValue
        if (i + 1 >= argv.length) {
          throw new Error(`Missing value for option ${flag}.`)
        }
        i += 1
        return argv[i]
      }

      const rejectInlineValue = () => {
        if (inlineValue !== undefined) {
          throw new Error(`Option ${flag} does not accept a value.`)
        }
      }

      switch (flag) {
        case '--preset': {
          const val = readValue()
          if (!Object.prototype.hasOwnProperty.call(PRESETS, val)) {
            throw new Error(`Unknown --preset "${val}". Expected one of: ${Object.keys(PRESETS).join(', ')}.`)
          }
          opts.preset = val
          break
        }
        case '--max-mb':
          opts.maxMb = parsePositiveNumber(readValue(), '--max-mb')
          break
        case '--encoder': {
          const val = readValue().trim().toLowerCase()
          if (!ENCODER_MODES.includes(val)) {
            throw new Error(`Unknown --encoder "${val}". Expected one of: ${ENCODER_MODES.join(', ')}.`)
          }
          opts.encoder = val
          break
        }
        case '-o':
        case '--output': {
          const val = readValue().trim()
          if (!val) throw new Error(`Option ${flag} cannot be empty.`)
          opts.output = val
          break
        }
        case '--overwrite':
          rejectInlineValue()
          opts.overwrite = true
          break
        case '--size':
          opts.size = parseSize(readValue())
          break
        case '--fps':
          opts.fps = parseIntInRange(readValue(), '--fps', 15, 60)
          break
        case '--crf':
          opts.crf = parseNumberInRange(readValue(), '--crf', 16, 32)
          break
        case '--audio-bitrate':
          opts.audioBitrate = parseIntInRange(readValue(), '--audio-bitrate', 64, 128)
          break
        case '--mute':
          rejectInlineValue()
          opts.mute = true
          break
        case '--ffmpeg': {
          const val = readValue().trim()
          if (!val) throw new Error('Option --ffmpeg cannot be empty.')
          opts.ffmpeg = val
          break
        }
        default:
          throw new Error(`Unknown option: ${flag}. Run with --help to see usage.`)
      }
      continue
    }

    if (opts.input !== null) {
      throw new Error(`Unexpected extra positional argument: "${arg}". Only one <input-video> is accepted.`)
    }
    opts.input = arg
  }

  if (!opts.input) {
    throw new Error(`Missing required <input-video> argument.\n\n${formatHelp()}`)
  }

  if (opts.preset === null && opts.maxMb === null) {
    throw new Error(
      `请至少指定 --preset <hq|balanced|tiny> 或 --max-mb <N> 之一，避免无选项盲压。\n\n${formatPresetsBlock()}`,
    )
  }

  return opts
}

function getStreamRotation(videoStream) {
  if (!videoStream) return 0
  if (Array.isArray(videoStream.side_data_list)) {
    for (const item of videoStream.side_data_list) {
      if (typeof item?.rotation === 'number' && Number.isFinite(item.rotation)) {
        return item.rotation
      }
    }
  }
  const tagRot = Number(videoStream.tags?.rotate)
  if (Number.isFinite(tagRot)) return tagRot
  return 0
}

function getDisplayDimensions(probe) {
  const streams = Array.isArray(probe.raw?.streams) ? probe.raw.streams : []
  const videoStream = streams.find(s => s.codec_type === 'video') || null
  const rotation = Math.abs(Math.round(getStreamRotation(videoStream))) % 180
  if (rotation === 90) {
    return { width: probe.height, height: probe.width }
  }
  return { width: probe.width, height: probe.height }
}

function formatBytesMb(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return 'N/A'
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function formatFps(fps) {
  if (!Number.isFinite(fps) || fps <= 0) return 'N/A'
  return Number(fps.toFixed(2)).toString()
}

function formatBitrateKbps(bps) {
  if (!Number.isFinite(bps) || bps <= 0) return 'N/A'
  return `${Math.round(bps / 1000)} kbps`
}

function parseTimestampSec(line) {
  const m = /time=(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(line)
  if (!m) return null
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
}

function runFfmpeg(ffmpegPath, args, { label, duration }) {
  return new Promise((done, fail) => {
    const child = spawn(ffmpegPath, args, {
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })

    let stderrTail = ''
    const maxStderrChars = 32768
    let lastProgressAt = 0

    child.stdout.on('data', () => {
      // Drain stdout to avoid backpressure stalls.
    })

    child.stderr.on('data', chunk => {
      const text = chunk.toString('utf8')
      stderrTail += text
      if (stderrTail.length > maxStderrChars) {
        stderrTail = stderrTail.slice(stderrTail.length - maxStderrChars)
      }

      const now = Date.now()
      if (now - lastProgressAt >= 1500) {
        const sec = parseTimestampSec(text)
        if (sec !== null) {
          lastProgressAt = now
          if (duration && duration > 0) {
            const pct = Math.min(100, Math.round((sec / duration) * 100))
            console.log(`[${label}] ${sec.toFixed(1)}s / ${duration.toFixed(1)}s (${pct}%)`)
          } else {
            console.log(`[${label}] ${sec.toFixed(1)}s`)
          }
        }
      }
    })

    child.once('error', error => {
      fail(new Error(`Failed to spawn ffmpeg (${ffmpegPath}): ${error.message}`, { cause: error }))
    })

    child.once('close', (code, signal) => {
      if (code === 0) {
        done({ stderr: stderrTail })
        return
      }
      const reason = signal ? `signal ${signal}` : `exit code ${code}`
      const detail = stderrTail.trim() ? `\n${stderrTail.trim()}` : ''
      fail(new Error(`FFmpeg ${label} failed (${reason})${detail}`))
    })
  })
}

function verifyTwitterOutput(outProbe, { keepAudio }) {
  const errors = []
  const streams = Array.isArray(outProbe.raw?.streams) ? outProbe.raw.streams : []
  const video = streams.find(s => s.codec_type === 'video') || null
  const audio = streams.find(s => s.codec_type === 'audio') || null

  if (!outProbe.hasVideo || !video) {
    errors.push('输出文件缺少视频流')
  } else {
    if (outProbe.videoCodec !== 'h264') {
      errors.push(`视频编码应为 h264，实际为 ${outProbe.videoCodec ?? 'unknown'}`)
    }
    if (video.pix_fmt !== 'yuv420p') {
      errors.push(`像素格式应为 yuv420p，实际为 ${video.pix_fmt ?? 'unknown'}`)
    }
    if (!Number.isInteger(outProbe.width) || outProbe.width <= 0 || outProbe.width % 2 !== 0) {
      errors.push(`输出宽度必须为正偶数，实际为 ${outProbe.width}`)
    }
    if (!Number.isInteger(outProbe.height) || outProbe.height <= 0 || outProbe.height % 2 !== 0) {
      errors.push(`输出高度必须为正偶数，实际为 ${outProbe.height}`)
    }
    if (outProbe.fps === null || !Number.isFinite(outProbe.fps) || outProbe.fps <= 0 || outProbe.fps > 60) {
      errors.push(`输出帧率必须在 (0, 60] 范围内，实际为 ${outProbe.fps}`)
    }
  }

  if (keepAudio) {
    if (!outProbe.hasAudio || !audio) {
      errors.push('预期保留音轨，但输出文件缺少音频流')
    } else {
      if (outProbe.audioCodec !== 'aac') {
        errors.push(`音频编码应为 aac，实际为 ${outProbe.audioCodec ?? 'unknown'}`)
      }
      const sampleRate = Number(audio.sample_rate)
      if (sampleRate !== 48000) {
        errors.push(`音频采样率应为 48000 Hz，实际为 ${audio.sample_rate ?? 'unknown'}`)
      }
    }
  } else if (outProbe.hasAudio) {
    errors.push('已指定静音或源片无音轨，但输出文件仍包含音频流')
  }

  return {
    ok: errors.length === 0,
    errors,
    video,
    audio,
  }
}

export async function compressTwitterVideo(opts) {
  const inputPath = resolve(opts.input)
  if (!existsSync(inputPath)) {
    throw new Error(`Input video not found: ${inputPath}`)
  }
  const inputStat = await stat(inputPath)
  if (!inputStat.isFile()) {
    throw new Error(`Input path is not a regular file: ${inputPath}`)
  }

  const parsedInput = parse(inputPath)
  const outputPath = opts.output
    ? resolve(opts.output)
    : join(parsedInput.dir, `${parsedInput.name}-twitter.mp4`)

  if (sameFilePath(inputPath, outputPath)) {
    throw new Error(`Output path must not be the same as input path: ${outputPath}`)
  }

  if (existsSync(outputPath) && !opts.overwrite) {
    throw new Error(`Output file already exists: ${outputPath}\nPass --overwrite to replace it, or specify -o <path>.`)
  }

  const ffmpegPath = resolveFfmpeg(opts.ffmpeg)
  const ffprobePath = resolveFfprobe(ffmpegPath)
  const resolvedEncoder = resolveVideoEncoder(ffmpegPath, opts.encoder ?? 'auto')
  const encoderLabel = `${resolvedEncoder.codec} (${resolvedEncoder.hardware ? 'GPU' : 'CPU'})`
  const source = await probeMedia(inputPath, { ffmpegPath, ffprobePath })

  if (!source.hasVideo || !source.width || !source.height) {
    throw new Error(`Input file does not contain a valid video stream: ${inputPath}`)
  }

  const presetKey = opts.preset ?? 'balanced'
  const preset = PRESETS[presetKey]
  const displayDim = getDisplayDimensions(source)
  const isPortrait = displayDim.height > displayDim.width

  let boxW = preset.width
  let boxH = preset.height
  if (opts.size) {
    boxW = opts.size.width
    boxH = opts.size.height
  } else if (isPortrait) {
    boxW = preset.height
    boxH = preset.width
  }

  const targetFps = opts.fps ?? preset.fps
  const sourceFpsRounded =
    source.fps && Number.isFinite(source.fps) && source.fps > 0
      ? Math.round(source.fps)
      : targetFps
  const outFps = Math.min(60, targetFps, Math.max(1, sourceFpsRounded))

  const keepAudio = !opts.mute && source.hasAudio
  const audioBitrateK = opts.audioBitrate ?? preset.audioBitrateK
  const crf = opts.crf ?? preset.crf
  const useTargetMb = opts.maxMb !== null

  if (useTargetMb && opts.crf !== null) {
    const modeLabel = resolvedEncoder.hardware ? 'GPU multipass' : 'CPU 2-pass'
    console.warn(`[WARN] --max-mb (${modeLabel}) 模式下不使用 --crf，已忽略 --crf 参数。`)
  }

  const vf = [
    `fps=${outFps}`,
    `scale='min(${boxW},iw)':'min(${boxH},ih)':force_original_aspect_ratio=decrease:flags=lanczos`,
    'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    'setsar=1',
    'format=yuv420p',
  ].join(',')

  const audioArgs = keepAudio
    ? [
        '-c:a', 'aac',
        '-profile:a', 'aac_low',
        '-b:a', `${audioBitrateK}k`,
        '-ar', '48000',
        '-ac', '2',
      ]
    : ['-an']

  await mkdir(dirname(outputPath), { recursive: true })

  if (useTargetMb) {
    if (!source.duration || !Number.isFinite(source.duration) || source.duration <= 0) {
      throw new Error(`Cannot compute target bitrate for --max-mb: failed to probe positive duration for ${inputPath}`)
    }

    const totalBits = opts.maxMb * 1024 * 1024 * 8 * CONTAINER_OVERHEAD_RATIO
    const audioBits = keepAudio ? audioBitrateK * 1000 * source.duration : 0
    const videoBits = totalBits - audioBits
    const rawVideoKbps = Math.floor(videoBits / source.duration / 1000)

    if (rawVideoKbps < MIN_2PASS_VIDEO_KBPS) {
      const minVideoBits = MIN_2PASS_VIDEO_KBPS * 1000 * source.duration
      const minTotalMb = ((minVideoBits + audioBits) / (CONTAINER_OVERHEAD_RATIO * 1024 * 1024 * 8)).toFixed(2)
      throw new Error(
        `目标体积 --max-mb ${opts.maxMb} 过小：时长 ${source.duration.toFixed(1)}s 扣除音频后剩余视频码率仅 ${rawVideoKbps} kbps` +
        `（低于最低阈值 ${MIN_2PASS_VIDEO_KBPS} kbps）。` +
        `当前参数下建议 --max-mb 至少 ${minTotalMb} MB，或尝试 --mute / 降低 --audio-bitrate。`,
      )
    }

    const videoKbps = Math.max(MIN_2PASS_VIDEO_KBPS, rawVideoKbps)
    const maxrateK = Math.round(videoKbps * 1.45)
    const bufsizeK = Math.round(videoKbps * 2)

    if (resolvedEncoder.hardware) {
      console.log(
        `[Plan] GPU multipass (encoder=${encoderLabel}, base=${presetKey}, max=${opts.maxMb} MB) | ` +
        `box=${boxW}x${boxH} | fps=${outFps} | video=${videoKbps}k (max ${maxrateK}k / buf ${bufsizeK}k) | ` +
        `audio=${keepAudio ? `aac ${audioBitrateK}k` : 'muted'}`,
      )

      const videoArgs = buildH264VideoArgs({
        encoder: resolvedEncoder,
        fps: outFps,
        bitrateK: videoKbps,
        maxrateK,
        bufsizeK,
        fast: false,
        gopSeconds: 2,
      })

      const gpuArgs = [
        '-hide_banner',
        '-y',
        '-i', inputPath,
        '-map', '0:v:0',
        ...(keepAudio ? ['-map', '0:a:0'] : []),
        '-vf', vf,
        ...videoArgs,
        ...audioArgs,
        '-movflags', '+faststart',
        outputPath,
      ]
      await runFfmpeg(ffmpegPath, gpuArgs, { label: 'gpu encode', duration: source.duration })
    } else {
      console.log(
        `[Plan] CPU 2-pass (encoder=${encoderLabel}, base=${presetKey}, max=${opts.maxMb} MB) | ` +
        `box=${boxW}x${boxH} | fps=${outFps} | video=${videoKbps}k (max ${maxrateK}k / buf ${bufsizeK}k) | ` +
        `audio=${keepAudio ? `aac ${audioBitrateK}k` : 'muted'}`,
      )

      const cpuTwoPassVideoArgs = [
        '-vf', vf,
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level:v', '4.2',
        '-pix_fmt', 'yuv420p',
        '-preset', preset.x264Preset,
        '-g', String(outFps * 2),
        '-keyint_min', String(outFps),
        '-sc_threshold', '0',
        '-bf', '2',
        '-b:v', `${videoKbps}k`,
        '-maxrate', `${maxrateK}k`,
        '-bufsize', `${bufsizeK}k`,
      ]

      const tmpRoot = join(dirname(outputPath), '.tmp')
      const runTmpDir = join(tmpRoot, `x264-2pass-${process.pid}-${Date.now()}`)
      const passPrefix = join(runTmpDir, 'x264')
      const nullSink = process.platform === 'win32' ? 'NUL' : '/dev/null'

      await mkdir(runTmpDir, { recursive: true })
      try {
        const pass1Args = [
          '-hide_banner',
          '-y',
          '-i', inputPath,
          '-map', '0:v:0',
          ...cpuTwoPassVideoArgs,
          '-pass', '1',
          '-passlogfile', passPrefix,
          '-an',
          '-f', 'null',
          nullSink,
        ]
        await runFfmpeg(ffmpegPath, pass1Args, { label: 'cpu pass 1/2', duration: source.duration })

        const pass2Args = [
          '-hide_banner',
          '-y',
          '-i', inputPath,
          '-map', '0:v:0',
          ...(keepAudio ? ['-map', '0:a:0'] : []),
          ...cpuTwoPassVideoArgs,
          '-pass', '2',
          '-passlogfile', passPrefix,
          ...audioArgs,
          '-movflags', '+faststart',
          outputPath,
        ]
        await runFfmpeg(ffmpegPath, pass2Args, { label: 'cpu pass 2/2', duration: source.duration })
      } finally {
        await rm(runTmpDir, { recursive: true, force: true }).catch(() => {})
        await rmdir(tmpRoot).catch(() => {})
      }
    }
  } else {
    console.log(
      `[Plan] 1-pass (encoder=${encoderLabel}, preset=${presetKey}) | ` +
      `box=${boxW}x${boxH} | fps=${outFps} | crf=${crf} (max ${preset.maxrateK}k / buf ${preset.bufsizeK}k) | ` +
      `audio=${keepAudio ? `aac ${audioBitrateK}k` : 'muted'}`,
    )

    const videoArgs = buildH264VideoArgs({
      encoder: resolvedEncoder,
      fps: outFps,
      crf,
      maxrateK: preset.maxrateK,
      bufsizeK: preset.bufsizeK,
      cpuPreset: preset.x264Preset,
      fast: false,
      gopSeconds: 2,
    })

    const singlePassArgs = [
      '-hide_banner',
      '-y',
      '-i', inputPath,
      '-map', '0:v:0',
      ...(keepAudio ? ['-map', '0:a:0'] : []),
      '-vf', vf,
      ...videoArgs,
      ...audioArgs,
      '-movflags', '+faststart',
      outputPath,
    ]
    await runFfmpeg(ffmpegPath, singlePassArgs, {
      label: resolvedEncoder.hardware ? 'gpu encode' : 'cpu encode',
      duration: source.duration,
    })
  }

  const outProbe = await probeMedia(outputPath, { ffmpegPath, ffprobePath })
  const check = verifyTwitterOutput(outProbe, { keepAudio })
  if (!check.ok) {
    throw new Error(`压后复检未通过:\n${check.errors.map(e => `  - ${e}`).join('\n')}`)
  }

  const inputBytes = source.sizeBytes ?? inputStat.size
  const outputStat = await stat(outputPath)
  const outputBytes = outProbe.sizeBytes ?? outputStat.size
  const reductionPct = inputBytes > 0 ? ((inputBytes - outputBytes) / inputBytes) * 100 : 0
  const reductionLabel = reductionPct >= 0
    ? `缩减 ${reductionPct.toFixed(1)}%`
    : `增加 ${Math.abs(reductionPct).toFixed(1)}%`

  const outBitrate =
    outProbe.bitrate ??
    (outProbe.duration && outProbe.duration > 0 ? (outputBytes * 8) / outProbe.duration : null)

  const videoDesc = `${outProbe.videoCodec} (${check.video.pix_fmt}, ${check.video.profile ?? 'High'}@${check.video.level ? (check.video.level / 10).toFixed(1) : '4.2'})`
  const audioDesc = keepAudio
    ? `${outProbe.audioCodec} ${check.audio.sample_rate} Hz (${check.audio.bit_rate ? formatBitrateKbps(Number(check.audio.bit_rate)) : `${audioBitrateK} kbps`})`
    : '无音轨'

  const modeSummary = useTargetMb
    ? (resolvedEncoder.hardware ? `GPU multipass (目标 <= ${opts.maxMb} MB)` : `CPU 2-pass (目标 <= ${opts.maxMb} MB)`)
    : `单遍质量限码率 (${presetKey})`

  console.log('\n=== X (Twitter) 视频压缩完成 ===')
  console.log(`输入文件 : ${inputPath}`)
  console.log(`输出文件 : ${outputPath}`)
  console.log(`编码器   : ${encoderLabel} | 模式 ${modeSummary}`)
  console.log(`体积变化 : ${formatBytesMb(inputBytes)} -> ${formatBytesMb(outputBytes)} (${reductionLabel})`)
  console.log(`分辨率   : ${displayDim.width}x${displayDim.height} -> ${outProbe.width}x${outProbe.height}`)
  console.log(`帧率     : ${formatFps(source.fps)} fps -> ${formatFps(outProbe.fps)} fps`)
  console.log(`总码率   : ${formatBitrateKbps(source.bitrate)} -> ${formatBitrateKbps(outBitrate)}`)
  console.log(`编码格式 : 视频 ${videoDesc} | 音频 ${audioDesc}`)
  console.log('自动复检 : PASS (h264 / yuv420p / 偶数宽高 / fps <= 60' + (keepAudio ? ' / aac 48000 Hz' : ' / 无音轨') + ')')

  if (useTargetMb) {
    const maxBytes = opts.maxMb * 1024 * 1024
    if (outputBytes > maxBytes) {
      const overBytes = outputBytes - maxBytes
      const modeHint = resolvedEncoder.hardware ? 'GPU multipass' : 'CPU 2-pass'
      const fallbackTip = resolvedEncoder.hardware ? '、或改用 --encoder cpu 进行 2-pass 控码率' : ''
      console.warn(
        `[WARN] 实际输出体积 (${formatBytesMb(outputBytes)}) 超出 --max-mb ${opts.maxMb} MB 上限 ` +
        `(+${formatBytesMb(overBytes)}，模式：${modeHint})。` +
        `可尝试略降 --max-mb、改用 --preset tiny、降低 --fps、加上 --mute${fallbackTip}。`,
      )
    }
  }

  return {
    inputPath,
    outputPath,
    encoder: resolvedEncoder,
    inputBytes,
    outputBytes,
    source,
    output: outProbe,
  }
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2))
  if (opts.help) {
    console.log(formatHelp())
    return
  }
  await compressTwitterVideo(opts)
}

const isDirectRun =
  typeof process.argv[1] === 'string' &&
  sameFilePath(process.argv[1], fileURLToPath(import.meta.url))

if (isDirectRun) {
  main().catch(err => {
    console.error(`[ERROR] ${err?.message || String(err)}`)
    process.exitCode = 1
  })
}
