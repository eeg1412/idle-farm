import { Kit } from './bricks'
import { Line, ink, wheel } from './line-parts'

type Part = ReturnType<Line['part']>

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

  line.actions.push((t,p) => {
    const a = t*.59
    actor.position.set(cx+.53*Math.sin(a),level-.073+.022*Math.sin(t*4),cz+.53*Math.cos(a))
    actor.rotation.y = a
    actor.scale.setScalar(size*(.74+.26*p))
    // Opposite diagonals take the power stroke and recover in turn.
    const stroke = .49*Math.sin(t*4), lift = .031*Math.cos(t*4)
    for (const {part,end,side} of feet) {
      part.rotation.y = end*stroke
      part.position.y = end*side*lift
    }
  })
}

export function loach(line: Line, level: number, size: number, skin: number, garden = false) {
  const { cx, cz } = garden ? pool : quay
  const flank = 0x714326, belly = 0xffde98, fin = 0xb5723b
  const count = 9, pitch = .3, radius = 1.03
  const links: Part[] = []
  for (let i=0;i<count;i++) {
    const k = new Kit()
    if (i===count-1) {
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

  // Sample shared endpoints along the bend. Each link spans one chord
  // so the tail wave cannot pull the joints apart on the outside turn.
  line.actions.push((t,p) => {
    const scale = size*(.74+.26*p)
    const y = level-.072+.022*Math.sin(t*4)
    const step = pitch*scale/radius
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
      link.scale.set(Math.hypot(x-nx,z-nz)/pitch,scale,scale)
      x = nx
      z = nz
    }
  })
}
