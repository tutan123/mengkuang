// The player can take the controls at any point. Each stop and steering angle is
// evaluated along the same offset polylines as the ambient traffic, in metres.
const excursion11={on:false,j:0,status:'',done:0,travel:0,limit:0,stuck:0,mode:'',wait:0};
function endTrip11(notice='',stop=true){
 let a=excursion11;
 if(!a.on)return;
 a.on=false;ride10.blocked=false;
 if(stop){drive11.v=ride10.v=0;ride10.steer=drive11.turn=0;rig11.lean=0;drive11.brake=true}
 $('cruise11').classList.remove('on11');$('cruise11').setAttribute('aria-pressed','false');
 if(notice)toast11(notice);
 redraw(true)
}
function startLane11(x,y,face,car=true,tour=false){
 const ranking=roadLanes11.map((path,id)=>{
  const [m,d]=nearestLane11(path,x,y),p=laneSample11(path,m),along=Math.cos(face-p[2]);
  return {path,id,m,d,score:d+(tour&&path.closed?-10:0)+(tour&&path.closed?0:(1-along)*2.906)}
 }).filter(t=>t.d<(tour?22:18)).sort((a,b)=>a.score-b.score);
 // Allow a little longitudinal clearance if the nominal lane position is occupied.
 for(const {path,id,m}of ranking){
  for(let step of [0,-2.2,-4.8,2.2,4.8,-6.5,7.7,-9.525,10.8]){
   let pos=m+step;
   if(!path.closed&&(pos<3||pos>path.length-8.4))continue;
   let [u,v,h]=laneSample11(path,pos);
   if(car?autoHit11(u,v,h):blocked7(u,v,.439)||hitsCar11(u,v,.785))continue;
   if(live7&&traffic7.some(o=>Math.hypot(o.x-u,o.y-v)<5.1&&Math.abs(angle11(o.angle-h))<1.61))continue;
   return {id,path,pos,x:u,y:v,face:h}
  }
 }
 return null
}
function tripHud11(){
 const button=$('cruise11'),a=excursion11;
 button.hidden=!free7();if(button.hidden)return;
 const icon=a.on?'Ⅱ':'▷';
 let label=drive11.active?'驾车巡游':ride10.motor?'踏板车巡游':ride10.bike?'自动骑行':'沿线步行';
 if(a.on){
  let text=a.status||'巡游中';
  label=text+' · '+meters11(Math.max(0,a.limit-a.travel))
 }
 const name=icon+'  '+label;
 if(button.textContent!==name)button.textContent=name;
 button.title=a.on?'停止巡游　J':'自动漫游　J';
 button.setAttribute('aria-pressed',String(a.on));
 button.classList.toggle('on11',a.on)
}
function toggleTrip11(){
 if(coach11.aboard)return coachAction11();
 const a=excursion11;
 if(a.on){endTrip11('已交还控制');tripHud11();return}
 if(!free7())return;
 let mode=motionMode11();
 idleRide11();
 if(mode==='walk'){
  if(!nav11.target||nav11.arrived){
   const nearby=targets11.filter(t=>Math.hypot(t.x-cx,t.y-cy)>21).sort((m,n)=>Math.hypot(m.x-cx,m.y-cy)-Math.hypot(n.x-cx,n.y-cy));
   selectRoute11(nearby[0])
  }else selectRoute11(nav11.target);
  if(!nav11.path.length||nav11.gaps.length){toast11('前方有未核实路段，请从地图选择可达地点');return}
  Object.assign(a,{j:1,limit:nav11.distance,status:'步行中',to:nav11.target.id});
 }else{
  const lane=startLane11(cx,cy,heading,drive11.active,true);
  if(!lane){
   toast11('请在主街或医院支路开始巡游。地图中可选「鹤岭大厦」。');return
  }
  const {id,path,pos,x,y,face}=lane;
  cx=x;cy=y;heading=drive11.angle=face;rig11.facing=heading;
  drive11.x=x;drive11.y=y;
  cz=surface7(cx,cy)[0]+(mode==='car'?1.233:mode==='moped'?1.502:1.43);
  const end=path.closed?path.length:path.length-pos-3;
  Object.assign(a,{j:id,path,m:pos,limit:end,status:path.closed?'环线':'主街'});
  selectRoute11(null)
 }
 Object.assign(a,{on:true,mode,stuck:0,travel:0,wait:0,done:0});
 hint11(mode==='walk'?'沿导航步行　·　W A S D 接管':'遵循信号灯和前车　·　拖动环视　·　W A S D 接管');
 tripHud11();redraw(true)
}
function autoWalk11(dt){
 const a=excursion11,r=nav11;
 if(!r.target||r.target.id!==a.to||a.j>=r.path.length){endTrip11('已到达');return}
 let [x,y]=r.path[a.j],l=Math.hypot(x-cx,y-cy);
 if(l<.069){a.j++;return}
 const f=Math.atan2(y-cy,x-cx);
 const facing=angle11(f-heading);
 if(rig11.freeTurn<=0)heading+=facing*(1-Math.exp(-dt*4.6));
 const pace=Math.min(2.081*dt,l),oldX=cx,oldY=cy;
 const forward=cx+2.003*Math.cos(f),left=cy+2.003*Math.sin(f);
 const nearZebra=Math.abs(cx-cross7)<1.83&&Math.abs(cy-center7(cx))>=3.86&&
  Math.abs(left-center7(forward))<3.69;
 const yield11=live7&&(nearZebra&&(signal7()!==3||sec7%32>25.)||
   hitsCar11(forward,left,.467)&&!hitsCar11(cx,cy,.483)&&
   traffic7.some(o=>o.v>.42&&Math.hypot(o.x-forward,o.y-left)<4.61));
 if(!yield11)roam7(pace*Math.cos(f),pace*Math.sin(f));
 const d=Math.hypot(cx-oldX,cy-oldY);
 a.stuck=d<.002?a.stuck+dt:0;a.travel+=d;ride10.phase+=d*4.4;
 ride10.odometer+=d;ride10.v=d/dt;rig11.bearing=f;
 rig11.step=mix11(rig11.step,Math.min(1,d/dt),13,dt);
 a.status=a.stuck>.42?'等待通行':'步行中';
 if(a.stuck>39){endTrip11('前方暂时受阻，已停下');return}
 if(a.j===r.path.length-1&&l<.4){r.arrived=true;r.distance=0;endTrip11('抵达 '+r.target.title)}
 redraw(true)
}
function autoRide11(dt){
 let a=excursion11,r=ride10,d=drive11;
 if(motionMode11()!==a.mode){endTrip11();return}
 if(a.mode==='walk'){autoWalk11(dt);return}
 const car=d.active,wet=climate10.wet;
 let [x,y,bearing,bend]=laneSample11(a.path,a.m);
 const c={x,y,angle:bearing,curve:bend,dir:Math.cos(bearing)>0?1:-1,m:a.m,route11:a.j,v:r.v,player:true};
 let distance=a.limit-a.travel;
 let wait=live7?trafficStop11(c,signal7()):Infinity;
 const ahead=Math.max(Math.abs(bend),Math.abs(laneSample11(a.path,a.m+3.3)[3]));
 const limit=Math.min((car?8.85:5.435)*(1-.22*wet),Math.sqrt((car?2.09:1.834)/Math.max(ahead,.0006)),Math.sqrt(Math.max(0,(car?4.73:3.55)*Math.min(distance,wait))));
 let speed=r.v+clamp(limit-r.v,-4.73*dt,(car?1.96:1.482)*dt);
 let dd=Math.min(speed*dt,Math.max(.0,wait),distance);
 let subdivisions=Math.max(1,Math.ceil(dd/.142)),step=dd/subdivisions;
 const travel=a.travel;
 for(let i=0;i<subdivisions&&dd>1e-6;i++){
  const [X,Y,A,C]=laneSample11(a.path,a.m+step);
  if((car?autoHit11(X,Y,A):blocked7(X,Y,.36)||hitsCar11(X,Y,.431))||Math.abs(surface7(X,Y)[0]-surface7(cx,cy)[0])>.226)break;
  a.m+=step;if(a.m>=a.path.length)a.m-=a.path.length;
  cx=X;cy=Y;heading=A;bend=C;a.travel+=step
 }
 dd=a.travel-travel;
 r.v=dd/dt;r.odometer+=dd;r.phase+=dd*2.26;rig11.spin+=dd*1.188;
 r.steer=clamp(-Math.atan(bend*1.614)*2.03,-1,1);
 rig11.lean=mix11(rig11.lean,r.steer*clamp(r.v/6,0,1),6.315,dt);
 a.stuck=dd<.0001?a.stuck+dt:0;
 d.turn=Math.atan(bend*2.686);d.v=car?r.v:0;d.brake=wait<1.15||limit+.144<r.v;
 d.x=cx;d.y=cy;d.angle=heading;
 if(car)d.dist+=dd;
 cz=surface7(cx,cy)[0]+(car?1.233:r.motor?1.502:1.43);
 const cross=Math.abs(cx-cross7);
 a.status=a.stuck>.47?(cross<19&&signal7()!==0?'等待绿灯':'前方让行'):Math.abs(bend)>.044?'转弯':a.path.closed?'环线':'主街';
 if(a.limit-a.travel<.054){endTrip11(a.path.closed?'完成环线巡游':'已到达本段终点');a.done=1}
 else if(a.stuck>46){endTrip11('前方暂时无法通行。可手动绕行。')}
 redraw(true)
}
$('cruise11').addEventListener('click',()=>{toggleTrip11();$('cruise11').blur()});
