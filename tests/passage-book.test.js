import test from 'node:test'
import assert from 'node:assert/strict'
import { PassageBook } from '../src/harbor/passage-book.ts'
import { safeDeparture, streetDelay } from '../src/harbor/inspection-traffic.ts'

const p=(x,z,at)=>({x,z,at})
const shifted=(path,seconds)=>path.map(a=>({...a,at:a.at+seconds}))
const isolated=()=>new PassageBook(()=>0)
function blocked(book,walk){
  const delay=book.walkDelay(walk)
  assert.ok(delay>0&&Number.isFinite(delay))
  assert.equal(book.walkDelay(shifted(walk,delay)),0)
  return delay
}

test('faster follower and oncoming walker cannot pass through a reserved path',()=>{
  const book=isolated()
  book.set('lead',[p(0,0,100),p(40,0,120)])
  blocked(book,[p(0,0,104),p(40,0,114)])
  blocked(book,[p(40,0,100),p(0,0,120)])
  assert.equal(book.walkDelay([p(0,0,102),p(40,0,122)]),0)
  assert.equal(book.walkDelay([p(40,2.71,100),p(0,2.71,120)]),0)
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
