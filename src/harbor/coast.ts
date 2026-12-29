import * as T from 'three'
import { brickPlastic,Kit,release,studLighting,studTint } from './bricks'
import { daylightHighlights } from './sun-response'
import { boardOffset,boardWidth,grassBounds,plotColumns,plotRows,plotWidth,vergeWidth } from './plot-grid'
import { roadPlan,townStreets } from './production-roads'
import { apron,type Apron,type ParkingLot } from './parking-apron'
import { walkerRadius } from './inspection-traffic'
import { roadStudMask } from './road-studs.ts'
import { forestTunnels,tunnelSites } from './forest-tunnels'
import { hillBricks } from './forest-hills'
import { tunnelLength } from './traffic-network'
import { sections } from '../game/harbor-land.ts'
import { isShopKind } from '../game/shop-catalog.ts'
import { forest } from './forest'
import { bush,flower } from './gardens'
import { buildNorthParks } from './north-parks'

const grass=0x93ca50

function roadStudUniforms(){
  const {left,top,width,height,data}=roadStudMask()
  const texture=new T.DataTexture(data,width,height,T.RedFormat)
  texture.unpackAlignment=1
  texture.minFilter=texture.magFilter=T.NearestFilter
  texture.generateMipmaps=false
  texture.needsUpdate=true
  return {
    roadStudMap:{value:texture},
    roadStudUV:{value:new T.Vector4(.5-left,.5-top,1/width,1/height)}
  }
}
let studUniforms:ReturnType<typeof roadStudUniforms>|undefined

// Use the same lit, world-aligned stud pattern at every zoom. Its edge
// filter follows pixel size continuously without changing the surface.
const patterned=brickPlastic()
patterned.onBeforeCompile=s=>{
  daylightHighlights(s)
  Object.assign(s.uniforms,studUniforms??=roadStudUniforms())
  const varyings='varying vec2 grid; varying float facing; varying float pavingHeight;\n'
  s.vertexShader=varyings+s.vertexShader.replace('#include <project_vertex>',`
    vec3 pavingPosition=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    grid=pavingPosition.xz;
    pavingHeight=pavingPosition.y;
    facing=normal.y*step(.9,min(instanceMatrix[0].x,instanceMatrix[2].z));
    #include <project_vertex>`)
  s.fragmentShader=varyings+'uniform sampler2D roadStudMap; uniform vec4 roadStudUV;\n'+s.fragmentShader
    .replace('#include <lights_pars_begin>',studLighting).replace('#include <color_fragment>',`
    #include <color_fragment>
    if(facing>.9){
      float aa=min(.2,.44*length(fwidth(grid)));
      vec2 tilt=.19*vec2(viewMatrix[0].z,viewMatrix[2].z)/max(.2,viewMatrix[1].z);
      vec2 shifted=grid+.5*tilt;
      // Roads and stripes sit above ground but below the tunnel hills.
      bool showStud=pavingHeight>=.1;
      if(pavingHeight<.01){
        // Keep the baseplate smooth through road joints. At oblique angles
        // also suppress studs and shadows projected from a road onto grass.
        vec2 cell=floor(grid);
        vec2 source=floor(shifted);
        showStud=texture2D(roadStudMap,(cell+roadStudUV.xy)*roadStudUV.zw).r<.5;
        if(showStud&&any(notEqual(source,cell))){
          showStud=texture2D(roadStudMap,(source+roadStudUV.xy)*roadStudUV.zw).r<.5;
        }
      }
      if(showStud){
        vec2 q=fract(shifted)-.5-.5*tilt;
        vec2 top=q+tilt;
        float radius=length(top);
        vec3 lightXZ=studSun();
        // Settle the short cast shadow into a faint centred contact ring.
        float studDistance=length(q+.117*lightXZ.xy*lightXZ.z);
        float shade=mix(.36,1.,lightXZ.z)*(1.-smoothstep(.30-aa,.38+aa,studDistance));
        float edge=1.-smoothstep(.275-aa,.315+aa,radius);
        float side=1.-smoothstep(.3-aa,.314+aa,length(q+.48*tilt));
        ${studTint}
      }
    }`)
}
export function paving(k:Kit,castShadow=false) {
  const group=k.build(castShadow)
  for(const mesh of group.children as T.InstancedMesh[])mesh.material=patterned
  return group
}
function pads(x:number,z:number,strip:boolean) {
  const k=new Kit()
  // One unbroken baseplate per street block, including the space between
  // plots. The world-space stud shader still lines up with placed bricks.
  const {left,right,top,bottom}=grassBounds(strip)
  k.flat((left+right)/2,-.14,(top+bottom)/2,right-left,.14,bottom-top,grass)
  const group=paving(k)
  group.position.set(x,0,z)
  return group
}

type StreetLight=(k:Kit,x:number,z:number,type:number,direction?:-1|1)=>void

// Standalone callers can build the same geometry synchronously. The game
// consumes these steps inside the shared startup budget.
function finish<T>(steps:Generator<void,T,void>){
  let step=steps.next()
  while(!step.done)step=steps.next()
  return step.value
}

export function productionStreetlights(lamp:StreetLight){
  return finish(buildStreetlights(lamp))
}

function* buildStreetlights(lamp:StreetLight){
  const streetlights=new Kit()
  for(const {x,z,strip} of sections){
    const {left,right,top,bottom}=grassBounds(!!strip)
    // Seat the posts on the corner studs and reach out over the side roads.
    lamp(streetlights,x+left+.5,z+bottom-.5,3,-1)
    if(!strip)lamp(streetlights,x+right-.5,z+top+.5,3,1)
    yield
  }
  return streetlights
}

export function coast(lamp:StreetLight) {
  return finish(buildCoast(lamp))
}

export function* buildCoast(lamp:StreetLight) {
  const root=new T.Group(),woods=forest(),roads=roadPlan()
  yield
  root.add(woods.root,forestTunnels())
  yield
  const foundation=new Kit()
  foundation.flat(0,-2.7,-461,1700,2.56,982,0x70aa40)
  const sward=foundation.build(false)
  root.add(sward)
  // The seawall gives way to a low, irregular rocky coast beneath the trees.
  for(const s of [-1,1]){
    const shelf=new Kit()
    for(let i=0;i<76;i++){
      const x=s*(50+4*i)
      if(Math.abs(x)>168)shelf.flat(x,-.14,28,4,.16,4,0xe8cfaa)
      shelf.box(x,-1.84,29.9,3.96,1.88,.92,i%2?0xb1b7bc:0xa0aab1)
      if(i<30)shelf.fence(x,.04,29.5,1,false,0xbf793b)
      else for(let j=0;j<2;j++){
        const v=(i*13+j*5)%7
        shelf.box(x+j*2-1,-1.82,30+v*.29,2.16,1.66+.21*(v%3),2.03+v*.3,
          [0x82959d,0xb5b89f,0x71868b,0xa1aab0][v%4],0,0,v*.1)
        if(v>3)shelf.flat(x+j*2-1,-1.46,32+v*.34,2.01,.19,.52,0x9aeef3)
      }
    }
    root.add(shelf.build())
    yield
  }
  // A tree walk separates public streets from the first working blocks.
  const promenade=new Kit()
  const lawn=new Kit()
  // The east-west lane centred at -66 already covers the first two rows.
  lawn.flat(0,-.14,-57,96,.14,14,0x8bc451)
  // Flat commercial expansion lot between the -66 and -106 east-west roads.
  // The rear yards (-104..-86) of all four halls host the north gardens.
  lawn.flat(0,-.14,-95,52,.14,18,0x8bc451)
  lawn.flat(-37,-.14,-95,22,.14,18,0x8bc451)
  lawn.flat(37,-.14,-95,22,.14,18,0x8bc451)
  // Grass bed under the three streets between the halls.
  for(const x of townStreets)lawn.flat(x,-.14,-77,4,.14,18,0x8bc451)
  // Compact stone forecourts and walkways for the commerce, entertainment,
  // house and construction halls at z=-76, from west to east.
  const commercePearl=[0xe2d7c6,0xeadfcc,0xe6d9c2,0xede2ce]
  for(const [hallX,xStart,xEnd] of [[-36,-47,-26],[-12,-21,-2],[12,3,22],[36,27,48]]){
    for(let z=-85;z<-68;z+=2)for(let x=xStart;x<xEnd;x+=2){
      const dx=Math.abs(x-hallX)
      const forecourt=z>=-72&&dx<8
      const walkway=dx<2&&z>=-76
      const i=Math.abs(Math.floor(x*4.71+z*8.54+x*z*.36))%4
      const color=(forecourt||walkway)?commercePearl[i]:0x8bc451
      lawn.flat(x,-.14,z,1.974,.14,1.974,color)
    }
  }
  // Flanking lamps, flower beds, rear fence and trees stay clear of the inspector paths and -66 road.
  lamp(promenade,-42.5,-71.5,2)
  lamp(promenade,-29.5,-71.5,2)
  flower(promenade,-44.5,-76,1,.92)
  flower(promenade,-29,-76,4,.9)
  promenade.fence(-36,0,-85.5,5,false,0xfff3d9)
  woods.plant(-45.5,-80.5,1,.92,11)
  woods.plant(-29.5,-80.5,4,.9,13)
  lamp(promenade,29.5,-71.5,2)
  lamp(promenade,42.5,-71.5,2)
  flower(promenade,44.5,-76,1,.92)
  flower(promenade,29,-76,4,.9)
  promenade.fence(36,0,-85.5,5,false,0xfff3d9)
  woods.plant(45.5,-80.5,1,.92,17)
  woods.plant(29.5,-80.5,4,.9,19)
  // The two inner lots end at the inspectors' verge (21.625). Keep their
  // furniture within 20.2, and plant one tree each so the gardens stay in view.
  for(const s of [-1,1]){
    lamp(promenade,18.5*s,-71.5,2)
    lamp(promenade,5.5*s,-71.5,2)
    flower(promenade,19*s,-76,3,.9)
    flower(promenade,5*s,-76,4,.9)
    bush(promenade,4.5*s,-80.5,4,.9)
    woods.plant(18.5*s,-81.5,s<0?0:4,.86,s<0?23:29)
  }
  promenade.fence(-12,0,-85.5,5,false,0xfff3d9)
  // The house office's rear door opens through a gate onto the garden path.
  for(const x of [7.5,16.5])promenade.fence(x,0,-85.5,2,false,0xfff3d9)
  for(const s of [-1,1]){
    for(let i=0;i<8;i++){
      const x=s*(4.5+Math.round(i*5.6))
      if(Math.abs(Math.abs(x)-24)<3)continue
      woods.plant(x,-61.5,[1,4,0,2][i%4],.9+(i%3)*.1,i+5*s)
      if(i>0)woods.plant(x,-53.5,[7,0,4,1][i%4],.85+(i%2)*.18,i)
      if(i%2===1)bush(promenade,x,-57.5,i%3,1.13)
    }
    for(const x of [s*35.5,s*12.5])promenade.fence(x,0,-63.5,4,false,0xfff3d9)
    flower(promenade,s*4.5,-54,1,.94)
    lamp(promenade,s*19.5,-56.5,1)
    // Extend the six-stud planted verge alongside the commercial expansion lot.
    // Posts sit on stud centres from -102.5 to -69.5, clear of -106 and -66 roads.
    promenade.fence(49.5*s,0,-86,11,true)
    for(let z=-102;z<-68;z+=4){
      lawn.flat(51*s,-.14,z,5.98,.14,3.98,0x8fc94d)
      if((z+2)%12===0)bush(promenade,52*s,z+.5,1,.82)
      else if((z+2)%12===-4)flower(promenade,52*s,z,4,.77)
    }
    // A six-stud planted verge keeps production outside the town.
    // One continuous run between the original end posts at -61.5 and -34.5.
    promenade.fence(49.5*s,0,-48,9,true)
    for(let z=-64;z<30;z+=4){
      const crossing=[-30,-12,-10,10,28].some(t=>Math.abs(z-t)<=2)
      const inset=z===-64?1:0
      lawn.flat(51*s,-.14,z+inset,5.98,.14,3.98-2*inset,0x8fc94d)
      if(!crossing){
        if(z>-36)promenade.fence(49.5*s,0,z,1,true)
        if(z===-52)continue // Leave the reclaimed grass unplanted.
        if(z%12===0)bush(promenade,52*s,z+.5,1,.82)
        else if(z%12===-4||z%12===8)flower(promenade,52*s,z+inset,4,.77)
      }
    }
    yield
  }
  roads.draw(lawn,roads.links)
  root.add(paving(lawn),promenade.build())
  yield
  root.add(buildNorthParks(woods.plant,lamp))
  yield
  // Cull each forest road independently of the central promenade.
  for(const tiles of roads.approaches){
    const street=new Kit()
    roads.draw(street,tiles)
    root.add(paving(street))
    yield
  }
  const lights=yield* buildStreetlights(lamp)
  root.add(lights.chunks(56))
  yield
  const outerColumn=(plotColumns-1)*plotWidth/2
  type Driveways=Map<string,Apron & {halfSpan:number}>
  let entries=new Map<number,Driveways>()
  function createBlock(x:number,z:number,i:number){
    const k=new Kit(),street=new Kit()
    const strip=!!sections[i].strip
    const group=pads(x,z,strip)
    const driveways=entries.get(i)
    if(!strip){
      const {left,right}=grassBounds(strip)
      const verge=x+right-vergeWidth/2
      function blocked(direction:number,v:number,radius:number){
        if(driveways)for(const entry of driveways.values()){
          if((entry.x-x-boardOffset)*direction!==outerColumn)continue
          // At a north/south corner the outer door joins either end of the
          // side aisle. Only its furniture moves; the curb stays continuous.
          if(Math.abs(entry.z-v)<entry.halfSpan+radius)return true
        }
        return false
      }
      for(let j=-1;j<=1;j++){
        const v=z+j*11+boardOffset
        if(blocked(1,v,1.5))continue
        k.tile(verge,0,v,2,3,0xad7652,.28)
        k.box(verge,.27,v,1.92,.52,2.94,0x328649)
        for(let u=-1;u<=1;u++){
          const column=verge+(u===0?.5:-.5)
          k.cyl(column,.79,v+u,.34,.21,0x65ad3a)
          k.cyl(column,1,v+u,.213,.19,[0xffad33,0xfff6ec,0xff6347][u+1])
        }
      }
      // A three-bay fence spans nine studs. Integer centres put its four
      // posts on stud centres, mirrored about the middle of the planting.
      for(const side of [-1,1]){
        // Keep each uninterrupted run of bays on its original posts.
        const post=(j:number)=>z+boardOffset+side*(2+j*3)
        let start=0
        for(let j=0;j<=4;j++){
          if(j<4&&!blocked(-1,post(j),.235))continue
          if(j-start>1)k.fence(x+left+.5,0,(post(start)+post(j-1))/2,j-start-1,true)
          start=j+1
        }
      }
    }
    roads.draw(street,roads.blocks[i])
    const path=paving(street)
    // Group each block around the same local origin as its pad. This also
    // lets Three discard its furniture outside the light's shadow camera.
    const fixtures=k.build()
    fixtures.position.set(-x,0,-z)
    path.position.set(-x,0,-z)
    group.add(fixtures,path)
    return group
  }
  // A portal slope fits within the same view margin as a street block.
  // Only build its plates when the view approaches that tunnel.
  // Built blocks stay for the session and are only hidden out of view. Each
  // holds at most about a thousand instances of 76 bytes (matrix and colour),
  // so all of them together need only a few megabytes.
  const chunk=(x:number,z:number,build:()=>T.Group)=>({x,z,build,block:null as T.Group|null})
  const chunks=sections.map(({x,z},i)=>chunk(x,z,()=>createBlock(x,z,i)))
  for(const site of tunnelSites){
    const {x,z,dx,dz}=site
    chunks.push(chunk(x+dx*tunnelLength/2,z+dz*tunnelLength/2,()=>paving(hillBricks(site),true)))
  }
  function parking(lots:readonly (ParkingLot & {kind?:string})[]){
    // Only the two outer columns of full blocks have street furniture.
    const next=new Map<number,Driveways>()
    for(const lot of lots){
      const i=sections.findIndex(({x,z,strip})=>
        !strip&&Math.abs(x-lot.x)===outerColumn&&Math.abs(z-lot.z)<=(plotRows(false)-1)*plotWidth/2)
      if(i<0)continue
      if(!next.has(i))next.set(i,new Map())
      const entry=apron(lot)
      // A tavern, tent or roadside shop guest crosses the outer verge as far as
      // the seams on both sides. Leave space for the walker when turning onto them.
      const halfSpan=(lot.kind==='tavern'||lot.kind==='tent'||isShopKind(lot.kind??''))&&entry.dx ? plotWidth/2+walkerRadius
        : (entry.dx ? boardWidth : plotWidth)/2
      next.get(i)!.set(lot.x+','+lot.z+','+lot.turn+','+halfSpan,{...entry,halfSpan})
    }
    // The scene supplies the complete layout before view(). Invalidate only
    // changed blocks, leaving their reconstruction to normal visibility culling.
    for(const i of new Set([...entries.keys(),...next.keys()])){
      const prev=entries.get(i),after=next.get(i)
      if(prev&&after&&prev.size===after.size&&[...prev.keys()].every(id=>after.has(id)))continue
      const d=chunks[i]
      if(d.block){release(d.block);d.block=null}
    }
    entries=next
  }
  let viewX=0,viewZ=0
  // Build the missing block nearest the last view, then one tree model per
  // call. A block stays hidden until update() brings it into view, so the
  // picture never depends on how far this has run. Returns false when done.
  function prewarm():boolean{
    let nearest:typeof chunks[number]|undefined,best=Infinity
    for(const d of chunks){
      if(d.block)continue
      const distance=Math.hypot(d.x-viewX,d.z-viewZ)
      if(distance<best){nearest=d;best=distance}
    }
    if(!nearest)return woods.prewarm()
    const block=nearest.build()
    block.visible=false
    nearest.block=block
    root.add(block)
    return true
  }
  return {root,plant:woods.plant,parking,prewarm,update(cx:number,cz:number,radius:number,scale:number,a:number,w:number,h:number,elev:number){
    const cs=Math.cos(a),sn=Math.sin(a),up=Math.sin(elev)
    viewX=cx;viewZ=cz
    for(const d of chunks){
      const dx=d.x-cx,dz=d.z-cz
      const on=Math.abs(dx*cs-dz*sn)<w/2+44&&Math.abs((dx*sn+dz*cs)*up)<h/2+32
      if(on){
        if(!d.block){
          d.block=d.build()
          root.add(d.block)
        }
        d.block.visible=true
      }else if(d.block)d.block.visible=false
    }
    return woods.update(cx,cz,radius,scale,a,w,h,elev)
  }}
}
