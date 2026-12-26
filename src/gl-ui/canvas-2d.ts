/**
 * The 2D context of a canvas whose pixels must outlive the GPU process.
 *
 * Mobile systems kill the browser's GPU process while the screen is off. A GPU-backed 2D canvas comes
 * back transparent, and the texture re-uploaded after 'webglcontextrestored' is then blank for good.
 * `willReadFrequently` keeps the pixels in the page's own memory. Every canvas that is uploaded as a
 * texture and not redrawn on each use must get its first context here: later calls to getContext()
 * return that same context and ignore new attributes.
 */
export function persistentContext2D(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  return canvas.getContext('2d', { willReadFrequently: true })
}
