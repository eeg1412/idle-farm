import { Container, type Application, type Graphics, type Text } from '../gl-ui/index.ts'
import type { SharedThreeHost } from '../harbor/shared-renderer.ts'
import { t } from '../i18n/index.ts'
import { graphicsProfile, graphicsState } from '../platform/graphics.ts'
import { performanceGpuName, subscribeMapPerformance } from '../platform/graphics-detect.ts'

interface Options {
  app: Application
  panel(parent: Container, x: number, y: number, width: number, height: number,
    fill: number, outline: number, radius: number): Graphics
  textNode(parent: Container, value: string, x: number, y: number, width: number, options: object): Text
  getHost(): SharedThreeHost | undefined
  markDirty(): void
}

const width = 250
const height = 176
const gap = 3
const slowMs = 50
const missing = '—'
const decimal = (n: number) => Number.isFinite(n) ? n.toFixed(1) : missing
const pixels = (canvas?: HTMLCanvasElement) => canvas ? `${canvas.width} × ${canvas.height}` : missing
const mib = (bytes?: number) => bytes == null ? missing : Math.round(bytes / 1048576)
type Heap = { usedJSHeapSize: number, totalJSHeapSize: number, jsHeapSizeLimit: number }

export function createPerformanceHud({ app, panel, textNode, getHost, markDirty }: Options) {
  const layer = new Container()
  layer.eventMode = 'none'

  function section() {
    const group = layer.addChild(new Container())
    panel(group, 0, 0, width, height, 0x0c2328, 0, 8).alpha = 0.8
    return group
  }

  const frames = section()
  const device = section()

  function row(group: Container, index: number, title: string) {
    const y = 16 + index * 16
    const color = index === 0 ? 0x8ff4ca : 0xbdd4df
    const caption = textNode(group, title, 10, y, 108, { size: 12, color, wrap: false })
    caption.anchor.set(0, 0.5)
    const room = width - 26 - caption.width
    const value = textNode(group, missing, width - 10, y, room,
      { size: 12, color: index === 0 ? color : 0xffffff, wrap: false })
    value.anchor.set(1, 0.5)
    return (next: string) => {
      if (next === value.text) return
      value.text = next
      value.scale.set(Math.max(0.25, Math.min(1, room / value.bounds.width)))
    }
  }

  const fps = row(frames, 0, t('management.settings.performance.fps'))
  const times = row(frames, 1, t('management.settings.performance.frameMs'))
  const slow = row(frames, 2, t('management.settings.performance.slow', { ms: slowMs }))
  const mapCost = row(frames, 3, t('management.settings.performance.mapTime'))
  const uiCost = row(frames, 4, t('management.settings.performance.uiTime'))
  const draws = row(frames, 5, t('management.settings.performance.draws'))
  const primitives = row(frames, 6, t('management.settings.performance.primitives'))
  const resources = row(frames, 7, t('management.settings.performance.resources'))
  const batches = row(frames, 8, t('management.settings.performance.batches'))
  const textures = row(frames, 9, t('management.settings.performance.textures'))

  const quality = row(device, 0, t('management.settings.quality'))
  const shadows = row(device, 1, t('management.settings.performance.shadows'))
  const mapSize = row(device, 2, t('management.settings.performance.mapSize'))
  const uiSize = row(device, 3, t('management.settings.performance.uiSize'))
  const ratio = row(device, 4, t('management.settings.performance.ratio'))
  const heap = row(device, 5, t('management.settings.performance.heap'))
  const hardware = row(device, 6, t('management.settings.performance.hardware'))
  const preference = row(device, 7, t('management.settings.gpu'))
  const gpuName = textNode(device, missing, 10, 152, width - 20,
    { size: 11, color: 0xffffff, wrap: true, maxHeight: 32 })
  gpuName.anchor.set(0, 0.5)

  function layout(right: number, top: number, availableWidth: number, availableHeight: number) {
    const wide = availableHeight < height * 2 + gap
      && availableWidth / (width * 2 + gap) > availableHeight / (height * 2 + gap)
    const w = wide ? width * 2 + gap : width
    const h = wide ? height : height * 2 + gap
    const scale = Math.max(0, Math.min(1, availableWidth / w, availableHeight / h))
    device.position.set(wide ? width + gap : 0, wide ? 0 : height + gap)
    layer.position.set(right - w * scale, top)
    layer.scale.set(scale)
  }

  const intervals: number[] = []
  let start: number | undefined
  let last = 0
  let mapFrames = 0, mapMs = 0, gpuSamples = 0, gpuMs = 0, uiFrames = 0, uiMs = 0
  let calls = 0, triangles = 0, points = 0, lines = 0
  let host: SharedThreeHost | undefined
  let unsubscribeMap: (() => void) | undefined
  let unsubscribeHost: (() => void) | undefined

  function clearSamples() {
    intervals.length = 0
    mapFrames = mapMs = gpuSamples = gpuMs = uiFrames = uiMs = 0
  }

  function reset() {
    unsubscribeHost?.()
    unsubscribeMap?.()
    unsubscribeHost = unsubscribeMap = undefined
    host = undefined
    start = undefined
    clearSamples()
  }

  function refresh(elapsed: number) {
    const info = host && !host.contextLost ? host.renderer.info : undefined
    const n = intervals.length
    intervals.sort((a, b) => a - b)
    const rate = (count: number) => decimal(count * 1000 / elapsed)
    fps(`${rate(n)} / ${info ? rate(mapFrames) : missing} / ${rate(uiFrames)}`)
    times(n ? `${decimal(elapsed / n)} / ${decimal(intervals[Math.ceil(n * 0.95) - 1])} / ${decimal(intervals[n - 1])}` : missing)
    slow(n ? `${intervals.filter(ms => ms > slowMs).length} / ${n}` : missing)
    mapCost(`${decimal(mapMs / mapFrames)} / ${decimal(gpuMs / gpuSamples)}`)
    uiCost(decimal(uiMs / uiFrames))

    // Draw counts describe the last completed frame of each renderer in this window.
    draws(mapFrames ? `${calls} / ${triangles}` : missing)
    primitives(mapFrames ? `${points} / ${lines}` : missing)
    resources(info ? `${info.memory.geometries} / ${info.memory.textures} / ${info.programs?.length ?? missing}` : missing)
    const collector = app.renderer.batch.collector
    let count = 0
    for (let i = 0; uiFrames && i < collector.instructionCount; i++) {
      if (collector.instructions[i].type === 'batch') count++
    }
    batches(uiFrames ? `${count} / ${collector.indexCount / 3}` : missing)
    textures(`${uiFrames ? collector.textureCount : missing} / ${app.renderer.three.info.memory.textures}`)

    const state = graphicsState()
    const profile = graphicsProfile()
    const cap = app.ticker?.maxFPS
    quality(t('management.settings.performance.qualityValue', {
      mode: state.detecting ? t('management.settings.detecting') : state.mode === 'auto'
        ? t('management.settings.qualityTier.auto') : t('management.settings.performance.manual'),
      tier: t(`management.settings.qualityTier.${state.tier}`),
      power: state.powerSaving ? t('management.settings.performance.savingOn') : t('management.settings.performance.savingOff'),
      limit: cap ? t('management.settings.performance.capped', { fps: cap }) : t('management.settings.performance.uncapped'),
    }))
    shadows(t('management.settings.performance.shadowValue', {
      size: profile.shadowSize, ms: profile.minShadowIntervalMs, steps: profile.localLightSteps,
    }))
    mapSize(pixels(host?.canvas))
    uiSize(pixels(app.canvas))
    ratio(`${window.devicePixelRatio.toFixed(2)} / ${app.renderer.resolution.toFixed(2)}`)
    const memory = (performance as Performance & { memory?: Heap }).memory
    heap(memory ? `${mib(memory.usedJSHeapSize)} / ${mib(memory.totalJSHeapSize)} / ${mib(memory.jsHeapSizeLimit)}` : missing)
    hardware(`${navigator.hardwareConcurrency || missing} / ${(navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? missing}`)
    preference(state.gpu === 'high-performance'
      ? t('management.settings.gpuPreference.highPerformance') : t('management.settings.gpuPreference.lowPower'))
    const name = (info && performanceGpuName()) || missing
    if (name !== gpuName.text) {
      gpuName.text = name
      // Reflow long driver strings before scaling so the name can still use the entire row.
      let scale = 1
      gpuName.style.wordWrapWidth = width - 20
      while (scale > 0.25 && (gpuName.bounds.height * scale > 32 || gpuName.bounds.width * scale > width - 20)) {
        scale = Math.max(0.25, scale * 0.9)
        gpuName.style.wordWrapWidth = (width - 20) / scale
      }
      gpuName.scale.set(scale)
    }
    markDirty()
  }

  function tick(now: number) {
    const current = getHost()
    if (start === undefined || host !== current) {
      reset()
      host = current
      unsubscribeHost = host?.subscribe({ onContextLost: reset, onContextRestored: reset, onRendererReplaced: reset })
      unsubscribeMap = subscribeMapPerformance({
        frame(cpu, draws, tris, dots, segments) {
          mapFrames++
          mapMs += cpu
          calls = draws
          triangles = tris
          points = dots
          lines = segments
        },
        gpu(ms) { gpuSamples++; gpuMs += ms },
      })
      start = last = now
      refresh(0)
      return
    }
    intervals.push(now - last)
    last = now
    if (now - start < 1000) return
    refresh(now - start)
    start = now
    clearSamples()
  }

  function uiRendered(cpuMs: number) {
    if (start === undefined) return
    uiFrames++
    uiMs += cpuMs
  }

  function destroy() {
    reset()
    layer.destroy({ children: true, style: true })
  }

  return { layer, layout, tick, uiRendered, reset, destroy }
}
