import type { Kit } from './bricks'
import { cream, gold, ink, limb, wheel } from './line-parts'

// Fish follow the 2D choice icons in public/ui-icons/fish-<ID>.webp. The flank
// colour comes from `scales` in line-water.ts, everything else is listed here.
// Differently coloured faces stay at least .02 apart so they never flicker.
type Look = {
  back: number, belly: number, fin: number
  tail?: number, dorsal?: number
  w?: number, h?: number // the default hull is .78 wide and .62 high
  deep?: boolean // tall in the middle, stepped down at both ends
  round?: boolean // a blunt tail instead of a fork
  bellyTop?: number
  dorsalAt?: [x: number, length: number]
  sail?: number // one tall fin raked back by this angle
  head?: { w: number, color: number }
  bars?: { color: number, slant?: number }
  blotches?: { color: number, topOnly?: boolean }
  dots?: number
}

const looks: Record<number, Look> = {
  1: { back: 0x6f6f4e, belly: 0xd8d3b4, fin: 0x5a5750, w: .7, h: .7 },
  2: { back: 0x9c6a2a, belly: 0xf0d08a, fin: 0xb5562a },
  3: { back: 0x6b7078, belly: 0xf0ebe4, fin: 0x77777c, w: .68, h: .58, dots: 0x34363d },
  4: { back: 0x64805c, belly: 0xe8e4e6, fin: 0xc08f7e, w: .7, dots: 0x2f3a2c },
  5: { back: 0x8a7c2e, belly: 0xe0d27c, fin: 0xc2ac48, h: .66, round: true, blotches: { color: 0x4e3d1c } },
  6: { back: 0x3f6e70, belly: 0xeff0f0, fin: 0x7e8890, w: .68, h: .58 },
  8: { back: 0xf06c60, belly: cream, fin: 0xf06c60 },
  10: { back: 0x4b5672, belly: 0xeadfca, fin: 0x59637b, w: .56, h: .5, dorsalAt: [-.52,.32] },
  11: { back: 0x6f5f38, belly: 0xdccb98, fin: 0x6b5d45, w: .66, h: .56 },
  12: { back: 0x77777a, belly: 0xe2e0da, fin: 0x6c6c6e, h: .66,
    head: { w: .92, color: 0x8b8b8c }, blotches: { color: 0x4c4c50 } },
  13: { back: 0x333b4d, belly: 0x8e96a3, fin: 0x3b4250, w: .66, h: .54 },
  14: { back: 0x86866c, belly: 0xe8e3d2, fin: 0x857d6c, tail: 0xb56a64, w: .5, h: .84, deep: true },
  15: { back: 0x5a4a22, belly: 0xf5dc73, fin: 0x8a7430, w: .74, dorsalAt: [-.46,.3], blotches: { color: 0x5a4a22 } },
  16: { back: 0x363d4f, belly: 0x9aa1ad, fin: 0x3c4356, w: .66, h: .54, round: true,
    head: { w: .86, color: 0x414960 } },
  17: { back: 0x63502f, belly: 0xcdbb8a, fin: 0x6d5a3a, w: .66, h: .58, round: true,
    dorsalAt: [-.2,.94], bars: { color: 0x3d2e1c, slant: .35 } },
  20: { back: 0xa8983f, belly: 0xf8ecd2, fin: 0xc79f58, w: 1.04, h: .78, deep: true, round: true,
    bellyTop: .22, dorsalAt: [-.42,.28], blotches: { color: 0x4f4320 } },
  21: { back: 0x8d9db5, belly: 0xf0eee8, fin: 0x9aa3b8, w: .46, h: .86, deep: true, sail: .95 },
  23: { back: 0xa97632, belly: 0xffd968, fin: 0xd9922e, w: .7, h: .58 },
  24: { back: 0x3c8078, belly: 0xf5f3ee, fin: 0x8f9ba0, w: .54, h: .5, dorsalAt: [-.42,.28], bars: { color: 0x1e4247 } },
  25: { back: 0x3f6193, belly: 0xf0f0ee, fin: 0x5c7391, w: .42, h: .44, dorsalAt: [-.44,.24] },
  26: { back: 0x46627c, belly: 0xf0f1f0, fin: 0x5e6a78, w: .6, h: .58, sail: .6, dots: 0x3d5f66 },
  27: { back: 0x7d6741, belly: 0xf0e4c8, fin: 0x8d7850, round: true, dorsalAt: [-.02,.34],
    blotches: { color: 0x523e22, topOnly: true } },
  28: { back: 0xa8733f, belly: 0xf0d9b0, fin: 0xa5693a, h: .68, round: true,
    blotches: { color: 0x6b4424 }, dots: 0xe07a2e },
  29: { back: 0x7d432f, belly: 0xc99a70, fin: 0x91593a, w: 1.1, h: .58, round: true },
  30: { back: 0x23478c, belly: 0xf0f0f2, fin: 0x2f4a80, dorsal: 0xb0a068, w: .74, h: .66, sail: .5 },
}

type Feature = (body: Kit, top: number, w: number, look: Look) => void

// Whiskers float on the surface, where the camera can see them.
function barbels(body: Kit, w: number, color: number, long = false) {
  for (const s of [-1,1]) {
    limb(body,[.7,.17,s*.24*w],[long ? 1.08 : .92,.14,s*(.24*w+(long ? .22 : .12))],.045,color)
    if (long) limb(body,[.66,.19,s*.36*w],[.86,.15,s*(.36*w+.34)],.045,color)
  }
}

const spines: Feature = (body, top, _, look) => {
  for (let i=0;i<4;i++) body.box(-.37+.16*i,top-.02,0,.07,.36+.04*i,.08,look.dorsal ?? look.fin,.3)
}

const features: Record<number, Feature> = {
  2: (body, _, w) => barbels(body,w,0xb5562a),
  3: spines,
  5: spines,
  10(body, top, w, look) {
    // Pointed snout and rows of pale bony plates.
    body.box(.93,.02,0,.42,.17,.3,look.back)
    body.box(1.2,.04,0,.26,.11,.16,look.back)
    for (let i=0;i<5;i++) {
      body.box(-.26+.17*i,top-.02,0,.11,.12,.13,0xf0e6d4)
      if (i<4) for (const s of [-1,1]) body.box(-.54+.22*i,.13,s*(w/2+.015),.1,.08,.06,0xf0e6d4)
    }
    barbels(body,w,0xc9b99c)
  },
  15(body, top, w) {
    limb(body,[-.02,top-.05,0],[-.2,top+.4,0],.08,0xd9b63a)
    barbels(body,w,0xc9a63a,true)
  },
  16: (body, _, w) => barbels(body,w,0x2c3242,true),
  25(body, _, __, look) {
    body.box(.9,.02,0,.36,.15,.2,look.back)
    body.box(1.14,.05,0,.24,.07,.09,look.back)
  },
  27(body, top, w) {
    body.box(-.48,top-.1,0,.26,.26,.14,0x8d7850,.29)
    body.box(-.2,.18,0,1,.05,w+.09,0xf0e4c8)
    limb(body,[.72,.17,0],[.95,.13,0],.045,0x8d7850)
  },
  28: spines,
  29(body, top) {
    // A gaping, toothed mouth under a flesh-coloured lure.
    const skin = 0x9c5f40
    body.box(.78,-.08,0,.3,.26,1,skin)
    body.box(.77,.16,0,.2,.1,.86,0x3a1f1c)
    for (let i=-3;i<=3;i++) body.box(.89,.16,i*.14,.05,.11,.05,cream)
    limb(body,[.36,top-.05,0],[.5,top+.4,0],.08,skin)
    limb(body,[.5,top+.4,0],[.8,top+.46,0],.07,skin)
    body.box(.86,top+.28,0,.15,.18,.15,0xd99a6a)
  },
  30(body, top) {
    for (const x of [-.45,-.58,-.71]) body.box(x,top-.02,0,.07,.16,.08,gold,.4)
  },
}

function fish(body: Kit, tail: Kit, n: number, side: number) {
  const look = looks[n]
  if (!look) throw new Error(`Missing fish shape F${String(n).padStart(2,'0')}`)
  const { back, belly, fin, deep, w = .78, h = .62 } = look
  const top = h-.13, lid = top+.02
  const hull = (x: number, length: number, y: number, high: number, wide: number) => {
    const mantle = .35*high
    body.box(x,y,0,length,high,wide,side)
    body.box(x,y+high+.02-mantle,0,length+.04,mantle,wide+.04,back)
  }
  if (deep) {
    hull(.02,1,-.13,h,w)
    hull(.55,.44,0,h*.62,w*.88)
    hull(-.55,.42,0,h*.55,w*.76)
  } else hull(0,1.52,-.13,h,w)
  body.box(deep ? .02 : 0,-.15,0,deep ? 1.04 : 1.56,.15+(look.bellyTop ?? .07),w+.04,belly)
  if (look.head) body.box(.5,-.17,0,.62,h+.12,look.head.w,look.head.color)

  const cheek = look.head?.w ?? (deep ? w*.88 : w)
  const eyeX = deep ? .59 : .48, eyeY = h<.6 ? h-.3 : .26, eye = h<.52 ? .1 : .126
  const fork = Math.min(.46,h*.6)
  for (const s of [-1,1]) {
    wheel(body,eyeX,eyeY,s*(cheek/2+.03),eye,.06,cream)
    wheel(body,eyeX+.03,eyeY,s*(cheek/2+.07),eye*.62,.05,ink)
    body.box(.01,.05,s*w*.63,.48,.17,.39,fin,0,0,s*.51)
    if (look.round) tail.box(-.27,.02,s*.09,.52,fork,.22,look.tail ?? fin,0,0,s*.25)
    else tail.box(-.38,.02,s*.15,.7,fork,.25,look.tail ?? fin,0,0,s*.51)
  }
  const dorsal = look.dorsal ?? fin
  if (look.sail) body.box(-.12,top-.2,0,.22,.74,.1,dorsal,look.sail)
  else {
    const [x,length] = look.dorsalAt ?? [-.14,.65]
    body.box(x,top-.11,0,length,.32,.14,dorsal,length>.7 ? .04 : .29)
  }

  // Markings stand proud of the back plate and the flanks.
  if (look.bars) for (const x of [-.56,-.32,-.08,.16]) {
    body.box(x,lid-.27,0,.09,.3,w+.1,look.bars.color,0,0,look.bars.slant ?? 0)
  }
  for (const s of [-1,1]) {
    if (look.blotches) {
      const { color, topOnly } = look.blotches
      // Stepped ends leave only the middle of a deep hull at full height.
      for (const [x,z] of deep ? [[-.32,.32],[-.04,.2],[.24,.34]] : [[-.55,.3],[-.2,.35],[.13,.27]]) {
        body.box(x,lid-.03,s*z*w,.2,.06,.18,color)
      }
      if (!topOnly) for (const x of [-.4,-.02]) body.box(x,.24,s*(w/2+.02),.2,.12,.06,color)
    }
    if (look.dots) {
      for (const [x,z] of [[-.63,.36],[-.4,.24],[-.36,.42],[-.02,.38],[.06,.22],[.26,.36]]) {
        body.box(x,lid-.03,s*z*w,.08,.085,.08,look.dots)
      }
      for (const x of [-.6,-.24,.17]) body.box(x,.2,s*(w/2+.04),.08,.08,.06,look.dots)
    }
  }
  features[n]?.(body,top,w,look)
}

// A flatfish lies on its blind side, with both eyes on the upper face.
function turbot(body: Kit, tail: Kit, skin: number) {
  const fringe = 0xb48650, dark = 0x4f3320
  body.cyl(0,.1,0,.74,.07,fringe)
  body.cyl(0,-.02,0,.64,.3,skin,.52)
  body.box(-.7,.06,0,.3,.15,.26,skin)
  for (let i=0;i<16;i++) {
    const a = (i+.5)*Math.PI/8
    body.box(.69*Math.cos(a),.12,.69*Math.sin(a),.14,.08,.06,0x8a6038,0,0,-a)
  }
  for (const [x,z,size] of [[-.36,.1,.14],[-.2,-.28,.12],[-.08,.32,.13],[-.06,.02,.16],[.14,-.22,.12],[.16,.24,.1]]) {
    body.box(x,.25,z,size,.06,size,dark)
  }
  for (const [x,z] of [[.36,.12],[.3,-.12]]) {
    body.cyl(x,.25,z,.085,.08,cream)
    body.cyl(x+.02,.31,z,.052,.045,ink)
  }
  body.box(.62,.13,0,.24,.1,.24,skin)
  for (const s of [-1,0,1]) tail.box(-.36,s ? .08 : .1,s*.13,.46,.09,.19,fringe,0,0,s*.3)
}

// The arms reach forward from the head. Their pivot is at the mouth.
function cuttlefish(body: Kit, arms: Kit, skin: number) {
  const stripe = 0x7a4128, hem = 0xf3e4cc
  body.box(-.2,-.12,0,1.06,.52,.62,skin)
  body.box(-.76,-.06,0,.2,.38,.4,skin)
  for (const x of [-.6,-.4,-.2,0,.2]) body.box(x,.16,0,.085,.27,.67,stripe,0,0,.12)
  // A rippling hem around the mantle.
  for (const s of [-1,1]) for (let i=0;i<6;i++) {
    body.box(-.72+.2*i,.11+.035*(i%2),s*.41,.23,.06,.27,hem)
  }
  body.box(.5,-.08,0,.42,.44,.52,0xa9683f)
  for (const s of [-1,1]) {
    wheel(body,.52,.2,s*.29,.14,.06,0xe3b850)
    wheel(body,.54,.2,s*.33,.08,.05,ink)
  }
  for (let i=-3;i<=3;i++) {
    const length = .54-.05*Math.abs(i)
    arms.box(length/2-.04,.05+.06*(i%2 ? 1 : 0),i*.075,length,.09,.065,i%2 ? 0xc98a5c : hem,0,0,-i*.1)
  }
}

// Returns the local x of the joint for the moving part.
export function pondFish(body: Kit, tail: Kit, n: number, side: number) {
  if (n===33) {
    cuttlefish(body,tail,side)
    return .66
  }
  if (n===9) turbot(body,tail,side)
  else fish(body,tail,n,side)
  return -.62
}
