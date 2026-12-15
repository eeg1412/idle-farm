// Saved coordinates use the centre of the full 8×8 plot. Its studs are at
// half-integers in world space. A 7×7 board occupies cells 1..7, with one
// free row and column between boards. Turn around the middle pin, keeping
// the offset in world space even when the player rotates the board.
export const plotWidth = 8
export const boardWidth = 7
export const boardEdge = (boardWidth - 1) / 2
export const boardOffset = (plotWidth - boardWidth) / 2
export const vergeWidth = 2
export const plotColumns = 6
export const plotRows = (strip:boolean) => strip ? 1 : 4

// Measure from the outermost board edges, not the nominal street centres.
// The half-stud offset keeps both edges on whole-stud boundaries.
export function grassBounds(strip:boolean) {
  const extent = (count:number) => ((count-1)*plotWidth+boardWidth)/2 + vergeWidth
  const x = extent(plotColumns), z = extent(plotRows(strip))
  return {left:boardOffset-x, right:boardOffset+x, top:boardOffset-z, bottom:boardOffset+z}
}

export function onPlot(q:{x:number,z:number}, p:{x:number,z:number}) {
  const half = boardWidth / 2
  const x = q.x + boardOffset, z = q.z + boardOffset
  return p.x >= x - half && p.x < x + half && p.z >= z - half && p.z < z + half
}
