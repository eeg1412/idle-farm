// Graphics settings for this browser. The values live in localStorage only and never
// enter the game save. The automatic tier is decided by graphics-detect.ts at runtime.
export type GraphicsTier = 'high' | 'medium' | 'low'
export type GraphicsMode = 'auto' | GraphicsTier
export type GpuPreference = 'high-performance' | 'low-power'
export type RainShadowFilter = 'full' | 'backdrop' | 'off'
export interface GraphicsProfile {
  pixels: number
  /**
   * Multisampling of the map's static offscreen cache only. The map's default framebuffer
   * is always created with antialiasing, so changing tiers never rebuilds the renderer.
   */
  antialias: boolean
  shadowSize: number
  shadowFilter: 'pcf' | 'basic'
  /** 0 = unlimited */
  maxFps: number
  localLightSteps: number
  minorLampMinScale: number
  rainShadowFilter: RainShadowFilter
  sunRebakePixels: number
  sunRebakeAngle: number
  trafficShadowPixels: number
  minShadowIntervalMs: number
  maxCasterReachRatio: number
  /** The main lamp of each villa room casts shadows. */
  interiorLampShadows: boolean
  /** Edge of one room's tile in the lamp shadow atlas. The atlas holds up to 3 by 3 tiles. */
  interiorLampShadowSize: number
  interiorLowDetail: boolean
  interiorRainDrops: number
  interiorFireflyRatio: number
  /** Pixel cap of the mahjong table's drawing buffer. */
  mahjongPixels: number
  /** Update rate of the mahjong and board game breathing glows. 0 = steady glow, Infinity = paced to 60 by IdlePulse */
  mahjongPulseFps: number
  /** Texture anisotropy cap of the mahjong table. */
  mahjongAnisotropy: number
  powerPreference: GpuPreference
}
export interface GraphicsState {
  mode: GraphicsMode
  powerSaving: boolean
  gpu: GpuPreference
  /** The tier in effect: the manual tier, or the detected tier in automatic mode. */
  tier: GraphicsTier
  detecting: boolean
}

// `high` is the renderer configuration that predates the setting. The medium and low tiers
// turn off multisampling of the static offscreen map cache; the default framebuffer keeps
// antialiasing in every tier, so switching tiers never rebuilds the renderer or recompiles
// its shaders.
export const tierProfiles: Record<GraphicsTier, Omit<GraphicsProfile, 'powerPreference'>> = {
  high: {
    pixels: 2_450_000,
    antialias: true,
    shadowSize: 2048,
    shadowFilter: 'pcf',
    maxFps: 0,
    localLightSteps: 20,
    minorLampMinScale: 0,
    rainShadowFilter: 'full',
    sunRebakePixels: 0.5,
    sunRebakeAngle: 0.007,
    trafficShadowPixels: 0.5,
    minShadowIntervalMs: 0,
    maxCasterReachRatio: 2.5,
    interiorLampShadows: true,
    interiorLampShadowSize: 640,
    interiorLowDetail: false,
    interiorRainDrops: 300,
    interiorFireflyRatio: 1,
    mahjongPixels: 8_294_400,
    mahjongPulseFps: Infinity,
    mahjongAnisotropy: 8,
  },
  medium: {
    pixels: 1_600_000,
    antialias: false,
    shadowSize: 1024,
    shadowFilter: 'pcf',
    maxFps: 0,
    localLightSteps: 10,
    minorLampMinScale: 6,
    rainShadowFilter: 'backdrop',
    sunRebakePixels: 1.0,
    sunRebakeAngle: 0.012,
    trafficShadowPixels: 1.0,
    minShadowIntervalMs: 33,
    maxCasterReachRatio: 1.3,
    interiorLampShadows: true,
    interiorLampShadowSize: 384,
    interiorLowDetail: false,
    interiorRainDrops: 160,
    interiorFireflyRatio: 0.6,
    mahjongPixels: 3_686_400,
    mahjongPulseFps: 30,
    mahjongAnisotropy: 8,
  },
  low: {
    pixels: 1_000_000,
    antialias: false,
    shadowSize: 1024,
    shadowFilter: 'pcf',
    maxFps: 30,
    localLightSteps: 0,
    minorLampMinScale: 6,
    rainShadowFilter: 'off',
    sunRebakePixels: 1.8,
    sunRebakeAngle: 0.02,
    trafficShadowPixels: 1.5,
    minShadowIntervalMs: 100,
    maxCasterReachRatio: 0.8,
    interiorLampShadows: false,
    interiorLampShadowSize: 64,
    interiorLowDetail: true,
    interiorRainDrops: 80,
    interiorFireflyRatio: 0.35,
    mahjongPixels: 2_073_600,
    mahjongPulseFps: 0,
    mahjongAnisotropy: 4,
  },
}

const storageKey = 'idle-farm:graphics'
const monitorKey = 'idle-farm:performance-monitor'
const modes: readonly GraphicsMode[] = ['auto', 'high', 'medium', 'low']
const gpus: readonly GpuPreference[] = ['high-performance', 'low-power']
const savingFps = 30

let storage: Storage | undefined
try { storage = globalThis.localStorage } catch { storage = undefined }

// Keep the overlay independent of graphics changes and automatic tier detection.
let monitorEnabled = false
try { monitorEnabled = storage?.getItem(monitorKey) === '1' } catch { /* 默认关闭 */ }

export function performanceMonitorEnabled(): boolean {
  return monitorEnabled
}

export function setPerformanceMonitorEnabled(enabled: boolean): void {
  monitorEnabled = enabled
  try { storage?.setItem(monitorKey, enabled ? '1' : '0') } catch { /* 本次运行仍按内存中的设定生效 */ }
}

type Stored = Pick<GraphicsState, 'mode' | 'powerSaving' | 'gpu'>
const defaults: Stored = { mode: 'auto', powerSaving: false, gpu: 'high-performance' }

function readStored(): Stored {
  let value: any
  try {
    const text = storage?.getItem(storageKey)
    value = text ? JSON.parse(text) : undefined
  } catch { value = undefined }
  if (!value || typeof value !== 'object') return { ...defaults }
  return {
    mode: modes.includes(value.mode) ? value.mode : defaults.mode,
    powerSaving: typeof value.powerSaving === 'boolean' ? value.powerSaving : defaults.powerSaving,
    gpu: gpus.includes(value.gpu) ? value.gpu : defaults.gpu,
  }
}

function writeStored(value: Stored) {
  try { storage?.setItem(storageKey, JSON.stringify(value)) } catch { /* 写入失败时本次运行仍按内存中的设定生效 */ }
}

const settings = readStored()
let autoTier: GraphicsTier = 'high'
let detecting = false
let detector: { redetect(): void } | undefined
const listeners = new Set<(state: GraphicsState) => void>()

export function graphicsState(): GraphicsState {
  return { ...settings, tier: settings.mode === 'auto' ? autoTier : settings.mode, detecting }
}

export function graphicsProfile(): GraphicsProfile {
  const { tier, powerSaving, gpu } = graphicsState()
  const base = tierProfiles[tier]
  const maxFps = powerSaving ? (base.maxFps ? Math.min(base.maxFps, savingFps) : savingFps) : base.maxFps
  const mahjongPulseFps = powerSaving ? 0 : base.mahjongPulseFps
  return { ...base, maxFps, mahjongPulseFps, powerPreference: gpu }
}

/** Time slot of the breathing glows. They update when the slot differs from the last drawn one. IdlePulse uses it for finite rates. */
export function mahjongPulseSlot(now: number, fps: number): number {
  return Number.isFinite(fps) ? Math.floor(now * fps / 1000) : now
}

function same(a: GraphicsState, b: GraphicsState) {
  return a.mode === b.mode && a.powerSaving === b.powerSaving && a.gpu === b.gpu &&
    a.tier === b.tier && a.detecting === b.detecting
}

function notify(before: GraphicsState) {
  const state = graphicsState()
  if (same(before, state)) return
  for (const listener of [...listeners]) listener(graphicsState())
}

export function setGraphics(patch: Partial<Pick<GraphicsState, 'mode' | 'powerSaving' | 'gpu'>>): void {
  const before = graphicsState()
  if (patch.mode !== undefined && modes.includes(patch.mode)) settings.mode = patch.mode
  if (typeof patch.powerSaving === 'boolean') settings.powerSaving = patch.powerSaving
  if (patch.gpu !== undefined && gpus.includes(patch.gpu)) settings.gpu = patch.gpu
  if (settings.mode !== before.mode || settings.powerSaving !== before.powerSaving || settings.gpu !== before.gpu) {
    writeStored({ ...settings })
  }
  notify(before)
}

export function onGraphicsChange(listener: (state: GraphicsState) => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** graphics-detect.ts only. The detected tier is kept in memory; it applies in automatic mode. */
export function setAutoTier(tier: GraphicsTier, nextDetecting: boolean): void {
  if (!Object.hasOwn(tierProfiles, tier)) return
  const before = graphicsState()
  autoTier = tier
  detecting = nextDetecting
  notify(before)
}

/** graphics-detect.ts only. */
export function registerDetector(next: { redetect(): void }): void {
  detector = next
}

/** The settings page's re-detect action. Switches a manual tier back to automatic first. */
export function redetect(): void {
  if (settings.mode !== 'auto') setGraphics({ mode: 'auto' })
  detector?.redetect()
}
