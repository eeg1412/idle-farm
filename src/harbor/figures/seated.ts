import type { Matrix4 } from 'three'
import { Kit } from '../bricks'
import { seatedKneeY } from './manor-owner/outfit'
import type { Moulding } from './parts'

// Turns a figure made to stand into one that can sit. Its legs are cut at the knee and the lower halves
// move to bones 6 and 7. All heights are those of the standing figure.

// The thigh reaches this far past the knee, which closes the front once the shin hangs down.
const THIGH_END = seatedKneeY - 0.265
// The shin reaches up into the thigh.
const SHIN_TOP = seatedKneeY + 0.12
// Whatever the body wears below this would go through the seat.
const SEAT_Y = 0.607
// Parts of the shin above this can end up inside the bent thigh.
const COVERED_Y = 0.315
// The widest ring there, just inside the 0.465 of the thigh.
const COVERED_WIDTH = 0.455
// Difference in width or length between layers, so that no two faces lie close enough to flicker.
const LAYER_STEP = 0.01
const MIN_HEIGHT = 0.1

type Piece = { readonly shape: string; readonly color: number; readonly matrix: Matrix4 }

function piecesOf(kit: Kit): Piece[] {
  const pieces: Piece[] = []
  for (const [shape, parts] of kit.parts) {
    for (const { color, matrix } of parts) pieces.push({ shape, color, matrix: matrix.clone() })
  }
  return pieces
}

function put(kit: Kit, { shape, color, matrix }: Piece): void {
  const parts = kit.parts.get(shape)
  if (parts) parts.push({ color, matrix })
  else kit.parts.set(shape, [{ color, matrix }])
}

function halfHeight({ matrix: { elements: e } }: Piece): number {
  return (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) / 2
}

const topOf = (piece: Piece): number => piece.matrix.elements[13] + halfHeight(piece)
const bottomOf = (piece: Piece): number => piece.matrix.elements[13] - halfHeight(piece)

// Goes all the way round the leg: a trouser leg, a cuff or a knee band.
function isRing({ matrix: { elements: e } }: Piece): boolean {
  const slant = Math.abs(e[1]) + Math.abs(e[2]) + Math.abs(e[4]) + Math.abs(e[6]) + Math.abs(e[8]) + Math.abs(e[9])
  return slant < 1e-6 && e[0] >= 0.36 && e[10] >= 0.44
}

// A ring long enough to be cut in two.
function isShell(piece: Piece): boolean {
  return isRing(piece) && piece.matrix.elements[5] >= 0.15
}

// The same upright piece from one height to another.
function span(piece: Piece, from: number, to: number): Piece {
  const matrix = piece.matrix.clone()
  matrix.elements[5] = to - from
  matrix.elements[13] = (from + to) / 2
  return { ...piece, matrix }
}

const widthOf = (ring: Piece): number => +ring.matrix.elements[0].toFixed(4)

// Every width once, the widest first.
function widthsOf(rings: readonly Piece[]): number[] {
  return [...new Set(rings.map(widthOf))].sort((a, b) => b - a)
}

// Narrows the rings just enough to stay within the sides of the bent thigh. Wider rings stay the wider ones.
function tuckIn(pieces: readonly Piece[]): void {
  const rings = pieces.filter((piece) => isRing(piece) && topOf(piece) > COVERED_Y)
  const tucked = new Map<number, number>()
  let limit = COVERED_WIDTH
  for (const width of widthsOf(rings)) {
    const next = Math.min(width, limit)
    tucked.set(width, next)
    limit = next - LAYER_STEP
  }
  for (const ring of rings) ring.matrix.elements[0] = tucked.get(widthOf(ring)) ?? COVERED_WIDTH
}

function bendLeg(leg: Kit): { thigh: Kit; shin: Kit; color: number | null } {
  const thighs: Piece[] = []
  const shins: Piece[] = []
  // Shells next to the knee, and the one at the hip.
  let lowest = -1
  let highest = -1
  let hip: Piece | null = null
  for (const piece of piecesOf(leg)) {
    const top = topOf(piece)
    const bottom = bottomOf(piece)
    if (!isShell(piece)) {
      const above = piece.matrix.elements[13] > seatedKneeY || (isRing(piece) && top > seatedKneeY + 0.01)
      if (above) thighs.push(piece)
      else shins.push(piece)
      continue
    }
    if (top > seatedKneeY) {
      const part = span(piece, Math.max(bottom, THIGH_END), top)
      if (lowest < 0 || bottomOf(part) < bottomOf(thighs[lowest])) lowest = thighs.length
      if (!hip || top > topOf(hip)) hip = part
      thighs.push(part)
    }
    if (bottom < seatedKneeY) {
      const part = span(piece, bottom, Math.min(top, SHIN_TOP))
      if (highest < 0 || topOf(part) > topOf(shins[highest])) highest = shins.length
      shins.push(part)
    }
  }
  // Legs built from several shells may have the knee between two of them.
  if (lowest >= 0 && bottomOf(thighs[lowest]) > THIGH_END) {
    thighs[lowest] = span(thighs[lowest], THIGH_END, topOf(thighs[lowest]))
  }
  if (highest >= 0 && topOf(shins[highest]) < SHIN_TOP) {
    shins[highest] = span(shins[highest], bottomOf(shins[highest]), SHIN_TOP)
  }
  // Shells cut at the same height would share the front of the bent knee. The outer one covers the rest.
  const cut = thighs.filter((piece) => isRing(piece) && Math.abs(bottomOf(piece) - THIGH_END) < 1e-6)
  const widths = widthsOf(cut)
  for (const piece of cut) {
    const end = THIGH_END + widths.indexOf(widthOf(piece)) * LAYER_STEP
    thighs[thighs.indexOf(piece)] = span(piece, end, topOf(piece))
  }
  const thigh = new Kit()
  const shin = new Kit()
  for (const piece of thighs) put(thigh, piece)
  tuckIn(shins)
  for (const piece of shins) put(shin, piece)
  return { thigh, shin, color: (hip ?? thighs[0] ?? shins[0])?.color ?? null }
}

// Shortens skirts, coat tails and pouches to end at the seat, and closes the gap left at the back of the hips.
function seatBody(body: Kit, color: number | null): Kit {
  const out = new Kit()
  for (const piece of piecesOf(body)) {
    const bottom = bottomOf(piece)
    if (bottom < SEAT_Y) {
      const e = piece.matrix.elements
      const length = Math.abs(e[5])
      const left = length - (SEAT_Y - bottom)
      if (topOf(piece) - SEAT_Y < MIN_HEIGHT || left < length * 0.05) continue
      // The upper end stays where it is, along the slant of the piece.
      const share = left / length
      const shift = ((1 - share) / 2) * Math.sign(e[5])
      for (let i = 4; i < 7; i++) {
        e[i + 8] += e[i] * shift
        e[i] *= share
      }
    }
    put(out, piece)
  }
  if (color !== null) out.box(0, SEAT_Y, -0.11, 0.98, 0.267, 0.42, color)
  return out
}

// Standing mouldings on bones 0 to 5 in, seated ones with the shins on bones 6 and 7 out.
export function seatFigure(parts: readonly Moulding[]): Moulding[] {
  const legs = new Map<Moulding, ReturnType<typeof bendLeg>>()
  let color: number | null = null
  for (const part of parts) {
    if (part.bone !== 4 && part.bone !== 5) continue
    const leg = bendLeg(part.kit)
    legs.set(part, leg)
    color ??= leg.color
  }
  // The order of the mouldings stays, since the outfit under the rainwear has to come last.
  let filled = false
  return parts.flatMap((part): Moulding[] => {
    const leg = legs.get(part)
    if (leg) return [{ ...part, kit: leg.thigh }, { ...part, kit: leg.shin, bone: part.bone + 2 }]
    if (part.bone !== 0) return [part]
    const kit = seatBody(part.kit, filled ? null : color)
    filled = true
    return [{ ...part, kit }]
  })
}
