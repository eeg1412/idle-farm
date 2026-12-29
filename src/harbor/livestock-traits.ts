import type { Kit } from './bricks'
import { cream, limb, red, wheel, type Point } from './line-parts'

// Breed markings follow the 2D choice icons in public/ui-icons/livestock-<ID>.webp.
// Everything here defaults to the three coat colours in line-ranch.ts.
// Differently coloured faces stay at least .02 apart so they never flicker.
type Look = {
  head?: number, neck?: number, ear?: number, earInner?: number, tail?: number
  leg?: number // birds: the beak keeps the muzzle colour
  hoof?: number, sock?: number
  sideEar?: [y: number, turn: number] // ears level with the eyes, below any horns
  back?: number, cap?: number, collar?: number, brow?: number, forelock?: number
  face?: number // plate around the eyes
  eyeRing?: number // radius of the pale disc behind the pupil
}

const looks: Record<number, Look> = {
  1: { tail: 0x6d3a28 },
  2: { sideEar: [.56,1.9] },
  3: { tail: 0x4f3625, brow: 0xe6c8a2 },
  4: { tail: 0xf2d9b9, sideEar: [.62,1.4], hoof: 0x4b352c },
  6: { ear: 0x6e4a50, tail: 0x372c2e, hoof: 0x916c62 },
  8: { ear: 0xd9b08c, sideEar: [.6,1.57], hoof: 0x6e4930 },
  9: { leg: 0xe0982f, back: 0x342b2b, cap: 0x342b2b, face: 0xb8443a },
  10: { sideEar: [.6,1.6], tail: 0xa8602a, hoof: 0x7a4a2c, sock: 0xf7dfba },
  11: { head: 0x7d5234, leg: 0xd39a4a, back: 0x7d5234, tail: 0x5a3522, brow: 0xefd5b0 },
  12: { head: 0xe3c09c, sideEar: [.52,1.7], tail: 0xf7e6cf, hoof: 0x453530 },
  14: { head: 0xc9484c, neck: 0xc9484c, face: 0x6f9fd0 },
  15: { head: 0x736d78, leg: 0xd9777c, tail: 0x4a4749, collar: 0x4b7a63 },
  16: { ear: 0x5a3d30, earInner: 0xd9a596, eyeRing: .19, hoof: 0x231c1c },
  17: { sideEar: [.56,1.9], forelock: 0x2f211c },
  18: { earInner: 0xf3cfae, tail: 0xf6dfb8, sock: 0xefc79c },
  19: { ear: 0xe0a052, sock: 0x2d2527, hoof: 0x5a5050 },
  20: { head: 0xd09291, neck: 0xd09291, tail: cream },
  21: { head: 0xf1e8ea, neck: 0x4a62ad, leg: 0xb98550, collar: 0x4a62ad },
  22: { tail: 0xa8652c, hoof: 0x6b4630 },
  23: { forelock: 0xf5dab6, hoof: 0x3f322e },
  24: { leg: 0xf09a2e, back: 0x71554a, cap: 0x5b4336 },
  25: { sideEar: [.62,1.4], hoof: 0x6d7080 },
  26: { head: 0x352c2f },
  28: { ear: 0x463a3e, earInner: 0xd98f88, tail: 0x372c2f, hoof: 0xb98872 },
  30: { sideEar: [.56,1.75], hoof: 0x635c5f },
  31: { sideEar: [.7,1.35], tail: 0xf2d8a8 },
  32: { earInner: 0x8a8086, hoof: 0x5a5356 },
}

export const livestockLook = (n: number): Look => looks[n] ?? {}

// Horns and antler branches as polylines on the +Z side of the head, with
// one width per segment. The other side is mirrored.
const horns: Record<number, { color: number, branches: { path: Point[], width: number[] }[] }> = {
  // Broad crescents sweep out, up and back in.
  2: { color: 0xd9b48a, branches: [
    { path: [[.08,.84,.36],[.08,.98,.84],[.08,1.42,1],[.08,1.72,.72]], width: [.29,.235,.17] },
  ] },
  4: { color: 0x5e4c44, branches: [
    { path: [[.16,.86,.22],[-.04,1.3,.26],[-.46,1.54,.34]], width: [.2,.15] },
  ] },
  // A ram's coil around the ear.
  8: { color: 0xc49a68, branches: [
    { path: [[.03,.88,.52],[-.2,.93,.56],[-.41,.73,.6],[-.39,.45,.63],[-.17,.31,.66],[.05,.4,.69]],
      width: [.25,.24,.22,.19,.15] },
  ] },
  10: { color: cream, branches: [{ path: [[.1,.86,.38],[.1,.97,.6],[.1,1.22,.62]], width: [.19,.14] }] },
  17: { color: 0xd8c5a8, branches: [
    { path: [[.02,.86,.42],[.02,1.02,.76],[.02,1.48,.82],[.02,1.72,.7]], width: [.22,.18,.13] },
  ] },
  25: { color: 0x737a90, branches: [
    { path: [[.16,.86,.22],[-.04,1.34,.27],[-.5,1.6,.36]], width: [.2,.15] },
  ] },
  30: { color: 0xf3ead8, branches: [{ path: [[.1,.86,.38],[.1,.95,.58],[.1,1.14,.6]], width: [.18,.13] }] },
  31: { color: 0x8a4f2b, branches: [
    { path: [[.02,.86,.27],[-.1,1.34,.48],[-.18,1.8,.72],[-.04,2.14,.66]], width: [.18,.15,.12] },
    { path: [[-.03,1.08,.36],[.34,1.3,.44]], width: [.11] },
    { path: [[-.1,1.38,.5],[.25,1.7,.58]], width: [.11] },
    { path: [[-.17,1.76,.7],[-.42,2.08,.9]], width: [.1] },
  ] },
}

export function livestockHorns(head: Kit, n: number) {
  const entry = horns[n]
  if (!entry) return
  for (const { path, width } of entry.branches) for (const [i,w] of width.entries()) {
    for (const s of [-1,1]) {
      const [a,b] = [path[i],path[i+1]].map(([x,y,z]): Point => [x,y,s*z])
      limb(head,a,b,w,entry.color)
    }
  }
}

// Panels shared by several breeds.
export function livestockMarkings(body: Kit, head: Kit, look: Look) {
  if (look.back) body.box(-.16,1.46,0,1.08,.32,1.02,look.back)
  if (look.cap) head.box(.04,.8,0,.82,.22,1.02,look.cap)
  if (look.collar) head.box(.18,-.06,0,1.04,.3,1.06,look.collar)
  if (look.forelock) head.box(.42,.7,0,.56,.34,1.02,look.forelock)
  for (const s of [-1,1]) {
    if (look.brow) head.box(.4,.68,s*.49,.5,.1,.05,look.brow)
    if (look.face) head.box(.42,.32,s*.495,.42,.38,.05,look.face)
  }
}

const wattle = (head: Kit) => head.box(.65,-.15,0,.23,.37,.26,red)
const goatee = (head: Kit, color: number) => head.box(.72,-.28,0,.2,.42,.22,color)

// Flecks on the breast, just proud of the front of a bird's body.
function breast(body: Kit, color: number) {
  for (const [y,z] of [[.7,-.42],[.88,-.17],[.67,.05],[.9,.29],[.71,.45]]) {
    body.box(.755,y,z,.06,.09,.09,color)
  }
}

// Features that belong to one or two breeds only.
const features: Record<number, (body: Kit, head: Kit) => void> = {
  1(_, head) {
    head.box(.26,.9,0,.59,.34,.26,red)
    wattle(head)
  },
  3(body) {
    // Blue speculum with a white border on each wing.
    for (const s of [-1,1]) {
      body.box(-.3,.95,s*.645,.46,.36,.29,cream,-.18)
      body.box(-.3,1.01,s*.67,.32,.24,.29,0x34558f,-.18)
    }
    breast(body,0x513729)
  },
  4: (_, head) => goatee(head,0xe0c19c),
  11: body => breast(body,0x4e2c17),
  12: (_, head) => head.box(.05,.74,0,.86,.4,1.06,0xf7e6cf),
  14(body, head) {
    // An upright fan of seven banded feathers.
    for (let i=-3;i<=3;i++) {
      const a = i*.42
      const band = (r: number, h: number, thick: number, color: number) => body.box(
        -.62-.199*r,1.2+.98*r*Math.cos(a)-h/2,.98*r*Math.sin(a),thick,h,.4,color,.2,a)
      band(.56,.96,.11,0x6c4027)
      band(.84,.13,.155,0x221a19)
      band(1.04,.2,.2,0xe6cba2)
    }
    wattle(head)
  },
  15(body, head) {
    body.box(.55,.84,0,.5,.52,.98,0x7d4a83)
    for (const s of [-1,1]) for (const x of [-.36,-.1]) {
      body.box(x,.87,s*.645,.11,.52,.29,0x373336,-.18)
    }
    head.box(.68,.24,0,.2,.13,.38,cream)
  },
  17(body) {
    // The coat hangs almost to the hooves.
    for (const s of [-1,1]) for (const [i,x] of [-.78,-.26,.26,.78].entries()) {
      body.box(x,i%2 ? .28 : .2,s*.63,.5,1.12,.26,0x2f211c)
    }
  },
  18(body) {
    const spot = 0xf7dcb8
    body.box(0,.54,0,1.5,.2,1.33,spot)
    for (const s of [-1,1]) {
      for (const [x,y] of [[-.84,1.42],[-.52,1.5],[-.2,1.4],[.13,1.51],[.46,1.4],
        [-.68,1.15],[-.35,1.2],[-.02,1.13],[.31,1.2]]) body.box(x,y,s*.64,.12,.12,.05,spot)
      for (const [x,z] of [[-.75,.2],[-.42,.4],[-.12,.18],[.2,.4]]) body.box(x,1.7,s*z,.12,.05,.12,spot)
    }
  },
  19(body, head) {
    const mane = 0x2d2325
    head.box(-.34,-.05,0,.26,1.12,.42,mane)
    head.box(.22,.86,0,.76,.2,.3,mane)
    limb(body,[-1.12,1.5,0],[-1.3,.45,0],.3,mane)
  },
  20(body) {
    body.box(.6,1.5,0,.72,.34,.8,cream)
    for (const s of [-1,1]) body.box(-.44,.84,s*.65,.32,.5,.29,cream,-.18)
  },
  21(body, head) {
    const dot = 0xf1e8ea
    for (const s of [-1,1]) {
      for (const [x,y] of [[-.42,1.02],[-.4,1.28],[-.2,1.3],[-.15,.9],[-.05,1.1],[.15,1.22],[.25,.95]]) {
        body.box(x,y,s*.765,.08,.08,.06,dot)
      }
      for (const [x,z] of [[-.52,.2],[-.24,.36],[.08,.14],[-.2,.08]]) body.box(x,1.7,s*z,.08,.05,.08,dot)
    }
    breast(body,dot)
    limb(head,[.12,.9,0],[-.1,1.28,0],.24,0xc08a45)
    wattle(head)
  },
  22(body) {
    for (const x of [-.58,.16]) {
      body.box(x,1.5,0,.58,.66,.92,0xefaa57)
      body.box(x,2.08,0,.4,.2,.62,0xefaa57)
    }
    body.box(.95,1.02,0,.3,.9,.66,0xca8035)
  },
  24(body, head) {
    body.box(.27,1.68,0,.24,.62,.42,0x5b4336)
    // The knob over the beak gives this goose its lion's head.
    head.box(.66,.34,0,.42,.5,.5,0x3a3335)
  },
  25: (_, head) => goatee(head,0x2a282d),
  26(_, head) {
    const down = 0xfbe7cd
    head.box(0,.7,0,1,.6,1.12,down)
    head.box(-.08,1.2,0,.72,.28,.8,down)
    head.box(-.26,-.04,0,.4,.8,1.06,down)
    for (const s of [-1,1]) wheel(head,.14,.34,s*.5,.12,.08,0x66a8dc)
  },
  28: body => body.box(.12,.55,0,.72,1.2,1.33,0xf3d2b5),
  31: body => body.box(-.97,.98,0,.26,.66,.9,0xf2d8a8),
}

export const livestockFeatures = (body: Kit, head: Kit, n: number) => features[n]?.(body,head)
