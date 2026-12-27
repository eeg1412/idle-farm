// Zero-dependency FFmpeg / FFprobe wrapper for promo video post-production.
// Uses child_process.execFileSync / spawn directly (never shell strings).
import { execFileSync, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const LOCAL_TOOLS_BIN = fileURLToPath(new URL('../../../.tools/ffmpeg/bin', import.meta.url))
const LOCAL_FFMPEG = join(LOCAL_TOOLS_BIN, process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg')
const LOCAL_FFPROBE = join(LOCAL_TOOLS_BIN, process.platform === 'win32' ? 'ffprobe.exe' : 'ffprobe')

const HARDWARE_ENCODERS = {
  nvenc: { codec: 'h264_nvenc', hardware: true, name: 'nvenc' },
  amf: { codec: 'h264_amf', hardware: true, name: 'amf' },
  qsv: { codec: 'h264_qsv', hardware: true, name: 'qsv' },
  videotoolbox: { codec: 'h264_videotoolbox', hardware: true, name: 'videotoolbox' },
}
const CPU_ENCODER = { codec: 'libx264', hardware: false, name: 'cpu' }
const VALID_ENCODER_MODES = new Set(['auto', 'gpu', 'nvenc', 'amf', 'qsv', 'videotoolbox', 'cpu'])
const encoderProbeCache = new Map()

function canRunBinary(bin, args = ['-version']) {
  try {
    execFileSync(bin, args, { stdio: 'ignore', windowsHide: true })
    return true
  } catch {
    return false
  }
}

function probeVideoEncoder(ffmpegPath, codec) {
  const key = `${ffmpegPath}|${codec}`
  if (encoderProbeCache.has(key)) return encoderProbeCache.get(key)
  const nullSink = process.platform === 'win32' ? 'NUL' : '/dev/null'
  let ok = false
  try {
    execFileSync(
      ffmpegPath,
      [
        '-v', 'error',
        '-f', 'lavfi',
        '-i', 'color=c=black:s=256x256:d=0.05',
        '-frames:v', '1',
        '-c:v', codec,
        '-pix_fmt', 'yuv420p',
        '-f', 'null',
        nullSink,
      ],
      { stdio: 'ignore', windowsHide: true },
    )
    ok = true
  } catch {
    ok = false
  }
  encoderProbeCache.set(key, ok)
  return ok
}

export function resolveVideoEncoder(ffmpegPath, mode = 'auto') {
  if (mode && typeof mode === 'object' && typeof mode.codec === 'string') {
    return { ...mode }
  }
  const normalized = String(mode ?? 'auto').toLowerCase()
  if (!VALID_ENCODER_MODES.has(normalized)) {
    throw new Error(
      `Invalid encoder mode "${mode}". Expected one of: auto, gpu, nvenc, amf, qsv, videotoolbox, cpu.`,
    )
  }
  if (normalized === 'cpu') return { ...CPU_ENCODER }

  const bin = ffmpegPath || resolveFfmpeg()
  const order = process.platform === 'darwin'
    ? ['videotoolbox', 'nvenc', 'amf', 'qsv']
    : ['nvenc', 'amf', 'qsv']

  if (Object.hasOwn(HARDWARE_ENCODERS, normalized)) {
    const spec = HARDWARE_ENCODERS[normalized]
    if (probeVideoEncoder(bin, spec.codec)) return { ...spec }
    throw new Error(
      `Requested hardware encoder "${normalized}" (${spec.codec}) is unavailable on this machine. ` +
      'Check GPU drivers or retry with --encoder auto or --encoder cpu.',
    )
  }

  for (const name of order) {
    const spec = HARDWARE_ENCODERS[name]
    if (probeVideoEncoder(bin, spec.codec)) return { ...spec }
  }

  if (normalized === 'gpu') {
    throw new Error(
      `No usable GPU hardware H.264 encoder found (probed: ${order.join(', ')}). ` +
      'Check GPU drivers or retry with --encoder cpu.',
    )
  }
  return { ...CPU_ENCODER }
}

export function buildH264VideoArgs({
  encoder,
  fps = 60,
  crf = 18,
  bitrateK = null,
  maxrateK = null,
  bufsizeK = null,
  cpuPreset = 'slow',
  fast = false,
  gopSeconds = 2,
} = {}) {
  const codec = typeof encoder === 'string' ? encoder : (encoder?.codec || 'libx264')
  const gop = gopSeconds > 0 ? Math.max(1, Math.round(fps * gopSeconds)) : 0
  const hasBitrate = Number(bitrateK) > 0
  const hasMaxrate = Number(maxrateK) > 0
  const hasBufsize = Number(bufsizeK) > 0
  const maxrateArgs = [
    ...(hasMaxrate ? ['-maxrate', `${Math.round(Number(maxrateK))}k`] : []),
    ...(hasBufsize ? ['-bufsize', `${Math.round(Number(bufsizeK))}k`] : []),
  ]

  if (codec === 'h264_nvenc') {
    const args = [
      '-c:v', 'h264_nvenc',
      '-profile:v', 'high',
      '-level:v', '4.2',
      '-pix_fmt', 'yuv420p',
      '-preset', fast ? 'p4' : 'p7',
      '-tune', 'hq',
    ]
    if (hasBitrate) {
      args.push('-rc', 'vbr', '-multipass', 'fullres', '-b:v', `${Math.round(Number(bitrateK))}k`, ...maxrateArgs)
    } else {
      args.push(
        '-rc', 'vbr',
        '-cq', String(crf),
        '-b:v', '0',
        ...(fast ? [] : ['-multipass', 'fullres']),
        ...maxrateArgs,
      )
    }
    if (!fast) {
      args.push('-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '32', '-bf', '2')
    }
    if (gop > 0) {
      args.push('-g', String(gop), '-forced-idr', '1')
    }
    return args
  }

  if (codec === 'h264_amf') {
    const args = [
      '-c:v', 'h264_amf',
      '-profile:v', 'high',
      '-level', '4.2',
      '-pix_fmt', 'yuv420p',
      '-quality', fast ? 'speed' : 'quality',
    ]
    if (hasBitrate) {
      args.push('-rc', 'vbr_peak', '-b:v', `${Math.round(Number(bitrateK))}k`, ...maxrateArgs)
    } else if (hasMaxrate) {
      args.push('-rc', 'vbr_peak', '-b:v', `${Math.round(Number(maxrateK) * 0.72)}k`, ...maxrateArgs)
    } else {
      args.push('-rc', 'cqp', '-qp_i', String(crf), '-qp_p', String(crf), '-qp_b', String(crf + 2))
    }
    if (gop > 0) {
      args.push('-g', String(gop))
    }
    return args
  }

  if (codec === 'h264_qsv') {
    const args = [
      '-c:v', 'h264_qsv',
      '-profile:v', 'high',
      '-level', '4.2',
      '-pix_fmt', 'yuv420p',
      '-preset', fast ? 'veryfast' : 'veryslow',
    ]
    if (hasBitrate) {
      args.push('-b:v', `${Math.round(Number(bitrateK))}k`, ...maxrateArgs)
    } else {
      args.push('-global_quality', String(crf), ...maxrateArgs)
    }
    if (gop > 0) {
      args.push('-g', String(gop), '-bf', '2')
    }
    return args
  }

  if (codec === 'h264_videotoolbox') {
    const args = [
      '-c:v', 'h264_videotoolbox',
      '-profile:v', 'high',
      '-level', '4.2',
      '-pix_fmt', 'yuv420p',
    ]
    if (hasBitrate) {
      args.push('-b:v', `${Math.round(Number(bitrateK))}k`, ...maxrateArgs)
    } else {
      const qv = Math.max(1, Math.min(100, Math.round(100 - Number(crf) * 2)))
      args.push('-q:v', String(qv))
    }
    if (gop > 0) {
      args.push('-g', String(gop))
    }
    return args
  }

  const args = [
    '-c:v', 'libx264',
    '-profile:v', 'high',
    '-level:v', '4.2',
    '-pix_fmt', 'yuv420p',
    '-preset', cpuPreset,
  ]
  if (hasBitrate) {
    args.push('-b:v', `${Math.round(Number(bitrateK))}k`, ...maxrateArgs)
  } else {
    args.push('-crf', String(crf), ...maxrateArgs)
  }
  if (gop > 0) {
    args.push('-g', String(gop), '-keyint_min', String(Math.max(1, Math.round(fps))), '-sc_threshold', '0', '-bf', '2')
  }
  return args
}

export function resolveFfmpeg(overridePath) {
  if (overridePath) {
    const candidate = resolve(overridePath)
    if (canRunBinary(candidate)) return candidate
    if (canRunBinary(overridePath)) return overridePath
    throw new Error(`Specified ffmpeg binary is not runnable: ${overridePath}`)
  }

  const candidates = [LOCAL_FFMPEG]
  if (process.env.FFMPEG_PATH) candidates.push(process.env.FFMPEG_PATH)
  candidates.push('ffmpeg')
  if (process.platform === 'win32') {
    candidates.push(
      'C:/ffmpeg/bin/ffmpeg.exe',
      'C:/Program Files/ffmpeg/bin/ffmpeg.exe',
    )
    if (process.env.LOCALAPPDATA) {
      candidates.push(join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Links/ffmpeg.exe'))
    }
  }

  for (const candidate of candidates) {
    if (canRunBinary(candidate)) return candidate
  }
  throw new Error(
    'FFmpeg not found. Run "node scripts/install-ffmpeg.mjs" to install verified FFmpeg into .tools/ffmpeg/, ' +
    'install ffmpeg into PATH, set FFMPEG_PATH, or pass --ffmpeg <path>.',
  )
}

export function resolveFfprobe(ffmpegPath) {
  const candidates = []
  if (ffmpegPath && (ffmpegPath.includes('/') || ffmpegPath.includes('\\') || ffmpegPath.endsWith('.exe'))) {
    const sibling = ffmpegPath.replace(/ffmpeg(\.exe)?$/i, 'ffprobe$1')
    if (sibling !== ffmpegPath) candidates.push(sibling)
  }
  if (!candidates.includes(LOCAL_FFPROBE)) candidates.push(LOCAL_FFPROBE)
  if (process.env.FFPROBE_PATH) candidates.push(process.env.FFPROBE_PATH)
  candidates.push('ffprobe')
  if (process.platform === 'win32') {
    candidates.push(
      'C:/ffmpeg/bin/ffprobe.exe',
      'C:/Program Files/ffmpeg/bin/ffprobe.exe',
    )
    if (process.env.LOCALAPPDATA) {
      candidates.push(join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Links/ffprobe.exe'))
    }
  }

  for (const candidate of candidates) {
    if (canRunBinary(candidate)) return candidate
  }
  throw new Error(
    'FFprobe not found. Run "node scripts/install-ffmpeg.mjs" to install verified FFmpeg/FFprobe into .tools/ffmpeg/, ' +
    'ensure ffprobe is alongside ffmpeg or in PATH, or set FFPROBE_PATH.',
  )
}

function runBinary(bin, args, { cwd } = {}) {
  return new Promise((done, fail) => {
    const child = spawn(bin, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })
    const stdoutChunks = []
    let stderrTail = ''
    const maxStderrChars = 32768

    child.stdout.on('data', chunk => stdoutChunks.push(chunk))
    child.stderr.on('data', chunk => {
      stderrTail += chunk.toString('utf8')
      if (stderrTail.length > maxStderrChars) {
        stderrTail = stderrTail.slice(stderrTail.length - maxStderrChars)
      }
    })
    child.once('error', error => {
      fail(new Error(`Failed to spawn ${bin}: ${error.message}`, { cause: error }))
    })
    child.once('close', (code, signal) => {
      const stdout = Buffer.concat(stdoutChunks).toString('utf8')
      if (code === 0) {
        done({ stdout, stderr: stderrTail })
        return
      }
      const reason = signal ? `signal ${signal}` : `exit code ${code}`
      const detail = stderrTail.trim() ? `\n${stderrTail.trim()}` : ''
      fail(new Error(`${bin} failed (${reason})${detail}`))
    })
  })
}

function parseFraction(text) {
  if (!text || typeof text !== 'string') return null
  const parts = text.split('/')
  if (parts.length === 2) {
    const num = Number(parts[0])
    const den = Number(parts[1])
    if (Number.isFinite(num) && Number.isFinite(den) && den > 0 && num > 0) {
      return Number((num / den).toFixed(4))
    }
    return null
  }
  const value = Number(text)
  return Number.isFinite(value) && value > 0 ? value : null
}

function parseDuration(value) {
  const num = Number(value)
  return Number.isFinite(num) && num > 0 ? num : null
}

export async function probeMedia(filePath, opts = {}) {
  const ffprobe = opts.ffprobePath || resolveFfprobe(opts.ffmpegPath)
  const { stdout } = await runBinary(ffprobe, [
    '-v', 'error',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ])
  const raw = JSON.parse(stdout || '{}')
  const streams = Array.isArray(raw.streams) ? raw.streams : []
  const format = raw.format || {}
  const video = streams.find(s => s.codec_type === 'video') || null
  const audio = streams.find(s => s.codec_type === 'audio') || null

  const duration =
    parseDuration(format.duration) ??
    parseDuration(video?.duration) ??
    parseDuration(audio?.duration) ??
    null

  return {
    path: filePath,
    duration,
    videoDuration: parseDuration(video?.duration),
    audioDuration: parseDuration(audio?.duration),
    width: video ? Number(video.width) || null : null,
    height: video ? Number(video.height) || null : null,
    fps: video ? (parseFraction(video.avg_frame_rate) ?? parseFraction(video.r_frame_rate)) : null,
    hasVideo: Boolean(video),
    hasAudio: Boolean(audio),
    videoCodec: video?.codec_name ?? null,
    audioCodec: audio?.codec_name ?? null,
    bitrate: parseDuration(format.bit_rate),
    sizeBytes: parseDuration(format.size),
    raw,
  }
}

function assertPositiveEven(value, label) {
  if (!Number.isInteger(value) || value <= 0 || value % 2 !== 0) {
    throw new Error(`${label} must be a positive even integer, got: ${value}`)
  }
}

function formatNum(value) {
  return Number(value).toFixed(4).replace(/\.?0+$/, '') || '0'
}

export async function transcodeClip(opts) {
  const {
    input,
    output,
    width = 1920,
    height = 1080,
    fps = 60,
    trimStart,
    trimEnd,
    duration,
    fadeIn = 0,
    fadeOut = 0,
    crf = 14,
    preset = 'veryfast',
    encoder = 'auto',
    fast = false,
    audioSampleRate = 48000,
    ffmpegPath,
    ffprobePath,
  } = opts || {}

  if (!input || !existsSync(input)) throw new Error(`Input clip does not exist: ${input}`)
  if (!output) throw new Error('transcodeClip requires an output path')
  assertPositiveEven(width, 'width')
  assertPositiveEven(height, 'height')

  const ffmpeg = resolveFfmpeg(ffmpegPath)
  const ffprobe = ffprobePath || resolveFfprobe(ffmpeg)
  const resolvedEncoder = resolveVideoEncoder(ffmpeg, encoder)
  const source = await probeMedia(input, { ffmpegPath: ffmpeg, ffprobePath: ffprobe })
  if (!source.hasVideo) throw new Error(`Input clip has no video stream: ${input}`)

  const startSec = trimStart !== undefined && trimStart !== null ? Number(trimStart) : 0
  if (!Number.isFinite(startSec) || startSec < 0) {
    throw new Error(`Invalid trimStart: ${trimStart}`)
  }

  let lengthSec = null
  if (trimEnd !== undefined && trimEnd !== null) {
    const endSec = Number(trimEnd)
    if (!Number.isFinite(endSec) || endSec <= startSec) {
      throw new Error(`trimEnd (${trimEnd}) must be greater than trimStart (${startSec})`)
    }
    lengthSec = endSec - startSec
  } else if (duration !== undefined && duration !== null) {
    const dur = Number(duration)
    if (!Number.isFinite(dur) || dur <= 0) throw new Error(`Invalid duration: ${duration}`)
    lengthSec = dur
  }

  await mkdir(dirname(output), { recursive: true })

  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', input]
  if (!source.hasAudio) {
    args.push('-f', 'lavfi', '-i', `anullsrc=channel_layout=stereo:sample_rate=${audioSampleRate}`)
  }

  const trimParts = []
  if (startSec > 0) trimParts.push(`start=${formatNum(startSec)}`)
  if (lengthSec !== null) trimParts.push(`duration=${formatNum(lengthSec)}`)
  const hasTrim = trimParts.length > 0

  const vFilters = [`fps=${fps}`]
  if (hasTrim) {
    vFilters.push(`trim=${trimParts.join(':')}`, 'setpts=PTS-STARTPTS')
  }
  vFilters.push(
    `scale=${width}:${height}:force_original_aspect_ratio=decrease`,
    `pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=black`,
    'setsar=1',
    'format=yuv420p',
  )
  if (fadeIn > 0) vFilters.push(`fade=t=in:st=0:d=${formatNum(fadeIn)}`)

  const knownLength = lengthSec ?? (source.duration !== null ? Math.max(0, source.duration - startSec) : null)
  if (fadeOut > 0 && knownLength !== null && knownLength > 0) {
    const d = Math.min(fadeOut, knownLength)
    const st = Math.max(0, knownLength - d)
    vFilters.push(`fade=t=out:st=${formatNum(st)}:d=${formatNum(d)}`)
  }

  const aFilters = source.hasAudio
    ? [
      `aresample=${audioSampleRate}:async=1:first_pts=0`,
      ...(hasTrim ? [`atrim=${trimParts.join(':')}`, 'asetpts=PTS-STARTPTS'] : []),
      `aformat=sample_fmts=fltp:sample_rates=${audioSampleRate}:channel_layouts=stereo`,
    ]
    : [
      ...(lengthSec !== null ? [`atrim=duration=${formatNum(lengthSec)}`, 'asetpts=PTS-STARTPTS'] : []),
      `aformat=sample_fmts=fltp:sample_rates=${audioSampleRate}:channel_layouts=stereo`,
    ]

  if (source.hasAudio && fadeIn > 0) aFilters.push(`afade=t=in:st=0:d=${formatNum(fadeIn)}`)
  if (source.hasAudio && fadeOut > 0 && knownLength !== null && knownLength > 0) {
    const d = Math.min(fadeOut, knownLength)
    const st = Math.max(0, knownLength - d)
    aFilters.push(`afade=t=out:st=${formatNum(st)}:d=${formatNum(d)}`)
  }

  const filterComplex = [
    `[0:v]${vFilters.join(',')}[vout]`,
    `[${source.hasAudio ? '0:a' : '1:a'}]${aFilters.join(',')}[aout]`,
  ].join(';')

  args.push(
    '-filter_complex', filterComplex,
    '-map', '[vout]',
    '-map', '[aout]',
    ...buildH264VideoArgs({ encoder: resolvedEncoder, fps, crf, cpuPreset: preset, fast }),
    '-r', String(fps),
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ar', String(audioSampleRate),
    '-ac', '2',
    '-movflags', '+faststart',
  )
  if (!source.hasAudio) args.push('-shortest')
  args.push(output)

  await runBinary(ffmpeg, args)
  const probed = await probeMedia(output, { ffmpegPath: ffmpeg, ffprobePath: ffprobe })
  return {
    ...probed,
    hadSourceAudio: source.hasAudio,
    videoEncoder: resolvedEncoder.codec,
    hardwareEncoder: resolvedEncoder.hardware,
  }
}

export async function concatClips(opts) {
  const {
    clips,
    output,
    width = 1920,
    height = 1080,
    fps = 60,
    transition = 'fade',
    transitionDuration = 0.4,
    bgm,
    bgmVolume = 0.85,
    bgmFadeIn = 1.0,
    bgmFadeOut = 2.0,
    gameAudioVolume = 0.6,
    crf = 18,
    preset = 'slow',
    encoder = 'auto',
    tempDir,
    keepTemp = false,
    ffmpegPath,
    ffprobePath,
  } = opts || {}

  if (!Array.isArray(clips) || clips.length === 0) {
    throw new Error('concatClips requires at least one clip')
  }
  if (!output) throw new Error('concatClips requires an output path')
  assertPositiveEven(width, 'width')
  assertPositiveEven(height, 'height')
  if (bgm && !existsSync(bgm)) throw new Error(`BGM audio file not found: ${bgm}`)

  const ffmpeg = resolveFfmpeg(ffmpegPath)
  const ffprobe = ffprobePath || resolveFfprobe(ffmpeg)
  const resolvedEncoder = resolveVideoEncoder(ffmpeg, encoder)
  const workDir = tempDir || join(dirname(output), '.tmp')
  await mkdir(dirname(output), { recursive: true })
  await mkdir(workDir, { recursive: true })

  try {
    const normalized = []
    for (let i = 0; i < clips.length; i++) {
      const clip = typeof clips[i] === 'string' ? { path: clips[i] } : clips[i]
      if (!clip?.path || !existsSync(clip.path)) {
        throw new Error(`Clip #${i} not found: ${clip?.path}`)
      }
      const normPath = join(workDir, `clip-${String(i).padStart(2, '0')}.mp4`)
      // Normalize to CFR MP4 without fadeIn/fadeOut first so exact CFR duration is known via ffprobe.
      const info = await transcodeClip({
        input: clip.path,
        output: normPath,
        width,
        height,
        fps,
        trimStart: clip.trimStart,
        trimEnd: clip.trimEnd,
        duration: clip.duration,
        crf: 14,
        preset: 'veryfast',
        encoder: resolvedEncoder,
        fast: true,
        ffmpegPath: ffmpeg,
        ffprobePath: ffprobe,
      })
      const clipDuration = info.videoDuration ?? info.duration
      if (!clipDuration || clipDuration <= 0) {
        throw new Error(`Normalized clip #${i} has invalid duration: ${normPath}`)
      }
      normalized.push({
        path: normPath,
        duration: clipDuration,
        hadSourceAudio: info.hadSourceAudio,
        fadeIn: Number(clip.fadeIn || 0),
        fadeOut: Number(clip.fadeOut || 0),
      })
    }

    const args = ['-y', '-hide_banner', '-loglevel', 'error']
    for (const item of normalized) args.push('-i', item.path)
    if (bgm) args.push('-stream_loop', '-1', '-i', bgm)

    const anyGameAudio = normalized.some(item => item.hadSourceAudio)
    const keepGameAudio = anyGameAudio && gameAudioVolume > 0
    const needGameAudioChain = !bgm || keepGameAudio

    const filters = []
    for (let i = 0; i < normalized.length; i++) {
      const item = normalized[i]
      const vChain = [`fps=${fps}`, 'settb=1/60000', 'setpts=PTS-STARTPTS']
      if (item.fadeIn > 0) {
        vChain.push(`fade=t=in:st=0:d=${formatNum(Math.min(item.fadeIn, item.duration))}`)
      }
      if (item.fadeOut > 0) {
        const d = Math.min(item.fadeOut, item.duration)
        vChain.push(`fade=t=out:st=${formatNum(Math.max(0, item.duration - d))}:d=${formatNum(d)}`)
      }
      filters.push(`[${i}:v]${vChain.join(',')}[v${i}]`)

      if (needGameAudioChain) {
        const aChain = [
          'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo',
          'apad',
          `atrim=0:${formatNum(item.duration)}`,
          'asetpts=PTS-STARTPTS',
        ]
        if (item.fadeIn > 0) {
          aChain.push(`afade=t=in:st=0:d=${formatNum(Math.min(item.fadeIn, item.duration))}`)
        }
        if (item.fadeOut > 0) {
          const d = Math.min(item.fadeOut, item.duration)
          aChain.push(`afade=t=out:st=${formatNum(Math.max(0, item.duration - d))}:d=${formatNum(d)}`)
        }
        filters.push(`[${i}:a]${aChain.join(',')}[a${i}]`)
      }
    }

    const useXfade = normalized.length > 1 && transition && transition !== 'none' && transitionDuration > 0
    let videoOutLabel = 'v0'
    let gameAudioLabel = 'a0'
    let totalDuration = normalized[0].duration

    if (normalized.length > 1 && !useXfade) {
      if (needGameAudioChain) {
        const concatInputs = normalized.map((_, i) => `[v${i}][a${i}]`).join('')
        filters.push(`${concatInputs}concat=n=${normalized.length}:v=1:a=1[vcat][acat]`)
        gameAudioLabel = 'acat'
      } else {
        const concatInputs = normalized.map((_, i) => `[v${i}]`).join('')
        filters.push(`${concatInputs}concat=n=${normalized.length}:v=1:a=0[vcat]`)
      }
      videoOutLabel = 'vcat'
      totalDuration = normalized.reduce((sum, item) => sum + item.duration, 0)
    } else if (useXfade) {
      let accDuration = normalized[0].duration
      for (let i = 1; i < normalized.length; i++) {
        const nextDur = normalized[i].duration
        const td = Math.max(0.05, Math.min(transitionDuration, accDuration * 0.45, nextDur * 0.45))
        const offset = Math.max(0, accDuration - td)
        const prevV = i === 1 ? 'v0' : `vx${i - 1}`
        const nextV = i === normalized.length - 1 ? 'vcat' : `vx${i}`
        filters.push(
          `[${prevV}][v${i}]xfade=transition=${transition}:duration=${formatNum(td)}:offset=${formatNum(offset)}[${nextV}]`,
        )

        if (needGameAudioChain) {
          const prevA = i === 1 ? 'a0' : `ax${i - 1}`
          const nextA = i === normalized.length - 1 ? 'acat' : `ax${i}`
          filters.push(`[${prevA}][a${i}]acrossfade=d=${formatNum(td)}:c1=tri:c2=tri[${nextA}]`)
        }

        accDuration = offset + nextDur
      }
      videoOutLabel = 'vcat'
      if (needGameAudioChain) gameAudioLabel = 'acat'
      totalDuration = accDuration
    }

    filters.push(`[${videoOutLabel}]format=yuv420p[vfinal]`)

    let finalAudioLabel = gameAudioLabel

    if (bgm) {
      const bgmIdx = normalized.length
      const bgmChain = [
        'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo',
        `atrim=0:${formatNum(totalDuration)}`,
        'asetpts=PTS-STARTPTS',
        `volume=${formatNum(bgmVolume)}`,
      ]
      if (bgmFadeIn > 0) {
        bgmChain.push(`afade=t=in:st=0:d=${formatNum(Math.min(bgmFadeIn, totalDuration))}`)
      }
      if (bgmFadeOut > 0) {
        const d = Math.min(bgmFadeOut, totalDuration)
        bgmChain.push(`afade=t=out:st=${formatNum(Math.max(0, totalDuration - d))}:d=${formatNum(d)}`)
      }
      filters.push(`[${bgmIdx}:a]${bgmChain.join(',')}[bgm]`)

      if (keepGameAudio) {
        filters.push(`[${gameAudioLabel}]volume=${formatNum(gameAudioVolume)}[ga]`)
        filters.push('[ga][bgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[afinal]')
        finalAudioLabel = 'afinal'
      } else {
        finalAudioLabel = 'bgm'
      }
    } else if (anyGameAudio && gameAudioVolume !== 1) {
      filters.push(`[${gameAudioLabel}]volume=${formatNum(gameAudioVolume)}[afinal]`)
      finalAudioLabel = 'afinal'
    }

    args.push(
      '-filter_complex', filters.join(';'),
      '-map', '[vfinal]',
      '-map', `[${finalAudioLabel}]`,
      ...buildH264VideoArgs({ encoder: resolvedEncoder, fps, crf, cpuPreset: preset, fast: false }),
      '-r', String(fps),
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '48000',
      '-ac', '2',
      '-movflags', '+faststart',
      output,
    )

    await runBinary(ffmpeg, args)
    const probed = await probeMedia(output, { ffmpegPath: ffmpeg, ffprobePath: ffprobe })
    return {
      path: output,
      duration: probed.duration ?? totalDuration,
      width: probed.width ?? width,
      height: probed.height ?? height,
      fps: probed.fps ?? fps,
      sizeBytes: probed.sizeBytes,
      clipCount: normalized.length,
      transition: useXfade ? transition : 'none',
      hasBgm: Boolean(bgm),
      videoEncoder: resolvedEncoder.codec,
      hardwareEncoder: resolvedEncoder.hardware,
    }
  } finally {
    if (!keepTemp) {
      await rm(workDir, { recursive: true, force: true }).catch(() => {})
    }
  }
}

export async function extractPoster(opts) {
  const {
    input,
    output,
    atSec = 1,
    width,
    height,
    ffmpegPath,
    ffprobePath,
  } = opts || {}

  if (!input || !existsSync(input)) throw new Error(`Poster source video not found: ${input}`)
  if (!output) throw new Error('extractPoster requires an output path')

  const ffmpeg = resolveFfmpeg(ffmpegPath)
  const ffprobe = ffprobePath || resolveFfprobe(ffmpeg)
  const probed = await probeMedia(input, { ffmpegPath: ffmpeg, ffprobePath: ffprobe }).catch(() => null)

  let seekSec = Math.max(0, Number(atSec) || 0)
  if (probed?.duration && seekSec >= probed.duration) {
    seekSec = Math.max(0, probed.duration - 0.1)
  }

  await mkdir(dirname(output), { recursive: true })

  const args = [
    '-y',
    '-hide_banner',
    '-loglevel', 'error',
    '-ss', formatNum(seekSec),
    '-i', input,
    '-frames:v', '1',
  ]
  if (width && height) {
    args.push('-vf', `scale=${width}:${height}:force_original_aspect_ratio=decrease`)
  }
  args.push(output)

  await runBinary(ffmpeg, args)
  return {
    path: output,
    atSec: seekSec,
  }
}
