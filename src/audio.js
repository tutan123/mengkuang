// Local environmental synthesis. AudioContext only created from a gesture.
const audio11={ctx:null,on:false,volume:.38,step:0,wind:null,rain:null,ring:0,pass:[],last:0};
function busTone11(){
 if(!audio11.on)return;
 const t=audio11.ctx.currentTime;
 for(let [f,w]of [[969,.132],[1958,.031],[2441,.017]])objectSound11(f,f*.995,t,.51,w,.023)
}
function loopNoise11(ctx,buffer,filter,hz,q,rate,out){
 const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),gain=ctx.createGain();
 src.buffer=buffer;src.loop=true;src.playbackRate.value=rate;
 flt.type=filter;flt.frequency.value=hz;flt.Q.value=q;gain.gain.value=0;
 src.connect(flt).connect(gain).connect(out);src.start(0,rate);return {flt,src,gain}
}
async function startSound11(on=!audio11.on){
 const a=audio11;
 if(on&&!a.ctx){
  const c=a.ctx=new AudioContext(),mix=a.out=c.createGain();
  mix.gain.value=0;const lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=6;mix.connect(lim).connect(c.destination);
  const sr=c.sampleRate,noise=a.noise=c.createBuffer(1,Math.ceil(sr*5.02),sr);
  let buf=noise.getChannelData(0);
  for(let j=0;j<buf.length;j++)buf[j]=(Math.random()*2-1)*.829;
  a.wind=loopNoise11(c,noise,'lowpass',420,.66,.89,mix);
  a.rain=loopNoise11(c,noise,'bandpass',3970,.77,1.17,mix);
  a.railPan=c.createStereoPanner();a.railPan.connect(mix);
  a.railBass=loopNoise11(c,noise,'lowpass',310,.81,.87,a.railPan);
  a.railWhoosh=loopNoise11(c,noise,'bandpass',1729,1.271,1.61,a.railPan);
  a.railPitch=loopNoise11(c,noise,'bandpass',656,12.73,.697,a.railPan);
  a.road=loopNoise11(c,noise,'bandpass',1107,1.72,.68,mix);
  for(let i=0;i<4;i++){
   const gain=c.createGain(),pan=c.createStereoPanner(),motor=c.createOscillator(),flt=c.createBiquadFilter();
   motor.type='sawtooth';motor.frequency.value=55;flt.type='lowpass';flt.frequency.value=320;gain.gain.value=0;
   motor.connect(flt).connect(gain).connect(pan).connect(mix);motor.start();
   a.pass.push({motor,flt,gain,pan})
  }
 }
 if(!a.ctx)return;
 if(on)await a.ctx.resume();
 a.on=on;a.last=a.ctx.currentTime;a.step=ride10.odometer;
 a.out.gain.setTargetAtTime(on?a.volume:0,a.last,.042);
 $('sound11').classList.toggle('on11',on);icon11($('sound11').querySelector('i'),on?'sound':'mute');
 $('volume11').value=a.volume*100;
}
function objectSound11(freq,to,at,duration,vol,sustain=0,timbre='sine'){
 const a=audio11,c=a.ctx,g=c.createGain(),osc=c.createOscillator();osc.type=timbre;
 osc.frequency.setValueAtTime(freq,at);osc.frequency.exponentialRampToValueAtTime(to,at+duration);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+.006);
 if(sustain)g.gain.setValueAtTime(vol,at+sustain);
 g.gain.exponentialRampToValueAtTime(.0001,at+duration);
 osc.connect(g).connect(a.out);osc.start(at);osc.stop(at+duration+.014)
}
function tap11(hz,d,vol,when=0){
 const a=audio11,c=a.ctx,g=c.createGain(),f=c.createBiquadFilter(),n=c.createBufferSource();
 f.type='lowpass';f.frequency.value=hz;f.Q.value=.77;n.buffer=a.noise;
 const t=c.currentTime+when;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.009);
 g.gain.exponentialRampToValueAtTime(.0001,t+d);
 n.connect(f).connect(g).connect(a.out);n.start(t,3*Math.random());n.stop(t+d+.006)
}
async function bell11(){
 if(ride10.bike&&!ride10.motor)ride10.bell13=performance.now();
 if(!audio11.on)await startSound11(true);
 const c=audio11.ctx,t=c.currentTime;
 if(t<audio11.ring)return;
 if(free7()&&!ride10.bike&&!drive11.active&&Math.hypot(cx+1305.93,cy+472.69)<20.5){
  // A manually triggered reconstruction of the display locomotive's whistle.
  tap11(3100,.714,.26);tap11(2264,1.01,.18,.781);
  for(const [hz,g]of [[247.1,.086],[371.73,.073],[501.5,.048],[749.6,.026],[992.3,.022]]){
    const amp=c.createGain(),o=c.createOscillator();
    o.frequency.setValueAtTime(.872*hz,t);o.frequency.exponentialRampToValueAtTime(hz,t+.144);
    o.frequency.linearRampToValueAtTime(.983*hz,t+.782);o.frequency.linearRampToValueAtTime(.776*hz,t+1.097);
    amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(g,t+.131);amp.gain.setValueAtTime(g*.916,t+.807);
    amp.gain.exponentialRampToValueAtTime(.0001,t+1.429);o.connect(amp).connect(audio11.out);o.start(t);o.stop(t+1.438);
  }
  audio11.ring=t+1.177;return
 }
 const horn=drive11.active;
 if(horn){
  for(let f of [389.1,477.2])objectSound11(f*.987,f,t,.36,.081,.219,'triangle')
 }else{
  for(let off of [0,.137])for(let [freq,d,v]of [[1427,.944,.091],[2746,.39,.041],[3410,.237,.024],[1460,.748,.042]])
    objectSound11(freq,freq*.998,t+off,d,v)
 }
 audio11.ring=t+.341;
}
function soundTick11(){
 const a=audio11;if(!a.ctx||!a.on)return;
 const c=a.ctx,t=c.currentTime;
 if(t-a.last<.04)return;a.last=t;
 const set=(p,x,r=.099)=>p.setTargetAtTime(x,t,r);
 const active=walking&&!document.hidden&&!document.querySelector('dialog[open]')&&!deck11.intro;
 set(a.out.gain,active?a.volume:0);
 if(!active)return;
 const v=ride10.v,car=drive11.active,wet=climate10.wet,rain=climate10.rain;
 const wind=climate10.wind*(.921+.117*Math.sin(t*.681));
 set(a.wind.gain.gain,.043+wind*.167+Math.min(.177,v*.011));
 set(a.wind.flt.frequency,264+wind*273+Math.min(v*30,320));
 set(a.rain.gain.gain,rain*(car&&!rig11.third?.19:.31));
 set(a.road.gain.gain,free7()&&(ride10.bike||car||coach11.aboard)?(.081+.11*wet)*Math.min(1,v*.157):0);
 set(a.road.flt.frequency,712+79*v+wet*433);
 if(free7()&&!ride10.bike&&!car&&!coach11.aboard&&ride10.odometer-a.step>.651&&rig11.air===0){
  tap11(517+Math.random()*181,.201,.66);tap11(1954+wet*1240,.183,.098+wet*.137,.046);a.step=ride10.odometer
 }
 const f=heading+rig11.orbit;
 // One acoustic source for each passing 200 m train. The nearest point
 // travels with the head until alongside, then with the tail.
 const p=live7&&cx< -737&&cx> -4562?trainPass11:null;
 let pressure=0;
 if(p&&p.dist<763){
  const [x,y,z]=p.head,[u,w,h]=highpoint11(p.u-p.forward*176,-2.491*p.forward);
  const q=clamp(((u-x)*(cx-x)+(w-y)*(cy-y)+(h-z)*(cz-z))/30976,0,1);
  const dx=x+(u-x)*q-cx,dy=y+(w-y)*q-cy,dz=z+(h-z)*q-cz,d=Math.hypot(dx,dy,dz)+1;
  const dop=343/(343+clamp(p.speed*((x-u)*dx+(y-w)*dy+(z-h)*dz)/(176*d),-64,64));
  const pulse=1+.103*Math.cos(2*PI*p.speed*trainClock11/25.048);
  pressure=Math.min(1,32/(d+9))*pulse*(car&&!rig11.third?.37:1)*clamp((764-p.dist)*.011,0,1);
  set(a.railPan.pan,clamp((dx*Math.sin(f)-dy*Math.cos(f))/(d+3),-1,1),.059);
  set(a.railBass.flt.frequency,210*dop,.044);set(a.railPitch.flt.frequency,731*dop,.047);
  set(a.railWhoosh.flt.frequency,(1464+838/(1+d*.033))*dop,.058)
 }
 set(a.railBass.gain.gain,pressure*1.26,.113);
 set(a.railPitch.gain.gain,pressure*.153,.069);
 set(a.railWhoosh.gain.gain,pressure*.43,.112);
 let cars=live7&&!rail8()?traffic7.map(o=>[o,Math.hypot(o.x-cx,o.y-cy,cz-(o.z||0))]).filter(p=>p[1]<64).sort((a,b)=>a[1]-b[1]):[];
 for(let [i,p]of a.pass.entries()){
  const scooter=ride10.motor,near=i===0&&(car||scooter||coach11.aboard),[o,d]=near?[coach11.aboard?coach11.unit:scooter?ride10:drive11,0]:(i===0?[]:cars[i-1]||[]);
  if(!o){set(p.gain.gain,0);continue}
  const speed=Math.abs(o.v||0);
  set(p.motor.frequency,o.bus?32+speed*3.73:near?scooter?61+speed*5.74:40+speed*4.67:41+i*3+speed*3);
  set(p.flt.frequency,near?scooter?243+speed*26:175+speed*17:clamp(412-5*d,115,451));
  set(p.gain.gain,near?.108+speed*.003:.149/(1+.286*d));
  set(p.pan.pan,near?0:clamp(((o.x-cx)*Math.sin(f)-(o.y-cy)*Math.cos(f))/(1+d),-1,1))
 }
}
document.addEventListener('visibilitychange',()=>{if(audio11.on&&document.hidden)audio11.out.gain.setTargetAtTime(0,audio11.ctx.currentTime,.031)});
