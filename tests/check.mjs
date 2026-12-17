import {execFileSync} from 'node:child_process'
for(const file of ['build.mjs','tests/inventory.mjs','tests/build.mjs','tests/events.mjs','tests/browser.mjs','tests/loop.mjs']){
 console.log('▶ '+file)
 execFileSync(process.execPath,[file],{stdio:'inherit'})
}
