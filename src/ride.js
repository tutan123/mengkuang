// Weather targets are independent of the display frame rate.
const climate10={cloud:0,rain:0,mist:0,wind:.34,wet:0,clock:0,next:0};
const settings10=[[0,0,0,.34],[.87,0,.08,.48],[.98,.78,.19,.68],[.57,0,.91,.1],[.904,.277,.047,.214],[1,1,.53,.92]];
const target10={...climate10};
function setClimate10(i){
 weather7=i;$('weather7').selectedIndex=i;
 [target10.cloud,target10.rain,target10.mist,target10.wind]=settings10[i];
 for(const k of ['wind','rain','mist']){$(k+'10').value=Math.round(target10[k]*100);$(k+'V10').value=$(k+'10').value+'%'}
 redraw(true)
}
$('weather7').onchange=e=>{setClimate10(e.target.selectedIndex);$('preset10').selectedIndex=0;e.target.blur()};
for(let k of ['wind','rain','mist'])$(k+'10').oninput=e=>{
 target10[k]=Number(e.target.value)/100;$(k+'V10').value=e.target.value+'%';
 target10.cloud=Math.max(target10.rain*.94,target10.mist*.54,settings10[weather7][0]);
 $('preset10').selectedIndex=0;redraw(true)
};
$('preset10').onchange=e=>{
 const i=e.target.selectedIndex;if(i){const sun=itsSun11();minutes7=Math.round([0,sun.sunrise+34,sun.noon+63,sun.sunset-9,sun.sunset+108][i]);setClimate10([0,3,0,4,2][i]);time7()}e.target.blur()
};
$('weatherBtn10').onclick=()=>{$('climate10').hidden=!$('climate10').hidden};
$('close10').onclick=()=>{$('climate10').hidden=true};
$('auto10').onchange=()=>climate10.next=0;
const wetness11=r=>Math.min(1,1-Math.exp(-5.638*r)+.051*r);
function weatherTick10(dt){
 let q=climate10,dirty10=false;
 q.clock+=dt;q.next+=dt;
 if($('auto10').checked&&q.next>60){q.next=0;setClimate10([1,4,5,0,2,3][weather7]);$('preset10').selectedIndex=0}
 target10.wet=wetness11(q.rain);
 for(let k of ['cloud','rain','mist','wind','wet']){
  let gap=target10[k]-q[k];
  if(Math.abs(gap)<.002){q[k]=target10[k];continue}
  q[k]+=gap*(1-Math.exp(-dt*(k==='wet'&&gap<0?.075:1.18)));dirty10=true
 }
 if(dirty10||walking&&(q.rain>.01||q.wind>.01&&q.clock-lastAir10>.13)){lastAir10=q.clock;redraw()}
}
let lastAir10=0;
const ride10={motor:false,bike:false,v:0,steer:0,odometer:0,phase:0,joyX:0,joyY:0,boost:false,brake:false,blocked:false};
const spots10={
 row10:['沿街商铺','tower',-359.8,-491.32,.35,-.09],
 arcade10:['湘锰小学 · 外廊','school',-609,-300,-.181,-.226],
 clinic10:['湘鹤医院 · 门诊','hospital',-254,-585,-1.58,-.071],
 flats10:['红旗片区 · 阳台','hongqi',162.5,-421,2.314,-.03],
 brick10:['老式红窗楼 · 类型参照','hospital',-305,-600,3.7,-.15],
 commune10:['果沙塘 · 院巷','guosha',-199,-297,-1.823,-.03],
 white10:['白冲 · 家属楼','baichong',-127,-721,-1.83,-.032],
 lane10:['跃进 · 巷口','yuejin',-581,-594,-3.041,-.028],
 south10:['万顺沿街 · 门店','tower',-408,-480,-1.85,-.194]
};
for(let [k,[name,loc,x,y,a,b]]of Object.entries(spots10)){
 loc6[k]=loc;SIX.poses[k]=[x,y,0,a,b,17.5];$('spawn10').add(new Option(name,k))
}
function start10(bike,motor=false){
 if(coach11.aboard)return;
 if(drive11.active||rig11.drone)return mode11(motor?'moped':bike?'cycle':'walk');
 if(!free7()){
  if(!walking&&!$('spawn10').value)start7();
  else open6($('spawn10').value||'row10')
 }
 if(!free7())return;
 rig11.bearing=rig11.facing=heading;
 ride10.pull13=0;ride10.motor=!!(bike&&motor);ride10.bike=bike;ride10.steer=0;ride10.v=0;ride10.phase=0;
 cz=surface7(cx,cy)[0]+(ride10.motor?1.502:bike?1.43:1.66);
 if(bike){elev=ride10.motor?.231:.155;if(spot6==='row10'&&ride10.odometer<.1)heading=.060;}else if(spot6==='standTop11')elev=.167;else if(spot6==='gStone11')elev=.239;else if(spot6==='bus11')elev=.137;else elev=Math.min(.08,elev);
 $('switch10').textContent=bike?'下车 B':'骑车 B';
 $('help10').textContent=ride10.motor?'W 加油 · A/D 转向 · S 减速 · 空格刹车':bike?'W 踩踏 · A/D 转向 · S 减速 · 空格刹车':'WASD 行走 · Shift 快走 · 拖动环看';
 $('walk10').classList.toggle('active',!bike);$('ride10').classList.toggle('active',bike);
 redraw(true)
}
function reset10(){
 motionReset11();
 Object.assign(ride10,{motor:false,bike:false,v:0,steer:0,joyX:0,joyY:0,odometer:0,phase:0,brake:false,boost:false});
 $('walk10').classList.remove('active');$('ride10').classList.remove('active');
 $('switch10').textContent='骑车 B';$('help10').textContent='WASD 行走 · Shift 快走 · 拖动环看'
}
$('spawn10').onchange=e=>{let b=ride10.bike;if(e.target.value){open6(e.target.value);start10(b)}e.target.blur()};
$('walk10').onclick=()=>start10(false);$('ride10').onclick=()=>start10(true);
$('switch10').onclick=()=>start10(!ride10.bike);$('out10').onclick=backToMap7;
$('switch10').addEventListener('click',()=> $('switch10').blur());
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys5.clear();ride10.v=0;resetJoy10()}});
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key.toLowerCase()==='b'&&!e.repeat){e.preventDefault();start10(!ride10.bike)}
 if(!free7())return;
 if(e.key==='Shift')ride10.boost=true;
 if(e.code==='Space'){ride10.brake=true;e.preventDefault()}
});
window.addEventListener('keyup',e=>{if(e.key==='Shift')ride10.boost=false;if(e.code==='Space')ride10.brake=false});
const joy10=$('stick10');
function resetJoy10(){ride10.joyX=ride10.joyY=0;joy10.firstChild.style.transform=''}
function joystick10(e){
 const r=joy10.getBoundingClientRect(),a=e.clientX-r.left-55,b=e.clientY-r.top-55,d=Math.max(37,Math.hypot(a,b));
 ride10.joyX=a/d;ride10.joyY=-b/d;
 joy10.firstChild.style.transform='translate('+37*a/d+'px,'+37*b/d+'px)'
}
joy10.onpointerdown=e=>{joy10.setPointerCapture(e.pointerId);joystick10(e)};
joy10.onpointermove=e=>{if(joy10.hasPointerCapture(e.pointerId))joystick10(e)};
joy10.onlostpointercapture=resetJoy10;
window.addEventListener('blur',()=>{resetJoy10();ride10.v=0;ride10.brake=ride10.boost=false});
function rideTick10(dt){
 if(coach11.aboard)return;
 if(!free7()||dt<=0)return;
 let r=ride10;
 let f=clamp(+keys5.has('w')-keys5.has('s')+r.joyY,-1,1),side=clamp(+keys5.has('d')-keys5.has('a')+r.joyX,-1,1);
 if(excursion11.on){
  if(f||side||r.brake)endTrip11('',r.brake);else{autoRide11(dt);return}
 }
 if(drive11.active){driveTick11(dt,f,side);return}
 const x=cx,y=cy,bike=r.bike,base=surface7(cx,cy)[0];r.blocked=false;
 if(bike){
  const wet=climate10.wet;
  const slope=clamp(surface7(cx+Math.cos(heading),cy+Math.sin(heading))[0]-base,-.22,.22);
  let accel=f>0?(r.motor?3.26:2.45)*f:0;
  if(!f&&!r.v)r.steer=side;
  r.v=clamp(r.v+dt*(accel-.18-(r.motor?.024:.039)*r.v*r.v-.14*wet-6.1*slope*(r.v>.2||f>0)-(r.brake?(r.motor?8.3:7.6):f<0?-4.9*f:0)*(1-.22*wet)),0,r.motor?11.11:8.6);
  r.steer+=(side-r.steer)*(1-Math.exp(-dt*6.4));
  heading-=r.steer*dt*(r.v<.32?.83:Math.min(r.motor?1.065:1.27,r.v*.52));
  if(f<0&&r.v===0&&r.brake===false&&r.joyY===0&&keys5.has('s')&&r.boost){
   let a=cx-.81*dt*Math.cos(heading),b=cy-.81*dt*Math.sin(heading);
   if(!blocked7(a,b,.38)&&!hitsCar11(a,b,.36)&&Math.abs(surface7(a,b)[0]-base)<.21){cx=a;cy=b}
  }
  let step=r.v*dt,n=Math.max(1,Math.ceil(step/.11)),u=Math.cos(heading),v=Math.sin(heading);
  for(let i=0;i<n&&step>0;i++){
   let a=cx+u*step/n,b=cy+v*step/n,X=a+u*(r.motor?.741:.58),Y=b+v*(r.motor?.741:.58);
   if(blocked7(a,b,r.motor?.379:.35)||blocked7(X,Y,.32)||r.motor&&blocked7(a-u*.667,b-v*.667,.304)||Math.abs(surface7(a,b)[0]-surface7(cx,cy)[0])>.23||
     hitsCar11(X,Y,.36)||live7&&people7.some(p=>Math.hypot(p.x-X,p.y-Y)<.62)){
     r.blocked=true;r.v=0;break
   }
   cx=a;cy=b
  }
 }else if(f||side){
  let stride=(r.boost?3.15:1.6)*dt/Math.max(1,Math.hypot(f,side));cz=base+1.66;
  move5(f*stride,side*stride)
 }
 const d=Math.hypot(cx-x,cy-y);r.odometer+=d;r.phase+=d*(bike?2.26:4.4);
 if(!bike){
  r.v=d/dt;
  if(d>.0001)rig11.bearing=Math.atan2(cy-y,cx-x);
  rig11.step=mix11(rig11.step,Math.min(1,r.v),13.77,dt);
  if(d<.0001&&rig11.step>.001)redraw();
 }else{
  r.pull13=mix11(r.pull13||0,r.brake||f<0?1:0,21,dt);
  rig11.lean=mix11(rig11.lean,r.steer*clamp(r.v/6,0,1),7.9,dt);
  if(f>.12&&d>.0)rig11.spin+=d*1.188;
 }
 let height=surface7(cx,cy)[0]+(ride10.motor?1.502:bike?1.43:1.66)+(d>0?(bike?.008:.021)*Math.sin(r.phase*2):0);
 if(d||Math.abs(height-cz)>.0005||bike&&(Math.abs(r.steer)>.001||side)){
  cz=height;redraw(true)
 }
 $('speed10').textContent=r.blocked?'前方受阻':(r.v*3.6).toFixed(1)+' km/h';
 $('meters10').textContent=r.odometer<1000?Math.round(r.odometer)+' m':(r.odometer/1000).toFixed(2)+' km'
}
