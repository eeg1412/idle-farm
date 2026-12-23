import type { TownSite } from '../addresses'
import { farmProfiles } from '../../../assets/source/art/estate-managers/profiles-farm.mjs'
import { townProfiles } from '../../../assets/source/art/estate-managers/profiles-town.mjs'
import { mould, type Figure } from './parts'
import tasksFemale from './tasks-female'
import tasksMale from './tasks-male'
import estateFemale from './estate-female'
import estateMale from './estate-male'
import livestockFemale from './livestock-female'
import livestockMale from './livestock-male'
import fieldFemale from './field-female'
import fieldMale from './field-male'
import mineFemale from './mine-female'
import mineMale from './mine-male'
import fishFemale from './fish-female'
import fishMale from './fish-male'
import processingFemale from './processing-female'
import processingMale from './processing-male'
import refiningFemale from './refining-female'
import refiningMale from './refining-male'
import warehouseFemale from './warehouse-female'
import warehouseMale from './warehouse-male'
import researchFemale from './research-female'
import researchMale from './research-male'
import merchantFemale from './merchant-female'
import merchantMale from './merchant-male'
import ordersFemale from './orders-female'
import ordersMale from './orders-male'
import commerceFemale from './commerce-female'
import commerceMale from './commerce-male'
import constructionFemale from './construction-female'
import constructionMale from './construction-male'
import robotFemale from './robot-female'
import robotMale from './robot-male'

type Build=(figure:Figure)=>void
type Role=Exclude<TownSite,'operations'>|'estate'|'robot'|'construction'
const figures={
  tasks:[tasksFemale,tasksMale],
  estate:[estateFemale,estateMale],
  livestock:[livestockFemale,livestockMale],
  field:[fieldFemale,fieldMale],
  mine:[mineFemale,mineMale],
  fish:[fishFemale,fishMale],
  processing:[processingFemale,processingMale],
  refining:[refiningFemale,refiningMale],
  warehouse:[warehouseFemale,warehouseMale],
  research:[researchFemale,researchMale],
  merchant:[merchantFemale,merchantMale],
  orders:[ordersFemale,ordersMale],
  commerce:[commerceFemale,commerceMale],
  construction:[constructionFemale,constructionMale],
  robot:[robotFemale,robotMale],
} satisfies Record<Role,[Build,Build]>

// Preserve the original face print and idle/glance phases.
const profiles=[...farmProfiles,...townProfiles]
export function figure(id:string,female:boolean){
  const role=id==='operations'?'estate':id
  const name=role+(female?'-female':'-male')
  if(role==='robot')return {
    name,
    phase:(profiles.length+(female?0:1))*2.39996,
    parts:mould(figures.robot[female?0:1],female,female?undefined:0x8f8690),
  }
  if(role==='commerce')return {
    name,
    phase:(profiles.length+2+(female?0:1))*2.39996,
    parts:mould(figures.commerce[female?0:1],female,female?0xc95e7b:0x6f777c),
  }
  if(role==='construction')return {
    name,
    phase:(profiles.length+4+(female?0:1))*2.39996,
    parts:mould(figures.construction[female?0:1],female,female?0x222c44:0x5c3626),
  }
  const index=profiles.findIndex(p=>p.id===name)
  if(index<0)throw new RangeError(`Unknown harbor role: ${id}`)
  const profile=profiles[index]
  return {
    name,
    phase:index*2.39996,
    parts:mould(figures[role as Role][female?0:1],female,'brow' in profile&&profile.brow?profile.hair:undefined),
  }
}
