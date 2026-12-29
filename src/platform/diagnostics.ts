// Diagnostic hooks for the development crash log. Every build carries this shell: without a sink
// each call returns at once. It has no DOM dependency and never lets a recording error reach the game.
type Sink = (name: string, detail?: unknown) => void
type Sampler = () => unknown

let sink: Sink | undefined
let sampler: Sampler | undefined
let tracedFrames = 0
const traced = new Map<string, number>()

export function setDiagnosticSink(next: Sink | undefined): void {
  sink = next
}

export function mark(name: string, detail?: unknown): void {
  if (!sink) return
  try { sink(name, detail) } catch { /* Recording only. */ }
}

export function setDiagnosticSampler(next: Sampler | undefined): void {
  sampler = next
}

export function sampleDiagnostics(): unknown {
  if (!sampler) return undefined
  try { return sampler() } catch (error) { return { failed: String(error) } }
}

/** Records the next `count` runs of every traced name. */
export function armFrameTrace(count: number): void {
  if (!sink) return
  tracedFrames = count
  traced.clear()
}

/** Marks both ends, so a process that dies inside `run` leaves a start without an end. */
export function traceFrame<R>(name: string, run: () => R): R {
  if (!sink || !tracedFrames) return run()
  const index = (traced.get(name) ?? 0) + 1
  if (index > tracedFrames) return run()
  traced.set(name, index)
  mark(`${name}-start`, { index })
  const started = performance.now()
  const result = run()
  mark(`${name}-end`, { index, ms: Math.round(performance.now() - started) })
  return result
}

/**
 * Above the 33 ms frames of the 30 fps cap (low tier and power saving) with their timer jitter,
 * so that cap alone never reports a slow frame.
 */
const slowFrameMs = 40
const keptSlowFrames = 30

interface SlowFrame { at: number, gap: number, work: Record<string, number> }
interface FrameWatch {
  started: number
  durationMs: number
  last: number
  frames: number
  slow: number
  longest: number
  work: Map<string, number>
  kept: SlowFrame[]
}
let watch: FrameWatch | undefined

const tenths = (ms: number) => Math.round(ms * 10) / 10

/**
 * Watches the frames of the next `durationMs`. Slow ones stay in memory until the watch ends:
 * writing the log during a frame would itself delay the next one.
 */
export function watchFrames(durationMs: number): void {
  if (!sink) return
  endFrameWatch()
  const started = performance.now()
  watch = { started, durationMs, last: started, frames: 0, slow: 0, longest: 0, work: new Map(), kept: [] }
}

/** Called once at the start of every UI frame. The time since the last call belongs to the frame before. */
export function frameTick(now: number): void {
  if (!watch) return
  const gap = now - watch.last
  watch.frames += 1
  watch.longest = Math.max(watch.longest, gap)
  if (gap >= slowFrameMs) {
    watch.slow += 1
    const work: Record<string, number> = {}
    for (const [name, ms] of watch.work) work[name] = tenths(ms)
    const { kept } = watch
    kept.push({ at: Math.round(watch.last - watch.started), gap: tenths(gap), work })
    // Only the slowest frames are kept.
    if (kept.length > keptSlowFrames) {
      let least = 0
      for (let i = 1; i < kept.length; i++) if (kept[i].gap < kept[least].gap) least = i
      kept.splice(least, 1)
    }
  }
  watch.work.clear()
  watch.last = now
  if (now - watch.started >= watch.durationMs) endFrameWatch()
}

/**
 * Adds the time of `run` to the current frame under `name`. Nested work counts under every name around
 * it: the outer time includes the inner one, so the times of one frame do not add up to its gap.
 */
export function frameWork<R>(name: string, run: () => R): R {
  if (!watch) return run()
  const { work } = watch
  const started = performance.now()
  try {
    return run()
  } finally {
    work.set(name, (work.get(name) ?? 0) + performance.now() - started)
  }
}

/** Ends the watch early, for example when the page is hidden, and writes what it has seen. */
export function endFrameWatch(): void {
  const ended = watch
  if (!ended) return
  watch = undefined
  mark('frame-watch', {
    ms: Math.round(ended.last - ended.started), frames: ended.frames, slow: ended.slow, longest: tenths(ended.longest),
  })
  // Dropping the fastest entry keeps the others in the order they happened.
  for (const frame of ended.kept) mark('slow-frame', frame)
}
