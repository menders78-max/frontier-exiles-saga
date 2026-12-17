import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({channel:'chrome',headless:true})
const p=await browser.newPage({viewport:{width:1440,height:900}})
p.on('pageerror',e=>console.log(e))
p.on('console',m=>{if(m.type()!=='log')console.log(m.text().slice(0,500))})
p.setDefaultTimeout(6000)
try{
await p.goto(pathToFileURL('index.html').href)
await p.evaluate(()=>document.fonts.ready)
const snap=async(name)=>{await p.waitForTimeout(500);await p.screenshot({path:'tests/'+name+'.jpg',quality:90})}
await snap('title')
await p.click('[data-act=new]')
await snap('creation')
await p.click('[data-act=begin]')
await p.waitForSelector('body[data-page=help] .panel')
await snap('help')
await p.click('[data-act=back].prime')
await p.waitForTimeout(500)
console.log(await p.evaluate(()=>document.body.dataset.page))
await snap('scene')
for(const key of ['i','Tab','m']){
 await p.keyboard.press(key);await snap(key)
}
}finally{await browser.close()}

