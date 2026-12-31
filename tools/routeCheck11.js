// Repeatable accelerated physics sweep. When riding, test oriented rectangles
// instead of point-to-centre distances. Also sample approaching red lights.
function runBus11(at=0,dt=.05,start=0,limit=226,req=0){
 const s=coach11;
 const stop=coachStop11(at,at===2?-1:1);
 if(at)placeFree11(...stop.foot,stop.a);
 else open6('bus11',false);
 start10(false);sec7=start;
 let events=[],red=[],overlap=[],foot=[],passed=[],duration=0,last='',catchAt=null,idle=0,longest=0,station=null,seen=0;
 function frame(){let b=s.unit;return [duration.toFixed(2),b.x.toFixed(2),b.v.toFixed(2),b.stop.i,b.state,b.door.toFixed(1),signal7()]}
 const overlap11=(b,c)=>{
  const u=c.x-b.x,v=c.y-b.y;if(u*u+v*v>55)return false;
  const p=Math.abs(Math.cos(b.angle-c.angle)),q=Math.abs(Math.sin(b.angle-c.angle));
  const l=c.body===2?2.071:2.333;
  const along=(a)=>Math.abs(u*Math.cos(a)+v*Math.sin(a));
  const side=(a)=>Math.abs(v*Math.cos(a)-u*Math.sin(a));
  return along(b.angle)<4.026+p*l+q*.94&&side(b.angle)<1.142+q*l+p*.94&&along(c.angle)<l+p*4.026+q*1.142&&side(c.angle)<.94+q*4.026+p*1.142;
 };
 coachAction11();
 for(;duration<limit;duration+=dt){
  const previous=s.unit?.x;
  sec7+=dt;update7(dt);
  if(!s.aboard&&!s.pending){if(s.unit)station=s.unit.stop.i;break}
  if(!s.unit)continue;
  const b=s.unit;
  if(req&&b.state==='cruise'&&b.dist>41&&!s.request){coachAction11();req=0}
  if(last!==b.state){events.push(frame());last=b.state}
  if((previous-cross7)*(b.x-cross7)<=0){passed.push(frame());if(signal7()>1)red.push(frame())}
  if(b.state==='cruise'&&b.v<.07){
   idle+=dt;if(idle>longest){longest=idle;catchAt=frame()}
  }else idle=0;
  for(let o of traffic7)if(overlap11(b,o)){
   seen++;if(overlap.length<3)overlap.push([frame(),o.i,o.x,o.y,o.angle,o.m])
  }
  for(let o of people7){
   const u=o.x-b.x,v=o.y-b.y;
   if(Math.abs(u*Math.cos(b.angle)+v*Math.sin(b.angle))<4.073&&Math.abs(v*Math.cos(b.angle)-u*Math.sin(b.angle))<1.181&&foot.length<3)foot.push([frame(),o.i,o.x,o.y])
  }
 }
 const debug=s.aboard&&s.unit?[
  frame(),trafficStop11(s.unit,signal7()),
  ...traffic7.filter(c=>Math.abs(c.x-s.unit.x)<24).map(o=>[o.i,o.x,o.y,o.v,o.m]),
  ...people7.filter(c=>Math.abs(c.x-s.unit.x)<17&&Math.abs(c.y-s.unit.y)<4).map(o=>[o.i,o.x,o.y,o.wait])
 ]:[];
 return {at,start,dt,events,duration,red,seen,overlap,foot,passed,station,idle:longest,catchAt,blocked:blocked7(cx,cy,.365),mode:motionMode11(),debug}
}
return [runBus11(),runBus11(2),runBus11(0,.086,14,203,1),runBus11(2,.068,19,182,1)]
