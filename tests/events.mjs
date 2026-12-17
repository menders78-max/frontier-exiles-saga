import {strict as assert} from 'node:assert'
import {Scene,Vector3} from 'three'
import {incidents,populate,hurt,updateActors,enemies} from '../src/inhabitants.js'
import {initial,count} from '../src/inventory.js'
import {places} from '../src/world.js'
import {validate} from '../src/save.js'

const look={body:'m',hair:'#39241d',style:'knot',skin:'#bd875f',cloth:'#425353'}
function world(s=initial('Test',look,'Ausgewogen')){
 const g={
  s,p:new Vector3(0,0,0),scene:new Scene(),place:id=>places.find(p=>p.id===id),
  ground:()=>0,collides:()=>false,notes:[],sound(){},float(){},
  note(text){g.notes.push(text)},xp(i,n){s.xp[i]+=n},injure(n){s.hp-=n},
  tick(seconds){
   for(let t=0;t<Math.round(seconds*30);t++){s.time+=1/30;updateActors(g,1/30)}
  },
  at(id,dx=0,dz=0){const p=g.place(id);g.p.set(p.x+dx,0,p.z+dz)},
  start(index){s.time=incidents[index].first;g.tick(.1);assert(s.events[index].active)},
  targets:index=>g.actors.filter(a=>a.e.event===index),
  kill(index){for(const a of g.targets(index))hurt(g,a,a.e.hp);g.tick(.1)}
 }
 populate(g)
 return g
}
{
 const g=world(),s=g.s
 g.start(0)
 const guard=g.actors.find(a=>a.e.type==='guard')
 assert.equal(g.targets(0).length,2)
 g.tick(10)
 assert(guard.e.hp<100,'Brand must receive hits')
 assert(g.targets(0).some(a=>a.e.hp<80),'Brand defends the village')
 assert.equal(s.coins,20)
 g.kill(0)
 assert.equal(s.events[0].wins,1)
 assert.equal(s.coins,20+2*12+45)
 assert.equal(count(s.bag,'iron'),8)
 assert.equal(g.targets(0).length,0)
 assert(s.xp[0]>0)
 g.start(1)
 g.kill(1)
 assert.equal(s.events[1].wins,1)
 assert.equal(s.coins,20+2*12+45+30)
 assert.equal(count(s.bag,'leather'),7)
 assert.equal(count(s.bag,'meat'),2)
 assert(s.xp[3]>0)
 g.at('ruins')
 g.start(2)
 assert(s.events[2].studied)
 assert.equal(s.xp[7],25)
 const oneGuardian=h=>assert.equal(h.actors.filter(a=>a.e.type==='guardian'&&!a.e.dead).length,1)
 oneGuardian(g)
 const reloaded=world(validate(JSON.parse(JSON.stringify(s))))
 reloaded.at('ruins')
 reloaded.tick(3)
 oneGuardian(reloaded)
 assert.equal(reloaded.s.xp[7],25)
 assert.equal(reloaded.s.hp,80)
 reloaded.kill(2)
 assert.equal(reloaded.s.events[2].wins,1)
 assert.equal(count(reloaded.s.bag,'copper'),6)
 assert.equal(count(reloaded.s.bag,'relic'),1)
}
{
 const g=world(),s=g.s
 g.start(0)
 s.time=s.events[0].end
 g.tick(.1)
 assert(!s.events[0].active)
 assert.equal(s.events[0].wins,0)
 assert.equal(s.coins,20)
 assert.equal(g.targets(0).length,0)
 s.time=s.events[0].next
 g.tick(.1)
 assert.equal(g.targets(0).length,2)
}
{
 const g=world(),s=g.s
 const wolf=g.actors.find(a=>a.e.type==='wolf')
 g.tick(.5)
 assert.notEqual(wolf.e.x,wolf.e.hx)
 g.p.set(wolf.e.x+6,0,wolf.e.z)
 g.tick(.7)
 assert(wolf.mesh.position.distanceTo(g.p)<5)
 g.p.set(wolf.e.x+1,0,wolf.e.z)
 g.tick(.2)
 assert(wolf.swing)
 g.clearPath=()=>false
 g.tick(1)
 assert.equal(s.hp,100,'no hit through wall')
 g.clearPath=()=>true
 g.block=true
 g.tick(2)
 assert.equal(s.hp,98)
 assert.equal(s.stamina,90)
 g.block=false;g.roll=.5
 g.tick(2)
 assert.equal(s.hp,98)
 g.roll=0
 g.tick(2)
 assert.equal(s.hp,98-enemies.wolf.dmg)
 wolf.e.x=wolf.e.hx+34
 wolf.e.z=wolf.e.hz
 g.p.set(wolf.e.x+3,0,wolf.e.z)
 g.tick(2)
 assert(wolf.e.x<wolf.e.hx+32,'wolf returns home')
}
console.log('Ereignisse bestanden · Dorfverteidigung, Wildnis, Ruinenkreis, Laden, Fristablauf, Belohnungen, Patrouille, Verfolgung, Blocken, Ausweichen und Sichtkontakt')
