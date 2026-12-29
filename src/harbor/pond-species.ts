import { Kit } from './bricks'
import { Line, ink, wheel } from './line-parts'

type Part = ReturnType<Line['part']>

const chainLinks = 9
// Only the production pond needs to leave room for the quay at (+.5,+1.5).
const quay = { cx: -.22, cz: -.08 }, pool = { cx: 0, cz: 0 }

export function softshell(line: Line, level: number, size: number, garden = false) {
  const { cx, cz } = garden ? pool : quay
  const skin = 0x96934e, edge = 0xe3cf86, back = 0x747644
  const body = new Kit()
  body.box(.72,.025,0,.66,.17,.225,skin)
  body.box(.81,.019,0,.51,.065,.235,edge)
  body.box(1.084,.053,0,.346,.18,.314,skin)
  body.box(1.13,.048,0,.303,.069,.265,edge)
  // Lift the tapered snorkel slightly above the waterline.
  body.cyl(1.319,.032,0,.094,.27,skin,.055,-1.43)
  body.cyl(1.451,.174,0,.038,.018,ink,.038,-1.43)
  for (const s of [-1,1]) {
    body.cyl(1.14,.214,s*.112,.061,.039,edge)
    body.cyl(1.155,.246,s*.117,.038,.025,ink)
  }
  body.cyl(-.834,-.089,0,.107,.302,skin,.026,Math.PI/2)
  const actor = line.part(body,0,level,0)

  // One continuous low oval cap over a wider flexible skirt.
  const shell = new Kit()
  shell.cyl(0,-.094,0,.56,.17,edge,.723)
  shell.cyl(0,.065,0,.81,.068,edge)
  shell.cyl(0,.127,0,.79,.118,back,.55)
  line.part(shell,-.03,0,0,actor).scale.z = .83

  const feet: {part: Part, end: number, side: number}[] = []
  for (const end of [-1,1]) for (const side of [-1,1]) {
    const foot = new Kit()
    foot.box(.06*end,.006,.164*side,.155,.122,.36,skin,0,0,.35*side*end)
    foot.box(.119*end,.026,.32*side,.237,.088,.185,skin)
    for (const toe of [-1,0,1]) {
      foot.box((.118+.078*toe)*end,.049,(.417-.015*toe*toe)*side,.051,.06,.084,edge)
    }
    feet.push({ part: line.part(foot,.39*end,0,.445*side,actor), end, side })
  }

  actor.scale.setScalar(size)
  line.actions.push(t => {
    const a = t*.59
    actor.position.set(cx+.53*Math.sin(a),level-.073+.022*Math.sin(t*4),cz+.53*Math.cos(a))
    actor.rotation.y = a
    // Opposite diagonals take the power stroke and recover in turn.
    const stroke = .49*Math.sin(t*4), lift = .031*Math.cos(t*4)
    for (const {part,end,side} of feet) {
      part.rotation.y = end*stroke
      part.position.y = end*side*lift
    }
  })
}

export function loach(line: Line, level: number, size: number, skin: number, garden = false) {
  const flank = 0x714326, belly = 0xffde98, fin = 0xcf8a78
  const links: Part[] = []
  for (let i=0;i<chainLinks;i++) {
    const k = new Kit()
    if (i===chainLinks-1) {
      wheel(k,0,.073,0,.175,.101,fin)
      wheel(k,.105,.107,0,.054,.115,flank)
    } else {
      const w = .335-.003*i*i, h = .319-.002*i*i
      k.box(0,-.088,0,.396,h,w,skin)
      k.box(0,-.098,0,.386,.112,w+.008,belly)
      for (const s of [-1,1]) {
        k.box(0,.046,s*w*.49,.385,.056,.026,flank)
        if (i>0) k.cyl(.045*s,h-.094,s*w*.22,i%2 ? .038 : .047,.018,flank)
      }
      if (i===0) {
        k.cyl(.106,-.048,0,.159,.216,skin)
        for (const s of [-1,1]) {
          k.cyl(.098,.219,s*.106,.059,.032,belly)
          k.cyl(.11,.246,s*.109,.039,.029,ink)
          k.box(.264,.117,s*.123,.231,.033,.032,flank,0,0,-s*.46)
          k.box(.197,.099,s*.187,.207,.03,.03,flank,0,0,-s*1.13)
        }
      }
      if (i===1 || i===5) {
        for (const s of [-1,1]) k.box(-.04,.054,s*w*.59,.208,.052,.126,fin,0,0,s*.55)
      }
      if (i===4) k.box(-.028,h-.11,0,.286,.111,.075,fin,.19)
    }
    links.push(line.part(k,0,level,0))
  }

  swimChain(line,links,level,size,garden)
}

type EelLook = {
  back: number, belly: number, w: number, h: number
  fin?: { color: number, from: number, pectoral?: boolean } // a ridge from this link to the tail
  dots?: number
}
const eels: Record<number, EelLook> = {
  7: { back: 0x5d4f2e, belly: 0xdccb9e, w: .3, h: .32, fin: { color: 0xa58f5c, from: 3, pectoral: true } },
  19: { back: 0x7a5722, belly: 0xe6b95c, w: .29, h: .31, dots: 0x35260f },
  22: { back: 0xa9abc2, belly: 0xefedf3, w: .17, h: .42, fin: { color: 0xc3bdd6, from: 1 } },
}

// Eel, ricefield eel and ribbonfish taper to a point without a tail fin.
export function eel(line: Line, n: number, level: number, size: number, side: number, garden = false) {
  const { back, belly, fin, dots, ...girth } = eels[n]
  const links: Part[] = []
  for (let i=0;i<chainLinks;i++) {
    const k = new Kit(), u = i/(chainLinks-1), taper = 1-.7*u*u
    const w = girth.w*taper, h = girth.h*taper
    const y = -.088+.25*(girth.h-h), top = y+h+.02
    k.box(0,y,0,.396,h,w,side)
    k.box(0,top-.4*h,0,.384,.4*h,w+.04,back)
    k.box(0,y-.02,0,.384,.26*h,w+.04,belly)
    if (i===0) {
      k.box(.25,y+.04,0,.2,h*.6,w*.76,back)
      for (const s of [-1,1]) {
        wheel(k,.1,y+.62*h,s*(w/2+.03),.075,.06,0xffeec2)
        wheel(k,.115,y+.62*h,s*(w/2+.07),.046,.05,ink)
      }
    }
    if (i===chainLinks-1) k.box(-.24,y+.03,0,.2,h*.55,w*.6,back)
    if (fin && i>=fin.from) k.box(0,top-.05,0,.38,.14,.05,fin.color)
    if (fin?.pectoral && i===1) {
      for (const s of [-1,1]) k.box(-.04,.05,s*w*.66,.22,.05,.17,fin.color,0,0,s*.55)
    }
    if (dots) for (const s of [-1,1]) k.box(.07*s,top-.03,s*w*.26,.06,.06,.06,dots)
    links.push(line.part(k,0,level,0))
  }
  swimChain(line,links,level,size,garden)
}

function swimChain(line: Line, links: Part[], level: number, size: number, garden: boolean) {
  const { cx, cz } = garden ? pool : quay
  const count = links.length, pitch = .3, radius = 1.03
  // Sample shared endpoints along the bend. Each link spans one chord
  // so the tail wave cannot pull the joints apart on the outside turn.
  line.actions.push(t => {
    const y = level-.072+.022*Math.sin(t*4)
    const step = pitch*size/radius
    // Start the garden card with half the chain on either side of centre.
    let a = t*1.09 + (garden ? step*count/2 : 0)
    let x = radius*Math.sin(a), z = radius*Math.cos(a)
    for (let i=0;i<count;i++) {
      a -= step
      const u = (i+1)/count
      const r = radius+.12*u*u*Math.sin(t*7-i*.79)
      const nx = r*Math.sin(a), nz = r*Math.cos(a)
      const link = links[i]
      link.position.set(cx+(x+nx)/2,y,cz+(z+nz)/2)
      link.rotation.y = Math.atan2(nz-z,x-nx)
      link.scale.set(Math.hypot(x-nx,z-nz)/pitch,size,size)
      x = nx
      z = nz
    }
  })
}
