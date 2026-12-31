// The playable section follows OSM way 103195121. The 2 service sign in 220959
// and both directions of the public timetable establish order, not exact kerbs.
// Stop 1 is a projection of the hotel onto the mapped street, stop 2 uses the
// pair of mapped bus stops. Stations are projections in metres, not lat/lon.
const coach11={
 names:['锰矿','鹤岭大厦','运输部'],stops:[],boards:[],unit:null,
 aboard:false,request:false,view:0,pan:0,tilt:0,trip:0,pending:null
};
const smoothCoach11=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function coachWindow11(b,l,w,h){
 const u=Math.cos(b.angle),v=Math.sin(b.angle),m=Math.cos(b.grade),n=Math.sin(b.grade);
 const a=m*l-n*h;
 return [b.x+a*u-w*v,b.y+a*v+w*u,b.z+n*l+m*h]
}
function coachGrade11(b){
 const f=Math.cos(b.angle),g=Math.sin(b.angle);
 const level=t=>(surface7(b.x+f*t+g*.929,b.y+g*t-f*.929)[0]+surface7(b.x+f*t-g*.929,b.y+g*t+f*.929)[0])*.5;
 const a=level(-2.275),z=level(1.98);
 b.grade=Math.atan((z-a)/4.255);
 b.z=a+2.275*Math.tan(b.grade)+.012;
}
function coachBuild11(){
 const s=coach11;
 if(s.stops.length)return;
 const way=highway11(103195121).filter(([x,y])=>x>=-832&&x<=-25&&y< -392).sort((a,b)=>a[0]-b[0]);
 for(let d of [1,-1]){
  const route=d===1?3:4,lane=roadLanes11[route]=createLane11(d>0?way.slice().reverse():way,false,1.696);
  for(let [i,[X,Y]]of [[-124.45,-484.15],[-320,-486.1],d>0?[-796.1885,-465.2527]:[-816.7565,-453.3972]].entries()){
   const m=nearestLane11(lane,X,Y)[0]-3.16;
   const [x,y,a]=laneSample11(lane,m);
   const curb=(u,r)=>[x+u*Math.cos(a)+r*Math.sin(a),y+u*Math.sin(a)-r*Math.cos(a)];
   let foot;
   for(let r of [2.97,2.58,3.31,3.73,2.29,4.17]){
    for(let u of [3.158,2.761,3.727,2.21,4.09,.1,-.4,-1.31]){
     const [X,Y]=curb(u,r);
     if(!blocked7(X,Y,.451)){foot=[X,Y];break}
    }
    if(foot)break
   }
   const stop={i,d,m,a,x,y,route,foot:foot||curb(3.16,2.9)};
   s.stops.push(stop);
   if(i===1||i===2&&d<0){
    const type=i===2?2:d>0?0:1;
    for(const [u,r] of [[4.88,3.378],[4.76,3.144],[5.14,2.946],[1.287,3.23],[5.76,3.747],[5.87,2.887]]){
     const [x,y]=curb(u,r);
     if(blocked7(x,y,.591)||Math.hypot(x-stop.foot[0],y-stop.foot[1])<1.2)continue;
     const z=surface7(x,y)[0],ang=a+PI*.5;
     s.boards.push([x,y,z,ang,type]);stop.sign=[x,y];
     const corners=[[-.1,-.522],[.1,-.522],[.1,.522],[-.1,.522]].map(([q,v])=>[x+q*Math.cos(ang)-v*Math.sin(ang),y+q*Math.sin(ang)+v*Math.cos(ang)]);
     obstacle7([corners]);break
    }
   }
  }
 }
}
function coachStop11(i,d){return coach11.stops.find(s=>s.i===i&&s.d===d)}
function coachNear11(){
 if(!walking||deck11.intro||rail8()||motionMode11()!=='walk'||excursion11.on||!coach11.stops.length)return null;
 if(Math.hypot(cx+124.45,cy+490)<5.41)return coachStop11(0,1);
 let best=null,r=4.58;
 for(let s of coach11.stops){
  if(s.i+s.d<0||s.i+s.d>2)continue;
  const [x,y]=s.foot,[a,b]=s.sign||s.foot;
  let u=Math.min(Math.hypot(cx-x,cy-y),Math.hypot(cx-a,cy-b));
  if(u<r){best=s;r=u}
 }
 return best
}
function coachBusy11(s){
 return traffic7.some(o=>{
  const u=o.x-s.x,v=o.y-s.y;
  return Math.abs(u*Math.cos(s.a)+v*Math.sin(s.a))<7.53&&Math.abs(v*Math.cos(s.a)-u*Math.sin(s.a))<2.31
 })
}
function coachBegin11(s){
 if(!s||coach11.aboard)return;
 if(!live7)$('live7').click();
 if(!$('showB').checked)$('showB').click();
 if(coachBusy11(s)){
  coach11.pending=s;toast11('前车驶离后上车　K 取消候车');return
 }
 idleRide11();selectRoute11(null);popup11('');
 const b={route11:s.route,bus:true,m:s.m,v:0,dist:0,speed:8.7,brake:true,turn:0,stop:s,to:coachStop11(s.i+s.d,s.d),
  state:'boarding',age:0,door:0,wiper:0,arm:0,pitch:0,bank:0};
 snapLane11(b);coachGrade11(b);
 Object.assign(coach11,{unit:b,aboard:true,pending:null,request:false,trip:0,previous:rig11.third,view:0,pan:0,tilt:0});
 rig11.third=false;rig11.frame=null;rig11.orbit=rig11.air=rig11.vertical=0;rig11.zoom=1;
 ride10.blocked=false;span=82;coachCamera11();hud11(true);redraw(true)
}
function coachClear11(){
 const s=coach11;
 if(s.aboard){rig11.third=s.previous;ride10.v=0}
 Object.assign(s,{aboard:false,request:false,unit:null,pending:null})
}
function coachLeave11(){
 const s=coach11,b=s.unit;
 if(!s.aboard||!b)return;
 const at=b.stop;
 s.aboard=false;s.request=false;s.pending=null;
 b.state='exchange';b.age=.82;b.door=1;
 rig11.third=s.previous;rig11.zoom=1;rig11.suspension=null;
 const [x,y]=at.foot;
 const next=coachStop11(at.i,-at.d),terminal=!b.to;
 const aim=terminal&&at.i===2?Math.atan2(next.foot[1]-y,next.foot[0]-x):b.angle+1.071;
 const landed=placeFree11(x,y,aim,.05);
 if(!landed){cx=x;cy=y;cz=surface7(cx,cy)[0]+1.66;heading=aim;elev=.03}
 start10(false);ride10.odometer=s.trip;
 // open6 resets the player. Keep the vehicle running after getting off.
 s.unit=b;
 toast11(s.names[at.i]+' 到站'+(terminal&&at.i===2?'　沿街前行约 23 米可坐返程车':''));
 hud11(true);redraw(true)
}
function coachAction11(){
 const s=coach11,b=s.unit;
 if(s.pending){s.pending=null;toast11('已取消候车');return}
 if(!s.aboard)return coachBegin11(coachNear11());
 if(['boarding','exchange'].includes(b.state)&&b.door>.68||b.state==='boarding'&&b.age<.65)return coachLeave11();
 if(!b.to)return;
 s.request=!s.request;toast11(s.request?'已按铃　'+s.names[b.to.i]+' 下车':'已取消下车');
 coachBell11()
}
function coachContext11(){
 const s=coach11,b=s.unit;
 if(s.pending)return {label:'候车中 · 取消　K',key:'k',action:coachAction11};
 if(s.aboard){
  const stop=b.state==='exchange'||b.state==='boarding';
  return {label:(stop?'本站下车':!b.to?'终点站':s.request?'取消下车':'下站按铃')+'　K',key:'k',action:coachAction11}
 }
 const q=coachNear11();
 return !q?null:{label:'2 路 · 往'+s.names[q.d>0?2:0]+'　K',key:'k',action:coachAction11}
}
function coachBell11(){
 if(typeof busTone11==='function')busTone11()
}
function coachToggle11(){
 const s=coach11;
 s.view=(s.view+1)%3;s.pan=0;s.tilt=0;rig11.zoom=1;coachCamera11();redraw(true)
}
function coachCamera11(){
 const s=coach11,b=s.unit;if(!s.aboard)return;
 const side=s.view===1;
 let x=side?.824:1.303,y=side?-.247:-.194,z=side?1.684:1.898;
 let a=side?-1.336:-.084,h=side?.016:.023;
 if(s.view===2){
  const yaw=b.angle+s.pan-.332,boom=10.04;
  const z0=2.52+boom*Math.sin(.226+s.tilt);
  let d=boom;
  for(let j=5.18;j<=boom;j+=.42){
   const X=b.x-Math.cos(yaw)*j,Y=b.y-Math.sin(yaw)*j;
   if(blocked7(X,Y,.13)&&surface7(X,Y)[0]+2<b.z+z0){
    d=Math.max(5.34,j-.44);break
   }
  }
  cx=b.x-Math.cos(yaw)*d;cy=b.y-Math.sin(yaw)*d;cz=Math.max(surface7(cx,cy)[0]+1.14,b.z+z0);
  heading=yaw;elev=Math.atan2(cz-b.z-1.51,d+1.14);return
 }
 // Board at the front threshold. Follow the aisle without crossing the driver's partition.
 if(b.state==='boarding'&&s.view===0&&b.age<3.12&&Math.abs(s.pan)<.15){
  const f=smoothCoach11((b.age-.688)/1.201),g=smoothCoach11((b.age-1.68)/1.427);
  x=3.128-(3.128-x)*g;
  y=-2.952+2.49*f+.268*g;
  z=1.804+.266*f-.221*g+.031*Math.sin(f*PI*4);
  a=1.63+.829*f-2.543*g;h=.092+.183*Math.sin(f*PI)-.069*g
 }
 const shake=Math.min(1,b.v/6);
 [cx,cy,cz]=coachWindow11(b,x,y+b.bank*.21,z+.005*shake*Math.sin(b.dist*1.828));
 heading=b.angle+a+s.pan;
 elev=clamp(h+s.tilt-b.grade*Math.cos(a+s.pan)+b.pitch,-1.26,1.24)
}
function coachTick11(dt,light){
 const s=coach11;
 if(s.pending){
  let q=coachNear11();if(q!==s.pending)s.pending=null;
  else if(!coachBusy11(q))coachBegin11(q)
 }
 const b=s.unit;if(!b)return;
 b.age+=dt;
 const rain=climate10.rain;
 if(rain>.075||b.wiper>0){
  b.wiper+=dt*(.403+.354*rain);
  if(b.wiper>=1)b.wiper=rain>.075?b.wiper-1:0;
  b.arm=1.367*(.5-.5*Math.cos(2*PI*b.wiper))
 }
 if(b.state==='cruise'){
  const road=roadLanes11[b.route11],remain=(b.to?b.to.m:road.length)-b.m;
  const yieldAt=trafficStop11(b,light);
  const stop=Math.min(remain,yieldAt);
  const bend=Math.max(...[0,4,9,15].map(d=>Math.abs(laneSample11(road,b.m+d)[3])));
  const target=Math.min(b.speed*(1-.135*climate10.wet),Math.sqrt(1.815/Math.max(.001,bend)),Math.sqrt(3.251*Math.max(0,stop)));
  const old=b.v;
  const speed=old+clamp(target-old,-2.357*dt,1.408*dt);
  const delta=Math.min(speed*dt,Math.max(0,stop));
  b.v=delta/Math.max(dt,.00001);b.brake=target<old-.187||stop<.616;
  b.pitch=mix11(b.pitch,(old-b.v)/dt*.0058,3.48,dt);
  b.bank=mix11(b.bank,clamp(-b.v*b.v*b.curve*.012,-.043,.043),4.77,dt);
  b.m+=delta;b.dist+=delta;s.trip+=delta;
  snapLane11(b);coachGrade11(b);
  if(remain-delta<.014){
   if(!b.to){s.unit=null;return}
   b.stop=b.to;b.to=coachStop11(b.stop.i+b.stop.d,b.stop.d);
   b.state='exchange';b.age=0;b.brake=true;b.v=0;coachBell11()
  }
 }else{
  const duration=b.state==='boarding'?4.638:4.938;
  b.door=smoothCoach11(b.age/.732)*(1-smoothCoach11((b.age-duration+.957)/.897));
  b.pitch=mix11(b.pitch,0,5.1,dt);b.bank=mix11(b.bank,0,5.1,dt);
  if(s.aboard&&b.state==='exchange'&&b.age>(s.request?1.11:2.083)&&(!b.to||s.request)){coachLeave11();return}
  if(b.age>duration){b.state='cruise';b.age=0;b.door=0}
 }
 if(s.aboard){ride10.v=b.v;ride10.odometer=s.trip;coachCamera11()}
}
