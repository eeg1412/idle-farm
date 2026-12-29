import type { TownSite } from '../addresses'
import { farmProfiles } from '../../../assets/source/art/estate-managers/profiles-farm.mjs'
import { townProfiles } from '../../../assets/source/art/estate-managers/profiles-town.mjs'
import { FIGURE_IRIS_COLORS, ROBOT_MALE_BROW_COLOR } from './eye-colors'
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
import entertainmentFemale from './entertainment-female'
import entertainmentMale from './entertainment-male'
import houseFemale from './house-female'
import houseMale from './house-male'
import robotFemale from './robot-female'
import robotMale from './robot-male'

type Build=(figure:Figure)=>void
type Role=Exclude<TownSite,'operations'>|'estate'|'robot'|'construction'|'entertainment'|'house'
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
  entertainment:[entertainmentFemale,entertainmentMale],
  house:[houseFemale,houseMale],
  robot:[robotFemale,robotMale],
} satisfies Record<Role,[Build,Build]>

const irisColors=FIGURE_IRIS_COLORS satisfies Record<`${Role}-${'female'|'male'}`,number>

// Preserve idle/glance phases and apply portrait iris colors.
const profiles=[...farmProfiles,...townProfiles]
export function figure(id:string,female:boolean){
  const role=id==='operations'?'estate':id
  const name=role+(female?'-female':'-male')
  if(role==='robot')return {
    name,
    phase:(profiles.length+(female?0:1))*2.39996,
    parts:mould(figures.robot[female?0:1],female,female?undefined:ROBOT_MALE_BROW_COLOR,{iris:irisColors[female?'robot-female':'robot-male']}),
  }
  if(role==='commerce')return {
    name,
    phase:(profiles.length+2+(female?0:1))*2.39996,
    parts:mould(figures.commerce[female?0:1],female,female?0xc95e7b:0x6f777c,{iris:irisColors[female?'commerce-female':'commerce-male']}),
  }
  if(role==='construction')return {
    name,
    phase:(profiles.length+4+(female?0:1))*2.39996,
    parts:mould(figures.construction[female?0:1],female,female?0x222c44:0x5c3626,{iris:irisColors[female?'construction-female':'construction-male']}),
  }
  if(role==='entertainment')return {
    name,
    phase:(profiles.length+6+(female?0:1))*2.39996,
    parts:mould(figures.entertainment[female?0:1],female,female?0x5a2a42:0x2b2836,{iris:irisColors[female?'entertainment-female':'entertainment-male']}),
  }
  if(role==='house')return {
    name,
    phase:(profiles.length+8+(female?0:1))*2.39996,
    parts:mould(figures.house[female?0:1],female,female?0x7a1f3a:0x2f2e45,{iris:irisColors[female?'house-female':'house-male']}),
  }
  const index=profiles.findIndex(p=>p.id===name)
  if(index<0)throw new RangeError(`Unknown harbor role: ${id}`)
  const profile=profiles[index]
  const figureRole=role as Role
  return {
    name,
    phase:index*2.39996,
    parts:mould(
      figures[figureRole][female?0:1],
      female,
      'brow' in profile&&profile.brow?profile.hair:undefined,
      {iris:irisColors[`${figureRole}-${female?'female':'male'}`]},
    ),
  }
}
