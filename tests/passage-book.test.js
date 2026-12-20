import test from 'node:test'
import assert from 'node:assert/strict'
import { PassageBook } from '../src/harbor/passage-book.ts'
import { safeDeparture, streetDelay } from '../src/harbor/inspection-traffic.ts'

const p=(x,z,at)=>({x,z,at})
const shifted=(path,seconds)=>path.map(a=>({...a,at:a.at+seconds}))
const isolated=()=>new PassageBook(()=>0)
function compareWindows(book,walk,visits=[]){
  const delay=book.walkDelay(walk,undefined,visits)
  for(const limit of [0,3,6]){
    const bounded=book.walkDelay(walk,undefined,visits,limit)
    if(delay>limit)assert.ok(bounded>limit)
    else assert.equal(bounded,delay)
  }
  return delay
}
function blocked(book,walk){
  const delay=compareWindows(book,walk)
  assert.ok(delay>0&&Number.isFinite(delay))
  assert.equal(book.walkDelay(shifted(walk,delay)),0)
  return delay
}

test('limited retries match full delays across repeated visits to the same cells',()=>{
  const book=isolated(),route=[]
  for(let i=0;i<200;i++){
    const t=i*18
    route.push(p(0,0,t),p(0,0,t+8),p(12,0,t+10))
  }
  book.set('tour',route)
  for(const i of [0,97,199]){
    const t=i*18
    for(const [offset,min,max] of [[0,6,9],[4,3,6],[7,0,3]]){
      const delay=compareWindows(book,[p(0,0,t+offset)])
      assert.ok(delay>min&&delay<max)
    }
    assert.equal(compareWindows(book,[p(0,0,t+11)]),0)
    assert.equal(book.walkDelay([p(0,0,t)],'tour',[],0),0)
    compareWindows(book,[p(6,-8,t+7),p(6,8,t+11)])
    compareWindows(book,shifted(route.slice(0,12),t+4))
  }
})

test('a visit can hand off at the exact retry limit unless a physical contact closes it',()=>{
  const line={kind:'C',index:0,x:0,z:0,turn:0}
  const visits=[{line,role:'inspection',from:10,to:20}]
  for(const limit of [0,3,6]){
    const book=isolated(),walk=[p(0,0,10)]
    book.set('visitor',[],[],[{line,role:'visitor',from:5,to:10+limit}])
    assert.equal(compareWindows(book,walk,visits),limit)
    book.set('walker',[p(0,0,10+limit)])
    assert.equal(compareWindows(book,walk,visits),limit+.001)
    book.set('walker',[p(0,0,11+limit)])
    assert.equal(compareWindows(book,[...walk,p(0,0,11)],visits),limit+1+.001)
  }
})

test('a rounded endpoint contact survives the time index',()=>{
  const book=isolated(),at=Number.MAX_SAFE_INTEGER
  // at-.5 and (at-1)-.5 round to the same even integer in people().
  book.set('wait',[p(0,0,.5),p(0,0,at-1)])
  assert.equal(compareWindows(book,[p(0,0,at)]),.001)
})

test('faster follower and oncoming walker cannot pass through a reserved path',()=>{
  const book=isolated()
  book.set('lead',[p(0,0,100),p(40,0,120)])
  blocked(book,[p(0,0,104),p(40,0,114)])
  blocked(book,[p(40,0,100),p(0,0,120)])
  assert.equal(book.walkDelay([p(0,0,102),p(40,0,122)]),0)
  assert.equal(book.walkDelay([p(40,2.71,100),p(0,2.71,120)]),0)
})

test('opposite sides of a line still exclude a concurrent inspection until the visitor leaves',()=>{
  const book=isolated(),owner={}
  const line={kind:'C',index:0,x:-24,z:-74,turn:0}
  const visitor={role:'visitor',line,from:100,to:180}
  const inspection={role:'inspection',line:{...line},from:165,to:285}
  const front=[p(-23.5,-69.5,165),p(-23.5,-69.5,285)]
  const back=[p(-23.5,-77.5,100),p(-23.5,-77.5,180)]
  book.set(owner,back,[],[visitor])
  assert.equal(book.walkDelay(front),0)
  assert.equal(book.lineAvailable(inspection),false)
  assert.equal(book.walkDelay(front,undefined,[inspection]),15)
  assert.equal(book.walkDelay(front,owner,[inspection]),0)
  for(const [from,to] of [[0,100],[180,300]]){
    const adjacent={...inspection,from,to}
    assert.ok(book.lineAvailable(adjacent))
    assert.equal(book.walkDelay(shifted(front,from-inspection.from),undefined,[adjacent]),0)
  }
  assert.ok(book.lineAvailable({...inspection,role:'visitor'}))
  for(const change of [{kind:'L'},{index:1},{x:-32},{z:-82},{turn:1}]){
    assert.ok(book.lineAvailable({...inspection,line:{...line,...change}}))
  }
  const later={...visitor,from:300,to:380}
  book.set(owner,shifted(back,200),[],[later])
  assert.ok(book.lineAvailable(inspection))
  const next={...inspection,from:365,to:485}
  assert.equal(book.lineAvailable(next),false)
  book.remove(owner)
  assert.ok(book.lineAvailable(next))
})

test('mid-leg crossing shorter than one frame has a continuous forbidden interval',()=>{
  const book=isolated()
  book.set('east',[p(-10,0,80),p(10,0,80.01)])
  const walk=[p(0,-10,80),p(0,10,80.01)]
  const seconds=blocked(book,walk)
  assert.ok(seconds<.004)
  assert.equal(book.walkDelay(shifted(walk,120)),0)
})

test('consecutive roadside waits share one delay and can be replaced or released',()=>{
  const book=isolated(),owner={}
  const home=[p(0,0,5),p(0,0,10)]
  const walk=[p(-10,0,0),p(10,0,10)]
  book.set(owner,home)
  assert.equal(book.walkDelay(walk,owner),0)
  book.set('next',[p(0,0,10),p(0,0,20)])
  assert.ok(blocked(book,walk)>15)
  book.set(owner,[p(80,0,5),p(80,0,10)])
  assert.equal(book.walkDelay(walk),0)
  book.remove('next')
  assert.equal(book.walkDelay(shifted(walk,10)),0)
  book.set('idle',[p(0,0,0),p(0,0,Number.MAX_SAFE_INTEGER)])
  assert.ok(book.walkDelay(walk)>1e12)
})

// As in parking-drive, samples alias the same mutable pose.
function drive(start,position,duration=2){
  const pose={x:0,z:0,yaw:0}
  return {start,drive:{duration,sample(t){return Object.assign(pose,position(t))}}}
}

test('a visitor crossing a walk is blocked in both scheduling orders',()=>{
  const book=isolated()
  const car=drive(10,t=>({x:10-10*t,z:0}))
  const walk=[p(0,-10,10),p(0,10,12)]
  book.set('visitor',[],[car])
  blocked(book,walk)
  assert.equal(book.walkDelay([p(-10,2.7,10),p(10,2.7,12)]),0)
  assert.equal(book.walkDelay(walk,'visitor'),0)
  book.set('pedestrian',walk)
  const delay=book.driveDelay(car)
  assert.ok(delay>0)
  assert.equal(book.driveDelay({...car,start:car.start+delay}),0)
  assert.equal(book.driveDelay(car,'pedestrian'),0)
})

test('reverse turnaround and turning body are covered between samples',()=>{
  const book=isolated()
  const reverse=drive(20,t=>({x:11*Math.min(t,.125-t),z:0}),.125)
  book.set('turn',[],[reverse])
  blocked(book,[p(4,0,20.0625)])
  const turn=drive(30,t=>({x:0,z:0,yaw:t*Math.PI/2}),1)
  book.set('turn',[],[turn])
  blocked(book,[p(0,3.4,30.95)])
})

test('a parked car occupies its bay until departure without occupying the next bay',()=>{
  const book=isolated()
  const arrival=drive(40,t=>({x:10*t-20,z:0}))
  const departure=drive(90,t=>({x:-10*t,z:0}))
  const walk=[p(0,-10,50),p(0,10,60)]
  book.set('car',[],[arrival,departure])
  assert.ok(blocked(book,walk)>34)
  assert.equal(book.walkDelay([p(-2,3.5,50),p(2,3.5,60)]),0)
  book.remove('car')
  assert.equal(book.walkDelay(walk),0)
  book.set('walker',walk)
  assert.equal(book.driveDelay(arrival),0)
  assert.equal(book.driveDelay(departure),0)
  assert.ok(book.parkedDelay(arrival,departure)>0)
  assert.equal(book.parkedDelay(arrival,departure,'walker'),0)
})

test('default traffic rejects permanent waits and respects an already timed crossing',()=>{
  const book=new PassageBook()
  assert.equal(book.walkDelay([p(0,-140,0),p(0,-140,Number.MAX_SAFE_INTEGER)]),Infinity)
  assert.equal(book.walkDelay([p(20,-140,0),p(20,-140,Number.MAX_SAFE_INTEGER)]),0)
  const at=safeDeparture(-5,-140,5,-140,0,2)
  assert.ok(Number.isFinite(at))
  assert.equal(streetDelay([p(-5,-140,at),p(-2,-140,at+1.5),p(5,-140,at+5)]),0)
})
