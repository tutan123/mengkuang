// Authoritative position is always the player contact point in the map's ENU-like
// axes (X north, Y west). A separate camera is lent to the renderer only for its draw.
const rig11={
 third:false,drone:false,last:'walk',distance:3.56,orbit:0,tilt:.128,
 facing:0,bearing:0,leg:0,bob:0,air:0,vertical:0,step:0,stepY:0,
 spin:0,lean:0,idle:0,controller:false,reverse:false,vel:[0,0,0],
 az:0,al:0,frame:null,lookMode:false,freeTurn:0,tiltAim:0,anchor:null,
 suspension:null,showHints:true,turnKey:0,zoom:1,boostFly:0
};
const angle11=a=>Math.atan2(Math.sin(a),Math.cos(a));
const mix11=(a,b,r,dt)=>a+(b-a)*(1-Math.exp(-r*dt));
function motionMode11(){return coach11.aboard?'bus':drive11.active?'car':rig11.drone?'drone':!free7()?'view':ride10.motor?'moped':ride10.bike?'cycle':'walk'}
function motionReset11(){
 coachClear11();
 if(optics11.locked){optics11.locked=false;updateOptics11()}
 if(kick11.state)kickHome11();
 if(hoops11.phase)hoopExit11();
 endTrip11();
 Object.assign(rig11,{suspension:null,drone:false,orbit:0,tilt:.128,air:0,vertical:0,bob:0,lean:0,leg:0,freeTurn:0,spin:0,zoom:1,vel:[0,0,0],anchor:null,step:0,stepY:0});
 Object.assign(drive11,{active:false,visible:false,v:0,dist:0,turn:0,brake:false});
 keys5.clear()
}
function idleRide11(){
 endTrip11();
 rig11.boostFly=0;ride10.v=0;ride10.brake=false;ride10.boost=false;ride10.steer=0;resetJoy10();
 keys5.clear();drive11.brake=false;drive11.v=0;drive11.turn=0;rig11.vel.fill(0)
}
function placeFree11(x,y,a=heading,alt=.015){
 if(rail8())return false;
 const n=safe7(x,y);if(!n)return false;
 const id=active?.key||'tower';
 loc6.here=id;SIX.poses.here=[...n,0,a,alt,17.7];
 open6('here',false);rig11.facing=heading;rig11.bearing=heading;
 return true
}
function mode11(k,asUser=true){
 if(coach11.aboard){if(k==='walk'&&!coach11.request)coachAction11();else toast11('请先按 K 到站下车');return}
 if(!ready)return;
 if(kick11.state)kickHome11();
 if(hoops11.phase)hoopExit11();
 if(asUser){stopFly8();idleRide11()}
 const mode=motionMode11();
 if(mode===k&&walking)return;
 if(k==='drone'){
  if(!walking){SIX.poses.here=[cx,cy,0,heading,.23,19.4];open6('here',false)}
  if(free7()){
    rig11.anchor=[cx,cy,heading];cz+=11.7;elev=.281
  }
  rig11.drone=true;drive11.active=drive11.visible=false;ride10.motor=ride10.bike=false;
  rig11.orbit=0;rig11.vel.fill(0);
  ui5();redraw(true);return
 }
 if(rail8()||!walking){open6(k==='car'?'row10':$('spawn10').value||'row10',false)}
 if(!free7()&&!placeFree11(cx,cy,heading,.03)){open6('row10',false)}
 if(mode==='car'){
  const a=drive11.angle;
  let n=safe7(cx-Math.sin(a)*1.46,cy+Math.cos(a)*1.46);
  if(n)[cx,cy]=n;heading=a
 }
 drive11.active=drive11.visible=false;rig11.drone=false;
 rig11.bob=rig11.air=rig11.orbit=rig11.freeTurn=rig11.lean=0;
 if(k==='car'){
  const lane=startLane11(cx,cy,heading,true,false);
  if(lane){cx=lane.x;cy=lane.y;heading=lane.face}
  if(autoHit11(cx,cy,heading)){
   let found=false;
   for(let i=0;i<48&&!found;i++)for(let j=0;j<12;j++){
    const a=j*PI/6,x=cx+.55*i*Math.cos(a),y=cy+.55*i*Math.sin(a);
    if(!autoHit11(x,y,heading)){cx=x;cy=y;found=true;break}
   }
   if(!found)return msg('附近道路空间不足，可在主街切换驾驶')
  }
  ride10.motor=ride10.bike=false;rig11.third=true;rig11.tilt=.164;rig11.distance=6.04;
  Object.assign(drive11,{x:cx,y:cy,body:0,color:3,angle:heading,active:true,visible:true,v:0,dist:0,turn:0,brake:false});
  cz=surface7(cx,cy)[0]+1.233;elev=.027;
 }else{
  const bike=k==='cycle'||k==='moped';if(!ride10.bike&&bike&&Math.abs(cy-center7(cx))<6.3&&Math.abs(cx+336)<96)heading=.05993;
  start10(bike,k==='moped');
  rig11.distance=ride10.motor?4.887:bike?4.42:3.5;rig11.tilt=bike?.128:.104;
  if(!bike)elev=.016
 }
 rig11.facing=heading;rig11.bearing=heading;rig11.last=k;ui5();redraw(true)
}
function turnCamera11(dx,dy,locked=false){
 const mul=locked?1:-1;
 if(coach11.aboard){
  const s=coach11;s.pan=angle11(s.pan-dx*.0039*mul);s.tilt=clamp(s.tilt+dy*.0034*mul,s.view===2?-.304:-1.126,s.view===2?.88:1.137);
  coachCamera11();redraw(true);return
 }
 if(rig11.drone||!free7()){
  heading-=dx*.0035*mul;elev=clamp(elev+dy*.0035*mul,-1.318,1.502)
 }else if(drive11.active||ride10.bike){
  rig11.orbit=clamp(rig11.orbit-dx*.0043*mul,rig11.third?-PI:-1.473,rig11.third?PI:1.473);
  rig11.freeTurn=1.09;
  if(rig11.third)rig11.tilt=clamp(rig11.tilt+dy*.0033*mul,-.162,1.12);
  else elev=clamp(elev+dy*.0033*mul,-1.21,.93);
 }else{
  heading-=dx*(hoops11.phase?.00104:.0036)*mul;rig11.freeTurn=1.09;
  if(rig11.third)rig11.tilt=clamp(rig11.tilt+dy*.0033*mul,-.15,1.2);
  else elev=clamp(elev+dy*.0033*mul,-1.28,1.31);
 }
 redraw(true)
}
function zoomView11(ratio){
 if(rig11.third&&free7())rig11.distance=clamp(rig11.distance*ratio,drive11.active?3.14:1.23,12.);
 else rig11.zoom=clamp(rig11.zoom/ratio,.72,2.33);
 redraw(true)
}
function changeView11(force){
 if(coach11.aboard)return coachToggle11();
 if(!free7())return;
 rig11.third=force??!rig11.third;
 rig11.distance=drive11.active?6.04:ride10.bike?4.42:3.5;
 rig11.tilt=drive11.active?.16:.103;rig11.orbit=0;
 if(drive11.active)drive11.visible=rig11.third;
 if(!rig11.third)elev=drive11.active?.114:ride10.motor?.211:ride10.bike?.139:.017;
 redraw(true)
}
// Analytic critically damped response for steps and the sprung rider.
// Never feed the camera height back into foot contacts, AI, terrain or routes.
function suspension11(dt){
 const r=rig11;
 if(coach11.aboard||!free7()||dt<=0){r.suspension=null;return}
 const ground=surface7(cx,cy)[0],mode=motionMode11(),s=r.suspension;
 if(!s||mode!==s.mode||Math.abs(s.h-ground)>.72||Math.hypot(cx-s.x,cy-s.y)>2.9){
  r.suspension={mode,x:cx,y:cy,h:ground,v:0};
  return
 }
 const w=drive11.active?24:ride10.bike?21:18;
 const k=Math.exp(-w*dt),d=s.h-ground,j=s.v+w*d;
 Object.assign(s,{x:cx,y:cy,h:ground+clamp(k*(d+j*dt),-.245,.29),v:clamp(k*(s.v-w*j*dt),-2.57,2.57)});
 if(Math.abs(s.h-ground)>.00027)redraw()
}
function beginCamera11(){
 const r=rig11;
 if(coach11.aboard||!free7()){r.frame=null;return null}
 const bike=ride10.bike,auto=drive11.active;
 const original=[cx,cy,cz,heading,elev];
 const foot=surface7(cx,cy)[0], spring=r.suspension;
 const travel=spring&&spring.x===cx&&spring.y===cy?clamp(spring.h-foot,-.245,.29):0;
 const eyeZ=foot+travel;
 const face=auto?drive11.angle:bike?heading:(r.third?r.facing:heading);
 let aim=heading+r.orbit;
 let slope=0;
 if(auto||bike){
  const x=Math.cos(face)*.96,y=Math.sin(face)*.96;
  slope=clamp((surface7(cx+x,cy+y)[0]-surface7(cx-x,cy-y)[0])/1.92,-.16,.16)
 }
 r.frame={x:cx,y:cy,z:foot+r.air,face,aim,slope,auto,bike,foot};
 cz+=travel;
 heading=aim;
 if(r.third){
  let reach=r.distance,limit=reach;
  const height=eyeZ+(auto?1.34:ride10.motor?1.066:bike?1.308:1.328)+r.air*.61;
  const dx=-Math.cos(aim)*Math.cos(r.tilt),dy=-Math.sin(aim)*Math.cos(r.tilt),dz=Math.sin(r.tilt);
  for(let j=.31;j<reach+.2;j+=.17){
   let px=cx+j*dx,py=cy+j*dy;
   if(blocked7(px,py,.154)||surface7(px,py)[0]+.22>=height+dz*j){limit=Math.max(.22,j-.247);break}
  }
  reach=Math.min(reach,limit);
  cx+=dx*reach;cy+=dy*reach;
  if(kick11.state){cx+=.714*Math.sin(aim);cy-=.714*Math.cos(aim)}
  cz=Math.max(height+dz*reach,surface7(cx,cy)[0]+.35);
  elev=r.tilt+(auto?-.027:ride10.motor?.014:bike?Math.atan2(.36,Math.max(1.7,reach)):-.038);
  r.frame.hidden=reach<(auto?2.382:bike?1.196:.575);
  if(auto)drive11.visible=!r.frame.hidden;
  if(r.frame.hidden){cx=original[0];cy=original[1];cz=original[2]+r.air+travel;elev=original[4]}
 }else{
  cz+=r.air;
  if(auto){cx+=.025*Math.cos(face)-.349*Math.sin(face);cy+=.025*Math.sin(face)+.349*Math.cos(face);cz+=.016;drive11.visible=false}
  if(ride10.motor){
   cx-=.108*Math.cos(face)+.063*r.lean*Math.sin(face);
   cy-=.108*Math.sin(face)-.063*r.lean*Math.cos(face);
   cz-=.061
  }else if(bike){
   cx-=.094*Math.cos(face)+.097*r.lean*Math.sin(face);
   cy-=.094*Math.sin(face)-.097*r.lean*Math.cos(face);
   cz+=.059
  }
  elev-=slope*.73
 }
 if(!r.third||r.frame.hidden){
  if(auto)r.frame.foot=eyeZ;
  if(bike)r.frame.z+=travel
 }
 return original
}
function endCamera11(old){
 if(old)[cx,cy,cz,heading,elev]=old;
}
function autoHit11(x,y,a){
 const co=Math.cos(a),si=Math.sin(a);
 for(let d of [-1.57,-.52,.52,1.57]){
  const X=x+d*co,Y=y+d*si;
  if(blocked7(X,Y,.89))return true;
  if(hitsCar11(X,Y,.921))return true;
  if(live7)for(let p of people7)if(Math.hypot(p.x-X,p.y-Y)<1.136)return true
 }
 return false
}
function driveTick11(dt,f,side){
 const d=drive11,r=ride10,v=d.v,wet=climate10.wet;
 const reverse=f<0&&v<.02&&keys5.has('s')&&!r.brake;
 const u=Math.cos(d.angle),w=Math.sin(d.angle);
 const grade=clamp(surface7(cx+u,cy+w)[0]-surface7(cx,cy)[0],-.16,.16);
 const brake=r.brake?8.76:f<0&&v>0?-f*5.48:f>0&&v<0?4.81:0;
 const throttle=reverse?2.04*f:f>0?3.115*f:0;
 const sign=Math.sign(v);
 let speed=v+dt*(throttle-sign*(brake*(1.-.301*wet)+.382+.016*v*v)-(Math.abs(v)>.53?5.91*grade:0));
 if(sign&&v*speed<0)speed=0;
 speed=clamp(speed,-3.01,r.boost?15.41:11.13);
 d.brake=!!brake;d.turn=mix11(d.turn,-.54*side/(1.+.064*Math.abs(speed)),5.97,dt);
 let a=d.angle+Math.tan(d.turn)*speed*dt/2.686*(1.-wet*.112);
 let parts=Math.max(1,Math.ceil(Math.abs(speed*dt)/.189));
 r.blocked=false;
 for(let i=0;i<parts&&speed!==0;i++){
   let X=cx+speed*dt/parts*Math.cos(a),Y=cy+speed*dt/parts*Math.sin(a);
   if(autoHit11(X,Y,a)||Math.abs(surface7(X,Y)[0]-surface7(cx,cy)[0])>.206){
    speed=0;d.brake=true;r.blocked=true;break
   }
   cx=X;cy=Y;heading=d.angle=a;d.dist+=speed*dt/parts;r.odometer+=Math.abs(speed*dt/parts);
 }
 d.v=speed;r.v=Math.abs(speed);d.x=cx;d.y=cy;cz=surface7(cx,cy)[0]+1.233;
 if(side||speed||v||r.brake||Math.abs(d.turn)>.001)redraw(true)
}
function flyTick11(dt){
 const r=rig11;
 const axis=(a,b)=>Number(keys5.has(a))-Number(keys5.has(b));
 const f=clamp(axis('w','s')+ride10.joyY,-1,1),side=clamp(axis('d','a')+ride10.joyX,-1,1);
 const z=axis(' ','control')+axis('r','q')+r.boostFly;
 const rate=(ride10.boost?41:10)*Math.max(.62,Math.min(2.9,(cz-(rail8()?0:ground(cx,cy)))/30));
 let a=Math.cos(heading),b=Math.sin(heading);
 const req=[f*a+side*b,f*b-side*a,z*.73];
 for(let j=0;j<3;j++)r.vel[j]=mix11(r.vel[j],rate*req[j],7.42,dt);
 if(Math.max(...r.vel.map(Math.abs))<.004)return;
 let x=cx+r.vel[0]*dt,y=cy+r.vel[1]*dt;
 cx=rail8()?clamp(x,-131,153):clamp(x,-10187,13190);
 cy=rail8()?clamp(y,-91,92):clamp(y,-3340,14391);
 const floor=rail8()?3:surface7(cx,cy)[0]+3;
 cz=clamp(cz+r.vel[2]*dt,floor,rail8()?108:680);
 ride10.v=Math.hypot(...r.vel);ride10.odometer+=ride10.v*dt;redraw(true)
}
function viewTick11(dt){
 let r=rig11;
 if(!walking)return;
 const axis=(a,b)=>Number(keys5.has(a))-Number(keys5.has(b));
 const yaw=axis('arrowright','arrowleft'),pitch=axis('arrowdown','arrowup');
 if(yaw||pitch)turnCamera11(yaw*dt*(hoops11.phase?143:kick11.state?92:351),pitch*dt*233,true);
 r.freeTurn-=dt;
 if((drive11.active||ride10.bike)&&r.freeTurn<=0&&Math.abs(r.orbit)>.001&&ride10.v>.17){
   r.orbit=mix11(r.orbit,0,4.6,dt);redraw(true)
 }
 if(r.drone)return flyTick11(dt);
 if(!free7())return;
 if(r.air>0||r.vertical!==0){
  r.vertical-=9.81*dt;r.air+=r.vertical*dt;
  if(r.air<=0)r.air=r.vertical=0;redraw(true)
 }
 const diff=angle11(r.bearing-r.facing);
 if(!ride10.bike&&!drive11.active&&Math.abs(diff)>.001){
  r.facing+=diff*(1.-Math.exp(-dt*11));redraw()
 }
 r.idle+=dt;
}
function modeKey11(e){
 if(!walking||!ready||deck11.intro||document.querySelector('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey&&e.key!=='Control'||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 const k=e.key.toLowerCase();
 if(coach11.aboard&&['escape',' ','j'].includes(k)&&!optics11.locked){
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat&&(k!=='escape'||!coach11.request))coachAction11();return
 }
 if((kick11.state||hoops11.phase)&&(k==='escape'||['w','a','s','d','j',' ','m','e'].includes(k))){
  if(hoops11.phase)hoopExit11();else kickHome11();if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();return}
 }
 if(optics11.locked&&!['p','escape','f','l'].includes(k))return;
 if(['arrowup','arrowdown','arrowleft','arrowright'].includes(k)||rig11.drone&&[' ','control','r','q'].includes(k)){
  keys5.add(k);e.preventDefault();e.stopImmediatePropagation();return
 }
 if(e.repeat)return;
 if(k==='j'&&free7()){e.preventDefault();e.stopImmediatePropagation();toggleTrip11();return}
 if(k===' '&&free7()&&!ride10.bike&&!drive11.active){
  if(rig11.air===0)rig11.vertical=3.416;
  e.preventDefault();e.stopImmediatePropagation();return
 }
 if(k==='shift')ride10.boost=true;
 const m={1:'walk',2:'cycle',3:'car',4:'drone',5:'moped',v:drive11.active?'walk':'car',b:ride10.bike?'walk':'cycle',g:rig11.drone?'walk':'drone'}[k];
 if(m){e.preventDefault();e.stopImmediatePropagation();mode11(m);return}
 if(k==='c'){e.preventDefault();changeView11()}
}
window.addEventListener('keydown',modeKey11,true);
window.addEventListener('blur',idleRide11);
document.addEventListener('visibilitychange',()=>{if(document.hidden)idleRide11()});
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas)turnCamera11(e.movementX,e.movementY,true)
});
canvas.addEventListener('dblclick',e=>{
 if(walking&&e.pointerType!=='touch')canvas.requestPointerLock?.()?.catch(()=>{})
});
