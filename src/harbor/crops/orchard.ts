import type { Kit } from '../bricks'
import { flower, fruit, leaf, orchardScale, planted, rod, rootBase, sprout, treeRoots, type CropBuilder } from './parts'

type Tip = [x: number, y: number, z: number]
type Tree = {
  fork: number
  crown: 'round' | 'tower' | 'fan' | 'spray' | 'lobed' | 'weeping'
  green: number
  light: number
  bloom: number
  ripe: number
  radius: number
  tips: Tip[]
}

// The same branch sockets carry petals, unripe fruit and ripe fruit.
// The first three sockets also determine the young tree's scaffold.
const trees: Partial<Record<number, Tree>> = {
  5: { // Apple, a low spreading crown with a second tier
    fork: 1.35, crown: 'round', green: 0x288836, light: 0x78c638, bloom: 0xffc5d6, ripe: 0xf32722, radius: .29,
    tips: [[-1.3,2.65,.26],[1.28,2.8,.32],[0,4.04,-.18],[-.16,2.54,1.26],[.25,2.94,-1.2],[-.93,3.42,-.71],[.77,3.49,.8]]
  },
  8: { // Osmanthus, clipped evergreen
    fork: .78, crown: 'round', green: 0x146b45, light: 0x53ae4c, bloom: 0xffef9b, ripe: 0xffaa15, radius: .18,
    tips: [[-1,1.62,0],[1,1.62,0],[0,3.31,0],[0,1.64,1],[0,1.64,-1],[.73,2.61,.46],[-.73,2.61,-.46]]
  },
  9: { // Cacao, high umbrella and exposed pod-bearing trunk
    fork: 2.55, crown: 'spray', green: 0x176a37, light: 0x67b032, bloom: 0xffead5, ripe: 0xe46d14, radius: .26,
    tips: [[-1.3,3.48,.28],[1.19,3.65,.48],[.06,4.28,-.34],[-.12,3.54,1.26],[-.9,3.8,-.97],[.86,3.4,-1.07]]
  },
  11: { // Cherry, arching laterals
    fork: 1.53, crown: 'weeping', green: 0x409940, light: 0x98d84d, bloom: 0xffdbe9, ripe: 0xcc0738, radius: .18,
    tips: [[-1.44,2.84,.3],[1.41,3,.04],[.18,4.16,-.43],[-.5,3.22,1.16],[.79,3.31,.96],[-.94,3.74,-.64],[.97,3.5,-.93]]
  },
  12: { // Chestnut, heavy horizontal boughs
    fork: 1.6, crown: 'lobed', green: 0x49782a, light: 0x93b42b, bloom: 0xffefa0, ripe: 0x99461f, radius: .25,
    tips: [[-1.3,2.7,-.48],[1.31,2.62,.5],[-.43,4.16,-.29],[.69,3.86,.15],[.27,3.39,-1.22],[-.67,2.85,1.17],[.55,2.99,1.17]]
  },
  23: { // Sand pear trained along a flat head
    fork: 1.69, crown: 'fan', green: 0x328839, light: 0x82bf36, bloom: 0xfffdf6, ripe: 0xe3ad50, radius: .3,
    tips: [[-1.37,2.82,.42],[1.37,2.82,.42],[0,3.52,-.28],[-1.02,3.07,-.93],[1.02,3.07,-.93],[0,2.69,1.24]]
  },
  24: { // White peach, open vase
    fork: .95, crown: 'spray', green: 0x398943, light: 0x8fcc49, bloom: 0xff72a4, ripe: 0xffb3a4, radius: .3,
    tips: [[-1.3,3.39,.11],[1.3,3.29,-.17],[.07,3.73,-1.16],[-.62,2.47,1.12],[.8,2.64,1.05],[-1.02,2.81,-.91]]
  },
  25: { // Satsuma, skirt near the ground
    fork: .69, crown: 'round', green: 0x16783c, light: 0x55af35, bloom: 0xfff8df, ripe: 0xff740d, radius: .25,
    tips: [[-1.26,1.7,.37],[1.26,1.8,.37],[0,3.12,-.13],[0,1.61,1.18],[0,1.95,-1.18],[.88,2.58,-.64],[-.9,2.49,-.54]]
  },
  26: { // Persimmon, wide alternating forks
    fork: 1.25, crown: 'lobed', green: 0x60942c, light: 0xb2c63c, bloom: 0xf9eda2, ripe: 0xff5d10, radius: .31,
    tips: [[-1.27,2.53,.32],[1.3,3.29,-.17],[-.43,4.22,-.47],[-.96,3.49,-.92],[.82,2.47,1.02],[-.44,3.27,1.23]]
  },
  27: { // Ume, asymmetrical scaffold
    fork: .98, crown: 'fan', green: 0x548c34, light: 0x99c953, bloom: 0xff95b8, ripe: 0xa6de28, radius: .21,
    tips: [[-1.42,2.28,.34],[1.18,3.49,-.64],[.45,4.18,-.32],[-.91,3.34,-.94],[.14,2.5,1.24],[1.39,2.58,.46]]
  },
  28: { // Kumquat, compact upright tiers
    fork: .63, crown: 'tower', green: 0x107843, light: 0x50ba53, bloom: 0xfffcdf, ripe: 0xff9212, radius: .15,
    tips: [[-.88,1.52,.12],[.88,1.52,.12],[0,3.53,0],[0,1.59,-.88],[0,1.7,.9],[-.56,2.61,-.29],[.56,2.61,.29]]
  },
  29: { // Fig, several low leaders with broad palmate leaves
    fork: .43, crown: 'lobed', green: 0x247947, light: 0x75b947, bloom: 0xc8ed82, ripe: 0x743673, radius: .24,
    tips: [[-1.26,2.09,.54],[1.23,2.26,.36],[.5,3.05,-.91],[-.77,2.58,-1.01],[.04,1.68,1.22],[-.4,3.31,.09]]
  },
  30: { // Pomelo, domed canopy carrying large low fruit
    fork: 1.28, crown: 'round', green: 0x1a7137, light: 0x75b435, bloom: 0xffffef, ripe: 0xffdc36, radius: .38,
    tips: [[-1.18,2.43,.53],[1.19,2.58,.5],[.42,3.93,-.25],[0,2.76,1.2],[-.91,3.48,-.53],[.47,2.84,-1.15]]
  },
  31: { // Loquat, whorls at the tips of upright limbs
    fork: 1.22, crown: 'spray', green: 0x1d7048, light: 0x6aaa3e, bloom: 0xfff6c7, ripe: 0xffad24, radius: .17,
    tips: [[-1.07,2.83,.81],[1.12,2.73,.73],[-.08,4.26,.05],[-.93,3.44,-.82],[1,3.29,-.95],[.05,3.39,1.24]]
  },
  32: { // Quince, crooked short trunk
    fork: .9, crown: 'fan', green: 0x558a48, light: 0x9dcf66, bloom: 0xffc2cb, ripe: 0xffc828, radius: .31,
    tips: [[-1.34,2.32,-.14],[1.32,2.65,.45],[-.73,3.76,.18],[.43,3.43,-.89],[-.38,2.51,1.19],[.81,3.35,.83]]
  },
  44: { // Lime, thorny low branches
    fork: .55, crown: 'round', green: 0x086d4b, light: 0x3dab49, bloom: 0xf6fff1, ripe: 0x9ee914, radius: .22,
    tips: [[-1.17,1.56,.68],[1.22,1.97,-.31],[-.37,3.16,.13],[-.81,2.29,-.88],[.45,1.73,1.15],[.66,2.77,.52]]
  },
  46: { // Mango, long pendulous blades
    fork: 1.78, crown: 'weeping', green: 0x126842, light: 0x5aaa42, bloom: 0xffde86, ripe: 0xffbe13, radius: .26,
    tips: [[-1.32,3.05,.09],[1.28,3.08,.27],[.1,4.32,-.12],[-.46,3.38,1.17],[.78,3.88,.81],[.52,3.42,-1.17],[-.8,3.87,-.95]]
  },
  49: { // Macadamia, tall central leader
    fork: 1.49, crown: 'tower', green: 0x14623b, light: 0x61aa45, bloom: 0xffefc2, ripe: 0xcc813a, radius: .18,
    tips: [[-1.04,2.28,.43],[1.03,2.32,.4],[0,4.54,-.09],[0,2.56,-1.06],[-.76,3.55,-.26],[.79,3.56,-.24],[.03,3.23,.96]]
  },
  67: { // Perry pear, tapering spire
    fork: 1.43, crown: 'tower', green: 0x467a32, light: 0x99bd3e, bloom: 0xfffbf6, ripe: 0xd8c538, radius: .24,
    tips: [[-1.21,2.47,-.13],[1.19,2.53,-.17],[.08,4.55,0],[-.4,2.55,1.06],[.48,3.03,-.95],[-.68,3.69,-.29],[.61,3.62,.51]]
  },
  68: { // Mulberry, pollarded head with drooping shoots
    fork: 1.38, crown: 'weeping', green: 0x378933, light: 0x8dcc4a, bloom: 0xe0f693, ripe: 0x542047, radius: .15,
    tips: [[-1.4,2.46,.22],[1.4,2.29,.17],[.39,3.43,-.47],[-.85,3.12,-.86],[.14,2.29,1.33],[.9,2.77,-.95],[-.68,3.13,.8]]
  },
  83: { // Jujube, staggered zigzag shoots
    fork: 1.03, crown: 'fan', green: 0x478222, light: 0xa6c53d, bloom: 0xcfe963, ripe: 0xab2d1b, radius: .16,
    tips: [[-1.4,2.26,.42],[1.37,2.88,-.34],[-.07,4.22,.17],[-1.14,3.36,-.54],[.64,2.35,1.12],[.75,3.6,-.63]]
  },
  87: { // Almond, high open vase
    fork: 1.04, crown: 'spray', green: 0x547b36, light: 0x9cbb48, bloom: 0xffccdc, ripe: 0xd99652, radius: .19,
    tips: [[-1.22,3.79,.02],[1.24,3.83,.19],[.01,4.13,-1.05],[-.79,2.76,.95],[.89,2.81,.97],[.04,3.57,1.17]]
  }
}

// The decoration lights use the full-size, mature tree's branch tips.
export function orchardTree(id: number): {
  readonly tips: readonly Readonly<Tip>[]
  readonly crown: Tree['crown']
  readonly fork: number
} | undefined {
  return trees[id]
}

const wood = 0x86451f
const cane = 0xd9984d
const { sin, cos, PI } = Math

function sapling(k: Kit, tree: Tree, stage: number) {
  const h = .67 + tree.fork * .15
  rootBase(k,0,0,0x924f2e)
  k.box(-.23,.1,-.18,.135,1.12,.135,cane)
  k.box(-.11,.35,-.09,.43,.11,.32,0xe3bd81)
  if (!stage) {
    sprout(k,0,0,0,h,tree.light)
    return
  }
  k.box(0,0,0,.19,h+.3,.19,wood)
  for (const [x,y,z] of tree.tips.slice(0,3)) {
    const a = Math.atan2(z,x)
    const px = x*.59, py = .59*y+.16, pz = z*.59
    rod(k,0,h,0,px,py,pz,.14,wood)
    leaf(k,px,py,pz,a+.56,.58,.36,.24,tree.light)
    leaf(k,px,py,pz,a-.86,.56,.39,.12,tree.green)
    leaf(k,px*.6,h+(py-h)*.6,pz*.6,a+1.73,.44,.26,.25,tree.light)
  }
}

function canopy(k: Kit, tree: Tree, tip: Tip, a: number, detail: boolean) {
  const [x,y,z] = tip
  const { crown, green, light } = tree
  const flat = crown === 'fan' || crown === 'weeping'
  const narrow = crown === 'tower' || crown === 'spray'
  const w = narrow ? 1.12 : flat ? 1.45 : 1.38
  const d = flat ? .95 : narrow ? 1.08 : 1.33
  const h = flat ? .32 : narrow ? .48 : .58
  k.box(x,y-h/2,z,w,h,d,green,0,0,PI/2-a)
  k.box(x-.1*cos(a),y+h/2-.02,z-.1*sin(a),w*.72,.28,d*.78,light,0,0,PI/2-a)
  if (!detail) return
  k.stud(x-.1*cos(a),y+h/2+.25,z-.1*sin(a),light)
  if (crown === 'round' || crown === 'tower') {
    k.box(x,y-.16,z,w*.74,.41,d*1.22,green,0,0,PI/2-a)
    for (const side of [-1,1]) {
      leaf(k,x,y+.14,z,a+side*1.19,.88,.45,.13,light)
    }
  } else {
    const hang = crown === 'weeping'
    const palm = crown === 'lobed'
    for (const turn of [-1.33,-.52,.43,1.44]) {
      leaf(k,x,y+.21,z,a+turn,.88,palm ? .51 : .29,hang ? -.68 : flat ? .06 : -.29,
        turn > 0 ? green : light)
    }
  }
}

function blossoms(k: Kit, tree: Tree, n: number, stage: number, tip: Tip, a: number, detail: boolean) {
  const [x,y,z] = tip
  const gold = 0xffc536
  const c = stage === 4 ? tree.ripe : stage === 3 ? gold : tree.bloom
  if (n === 29) {
    // The fig flowers inside the closed receptacle.
    fruit(k,x,y,z,.13,c,1.4)
  } else if (n === 12 || n === 49 || n === 68 || n === 46 || n === 31) {
    const rise = n === 12 || n === 46 || n === 31 ? .33 : -.49
    rod(k,x,y,z,x+.21*cos(a),y+rise,z+.21*sin(a),.13,c)
    for (const t of detail ? [.32,.65,1] : [1]) {
      k.cyl(x+.21*t*cos(a),y+rise*t-.09,z+.21*t*sin(a),.16-t*.055,.18,c)
    }
  } else if (detail) {
    const r = n === 8 ? [.11,.18,.23][stage-2] : n === 9 ? .14 : .26
    flower(k,x,y,z,r,c,gold,n === 8 ? 4 : 5)
    if (n === 8 || n === 5 || n === 11 || n === 87) {
      flower(k,x-.29*sin(a),y-.06,z+.29*cos(a),r*.81,n === 8 ? c : 0xfffaf7,gold,n === 8 ? 4 : 5)
    }
  } else {
    k.cyl(x,y-.12,z,n === 8 && stage === 2 ? .15 : .26,.21,c)
    k.cyl(x,y+.09,z,.09,.06,gold)
  }
}

function produce(k: Kit, tree: Tree, n: number, tip: Tip, a: number, ripe: boolean, detail: boolean) {
  const [x,y,z] = tip
  const r = tree.radius*(ripe ? 1 : .68)
  const c = ripe ? tree.ripe : n === 44 || n === 27 ? 0x4abb58 : 0xb4d94b
  const dx = -sin(a)*r, dz = cos(a)*r
  switch (n) {
    case 9: // Ridged pods
      fruit(k,x,y,z,r,c,1.86)
      if (detail) for (const t of [-.72,0,.72]) {
        k.box(x+r*.87*cos(a+t),y-r*1.2,z+r*.87*sin(a+t),.085,2.4*r,.085,ripe ? 0xffaa25 : 0x87b42c)
      }
      break
    case 11: // Paired cherries sharing a stem
      for (const s of [-1,1]) {
        if (detail) {
          rod(k,x,y+.42,z,x+dx*s,y,z+dz*s,.049,0x6d922d)
          fruit(k,x+dx*s,y,z+dz*s,r,c)
        } else k.cyl(x+dx*s,y-r,z+dz*s,r,2*r,c)
      }
      break
    case 12: case 87: { // Chestnut burr or split almond hull
      const chestnut = n === 12
      const hull = ripe ? (chestnut ? 0xad9e29 : 0x899d48) : c
      fruit(k,x,y,z,r,c,chestnut ? 1 : 1.44)
      if (detail) for (const s of [-1,1]) {
        k.box(x+dx*s,y-r,z+dz*s,r*.44,r*2,r*1.33,hull,-s*.37,0,PI/2-a)
        if (chestnut) for (const v of [-1,0,1]) {
          k.cyl(x+dx*s+v*dz*.52,y+.11,z+dz*s-v*dx*.52,.084,.22,hull,.025,0,s*.44)
        }
      }
      break
    }
    case 24: // Peach cheeks
      for (const s of [-1,1]) fruit(k,x+s*dx*.35,y,z+s*dz*.35,r*.76,s>0 || !ripe ? c : 0xffdbc2,1.19)
      break
    case 25: case 26:
      fruit(k,x,y,z,r,c,n === 25 ? .83 : .69)
      if (n === 26 && detail) {
        for (let t=0;t<4;t++) leaf(k,x,y+r*.74,z,a+t*PI/2,r*.81,.13,-.05,0x487624)
      } else k.cyl(x,y+r*.65,z,r*.33,r*.28,tree.green)
      break
    case 29: case 32: case 67: {
      const neck = n === 67 ? 1.14 : n === 29 ? .81 : .55
      fruit(k,x,y,z,r,c)
      k.cyl(x,y+r*.65,z,r*.82,r*neck,c,r*.42)
      if (detail && n === 32) k.cyl(x,y-r-.02,z,.08,.05,wood)
      break
    }
    case 28: case 31: case 49: case 83: {
      const step = n === 49 ? 1.59 : n === 31 ? .97 : .48
      for (const s of detail ? [-1,0,1] : [-1,1]) {
        const t = n === 49 ? .38*s : s
        const h = n === 31 ? (s === 0 ? -1.32 : .61) : step*s
        const px = x+t*dx, py = y+h*r, pz = z+t*dz
        if (detail) fruit(k,px,py,pz,r*.9,c,n === 49 ? 1 : 1.35)
        else k.cyl(px,py-r,pz,r,2*r,c)
      }
      break
    }
    case 46:
      fruit(k,x,y,z,r,c,1.48)
      if (detail) fruit(k,x+dx*.48,y+r*.74,z+dz*.48,r*.72,ripe ? 0xff8c14 : c,1.26)
      break
    case 68:
      if (detail) for (let j=-1;j<=1;j++) {
        for (const s of [-1,1]) {
          k.cyl(x+dx*s*.46,y+r*(j-.5),z+dz*s*.46,r*.72,r*1.05,ripe && j===1 ? 0x912957 : c)
        }
      }
      else fruit(k,x,y,z,r,c,1.68)
      break
    default:
      fruit(k,x,y,z,r,c,n === 44 ? 1.28 : n === 5 ? .94 : 1)
      if (detail) {
        rod(k,x,y+r*.78,z,x+dx*.33,y+r*1.47,z+dz*.33,.074,wood)
        if (n === 5 || n === 27 || n === 44) leaf(k,x,y+r*1.13,z,a+1.39,.26,.16,.07,tree.green)
        if (n === 23) for (const s of [-1,1]) k.cyl(x+s*dx*.39,y+r*.97,z+s*dz*.39,.035,.034,0xffefb9)
        if (n === 30) k.cyl(x,y+r*.89,z,.14,.12,c,.08)
      }
  }
}

// A standalone decoration uses the full-sized tree at its own origin.
// Fields retain the same four scaled crowns at every growth stage.
export const orchard: CropBuilder = (k,n,stage,detail,shape) => {
  const tree = trees[n]
  if (!tree) return
  const young = stage === 0 || stage === 1
  const draw = (local: Kit) => young ? sapling(local,tree,stage) : grown(local,tree,n,stage,detail)
  if (shape === 'singleTree') return draw(k)
  for (const [x,z] of treeRoots) planted(k,x,z,orchardScale,draw)
}

function grown(k: Kit, tree: Tree, n: number, stage: number, detail: boolean) {
  const { fork, tips, crown } = tree
  const crooked = n === 27 || n === 32 || n === 83
  const lean = crooked ? -.34 : 0
  const bark = n === 11 || n === 27 ? 0x65352b : n === 29 ? 0x9f7859 : wood
  const top = crown === 'tower' ? tips[2][1] : fork+.48
  const girth = n === 9 || n === 12 ? .56 : n === 28 ? .32 : .43
  rod(k,0,0,0,lean,fork,0,girth,bark)
  rod(k,lean,fork-.08,0,0,top,0,girth*.75,bark)
  if (detail) for (const a of [.4,2.5,4.6]) {
    rod(k,lean*.25,.39,0,.64*cos(a),.11,.64*sin(a),.22,bark)
  }

  tips.forEach((tip,i) => {
    const [x,y,z] = tip
    const a = Math.atan2(z,x)
    const base = crown === 'tower' ? Math.max(fork,y-.81) : fork
    if (detail) {
      const turn = crooked ? .34 : .12
      const mx = x*.59+lean*.5-turn*sin(a), mz = z*.59+turn*cos(a)
      const my = base+(y-base)*(crown === 'weeping' ? .86 : .36)
      rod(k,lean,base,0,mx,my,mz,.25,bark)
      rod(k,mx,my,mz,x,y,z,.18,bark)
    } else rod(k,lean,base,0,x,y,z,.24,bark)
    canopy(k,tree,tip,a,detail)
    const cacao = n === 9
    if (stage === -2 && (cacao || n === 8)) return
    if (stage === 2 || n === 8) {
      const rise = crown === 'round' || crown === 'lobed' ? .57 : crown === 'fan' || crown === 'weeping' ? .44 : .52
      const p: Tip = cacao ? [.33*cos(a),.77+i*.33,.33*sin(a)] : [x+.32*cos(a),y+rise,z+.32*sin(a)]
      blossoms(k,tree,n,stage,p,a,detail)
      if (detail && (n === 8 || n === 5 || n === 24 || n === 11 || n === 27 || n === 87)) {
        const px = x+.58*cos(a), pz = z+.58*sin(a)
        if (n === 8) blossoms(k,tree,n,stage,[px,y+.03,pz],a,true)
        else flower(k,px,y+.13,pz,.23,tree.bloom,0xffb528)
      }
      return
    }
    if (cacao) {
      const t = i*2.4
      produce(k,tree,n,[.43*cos(t),.81+.31*i,.43*sin(t)],t,stage===4,detail)
      return
    }
    const twin = detail && (n === 5 || n === 23 || n === 25 || n === 27 || n === 28 || n === 44 || n === 83)
    for (const side of twin ? [-.34,.34] : [0]) {
      const reach = crown === 'round' || crown === 'lobed' ? .73 : .58
      const px = x+reach*cos(a)-side*sin(a), pz = z+reach*sin(a)+side*cos(a)
      const drop = crown === 'weeping' ? .56 : .29
      const py = y+(side < 0 ? .36 : -drop)
      if (detail || crown === 'weeping') rod(k,px-.21*cos(a),y+.04,pz-.21*sin(a),px,py,pz,.068,bark)
      if (stage !== -2) produce(k,tree,n,[px,py,pz],a,stage===4,detail)
    }
  })
}
