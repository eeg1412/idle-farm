// While a WebGL context is lost, Chromium paints a crash icon on a white canvas. The cover hides every
// canvas and shows a picture as the page background until complete frames are back. It also stands in
// for the UI canvas at startup, before the opening screen has drawn its first picture.
// `body > canvas` in shell.css does the hiding, so a canvas swapped in by a renderer change is covered too.
// The asset manifest build imports this module in Node: nothing may touch the document at load time.
import { assetUrl, onAssetRetry, reportAssetLoadFailure } from '../view/asset-url.ts'
import { coverBox, loadingLayout, orientationOf } from '../view/loading-layout.ts'
import { mark } from './diagnostics.ts'
import { viewportLayout } from './layout.ts'

type Orientation = 'portrait' | 'landscape'

/** The empty estate. `focus` works like a percentage background-position on both axes. */
export const coverArt = Object.freeze({
  portrait: { path: 'art/loading/empty/portrait.webp', width: 1024, height: 1536, focus: { x: 0.5, y: 0.5 } },
  landscape: { path: 'art/loading/empty/landscape.webp', width: 1672, height: 941, focus: { x: 0.5, y: 0.5 } },
})

const startupMs = 1000
const holdMs = 200
const sceneWaitMs = 5000
const retryAfterMs = 10_000
/** Matches the canvas-reveal animation in shell.css. */
const revealMs = 200

type Timer = ReturnType<typeof setTimeout> | undefined

let started = false
let covered = false
let revealing = false
// The only state read on an ordinary frame.
let watching = false

// What still keeps the canvases covered.
let startupPending = false
let holding = false
let uiStale = false
let sceneStale = false
let uiLost = false
let lostScene: HTMLCanvasElement | undefined

let holdTimer: Timer
let sceneTimer: Timer
let retryTimer: Timer
let revealTimer: Timer
let revealFrame: number | undefined
let refocus = false
let progress: HTMLElement | undefined
let retryButton: HTMLButtonElement | undefined
let retryLabel: () => string | undefined = () => undefined

// The images stay referenced, so the background can use them without another request.
const images: Partial<Record<Orientation, HTMLImageElement>> = {}
const requests = new Set<Orientation>()
const revealListeners = new Set<() => void>()
// The loaded image doubles as the element on the page. A logo of another language is never shown.
let logoPath: string | undefined
let logo: HTMLImageElement | undefined
let pendingLogo: HTMLImageElement | undefined

const gameCanvas = () => document.querySelector<HTMLCanvasElement>('#game')

/** The same rectangle and insets as resize() in main.ts. */
function viewport() {
  const css = getComputedStyle(gameCanvas() ?? document.body)
  const inset = Object.fromEntries(['top', 'right', 'bottom', 'left'].map((edge) =>
    [edge, Number.parseFloat(css.getPropertyValue('--safe-' + edge)) || 0]))
  return viewportLayout(document.documentElement.clientWidth, window.visualViewport?.height ?? window.innerHeight, inset)
}

function requestArt() {
  const orientation: Orientation = orientationOf(viewport())
  if (images[orientation] || requests.has(orientation)) return
  requests.add(orientation)
  let url: string
  // A path missing from the manifest cannot be fixed by a retry; it stays in `requests`.
  try { url = assetUrl(coverArt[orientation].path) } catch (error) { console.error(error); return }
  const image = new Image()
  image.src = url
  image.decode().then(() => {
    requests.delete(orientation)
    images[orientation] = image
    if (covered || revealing) placeArt()
    else if (startupPending) cover('startup')
  }, () => {
    requests.delete(orientation)
    reportAssetLoadFailure()
  })
}

function requestLogo() {
  if (!logoPath || logo || pendingLogo) return
  let url: string
  try { url = assetUrl(logoPath) } catch (error) { console.error(error); return }
  const image = pendingLogo = new Image()
  image.alt = ''
  image.className = 'canvas-cover-logo'
  image.setAttribute('aria-hidden', 'true')
  image.src = url
  image.decode().then(() => {
    // The language changed meanwhile.
    if (pendingLogo !== image) return
    pendingLogo = undefined
    logo = image
    if (!covered) return
    image.classList.add('late')
    document.body.append(image)
    placeArt()
  }, () => {
    if (pendingLogo !== image) return
    pendingLogo = undefined
    reportAssetLoadFailure()
  })
}

function placeArt() {
  const view = viewport()
  const wanted: Orientation = orientationOf(view)
  const other: Orientation = wanted === 'portrait' ? 'landscape' : 'portrait'
  const shown = images[wanted] ? wanted : images[other] ? other : undefined
  if (shown) {
    const box = coverBox(view, coverArt[shown])
    Object.assign(document.body.style, {
      backgroundImage: `url("${images[shown].src}")`,
      backgroundSize: `${box.width}px ${box.height}px`,
      backgroundPosition: `${box.x}px ${box.y}px`,
    })
  }
  const layout = loadingLayout(view)
  if (progress) {
    // The opening's bar rectangle is its fill; the padding and the outline lie around it.
    const { bar } = layout
    Object.assign(progress.style, { left: `${bar.x - 4}px`, top: `${bar.y - 4}px`, width: `${bar.width + 8}px` })
  }
  if (logo) {
    const box = layout.logo
    Object.assign(logo.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.width}px`, height: `${box.height}px` })
  }
}

// Time-based, not real progress. Only CSS transforms move it: the map's first frame after a restored
// context blocks the main thread for seconds, and the compositor keeps such an animation running.
function showProgress() {
  if (progress || retryButton) return
  progress = document.createElement('div')
  progress.className = 'canvas-cover-bar'
  progress.setAttribute('aria-hidden', 'true')
  progress.append(document.createElement('div'))
  progress.firstElementChild.append(document.createElement('div'))
  document.body.append(progress)
  placeArt()
}

function finishProgress() {
  const fill = progress?.firstElementChild.firstElementChild as HTMLElement | undefined
  if (!fill) return
  fill.style.transform = getComputedStyle(fill).transform
  fill.style.animation = 'none'
  // Apply the current position first, so the transition starts there.
  void fill.offsetWidth
  fill.style.transition = `transform ${revealMs}ms linear`
  fill.style.transform = 'scaleX(1)'
}

function removeProgress() {
  progress?.remove()
  progress = undefined
}

function removeRetry() {
  clearTimeout(retryTimer)
  retryTimer = undefined
  retryButton?.remove()
  retryButton = undefined
}

function cover(reason: string) {
  if (covered) return
  // A cover during the fade-in starts over.
  if (revealing) endReveal()
  covered = watching = true
  refocus = document.activeElement === gameCanvas()
  document.body.classList.add('canvas-covered')
  if (logo) {
    logo.classList.remove('late')
    document.body.append(logo)
  }
  placeArt()
  mark('cover-start', { reason })
}

// A renderer change replaces a lost scene canvas, and the old one is never restored.
const contextLost = () => uiLost || Boolean(lostScene?.isConnected)

function sceneShown(): boolean {
  const canvas = document.querySelector<HTMLCanvasElement>('body > canvas:not(#game)')
  return Boolean(canvas && canvas.style.display !== 'none')
}

const sceneMissing = () => sceneStale && sceneShown()
const uiReady = () => !document.hidden && !startupPending && !holding && !uiStale && !contextLost()

function evaluate() {
  if (!covered || revealFrame !== undefined || !uiReady()) return
  if (sceneMissing()) {
    // The opening or a settlement can keep the scene from drawing. The UI then shows the current state.
    sceneTimer ??= setTimeout(() => { sceneTimer = undefined; sceneStale = false; evaluate() }, sceneWaitMs)
    return
  }
  // One frame later: the clock of CSS animations stands still during a long frame, and the fade-in
  // or the bar would otherwise start from that old time.
  revealFrame = requestAnimationFrame(() => {
    revealFrame = undefined
    if (covered && uiReady() && !sceneMissing()) reveal()
  })
}

function reveal() {
  covered = watching = false
  revealing = true
  lostScene = undefined
  sceneStale = false
  clearTimeout(sceneTimer)
  sceneTimer = undefined
  removeRetry()
  document.body.classList.add('canvas-revealing')
  finishProgress()
  revealTimer = setTimeout(endReveal, revealMs + 300)
  // A hidden canvas loses the focus.
  if (refocus && (!document.activeElement || document.activeElement === document.body)) {
    gameCanvas()?.focus({ preventScroll: true })
  }
  mark('cover-end')
  for (const listener of [...revealListeners]) listener()
}

function endReveal() {
  if (!revealing) return
  revealing = false
  clearTimeout(revealTimer)
  removeProgress()
  logo?.remove()
  document.body.classList.remove('canvas-covered', 'canvas-revealing')
  for (const name of ['background-image', 'background-size', 'background-position']) document.body.style.removeProperty(name)
}

// Counts visible time only: hiding the page stops the timer.
function watchLoss() {
  if (document.hidden || retryButton || !contextLost()) return
  retryTimer ??= setTimeout(offerRetry, retryAfterMs)
}

function offerRetry() {
  retryTimer = undefined
  if (!covered || !contextLost()) return
  const text = retryLabel()
  if (!text) { retryTimer = setTimeout(offerRetry, 1000); return }
  removeProgress()
  retryButton = document.createElement('button')
  retryButton.type = 'button'
  retryButton.className = 'canvas-cover-retry'
  retryButton.textContent = text
  retryButton.addEventListener('click', () => location.reload())
  document.body.append(retryButton)
}

/** The canvas of a context event, or undefined for one outside the page such as a disposed renderer's. */
function pageCanvas(event: Event): HTMLCanvasElement | undefined {
  const canvas = event.target
  return canvas instanceof HTMLCanvasElement && canvas.parentElement === document.body ? canvas : undefined
}

function onContextLost(event: Event) {
  const canvas = pageCanvas(event)
  if (!canvas) return
  if (canvas.id === 'game') uiLost = true
  else {
    lostScene = canvas
    sceneStale = true
  }
  uiStale = true
  clearTimeout(sceneTimer)
  sceneTimer = undefined
  cover('context-lost')
  showProgress()
  watchLoss()
}

function onContextRestored(event: Event) {
  const canvas = pageCanvas(event)
  if (!canvas) return
  if (canvas.id === 'game') uiLost = false
  else if (canvas === lostScene) lostScene = undefined
  if (!contextLost()) removeRetry()
  evaluate()
}

function onFreeze() {
  if (!document.hidden) return
  // The contexts are most likely lost right after the return. Cover before the page is seen again.
  uiStale = holding = true
  cover('freeze')
}

function onVisibility() {
  clearTimeout(holdTimer)
  clearTimeout(sceneTimer)
  clearTimeout(retryTimer)
  holdTimer = sceneTimer = retryTimer = undefined
  if (document.hidden) return
  if (holding) holdTimer = setTimeout(() => { holding = false; evaluate() }, holdMs)
  watchLoss()
  evaluate()
}

function onResize() {
  requestArt()
  if (covered || revealing) placeArt()
}

/** Called once by entry.ts, before anything is drawn. `label` is the reload button's text, once loaded. */
export function startCanvasCover(label: () => string | undefined): void {
  if (started) return
  started = true
  retryLabel = label
  startupPending = uiStale = watching = true
  // Context events do not bubble, but they pass the document while capturing.
  document.addEventListener('webglcontextlost', onContextLost, true)
  document.addEventListener('webglcontextrestored', onContextRestored, true)
  document.addEventListener('freeze', onFreeze)
  document.addEventListener('visibilitychange', onVisibility)
  document.body.addEventListener('animationend', (event) => {
    if (event.animationName === 'canvas-reveal') endReveal()
  })
  window.addEventListener('resize', onResize)
  window.visualViewport?.addEventListener('resize', onResize)
  onAssetRetry(() => { requestArt(); requestLogo() })
  setTimeout(openingPresented, startupMs)
  requestArt()
}

/** The opening logo of the current language, once the language is known and after each change. */
export function setCoverLogo(path: string): void {
  if (path === logoPath) return
  logoPath = path
  logo?.remove()
  logo = pendingLogo = undefined
  requestLogo()
}

/** A canvas has just drawn a complete frame to the screen. Costs one check while nothing is covered. */
export function canvasPresented(kind: 'ui' | 'scene', gl: { isContextLost(): boolean }): void {
  if (!watching || gl.isContextLost()) return
  if (kind === 'ui') uiStale = false
  else sceneStale = false
  if (covered) evaluate()
  // The first UI frame came before the picture: a startup cover need not wait for another.
  else if (!uiStale) watching = false
}

/** The opening screen has drawn its first picture, or has to show a problem instead. */
export function openingPresented(): void {
  startupPending = false
  evaluate()
}

/** Calls `listener` when the canvases fade back in. Returns the unsubscribe function. */
export function onCanvasReveal(listener: () => void): () => void {
  revealListeners.add(listener)
  return () => { revealListeners.delete(listener) }
}
