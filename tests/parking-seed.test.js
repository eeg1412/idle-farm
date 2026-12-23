import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

let server, estateSeed, seededArrivals, stayPlan, staysOvernight, dawnOffset, tourSeconds, parkingWindow
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ estateSeed, seededArrivals, stayPlan, staysOvernight, dawnOffset, tourSeconds, parkingWindow } =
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
  const lodged = new Set(stays.map(s => s.lot))
  assert.ok(lodged.size>0 && lodged.size<lots.length && stays.length>lodged.size)
  assert.deepEqual(items.slice(0,stays.length),stays)
  assert.ok(stays.every((s,i) => !s.coach && (!i || s.age<=stays[i-1].age)))
  // Every candidate of a lot competes for the same bay.
  assert.equal(new Set(stays.map(s => s.lot.instanceId+','+s.bay)).size,lodged.size)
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

test('regular departures run from six to 23, then lodging ends one hour before sunrise or at six', () => {
  const at = (second,sunrise=day.sunrise) => parkingWindow({...day,second,sunrise})
  const cutoff = day.sunrise-hour
  assert.deepEqual(at(6*hour),{mode:'tour',remaining:17*hour})
  assert.deepEqual(at(21*hour),{mode:'tour',remaining:2*hour})
  assert.deepEqual(at(23*hour-.25),{mode:'tour',remaining:.25})
  assert.deepEqual(at(23*hour),{mode:'stay',remaining:hour+cutoff})
  assert.deepEqual(at(24*hour-.25),{mode:'stay',remaining:cutoff+.25})
  assert.deepEqual(at(0),{mode:'stay',remaining:cutoff})
  assert.deepEqual(at(cutoff-.25),{mode:'stay',remaining:.25})
  assert.deepEqual(at(cutoff),{mode:'closed',remaining:0})
  assert.equal(at(6*hour-.01).mode,'closed')
  const late = 9*hour
  assert.deepEqual(at(23*hour,late),{mode:'stay',remaining:7*hour})
  assert.deepEqual(at(6*hour-.25,late),{mode:'stay',remaining:.25})
  assert.deepEqual(at(6*hour,late),{mode:'tour',remaining:17*hour})
  assert.deepEqual(at(late-hour,late),{mode:'tour',remaining:15*hour})
})

test('seeded cars and coaches still depart after dark and finish their routes after 23', () => {
  const at = second => seededArrivals(41,lots,{...day,second},false)
  assert.deepEqual(at(6*hour-.01),[])
  const early = at(6*hour+90)
  assert.ok(early.length && early.every(item => !isStay(item) && item.age<=90))
  assert.deepEqual(seededArrivals(41,lots,{...day,sunrise:9*hour,second:6*hour+90},false),early)
  const dark = at(22*hour)
  assert.ok(dark.some(item => item.coach) && dark.some(item => !item.coach))
  assert.deepEqual(dark,seededArrivals(41,lots,{...day,sunset:23*hour,second:22*hour},false))
  const late = at(23*hour+30)
  assert.ok(late.length && late.every(item => !isStay(item) && item.age>30))
  assert.ok(at(23*hour+600).every(item => item.coach && item.age>600))
  assert.deepEqual(at(0),[])
})

test('a late sunrise cannot add seeded lodging departures after six', () => {
  const at = second => seededArrivals(23,lots,{...day,second,sunset:23*hour,sunrise:9*hour},true)
  const stays = at(6*hour).filter(isStay)
  assert.ok(stays.some(item => item.stayDawn===day.cycleIndex-1))
  for (const item of stays) {
    const departure = (day.cycleIndex-item.stayDawn)*86400+6*hour-item.age
    assert.ok(departure>=23*hour && departure<30*hour)
  }
  const later = at(7*hour)
  assert.deepEqual(later.filter(isStay),stays.map(item => ({...item,age:item.age+hour})))
  assert.ok(tours(later).length)
})

test('at reopening a tour from before 23 gets its bay before a new lodging candidate', () => {
  const clock = {...day,sunset:23*hour,second:23*hour+120}
  for (let session=0;session<256;session++) {
    const items = seededArrivals(session,lots,clock,true)
    for (const stay of items) {
      if (stay.stayDawn!==day.cycleIndex) continue
      const tour = items.find(item => !isStay(item) && item.lot===stay.lot && item.bay===stay.bay)
      if (!tour) continue
      assert.ok(stay.age<=120 && tour.age>120)
      assert.ok(items.indexOf(tour)<items.indexOf(stay))
      return
    }
  }
  assert.fail('expected an overlapping same-bay arrival')
})

test('the evening and the hours after 23 draw their stays independently, evening first', () => {
  const clock = {...day,cycleIndex:day.cycleIndex+1,second:5*hour}
  const tonight = seededArrivals(31,lots,clock,true).filter(item => item.stayDawn===day.cycleIndex)
  const departure = item => 24*hour+clock.second-item.age
  const counts = new Set()
  for (const lot of lots) {
    const own = tonight.filter(item => item.lot===lot)
    const early = own.filter(item => departure(item)<23*hour)
    counts.add(early.length+','+(own.length-early.length))
    if (own.length<2) continue
    assert.equal(own.length,2)
    assert.equal(own[0],early[0])
    assert.equal(own[0].bay,own[1].bay)
    assert.notEqual(own[0].seed,own[1].seed)
  }
  assert.deepEqual([...counts].sort(),['0,0','0,1','1,0','1,1'])
})

test('about half of the live cars stay overnight, and an evening candidate is always one of them', () => {
  for (const session of [0,0x12345678,0xdeadbeef]) {
    let staying = 0
    for (let serial=1;serial<=4096;serial++) {
      if (staysOvernight((session+Math.imul(serial,0x9e3779b1))>>>0)) staying++
    }
    assert.ok(Math.abs(staying/4096-.5)<.05)
  }
  const clock = {...day,cycleIndex:day.cycleIndex+1,second:5*hour}
  const tonight = seededArrivals(31,lots,clock,true).filter(item => item.stayDawn===day.cycleIndex)
  const evening = tonight.filter(item => 24*hour+clock.second-item.age<23*hour)
  assert.ok(evening.length>lots.length*.3 && evening.length<lots.length*.7)
  assert.ok(evening.every(item => staysOvernight(item.seed)))
  // After 23:00 the room is booked before departure, whatever the seed says.
  assert.ok(tonight.some(item => !evening.includes(item) && !staysOvernight(item.seed)))
})

test('a finished stay is only offered ahead of a later stay that it could have kept out', () => {
  const at = second => seededArrivals(31,lots,{...day,second},true).filter(isStay)
  const early = 5*hour, now = at(day.second), before = at(early)
  const checkout = item => stayPlan(item.seed,item.stayDawn).checkoutDawn
  // By noon every guest due today has left.
  const finished = item => checkout(item)<=day.cycleIndex
  const blocks = (item,age) => now.some(later => later.lot===item.lot && later.age<age && later.stayDawn<checkout(item))
  assert.ok(now.some(finished) && now.some(item => !finished(item)))
  for (const item of now) if (finished(item)) assert.ok(blocks(item,item.age))
  const gone = before.filter(item => !now.some(other => other.seed===item.seed))
  assert.ok(gone.length)
  for (const item of gone) assert.ok(finished(item) && !blocks(item,item.age+day.second-early))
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
  assert.equal(new Set(byMorning.map(item => item.seed)).size,byMorning.length)
  assert.ok(tonight.some(item => item.age>hour+cutoff))
  for (const item of byMorning) {
    const departure = (tomorrow.cycleIndex-item.stayDawn)*86400+cutoff-item.age
    if (departure<23*hour) {
      const t = (departure-evening.sunset+12*60)/(57*60)
      assert.ok(t>=0 && t*t*(3-2*t)>=.64)
    }
    assert.ok(departure<24*hour+cutoff)
  }
  assert.deepEqual(at({...tomorrow,second:cutoff+600}),
    byMorning.map(item => ({...item,age:item.age+600})))
  // The oldest evening leaves the range at midnight. It can only hold
  // finished stays, so compare the guests who are still here.
  const present = items => items.filter(item => stayPlan(item.seed,item.stayDawn).checkoutDawn>day.cycleIndex)
  const staying = present(before)
  assert.ok(staying.some(item => item.stayDawn<day.cycleIndex))
  assert.deepEqual(present(at({...tomorrow,second:.25})).filter(item => item.age>.25),
    staying.map(item => ({...item,age:item.age+.5})))
  const shifted = at({cycleIndex:day.cycleIndex+1,second:.25,sunset:evening.sunset-60})
  for (const item of staying) {
    const next = shifted.find(other => other.seed===item.seed)
    assert.ok(next && next.lot===item.lot && next.stayDawn===item.stayDawn)
    assert.ok(Math.abs(next.age-item.age-.5)<=60)
  }
  // After one night no later evening can depend on this stay.
  const afterMidnight = tonight.find(item => item.age<cutoff && stayPlan(item.seed,item.stayDawn).nights===1)
  assert.ok(afterMidnight)
  const departure = cutoff-afterMidnight.age
  const offered = (cycleIndex,second) => at({cycleIndex,second}).some(item => item.seed===afterMidnight.seed)
  assert.ok(!offered(tomorrow.cycleIndex,departure-.01))
  assert.ok(offered(tomorrow.cycleIndex,departure))
  const {checkoutDawn,checkoutOffset} = stayPlan(afterMidnight.seed,day.cycleIndex)
  const due = day.sunrise+dawnOffset+checkoutOffset
  assert.ok(offered(checkoutDawn,due-.01))
  assert.ok(!offered(checkoutDawn,due))
})

test('a stay cannot appear before its departure or persist past its seeded checkout', () => {
  const at = second => seededArrivals(21,lots,{...day,second},true).filter(isStay)
  const tonight = at(23*hour).find(item => item.stayDawn===day.cycleIndex)
  assert.ok(tonight)
  const departure = 23*hour-tonight.age
  assert.ok(!at(departure-.01).some(item => item.seed===tonight.seed))
  assert.ok(at(departure).some(item => item.seed===tonight.seed))
  const dawn = day.sunrise+dawnOffset
  // Take the last candidate of its lot, so that nothing later depends on it.
  const leaving = at(dawn-1).find((item,i,all) => stayPlan(item.seed,item.stayDawn).checkoutDawn===day.cycleIndex &&
    !all.slice(i+1).some(later => later.lot===item.lot))
  assert.ok(leaving)
  const due = dawn+stayPlan(leaving.seed,leaving.stayDawn).checkoutOffset
  assert.ok(at(due-.01).some(item => item.seed===leaving.seed))
  assert.ok(!at(due).some(item => item.seed===leaving.seed))
})
