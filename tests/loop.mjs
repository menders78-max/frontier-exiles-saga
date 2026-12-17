// Run real gameplay code inside Chromium with a deterministic step clock.
// No teleportation, unlocks, injected inventory, hit points or instant kills.
import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {strict as assert} from 'node:assert'
execFileSync(process.execPath,['build.mjs','--test'])
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true})
const p=await browser.newPage({viewport:{width:1366,height:768}})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.error(e)})
p.on('console',m=>{if(m.type()==='log')console.log(m.text())})
await p.route('**/frontier.js',r=>r.fulfill({path:resolve('tests/game.js'),contentType:'text/javascript'}))
try{
 await p.goto(pathToFileURL('index.html').href)
 await p.click('[data-act=new]');await p.click('[data-act=begin]')
 await p.waitForSelector('body[data-page=help] .panel')
 const result=await p.evaluate(()=>{
  const {g,ui,act}=window.test,s=g.s
  const get=id=>s.bag.find(i=>i.id===id),qty=id=>get(id)?.n||0
  const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+JSON.stringify({p:g.p,hp:s.hp,t:s.time,bag:s.bag,focus:g.focus?.label}))}
  const tick=(seconds=.05)=>{
   const n=Math.ceil(seconds*30)
   for(let j=0;j<n;j++){g.update(seconds/n);check(s.hp>0,'Gefallen')}
  }
  const point=(x,z)=>({x,z}),dist=b=>Math.hypot(g.p.x-b.x,g.p.z-b.z)
  const face=b=>{s.yaw=Math.atan2(b.x-g.p.x,g.p.z-b.z);g.camera()}
  function walk(x,z,stop=.13){
   const b=point(x,z)
   g.keys.add('KeyW')
   for(let j=0;dist(b)>stop&&j<600;j++){
    face(b);tick(1/30)
   }
   g.keys.clear();check(dist(b)<=stop,'Weg versperrt nach '+x+','+z)
  }
  function gather(x,z){
   const node=g.world.nodes.find(n=>n.x===x&&n.z===z)
   check(node,'Fundort fehlt')
   if(dist(node)>2.8)walk(x,z,1.9)
   face(node);g.interactions()
   check(g.focus?.n===node,'Falsche Ressource '+node.type+' '+x+','+z)
   g.interact();check(!node.mesh.visible,'Nicht geerntet')
  }
  function make(id){
   const n=qty(id)
   ui.show('craft')
   const b=document.querySelector('[data-act="make:'+id+'"]')
   check(b&&!b.disabled,'Rezept gesperrt '+id);act('make:'+id)
   check(qty(id)>n,'Herstellung '+id)
  }
  function place(id,angle=0){
   s.yaw=angle;g.camera();ui.show('build')
   const btn=document.querySelector('[data-act="part:'+id+'"]')
   check(btn&&!btn.disabled,'Bauplan fehlt '+id)
   act('part:'+id);g.preview()
   check(g.plan.valid,id+' '+g.plan.reason)
   g.strike();g.cancel()
   check(g.build.list.at(-1)?.type===id,'Kein Bau '+id)
  }
  const count=()=>s.entities.filter(e=>e.dead).length
  function defeat(enemy){
   check(enemy,'Gegner fehlt')
   for(let j=0;j<320&&!enemy.dead;j++){
    face(enemy)
    if(dist(enemy)>2.55)g.keys.add('KeyW')
    else {g.keys.clear();if(g.delay<=0&&s.stamina>=10)g.strike()}
    tick(.05)
   }
   g.keys.clear()
   check(enemy.dead,'Überlebt '+enemy.type)
   tick(.6)
  }
  tick(.25)
  gather(-1.5,-1.5);gather(1.8,-1.7)
  make('axe');g.quick(0)
  gather(-2.1,-3.3);gather(-2,-4.8)
  make('pick');g.quick(1)
  gather(-1.6,-6.9);gather(2.4,-4.3)
  make('spear');g.quick(2)
  check(s.hand.id==='spear','Ausrüsten')
  console.log('Werkzeuge, Ressourcen und Rezepte OK')
  // An aimed heavy attack against a fleeing deer on the path.
  const deer=s.entities.find(e=>e.type==='deer')
  g.keys.add('ShiftLeft');g.keys.add('KeyW')
  for(let j=0;j<150&&dist(deer)>3.15;j++){face(deer);tick(1/30)}
  g.keys.clear();face(deer);g.strike(true);tick(1)
  check(deer.dead&&qty('meat')>0&&qty('leather')>0,'Jagd')
  walk(3,-9);walk(0,-5);walk(0,0)
  place('fire',Math.PI)
  make('roast');g.consume(get('roast'));check(s.food===100,'Essen')
  console.log('Jagd, Beute, Feuer und Braten OK')
  g.quick(0)
  gather(-3.3,4.7);walk(0,0);gather(5,1.5)
  gather(6.6,-7.3);g.quick(1);gather(4.4,-5.7)
  walk(1,-5);walk(-4,-7);gather(-8,-10);gather(-8,-12)
  walk(-4,-6);walk(0,0);walk(-12,12);walk(-20,23.25)
  place('foundation');place('frame');place('door');place('stairs')
  face(point(-20,20));g.interact()
  check(g.build.list.find(b=>b.type==='door').open,'Tür öffnen')
  walk(-20,20)
  place('window');place('wall',Math.PI/2);place('wall',-Math.PI/2);place('roof')
  console.log('Hütte mit Treppe, Durchgang, Wänden, Fenster und Dach OK')
  walk(-20,24);walk(-16,25)
  tick(86-s.time)
  walk(-9,12);walk(0,0);gather(-1.5,-1.5);g.quick(0);gather(-2.1,-3.3)
  walk(0,0);walk(-9,12);walk(-16,25)
  place('chest')
  g.interact();check(window.test.mode==='chest','Truhe')
  act('in:'+s.bag.indexOf(get('copper')));check(ui.chest.storage.length===1,'Einlagern')
  act('out:0');check(qty('copper')>0,'Auslagern')
  walk(-16,28);walk(-10,22);walk(-6,13);walk(0,0)
  walk(3,-14);walk(22,-33);walk(28,-44)
  console.log('Truhe und Weg nach Grenzwacht OK')
  if(s.time<49)tick(49-s.time)
  for(const enemy of s.entities.filter(e=>e.event===0))defeat(enemy)
  check(s.events[0].wins===1,'Überfall')
  const mara=s.entities.find(e=>e.type==='trader')
  walk(mara.x,mara.z,1.2);face(mara);g.interact()
  check(ui.npc==='trader'&&window.test.mode==='talk','Handel')
  const coins=s.coins;act('quest');act('quest')
  check(s.quests.trader===2&&s.coins===coins+25,'Auftrag')
  act('buy:fiber');act('sell:'+s.bag.indexOf(get('iron')))
  check(s.coins>coins,'Verkauf')
  for(let j=0;j<15;j++)act('buy:fiber')
  for(let j=0;j<2;j++)act('buy:leather')
  make('sword');make('armor')
  g.consume(get('armor'));g.consume(get('sword'))
  check(s.body&&s.hand.id==='sword','Schwert und Rüstung')
  console.log('Überfall, NPC-Auftrag, Kaufen, Verkaufen, Schmiede und Rüstung OK')
  walk(28,-39);walk(22,-33);walk(3,-14);walk(0,0);walk(-12,12);walk(-20,23.25)
  walk(-20,20);walk(-21,21.59)
  place('bed');walk(-21,20);g.interact();check(s.bed,'Schlafplatz')
  walk(-20,20);walk(-20,24);walk(-24,24)
  place('bench');make('bow');make('arrow')
  console.log('Schlafplatz und Werkbank OK')
  tick(Math.max(.1,162-s.time))
  check(s.events[1].active,'Wildnis')
  walk(-20,25);walk(-6,13);walk(0,0);walk(3,-14);walk(-13,-22);walk(-32,-23)
  const wolf=s.entities.find(e=>e.type==='wolf')
  if(dist(wolf)<12)defeat(wolf)
  defeat(s.entities.find(e=>e.event===1))
  check(s.events[1].wins===1,'Aschengrauer')
  walk(-32,-23);walk(-13,-22);walk(-31,-54)
  tick(Math.max(.1,282-s.time))
  walk(-33,-75);walk(-33,-82);walk(-35,-86)
  check(s.events[2].studied,'Runen')
  defeat(s.entities.find(e=>e.event===2))
  check(s.events[2].wins===1&&qty('relic')===1,'Ruine')
  ui.show('bag');ui.selection=s.bag.indexOf(s.hand);act('upgrade')
  check(!qty('relic')&&s.hand.dur===s.hand.max,'Veredeln')
  check(s.xp.every(n=>n>0),'Erfahrungsbereiche')
  ui.show('pause');ui.save(false)
  return {wins:s.events.map(e=>e.wins),xp:s.xp,buildings:g.build.list.length,location:g.p.toArray(),time:s.time}
 })
 console.log('Durchlauf',result)
 await p.reload();await p.click('[data-act=load]')
 await p.waitForSelector('body[data-page=pause] .panel')
 assert.deepEqual(await p.evaluate(()=>test.g.s.xp),result.xp)
 assert.equal(await p.evaluate(()=>test.g.build.list.length),result.buildings)
 assert.deepEqual(await p.evaluate(()=>test.g.p.toArray()),result.location)
 console.log('Spielstand nach dem Durchlauf wiederhergestellt')
 // Isolated fixtures, separated from the loop above. Use the saved equipment.
 const extra=await p.evaluate(()=>{
  const {g,ui,act}=test,s=g.s
  const get=id=>s.bag.find(i=>i.id===id)
  const check=(v,msg)=>{if(!v)throw Error(msg)}
  const tick=n=>{for(let i=0;i<n;i++)g.update(1/30)}
  const move=(x,z)=>g.p.set(x,g.ground(x,z),z)
  move(-35,-86)
  const deer=s.entities.find(e=>e.type==='deer')
  Object.assign(deer,{hx:-34.28,hz:-94,x:-34.28,z:-94,hp:40,dead:0})
  s.yaw=0;s.pitch=.065
  g.consume(get('bow'));g.right=true;tick(2)
  check(g.aim,'Zielen')
  const arrows=get('arrow').n
  g.strike();tick(16)
  check(get('arrow').n===arrows-1&&deer.hp<40,'Pfeil und Treffer')
  ui.show('bag');ui.selection=s.bag.indexOf(get('bow'));act('repair')
  check(get('bow').dur===get('bow').max,'Reparatur')
  move(35,45);g.right=false
  const water=get('water').n;g.interact()
  check(get('water').n>water,'See')
  s.hour=23.999;s.nextWeather=s.time+.01;s.weather='clear';tick(4)
  check(s.hour<1&&s.weather!=='clear','Wetter und Mitternacht')
  const before=s.water
  s.profile='Entspannt';tick(30);const mild=before-s.water
  const after=s.water;s.profile='Herausfordernd';tick(30)
  check(after-s.water>mild*2,'Profile')
  g.injure(150);check(!s.hp,'Tod')
  ui.show('dead');act('respawn')
  check(s.hp===100&&s.bed.x===g.p.x&&s.bed.z===g.p.z,'Rückkehr')
  ui.show('pause')
  return {weather:s.weather,bed:s.bed,arrows:get('arrow').n}
 })
 console.log('Zusatzszenarien mit Testdaten bestanden',extra)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
