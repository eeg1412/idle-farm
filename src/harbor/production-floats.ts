import {Container, Sprite, Text, type Texture} from '../gl-ui/index.ts'
import {productionTotals} from '../game/production-notices.ts'
import {localeTypography} from '../i18n/index.ts'
import {compact} from '../view/numbers.ts'
import {slot} from './production'
import {boardOffset} from './plot-grid'
import type {Harbor} from './scene'

type Icons = {loadIcon(id:string):unknown, getIcon(id:string):Texture|undefined}
type Output = {id:string, amount:bigint}
const duration = 1000

export function mountProductionFloats(parent:Container, scene:Harbor, icons:Icons, hudBottom:number) {
 const layer = parent.addChild(new Container({label:'harbor-production', eventMode:'none'}))
 const active = new Map<string, ReturnType<typeof create>>()
 let previous:Map<string,Output>|undefined
 let lastSample = 0

 function create(id:string, started:number) {
  const node = layer.addChild(new Container())
  const icon = node.addChild(new Sprite())
  icon.anchor.set(.5)
  const caption = node.addChild(new Text({style:{
   fontFamily:localeTypography().fontFamily, fontSize:17, fontWeight:'800',
   fill:0xfff8da, stroke:{color:0x284331, width:4, join:'round'}
  }}))
  caption.anchor.set(0,.5)
  void icons.loadIcon(id)
  return {id, started, node, caption, icon, amount:0n}
 }

 function clear() {
  previous = undefined
  const changed = active.size > 0
  for (const {node} of active.values()) if (!node.destroyed) node.destroy({children:true})
  active.clear()
  return changed
 }

 function center(key:string) {
  const model = scene.production.models.get(key)
  if (!model?.root.visible) return
  const {x,z,kind} = model.p
  const point = scene.project(x+boardOffset,kind==='C'||kind==='F' ? 1 : 2,z+boardOffset)
  if (point.x>0 && point.x<scene.w && point.y>hudBottom && point.y<scene.h) return point
 }

 function update(now:number, world:any) {
  const totals:Map<string,Output>|undefined = productionTotals(world)
  if (!totals) return clear()
  // Rebase after a stalled ticker or a suspended map. Only the latest visible
  // models can receive a new float, even if many lines completed together.
  let changed = false
  if (totals!==previous) {
   if (now-lastSample >= 3000) changed = clear()
   lastSample = now
   const produced = (key:string) => {
    const output = totals.get(key)
    if (!previous || !output) return 0n
    const before = previous.get(key)
    return output.amount - (before?.id===output.id ? before.amount : 0n)
   }
   for (const [key,model] of scene.production.models) {
    if (!model.root.visible) continue
    // Warm the shared icon cache before a visible line's next completion.
    const batch = slot(world,model.p.kind,model.p.index)?.batch
    if (batch && batch.end-world.clockMs<=2000 && !icons.getIcon(batch.id)) void icons.loadIcon(batch.id)
    const output = totals.get(key)!
    const amount = produced(key)
    if (amount<=0n) continue
    // Use the same confirmed inventory delta for the lamps and the HUD.
    // A visible row may still be on screen when the label is outside the HUD.
    model.flash(now/1000)
    if (!center(key)) continue
    let entry = active.get(key)
    if (!entry || entry.id!==output.id || now-entry.started>=duration*.75) {
     entry?.node.destroy({children:true})
     entry = create(output.id,now)
     active.set(key,entry)
    }
    entry.amount += amount
    entry.caption.text = '×'+compact(entry.amount)
    entry.icon.x = -(entry.caption.width+3)/2
    entry.caption.x = entry.icon.x+15
   }
   // Line cards show the same lamps: flash a card's model unless the map loop above already did.
   for (const [key,model] of scene.production.cardModels) {
    if (model===scene.production.models.get(key) && model.root.visible) continue
    if (produced(key)>0n) model.flash(now/1000)
   }
  }
  previous = totals
  for (const [key,{node,started,id,icon}] of active) {
   changed = true
   const point = center(key)
   const t = (now-started)/duration
   if (!point || t>=1) {
    node.destroy({children:true})
    active.delete(key)
    continue
   }
   const texture = icons.getIcon(id)
   icon.visible = !!texture && !texture.destroyed
   if (icon.visible && texture && icon.texture!==texture) {
    icon.texture = texture
    icon.scale.set(24/Math.max(texture.width,texture.height))
   }
   node.scale.set(Math.min(1,Math.max(.72,scene.scale/7)))
   node.position.set(point.x,point.y-42*t)
   node.alpha = Math.min(1,(1-t)/.6)
  }
  return changed
 }

 return {update,clear}
}
