import {actor} from './models.js'
import {add,level,protection,profiles} from './inventory.js'

export const people={
 trader:{name:'Mara',role:'Händlerin',line:'Die Furt im Süden führt zum See. Für den nächsten Treck fehlen mir noch Beeren.',want:'berries',amount:4,goods:['berries','water','herb','roast','fiber','leather','torch','arrow']},
 smith:{name:'Torven',role:'Schmied',line:'Das beste Eisen liegt im Westen, tief im Stein. Am Amboss hier kannst du deine Funde verarbeiten.',want:'iron',amount:3,goods:['axe','pick','spear','sword','armor','iron','copper']},
 hunter:{name:'Edda',role:'Jägerin',line:'Im Wald westlich von hier ziehen die Hirsche. Bringst du mir Häute für die Wintermäntel?',want:'leather',amount:2,goods:['bow','arrow','spear','meat','leather']},
 guard:{name:'Brand',role:'Wache',line:'Die Räuber im Südosten werden mutiger. Für unsere Barrikaden brauchen wir gutes Holz.',want:'wood',amount:6},
 traveler:{name:'Iven',role:'Reisender',line:'Im Nordwesten hörte ich ein Singen aus den alten Steinen. Ich gehe erst weiter, wenn meine Wunden heilen.',want:'herb',amount:3}
}
export const enemies={
 deer:{name:'Hirsch',hp:40,speed:3.7,dmg:0,range:0},
 wolf:{name:'Grauwolf',hp:58,speed:3,dmg:12,range:2},
 alpha:{name:'Der Aschengraue',hp:150,speed:3.6,dmg:22,range:2.6},
 bandit:{name:'Wegelagerer',hp:80,speed:2.6,dmg:15,range:2.4},
 guardian:{name:'Hüter der Schwelle',hp:220,speed:2.1,dmg:30,range:3.2}
}
export const incidents=[
 {name:'Überfall am Dorf',place:'village',goal:'Vertreibe die beiden Angreifer',reward:'45 Silber und 4 Eisen',type:'bandit',n:2,first:48},
 {name:'Gefahr in der Wildnis',place:'forest',goal:'Erlege den Aschengrauen',reward:'30 Silber und 5 Leder',type:'alpha',n:1,first:160},
 {name:'Erwachen der Alten',place:'ruins',goal:'Besiege den Hüter · Der Steinkreis schwächt ihn',reward:'Herzsplitter und 6 Kupfer',type:'guardian',n:1,first:280}
]
const seeds=[['trader',-3,1],['smith',4,-3],['hunter',-4,-4],['guard',1,5],['traveler',5,3],
 ['deer',5,-11],['deer',-27,-9],['deer',-46,-28],['deer',-52,-13],['deer',16,29],['deer',-81,0],['deer',53,-76],
 ['wolf',-42,-32],['wolf',-73,32],['wolf',-29,52],['wolf',72,-66],['wolf',0,78],['wolf',-88,72],
 ['bandit',63,21],['bandit',69,18],['bandit',56,12],['bandit',94,-31],['guardian',-35,-90]]
function record(type,x,z,event=-1){
 return {type,x,z,hx:x,hz:z,event,hp:enemies[type]?.hp??100,angle:0,dead:0}
}
export function populate(g){
 const s=g.s
 if(!s.entities.length){
  const v=g.place('village')
  for(let [type,x,z] of seeds) {
   if(people[type]){x+=v.x;z+=v.z}
   s.entities.push(record(type,x,z))
  }
  s.events=incidents.map(d=>({active:false,next:d.first,wins:0}))
 }
 g.actors=[]
 for(const e of s.entities)spawn(g,e)
}
function spawn(g,e){
 const mesh=actor(e.type)
 g.scene.add(mesh)
 mesh.visible=!e.dead
 mesh.position.set(e.x,g.ground(e.x,e.z),e.z)
 const a={e,mesh,cool:0,swing:0,hit:0,aggro:0}
 g.actors.push(a)
 return a
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
function tickEvents(g){
 const s=g.s
 s.events.forEach((v,i)=>{
  const d=incidents[i],p=g.place(d.place)
  if(!v.active&&s.time>=v.next){
   v.active=true;v.end=s.time+210
   if(i===2)v.studied=false
   for(let j=0;j<d.n;j++){
    const e=record(d.type,p.x+(j?4:-4),p.z+(i===0?13:1),i)
    s.entities.push(e);spawn(g,e)
   }
   g.note(d.name+' · '+p.name+'  [M]',6);g.sound('event')
  }
  if(!v.active)return
  const won=!s.entities.some(e=>e.event===i&&!e.dead)
  if(i===2&&!won&&!v.studied&&distance(g.p,p)<=6){
   v.studied=true
   g.xp(7,25)
   g.note('Die Runen im Kreis entziehen dem Hüter Kraft. Seine Treffer sind nun schwächer.',6)
   g.sound('event')
  }
  if(won||v.end<=s.time){
   v.active=false;v.next=s.time+240
   // Actor prototypes share geometry and materials, including across events.
   for(const a of g.actors.filter(a=>a.e.event===i))g.scene.remove(a.mesh)
   g.actors=g.actors.filter(a=>a.e.event!==i)
   s.entities=s.entities.filter(e=>e.event!==i)
   if(won){
    v.wins++
    s.coins+=[45,30,0][i]
    add(s.bag,['iron','leather','copper'][i],[4,5,6][i],92)
    if(i===2)add(s.bag,'relic',1,100)
    g.note('Erfolg · '+d.reward,6);g.sound('event')
   }else g.note('Ereignis verstrichen · '+d.name)
  }
 })
}
export function hurt(g,a,dmg){
 const e=a.e,d=enemies[e.type],s=g.s
 if(!d||e.dead)return
 e.hp=Math.max(0,e.hp-dmg)
 a.hit=.24;a.aggro=10
 g.float(a.mesh.position,'−'+dmg);g.sound('hit')
 g.xp(0,4)
 if(e.hp===0){
  a.mesh.visible=false;e.dead=s.time+110
  const q=40+Math.floor(Math.random()*60)
  if(e.type==='bandit'){
   s.coins+=12;add(s.bag,'iron',2,q);g.note('+12 Silber · +2 Eisenerz')
  }else if(e.type==='guardian'&&e.event===-1){
   add(s.bag,'relic',1,100);g.note('Herzsplitter geborgen · Ausrüstung veredeln')
  }else if(e.type!=='guardian'){
   const n=2+Math.floor((level(s.xp[3])-1)/2)
   add(s.bag,'leather',n,q);add(s.bag,'meat',n,q)
   g.xp(3,25);g.note('+'+n+' Leder · +'+n+' Fleisch')
  }
  g.xp(0,18)
 }
}
export function updateActors(g,dt){
 tickEvents(g)
 const s=g.s
 const raid=s.events[0].active
 const villagers=raid?g.actors.filter(a=>people[a.e.type]):[]
 const attackers=raid?g.actors.filter(a=>a.e.event===0&&!a.e.dead):[]
 const closestTo=(a,targets)=>targets.reduce((best,b)=>!best||distance(a.e,b.e)<distance(a.e,best.e)?b:best,null)
 g.target=null
 let closest=Infinity
 for(const a of g.actors){
  const {mesh,e}=a,d=enemies[e.type]
  // The event takes the place of the usual sentinel, including on reload.
  if(e.type==='guardian'&&e.event===-1&&s.events[2].active){
   e.dead=s.time+110;mesh.visible=false;continue
  }
  if(e.dead){
   if(s.time<e.dead||e.event>=0)continue
   e.dead=0;e.hp=d?.hp??100;e.x=e.hx;e.z=e.hz;a.swing=0;a.aggro=0
  }
  const dx=g.p.x-e.x,dz=g.p.z-e.z,dist=Math.hypot(dx,dz)
  mesh.visible=dist<100
  if(!mesh.visible&&e.event!==0&&!(raid&&!d))continue
  let tx=e.hx,tz=e.hz,speed=0
  a.cool-=dt;a.hit-=dt;a.aggro-=dt
  const phase=e.hx*4+e.hz
  const flee=e.type==='deer'&&(dist<4||a.aggro>0)&&dist<16
  const home=Math.hypot(e.x-e.hx,e.z-e.hz)
  if(home>(e.type==='guardian'?18:32)){a.returning=true;a.aggro=0}
  if(home<7)a.returning=false
  const chase=d?.dmg&&!a.returning&&(dist<(a.aggro>0?24:12)||dist<18&&e.event>=0)&&g.clearPath?.(mesh.position,g.p)!==false
  if(d&&dist<closest&&(dist<8||chase||a.aggro>0)){g.target=a;closest=dist}
  const guard=e.type==='guard'
  const opponent=chase?null:guard?closestTo(a,attackers):e.event===0&&!a.returning?closestTo(a,villagers):null
  if(a.returning&&d){
   speed=d.speed*.8
  }else if(flee){
   tx=e.x-dx;tz=e.z-dz;speed=d.speed
  }else if(chase||opponent){
   const target=opponent?.e||g.p
   tx=target.x;tz=target.z
   if(chase)a.aggro=Math.max(a.aggro,2)
   if(distance(e,target)>(guard?2.3:d.range*.82))speed=guard?2.4:d.speed
   else if(a.cool<=0&&!a.swing){
    a.swing=.001;a.cool=e.type==='guardian'?2.9:1.9
    a.aim=Math.atan2(tx-e.x,e.z-tz)
    a.opponent=opponent
   }
  }else if(!d&&raid){
   // Withdraw to the northern side of the square while Brand intercepts.
   tx=e.hx;tz=g.place('village').z-6
   speed=1.6
  }else if(!d){
   e.hp=Math.min(100,e.hp+dt*2)
   const night=s.hour<6||s.hour>=20
   tx+=Math.sin(phase+s.hour*.8)*(night?1:3)
   tz+=Math.cos(phase+s.hour*.8)*(night?1:3)+(night?-2:0)
   speed=dist>2.7?.9:0
   if(!speed){tx=g.p.x;tz=g.p.z}
  }else{
   const radius=e.type==='guardian'?2:5
   tx+=radius*Math.cos(phase+s.time*.15);tz+=radius*Math.sin(phase+s.time*.15)
   speed=.86
  }
  if(a.swing){
   speed=0
   let prev=a.swing
   a.swing+=dt/(e.type==='guardian'?1.5:1)
   const impact=prev<.63&&a.swing>=.63
   if(impact&&a.opponent&&raid){
    const target=a.opponent
    // NPCs can wound one another. Only the player can finish a raider.
    if(!target.e.dead&&distance(e,target.e)<2.8&&g.clearPath?.(mesh.position,target.mesh.position)!==false){
     target.hit=.24
     if(guard)target.e.hp=Math.min(target.e.hp,Math.max(14,target.e.hp-5))
     else target.e.hp=Math.max(1,target.e.hp-3)
     if(dist<15)g.sound('block')
    }
   }else if(impact&&!a.opponent&&d&&dist<d.range+.4&&!g.roll&&Math.cos(a.aim-Math.atan2(dx,-dz))>0&&g.clearPath?.(mesh.position,g.p)!==false){
    let dmg=d.dmg*(1-protection(s.body)/100)*(.7+.3*profiles[s.profile])
    if(e.event===2&&s.events[2].studied)dmg*=.65
    if(g.block&&s.stamina>=10){
     s.stamina-=10;dmg*=.16;g.sound('block')
    }else if(s.body)g.wear('body')
    g.injure(Math.round(dmg))
   }
   if(a.swing>=1)a.swing=0
  }
  const angle=a.swing?a.aim:Math.atan2(tx-e.x,e.z-tz)
  if(Math.hypot(tx-e.x,tz-e.z)<.35)speed=0
  if(a.hit>0)speed=0
  e.angle=angle
  if(speed){
   for(const offset of [0,1.15,-1.15]){
    const x=e.x+Math.sin(angle+offset)*speed*dt,z=e.z-Math.cos(angle+offset)*speed*dt
    if(!g.collides(x,z,g.ground(e.x,e.z))){e.x=x;e.z=z;break}
   }
  }
  // Keep approaching groups readable instead of letting two attackers overlap.
  if(dist<24||e.event===0){
   for(const other of g.actors){
    const b=other.e
    if(b===e||b.dead||Math.abs(b.x-e.x)>1.2||Math.abs(b.z-e.z)>1.2)continue
    const gap=distance(e,b)
    if(gap>=1.2)continue
    const push=Math.min(dt*1.3,(1.2-gap)*.5)
    const x=e.x+(gap?(e.x-b.x)/gap:1)*push,z=e.z+(gap?(e.z-b.z)/gap:0)*push
    if(!g.collides(x,z,g.ground(e.x,e.z))){e.x=x;e.z=z}
   }
  }
  mesh.position.set(e.x,g.ground(e.x,e.z),e.z)
  mesh.rotation.y=-angle;mesh.rotation.x=a.hit>0?.16:0
  if(mesh.visible)mesh.userData.pose(s.time+phase,Math.min(1,speed/3),a.swing,false,0)
 }
}
