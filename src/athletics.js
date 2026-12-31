// The district mesh is built in this same coordinate frame (athletics11.py).
// All distances are metres. A positive Y offset is to the left of the striker.
const track11=.0349;
function pitchPoint11(x,y,a=track11){
 const u=Math.cos(a),v=Math.sin(a);return [153+x*u-y*v,-1106+x*v+y*u]
}
function runnerPose11(p,dt){
 const r=34.248+1.088*(p.lane+.5),u=PI*r,L=172+2*u;
 const find=t=>{
  t=(t%L+L)%L;
  const s=t<L*.5?1:-1;if(s<0)t-=L*.5;
  const a=t<86?0:(t-86)/r;
  const [x,y]=pitchPoint11(s*((t<86?t-43:43)+r*Math.sin(a)),-s*r*Math.cos(a));
  return {x,y,angle:track11+a+(s<0?PI:0)}
 };
 let d=p.speed*dt*(1-.141*climate10.wet),q=find(p.s+d);
 if(dt&&free7()&&(q.x-cx)**2+(q.y-cy)**2<.94**2){p.walk11=false;return}
 p.s+=d;p.walk11=true;Object.assign(p,q);p.yaw11=p.angle
}
function runners11(){
 for(let [i,n,lane] of [[408,29,0],[414,242,2],[417,251,3],[420,321,1],[425,71,5]]){
  const p={i,s:n,speed:2.19+(i%7)*.156,lane,jog:true,walk11:true};
  runnerPose11(p,0);people7.push(p)
 }
}
const kick11={state:'',clock:0,mesh:null,run:0,best:0,index:0};
function kickZone11(){
 return walking&&!deck11.intro&&motionMode11()==='walk'&&!rail8()&&!excursion11.on&&
 Math.abs(cy+1106)<53&&Math.abs(cx-153)<88&&Math.hypot(Math.max(0,Math.abs(cx-153)-43),cy+1106)<54
}
function kickHome11(){
 const k=kick11;
 if(k.state===''){return}
 const same=motionMode11()==='walk'&&Math.hypot(cx-k.cx,cy-k.cy)<4;
 if(same){
  [cx,cy,cz,heading,elev]=k.home;Object.assign(rig11,k.lens);
  rig11.facing=rig11.bearing=heading;rig11.step=0;ride10.v=0
 }
 k.state='';k.run=0;k.clock=0;k.pressed=false;kickHUD11();redraw(true)
}
function kickLine11(){
 const k=kick11;
 Object.assign(k,{state:'aim',clock:0,run:0,force:0,aim:0,touch:0,post:false,held:false,net:false,result:'',reaction:null,
  ball:[40,0,.134],vel:[0,0,0],spin:0,yaw:0,guard:0,dive:0,lean:0});
 heading=k.axis;elev=.251;rig11.tilt=.235;rig11.orbit=0;rig11.zoom=1.08;
 kickPosition11();kickHUD11();redraw(true)
}
function kickPosition11(){
 const k=kick11;
 const u=Math.cos(k.aim),v=Math.sin(k.aim);
 const d=2.726-2.33*k.run;
 [cx,cy]=pitchPoint11(40-d*u-.108*v,-d*v+.108*u,k.axis);
 cz=surface7(cx,cy)[0]+1.66;k.cx=cx;k.cy=cy;heading=k.axis+k.aim;
 rig11.facing=rig11.bearing=heading
}
function kickStart11(){
 if(!kickZone11())return;
 const k=kick11;
 if(!k.state){
   k.home=[cx,cy,cz,heading,elev];
   const {tilt,zoom,third,distance,orbit}=rig11;
   k.lens={tilt,zoom,third,distance,orbit};
   k.axis=track11+((cx-153)*Math.cos(track11)+(cy+1106)*Math.sin(track11)<0?PI:0)
 }
 idleRide11();selectRoute11(null);popup11('');rig11.air=rig11.vertical=0;
 rig11.third=true;rig11.distance=3.472;
 try{k.best=+localStorage.getItem('xm.kickBest11')||0}catch{}
 k.index=k.goals=0;k.history=[];kickLine11()
}
function kickHUD11(){
 if(hoops11.phase)return hoopHUD11();
 if(optics11.locked){$('pitch11').hidden=true;return}
 const k=kick11,b=$('pitch11'),btn=$('strike11'),on=!!k.state;
 const passenger=coach11.aboard;
 const other=!on&&(hoopZone11()?{label:'广场投篮　K'}:railContext11());
 b.hidden=!on&&(!other&&!kickZone11()||!!deck11.panel||!!nav11.target&&!nav11.arrived&&!passenger);if(b.hidden)return;
 $('kickInfo11').hidden=!on&&!passenger;$('quitKick11').hidden=!on;
 b.classList.toggle('busRide11',passenger);
 if(passenger){
  const s=coach11,o=s.unit,moving=o.state==='cruise';
  const i=moving&&o.to?o.to.i:o.stop.i;
  const remain=o.to?Math.max(0,o.to.m-o.m):0;
  const ratio=1-remain/Math.max(.1,(o.to?.m||0)-o.stop.m);
  $('kickScore11').textContent='2 路　'+(moving?'下一站 · ':'本站 · ')+s.names[i];
  $('kickHint11').textContent=(moving?Math.ceil(remain)+' 米':o.to?'开往'+s.names[o.stop.d>0?2:0]:'终点站')+'　·　'+['前排','侧窗','车外'][s.view]+'  C';
  $('force11').style.transform='scaleX('+ratio+')';$('force11').style.background='#8bd9c3'
 }
 const aiming=k.state==='aim',done=k.state==='done';
 const label=other?other.label:!on?'点球练习　K':done?'再来一组　K':aiming?k.held?'松开射门':'按住蓄力　K':k.result||'射门';
 if(btn.textContent!==label)btn.textContent=label;
 if(on){
  const status=(done?'本轮 '+k.goals+' / 5　最佳 '+k.best:'第 '+(k.index+1)+' / 5 球　进球 '+k.goals);
  if($('kickScore11').textContent!==status)$('kickScore11').textContent=status;
  const arg=done?k.history.map(t=>t?'●':'○').join('　'):aiming?'拖动或 ← → 瞄准　'+(k.aim>.004?'左':k.aim<-.004?'右':'正中')+(Math.abs(k.aim)<.004?'':Math.abs(11*Math.tan(k.aim)).toFixed(1)+' m'):Math.round(k.v0*3.6)+' km/h';
  if($('kickHint11').textContent!==arg)$('kickHint11').textContent=arg;
  $('force11').style.transform='scaleX('+k.force+')';$('force11').style.background=k.force>.87?'#ffa16b':'#a0edbb'
 }
}
function bootDown11(){
 if(optics11.locked||optics11.busy)return;
 if(hoops11.phase||hoopZone11())return hoopDown11();
 const other=!kick11.state&&railContext11();if(other){other.action?.();return}
 const k=kick11;
 if(!k.state||k.state==='done'){kickStart11();return}
 if(k.state==='aim'){k.held=true;k.force=0;k.clock=0}
}
function bootUp11(cancel=false){
 if(hoops11.phase)return hoopUp11(cancel);
 const k=kick11;
 if(!k.held||k.state!=='aim')return;
 k.held=false;
 if(cancel||document.querySelector('dialog[open]')){k.force=0;return}
 k.state='run';k.clock=0;k.v0=10.84+16.68*k.force;kickHUD11()
}
function kickImpact11(type){
 if(!audio11.ctx||!audio11.on)return;
 const at=audio11.ctx.currentTime;
 if(type==='post')objectSound11(873,679,at,.44,.077,.012,'triangle');
 else if(type!=='net')objectSound11(type==='foot'?156:112,39,at,.153,type==='foot'?.31:.102);
 tap11(type==='net'?2446:1283,type==='net'?.24:.084,type==='foot'?.27:.114)
}
function kickFlight11(){
 const k=kick11,a=.054+.389*k.force**1.55,v=k.v0*Math.cos(a);
 k.vel=[v*Math.cos(k.aim),v*Math.sin(k.aim),k.v0*Math.sin(a)];
 k.yaw=k.aim;k.state='flight';k.clock=0;k.run=1;
 kickImpact11('foot')
}
function keeper11(k){
 let z=k.guard;
 if(k.state==='flight'&&k.clock>.204){
  if(!k.reaction){
   let a=k.ball[1]+k.vel[1]*(50.26-k.ball[0])/Math.max(k.vel[0],4.);
   k.reaction={start:z,y:clamp(a*.865+.247*Math.sin(k.index*8.461+.37),-2.345,2.345)}
  }
  const r=k.reaction,f=clamp((k.clock-.204)/.438,0,1);
  k.guard=r.start+(r.y-r.start)*Math.sin(f*PI*.5);
  k.dive=Math.sin(f*PI)*Math.min(1.,Math.abs(r.y-r.start)*.64);
  k.lean=clamp((r.y-r.start)*.52,-1,1)*k.dive
 }else if(k.state!=='done')k.guard=.395*Math.sin(k.touch*2.34+k.index*5.1)
}
function kickStep11(k,h){
 const b=k.ball,v=k.vel,r=.11;
 v[2]-=9.81*h;
 const drag=1-.013*h*Math.hypot(...v);
 for(let i=0;i<3;i++){v[i]*=drag;b[i]+=v[i]*h}
 k.spin+=h*Math.hypot(v[0],v[1])/r*(b[2]<.13?1:.23);k.yaw=Math.atan2(v[1],v[0]);
 // Damped floor, weather-dependent restitution and rolling friction.
 const base=r-(Math.abs(b[0])>52?.036:0);
 if(b[2]<base){
  b[2]=base;
  if(v[2]<-.59){
   if(v[2]<-2.15)kickImpact11('turf');
   v[2]*=-.54+.162*climate10.wet;v[0]*=.874;v[1]*=.874
  }else{
   v[2]=0;const f=Math.max(0,1-h*(2.478-.82*climate10.wet)/Math.max(.01,Math.hypot(...v)));
   v[0]*=f;v[1]*=f
  }
 }
 // Resolve posts as cylinders, shrink the open rectangle by the ball radius.
 for(let [axis,t] of [[1,3.717],[1,-3.717],[2,2.499]]){
  if(axis===2?Math.abs(b[1])>3.86:b[2]>2.651)continue;
  const x=b[0]-51,y=b[axis]-t,d=Math.hypot(x,y);
  if(d>=r+.057||d<.00001)continue;
  const u=x/d,w=y/d,s=u*v[0]+w*v[axis];
  if(s>=0)continue;
  b[0]=51+u*(r+.057);b[axis]=t+w*(r+.057);
  v[0]-=1.67*s*u;v[axis]-=1.67*s*w;k.post=true;kickImpact11('post')
 }
 // Keeper torso, feet and the two outstretched hands use the same pose as the rig.
 if(!k.net&&!k.saved&&Math.abs(b[0]-50.17)<.404&&v[0]>0){
  const y=b[1]-k.guard,z=b[2]-k.dive*.289,side=y+k.lean*(.80-z)*.61;
  if(z<1.74&&z>-.08&&Math.abs(side)<.342||Math.abs(side)<.836&&Math.abs(z-1.141)<.276){
   k.saved=true;k.result='扑出';v[0]*=-.36;v[1]+=side*2.337;v[2]*=.57;kickImpact11('turf')
  }
 }
 if(!k.net&&b[0]>51+r&&Math.abs(b[1])<3.717-r&&b[2]<2.499-r){
  k.net=true;k.goals++;k.result=k.post?'折射入网':'进球';k.history.push(1)
 }
 if(k.net){
  const x=53.16-r-.54*Math.max(0,b[2]-.065);
  if(b[0]>x){if(v[0]>4)kickImpact11('net');b[0]=x;v[0]=-Math.abs(v[0])*.135;v[1]*=.521;v[2]*=.21}
  if(b[0]>51&&Math.abs(b[1])>3.717-r){b[1]=Math.sign(b[1])*(3.717-r);v[1]*=-.235}
 }else if(!k.saved&&(b[0]>51.34||k.post&&v[0]<0||k.clock>1.7))k.result=k.post?'中柱':'偏出'
}
function matchTick11(dt){
 const k=kick11;
 if(!k.state)return;
 if(!kickZone11()||Math.hypot(cx-k.cx,cy-k.cy)>.235||nav11.target||Math.abs(ride10.joyX)+Math.abs(ride10.joyY)>.16){
  kickHome11();return
 }
 k.clock+=dt;k.touch+=dt;
 if(k.state==='aim'){
  k.aim=clamp(angle11(heading-k.axis),-.464,.464);
  if(k.held)k.force=1-Math.abs(1-(k.clock/1.07)%2);
  kickPosition11()
 }else if(k.state==='run'){
  k.run=clamp(k.clock/.649,0,1)**1.286;kickPosition11();
  rig11.step=.862;ride10.phase=k.run*PI*3.126;
  if(k.run>=1){kickFlight11();k.saved=false}
 }else if(k.state==='flight'){
  const n=Math.max(1,Math.ceil(dt*240));
  for(let j=0;j<n;j++)kickStep11(k,dt/n);
  if(k.clock>2.354){
   if(!k.net)k.history.push(0);
   k.index++;
   if(k.index===5){
    k.best=Math.max(k.goals,k.best);k.state='done';
    try{localStorage.setItem('xm.kickBest11',String(k.best))}catch{}
   }else kickLine11()
  }
 }
 if(!rig11.third){
  elev=mix11(elev,k.state==='aim'?.254:.077,6.13,dt);
  rig11.zoom=mix11(rig11.zoom,k.state==='aim'?1.04:1.284,4.4,dt)
 }else{
  rig11.tilt=mix11(rig11.tilt,k.state==='aim'?.238:.146,5.04,dt);
  rig11.zoom=mix11(rig11.zoom,k.state==='aim'?1.097:1.29,4.23,dt)
 }
 keeper11(k);kickHUD11();redraw()
}
function shootPose11(){
 const k=kick11,t=k.state==='run'?k.clock-.649:k.state==='flight'?k.clock:1;
 return t<-.225||t>.486?0:Math.sin((t+.038)*14.9)*Math.exp(-12*t*t)
}
function setupPitch11(){
 const b=$('strike11');
 b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);bootDown11()};
 b.onpointerup=()=>bootUp11();b.onlostpointercapture=()=>bootUp11(true);
 b.oncontextmenu=e=>e.preventDefault();
 b.onclick=e=>{if(e.detail===0){bootDown11();bootUp11()}};
 $('quitKick11').onclick=()=>hoops11.phase?hoopExit11():kickHome11()
}
window.addEventListener('keydown',e=>{
 if(!ready||!walking||deck11.intro||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 const key=e.key.toLowerCase();
 if(key==='k'&&(kickZone11()||hoopZone11()||railContext11()?.key==='k')){
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)bootDown11()
 }
},true);
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='k')bootUp11()});
window.addEventListener('blur',()=>bootUp11(true));
