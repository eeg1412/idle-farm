// Browser-side dual-canvas compositor, MediaRecorder chunk streamer,
// 60fps Harbor camera animator, and canvas fade/caption overlay runtime.

const EASINGS = {
  linear: t => t,
  easeInCubic: t => t * t * t,
  easeOutCubic: t => 1 - (1 - t) ** 3,
  easeInOutCubic: t => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2),
  easeInOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
}

const MIME_WITH_AUDIO = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=h264,opus',
  'video/mp4;codecs=avc1,mp4a.40.2',
  'video/webm;codecs=vp8,opus',
  'video/webm',
]

const MIME_VIDEO_ONLY = [
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=h264',
  'video/webm;codecs=h264,opus',
  'video/mp4;codecs=avc1',
  'video/mp4;codecs=avc1,mp4a.40.2',
  'video/webm;codecs=vp8',
  'video/webm',
]

const TICKER_PRIORITY_HIGH = 25
const TICKER_PRIORITY_UTILITY = -50

const clamp = (value, low, high) => Math.max(low, Math.min(high, value))
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve))

const state = {
  initialized: false,
  width: 1920,
  height: 1080,
  fps: 60,
  bitrate: 24_000_000,
  captureAudio: false,
  uiMode: 'off',
  chunkUrl: '/__promo-chunk',
  canvas: null,
  ctx: null,
  tickerApp: null,
  hiddenHudNodes: new Set(),
  overlay: {
    fadeAlpha: 0,
    caption: null,
    captionAlpha: 1,
  },
  activeShot: null,
  encoderWarmed: false,
  cameraAnim: null,
  interiorCameraAnim: null,
  fadeAnim: null,
  captionFadeAnim: null,
}

const BUBBLE_HIDDEN_HUD_LABELS = ['house-interior-hud', 'house-interior-action-bar']

function normalizeUiMode(mode) {
  if (mode === 'off' || mode === 'bubbles' || mode === 'on') return mode
  throw new Error(`Invalid uiMode "${mode}". Expected "off", "bubbles" or "on".`)
}

function syncHudVisibility(forceRender = false) {
  const app = globalThis.__promoGame?.app
  const stage = app?.stage
  if (!stage) return
  let changed = false
  if (state.uiMode === 'bubbles') {
    for (const label of BUBBLE_HIDDEN_HUD_LABELS) {
      const node = stage.getChildByLabel(label, true)
      if (node) {
        if (node.visible) {
          node.visible = false
          changed = true
        }
        state.hiddenHudNodes.add(node)
      }
    }
  } else if (state.hiddenHudNodes.size > 0) {
    for (const node of state.hiddenHudNodes) {
      if (node && !node.destroyed && !node.visible) {
        node.visible = true
        changed = true
      }
    }
    state.hiddenHudNodes.clear()
  }
  if ((changed || forceRender) && app.render) {
    try {
      app.render()
    } catch {
      // Ignore render errors if stage is mid-teardown.
    }
  }
}

function getUiCanvas() {
  return document.getElementById('game')
}

function findVisible3DCanvases(uiCanvas) {
  const result = []
  const all = document.querySelectorAll('canvas')
  for (const el of all) {
    if (el === uiCanvas) break
    if (el.tagName !== 'CANVAS') continue
    if (el.getAttribute('aria-hidden') !== 'true') continue
    if (el.width <= 0 || el.height <= 0) continue
    if (getComputedStyle(el).display === 'none') continue
    result.push(el)
  }
  return result
}

function drawCaption(ctx, width, height, caption, captionAlpha = 1) {
  if (!caption) return
  const alpha = clamp(Number(captionAlpha), 0, 1)
  if (alpha <= 0.001) return
  const opts = typeof caption === 'string' ? { text: caption } : caption
  const text = typeof opts.text === 'string' ? opts.text.trim() : ''
  const subtitle = typeof opts.subtitle === 'string' ? opts.subtitle.trim() : ''
  if (!text && !subtitle) return

  const position = opts.position || 'bottom'
  const isCenter = position === 'center'
  const minSide = Math.min(width, height)
  const defaultFontSize = isCenter
    ? clamp(minSide * 0.052, 30, 62)
    : clamp(minSide * 0.034, 22, 40)
  const fontSize = Math.round(opts.fontSize || defaultFontSize)
  const subSize = Math.round(fontSize * 0.62)
  const fontFamily = opts.fontFamily || '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'
  const lines = text ? text.split('\n') : []
  const subLines = subtitle ? subtitle.split('\n') : []
  const lineGap = Math.round(fontSize * 1.32)
  const subGap = Math.round(subSize * 1.35)

  ctx.save()
  ctx.globalAlpha = alpha
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  let maxWidth = 0
  ctx.font = `700 ${fontSize}px ${fontFamily}`
  for (const line of lines) maxWidth = Math.max(maxWidth, ctx.measureText(line).width)
  ctx.font = `500 ${subSize}px ${fontFamily}`
  for (const line of subLines) maxWidth = Math.max(maxWidth, ctx.measureText(line).width)

  const padX = Math.round(fontSize * (isCenter ? 0.9 : 0.72))
  const padY = Math.round(fontSize * (isCenter ? 0.48 : 0.34))
  const textBlockH = lines.length * lineGap + (lines.length && subLines.length ? Math.round(fontSize * 0.25) : 0) + subLines.length * subGap
  const boxW = Math.min(width - 48, maxWidth + padX * 2)
  const boxH = textBlockH + padY * 2
  const boxX = (width - boxW) / 2

  let boxY
  if (position === 'top') boxY = Math.round(height * 0.06)
  else if (isCenter) boxY = Math.round((height - boxH) / 2)
  else boxY = Math.round(height - boxH - height * 0.038)

  const bgAlpha = opts.bgAlpha !== undefined ? clamp(opts.bgAlpha, 0, 1) : 0.68
  if (bgAlpha > 0.001) {
    const radius = Math.min(20, boxH / 2)
    ctx.fillStyle = `rgba(14, 18, 26, ${bgAlpha})`
    ctx.beginPath()
    ctx.roundRect(boxX, boxY, boxW, boxH, radius)
    ctx.fill()
    ctx.strokeStyle = opts.borderColor || 'rgba(255, 224, 166, 0.35)'
    ctx.lineWidth = 1.5
    ctx.stroke()
  }

  let cursorY = boxY + padY
  ctx.fillStyle = opts.color || '#ffffff'
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)'
  ctx.shadowBlur = Math.max(4, Math.round(fontSize * 0.18))
  ctx.shadowOffsetY = 2

  if (lines.length) {
    ctx.font = `700 ${fontSize}px ${fontFamily}`
    for (const line of lines) {
      ctx.fillText(line, width / 2, cursorY + lineGap / 2, boxW - padX)
      cursorY += lineGap
    }
  }
  if (lines.length && subLines.length) cursorY += Math.round(fontSize * 0.25)
  if (subLines.length) {
    ctx.font = `500 ${subSize}px ${fontFamily}`
    ctx.fillStyle = opts.subtitleColor || 'rgba(255, 248, 232, 0.92)'
    for (const line of subLines) {
      ctx.fillText(line, width / 2, cursorY + subGap / 2, boxW - padX)
      cursorY += subGap
    }
  }
  ctx.restore()
}

function compositeFrame() {
  const { ctx, width, height, overlay, activeShot } = state
  if (!ctx) return

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)

  const uiCanvas = getUiCanvas()
  const uiRect = uiCanvas?.getBoundingClientRect?.()
  const cssW = uiRect?.width || window.innerWidth || width
  const cssH = uiRect?.height || window.innerHeight || height
  const baseLeft = uiRect?.left || 0
  const baseTop = uiRect?.top || 0
  const scaleX = width / cssW
  const scaleY = height / cssH

  const canvases3d = findVisible3DCanvases(uiCanvas)
  for (const c3d of canvases3d) {
    const rect = c3d.getBoundingClientRect()
    const dx = (rect.left - baseLeft) * scaleX
    const dy = (rect.top - baseTop) * scaleY
    const dw = rect.width * scaleX
    const dh = rect.height * scaleY
    if (dw > 0 && dh > 0) {
      try {
        ctx.drawImage(c3d, dx, dy, dw, dh)
      } catch {
        // Ignore transient context errors between frames.
      }
    }
  }

  if (state.uiMode !== 'off' && uiCanvas && uiCanvas.width > 0 && uiCanvas.height > 0) {
    try {
      ctx.drawImage(uiCanvas, 0, 0, width, height)
    } catch {
      // Ignore transient context errors between frames.
    }
  }

  if (overlay.fadeAlpha > 0.001) {
    ctx.fillStyle = `rgba(0, 0, 0, ${clamp(overlay.fadeAlpha, 0, 1)})`
    ctx.fillRect(0, 0, width, height)
  }

  if (overlay.caption) {
    drawCaption(ctx, width, height, overlay.caption, overlay.captionAlpha)
  }

  if (activeShot && !activeShot.paused) {
    const now = performance.now()
    if (activeShot.lastFramePerfMs !== null) {
      const dt = now - activeShot.lastFramePerfMs
      activeShot.frameDeltas.push(dt)
      if (dt > (1000 / state.fps) * 1.5) activeShot.droppedFrames += 1
    }
    activeShot.lastFramePerfMs = now
    activeShot.frames += 1
  }
}

function maintainHudVisibility() {
  if (state.uiMode === 'bubbles') syncHudVisibility(false)
}

function attachTicker() {
  const app = globalThis.__promoGame?.app
  if (!app?.ticker) return false
  if (state.tickerApp === app) return true
  if (state.tickerApp?.ticker) {
    state.tickerApp.ticker.remove(maintainHudVisibility, null)
    state.tickerApp.ticker.remove(compositeFrame, null)
  }
  app.ticker.add(maintainHudVisibility, null, TICKER_PRIORITY_HIGH)
  app.ticker.add(compositeFrame, null, TICKER_PRIORITY_UTILITY)
  state.tickerApp = app
  return true
}

export function setUiMode(mode) {
  state.uiMode = normalizeUiMode(mode)
  syncHudVisibility(true)
  return state.uiMode
}

export function init({
  width = 1920,
  height = 1080,
  fps = 60,
  bitrate = 24_000_000,
  captureAudio = false,
  uiMode = 'off',
  chunkUrl = '/__promo-chunk',
} = {}) {
  state.width = width
  state.height = height
  state.fps = fps
  state.bitrate = bitrate
  state.captureAudio = Boolean(captureAudio)
  state.uiMode = normalizeUiMode(uiMode)
  state.chunkUrl = chunkUrl

  if (!state.canvas) {
    state.canvas = document.createElement('canvas')
    state.ctx = state.canvas.getContext('2d', { alpha: false })
  }
  state.canvas.width = width
  state.canvas.height = height

  attachTicker()
  syncHudVisibility(true)
  state.initialized = true
  compositeFrame()
  return { width, height, fps, bitrate, captureAudio: state.captureAudio, uiMode: state.uiMode }
}

function pickMimeType(requested, hasAudio) {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('MediaRecorder is unavailable in this browser context')
  }
  if (requested) {
    if (MediaRecorder.isTypeSupported(requested)) return requested
    throw new Error(`Requested MediaRecorder mimeType is not supported: ${requested}`)
  }
  const candidates = hasAudio ? MIME_WITH_AUDIO : MIME_VIDEO_ONLY
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime
  }
  return ''
}

export async function warmEncoder({ durationMs = 350, mimeType, force = false } = {}) {
  if (!state.initialized) throw new Error('Promo recorder is not initialized')
  if (state.encoderWarmed && !force) {
    return { warmed: true, skipped: true }
  }
  if (state.activeShot) {
    return { warmed: state.encoderWarmed, skipped: true }
  }

  attachTicker()
  await nextFrame()
  await nextFrame()
  compositeFrame()

  const stream = state.canvas.captureStream(state.fps)
  let hasAudioTrack = false
  if (state.captureAudio) {
    const audioTracks = globalThis.__promoAudioDest?.stream?.getAudioTracks?.() || []
    for (const track of audioTracks) {
      if (track.readyState === 'live') {
        stream.addTrack(track.clone())
        hasAudioTrack = true
      }
    }
  }

  const chosenMime = pickMimeType(mimeType, hasAudioTrack)
  const recorderOptions = {
    videoBitsPerSecond: state.bitrate,
  }
  if (chosenMime) recorderOptions.mimeType = chosenMime
  if (hasAudioTrack) recorderOptions.audioBitsPerSecond = 192_000

  const recorder = new MediaRecorder(stream, recorderOptions)
  recorder.ondataavailable = () => {}
  const warmMs = Math.max(100, Number(durationMs) || 350)

  try {
    recorder.start(100)
    await new Promise(resolve => setTimeout(resolve, warmMs))
    if (recorder.state !== 'inactive') {
      await new Promise(resolve => {
        const done = () => resolve()
        recorder.addEventListener('stop', done, { once: true })
        recorder.addEventListener('error', done, { once: true })
        try {
          recorder.stop()
        } catch {
          resolve()
        }
      })
    }
    state.encoderWarmed = true
  } finally {
    for (const track of stream.getTracks()) {
      try {
        track.stop()
      } catch {
        // Ignore already-stopped tracks.
      }
    }
  }

  return {
    warmed: true,
    skipped: false,
    mimeType: chosenMime || recorder.mimeType || 'video/webm',
    durationMs: warmMs,
  }
}

export async function startShot({ shotId, mimeType } = {}) {
  if (!state.initialized) throw new Error('Promo recorder is not initialized')
  if (state.activeShot) throw new Error(`Shot already recording: ${state.activeShot.shotId}`)
  if (!shotId) throw new Error('startShot requires shotId')

  attachTicker()
  await nextFrame()
  await nextFrame()
  compositeFrame()

  const stream = state.canvas.captureStream(state.fps)
  let hasAudioTrack = false
  if (state.captureAudio) {
    const audioTracks = globalThis.__promoAudioDest?.stream?.getAudioTracks?.() || []
    for (const track of audioTracks) {
      if (track.readyState === 'live') {
        // Clone so stopping the shot stream never terminates the shared mirror destination.
        stream.addTrack(track.clone())
        hasAudioTrack = true
      }
    }
  }

  const chosenMime = pickMimeType(mimeType, hasAudioTrack)
  const ext = chosenMime.startsWith('video/mp4') ? 'mp4' : 'webm'
  const recorderOptions = {
    videoBitsPerSecond: state.bitrate,
  }
  if (chosenMime) recorderOptions.mimeType = chosenMime
  if (hasAudioTrack) recorderOptions.audioBitsPerSecond = 192_000

  const recorder = new MediaRecorder(stream, recorderOptions)
  const shot = {
    shotId,
    mimeType: chosenMime || recorder.mimeType || 'video/webm',
    ext,
    stream,
    recorder,
    seq: 0,
    bytes: 0,
    uploadChain: Promise.resolve(),
    uploadError: null,
    recorderError: null,
    startedAt: performance.now(),
    paused: false,
    pausedAt: null,
    pausedDurationMs: 0,
    frames: 0,
    frameDeltas: [],
    droppedFrames: 0,
    lastFramePerfMs: null,
  }

  recorder.ondataavailable = event => {
    const blob = event.data
    if (!blob || blob.size <= 0) return
    const chunkSeq = shot.seq++
    shot.bytes += blob.size
    shot.uploadChain = shot.uploadChain.then(async () => {
      if (shot.uploadError) return
      const response = await fetch(state.chunkUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'X-Promo-Shot-Id': shot.shotId,
          'X-Promo-Ext': shot.ext,
          'X-Promo-Seq': String(chunkSeq),
        },
        body: blob,
      })
      if (!response.ok) {
        const text = await response.text().catch(() => '')
        throw new Error(`Chunk upload failed (${response.status}): ${text}`)
      }
    }).catch(error => {
      shot.uploadError ??= error
    })
  }

  recorder.onerror = event => {
    shot.recorderError ??= event.error || new Error('MediaRecorder error')
  }

  state.activeShot = shot
  recorder.start(500)
  return { mimeType: shot.mimeType, ext: shot.ext }
}

export function pauseShot() {
  const shot = state.activeShot
  if (!shot || shot.paused) return false
  if (shot.recorder.state === 'recording') {
    shot.recorder.pause()
    shot.paused = true
    shot.pausedAt = performance.now()
    shot.lastFramePerfMs = null
    return true
  }
  return false
}

export function resumeShot() {
  const shot = state.activeShot
  if (!shot || !shot.paused) return false
  if (shot.recorder.state === 'paused') {
    if (shot.pausedAt !== null) {
      shot.pausedDurationMs += Math.max(0, performance.now() - shot.pausedAt)
    }
    shot.paused = false
    shot.pausedAt = null
    shot.lastFramePerfMs = null
    shot.recorder.resume()
    return true
  }
  return false
}

export async function stopShot() {
  const shot = state.activeShot
  if (!shot) throw new Error('No active shot to stop')

  const { recorder, stream } = shot
  if (recorder.state !== 'inactive') {
    await new Promise(resolve => {
      const done = () => resolve()
      recorder.addEventListener('stop', done, { once: true })
      recorder.addEventListener('error', done, { once: true })
      try {
        recorder.stop()
      } catch {
        resolve()
      }
    })
  }

  for (const track of stream.getTracks()) {
    try {
      track.stop()
    } catch {
      // Ignore already-stopped tracks.
    }
  }

  await shot.uploadChain
  state.activeShot = null

  if (shot.recorderError) throw shot.recorderError
  if (shot.uploadError) throw shot.uploadError

  const endAt = shot.pausedAt ?? performance.now()
  const durationMs = Math.max(0, endAt - shot.startedAt - shot.pausedDurationMs)
  const actualFps = durationMs > 0 ? shot.frames / (durationMs / 1000) : 0
  const sorted = shot.frameDeltas.slice().sort((a, b) => a - b)
  const p95FrameMs = sorted.length
    ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]
    : 0
  const maxFrameMs = sorted.length ? sorted[sorted.length - 1] : 0
  const dropRatio = shot.frames > 0 ? shot.droppedFrames / shot.frames : 0

  return {
    mimeType: shot.mimeType,
    ext: shot.ext,
    durationMs: Math.round(durationMs),
    bytes: shot.bytes,
    telemetry: {
      frames: shot.frames,
      actualFps: Number(actualFps.toFixed(2)),
      targetFps: state.fps,
      p95FrameMs: Number(p95FrameMs.toFixed(2)),
      maxFrameMs: Number(maxFrameMs.toFixed(2)),
      droppedFrames: shot.droppedFrames,
      dropRatio: Number(dropRatio.toFixed(4)),
    },
  }
}

export function animateCamera({ to = {}, durationMs = 1500, easing = 'easeInOutCubic' } = {}) {
  const harbor = globalThis.__promoHarbor
  if (!harbor) throw new Error('Harbor instance is not available for camera animation')
  const ease = EASINGS[easing]
  if (!ease) {
    throw new Error(`Unknown camera easing "${easing}". Supported: ${Object.keys(EASINGS).join(', ')}`)
  }

  if (state.cameraAnim) {
    state.cameraAnim.cancel()
    state.cameraAnim = null
  }

  harbor.stopPlacementFocus?.()
  const from = {
    cx: harbor.cx,
    cz: harbor.cz,
    zoom: harbor.zoom,
    angle: harbor.angle,
  }
  const target = {
    cx: to.cx !== undefined ? to.cx : from.cx,
    cz: to.cz !== undefined ? to.cz : from.cz,
    zoom: to.zoom !== undefined ? to.zoom : from.zoom,
    angle: to.angle !== undefined ? to.angle : from.angle,
  }

  const snapshot = () => ({
    cx: harbor.cx,
    cz: harbor.cz,
    zoom: harbor.zoom,
    angle: harbor.angle,
    elevation: harbor.elevation,
  })

  if (!durationMs || durationMs <= 0) {
    harbor.cx = target.cx
    harbor.cz = target.cz
    harbor.zoom = target.zoom
    harbor.angle = target.angle
    harbor.targetAngle = target.angle
    harbor.view()
    return Promise.resolve(snapshot())
  }

  return new Promise(resolve => {
    const startMs = performance.now()
    const ticker = globalThis.__promoGame?.app?.ticker
    let done = false
    let rafId = null

    const finish = () => {
      if (done) return
      done = true
      if (ticker) ticker.remove(step)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (state.cameraAnim?.cancel === cancel) state.cameraAnim = null
      resolve(snapshot())
    }

    const cancel = () => finish()

    const step = () => {
      if (done) return
      const t = clamp((performance.now() - startMs) / durationMs, 0, 1)
      const e = ease(t)
      harbor.cx = from.cx + (target.cx - from.cx) * e
      harbor.cz = from.cz + (target.cz - from.cz) * e
      harbor.zoom = from.zoom + (target.zoom - from.zoom) * e
      const nextAngle = from.angle + (target.angle - from.angle) * e
      harbor.angle = nextAngle
      harbor.targetAngle = nextAngle
      harbor.view()
      if (t >= 1) {
        finish()
      } else if (!ticker) {
        rafId = requestAnimationFrame(step)
      }
    }

    state.cameraAnim = { cancel }
    if (ticker) ticker.add(step, null, TICKER_PRIORITY_HIGH)
    else rafId = requestAnimationFrame(step)
  })
}

export function animateInteriorCamera({ to = {}, durationMs = 1500, easing = 'easeInOutCubic' } = {}) {
  const interior = globalThis.__promoInterior
  if (!interior || interior.disposed) {
    throw new Error('HouseInteriorScene instance is not available for interior camera animation')
  }
  const ease = EASINGS[easing]
  if (!ease) {
    throw new Error(`Unknown camera easing "${easing}". Supported: ${Object.keys(EASINGS).join(', ')}`)
  }

  if (state.interiorCameraAnim) {
    state.interiorCameraAnim.cancel()
    state.interiorCameraAnim = null
  }

  const from = {
    cx: interior.cx,
    cz: interior.cz,
    zoom: interior.zoom,
    angle: interior.angle,
  }
  const target = {
    cx: to.cx !== undefined ? to.cx : from.cx,
    cz: to.cz !== undefined ? to.cz : from.cz,
    zoom: to.zoom !== undefined ? to.zoom : from.zoom,
    angle: to.angle !== undefined ? to.angle : from.angle,
  }

  const snapshot = () => ({
    cx: interior.cx,
    cz: interior.cz,
    zoom: interior.zoom,
    angle: interior.angle,
    wallMode: interior.wallMode,
    lightsOn: interior.lightsOn,
  })

  if (!durationMs || durationMs <= 0) {
    const angleChanged = Math.abs(target.angle - interior.angle) > 1e-6
    interior.cx = target.cx
    interior.cz = target.cz
    interior.zoom = target.zoom
    interior.angle = target.angle
    interior.targetAngle = target.angle
    if (angleChanged) interior.applyCutaway()
    interior.updateCamera()
    interior.dirty = true
    return Promise.resolve(snapshot())
  }

  return new Promise(resolve => {
    const startMs = performance.now()
    const ticker = globalThis.__promoGame?.app?.ticker
    let done = false
    let rafId = null

    const finish = () => {
      if (done) return
      done = true
      if (ticker) ticker.remove(step, null)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (state.interiorCameraAnim?.cancel === cancel) state.interiorCameraAnim = null
      resolve(snapshot())
    }

    const cancel = () => finish()

    const step = () => {
      if (done) return
      if (interior.disposed) {
        finish()
        return
      }
      const t = clamp((performance.now() - startMs) / durationMs, 0, 1)
      const e = ease(t)
      const prevAngle = interior.angle
      interior.cx = from.cx + (target.cx - from.cx) * e
      interior.cz = from.cz + (target.cz - from.cz) * e
      interior.zoom = from.zoom + (target.zoom - from.zoom) * e
      const nextAngle = from.angle + (target.angle - from.angle) * e
      interior.angle = nextAngle
      interior.targetAngle = nextAngle
      if (Math.abs(nextAngle - prevAngle) > 1e-6) {
        interior.applyCutaway()
      }
      interior.updateCamera()
      interior.dirty = true
      if (t >= 1) {
        finish()
      } else if (!ticker) {
        rafId = requestAnimationFrame(step)
      }
    }

    state.interiorCameraAnim = { cancel }
    if (ticker) ticker.add(step, null, TICKER_PRIORITY_HIGH)
    else rafId = requestAnimationFrame(step)
  })
}

export function setOverlay(patch = {}) {
  if (patch.fadeAlpha !== undefined) {
    if (state.fadeAnim) {
      state.fadeAnim.cancel()
      state.fadeAnim = null
    }
    state.overlay.fadeAlpha = clamp(Number(patch.fadeAlpha) || 0, 0, 1)
  }
  if ('caption' in patch) {
    state.overlay.caption = patch.caption ?? null
  }
  if (patch.captionAlpha !== undefined) {
    if (state.captionFadeAnim) {
      state.captionFadeAnim.cancel()
      state.captionFadeAnim = null
    }
    state.overlay.captionAlpha = clamp(Number(patch.captionAlpha) || 0, 0, 1)
  }
  return { ...state.overlay }
}

export function fadeTo(targetAlpha, durationMs = 600, easing = 'easeInOutSine') {
  const ease = EASINGS[easing]
  if (!ease) {
    throw new Error(`Unknown fade easing "${easing}". Supported: ${Object.keys(EASINGS).join(', ')}`)
  }
  if (state.fadeAnim) {
    state.fadeAnim.cancel()
    state.fadeAnim = null
  }
  const startAlpha = state.overlay.fadeAlpha
  const endAlpha = clamp(Number(targetAlpha) || 0, 0, 1)

  if (!durationMs || durationMs <= 0) {
    state.overlay.fadeAlpha = endAlpha
    return Promise.resolve(endAlpha)
  }

  return new Promise(resolve => {
    const startMs = performance.now()
    const ticker = globalThis.__promoGame?.app?.ticker
    let done = false
    let rafId = null

    const finish = () => {
      if (done) return
      done = true
      if (ticker) ticker.remove(step, null)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (state.fadeAnim?.cancel === cancel) state.fadeAnim = null
      resolve(state.overlay.fadeAlpha)
    }

    const cancel = () => finish()

    const step = () => {
      if (done) return
      const t = clamp((performance.now() - startMs) / durationMs, 0, 1)
      state.overlay.fadeAlpha = startAlpha + (endAlpha - startAlpha) * ease(t)
      if (t >= 1) {
        finish()
      } else if (!ticker) {
        rafId = requestAnimationFrame(step)
      }
    }

    state.fadeAnim = { cancel }
    if (ticker) ticker.add(step, null, TICKER_PRIORITY_HIGH)
    else rafId = requestAnimationFrame(step)
  })
}

export function fadeCaptionTo(targetAlpha, durationMs = 350, easing = 'easeInOutSine') {
  const ease = EASINGS[easing]
  if (!ease) {
    throw new Error(`Unknown fade easing "${easing}". Supported: ${Object.keys(EASINGS).join(', ')}`)
  }
  if (state.captionFadeAnim) {
    state.captionFadeAnim.cancel()
    state.captionFadeAnim = null
  }
  const startAlpha = state.overlay.captionAlpha
  const endAlpha = clamp(Number(targetAlpha) || 0, 0, 1)

  if (!durationMs || durationMs <= 0) {
    state.overlay.captionAlpha = endAlpha
    return Promise.resolve(endAlpha)
  }

  return new Promise(resolve => {
    const startMs = performance.now()
    const ticker = globalThis.__promoGame?.app?.ticker
    let done = false
    let rafId = null

    const finish = () => {
      if (done) return
      done = true
      if (ticker) ticker.remove(step, null)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (state.captionFadeAnim?.cancel === cancel) state.captionFadeAnim = null
      resolve(state.overlay.captionAlpha)
    }

    const cancel = () => finish()

    const step = () => {
      if (done) return
      const t = clamp((performance.now() - startMs) / durationMs, 0, 1)
      state.overlay.captionAlpha = startAlpha + (endAlpha - startAlpha) * ease(t)
      if (t >= 1) {
        finish()
      } else if (!ticker) {
        rafId = requestAnimationFrame(step)
      }
    }

    state.captionFadeAnim = { cancel }
    if (ticker) ticker.add(step, null, TICKER_PRIORITY_HIGH)
    else rafId = requestAnimationFrame(step)
  })
}

export function waitForStableFps(options = {}) {
  attachTicker()
  const rawTarget = Number(options.targetFps ?? state.fps)
  const targetFps = Number.isFinite(rawTarget) && rawTarget > 0 ? rawTarget : 60
  const consecutiveFrames = Math.max(1, Math.round(Number(options.consecutiveFrames ?? 30) || 30))
  const thresholdMs = Number.isFinite(Number(options.maxFrameMs)) && Number(options.maxFrameMs) > 0
    ? Number(options.maxFrameMs)
    : (1000 / targetFps) * 1.35
  const minWarmupMs = Math.max(0, Number(options.minWarmupMs ?? 300) || 0)
  const timeoutMs = Math.max(0, Number(options.timeoutMs ?? 8000) || 0)

  return new Promise(resolve => {
    const startMs = performance.now()
    const ticker = globalThis.__promoGame?.app?.ticker
    const recent = []
    let prevMs = null
    let streak = 0
    let done = false
    let rafId = null

    const finish = stable => {
      if (done) return
      done = true
      if (ticker) ticker.remove(step, null)
      if (rafId !== null) cancelAnimationFrame(rafId)
      clearTimeout(guardTimer)
      const sorted = recent.slice().sort((a, b) => a - b)
      const p95FrameMs = sorted.length
        ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]
        : 0
      const observedMaxMs = sorted.length ? sorted[sorted.length - 1] : 0
      const avgMs = recent.length
        ? recent.reduce((sum, v) => sum + v, 0) / recent.length
        : 0
      const recentFps = avgMs > 0 ? 1000 / avgMs : 0
      resolve({
        stable,
        waitedMs: Math.round(Math.max(0, performance.now() - startMs)),
        streak,
        targetFps,
        thresholdMs: Number(thresholdMs.toFixed(2)),
        recentFps: Number(recentFps.toFixed(2)),
        p95FrameMs: Number(p95FrameMs.toFixed(2)),
        maxFrameMs: Number(observedMaxMs.toFixed(2)),
      })
    }

    const step = () => {
      if (done) return
      const now = performance.now()
      const elapsed = now - startMs
      if (prevMs !== null) {
        const dt = now - prevMs
        recent.push(dt)
        if (recent.length > consecutiveFrames) recent.shift()
        if (dt <= thresholdMs) streak += 1
        else streak = 0
      }
      prevMs = now

      if (elapsed >= minWarmupMs && streak >= consecutiveFrames) {
        finish(true)
        return
      }
      if (elapsed >= timeoutMs) {
        finish(false)
        return
      }
      if (!ticker) {
        rafId = requestAnimationFrame(step)
      }
    }

    const guardTimer = setTimeout(() => finish(false), timeoutMs + 250)
    if (ticker) ticker.add(step, null, TICKER_PRIORITY_UTILITY)
    else rafId = requestAnimationFrame(step)
  })
}

const BGM_GAIN_MULTIPLIER = 13.104
const BGM_LIMIT_KNEE = 0.7
const BGM_LIMIT_RANGE = 4

function buildBgmLimitCurve() {
  const size = 4097
  const curve = new Float32Array(size)
  for (let i = 0; i < size; i += 1) {
    const x = ((i / (size - 1)) * 2 - 1) * BGM_LIMIT_RANGE
    const magnitude = Math.abs(x)
    const y = magnitude <= BGM_LIMIT_KNEE
      ? magnitude
      : BGM_LIMIT_KNEE + (1 - BGM_LIMIT_KNEE) * Math.tanh((magnitude - BGM_LIMIT_KNEE) / (1 - BGM_LIMIT_KNEE))
    curve[i] = Math.sign(x) * y
  }
  return curve
}

function encodeStereoWav16(audioBuffer) {
  const numChannels = 2
  const sampleRate = audioBuffer.sampleRate
  const numFrames = audioBuffer.length
  const bytesPerSample = 2
  const blockAlign = numChannels * bytesPerSample
  const byteRate = sampleRate * blockAlign
  const dataBytes = numFrames * blockAlign
  const buffer = new ArrayBuffer(44 + dataBytes)
  const view = new DataView(buffer)

  const writeAscii = (offset, text) => {
    for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i))
  }

  writeAscii(0, 'RIFF')
  view.setUint32(4, 36 + dataBytes, true)
  writeAscii(8, 'WAVE')
  writeAscii(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, byteRate, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, 16, true)
  writeAscii(36, 'data')
  view.setUint32(40, dataBytes, true)

  const left = audioBuffer.getChannelData(0)
  const right = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : left
  let offset = 44
  for (let i = 0; i < numFrames; i += 1) {
    const l = clamp(left[i], -1, 1)
    const r = clamp(right[i], -1, 1)
    view.setInt16(offset, l < 0 ? Math.max(-32768, Math.round(l * 0x8000)) : Math.min(32767, Math.round(l * 0x7fff)), true)
    view.setInt16(offset + 2, r < 0 ? Math.max(-32768, Math.round(r * 0x8000)) : Math.min(32767, Math.round(r * 0x7fff)), true)
    offset += 4
  }
  return buffer
}

export async function renderGameBgm({
  trackId = 'field',
  durationSec = 60,
  volumePercent = 80,
  sampleRate = 48000,
  uploadUrl = '/__promo-bgm',
  fileName,
} = {}) {
  const { bgmPool, loadBgmTrack, pickGlobalBgmTrack, pageTrackGains } = await import('/src/content/page-bgm.ts')
  let resolvedTrackId = trackId
  if (resolvedTrackId === 'random') {
    resolvedTrackId = pickGlobalBgmTrack()
  } else if (!bgmPool.includes(resolvedTrackId)) {
    throw new Error(`Unknown game BGM track "${resolvedTrackId}". Available tracks: ${bgmPool.join(', ')}, random`)
  }

  const score = await loadBgmTrack(resolvedTrackId)
  const targetSampleRate = Math.max(8000, Math.round(Number(sampleRate) || 48000))
  const renderSec = Math.max(1, Number(durationSec) || 60) + 2
  const totalSamples = Math.ceil(renderSec * targetSampleRate)
  const OfflineCtx = globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext
  if (!OfflineCtx) {
    throw new Error('OfflineAudioContext is unavailable in this browser context')
  }

  const offlineCtx = new OfflineCtx(2, totalSamples, targetSampleRate)
  const musicBus = offlineCtx.createGain()
  const volPct = Number.isFinite(Number(volumePercent)) ? Number(volumePercent) : 80
  musicBus.gain.value = (clamp(volPct, 0, 100) / 100) * BGM_GAIN_MULTIPLIER

  const limiterInput = offlineCtx.createGain()
  limiterInput.gain.value = 1 / BGM_LIMIT_RANGE

  const limiter = offlineCtx.createWaveShaper()
  limiter.curve = buildBgmLimitCurve()

  musicBus.connect(limiterInput).connect(limiter).connect(offlineCtx.destination)

  const hz = pitch => 440 * (2 ** ((pitch - 69) / 12))
  const secondsPerBeat = 60 / score.bpm
  const loudness = pageTrackGains[resolvedTrackId] ?? 1
  const loopBeats = Number(score.loopBeats) > 0 ? Number(score.loopBeats) : 64

  for (const voice of score.voices) {
    if (!voice.notes || voice.notes.length === 0) continue
    for (let loop = 0; ; loop += 1) {
      const loopStartSec = loop * loopBeats * secondsPerBeat
      if (loopStartSec >= renderSec) break
      for (const [beat, pitch, dur] of voice.notes) {
        const start = (loop * loopBeats + beat) * secondsPerBeat
        if (start >= renderSec) continue
        const durSec = Math.max(0.005, dur * secondsPerBeat)
        const rise = Math.min(Math.max(0.001, voice.attack), durSec * 0.99)
        const peak = Math.max(0.0002, voice.level * loudness)

        const osc = offlineCtx.createOscillator()
        const gain = offlineCtx.createGain()
        osc.type = voice.type
        osc.frequency.setValueAtTime(hz(pitch), start)
        gain.gain.setValueAtTime(0, start)
        gain.gain.linearRampToValueAtTime(peak, start + rise)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + durSec)
        osc.connect(gain).connect(musicBus)
        osc.start(start)
        osc.stop(start + durSec + 0.01)
      }
    }
  }

  const renderedBuffer = await offlineCtx.startRendering()
  const wavBuffer = encodeStereoWav16(renderedBuffer)
  const safeFileName = (fileName && /^[a-z0-9][a-z0-9._-]*\.wav$/i.test(fileName))
    ? fileName
    : `bgm-${resolvedTrackId}-${Date.now()}.wav`

  const response = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'audio/wav',
      'X-Promo-Bgm-File': safeFileName,
    },
    body: wavBuffer,
  })
  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`BGM upload failed (${response.status}): ${text}`)
  }
  const uploaded = await response.json()
  return {
    trackId: resolvedTrackId,
    title: score.title,
    bpm: score.bpm,
    durationSec: renderSec,
    sampleRate: targetSampleRate,
    path: uploaded.path,
    bytes: uploaded.bytes,
  }
}

export function getState() {
  return {
    initialized: state.initialized,
    width: state.width,
    height: state.height,
    fps: state.fps,
    bitrate: state.bitrate,
    captureAudio: state.captureAudio,
    uiMode: state.uiMode,
    recording: Boolean(state.activeShot),
    overlay: { ...state.overlay },
  }
}

globalThis.__promoRecorder = {
  init,
  setUiMode,
  startShot,
  pauseShot,
  resumeShot,
  stopShot,
  animateCamera,
  animateInteriorCamera,
  setOverlay,
  fadeTo,
  fadeCaptionTo,
  waitForStableFps,
  warmEncoder,
  renderGameBgm,
  getState,
}
