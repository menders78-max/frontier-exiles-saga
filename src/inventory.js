// Balancing and stack rules. Quality is a weighted mean when stacks merge.
export const skills = ['Kampf','Holzfällerei','Bergbau','Jagen','Sammeln','Handwerk','Baukunst','Erkundung']
export const profiles = {Entspannt:0.55, Ausgewogen:1, Herausfordernd:1.55}
export const items = {}
function item(id,name,icon,desc,price,extras={}) { items[id]={name,icon,desc,price,...extras} }
item('wood','Holz','Logs','Für Griffe, Feuer und den Hausbau.',2)
item('stone','Stein','Mountain','Ein harter, scharfkantiger Brocken.',2)
item('fiber','Pflanzenfasern','Wheat','Lässt sich zu festen Schnüren drehen.',2)
item('herb','Heilkraut','Leaf','Frisch zerkaut lindert es Schmerzen.',5,{heal:22})
item('iron','Eisenerz','Anvil','Dunkle Adern im Fels. Mit Spitzhacke ernten.',7)
item('copper','Kupfererz','Gem','Weiches Metall für Beschläge. Benötigt Spitzhacke.',6)
item('leather','Leder','Proportions','Tierhaut für geschmeidige Rüstung.',8)
item('meat','Rohes Fleisch','Beef','Am Feuer zu einem Braten garen.',4)
item('berries','Waldbeeren','Cherry','Saftige Früchte gegen Hunger und Durst.',3,{food:16,drink:6})
item('water','Quellwasser','Droplet','Ein kühler Schluck aus dem Grenzland.',2,{drink:46})
item('roast','Braten','Drumstick','Sättigt und gibt neue Kraft.',12,{food:54,heal:24,cost:{meat:1},station:'fire'})
item('relic','Herzsplitter','Diamond','Aus dem Kern des Wächters. Verstärkt Ausrüstung.',70)
function tool(id,name,icon,desc,price,damage,reach,dur,cost,station) {
 item(id,name,icon,desc,price,{slot:'hand',damage,reach,dur,cost,station})
}
tool('axe','Steinbeil','Axe','Doppelter Holzertrag. Auch im Kampf nützlich.',12,16,2.6,55,{wood:2,stone:2,fiber:1})
tool('pick','Spitzhacke','Pickaxe','Für Erzadern und doppelten Steinertrag.',15,14,2.6,60,{wood:2,stone:3,fiber:1})
tool('spear','Speer','MoveUpRight','Große Reichweite, leicht herzustellen.',17,23,3.8,60,{wood:3,stone:2,fiber:2})
tool('bow','Bogen','BowArrow','Verbraucht einen Pfeil pro Schuss. Rechts zielen.',30,31,43,80,{wood:4,fiber:4},'bench')
item('arrow','Pfeil','ArrowUpRight','Munition für den Bogen.',1,{cost:{wood:1,stone:1,fiber:1},count:8})
tool('sword','Eisenschwert','Sword','Eine ausgewogene Klinge aus Grenzstahl.',48,36,3,100,{iron:4,wood:1,copper:1},'forge')
item('armor','Lederrüstung','Shield','Verringert erlittenen Schaden.',42,{slot:'body',dur:85,cost:{leather:3,fiber:4},station:'bench'})
tool('torch','Fackel','Flame','Erhellt die Nacht und spendet Wärme.',7,10,2.4,40,{wood:1,fiber:1})
export const recipes=Object.keys(items).filter(id=>items[id].cost)
export const level=xp=>1+Math.floor(xp/50)
export function train(s,index,amount) {
 const before=level(s.xp[index])
 s.xp[index]+=amount
 if(level(s.xp[index])>before) return skills[index]+' · Stufe '+level(s.xp[index])
}
export const factor=q=>0.65+q*0.007
export const damage=i=>i?Math.round(items[i.id].damage*factor(i.q)):9
export const protection=i=>i?Math.round(30*factor(i.q)):0
export const count=(bag,id)=>bag.find(i=>i.id===id)?.n||0
export const enough=(bag,cost)=>Object.entries(cost).every(([id,n])=>count(bag,id)>=n)
export function add(bag,id,n=1,q=50,wear) {
 const def=items[id]
 let i=!def.dur&&bag.find(i=>i.id===id)
 if(i) {
  i.q=Math.round((i.q*i.n+q*n)/(i.n+n)); i.n+=n
 } else {
  i={id,n,q}
  if(def.dur) { i.max=Math.round(def.dur*factor(q)); i.dur=wear??i.max }
  bag.push(i)
 }
 return i
}
export function take(bag,i,n=1) {
 if(!i||i.n<n||!bag.includes(i))return false
 if((i.n-=n)===0)bag.splice(bag.indexOf(i),1)
 return true
}
export function pay(bag,cost) {
 if(!enough(bag,cost))return false
 for(const [id,n] of Object.entries(cost))take(bag,bag.find(i=>i.id===id),n)
 return true
}
export function quality(s,cost) {
 let sum=0,total=0
 for(const [id,n] of Object.entries(cost)){
  sum+=n*(s.bag.find(i=>i.id===id)?.q||0);total+=n
 }
 return Math.min(100,Math.round(sum/total)+2*(level(s.xp[5])-1))
}
export function craft(s,id) {
 const d=items[id], q=quality(s,d.cost)
 if(!pay(s.bag,d.cost))return
 return add(s.bag,id,d.count||1,q)
}
export function use(s,i) {
 const d=items[i.id]
 if(d.slot){
  if(!i.dur)return 'Zuerst reparieren.'
  const old=s[d.slot]
  s[d.slot]=s[d.slot]===i?null:i
  if(old&&old!==i)old.equipped=false
  i.equipped=!!s[d.slot]
 } else if(d.food||d.drink||d.heal){
  take(s.bag,i)
  for(const [attr,v] of [['hp',d.heal],['food',d.food],['water',d.drink]])if(v)s[attr]=Math.min(100,s[attr]+v*factor(i.q))
  s.bless=30
 } else return d.desc
}
export function wear(s,slot='hand',amount=1){
 const i=s[slot]
 if(i&&(i.dur=Math.max(0,i.dur-amount))===0){
  i.equipped=false;s[slot]=null
  return i
 }
}
export function initial(name,look,profile) {
 const bag=[]
 for(const [id,n] of Object.entries({berries:4,water:3,herb:2,wood:2,fiber:2,stone:1}))add(bag,id,n)
 return {version:1,name,look,profile,bag,coins:20,hand:null,body:null,hp:100,stamina:100,food:86,water:85,bless:0,
  xp:skills.map(()=>0),slots:['axe','pick','spear','bow','torch','herb','berries','water'],
  time:0,hour:8,weather:'clear',nextWeather:105,found:[],depleted:{},quests:{},events:[],entities:[],
  bed:null,x:0,z:0,yaw:0,pitch:0.115,buildings:[],pin:null}
}
