// The original northern grid is followed by two independent waterfront wings.
// Roads reserve four studs per side of a 48 x 32 building pad.
export const currentHarborLayout=4
export const legacyDistrictFront=-66
export const northExpansionShift=40
export const district={halfWidth:168,front:-106,back:-426}
const columns=[-28,28,-84,84,-140,140]
const blocks=[]
for(let row=0;row<8;row++)for(const x of columns)blocks.push({x,z:district.front-20-40*row})
const northernCount=blocks.length
for(const x of [-84,84,-140,140]){
  for(const z of [-32,8,-86])blocks.push({x,z})
  blocks.push({x,z:-59,strip:true})
}
export const sections:readonly any[]=Object.freeze(blocks.map(Object.freeze))

function land({x,z,strip}){
  if(strip)return Array.from({length:6},(_,i)=>({x:x-20+i*8,z}))
  return Array.from({length:24},(_,i)=>({x:x-20+(i%6)*8,z:z+12-Math.floor(i/6)*8}))
}
const key=({x,z})=>x+','+z
const distance=({x,z})=>Math.abs(x)*.84+Math.abs(z-district.front)
const starts=[-16,-8,8,16].map(x=>({x,z:district.front-8}))
const reserved=new Set(starts.map(key))
const wings=sections.slice(northernCount).flatMap(land)
const remainder=sections.slice(0,northernCount).flatMap(land).filter(p=>!reserved.has(key(p)))
remainder.sort((a,b)=>distance(a)-distance(b))
export const coastalPlots:readonly any[]=Object.freeze([...starts,...remainder,...wings].map(Object.freeze))

// Reconstruct the two previously published coordinate spaces, including their
// exact ordering. Only positions migrate. The owner index, heading, batch,
// paid inputs and station priority remain attached to the same production slot.
const formerCenter=[-12,12,-36,36].flatMap(x=>[-4,4].flatMap(z=>[-4,4].map(dx=>({x:x+dx,z}))))
const formerSections=[]
for(let row=0;row<6;row++)for(const x of columns)formerSections.push({x,z:-70-row*40})
for(const x of [-76,76,-132,132])for(const z of [10,-30])formerSections.push({x,z})
formerSections.sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))
const legacy=[...formerCenter,...formerSections.flatMap(land)]
const priorGrid=new Map(legacy.map(p=>[key(p),p]))
const oldTown=new Set(formerCenter.map(key))
const newGrid=new Set(coastalPlots.map(key))

export function migrateNorthPlots(entries,version){
  if(version===currentHarborLayout)return entries
  if(!Array.isArray(entries)||![1,2,3].includes(version))return null
  return entries.map(item=>{
    if(!item||typeof item!=='object'||Array.isArray(item)||!Number.isInteger(item.z))return item
    return item.z<legacyDistrictFront?{...item,z:item.z-northExpansionShift}:{...item}
  })
}

export function migratePlots(entries,version){
  if(version===currentHarborLayout)return entries
  if(version===3)return migrateNorthPlots(entries,version)
  if(!Array.isArray(entries)||entries.length>legacy.length||![1,2].includes(version))return null
  const seen=new Set(),used=new Set()
  const output=[]
  for(const item of entries){
    if(!item||!Number.isInteger(item.x)||!Number.isInteger(item.z))return null
    let pos=priorGrid.get(key(item))
    if(version===1&&!oldTown.has(key(item))){
      const col=(item.x+44)/8,row=(-62-item.z)/8
      if(!Number.isInteger(col)||col<0||col>=12||!Number.isInteger(row)||row<0||row>=69)return null
      pos=legacy[16+row*12+col]
    }
    if(!pos||seen.has(key(pos)))return null
    seen.add(key(pos))
    const entry={...item,source:pos}
    if(pos.z< -50){
      entry.x=pos.x;entry.z=pos.z-16-northExpansionShift
      if(!newGrid.has(key(entry)))return null
      used.add(key(entry))
    }
    output.push(entry)
  }
  // Town and waterfront lines take vacant cells near the entrance on their
  // original side of the road. Preserve free northern cells for previous owners.
  const available=coastalPlots.slice(0,northernCount*24).filter(p=>!used.has(key(p)))
  for(const entry of output){
    const pos=entry.source
    if(pos.z>=-50){
      const x=pos.x,z=pos.z+(oldTown.has(key(pos))?-70:-104)-northExpansionShift
      let best=-1,cost=Infinity
      for(let i=0;i<available.length;i++){
        const p=available[i],d=(p.x-x)**2+(p.z-z)**2
        if(d<cost){best=i;cost=d}
      }
      if(best<0)return null
      Object.assign(entry,available.splice(best,1)[0])
    }
    delete entry.source
  }
  return output
}
