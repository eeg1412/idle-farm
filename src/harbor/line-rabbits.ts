import { Kit } from './bricks'
import { type Line, ink, wheel } from './line-parts'
import type { PenSites } from './line-ranch'

const white = 0xfffaf0

export function rabbit(line: Line, n: 7 | 27, sites: PenSites) {
  const angora = n===27
  const coat = angora ? 0xfff6e7 : 0xad8268
  const shade = angora ? 0xe9d8c9 : 0x845c50
  const bib = angora ? white : 0xffe8cb
  const body = new Kit(), face = new Kit()

  // Local +X points towards the nose. The belly sits between folded haunches.
  body.box(-.24,.26,0,1.68,1.04,1.23,coat)
  body.box(-.4,1.14,0,1.13,.36,1.04,coat)
  body.box(.4,.43,0,.7,1.02,1.02,coat,.19)
  body.box(.68,.46,0,.4,.83,.8,bib,.16)
  wheel(body,-1.21,.79,0,.31,.44,white)
  body.box(-1.21,.61,0,.4,.36,.57,bib,.27)
  for (const s of [-1,1]) {
    wheel(body,-.51,.7,s*.52,.62,.5,coat)
    body.box(-.29,0,s*.56,1.02,.22,.4,bib)
    body.box(.58,.12,s*.3,.31,.55,.3,coat,.24)
    body.box(.77,0,s*.3,.48,.21,.34,bib)
    if (angora) {
      // Overlapping locks widen the rump, leaving the feet exposed below.
      body.box(-.85,.48,s*.66,.56,.79,.4,shade,-.35)
      body.box(-.39,.36,s*.68,.65,.89,.46,white,.21)
      body.box(-.12,.85,s*.55,.65,.65,.47,coat,-.25)
      body.box(.37,.49,s*.51,.65,.81,.39,white,.39)
      body.box(.74,.51,s*.32,.47,.69,.49,coat,-.23)
    }
  }
  if (angora) {
    body.box(-.77,1.09,0,.73,.47,1.24,white,.25)
    body.box(-.16,1.22,0,.79,.42,1.12,coat,-.16)
  }

  face.box(.18,.06,0,.93,.78,1.06,coat)
  face.box(.13,.76,0,.72,.22,.91,coat)
  for (const s of [-1,1]) {
    if (angora) {
      face.box(.06,.1,s*.5,.63,.49,.34,white,.21)
      face.box(.24,.71,s*.32,.66,.25,.47,white,-.21)
    }
    wheel(face,.56,.53,s*.53,.154,.062,bib)
    wheel(face,.57,.53,s*.564,.126,.058,ink)
    wheel(face,.61,.58,s*.594,.04,.014,white)
    face.box(.69,.07,s*.195,.34,.31,.37,bib,0,s*.12)
  }
  face.box(.59,.01,0,.35,.18,.48,bib)
  const noseKit = new Kit()
  noseKit.cyl(0,-.07,0,.018,.14,0xe6797e,.117)

  const earKit = new Kit()
  earKit.box(0,-.08,0,.23,1.25,.39,coat)
  earKit.box(0,1.11,0,.2,.19,.27,shade)
  earKit.box(.111,.14,0,.05,.98,.233,0xffa6a7)
  if (angora) {
    earKit.box(-.08,1.05,0,.31,.34,.49,white,-.31)
    earKit.box(-.23,.82,0,.22,.48,.33,coat,-.39)
  }
  for (const { x, y, z, yaw, scale, offset } of sites) {
    const actor = line.part(body,x,y,z)
    actor.rotation.y = yaw
    const turn = yaw < -Math.PI/2 ? .19 : -.19
    const head = line.part(face,.61,1.07,0,actor)
    const nose = line.part(noseKit,.855,.34,0,head)
    // Both pivots are buried in the crown, so swivelling never opens a gap.
    const left = line.part(earKit,.05,.81,-.29,head)
    const right = line.part(earKit,.05,.81,.29,head)
    line.actions.push((clock,p) => {
      const t = (angora ? clock*.83+.63 : clock)+offset
      actor.scale.setScalar(scale*(.84+.16*p))
      const dip = Math.pow(.5+.5*Math.sin(2.1*t),5)
      head.rotation.set(0,turn+.09*Math.sin(1.61*t),.07-.43*dip,'YXZ')
      nose.position.y = .34+.034*Math.sin(23*t)*(.7+.3*Math.sin(4*t))
      left.rotation.set(-.23-.12*Math.sin(3.1*t),-.12,.27+.14*Math.sin(2.4*t),'YXZ')
      right.rotation.set(.3+.1*Math.sin(2.25*t+.8),-.32,.18+.13*Math.sin(3.7*t+1),'YXZ')
    })
  }
}
