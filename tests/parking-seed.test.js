import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

let server, estateSeed, seededArrivals, stayPlan, dawnOffset, tourSeconds, parkingWindow
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ estateSeed, seededArrivals, stayPlan, dawnOffset, tourSeconds, parkingWindow } =
    await server.ssrLoadModule('/src/harbor/parking-seed.ts'))
})
after(async () => { await server?.close() })

const hour = 3600
const day = {cycleIndex:20100,second:12*hour+.25,sunrise:6*hour,sunset:18*hour}
const lots = Array.from({length:64},(_,i) => ({x:i*4,z:2,turn:i%4,instanceId:i+1}))
const isStay = item => item.stayDawn!==undefined
const tours = items => items.filter(item => !isStay(item))

test('the same account and run reproduce the session, with an independent stream after a sale', () => {
  const account = '0123456789abcdef0123456789abcdef'
  const seed = estateSeed(account,0)
  assert.ok(Number.isInteger(seed) && seed>=0 && seed<2**32)
  assert.equal(estateSeed(account,0),seed)
  assert.notEqual(estateSeed(account,1),seed)
  assert.notEqual(estateSeed('1123456789abcdef0123456789abcdef',0),seed)
})

test('stay length and checkout offset match the live room draw', () => {
  const lengths = new Set()
  for (let seed=0;seed<256;seed++) {
    const nights = 1+Math.floor((Math.imul(seed^0x6d2b79f5,0x045d9f3b)>>>0)*3/2**32)
    const checkoutOffset = (Math.imul(seed^0x5f44d17b,0x45d9f3b)>>>0)%901
    assert.deepEqual(stayPlan(seed,5),{nights,checkoutDawn:5+nights,checkoutOffset})
    lengths.add(nights)
  }
  assert.equal(lengths.size,3)
})

test('refresh advances age in place, independent of lot order and unrelated lots', () => {
  const items = seededArrivals(19,lots,day,true)
  assert.deepEqual(seededArrivals(19,[...lots].reverse(),day,true),items)
  const later = seededArrivals(19,lots,{...day,second:day.second+.5},true)
  assert.deepEqual(later,items.map(item => ({...item,age:item.age+.5})))
  const [lot] = lots
  const single = seededArrivals(19,[lot],day,true)
  assert.deepEqual(single,items.filter(item => item.lot===lot))
  assert.ok(tours(single).length)
  for (const change of [{x:5},{z:3},{turn:1},{instanceId:300}]) {
    const changed = seededArrivals(19,[{...lot,...change}],day,true)
    assert.notDeepEqual(changed.map(item => item.seed),single.map(item => item.seed))
  }
})

test('offers older stays first, then one tour per lot before second bays', () => {
  const items = seededArrivals(12,lots,day,true)
  const stays = items.filter(isStay)
  assert.ok(stays.length>0 && stays.length<lots.length)
  assert.deepEqual(items.slice(0,stays.length),stays)
  assert.ok(stays.every((s,i) => !s.coach && (!i || s.age<=stays[i-1].age)))
  assert.equal(new Set(stays.map(s => s.lot)).size,stays.length)
  const active = tours(items)
  assert.equal(new Set(active.slice(0,lots.length).map(s => s.lot)).size,lots.length)
  assert.ok(active.length<=2*lots.length)
  assert.ok(active.some(item => item.coach && item.age>360))
  assert.ok(active.some(item => !item.coach && item.age>=120))
  for (const item of items) {
    if (item.coach) assert.ok(item.seed%28>=24)
    assert.ok(item.age>=0)
    if (!isStay(item)) assert.ok(item.age<(item.coach ? hour : tourSeconds(item.seed)+40))
  }
})

test('an ineligible lot keeps all nine ordinary slots during a potential coach hour', () => {
  const original = seededArrivals(12,lots,day,true)
  assert.deepEqual(seededArrivals(12,lots,day,true,() => true),original)
  const coach = original.find(item => item.coach)
  assert.ok(coach)
  const eligible = lot => lot!==coach.lot
  const unaffected = item => eligible(item.lot) || isStay(item)
  const filtered = seededArrivals(12,lots,day,true,eligible)
  assert.deepEqual(filtered.filter(unaffected),original.filter(unaffected))
  assert.ok(!filtered.some(item => item.lot===coach.lot && item.coach))
  const start = day.second-coach.age
  for (let slot=0;slot<9;slot++) {
    const clock = {...day,second:start+slot*400+120}
    const sameBay = item => item.bay===coach.bay && !isStay(item)
    const allowed = seededArrivals(12,[coach.lot],clock,true).find(sameBay)
    assert.equal(allowed.seed,coach.seed)
    const ordinary = seededArrivals(12,[coach.lot],clock,true,eligible).find(sameBay)
    assert.equal(ordinary.coach,false)
    assert.equal(ordinary.age,120)
  }
})

test('live departures change mode at dusk, one hour before sunrise and the later of dawn or six', () => {
  const at = (second,sunrise=day.sunrise) => parkingWindow({...day,second,sunrise})
  const cutoff = day.sunrise-hour
  assert.deepEqual(at(24*hour-.25),{mode:'stay',remaining:cutoff+.25})
  assert.deepEqual(at(0),{mode:'stay',remaining:cutoff})
  assert.deepEqual(at(cutoff-.25),{mode:'stay',remaining:.25})
  assert.deepEqual(at(cutoff),{mode:'closed',remaining:0})
  assert.equal(at(6*hour-.01).mode,'closed')
  const morning = at(6*hour)
  assert.equal(morning.mode,'tour')
  const dusk = 6*hour+morning.remaining
  const t = (dusk-day.sunset+12*60)/(57*60)
  assert.ok(Math.abs(t*t*(3-2*t)-.64)<1e-12)
  assert.deepEqual(at(dusk-.25),{mode:'tour',remaining:.25})
  assert.deepEqual(at(dusk),{mode:'stay',remaining:24*hour+cutoff-dusk})
  const late = 9*hour, dawn = late+dawnOffset
  assert.deepEqual(at(6*hour,late),{mode:'stay',remaining:2*hour})
  assert.equal(at(late-hour,late).mode,'closed')
  assert.equal(at(dawn-.01,late).mode,'closed')
  assert.deepEqual(at(dawn,late),{mode:'tour',remaining:dusk-dawn})
})

test('seeded tours depart only during the day and can continue after dusk', () => {
  const at = second => seededArrivals(41,lots,{...day,second},false)
  assert.deepEqual(at(6*hour-.01),[])
  const early = at(6*hour+90)
  assert.ok(early.length && early.every(item => !isStay(item) && item.age<=90))
  const dusk = day.second+parkingWindow(day).remaining
  const late = at(dusk+30)
  assert.ok(late.length && late.every(item => !isStay(item) && item.age>30))
  assert.ok(at(dusk+600).every(item => item.coach && item.age>600))
  assert.deepEqual(at(dusk+hour),[])
  assert.deepEqual(at(0),[])
  const sunrise = 9*hour, dawn = sunrise+dawnOffset
  assert.deepEqual(seededArrivals(41,lots,{...day,sunrise,second:dawn-.01},false),[])
  const first = seededArrivals(41,lots,{...day,sunrise,second:dawn+200},false)
  assert.ok(first.length && first.every(item => item.age<=200))
})

test('late sunsets allow overnight arrivals with the same evening key on both sides of midnight', () => {
  const evening = {...day,sunset:22.5*hour,second:24*hour-.25}
  const at = options => seededArrivals(23,lots,{...evening,...options},true).filter(isStay)
  const before = at({})
  assert.ok(before.some(item => item.stayDawn===day.cycleIndex))
  const tomorrow = {cycleIndex:day.cycleIndex+1}
  const cutoff = day.sunrise-hour
  const byMorning = at({...tomorrow,second:cutoff})
  const tonight = byMorning.filter(item => item.stayDawn===day.cycleIndex)
  const dusk = day.second+parkingWindow({...evening,second:day.second}).remaining
  for (const item of byMorning) {
    const departure = (tomorrow.cycleIndex-item.stayDawn)*86400+cutoff-item.age
    assert.ok(departure>=dusk && departure<24*hour+cutoff)
  }
  assert.deepEqual(at({...tomorrow,second:cutoff+600}),
    byMorning.map(item => ({...item,age:item.age+600})))
  assert.deepEqual(at({...tomorrow,second:.25}).filter(item => item.age>.25),
    before.map(item => ({...item,age:item.age+.5})))
  const shifted = at({cycleIndex:day.cycleIndex+1,second:.25,sunset:evening.sunset-60})
  for (const item of before) {
    const next = shifted.find(other => other.lot===item.lot)
    assert.equal(next.seed,item.seed)
    assert.ok(Math.abs(next.age-item.age-.5)<=60)
  }
  const afterMidnight = tonight.find(item => item.age<cutoff)
  assert.ok(afterMidnight)
  const departure = cutoff-afterMidnight.age
  const present = (cycleIndex,second) => at({cycleIndex,second}).some(item => item.seed===afterMidnight.seed)
  assert.ok(!present(tomorrow.cycleIndex,departure-.01))
  assert.ok(present(tomorrow.cycleIndex,departure))
  const {checkoutDawn,checkoutOffset} = stayPlan(afterMidnight.seed,day.cycleIndex)
  const due = day.sunrise+dawnOffset+checkoutOffset
  assert.ok(present(checkoutDawn,due-.01))
  assert.ok(!present(checkoutDawn,due))
})

test('a stay cannot appear before its departure or persist past its seeded checkout', () => {
  const at = second => seededArrivals(21,lots,{...day,second},true).filter(isStay)
  const tonight = at(23*hour).find(item => item.stayDawn===day.cycleIndex)
  assert.ok(tonight)
  const departure = 23*hour-tonight.age
  assert.ok(!at(departure-.01).some(item => item.seed===tonight.seed))
  assert.ok(at(departure).some(item => item.seed===tonight.seed))
  const dawn = day.sunrise+dawnOffset
  const leaving = at(dawn-1).find(item => stayPlan(item.seed,item.stayDawn).checkoutDawn===day.cycleIndex)
  assert.ok(leaving)
  const due = dawn+stayPlan(leaving.seed,leaving.stayDawn).checkoutOffset
  assert.ok(at(due-.01).some(item => item.seed===leaving.seed))
  assert.ok(!at(due).some(item => item.lot===leaving.lot))
})
