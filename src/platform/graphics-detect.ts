// 自动画质检测：按设备信息立即定初始档，创建共用渲染器时再按显卡型号核对，之后用大地图真实渲染帧采样定档；自动模式下持续明显卡顿时本次运行再降一档。
// 结果只存本机浏览器（localStorage `idle-farm:graphics-detect`），不写入游戏存档。检测静默进行，不显示提示。
import type * as THREE from 'three'
import {
  graphicsProfile, graphicsState, onGraphicsChange, registerDetector, setAutoTier,
  type GraphicsState, type GraphicsTier,
} from './graphics.ts'

/**
 * 全部阈值。初值待 PM 在浏览器实测后校准；理由见各项注释。
 * 预算 budget = 1000 / (graphicsProfile().maxFps || 60) 毫秒。
 */
export const detectThresholds = {
  /** 探针首次开始后不计帧的时长：three 首帧编译着色器、上传纹理与几何体。 */
  warmupMs: 3000,
  /** 降档／升档、渲染器重建或画质设定变化后重新预热的时长。 */
  rewarmMs: 2000,
  /** 一轮采样需要的计入帧间隔累计时长。 */
  sampleMs: 5000,
  /** 一轮采样至少计入的帧数：30 帧上限下 5 秒约 150 帧；12 帧/秒的吃力设备 5 秒也有 60 帧，p90 即第 6 慢的帧。 */
  minFrames: 60,
  /** 至少取得的显卡计时结果数，不足时改用帧间隔判断。同一时刻至多一个查询，约每 2–3 帧得到一个结果。 */
  minGpuFrames: 30,
  /** 与上一渲染帧间隔超过该值的帧不计（页面隐藏、地图暂停）。 */
  maxGapMs: 250,
  /** 间隔超过 maxGapMs 但本帧 CPU 成本不低于间隔的该比例时仍计入：间隔由渲染本身造成，不是暂停。 */
  stallShare: 0.5,
  /** 百分位。 */
  percentile: 0.9,
  /** 降档：判定成本 p90 超过预算的该比例。留 10% 给界面画布、垃圾回收与合成。 */
  downgradeCost: 0.9,
  /**
   * 试升一档：判定成本 p90 低于预算的该比例。高档相对中档像素约 1.53 倍、阴影贴图 4 倍纹素，
   * 成本按至多 2 倍估计，0.45 × 2 = 0.9 仍不触发降档。
   */
  upgradeCost: 0.45,
  /** 没有显卡计时时是否允许试升：只凭 CPU 与帧间隔看不出显卡余量，默认不升。 */
  upgradeWithoutGpu: false,
  /** 帧间隔判定使用连续 intervalWindow 帧的平均间隔，吸收 75/120/144Hz 屏在 60 帧上限下的 1–2 个刷新周期交替。 */
  intervalWindow: 4,
  /** 无显卡计时的采样：平均间隔 p90 超过预算的该倍数判为掉帧（60 帧下约 20.8ms，即最差 10% 窗口里每 4 帧至少掉 1 帧）。 */
  intervalSlow: 1.25,
  /** 系统或显示器锁 30 帧（例如 iOS 低电量模式）的帧间隔。 */
  lockedIntervalMs: 1000 / 30,
  /** 判定为锁 30 帧：帧间隔落在 lockedIntervalMs ± lockedToleranceMs 内的帧占比不低于 lockedShare… */
  lockedToleranceMs: 3,
  lockedShare: 0.8,
  /** …且 CPU 成本 p90 低于预算的该比例。显卡受限时帧间隔也会被垂直同步量化到约 33ms，靠稳定性与 CPU 余量区分。 */
  lockedCpuCost: 0.5,
  /** 运行时监视：一个监视窗口的计入帧间隔累计时长。 */
  monitorMs: 30000,
  /** 运行时监视窗口至少计入的帧数（30 帧上限下 10 秒）。 */
  monitorMinFrames: 300,
  /** 运行时监视：平均间隔 p90 超过预算的该倍数为明显卡顿（60 帧下 25ms，即约 40 帧/秒以下）。 */
  monitorSlow: 1.5,
  /** 一次检测从初始档最多下降的档数。 */
  maxDowngrades: 2,
  /** 一次检测最多试升的次数。 */
  maxUpgrades: 1,
  /** 因集成显卡从低档起步的检测最多试升的次数：低 → 中 → 高。 */
  maxUpgradesIntegrated: 2,
  /** 启发式：触屏为主、逻辑核心数或设备内存（GB）不超过这些值时初始中档。 */
  heuristicCores: 4,
  heuristicMemoryGb: 4,
  /** 软件渲染器的显卡字符串，初始低档并直接结束检测。 */
  softwareGpu: /swiftshader|llvmpipe|softpipe|microsoft basic render|software/i,
  /**
   * 集成显卡的字符串，初始低档。只用于 isIntegratedGpu：匹配前已去掉 (R)、(TM)。
   * 独立显卡在同一位置带型号（Arc A770、Radeon RX 6600、RX Vega 56），因此不匹配。
   */
  integratedGpu: new RegExp([
    // Intel HD／UHD／Iris／Iris Xe，以及不带型号的 Intel Graphics 与 Xe Graphics。
    String.raw`\bIntel\s+(?:HD|UHD|Iris|Xe|Graphics)\b`,
    // 不带型号的 Arc Graphics，以及 Arc 140V、130T。
    String.raw`\bArc\s+(?:Pro\s+)?(?:Graphics|\d{3}[VT])\b`,
    // Radeon Graphics、Radeon R2–R7 Graphics；R7 M265、R7 200 Series 等独立型号不会紧跟 Graphics。
    String.raw`\bRadeon\s+(?:R[2-7]\s+)?Graphics\b`,
    // Radeon 780M；RX 6700M 与 HD 8670M 不是「Radeon + 三位数 + M」。
    String.raw`\bRadeon\s+\d{3}M\b`,
    // Vega 3–11 为集成显卡，56／64 为独立显卡。
    String.raw`\bRadeon\s+(?:RX\s+)?Vega\s+(?:[36-9]|1[01])\b`,
    // Windows 设备的 Adreno X1-85；手机 Adreno 不带 X。
    String.raw`\bAdreno\s+X\d`,
  ].join('|'), 'i'),
  /** 单轮最多缓存的帧数，到达即提前判定。 */
  capacity: 4096,
}

const recordKey = 'idle-farm:graphics-detect'
const tiers: readonly GraphicsTier[] = ['low', 'medium', 'high']

export interface HarborFrameProbe {
  begin(now: number): void
  end(now: number): void
  dispose(): void
}

interface DetectRecord { key: string; tier: GraphicsTier }

interface DetectRun {
  tier: GraphicsTier
  /** 本轮因集成显卡从低档起步，允许逐档试升到高档。 */
  integrated: boolean
  failed: Set<GraphicsTier>
  downgrades: number
  upgrades: number
  /** 试升前的档位；非空表示正在采样试升档。 */
  upgradeFrom: GraphicsTier | null
}

// ---------- 环境读取（Node 下全部安全返回） ----------

let storage: Storage | undefined
try { storage = globalThis.localStorage } catch { storage = undefined }

function readRecord(): DetectRecord | undefined {
  try {
    const text = storage?.getItem(recordKey)
    const value = text ? JSON.parse(text) : undefined
    if (value && typeof value.key === 'string' && tiers.includes(value.tier)) return { key: value.key, tier: value.tier }
  } catch { /* 记录损坏视为没有记录 */ }
  return undefined
}

function writeRecord(record: DetectRecord) {
  try { storage?.setItem(recordKey, JSON.stringify(record)) } catch { /* 写入失败时下次启动重新检测 */ }
}

function removeRecord() {
  try { storage?.removeItem(recordKey) } catch { /* 忽略 */ }
}

function buildVersion(): string {
  try {
    const meta = globalThis.document?.querySelector<HTMLMetaElement>('meta[name="idle-farm-build"]')
    if (meta?.content) return meta.content
  } catch { /* 忽略 */ }
  return 'dev'
}

/** 不含显卡字符串的设备键：屏幕（长边×短边×像素比）、逻辑核心数、构建版本。 */
function baseKey(): string {
  let screenPart = 'na'
  try {
    const s = globalThis.screen
    if (s) {
      const w = Number(s.width) || 0, h = Number(s.height) || 0
      screenPart = `${Math.max(w, h)}x${Math.min(w, h)}@${Number(globalThis.devicePixelRatio) || 1}`
    }
  } catch { /* 忽略 */ }
  let cores = 0
  try { cores = Number(globalThis.navigator?.hardwareConcurrency) || 0 } catch { /* 忽略 */ }
  return `${screenPart}|c${cores}|${buildVersion()}`
}

const deviceBase = baseKey()
/** 显卡字符串；创建共用渲染器时读取，创建探针时再核对。 */
let gpuName: string | null = null

// 性能监控只有一个订阅者。重新订阅同一个监听器也要隔开上次尚未返回的计时。
interface MapPerformanceListener {
  frame(cpuMs: number, calls: number, triangles: number, points: number, lines: number): void
  gpu(ms: number): void
}
let panel: { listener: MapPerformanceListener; queryEpoch: number } | undefined

export function subscribeMapPerformance(listener: MapPerformanceListener): () => void {
  const session = panel = { listener, queryEpoch: -1 }
  return () => {
    if (panel !== session) return
    panel = undefined
    // 仅供面板的查询不再轮询。检测中的共享查询仍由探针收取。
    if (current && current.queryEpoch < 0) current.queryInFlight = false
  }
}

export function performanceGpuName(): string {
  return gpuName && gpuName !== 'unknown' ? gpuName : ''
}

export function mapPerformanceSession() { return panel }

/** 上下文丢失后旧扩展与查询均失效。绘制异常时同样要结束并丢弃当前查询。 */
export function invalidateMapTimer() {
  const probe = current
  if (!probe) return
  if (probe.gl?.isContextLost()) {
    probe.timer = undefined
    probe.query = null
    probe.queryActive = false
  } else if (probe.queryActive) {
    probe.stopQuery()
  }
  probe.queryInFlight = false
}

function fullKey() { return `${deviceBase}|${gpuName ?? 'unknown'}` }

function recordMatches(record: DetectRecord | undefined): record is DetectRecord {
  if (!record) return false
  return gpuName === null ? record.key.startsWith(deviceBase + '|') : record.key === fullKey()
}

function isSoftware(gpu: string | null) { return gpu !== null && detectThresholds.softwareGpu.test(gpu) }

/** 显卡字符串是否为集成显卡。兼容 ANGLE 的 `ANGLE (Intel, Intel(R) UHD Graphics 620 …)` 与 Firefox 的 `…, or similar`。 */
export function isIntegratedGpu(gpu: string): boolean {
  return detectThresholds.integratedGpu.test(gpu.replace(/\((?:r|tm)\)|[®™]/gi, ' '))
}

function knownIntegrated() { return gpuName !== null && !isSoftware(gpuName) && isIntegratedGpu(gpuName) }

function heuristicTier(): GraphicsTier {
  if (isSoftware(gpuName) || knownIntegrated()) return 'low'
  let coarse = false, cores = 0, memory = 0
  try { coarse = typeof globalThis.matchMedia === 'function' && globalThis.matchMedia('(pointer: coarse)').matches } catch { /* 忽略 */ }
  try { cores = Number(globalThis.navigator?.hardwareConcurrency) || 0 } catch { /* 忽略 */ }
  try { memory = Number((globalThis.navigator as any)?.deviceMemory) || 0 } catch { /* 忽略 */ }
  const t = detectThresholds
  if (coarse || (cores > 0 && cores <= t.heuristicCores) || (memory > 0 && memory <= t.heuristicMemoryGb)) return 'medium'
  return 'high'
}

function readGpuName(gl: WebGL2RenderingContext | WebGLRenderingContext | null): string {
  if (!gl) return 'unknown'
  try {
    // Firefox 的 RENDERER 已是真实名称；Chromium 返回通用名，再读调试扩展。
    const plain = String(gl.getParameter(gl.RENDERER) || '')
    if (plain && !/^webkit webgl$/i.test(plain)) return plain
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const unmasked = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '') : ''
    return unmasked || plain || 'unknown'
  } catch {
    return 'unknown'
  }
}

const perfNow = typeof globalThis.performance?.now === 'function' ? () => globalThis.performance.now() : null

// ---------- 档位提交（延后到当前调用栈结束，避免在渲染帧或渲染器替换中重建渲染器） ----------

let pendingApply: { tier: GraphicsTier; detecting: boolean } | null = null
const defer: (task: () => void) => void = typeof globalThis.queueMicrotask === 'function'
  ? (task) => globalThis.queueMicrotask(task)
  : (task) => { Promise.resolve().then(task) }

function applyTier(tier: GraphicsTier, detecting: boolean) {
  const queued = pendingApply !== null
  pendingApply = { tier, detecting }
  if (queued) return
  defer(flushTier)
}

/** 提交最近一次待提交的档位。identifyGpu 会提前调用，之后到达的延后任务已无内容，不会用旧值覆盖。 */
function flushTier() {
  const next = pendingApply
  pendingApply = null
  if (next) setAutoTier(next.tier, next.detecting)
}

// ---------- 样本 ----------

let intervals: Float64Array | null = null
let cpuCosts: Float64Array | null = null
let gpuCosts: Float64Array | null = null
let scratch: Float64Array | null = null
let frames = 0
let gpuFrames = 0
let sampledMs = 0
/** 样本代次；丢弃样本时递增，旧代次的显卡计时结果作废。 */
let epoch = 0
/** 下一次 begin 时开始的预热时长；null 表示无需重新预热。 */
let pendingWarm: number | null = null
let warmUntil = 0

function buffers() {
  if (!intervals) {
    const n = detectThresholds.capacity
    intervals = new Float64Array(n); cpuCosts = new Float64Array(n); gpuCosts = new Float64Array(n); scratch = new Float64Array(n)
  }
}

function resetSamples(warm: number | null) {
  frames = 0; gpuFrames = 0; sampledMs = 0; epoch += 1
  if (warm !== null) pendingWarm = pendingWarm === null ? warm : Math.max(pendingWarm, warm)
}

function percentileOf(values: Float64Array, count: number, q: number): number {
  const sorted = scratch!.subarray(0, count)
  sorted.set(values.subarray(0, count))
  sorted.sort()
  return sorted[Math.min(count - 1, Math.max(0, Math.ceil(q * count) - 1))]
}

/** 连续 intervalWindow 帧平均间隔的百分位。 */
function windowedIntervalPercentile(q: number): number {
  const w = Math.max(1, Math.min(detectThresholds.intervalWindow, frames))
  const out = scratch!
  let sum = 0, count = 0
  for (let i = 0; i < frames; i++) {
    sum += intervals![i]
    if (i >= w) sum -= intervals![i - w]
    if (i >= w - 1) out[count++] = sum / w
  }
  const sorted = out.subarray(0, count)
  sorted.sort()
  return sorted[Math.min(count - 1, Math.max(0, Math.ceil(q * count) - 1))]
}

/** 帧间隔集中在约 33ms 且 CPU 余量充足：系统或显示器锁 30 帧，不算慢。 */
function lockedAt30(cpu90: number): boolean {
  const t = detectThresholds
  if (budget >= t.lockedIntervalMs - t.lockedToleranceMs) return false
  if (cpu90 >= t.lockedCpuCost * budget) return false
  let near = 0
  for (let i = 0; i < frames; i++) if (Math.abs(intervals![i] - t.lockedIntervalMs) <= t.lockedToleranceMs) near++
  return near >= t.lockedShare * frames
}

// ---------- 状态 ----------

let budget = 1000 / 60
let signature = ''
let lastMode: GraphicsState['mode'] = 'auto'
/** 生效档位，随设定变化更新，避免逐帧读取状态。 */
let lastTier: GraphicsTier = 'high'
let run: DetectRun | null = null
let current: ProbeImpl | null = null
let probedOnce = false

function profileSignature(state: GraphicsState): string {
  const p = graphicsProfile()
  budget = 1000 / (p.maxFps || 60)
  return `${state.mode}|${state.tier}|${p.pixels}|${p.antialias}|${p.shadowSize}|${p.shadowFilter}|${p.maxFps}|${p.localLightSteps}|${p.minorLampMinScale}|${p.rainShadowFilter}|${p.sunRebakePixels}|${p.sunRebakeAngle}|${p.trafficShadowPixels}|${p.minShadowIntervalMs}|${p.maxCasterReachRatio}|${p.powerPreference}`
}

/** 自动模式才采样或监视；低档已无可降，只有检测中才采样。 */
function active(): boolean {
  if (lastMode !== 'auto') return false
  return run !== null || lastTier !== 'low'
}

function createRun(): DetectRun {
  return { tier: heuristicTier(), integrated: knownIntegrated(), failed: new Set(), downgrades: 0, upgrades: 0, upgradeFrom: null }
}

function startDetection() {
  removeRecord()
  if (isSoftware(gpuName)) { finish('low'); return }
  run = createRun()
  resetSamples(detectThresholds.rewarmMs)
  applyTier(run.tier, true)
}

function finish(tier: GraphicsTier) {
  run = null
  writeRecord({ key: fullKey(), tier })
  resetSamples(null)
  applyTier(tier, false)
}

function switchRunTier(tier: GraphicsTier) {
  run!.tier = tier
  resetSamples(detectThresholds.rewarmMs)
  applyTier(tier, true)
}

function evaluateDetection() {
  const t = detectThresholds
  const r = run!
  const cpu90 = percentileOf(cpuCosts!, frames, t.percentile)
  let slow: boolean, headroom: boolean
  // 试升目标只会是中档或高档，两档不限帧率；省电模式下统一 30 帧。余量按目标档的预算判断（低档升中档时预算减半）。
  const upgradeBudget = Math.min(budget, graphicsState().powerSaving ? 1000 / 30 : 1000 / 60)
  const timed = gpuFrames >= t.minGpuFrames
  if (timed) {
    const cost = Math.max(cpu90, percentileOf(gpuCosts!, gpuFrames, t.percentile))
    slow = cost > t.downgradeCost * budget
    headroom = cost < t.upgradeCost * upgradeBudget
  } else {
    const interval90 = windowedIntervalPercentile(t.percentile)
    slow = cpu90 > t.downgradeCost * budget || (interval90 > t.intervalSlow * budget && !lockedAt30(cpu90))
    headroom = t.upgradeWithoutGpu && cpu90 < t.upgradeCost * upgradeBudget && interval90 <= budget * 1.05
  }
  const index = tiers.indexOf(r.tier)
  if (slow) {
    // 试升档不达标：退回原档并结束。
    if (r.upgradeFrom !== null) { finish(r.upgradeFrom); return }
    r.failed.add(r.tier)
    if (index > 0 && r.downgrades < t.maxDowngrades) { r.downgrades += 1; switchRunTier(tiers[index - 1]) }
    else finish(r.tier)
    return
  }
  // 达标：仍有次数与余量时再试升一档，否则保留当前档并结束。
  const above = tiers[index + 1]
  const maxUpgrades = r.integrated ? t.maxUpgradesIntegrated : t.maxUpgrades
  if (above && headroom && r.upgrades < maxUpgrades && !r.failed.has(above)) {
    r.upgrades += 1
    r.upgradeFrom = r.tier
    switchRunTier(above)
    return
  }
  finish(r.tier)
}

function evaluateMonitor() {
  const t = detectThresholds
  const cpu90 = percentileOf(cpuCosts!, frames, t.percentile)
  const interval90 = windowedIntervalPercentile(t.percentile)
  const tier = lastTier
  const index = tiers.indexOf(tier)
  if (interval90 > t.monitorSlow * budget && !lockedAt30(cpu90) && index > 0) {
    // 本次运行降一档，不写记录、不升档。
    resetSamples(t.rewarmMs)
    applyTier(tiers[index - 1], false)
    return
  }
  resetSamples(null)
}

function record(interval: number, cpu: number) {
  buffers()
  intervals![frames] = interval
  cpuCosts![frames] = cpu
  frames += 1
  sampledMs += interval
  const t = detectThresholds
  const full = frames >= t.capacity
  if (run) {
    if (full || (sampledMs >= t.sampleMs && frames >= t.minFrames)) evaluateDetection()
  } else if (full || (sampledMs >= t.monitorMs && frames >= t.monitorMinFrames)) {
    evaluateMonitor()
  }
}

function recordGpu(ms: number) {
  buffers()
  if (gpuFrames < detectThresholds.capacity) gpuCosts![gpuFrames++] = ms
}

// ---------- 探针 ----------

class ProbeImpl implements HarborFrameProbe {
  gl: WebGL2RenderingContext | null
  timer: any = undefined
  query: WebGLQuery | null = null
  queryActive = false
  queryInFlight = false
  queryEpoch = -1
  lastBegin = -1
  frameStart = -1
  frameGap = Infinity
  countable = false
  disposed = false

  constructor(gl: WebGL2RenderingContext | null) {
    this.gl = gl
  }

  begin(now: number) {
    if (this.disposed || this !== current) return
    this.pollGpu()
    if (active()) {
      if (pendingWarm !== null) { warmUntil = now + pendingWarm; pendingWarm = null }
      this.frameGap = this.lastBegin >= 0 ? now - this.lastBegin : Infinity
      this.lastBegin = now
      this.countable = now >= warmUntil
      this.frameStart = perfNow ? perfNow() : now
      if (run && this.countable && this.frameGap <= detectThresholds.maxGapMs) {
        // 检测优先，不让仅供面板的预热帧查询占用采样机会。
        if (panel && this.queryEpoch < 0) this.queryInFlight = false
        this.startQuery()
      }
    } else {
      this.lastBegin = now
      this.frameStart = -1
    }
    if (panel) {
      if (!this.queryActive && !this.queryInFlight) {
        this.startQuery()
        this.queryEpoch = -1 // 面板独占的结果永不参与自动定档。
      }
      if (this.queryActive) panel.queryEpoch = epoch
    }
  }

  end(now: number) {
    if (this.disposed || this !== current) return
    if (this.queryActive) this.stopQuery()
    if (this.frameStart < 0) return
    const cost = Math.max(0, now - this.frameStart)
    this.frameStart = -1
    if (!this.countable) return
    const gap = this.frameGap
    if (!(gap <= detectThresholds.maxGapMs || cost >= detectThresholds.stallShare * gap)) return
    record(gap, cost)
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    if (current === this) current = null
    const gl = this.gl
    try {
      if (gl && !gl.isContextLost()) {
        if (this.queryActive) gl.endQuery(this.timer.TIME_ELAPSED_EXT)
        if (this.query) gl.deleteQuery(this.query)
      }
    } catch { /* 渲染器已销毁 */ }
    this.queryActive = false; this.queryInFlight = false; this.query = null; this.gl = null
  }

  /** 自动画质检测与性能监控共用，同一时刻至多一个查询进行中。 */
  startQuery() {
    const gl = this.gl
    if (!gl || this.queryInFlight || this.queryActive) return
    try {
      if (this.timer === undefined) this.timer = gl.getExtension('EXT_disjoint_timer_query_webgl2') || null
      if (!this.timer || gl.isContextLost()) return
      if (!this.query) this.query = gl.createQuery()
      if (!this.query) return
      gl.beginQuery(this.timer.TIME_ELAPSED_EXT, this.query)
      this.queryActive = true
      this.queryEpoch = epoch
    } catch {
      this.timer = null
    }
  }

  stopQuery() {
    const gl = this.gl
    this.queryActive = false
    try {
      gl!.endQuery(this.timer.TIME_ELAPSED_EXT)
      this.queryInFlight = true
    } catch {
      this.queryInFlight = false
    }
  }

  pollGpu() {
    const gl = this.gl
    if (!gl || !this.queryInFlight) return
    try {
      if (gl.isContextLost()) { this.queryInFlight = false; return }
      const available = gl.getQueryParameter(this.query!, gl.QUERY_RESULT_AVAILABLE)
      const disjoint = gl.getParameter(this.timer.GPU_DISJOINT_EXT)
      if (disjoint) { this.queryInFlight = false; return }
      if (!available) return
      const ns = Number(gl.getQueryParameter(this.query!, gl.QUERY_RESULT))
      this.queryInFlight = false
      if (run && this.queryEpoch === epoch && ns > 0) recordGpu(ns / 1e6)
      if (panel?.queryEpoch === epoch && ns > 0 && Number.isFinite(ns)) panel.listener.gpu(ns / 1e6)
    } catch {
      this.queryInFlight = false
    }
  }
}

function contextOf(renderer: THREE.WebGLRenderer): WebGL2RenderingContext | null {
  try { return renderer.getContext() as WebGL2RenderingContext } catch { return null }
}

/** 记录显卡名。显卡确定或改变后核对完整设备键；手动档时留到切回自动再核对。 */
function confirmGpu(gpu: string) {
  // 上下文丢失时读不到名称，不代表换了显卡，保留已知名称。
  if (gpu === gpuName || (gpu === 'unknown' && gpuName !== null)) return
  gpuName = gpu
  if (lastMode !== 'auto') return
  if (run) {
    if (isSoftware(gpu)) finish('low')
    // 起步依据改变：导入时未知显卡，或检测中在集成与独立显卡之间切换，按新显卡重新起步。
    else if (run.integrated !== knownIntegrated()) startDetection()
  } else if (!recordMatches(readRecord())) {
    startDetection()
  }
}

/**
 * 共用渲染器创建后立即调用，此时没有任何渲染，档位同步生效：
 * 场景构建会在同一任务内读取 graphicsProfile()，不能等延后提交。
 */
export function identifyGpu(renderer: THREE.WebGLRenderer): void {
  confirmGpu(readGpuName(contextOf(renderer)))
  flushTier()
}

/** 地图渲染器的帧探针。渲染器重建时旧探针 dispose，对新渲染器重新创建。 */
export function harborFrameProbe(renderer: THREE.WebGLRenderer): HarborFrameProbe {
  const gl = contextOf(renderer)
  if (current) current.dispose()
  const probe = new ProbeImpl(gl)
  current = probe
  resetSamples(probedOnce ? detectThresholds.rewarmMs : detectThresholds.warmupMs)
  probedOnce = true
  confirmGpu(readGpuName(gl))
  return probe
}

// ---------- 设定变化与重新检测 ----------

function onChange(state: GraphicsState) {
  const previous = lastMode
  lastMode = state.mode
  lastTier = state.tier
  if (state.mode !== 'auto') {
    if (run) {
      // 检测中切到手动档：中止，不写记录。
      const tier = run.tier
      run = null
      applyTier(tier, false)
    }
    resetSamples(null)
    signature = profileSignature(state)
    return
  }
  if (previous !== 'auto' && !run && !recordMatches(readRecord())) startDetection()
  const next = profileSignature(state)
  if (next !== signature) {
    // 档位、省电模式或显卡偏好变化：预算改变，丢弃当前样本并重新预热。
    signature = next
    resetSamples(detectThresholds.rewarmMs)
  }
}

registerDetector({
  redetect() {
    if (graphicsState().mode !== 'auto') return
    run = null
    startDetection()
  },
})

// 导入时同步设定初始档。
{
  const state = graphicsState()
  lastMode = state.mode
  const saved = readRecord()
  if (recordMatches(saved)) {
    setAutoTier(saved.tier, false)
  } else if (state.mode === 'auto') {
    run = createRun()
    setAutoTier(run.tier, true)
  } else {
    // 手动档不检测；切回自动时再开始。
    setAutoTier(heuristicTier(), false)
  }
  const applied = graphicsState()
  lastTier = applied.tier
  signature = profileSignature(applied)
  onGraphicsChange(onChange)
}
