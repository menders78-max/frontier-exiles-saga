import {strict as assert} from 'node:assert'
import {initial,add,count,craft,items,recipes,use,wear,damage,protection,train,level} from '../src/inventory.js'
import {validate} from '../src/save.js'
import {populate} from '../src/inhabitants.js'
import {places} from '../src/world.js'
import {Scene} from 'three'
const look={body:'f',hair:'#39241d',style:'long',skin:'#bd875f',cloth:'#425353'}
const s=initial('Alva',look,'Ausgewogen')
s.bag=[]
add(s.bag,'wood',2,80);add(s.bag,'wood',2,40)
assert.equal(s.bag[0].q,60)
const before=structuredClone(s.bag)
assert.equal(craft(s,'pick'),undefined)
assert.deepEqual(s.bag,before)
for(const id of recipes){
 const pair=[15,93].map(q=>{
  s.bag=[]
  for(const [k,n] of Object.entries(items[id].cost))add(s.bag,k,n,q)
  const gear=craft(s,id)
  assert.equal(gear.q,q)
  assert.equal(s.bag.length,1)
  assert.equal(count(s.bag,id),items[id].count||1)
  return gear
 })
 if(items[id].dur){
  assert(pair[1].max>pair[0].max)
  const value=id==='armor'?protection:damage
  assert(value(pair[1])>value(pair[0]))
  const slot=items[id].slot
  use(s,pair[1]);assert.equal(s[slot],pair[1])
  wear(s,slot,200);assert.equal(s[slot],null)
  assert(use(s,pair[1]));assert.equal(s[slot],null)
 }
}
s.xp.forEach((_,j)=>{train(s,j,49);assert.equal(level(s.xp[j]),1);train(s,j,1);assert.equal(level(s.xp[j]),2)})
populate({s,scene:new Scene(),place:id=>places.find(p=>p.id===id),ground:()=>0})
validate(JSON.parse(JSON.stringify(s)))
for(const change of [s=>s.x=136,s=>s.profile='x',s=>s.look.body='x',s=>s.bag[0].id='x',s=>s.bag[0].n=-2,s=>s.entities[0].dead=900,s=>s.events=[],s=>s.slots[2]='x',s=>s.buildings=[{type:'chest',x:1,y:3,z:4,rot:0}]]){
 const bad=structuredClone(s);change(bad);assert.throws(()=>validate(bad))
}
console.log('Rezepte, Qualität, Verschleiß, Erfahrung, Stapel und Importprüfung bestanden')
