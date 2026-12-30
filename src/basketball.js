// The open court is present only on the modern layer. The artist's metre
// dimensions and shot simulation share a frame, with the local +z away from
// the selected rim and the local +x towards the player's right.
const hoops11={phase:'',mesh:null,best:0,shots:[]};
function hoopZone11(){
 const q=DISTRICT11.basket;
 return q?.rim>0&&!fused&&walking&&!deck11.intro&&!rail8()&&motionMode11()==='walk'&&!excursion11.on&&
   Math.abs(q.x-cx)<q.halfLength+3.4&&Math.abs(q.y-cy)<q.halfWidth+2.61
}
function hoopWorld11(p){
 const q=DISTRICT11.basket,s=hoops11.s;
 return [q.x-s*p.z,q.y-s*p.x,q.z+p.y]
}
function hoopLocal11(x,y,z){
 const q=DISTRICT11.basket,s=hoops11.s;
 return {x:s*(q.y-y),y:z-q.z,z:s*(q.x-x)}
}
function hoopSound11(k,v){
 if(!audio11.ctx||!audio11.on)return;
 let at=audio11.ctx.currentTime,w=clamp(v*.044,.04,.46);
 if(k==='floor'){objectSound11(194,72,at,.116,w);tap11(913,.059,w*.47)}
 if(k==='board'||k==='post'){objectSound11(312,92,at,.166,w);tap11(1723,.071,w)}
 if(k==='rim'){objectSound11(909,698,at,.36,w*.56,.008,'triangle');objectSound11(1444,1405,at,.14,w*.4)}
 if(k==='net')tap11(3794,.31,w*.56)
}
function hoopContact11(k,v){
 let o=hoops11;
 if(k==='rim'||k==='board'||k==='post')o[k]=true;
 if(k==='made'){
  o.scored=true;o.goals++;o.points+=o.value;
  o.result=o.board?'打板命中':o.rim?'颠进篮筐':'空心入网'
 }
 if(!o.scored&&k==='floor')o.result=o.rim?'弹框而出':o.board?'打板偏出':o.power<-.02?'力度偏轻':o.power>.02?'力度偏重':'偏出';
 if(k==='out')o.out=true;
 if(!o.out)hoopSound11(k,v)
}
function hoopExit11(){
 let o=hoops11;
 if(!o.phase)return;
 const same=motionMode11()==='walk'&&Math.hypot(cx-o.x,cy-o.y)<1.1;
 if(same){
  [cx,cy,cz,heading,elev]=o.home;rig11.facing=rig11.bearing=heading;rig11.step=0;ride10.v=0;
 }
 Object.assign(rig11,o.lens);rig11.suspension=null;
 o.phase='';o.held=false;o.solver=null;
 $('pitch11').classList.remove('hoops11');kickHUD11();redraw(true)
}
function hoopRound11(){
 const o=hoops11,q=DISTRICT11.basket;
 const [side,back,drift]=[[0,4.524,0],[2.88,3.892,.038],[-3.42,4.364,-.052],[.37,7.345,.04],[-5.15,5.076,-.049]][o.index];
 const [x,y,z]=hoopWorld11({x:side,y:1.653,z:back-q.rim});
 const theta=Math.atan2(q.y-y,q.x+o.s*q.rim-x);
 Object.assign(o,{phase:'aim',time:0,charge:0,held:false,force:0,x,y,theta,aim:drift,
  result:'',scored:false,board:false,rim:false,post:false,out:false,angle:0,dist:Math.hypot(side,back),
  value:Math.hypot(side,back)>6.721?3:2,power:0});
 o.solver=XMHoopPhysics({court:q,wet:climate10.wet,onEvent:hoopContact11});
 cx=x;cy=y;cz=z;heading=theta+drift;
 rig11.facing=rig11.bearing=heading;rig11.step=0;rig11.tilt=.045;elev=-.186;
 rig11.zoom=1.196;rig11.orbit=0;rig11.suspension=null;hoopPose11();hoopHUD11();redraw(true)
}
function hoopStart11(){
 const o=hoops11;if(!hoopZone11())return;
 if(!o.phase){
  o.home=[cx,cy,cz,heading,elev];o.s=cx>=DISTRICT11.basket.x?1:-1;
  const {tilt,zoom,third,distance,orbit}=rig11;o.lens={tilt,zoom,third,distance,orbit}
 }
 idleRide11();selectRoute11(null);popup11('');rig11.air=rig11.vertical=0;
 rig11.third=true;rig11.distance=3.12;
 try{o.best=+localStorage.getItem('xm.basket11')||0}catch{}
 o.points=o.goals=o.index=0;o.shots=[];hoopRound11()
}
function hoopDown11(){
 const o=hoops11;
 if(!o.phase||o.phase==='done')return hoopStart11();
 if(o.phase==='aim'&&!o.held){o.held=true;o.charge=0;o.force=0;hoopHUD11()}
}
function hoopUp11(cancel){
 const o=hoops11;
 if(o.phase!=='aim'||!o.held)return;
 o.held=false;
 if(cancel||optics11.locked||document.querySelector('dialog[open]')){o.force=0;return}
 o.phase='lift';o.time=0;hoopHUD11()
}
function hoopPose11(){
 const o=hoops11;
 const f=o.phase==='lift'?clamp(o.time/.286,0,1):o.phase==='air'?1:0;
 o.bend=o.phase==='aim'&&o.held?Math.min(1,o.charge/.31):o.phase==='lift'?1-f:0;
 o.lift=f*f*(3-2*f);
 o.hold=o.phase==='air'?clamp(1-(o.time-.355)/.588,0,1):o.lift;
 const t=o.hold,b=o.bend;
 o.pose=[.412-.105*t-.064*b,-.041-.046*t,1.19+.85*t-.204*b];
 if(o.phase==='aim'||o.phase==='lift'){
  let [d,r,h]=o.pose;
  o.pos=[o.x+d*Math.cos(heading)-r*Math.sin(heading),o.y+d*Math.sin(heading)+r*Math.cos(heading),DISTRICT11.basket.z+h]
 }
}
function hoopLaunch11(){
 const o=hoops11;
 const p=hoopLocal11(...o.pos);
 // A green release has a small real tolerance. Excess or deficiency
 // changes the initial velocity, never the flight after release.
 o.power=(o.force-.656)*.423;
 const v=o.solver.velocity(p,o.aim,o.power);
 o.speed=Math.hypot(v.x,v.y,v.z);
 o.solver.launch(p,v);o.phase='air';o.time=0;
 if(audio11.on&&audio11.ctx)tap11(793,.127,.074)
}
function hoopTick11(dt){
 const o=hoops11;
 if(!o.phase)return;
 if(!hoopZone11()||Math.hypot(cx-o.x,cy-o.y)>.24||nav11.target||Math.abs(ride10.joyX)+Math.abs(ride10.joyY)>.16){hoopExit11();return}
 o.time+=dt;
 if(o.phase==='aim'){
  o.aim=clamp(angle11(heading-o.theta),-.17,.17);
  if(o.held){o.charge+=dt;o.force=1-Math.abs(1-o.charge%2)}
 }
 heading=o.theta+o.aim;rig11.bearing=rig11.facing=heading;
 hoopPose11();
 if(o.phase==='lift'&&o.time>=.286)hoopLaunch11();
 if(o.phase==='air'){
  const b=o.solver.step(dt);o.pos=hoopWorld11(b);o.angle+=dt*Math.hypot(b.wx,b.wy,b.wz);
  if(o.time>2.53||o.out&&o.time>1.374){
   o.shots.push({made:o.scored,rim:o.rim,board:o.board,dist:o.dist,aim:o.aim,power:o.power});
   if(++o.index===5){
    o.phase='done';o.best=Math.max(o.points,o.best);
    try{localStorage.setItem('xm.basket11',String(o.best))}catch{}
   }else hoopRound11()
  }
 }
 let peak=o.phase==='air'?Math.sin(PI*clamp(o.time/(.848+.106*o.dist),0,1)):0;
 if(!rig11.third){
  elev=mix11(elev,-.186-.53*peak,5.71,dt);rig11.zoom=mix11(rig11.zoom,1.118,4.75,dt)
 }else{
  rig11.tilt=mix11(rig11.tilt,.044-.296*peak,7.42,dt);
  rig11.zoom=mix11(rig11.zoom,o.phase==='air'?1.128:1.221,3.71,dt)
 }
 hoopHUD11();redraw()
}
function hoopHUD11(){
 const o=hoops11,p=$('pitch11');
 p.classList.add('hoops11');p.hidden=!!deck11.panel||optics11.locked;
 if(p.hidden)return;
 $('kickInfo11').hidden=$('quitKick11').hidden=false;
 const done=o.phase==='done',aim=o.phase==='aim';
 const dist=Math.round(o.dist*100*Math.tan(Math.abs(o.aim)));
 const msg=dist<=6?'方向合适':(o.aim>0?'向右调 ':'向左调 ')+dist+' cm';
 const write=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
 write('strike11',done?'再来五球　K':aim?o.held?'绿区松开':'按住蓄力　K':o.result||'出手');
 write('kickScore11',done?'本轮 '+o.points+' 分　最佳 '+o.best+' 分':(o.index+1)+' / 5　'+o.dist.toFixed(1)+' m　'+o.points+' 分');
 write('kickHint11',done?o.shots.map(k=>k.made?'●':'○').join('　'):aim?'← →　'+msg:o.phase==='lift'?'起手':(o.speed*3.6).toFixed(1)+' km/h　'+(o.scored?'+'+o.value+' 分':''));
 const t=$('force11');t.style.transform='scaleX('+o.force+')';t.style.background=Math.abs(o.force-.656)<.036?'#b6ffd1':'#ffe0ab'
}
