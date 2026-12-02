// Ink Studio surface materials and solid primitives for the estate sprites.
import { pixelMaterial } from './estate-pixel-materials.mjs';

const materials = {
  grass: 0x819346, path: 0xbb955a, wood: 0xa26b3c, darkwood: 0x65412d,
  cream: 0xe3c18b, stone: 0x999180, roof: 0xba6940, blue: 0x4d7c88,
  teal: 0x608c80, slate: 0x637278, plum: 0x856f87, white: 0xece0c4,
  gold: 0xd3a246, brick: 0x9e5c48, iron: 0x7c7a70, green: 0x6c8870,
  water: 0x69a2a0, deepwater: 0x397e8b, window: 0x536c72, dark: 0x49362e, rust: 0xa96442,
};

const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const mul = (v,n) => v.map(a=>a*n);
const length = v => Math.hypot(...v);
const unit = v => mul(v,1/length(v));
const cross = ([a,b,c],[d,e,f]) => [b*f-c*e,c*d-a*f,a*e-b*d];
const dot = (a,b) => a.reduce((total,v,i)=>total+v*b[i],0);
const light = unit([-.56,.82,.47]);
const tint = (rgb,brightness,warm=0) => {
  const channel=(shift,temperature)=>Math.min(255,Math.max(0,Math.round(((rgb>>shift)&255)*brightness+warm*temperature)));
  return (channel(16,1)<<16)|(channel(8,.41)<<8)|channel(0,-1);
};
function color(material) {
  if(typeof material==='number')return material;
  if(!Object.hasOwn(materials,material))throw new Error('Unknown estate material '+material);
  return materials[material];
}
function hash(x,y) {
  let n=Math.imul(x+731,0x45d9f3b)^Math.imul(y+131,0x119de1f3);
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  return ((n^(n>>>16))>>>0)/4294967296;
}

const chartDensity=26;
const chartSize = span => Math.max(2, Math.round(span * chartDensity));
const salt = position => Math.floor(hash(Math.round(position[0] * 37 + position[1] * 41),
  Math.round(position[2] * 43)) * 0x7fffffff);

const doorLeafDepth = .065;

export function estateDoorPivot({x,y,z,width,hinge=-1}){
  return [x+hinge*width*.5,y,z+doorLeafDepth];
}

export function estateTurnPoint(point, angle, pivot) {
  const [x, y, z] = sub(point, pivot);
  const cosine = Math.cos(angle), sine = Math.sin(angle);
  return add(pivot, [cosine*x+sine*z, y, cosine*z-sine*x]);
}

const timber = new Set([
  'wood', 'darkwood', 0x976039, 0x70462f, 0xa4713d, 0x996136, 0xc59154, 0x503624,
  0x85522f, 0x9a562f, 0x623a29, 0x8e3c34, 0xb8503f,
]);
const stucco = new Set(['cream', 'white', 0xddbf8b, 0xf4e1b8]);
const masonry = new Set(['stone', 'brick', 0xb59b80, 0xa58d69, 0xc2aa8e, 0xc5ad92]);
const water = new Set(['water', 'deepwater', 0x258da1]);

function buildingPaint(material) {
  if(timber.has(material))return 'board';
  if(masonry.has(material))return 'stone';
  if(stucco.has(material))return 'plaster';
  if(material==='window')return 'glass';
  return undefined;
}

function naturalPaint(material,rx,ry,rz) {
  if(water.has(material))return 'water';
  if(Math.max(rx,ry,rz)<.25)return undefined;
  if(material==='stone')return 'boulder';
  if(material==='slate')return 'slate';
  if(material==='green'||material==='grass')return 'leaf';
  if(typeof material!=='number')return undefined;
  const r=material>>16,g=(material>>8)&255,b=material&255;
  if(g>r*1.13&&g>b*1.25)return 'leaf';
  if(r>190&&b>128&&b>g*.95&&r>g*1.11)return 'bloom';
  return undefined;
}

export function estateModel({makeBuilder,SpriteSurface},model,options={}) {
  const {albedo=false,shadowGeometry,atlasSize=[1024,4096],motionShadow=false}=options;
  const builder=makeBuilder(97,[0x162029,0x705737,0xb7a485]);
  const atlas=SpriteSurface.make(...atlasSize);
  const solids=new Map();
  const occluders=shadowGeometry?.occluders;
  let placement;
  function turn(angle,pivot,draw) {
    const previous=placement;
    const cosine=Math.cos(angle),sine=Math.sin(angle);
    const rotate=([x,y,z])=>[cosine*x+sine*z,y,cosine*z-sine*x];
    placement={
      vector: vector=>previous ? previous.vector(rotate(vector)) : rotate(vector),
      point: point=>{
        const rotated=add(pivot,rotate(sub(point,pivot)));
        return previous ? previous.point(rotated) : rotated;
      },
    };
    try {
      draw();
    } finally {
      placement=previous;
    }
  }
  function shadowTriangles(triangles) {
    return placement ? triangles.map(triangle=>triangle.map(placement.point)) : triangles;
  }
  function swatch(rgb) {
    if(!solids.has(rgb))solids.set(rgb,atlas.reserve(1,1,()=>rgb));
    return solids.get(rgb);
  }
  function quadTriangles(origin,right,up) {
    const rightEnd=add(origin,right),top=add(origin,up),opposite=add(rightEnd,up);
    return [[top,opposite,origin],[origin,opposite,rightEnd]];
  }
  function face(origin,right,up,w,h,source,collect=occluders,normal) {
    if(placement){
      origin=placement.point(origin);
      right=placement.vector(right);
      up=placement.vector(up);
    }
    let opaque=true;
    if (typeof source!=='function') {
      atlas.faceRegion(origin,right,up,swatch(color(source)));
    } else {
      const paintPixel=(x,y)=>{
        const pixel=source(x,y);
        if(pixel==null){
          opaque=false;
          return null;
        }
        return color(pixel);
      };
      if(normal)atlas.faceRegion(origin,right,up,atlas.reserve(w,h,paintPixel,{normal}));
      else atlas.face(origin,right,up,w,h,paintPixel);
    }
    if(collect&&opaque)collect.push(quadTriangles(origin,right,up));
  }
  function meshTriangle(a,b,c,region,uvs=[0,0,1,0,0,1]) {
    if(placement)[a,b,c]=[a,b,c].map(placement.point);
    atlas.meshRegion({points:[...a,...b,...c],uvs,triangles:[0,1,2]},region);
  }
  function triangle(a,b,c,material,collect=occluders) {
    meshTriangle(a,b,c,swatch(color(material)));
    if(collect)collect.push(shadowTriangles([[a,b,c]]));
  }
  function rectangular(center,axes,dimensions,material,castsShadow,beamGrain=false,visible=true,sideOpening) {
    if(dimensions.some(n=>!Number.isFinite(n)||n<=0))throw new Error('A solid needs positive dimensions');
    const sides=axes.map((axis,i)=>mul(axis,dimensions[i]));
    const proxy=occluders&&castsShadow?[]:null;
    const paint=buildingPaint(material),seed=salt(center);
    for(let k=0;k<3;k++)for(const sign of [-1,1]){
      const normal=mul(axes[k],sign),j=(k+1)%3,l=(k+2)%3;
      const a=sides[j],b=sides[l];
      const p=add(add(add(center,mul(sides[k],sign*.5)),mul(a,-.5)),mul(b,-.5));
      if(proxy)proxy.push(...quadTriangles(p,a,b));
      if(!visible)continue;
      const top=normal[1]>.7;
      const shade=.70+.34*Math.max(0,dot(light,normal))+.07*top;
      const base=albedo?color(material):tint(color(material),shade,top?3:-2);
      if(!paint||Math.min(dimensions[j],dimensions[l])<.095){
        face(p,a,b,1,1,base,null);
        continue;
      }
      const w=chartSize(dimensions[j]),h=chartSize(dimensions[l]);
      const slender=Math.min(w,h)<9;
      const vertical=beamGrain?l===1:slender?h>w:Math.abs(axes[l][1])>.7;
      const {ink,normal:relief}=pixelMaterial(paint,base,w,h,{
        seed,vertical,single:beamGrain||slender,stoneBlock:w<16&&h<12,brick:material==='brick',
      });
      let paintPixel=ink;
      if(sideOpening&&k===0&&sign===1){
        const {bottom,top,minZ,maxZ}=sideOpening;
        paintPixel=(u,v)=>{
          const y=p[1]+a[1]*(u+.5)/w;
          const z=p[2]+b[2]*(1-(v+.5)/h);
          return y>=bottom&&y<top&&z>=minZ&&z<maxZ ? null : ink(u,v);
        };
      }
      face(p,a,b,w,h,paintPixel,null,albedo?relief:undefined);
    }
    if(proxy)occluders.push(shadowTriangles(proxy));
  }
  function box(x,y,z,w,h,d,material,sideOpening){
    if(sideOpening?.depth!==undefined){
      const {bottom,top,minZ,maxZ,depth}=sideOpening;
      const minX=x-w/2,maxX=x+w/2,back=maxX-depth;
      const lowZ=z-d/2,highZ=z+d/2;
      const section=(fromX,toX,fromY,toY,fromZ,toZ)=>
        box((fromX+toX)/2,fromY,(fromZ+toZ)/2,toX-fromX,toY-fromY,toZ-fromZ,material);
      section(minX,back,y,y+h,lowZ,highZ);
      section(back,maxX,y,bottom,lowZ,highZ);
      section(back,maxX,top,y+h,lowZ,highZ);
      section(back,maxX,bottom,top,lowZ,minZ);
      section(back,maxX,bottom,top,maxZ,highZ);
      return;
    }
    const [,middle,longest]=[w,h,d].sort((a,b)=>a-b);
    const castsShadow=motionShadow ? middle>=.08&&longest>=.16
      : middle>=.18&&longest>=.42&&y+h>=.22&&(h>=.14||y>=.3);
    rectangular([x,y+h*.5,z],[[1,0,0],[0,1,0],[0,0,1]],[w,h,d],material,castsShadow,false,true,sideOpening);
  }
  function beam(a,b,width,material,visible=true){
    if(!visible&&!occluders)return;
    const diff=add(b,mul(a,-1));
    const span=length(diff);
    if(span<.0001)return;
    const along=unit(diff),right=unit(cross(along,Math.abs(along[1])>.86?[0,0,1]:[0,1,0]));
    const castsShadow=motionShadow ? width>=.075&&span>=.18 : width>=.15&&span>=.55&&Math.max(a[1],b[1])>=.3;
    rectangular(add(a,mul(diff,.5)),[right,along,cross(right,along)],[width,span,width],material,castsShadow,true,visible);
  }
  function roofPanel(origin,right,up,material,brightness){
    const w=chartSize(length(right)),h=chartSize(length(up));
    const base=albedo?color(material):tint(color(material),brightness,4);
    const {ink,normal}=pixelMaterial('roof',base,w,h,{seed:salt(origin)});
    face(origin,right,up,w,h,ink,occluders,albedo?normal:undefined);
  }
  function gableWall(a,b,c,wall,shade){
    const paint=buildingPaint(wall);
    const base=albedo?color(wall):tint(color(wall),shade);
    if(!paint){
      triangle(a,b,c,base);
      return;
    }
    const w=chartSize(length(add(c,mul(a,-1)))),h=chartSize(b[1]-a[1]);
    const {ink,normal}=pixelMaterial(paint,base,w,h,{seed:salt(a),vertical:true});
    const region=atlas.reserve(w,h,ink,albedo?{normal}:undefined);
    meshTriangle(a,b,c,region,[0,1,.5,0,1,1]);
    if(occluders)occluders.push(shadowTriangles([[a,b,c]]));
  }
  function gable(x,y,z,w,d,h,roof,wall='cream'){
    for(const side of [-1,1]){
      const edge=z+side*d*.5;
      roofPanel([x-w*.5,y,edge],[w,0,0],[0,h,z-edge],roof,side>0?1:.80);
      beam([x-w*.5,y-.045,edge],[x+w*.5,y-.045,edge],.12,'darkwood');
    }
    for(const side of [-1,1]){
      const gx=x+side*(w*.5-.14);
      gableWall([gx,y,z-d*.5],[gx,y+h,z],[gx,y,z+d*.5],wall,side<0?.91:.77);
      for(const end of [-1,1])beam([x+side*w*.5,y,z+end*d*.5],[x+side*w*.5,y+h,z],.071,'darkwood');
    }
    beam([x-w*.51,y+h+.022,z],[x+w*.51,y+h+.022,z],.114,roof);
  }
  function gableCross(x,y,z,w,d,h,roof,wall='cream'){
    for(const side of [-1,1]){
      const edge=x+side*w*.5;
      roofPanel([edge,y,z-d*.5],[0,0,d],[x-edge,h,0],roof,side<0?1:.82);
      beam([edge,y-.045,z-d*.5],[edge,y-.045,z+d*.5],.12,'darkwood');
    }
    for(const side of [-1,1]){
      const gz=z+side*(d*.5-.14);
      gableWall([x-w*.5,y,gz],[x,y+h,gz],[x+w*.5,y,gz],wall,side>0?.92:.73);
      for(const end of [-1,1])beam([x+end*w*.5,y,z+side*d*.5],[x,y+h,z+side*d*.5],.071,'darkwood');
    }
    beam([x,y+h+.022,z-d*.51],[x,y+h+.022,z+d*.51],.114,roof);
  }
  function rock(x,y,z,rx,ry,rz,material,visible=true){
    if(!visible&&!occluders)return;
    const sides=material==='stone'?10:8;
    const rings=[2.26,1.48,.68].map((ring,k)=>Array.from({length:sides},(_,i)=>{
      const a=(i+.18*(k%2))*Math.PI*2/sides,v=.88+.20*hash(i,k);
      return [x+Math.cos(a)*rx*Math.sin(ring)*v,y+ry*Math.cos(ring),z+Math.sin(a)*rz*Math.sin(ring)*v];
    }));
    const castsShadow=motionShadow ? ry>=.075&&Math.min(rx,rz)>=.08 : ry>=.15&&Math.min(rx,rz)>=.14&&y+ry>=.25;
    if(occluders&&castsShadow){
      const proxy=[];
      const steps=5;
      const lower=rings[0],upper=rings[2];
      for(let i=0;i<steps;i++){
        const a=Math.floor(i*sides/steps),b=Math.floor((i+1)*sides/steps)%sides;
        proxy.push([[x,y-ry,z],lower[a],lower[b]],
          [lower[a],lower[b],upper[a]],[lower[b],upper[b],upper[a]],
          [upper[a],upper[b],[x,y+ry,z]]);
      }
      occluders.push(shadowTriangles(proxy));
    }
    if(!visible)return;
    const rgb=color(material);
    const paint=naturalPaint(material,rx,ry,rz);
    const isWater=paint==='water',isStone=paint==='boulder'||paint==='slate';
    const w=chartSize(isWater?rx*2:(rx+rz)*Math.PI);
    const h=chartSize(isWater?rz*2:ry*2);
    const chart=paint&&(albedo||isWater||isStone)
      ? pixelMaterial(paint,rgb,w,h,{seed:salt([x,y,z]),rim:isWater})
      : null;
    // Preserve the facets that define the shape of exposed rock. Each shade samples the same
    // wrapped pattern, so a crack can follow across the meeting edges of two faces.
    const bands=new Map();
    function regionFor(band){
      if(!bands.has(band)){
        const ink=band===1?chart.ink:(u,v)=>tint(chart.ink(u,v),band,band<1?-2:3);
        bands.set(band,atlas.reserve(w,h,ink,albedo?{normal:chart.normal}:undefined));
      }
      return bands.get(band);
    }
    const toUnit = n => Math.max(0,Math.min(1,n));
    function facet(a,b,c,layer,j,uValues) {
      const m=[a,b,c].reduce((v,p)=>add(v,p),[0,0,0]).map(n=>n/3);
      const normal=unit([(m[0]-x)/rx,(m[1]-y)/ry,(m[2]-z)/rz]);
      const exposed=Math.max(0,dot(normal,light));
      if(chart){
        const uvs=[a,b,c].flatMap((point,index)=>isWater
          ? [toUnit((point[0]-x)/rx*.5+.5),toUnit((point[2]-z)/rz*.5+.5)]
          : [uValues[index],toUnit((1-(point[1]-y)/ry)*.5)]);
        const tone=albedo ? .78+.32*exposed : .60+.49*exposed;
        const band=isStone ? Math.round(tone*8)/8 : 1;
        meshTriangle(a,b,c,regionFor(band),uvs);
        return;
      }
      const band=Math.round((.59+.49*exposed)*7)/7;
      const variant=albedo?1:band;
      triangle(a,b,c,tint(rgb,variant+.085*hash(layer,j),albedo?0:layer>0?5:-3),null);
    }
    for(let i=0;i<sides;i++){
      const j=(i+1)%sides;
      // Start the wrapped chart on the rear of the rock so the join faces away from both views.
      const u=((i+Math.round(sides/4))%sides)/sides,v=u+1/sides,mid=(u+v)*.5;
      facet([x,y-ry,z],rings[0][i],rings[0][j],-1,i,[mid,u,v]);
      for(let level=0;level<2;level++){
        const a=rings[level],b=rings[level+1];
        facet(a[i],a[j],b[i],level,i,[u,v,u]);
        facet(a[j],b[j],b[i],level,i,[v,v,u]);
      }
      facet(rings[2][i],rings[2][j],[x,y+ry,z],2,i,[u,v,mid]);
    }
  }
  function paintRegions(type,material,w,h,options){
    const {ink,normal}=pixelMaterial(type,color(material),w,h,options);
    const bands=new Map();
    return shade=>{
      if(!bands.has(shade)){
        const pigment=(u,v)=>tint(ink(u,v),shade,shade<.9?-2:0);
        bands.set(shade,atlas.reserve(w,h,pigment,albedo?{normal}:undefined));
      }
      return bands.get(shade);
    };
  }
  function branch(nodes,material){
    const sides=6;
    let span=0;
    const levels=nodes.map(([point,radius],index)=>{
      const previous=nodes[Math.max(0,index-1)][0];
      const next=nodes[Math.min(nodes.length-1,index+1)][0];
      span+=length(sub(point,previous));
      const along=unit(sub(next,previous));
      const across=unit(cross(along,Math.abs(along[1])>.86?[0,0,1]:[0,1,0]));
      const depth=cross(across,along);
      const ring=Array.from({length:sides},(_,side)=>{
        const angle=(side+.20)*Math.PI*2/sides;
        return add(point,add(mul(across,radius*Math.cos(angle)),mul(depth,radius*.81*Math.sin(angle))));
      });
      return {point,ring,span};
    });
    const widest=Math.max(...nodes.map(([,radius])=>radius));
    const region=paintRegions('bark',material,chartSize(widest*Math.PI*2),chartSize(span),{seed:salt(nodes[0][0])});
    for(let i=0;i<levels.length-1;i++){
      const low=levels[i],high=levels[i+1];
      const bottom=1-low.span/span,top=1-high.span/span;
      for(let side=0;side<sides;side++){
        const next=(side+1)%sides;
        const a=low.ring[side],b=low.ring[next],c=high.ring[side],d=high.ring[next];
        const outward=unit(sub(a,low.point));
        const shade=dot(light,outward)>.33?1.06:dot(light,outward)<-.35?.79:.92;
        const ink=region(shade),u=side/sides,v=(side+1)/sides;
        meshTriangle(a,b,c,ink,[u,bottom,v,bottom,u,top]);
        meshTriangle(b,d,c,ink,[v,bottom,v,top,u,top]);
      }
    }
  }
  function canopy(x,y,z,rx,ry,rz,material,{bloom=false,direction=0}={}){
    const seed=salt([x,y,z]);
    const type=bloom?'canopy-bloom':'canopy-leaf';
    const flank=paintRegions(type,material,chartSize(Math.PI*(rx+rz)),chartSize(2*ry),{seed});
    const crown=paintRegions(type,material,chartSize(2*rx),chartSize(2*rz),{seed:seed+17,cap:true});
    const sides=12;
    // The lower skirt steps in under the crown. Each tier leans along the branch.
    const profile=[[-.84,.42,.16],[-.58,.73,.05],[-.29,.79,-.06],
      [.03,1,0],[.38,.87,.06],[.68,.67,.17],[.87,.38,.24]];
    const cos=Math.cos(direction),sin=Math.sin(direction);
    function position(u,height,v){
      return [x+(u*cos-v*sin)*rx,y+height*ry,z+(u*sin+v*cos)*rz];
    }
    const rings=profile.map(([height,spread,lean],level)=>Array.from({length:sides},(_,side)=>{
      const angle=Math.PI*2*(side+.17*(level%2))/sides;
      const ribs=side%3===1?.83:1;
      const radius=spread*ribs*(.82+.17*hash(seed+side,level));
      return position(radius*Math.cos(angle)+lean,height+(.17*hash(seed+level,side)-.08),radius*Math.sin(angle));
    }));
    const top=position(.29,.98,-.08),base=position(.18,-.96,.03);
    const uvheight=point=>Math.min(1,Math.max(0,.5-.5*(point[1]-y)/ry));
    const uvtop=point=>[.5+.5*(point[0]-x)/rx,.5+.5*(point[2]-z)/rz];
    function skirt(a,b,c,u,v,w){
      const normal=unit(cross(sub(c,a),sub(b,a)));
      const exposed=dot(light,normal);
      const tone=normal[1]<-.23?.82:exposed>.35?1.05:.95;
      meshTriangle(a,b,c,flank(tone),[u,uvheight(a),v,uvheight(b),w,uvheight(c)]);
    }
    for(let side=0;side<sides;side++){
      const next=(side+1)%sides,u=side/sides,v=(side+1)/sides;
      skirt(base,rings[0][next],rings[0][side],(u+v)*.5,v,u);
      for(let level=0;level<rings.length-1;level++){
        const a=rings[level],b=rings[level+1];
        skirt(a[side],a[next],b[side],u,v,u);
        skirt(a[next],b[next],b[side],v,v,u);
      }
      const lip=rings.at(-1),a=lip[side],b=lip[next];
      meshTriangle(a,b,top,crown(1.07),[...uvtop(a),...uvtop(b),...uvtop(top)]);
    }
  }
  function ground(){
    // The estate landscape supplies the turf. Keep the scene's receiver
    // elevation without painting a second layer around the building.
    if(shadowGeometry)shadowGeometry.groundHeight=-.018;
  }
  function paving(x,z,w,d,material='path'){
    const nx=Math.ceil(w*26),nz=Math.ceil(d*26),base=color(material);
    const paint=water.has(material)?'water':masonry.has(material)?'stone':'path';
    const {ink,normal}=pixelMaterial(paint,base,nx,nz,{seed:salt([x,0,z])});
    face([x-w*.5,.016,z+d*.5],[w,0,0],[0,0,-d],nx,nz,(i,j)=>
      (Math.abs(i/(nx-1)-.5)*2)**6+(Math.abs(j/(nz-1)-.5)*2)**6>1?null:ink(i,j),null,albedo?normal:undefined);
  }
  function window(x,y,z,w,h){
    box(x,y-.06,z,w+.18,h+.16,.10,'darkwood');
    box(x,y,z+.064,w,h,.062,'window');
    box(x,y-.09,z+.11,w+.23,.082,.17,'stone');
    box(x,y,z+.108,.044,h,.051,'gold');
    box(x,y+h*.52,z+.108,w,.045,.051,'gold');
    box(x,y+h-.045,z+.108,w,.045,.067,'wood');
  }
  function door(x,y,z,w,h,material='wood',{phase=0,hinge=-1,handle=1,part='all',jambWidth=.09}={}){
    if(part!=='leaf'){
      const frameWidth=w+2*jambWidth;
      if(phase===0&&part==='all'){
        box(x,y,z,frameWidth,h+.126,.113,'darkwood');
      }else{
        for(const side of [-1,1])box(x+side*(w/2+jambWidth/2),y,z,jambWidth,h+.035,.113,'darkwood');
        box(x,y+h+.035,z,frameWidth,.091,.113,'darkwood');
        box(x,y,z,w,.036,.113,'darkwood');
      }
    }
    if(part==='frame')return;
    function leaf(){
      box(x,y+.036,z+doorLeafDepth,w,h-.03,.08,material);
      box(x,y+.14,z+.135,w-.08,.09,.074,'darkwood');
      box(x+handle*w*.31,y+h*.53,z+.17,.053,.055,.065,'gold');
    }
    if(phase===0)leaf();
    else turn(hinge*phase*Math.PI*.51,estateDoorPivot({x,y,z,width:w,hinge}),leaf);
  }
  const shadowBeam=(a,b,width,material)=>beam(a,b,width,material,false);
  const shadowRock=(x,y,z,rx,ry,rz,material)=>rock(x,y,z,rx,ry,rz,material,false);
  model.draw({box,beam,face,triangle,rock,branch,canopy,shadowBeam,shadowRock,ground,paving,gable,gableCross,window,door,turn});
  return builder.finish({spriteSurfaces:atlas.finish(),detail:32,radius:12,dither:0});
}
