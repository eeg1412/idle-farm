import type { Kit } from './bricks'

const {sin,cos,atan2,hypot,PI}=Math
const sides=[-1,1]
const spruce=0x13613e,green=0x21914b,leaf=0x56b438,lime=0x9ed441,moss=0x819636
const earth=0x714128,oak=0x98552a,clay=0xd66832,rim=0xf48b44
const red=0xed2533,pink=0xff659e,rose=0xb81844,sun=0xffd128,amber=0xff8214
const sky=0x64c7ff,ivory=0xfffdf3,lilac=0xbc74eb
const iron=0x252e3b,steel=0x404b57,brass=0xe7a63b,silver=0xa7b6c6,slate=0x677886

// Local coordinates keep small fittings proportional without creating per-plant meshes.
class Parts {
  private k:Kit
  private x:number
  private y:number
  private z:number
  private s:number
  constructor(k:Kit, x:number, y:number, z:number, s=1){
    this.k=k
    this.x=x
    this.y=y
    this.z=z
    this.s=s
  }
  box(x:number,y:number,z:number,w:number,h:number,d:number,c:number,rz=0,rx=0,ry=0){
    const s=this.s
    this.k.box(this.x+x*s,this.y+y*s,this.z+z*s,w*s,h*s,d*s,c,rz,rx,ry)
  }
  round(x:number,y:number,z:number,r:number,h:number,c:number,top=r,rz=0,rx=0){
    const s=this.s
    this.k.cyl(this.x+x*s,this.y+y*s,this.z+z*s,r*s,h*s,c,top*s,rz,rx)
  }
  // A narrow leaf or brace extending from its socket to the tip.
  blade(x:number,y:number,z:number,dx:number,dy:number,dz:number,w:number,t:number,c:number){
    this.box(x+dx/2,y+(dy-t)/2,z+dz/2,w,t,hypot(dx,dy,dz),c,0,-atan2(dy,hypot(dx,dz)),atan2(dx,dz))
  }
  bar(x:number,y:number,z:number,u:number,v:number,r:number,c:number){
    const h=hypot(u-x,v-y)
    this.round((x+u)/2,(y+v-h-.012)/2,z,r,h+.012,c,r,-atan2(u-x,v-y))
  }
  // Rotate the entire lobed element, including its exposed centre stud, onto a side socket.
  petals(x:number,y:number,z:number,r:number,c:number,center:number,n=5,tilt=.38,a=0){
    const ct=cos(tilt),st=sin(tilt),sa=sin(a),ca=cos(a)
    const rz=-Math.asin(sa*st),rx=atan2(ca*st,ct)
    const w=r*(n===3?.55:.46)
    for(let i=0;i<n;i++){
      const t=i*PI*2/n,dx=sin(t)*(r-w),dz=cos(t)*(r-w)
      this.round(x+ca*dx+sa*ct*dz,y-st*dz-r*.18,z-sa*dx+ca*ct*dz,w,r*.36,c,w,rz,rx)
    }
    this.round(x+sa*st*r*.18,y+(ct*.18-.24)*r,z+ca*st*r*.18,r*.39,r*.48,center,r*.39,rz,rx)
  }
  tuft(x:number,y:number,z:number,h:number,c:number){
    this.round(x,y,z,h*.13,h,c,h*.13*.25)
    for(const s of sides)this.blade(x,y+.04,z,s*h*.34,h*.74,h*.18,h*.17,h*.09,c)
  }
}

function canopy(p:Parts,berries:boolean){
  p.round(0,0,0,.34,.19,oak)
  p.round(0,.18,0,.18,.72,earth)
  p.round(0,.58,0,.68,.61,spruce)
  p.round(0,1.18,0,.67,.42,green,.67*.875)
  if(berries)for(const s of sides){
    p.bar(0,.26,0,.82*s,.8,.09,oak)
    p.petals(.82*s,.81,0,.357,leaf,red,3,.95,s*PI/2)
  }
  for(let row=0;row<2;row++){
    const count=row?5:7,dist=row?.54:.73
    for(let i=0;i<count;i++){
      const a=(i+.42*row)*2*PI/count,c=[green,leaf,spruce,lime][(i+row+1)%4]
      const fruit=berries && (row || i%3!==1)
      p.petals(dist*sin(a),.91+.46*row+.06*cos(a*3),dist*cos(a),.4,c,
        fruit ? (i===2 ? sun : red) : c,3,row?.77:1.32,a)
    }
  }
  p.petals(0,1.64,0,.45,lime,berries?red:leaf,3,0)
}

function fern(p:Parts,x:number,y:number,z:number,a:number,len:number,rise:number,c:number){
  const dx=sin(a)*len,dz=cos(a)*len
  p.blade(x,y,z,dx,rise,dz,.105,.067,c)
  for(let i=0;i<3;i++)for(const s of sides){
    const t=.2+.21*i,w=s*(.17-i*.032)
    p.blade(x+t*dx,y+t*rise,z+t*dz,dx*.24+cos(a)*w,rise*.24,dz*.24-sin(a)*w,.106,.058,c)
  }
}

export function bush(k:Kit,x:number,z:number,style:number,size=1,y=0):void {
  const p=new Parts(k,x,y,z,size)
  switch(style){
    case 1: { // Foliage varies in size, while the hedge keeps a full stud pitch.
      const width=size<1?2:3
      k.tile(x,y,z,width,1,earth,.18*size)
      k.box(x,y+.18*size,z,width-.035,1.05*size,.97,spruce)
      k.plate(x,y+1.23*size,z,width,1,green,.18*size)
      for(const s of sides){
        for(let i=-1;i<=1;i++)p.petals(i*.86,.79+(i===0?.13:-.11),s*.59,.419,
          i===0?leaf:green,i===1?lime:spruce,3,1.39,s>0?0:PI)
        p.petals(width*.5*s/size,.78,0,.4,leaf,green,3,1.38,s*PI/2)
      }
      break
    }
    case 2: {
      p.round(0,0,0,.35,.23,earth)
      p.round(0,.21,0,.26,.19,spruce)
      for(let i=0;i<7;i++){
        const high=i%2===1
        fern(p,0,.25,0,i*2*PI/7+.14,high?.76:1.07,high?.99:.28,[green,lime,spruce,moss][i%4])
      }
      break
    }
    case 4: {
      k.tile(x,y,z,1,1,clay,.42*size)
      p.box(0,.42,0,1.27,.13,1.27,rim)
      p.box(0,.55,0,1.05,.04,1.05,earth)
      p.round(0,.58,0,.2,.23,oak)
      for(let i=0;i<4;i++){
        const w=1.15-i*.23,h=.75+i*.46,c=i<2?spruce:green
        p.box(0,h,0,w,.46,w,c)
        for(let j=0;j<4;j++){
          const a=j*PI/2
          p.box(sin(a)*w*.5,h+.18-.24,cos(a)*w*.5,w*.82,.49,.18,c,0,-.29,a)
          if(i<3)p.petals(sin(a)*(w*.5+.092),h+.19,cos(a)*(w*.5+.092),.26-i*.03,
            j%2?green:leaf,c,3,1.25,a)
        }
      }
      p.round(0,2.59,0,.15,.12,green)
      break
    }
    case 5: {
      k.tile(x,y,z,2,2,green,.17*size)
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
        const c=[lime,green,leaf][(i+2*j+3)%3]
        p.petals(.65*i,.24+(i===j?.04:0),.65*j,.37,c,c,3,.24,i+j)
      }
      for(const s of sides)p.tuft(.64*s,.24,-.32*s,.66,spruce)
      break
    }
    default: canopy(p,style===3)
  }
}

function tulip(p:Parts,x:number,y:number,z:number,h:number,c:number){
  p.round(x,y,z,.051,h,green)
  for(const s of sides)p.blade(x,y+.05,z,s*.23,h*.61,s*.091,.132,.081,s<0?spruce:leaf)
  p.round(x,y+h-.04,z,.17,.244,c)
  for(let i=0;i<3;i++){
    const a=i*2*PI/3
    p.box(x+sin(a)*.126,y+h+.012,z+cos(a)*.126,.205,.32,.116,c,0,.23,a)
  }
}

function pot(p:Parts,x:number,z:number,y:number,r:number,c:number){
  p.round(x,y,z,r*.68,r,clay,r*.68*4/3)
  p.round(x,y+r,z,r,.32*r,rim)
  p.round(x,y+1.32*r,z,.78*r,.04,earth)
  const base=y+1.32*r
  for(let i=-1;i<=1;i++){
    const h=(i===0?1.67:1.12)*r,u=x+i*r*.78
    p.bar(x,base,z,u,base+h,.04,spruce)
    p.petals(u,base+h,z,r*.53,c,c===sun?amber:sun,5,.66,i*.41)
  }
}

function trellis(p:Parts){
  for(const s of sides){
    p.box(s,0,0,.79,.23,.79,oak)
    p.box(s,.22,0,.16,2.29,.18,earth)
    p.round(s,2.51,0,.069,.077,oak)
    for(let j=-1;j<=1;j++){
      const h=hypot(1,1)*(2-Math.abs(j))
      p.box(j*.5,1.39-h/2+s*j*.5,s*.047,.1,h,.094,oak,s*PI/4)
    }
  }
  p.box(0,2.37,0,2,.14,.19,oak)
  p.box(0,.26,0,2,.14,.19,oak)
  for(const s of sides)p.bar(s*.63,.31,.107,s*.46,2.39,.051,spruce)
  for(let i=0;i<6;i++){
    const x=i%2?.52:-.55,y=.48+Math.floor(i/2)*.78+(i%2)*.26
    p.petals(x,y,.145,.41,green,spruce,3,1.33,i%2?.27:-.27)
    p.petals(x,y,.26,.211,pink,rose,5,1.19,0)
  }
  for(let i=0;i<3;i++)p.petals(-.02,.83+i*.61,.115,.29,leaf,green,3,1.46)
}

export function flower(k:Kit,x:number,z:number,style:number|'waterLilies',size=1,y=0):void {
  const p=new Parts(k,x,y,z,size)
  switch(style){
    case 1: {
      k.tile(x,y,z,3,2,earth,.17*size)
      for(const s of sides){
        k.box(x,y+.16*size,z+s*.88,2.97,.155*size,.21,0xd8cfb4)
        k.box(x+s*1.376,y+.16*size,z,.214,.155*size,1.55,0xeae3d2)
      }
      for(let i=0;i<8;i++){
        const u=(i%4-1.5)*.61,v=i<4?-.33:.33,c=[sun,red,pink,amber,amber,lilac,sun,red][i]
        const h=(i<4?.97:.53)+.12*(i%3)
        if(i===2 || i===4 || i===7){
          p.round(u,.17,v,.052,h,green)
          p.petals(u,.31,v,.31,leaf,spruce,3,.21,i)
          p.petals(u,.17+h,v,.269,c,sun,5,.58)
        }else tulip(p,u,.17,v,h,c)
      }
      break
    }
    case 2: trellis(new Parts(k,x,y,z));break
    case 3: {
      k.tile(x,y,z,2,2,earth,.15*size)
      for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
        if(!i && !j)continue
        tulip(p,i*.631,.15,j*.612,1-j*.23+.13*cos(i*3+j),[red,amber,sun][(i+2*j+3)%3])
      }
      break
    }
    case 4: {
      k.tile(x,y,z,2,2,moss,.155*size)
      for(let i=-1;i<=1;i++)p.tuft(.36*i,.15,-.47,1.54-Math.abs(i)*.41,i?spruce:green)
      fern(p,.14,.17,-.43,1.13,.78,.74,leaf)
      for(let i=0;i<6;i++){
        const u=[-.77,-.31,.21,.72,-.61,.66][i],v=[.02,.26,.18,.05,.67,.62][i],h=.49+.19*cos(i*1.87)
        p.round(u,.15,v,.048,h,green)
        p.petals(u,.2,v,.246,leaf,spruce,3,.16,i)
        p.petals(u,h+.16,v,.226,[ivory,ivory,lilac,sky,ivory,pink][i],sun)
      }
      break
    }
    case 'waterLilies':
    case 5: {
      // The plaza already has water across its whole pool. Only the
      // standalone planter needs a separate plate above its slate bed.
      const planter=style==='waterLilies'
      if(planter){
        for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)
          k.water.tile(x+u,y,z+v,1,1,(u+v)%2?0x48cce5:0x32b9db,.37)
        k.water.gridStud(x,y+.36,z,0x48cce5)
      }
      const surface=planter ? .363/size : 0
      const offset=(planter ? 1 : .5)/size
      for(let i=0;i<4;i++){
        const u=i%2?offset:-offset,v=i<2?-offset:offset
        p.round(u,surface,v,planter ? .464/size : .464,.087,i===2?leaf:green)
        if(i===0){p.round(u,surface+.087,v,.138,.08,green);continue}
        p.round(u,surface+.087,v,.16,.186,sun)
        for(let j=0;j<5;j++){
          const a=j*2*PI/5
          p.box(u+sin(a)*.212,surface+.096,v+cos(a)*.212,.25,.33,.132,i===1?ivory:pink,0,.69,a)
        }
      }
      break
    }
    default: {
      const u=.5/size
      k.tile(x+.5,y,z-.5,1,1,oak,.53*size)
      for(const h of [.09,.39])k.box(x+.5,y+h*size,z-.5,.99,.115*size,.99,0xc98142)
      pot(p,u,-u,.53,.365,sun)
      pot(p,-u,-u,0,.405,red)
      pot(p,-u,u,0,.345,sky)
    }
  }
}

function column(p:Parts,top:number,pale=false){
  const body=pale?silver:iron,trim=pale?slate:steel
  p.box(0,0,0,.96,.22,.96,trim)
  p.round(0,.22,0,.42,.16,body)
  p.round(0,.38,0,.302,1.06,body,.302*.875)
  for(let i=0;i<4;i++){
    const a=i*PI/2
    p.box(.28*sin(a),.5,.28*cos(a),.116,.81,.067,trim,0,-.031,a)
  }
  p.round(0,1.44,0,.31,.14,trim)
  p.round(0,1.58,0,.163,top-1.58,body)
  for(const h of [1.58,top-.45,top-.3])p.round(0,h,0,.223,.105,trim)
}

function baskets(p:Parts){
  for(const s of sides){
    const x=s*1.24
    p.bar(0,4.29,0,.66*s,4.68,.093,iron)
    p.bar(.66*s,4.68,0,x,4.46,.093,iron)
    p.round(x,4.31,0,.134,.186,steel)
    for(const t of sides)p.bar(x,4.35,0,x+t*.43,3.45,.039,brass)
    p.round(x,2.93,0,.34,.42,clay,.34*4/3)
    p.round(x,3.35,0,.52,.126,rim)
    p.petals(x,3.51,0,.66,green,leaf,3,.14,s*.36)
    for(let j=-1;j<=1;j++)p.petals(x+.35*j,j?3.63:3.74,j?.17:-.071,.242,
      j===0?red:pink,j===0?sun:rose,5,.65,j*.64)
  }
}

export function lamp(k:Kit,lenses:Kit,lights:[number,number,number,number][],x:number,z:number,style:number=0,base=0,direction:-1|1=1):void {
  const p=new Parts(k,x,base,z),glass=new Parts(lenses,x,base,z)
  const glow=(dx:number,y:number,r=2.05)=>lights.push([x+dx,base+y,z,r])
  const warm=0xffdb69
  switch(style){
    case 1: { // Twin swan necks
      column(p,5.09)
      p.box(0,4.88,0,.46,.38,.46,iron)
      p.round(0,5.26,0,.155,.093,steel)
      for(const s of sides){
        const u=1.19*s
        p.bar(.14*s,5.01,0,.63*s,5.58,.096,iron)
        p.bar(.63*s,5.58,0,1.01*s,5.58,.096,iron)
        p.bar(1.01*s,5.58,0,u,5.33,.096,iron)
        p.round(u,5.02,0,.099,.34,iron)
        p.round(u,4.95,0,.498,.277,iron,.498*.25)
        p.round(u,4.86,0,.533,.11,steel)
        glass.round(u,4.14,0,.327,.72,warm)
        p.round(u,4.055,0,.326,.085,brass)
        glow(u,4.5,1.72)
      }
      break
    }
    case 2: { // Milk-glass globe, mirrored tapered halves
      column(p,4.44,true)
      p.round(0,4.31,0,.27,.14,slate)
      p.round(0,4.45,0,.39,.153,silver)
      const r=.624
      glass.round(0,4.603,0,r*.875,.296,ivory,r*.875*.5,PI)
      glass.round(0,4.899,0,r,.29,ivory,r*.875,PI)
      glass.round(0,5.189,0,r,.29,ivory,r*.875)
      glass.round(0,5.479,0,r*.875,.296,ivory,r*.875*.5)
      glow(0,5.189,2.41)
      break
    }
    case 3: {
      p.box(0,0,0,.93,.212,.93,slate)
      p.box(0,.212,0,.52,1.26,.52,silver)
      for(const h of [.56,1.04])p.round(0,h,.278,.093,.075,slate,.093,0,PI/2)
      p.round(0,1.472,0,.139,3.68,silver)
      p.round(0,4.79,0,.209,.555,slate)
      const tilt=.14*direction,lensX=1.611*direction
      p.bar(0,5.23,0,1.16*direction,5.5,.134,silver)
      p.round(0,5.17,0,.148,.434,silver,.148,0,PI/2)
      p.box(1.59*direction,5.4,0,1.43,.246,.662,slate,tilt)
      p.box(1.571*direction,5.619,0,1.267,.097,.598,silver,tilt)
      glass.box(lensX,5.255,0,1.245,.15,.549,ivory,tilt)
      glow(lensX,5.33,1.96)
      break
    }
    case 4: {
      const armX=1.41*direction
      p.box(0,0,0,.865,.61,.865,earth)
      p.box(0,.61,0,.527,4.88,.527,oak)
      for(const h of [.67,1.98,3.68,4.79])p.box(0,h,0,.57,.157,.57,0xd59a56)
      p.box(0,5.36,0,.616,.271,.616,earth)
      p.box(.826*direction,4.94,0,1.94,.218,.238,oak)
      p.bar(.17*direction,3.84,0,1.15*direction,5.04,.089,earth)
      p.round(armX,4.88,0,.158,.229,iron)
      p.bar(armX,4.9,0,armX,4.52,.073,steel)
      for(const s of sides)p.bar(armX,4.62,0,armX+s*.247,4.31,.057,iron)
      p.round(armX,4.25,0,.337,.168,steel,.337*.5)
      p.round(armX,4.154,0,.43,.112,iron)
      glass.round(armX,3.36,0,.3,.794,warm)
      for(const s of sides)for(const t of sides)p.round(armX+.25*s,3.36,.25*t,.052,.794,iron)
      p.round(armX,3.22,0,.417,.14,iron)
      glow(armX,3.76)
      break
    }
    case 5: {
      column(p,4.49)
      baskets(p)
      p.round(0,4.44,0,.356,.181,iron)
      glass.round(0,4.621,0,.368,.76,warm)
      p.round(0,5.381,0,.535,.098,steel)
      p.round(0,5.479,0,.497,.218,iron,.497*.25)
      p.round(0,5.697,0,.12,.126,steel)
      glow(0,5)
      break
    }
    default: {
      column(p,5.17)
      p.box(0,4.96,0,.46,.488,.46,iron)
      p.round(0,5.448,0,.236,.113,brass)
      p.round(0,5.561,0,.161,.205,iron,.161*.875)
      p.bar(.12,5.22,0,1.49,5.22,.084,iron)
      p.bar(.17,4.71,0,.72,5.22,.081,iron)
      p.round(.795,4.922,0,.155,.15,steel,.155,0,PI/2)
      p.round(1.412,4.87,0,.082,.52,iron)
      p.box(1.412,4.75,0,.556,.168,.556,steel)
      p.box(1.412,4.614,0,.985,.136,.985,iron)
      glass.box(1.412,3.747,0,.604,.867,.604,warm)
      for(const s of sides)for(const t of sides)
        p.box(1.412+.333*s,3.741,.333*t,.081,.881,.081,iron,-s*.106,t*.106)
      p.box(1.412,3.631,0,.689,.116,.689,iron)
      p.round(1.412,3.53,0,.161,.101,brass)
      glow(1.412,4.18)
    }
  }
}
