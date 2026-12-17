export class Sound {
 constructor(){this.volume=.48}
 start(){
  if(!this.ctx){
   const c=this.ctx=new AudioContext()
   this.bus=c.createGain();this.bus.connect(c.destination);this.bus.gain.value=this.volume
   const buf=c.createBuffer(1,c.sampleRate*5,c.sampleRate)
   const arr=buf.getChannelData(0)
   for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
   this.buf=buf
   let src=c.createBufferSource();src.buffer=buf;src.loop=true
   this.filter=c.createBiquadFilter();this.filter.frequency.value=350;this.filter.Q.value=.3
   this.wind=c.createGain();this.wind.gain.value=.18
   src.connect(this.filter).connect(this.wind).connect(this.bus);src.start()
   this.next=0
  }
  if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})
 }
 set(n){this.volume=n;if(this.bus)this.bus.gain.value=n}
 tone(hz,end,t,vol,delay=0,wave='sine'){
  if(!this.ctx||!this.volume)return
  const c=this.ctx,start=c.currentTime+delay,g=c.createGain()
  let src
  if(wave==='noise'){
   src=c.createBufferSource();src.buffer=this.buf
   const f=c.createBiquadFilter();f.frequency.value=hz
   src.connect(f).connect(g)
  }else{
   src=c.createOscillator();src.type=wave;src.frequency.value=hz
   src.frequency.exponentialRampToValueAtTime(end,start+t);src.connect(g)
  }
  g.connect(this.bus);g.gain.setValueAtTime(0,start)
  g.gain.linearRampToValueAtTime(vol,start+Math.min(t*.2,.04))
  g.gain.exponentialRampToValueAtTime(.0001,start+t)
  src.start(start);src.stop(start+t+.01)
 }
 ambient(s){
  if(!this.ctx)return
  const now=this.ctx.currentTime,rain=s.weather==='rain'
  this.filter.frequency.value=(rain?5900:370)+90*Math.sin(now*.5)
  this.wind.gain.value=rain?.14:.24+Math.sin(now*.7)*.07
  if(now>this.next){
   this.next=now+4+Math.random()*9
   if(!rain&&s.hour>5&&s.hour<20){
    for(let i=0;i<3;i++)this.tone(1840+i*100,3100,.18,.025,i*.25)
   }else this.tone(146,138,3,.04)
  }
 }
 play(k){
  if(k==='click')this.tone(530,250,.13,.09)
  if(k==='event')[196,294,392].forEach((n,j)=>this.tone(n,n,1.8,.11,.24*j))
  if(k==='gather'){this.tone(232,122,.24,.21);this.tone(850,850,.24,.28,0,'noise')}
  if(k==='step')this.tone(460,460,.19,.27,0,'noise')
  if(k==='swing')this.tone(1100,1100,.29,.26,0,'noise')
  if(k==='block')this.tone(966,810,.46,.21,0,'triangle')
  if(k==='hit'||k==='hurt'){this.tone(157,40,.35,.32,0,'triangle');this.tone(2200,80,.22,.33,0,'noise')}
 }
}
