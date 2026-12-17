import {chromium} from 'playwright'
import {build} from 'esbuild'

const {outputFiles}=await build({
 stdin:{contents:`
import * as T from 'three'
import {createWorld, height} from './src/world.js'
let renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1280,720)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
document.body.style.margin=0
document.body.appendChild(renderer.domElement)
let camera=new T.PerspectiveCamera(58,1280/720,.055,650)
let scene=new T.Scene()
let bench=performance.now()
let world=createWorld(scene)
let elapsed=performance.now()-bench
console.log('Creation',elapsed,'ms. Nodes',world.nodes.length,'Obstacles',world.obstacles.length)
let gc=renderer.getContext()
console.log(gc.getParameter(gc.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
const p=new T.Vector3()
window.shot=(x,z,yaw=0,hour=8,weather='clear',pitch=.095)=>{
 p.set(x,height(x,z),z)
 const target=p.clone()
 target.y+=1.48
 world.update(.01667,p,hour,weather,0)
 camera.position.copy(target)
 camera.position.x-=4.5*Math.cos(pitch)*Math.sin(yaw)
 camera.position.z+=4.5*Math.cos(pitch)*Math.cos(yaw)
 camera.position.y+=4.5*Math.sin(pitch)
 camera.lookAt(target)
 renderer.render(scene,camera)
 console.log('Draws/triangles',renderer.info.render.calls,renderer.info.render.triangles)
}
window.test=async (n,shadows)=>{
 let start=performance.now()
 renderer.shadowMap.enabled=shadows
 for(let i=0;i<n;i++){
  await new Promise(requestAnimationFrame)
  world.update(.01667,p,8,'clear',i/60)
  camera.rotation.y+=.003
  renderer.render(scene,camera)
 }
 return n*1000/(performance.now()-start)
}
`,resolveDir:process.cwd()},bundle:true,format:'iife',write:false
})
let b=await chromium.launch({channel:'chrome',headless:true})
try{
 let p=await b.newPage({viewport:{width:1280,height:720}})
 p.on('console',m=>console.log(m.text()));p.on('pageerror',m=>console.log('ERROR',m))
 await p.addScriptTag({content:outputFiles[0].text})
 for(let [i,position] of [[0,0],[24,-41,.25,15],[17,33,2.4,14],[-36,-85,0,9],[-90,42,0,10],[0,0,0,23],[0,0,0,17,'rain'],[-54,-17,0,16]].entries()){
  await p.evaluate(args=>shot(...args),position)
  await p.screenshot({path:'tests/terrain-'+i+'.png'})
  if(!i) {
   for(let shadows of [false,true]){
    console.log('Shadows',shadows,'FPS',await p.evaluate(s=>test(60,s),shadows))
   }
  }
 }
}finally{await b.close()}


