// Development builds only (vite.config.js rejects this module in a normal build).
//
// A log that survives the death of the page's process. Every entry is written to localStorage at once:
// the browser process holds the data, so it is still there after the "Aw, Snap!" page is reloaded.
//   <prefix>:s:<session>          state, time of the last sign of life, device description
//   <prefix>:c:<session>:<chunk>  up to 40 entries [wall ms, session ms, name, detail text]
// Session ids start with their start time, so they sort by age.
import { sampleDiagnostics, setDiagnosticSink } from './diagnostics.ts'

type State = 'visible' | 'hidden' | 'closed'
type Entry = [wall: number, elapsed: number, name: string, detail: string]
interface Meta { id: string, startedAt: number, aliveAt: number, state: State, device: Record<string, unknown> }

const prefix = 'idle-farm-crash-log'
const metaPrefix = `${prefix}:s:`
const chunkPrefix = `${prefix}:c:`
const tabKey = `${prefix}:tab`
const maxSessions = 8
const maxTotalChars = 1_500_000
const chunkEntries = 40
const chunkChars = 24_000
const headChunks = 2
const tailChunks = 8
const maxDetailChars = 1500
const fastBeatMs = 1000
const slowBeatMs = 10_000
const fastBeatPeriodMs = 30_000
/** Longer than the slowest heartbeat: a visible session silent for this long has ended. */
const silentMs = 15_000

const endings = {
  running: '仍在运行',
  foreground: '前台中断（疑似崩溃）',
  background: '后台中断，或仍留在后台',
  closed: '正常离开',
}
type Ending = keyof typeof endings

let current: Meta | undefined
let entries: Entry[] = []
let entriesChars = 0
let chunkIndex = 0

function storage(): Storage | undefined {
  try { return globalThis.localStorage } catch { return undefined }
}

function storedKeys(): string[] {
  const store = storage()
  const keys: string[] = []
  for (let i = 0; i < (store?.length ?? 0); i++) {
    const key = store.key(i)
    if (key?.startsWith(metaPrefix) || key?.startsWith(chunkPrefix)) keys.push(key)
  }
  return keys
}

const sessionOf = (key: string) => key.slice(metaPrefix.length).split(':')[0]
const storedSessions = () => [...new Set(storedKeys().map(sessionOf))].sort()

function readJson(key: string): any {
  try { return JSON.parse(storage()?.getItem(key) ?? 'null') } catch { return null }
}

function dropSession(id: string) {
  for (const key of storedKeys()) if (sessionOf(key) === id) storage()?.removeItem(key)
}

function dropOldest(): boolean {
  const oldest = storedSessions().find((id) => id !== current?.id)
  if (!oldest) return false
  dropSession(oldest)
  return true
}

function prune() {
  const count = () => new Set([...storedSessions(), current?.id].filter(Boolean)).size
  while (count() > maxSessions && dropOldest());
  const size = () => storedKeys().reduce((sum, key) => sum + key.length + (storage()?.getItem(key)?.length ?? 0), 0)
  while (size() > maxTotalChars && dropOldest());
}

function write(key: string, value: unknown) {
  const store = storage()
  if (!store) return
  const text = JSON.stringify(value)
  try { store.setItem(key, text) } catch {
    // Quota: give up the oldest session once, then give up this write.
    try { if (dropOldest()) store.setItem(key, text) } catch { /* The game keeps running without this entry. */ }
  }
}

function touch(state?: State) {
  if (!current) return
  if (state) current.state = state
  current.aliveAt = Date.now()
  write(metaPrefix + current.id, current)
}

function clip(text: string): string {
  return text.length > maxDetailChars ? `${text.slice(0, maxDetailChars)}…（共 ${text.length} 字）` : text
}

function detailText(detail: unknown): string {
  if (detail === undefined) return ''
  if (typeof detail === 'string') return clip(detail)
  try { return clip(JSON.stringify(detail) ?? '') } catch { return '' }
}

function record(name: string, detail?: unknown) {
  if (!current) return
  try {
    const entry: Entry = [Date.now(), Math.round(performance.now()), name, detailText(detail)]
    if (entries.length >= chunkEntries || entriesChars > chunkChars) {
      chunkIndex += 1
      entries = []
      entriesChars = 0
      const expired = chunkIndex - tailChunks
      if (expired >= headChunks) storage()?.removeItem(`${chunkPrefix}${current.id}:${expired}`)
      prune()
    }
    entries.push(entry)
    entriesChars += entry[3].length + name.length + 32
    write(`${chunkPrefix}${current.id}:${chunkIndex}`, entries)
  } catch { /* Recording only. */ }
}

// One frame-by-frame error must not push everything else out of the log.
let lastProblem = ''
let lastProblemAt = -Infinity
let repeatedProblems = 0
function recordProblem(name: string, text: string) {
  const now = performance.now()
  const same = lastProblem === name + text
  if (same && now - lastProblemAt < 1000) { repeatedProblems += 1; return }
  const repeats = same && repeatedProblems ? `（此前重复 ${repeatedProblems} 次）` : ''
  lastProblem = name + text
  lastProblemAt = now
  repeatedProblems = 0
  record(name, repeats + text)
}

/** Objects are listed one level deep, so a logged world never copies the save into the log. */
function describe(value: unknown): string {
  try {
    if (value instanceof Error) return value.stack?.includes(value.message) ? value.stack : `${value}\n${value.stack ?? ''}`
    if (!value || typeof value !== 'object') return String(value)
    const fields = Object.entries(value).slice(0, 8).map(([key, field]) =>
      `${key}: ${field && typeof field === 'object' ? '[object]' : clip(String(field)).slice(0, 200)}`)
    return `{ ${fields.join(', ')} }`
  } catch { return '[unreadable]' }
}

function wrapConsole(method: 'error' | 'warn') {
  const original = console[method]
  let inside = false
  console[method] = (...args: unknown[]) => {
    original.apply(console, args)
    if (inside) return
    inside = true
    try { recordProblem(`console.${method}`, args.map(describe).join(' ')) }
    catch { /* Recording only. */ }
    finally { inside = false }
  }
}

const megabytes = (bytes: number) => Math.round(bytes / 104857.6) / 10

function deviceDescription(): Record<string, unknown> {
  const nav = navigator as any
  const navigation = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined
  return {
    build: document.querySelector<HTMLMetaElement>('meta[name="idle-farm-build"]')?.content ?? 'dev-server',
    userAgent: nav.userAgent,
    deviceMemoryGB: nav.deviceMemory,
    cores: nav.hardwareConcurrency,
    screen: `${screen.width}x${screen.height}`,
    viewport: `${innerWidth}x${innerHeight}`,
    dpr: devicePixelRatio,
    installed: ['standalone', 'fullscreen', 'minimal-ui'].some((mode) => matchMedia(`(display-mode: ${mode})`).matches),
    wasDiscarded: (document as any).wasDiscarded,
    navigation: navigation?.type,
    graphics: storage()?.getItem('idle-farm:graphics') ?? 'default',
    hash: location.hash,
  }
}

function endingOf(meta: Meta, now = Date.now()): Ending {
  if (meta.id === current?.id) return 'running'
  if (meta.state === 'closed') return 'closed'
  if (meta.state === 'hidden') return 'background'
  return now - meta.aliveAt < silentMs ? 'running' : 'foreground'
}

function reportPrevious() {
  let ownTab: string | null = null
  try {
    ownTab = sessionStorage.getItem(tabKey)
    sessionStorage.setItem(tabKey, current.id)
  } catch { /* Fall back to the newest session. */ }
  const id = ownTab && readJson(metaPrefix + ownTab) ? ownTab : storedSessions().filter((key) => key !== current.id).at(-1)
  const meta: Meta | null = id && readJson(metaPrefix + id)
  if (!meta) return
  const report = (ending: Ending) => record('previous-session', {
    id, ending: endings[ending], state: meta.state, lastSignOfLife: new Date(meta.aliveAt).toISOString(),
  })
  const ending = endingOf(meta)
  // This tab holds one page at a time: its earlier session is over however recent its last heartbeat is.
  if (ending !== 'running') report(ending)
  else if (id === ownTab) report('foreground')
  else {
    // Another tab may still be running it. A live one shows a newer heartbeat by then.
    setTimeout(() => {
      const later: Meta | null = readJson(metaPrefix + id)
      report(later && later.aliveAt > meta.aliveAt ? 'running' : 'foreground')
    }, silentMs)
  }
}

let beatTimer: ReturnType<typeof setTimeout> | undefined
let visibleAt = 0
let beatDueAt = 0

function beat() {
  const now = performance.now()
  const memory = (performance as any).memory
  touch()
  record('heartbeat', {
    lateMs: Math.max(0, Math.round(now - beatDueAt)),
    heapMB: memory && [memory.usedJSHeapSize, memory.totalJSHeapSize, memory.jsHeapSizeLimit].map(megabytes),
    ...(sampleDiagnostics() as object | undefined),
  })
  const delay = now - visibleAt < fastBeatPeriodMs ? fastBeatMs : slowBeatMs
  beatDueAt = now + delay
  beatTimer = setTimeout(beat, delay)
}

function startBeats() {
  clearTimeout(beatTimer)
  visibleAt = beatDueAt = performance.now()
  beat()
}

function onVisibility() {
  // Leaving the page fires pagehide first and then turns the document hidden: keep 'closed'.
  touch(!document.hidden ? 'visible' : current?.state === 'closed' ? undefined : 'hidden')
  record('visibility', document.visibilityState)
  if (document.hidden) clearTimeout(beatTimer)
  else startBeats()
}

export function startCrashLog(): void {
  if (current || !storage()) return
  const startedAt = Date.now()
  current = {
    id: `${startedAt.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    startedAt, aliveAt: startedAt, state: document.hidden ? 'hidden' : 'visible', device: deviceDescription(),
  }
  prune()
  touch()
  record('session-start')
  reportPrevious()
  setDiagnosticSink(record)
  wrapConsole('error')
  wrapConsole('warn')

  document.addEventListener('visibilitychange', onVisibility)
  document.addEventListener('freeze', () => { touch(); record('freeze') })
  document.addEventListener('resume', () => { touch(); record('resume') })
  window.addEventListener('pagehide', (event) => {
    touch(event.persisted ? 'hidden' : 'closed')
    record('pagehide', { persisted: event.persisted })
    clearTimeout(beatTimer)
  })
  window.addEventListener('pageshow', (event) => {
    record('pageshow', { persisted: event.persisted })
    if (event.persisted) onVisibility()
  })
  window.addEventListener('error', (event) => {
    recordProblem('error', `${event.message} (${event.filename}:${event.lineno}:${event.colno})\n${event.error?.stack ?? ''}`)
  })
  window.addEventListener('unhandledrejection', (event) => recordProblem('unhandledrejection', describe(event.reason)))
  // Context events do not bubble, but they pass the document while capturing.
  for (const type of ['webglcontextlost', 'webglcontextrestored', 'webglcontextcreationerror']) {
    document.addEventListener(type, (event) => record(type, {
      canvas: (event.target as Element)?.id === 'game' ? 'ui' : 'scene',
      message: (event as WebGLContextEvent).statusMessage || undefined,
    }), true)
  }
  try {
    new PerformanceObserver((list) => {
      for (const task of list.getEntries()) {
        if (task.duration >= 200) record('longtask', { startedAt: Math.round(task.startTime), ms: Math.round(task.duration) })
      }
    }).observe({ type: 'longtask' })
  } catch { /* Not supported by this browser. */ }
  if (!document.hidden) startBeats()
}

function readableEntry([wall, elapsed, name, detail]: Entry): string {
  return `${new Date(wall).toISOString()} +${elapsed}ms ${name}${detail ? ` ${detail}` : ''}`
}

export function buildCrashLogText(): string {
  const keys = storedKeys()
  const sessions = storedSessions().reverse().map((id) => {
    const meta: Meta | null = readJson(metaPrefix + id)
    const start = `${chunkPrefix}${id}:`
    const chunks = keys.filter((key) => key.startsWith(start)).map((key) => Number(key.slice(start.length))).sort((a, b) => a - b)
    const log: string[] = []
    let previous = -1
    for (const chunk of chunks) {
      if (chunk !== previous + 1) log.push(`…… 省略 ${chunk - previous - 1} 块较早的记录 ……`)
      previous = chunk
      for (const entry of readJson(start + chunk) ?? []) log.push(readableEntry(entry))
    }
    return {
      id,
      ending: meta ? endings[endingOf(meta)] : '未知',
      startedAt: meta && new Date(meta.startedAt).toISOString(),
      lastSignOfLife: meta && new Date(meta.aliveAt).toISOString(),
      state: meta?.state,
      device: meta?.device,
      log,
    }
  })
  return JSON.stringify({
    format: prefix, exportedAt: new Date().toISOString(), timezoneOffsetMinutes: new Date().getTimezoneOffset(), sessions,
  }, null, 1)
}

export function downloadCrashLog(): void {
  const url = URL.createObjectURL(new Blob([buildCrashLogText()], { type: 'application/json;charset=utf-8' }))
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = `${prefix}-${new Date().toISOString().replaceAll(':', '-')}.json`
    link.click()
  } finally { setTimeout(() => URL.revokeObjectURL(url), 60000) }
}

export async function copyCrashLog(): Promise<void> {
  if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
  await navigator.clipboard.writeText(buildCrashLogText())
}

/** The `?log` page: exports without loading the game, for a crash that repeats on every start. */
export function mountCrashLogPage(page: Document): void {
  const game = page.querySelector<HTMLElement>('#game')
  if (game) game.style.display = 'none'
  const panel = page.createElement('main')
  panel.style.cssText = 'display:grid;gap:12px;max-width:320px;margin:0 auto;padding:max(24px,env(safe-area-inset-top)) 16px;font:16px/1.45 system-ui,sans-serif'
  const status = page.createElement('p')
  status.setAttribute('role', 'status')
  const add = (label: string, action: () => unknown, done: string, failed: string) => {
    const button = page.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.style.cssText = 'min-height:48px;font:inherit'
    button.addEventListener('click', async () => {
      try { await action(); status.textContent = done } catch { status.textContent = failed }
    })
    panel.append(button)
  }
  add('导出崩溃日志', downloadCrashLog, '日志已导出。', '无法导出日志。')
  add('复制崩溃日志', copyCrashLog, '日志已复制。', '无法复制日志。')
  panel.append(status)
  page.body.append(panel)
}
