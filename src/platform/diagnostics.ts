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
