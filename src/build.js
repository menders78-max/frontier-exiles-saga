import * as T from 'three'
import {kits} from './build-models.js'

/**
 * B opens the recipe menu. R cycles quarter turns, or foundation edges for walls
 * and stairs. Left click commits the preview, Esc clears it, X dismantles.
 * The controller charges the recipe only after place() returns a record.
 *
 * A saved record stores its world-space socket, never a mesh reference. The
 * foundation's y coordinate is the finished floor. A wall's origin is the
 * centre of its bottom edge. Rotations advance from +Z towards +X.
 * Door and stair records share their wall's socket. Doors carry an open flag,
 * stairs store their terrain drop, and each chest owns its own storage array.
 */
export const parts={
 foundation:{name:'Fundament',cost:{wood:4,stone:3}},
 wall:{name:'Holzwand',cost:{wood:3}},
 frame:{name:'Türrahmen',cost:{wood:3}},
 door:{name:'Holztür',cost:{wood:2,fiber:1}},
 window:{name:'Fensterwand',cost:{wood:3}},
 roof:{name:'Giebeldach',cost:{wood:4,fiber:3}},
 stairs:{name:'Treppe',cost:{wood:2}},
 fire:{name:'Lagerfeuer',cost:{wood:2,stone:2}},
 bench:{name:'Werkbank',cost:{wood:4,stone:1}},
 forge:{name:'Schmiede',cost:{stone:6,wood:3}},
 chest:{name:'Lagertruhe',cost:{wood:3,fiber:1}},
 bed:{name:'Schlafplatz',cost:{wood:2,fiber:3}}
}
const {abs,max,min,hypot}=Math
const dirs=[[0,1],[1,0],[0,-1],[-1,0]]
const quarter=Math.PI/2
const wall=t=>t==='wall'||t==='frame'||t==='window'
const edge=t=>wall(t)||t==='stairs'
const furniture={fire:[.72,.72],bench:[.94,.5],forge:[.84,.85],chest:[.65,.43],bed:[.55,1.12]}
const size={...furniture,foundation:[2,2],roof:[2,2],stairs:[.91,.84],frame:[2,.13],wall:[2,.13],window:[2,.13],door:[.74,.06]}
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const sign=t=>Math.sign(t)*Math.floor(abs(t)*4+.5)/4
// Axis-aligned footprints. Edge records use their socket as origin, even for stairs.
function box(r){
 const [x,z]=dirs[r.rot], offset=r.type==='stairs'?.84:0
 const [w,d]=size[r.type]
 return {x:r.x+x*offset,z:r.z+z*offset,w:x?d:w,d:x?w:d}
}
function touches(a,b,gap=0){return abs(a.x-b.x)<a.w+b.w+gap&&abs(a.z-b.z)<a.d+b.d+gap}
function distanceTo(a,p){return hypot(max(0,abs(a.x-p.x)-a.w),max(0,abs(a.z-p.z)-a.d))}
const onEdge=(r,f)=>abs(r.x-f.x)+abs(r.z-f.z)===2&&(r.x===f.x||r.z===f.z)
const inside=(r,f)=>abs(r.x-f.x)<=2&&abs(r.z-f.z)<=2
const socket=(base,rot,n=2)=>({x:base.x+n*dirs[rot][0],z:base.z+n*dirs[rot][1],y:base.y,rot})
const closest=(rows,target)=>rows.reduce((best,row)=>!best||dist(row,target)<dist(best,target)?row:best,null)

export function createBuilding(scene,height,obstacles=[]){
 const kit=kits(), list=[], meshes=new Map()
 const group=new T.Group()
 group.name='Grenzland · Lager'
 scene.add(group)
 let ghost=null, rotation=0, plan=null, time=0
 const light=new T.PointLight(0xff9243,0,6)
 group.add(light)
 const api={preview,rotate,place,cancel,near,remove,toggle,blocked,floor,save,load,update,covers,list,reason:''}
 function covers(p){
  return list.some(b=>abs(p.x-b.x)<2.65&&abs(p.z-b.z)<2.65&&distanceTo(box(b),p)<.47)
 }
 function pose(r,m){
  m.position.set(r.x,r.y,r.z)
  m.rotation.y=r.rot*quarter
  if(r.type==='door'){
   m.translateX(-.732)
   if(r.open)m.rotation.y-=quarter
  }
  if(r.type==='stairs')m.scale.y=r.scale??1
 }
 function insert(r){
  const m=kit.make(r.type)
  pose(r,m)
  group.add(m)
  list.push(r)
  meshes.set(r,m)
  return r
 }
 function erase(r){
  group.remove(meshes.get(r))
  meshes.delete(r)
  list.splice(list.indexOf(r),1)
 }
 function preview(type,player,forward,missing=''){
  if(ghost?.name!==type){
   if(ghost)group.remove(ghost)
   ghost=kit.make(type,true)
   ghost.name=type
   group.add(ghost)
  }
  const reach=type==='foundation'?3.25:furniture[type]?1.97:2.68
  const p={x:sign(player.x+forward.x*reach),z:sign(player.z+forward.z*reach)}
  const bases=list.filter(b=>b.type==='foundation')
  const base=closest(bases,p)
  const r={...p,type,rot:rotation,y:height(p.x,p.z)}
  function show(reason=missing){
   pose(r,ghost)
   ghost.material=kit.ghost[reason?0:1]
   plan=reason?null:r
   return {valid:!reason,reason}
  }
  if(type==='foundation'){
   if(base&&dist(base,p)<6.65){
    // Align adjacent tiles to a common floor level and half-edge grid.
    const dx=Math.round((p.x-base.x)/4), dz=Math.round((p.z-base.z)/4)
    if(!dx&&!dz)return show('Fundament bereits belegt')
    r.x=base.x+4*dx;r.z=base.z+4*dz;r.y=base.y
   }
   const levels=[]
   for(const a of [-2,0,2])for(const b of [-2,0,2])levels.push(height(r.x+a,r.z+b))
   if(!base||dist(base,p)>=6.65)r.y=max(...levels)+.52
   if(max(...levels)>r.y-.01||r.y-min(...levels)>1.4)return show('Der Hang ist zu steil')
   if(bases.some(f=>touches(box(r),box(f))))return show('Fundament bereits belegt')
   if(list.some(f=>(f.type==='stairs'||furniture[f.type])&&touches(box(r),box(f))))return show('Bauplatz belegt')
  }else if(type==='door'){
   const frame=closest(list.filter(b=>b.type==='frame'),p)
   if(!frame||dist(player,frame)>5.5)return show('Zuerst einen Türrahmen bauen')
   Object.assign(r,{x:frame.x,z:frame.z,y:frame.y,rot:(frame.rot+(rotation%2)*2)%4,open:false})
   if(list.some(b=>b.type==='door'&&dist(b,r)<.1))return show('Türrahmen belegt')
  }else if(edge(type)||type==='roof'){
   if(!base||dist(base,p)>4.4)return show('Ein Fundament anvisieren')
   if(type==='roof'){
    Object.assign(r,{x:base.x,z:base.z,y:base.y})
    if(list.some(b=>b.type==='roof'&&dist(b,r)<.1))return show('Dach bereits vorhanden')
   }else{
    const options=dirs.map((_,i)=>socket(base,i))
    const blockedEdge=s=>list.some(b=>dist(s,b)<.1&&(type==='stairs'?b.type==='stairs':wall(b.type)))
    const free=options.filter(s=>!blockedEdge(s))
    const first=closest(free.length?free:options,p)
    Object.assign(r,options[(first.rot+rotation)%4])
    if(blockedEdge(r))return show('Kante belegt')
    if(type==='stairs'&&bases.some(f=>touches(box(r),box(f),-.001)))return show('Außenkante wählen')
    if(type==='stairs'){
     const [u,v]=dirs[r.rot]
     const drop=r.y-height(r.x+u*1.68,r.z+v*1.68)
     if(drop<.13||drop>1.55)return show('Andere Außenkante wählen')
     r.scale=drop
    }
    if(list.some(b=>(b.type==='stairs'||furniture[b.type])&&touches(box(r),box(b),-.14)))return show('Zu wenig Platz an der Kante')
   }
  }else{
   if(base&&inside(p,base)){
    const a=box(r)
    if(abs(p.x-base.x)+a.w>1.91||abs(p.z-base.z)+a.d>1.91)return show('Ganz auf das Fundament stellen')
    r.y=base.y
   }else{
    const a=box(r)
    const levels=[r.y]
    for(const x of [-a.w,a.w])for(const z of [-a.d,a.d])levels.push(height(p.x+x,p.z+z))
    if(max(...levels)-min(...levels)>.44)return show('Ebenere Stelle wählen')
    r.y=(max(...levels)+min(...levels))*.5
    if(bases.some(f=>touches(a,box(f))))return show('Fundament im Weg')
   }
   if(list.some(b=>b.type!=='foundation'&&b.type!=='roof'&&touches(box(r),box(b),.025)))return show('Bauplatz belegt')
   if(type==='chest')r.storage=[]
  }
  if(abs(r.x)>132||abs(r.z)>132||r.y<0)return show('Außerhalb des Baugebiets')
  if(dist(r,player)>6.2)return show('Näher an den Bauplatz gehen')
  const footprint=box(r)
  if(type!=='roof'&&type!=='stairs'&&distanceTo(footprint,player)<.32)return show('Einen Schritt zurückgehen')
  for(const o of obstacles){
   if(o.mesh?.visible!==false&&distanceTo(footprint,o)<o.r+.02)return show('Ein Hindernis ist im Weg')
  }
  return show()
 }
 function rotate(){rotation=(rotation+1)%4;plan=null}
 function place(){
  if(!plan)return null
  const r=insert(plan)
  cancel()
  return r
 }
 function cancel(){
  if(ghost)group.remove(ghost)
  ghost=null;rotation=0;plan=null
 }
 function near(player,forward,type){
  let nearest=null,best=Infinity
  for(const b of list){
   if(type&&b.type!==type)continue
   const d=dist(b,player)
   if(d>3.1)continue
   const bias=forward?((b.x-player.x)*forward.x+(b.z-player.z)*forward.z)/(d||1):0
   const score=d-bias*.86+(b.type==='foundation'?9:b.type==='roof'?6:edge(b.type)?4:0)
   if(score<best){nearest=b;best=score}
  }
  return nearest
 }
 function toggle(b){
  if(b.type!=='door'||!meshes.has(b))return false
  b.open=!b.open
  return true
 }
 function remove(r){
  if(!meshes.has(r))return false
  if(r.storage?.length){api.reason='Truhe zuerst leeren';return false}
  if(r.type==='frame'&&list.some(b=>b.type==='door'&&dist(b,r)<.1)){
   api.reason='Zuerst die Tür entfernen';return false
  }
  if(r.type==='foundation'&&list.some(b=>b!==r&&(
   edge(b.type)?onEdge(b,r):inside(b,r)
  ))){
   api.reason='Aufbauten zuerst entfernen';return false
  }
  erase(r)
  api.reason=''
  return true
 }
 function floor(x,z){
  let h=height(x,z)
  for(const b of list){
   const dx=x-b.x,dz=z-b.z
   if(abs(dx)>2||abs(dz)>2)continue
   if(b.type==='foundation')h=max(h,b.y)
   if(b.type==='stairs'){
    const [u,v]=dirs[b.rot], a=dx*u+dz*v
    if(a>=0&&a<1.68&&abs(dx*v-dz*u)<.91)h=max(h,b.y-(b.scale??1)*(.056+.165*Math.floor(a/.28)))
   }
   if(b.type==='bed'&&distanceTo(box(b),{x,z})===0)h=max(h,b.y+.49)
  }
  return h
 }
 function blocked(x,z,y){
  for(const b of list){
   if(abs(b.x-x)>2.35||abs(b.z-z)>2.35||y>b.y+2.81)continue
   if(wall(b.type)||b.type==='door'){
    const [u,v]=dirs[b.rot], dx=x-b.x,dz=z-b.z
    const a=abs(dx*v-dz*u),d=abs(dx*u+dz*v)
    if(d>.365||a>2.2)continue
    if(b.type==='frame'&&a<.505)continue
    if(b.type==='door'&&(b.open||a>1))continue
    return true
   }
   if(furniture[b.type]&&b.type!=='bed'&&b.type!=='fire'&&
    y<b.y+(b.type==='forge'?2.3:b.type==='bench'?1.1:.88)&&distanceTo(box(b),{x,z})<.235)return true
  }
  return false
 }
 function update(dt,player,camera){
  time+=dt
  let nearest=null,range=32
  for(const [b,m] of meshes){
   if(b.type==='door')m.rotation.y=T.MathUtils.damp(m.rotation.y,(b.rot-(b.open?1:0))*quarter,15,dt)
   if(b.type==='fire'||b.type==='forge'){
    for(let i=0;i<m.children.length;i++){
     const flame=m.children[i],wave=Math.sin(time*8+i*11)+Math.sin(time*13+i)
     flame.scale.y=.269+wave*.086
     flame.rotation.z=wave*.155
    }
    const d=player?dist(b,player):0
    if(d<range){range=d;nearest=b}
   }
   if(b.type==='roof'&&player&&camera){
    const hide=(inside(player,b)||inside(camera.position,b))&&player.y<b.y+2.8
    m.material=hide?kit.faded:kit.material
   }
  }
  light.intensity=nearest?7+.6*Math.sin(time*9)+.5*Math.cos(time*12):0
  if(nearest)light.position.set(nearest.x,nearest.y+(nearest.type==='fire'?.72:1.26),nearest.z+.19)
 }
 function save(){return structuredClone(list)}
 function load(records=[]){
  cancel()
  for(const b of [...list])erase(b)
  for(const b of structuredClone(records)){
   if(!Object.hasOwn(parts,b.type)||!Number.isInteger(b.rot)||b.rot<0||b.rot>3||![b.x,b.y,b.z].every(Number.isFinite))continue
   if(b.type==='stairs'&&!(Number.isFinite(b.scale)&&b.scale>=.13&&b.scale<=1.55))b.scale=1
   insert(b)
  }
 }
 return api
}
