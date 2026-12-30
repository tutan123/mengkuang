const result=[];
const cars=traffic7.map(o=>({...o})),humans=people7.map(o=>({...o}));
let p0=performance.now();
for(let t of targets11){
 if(t.id==='row10')continue;
 traffic7=cars.map(o=>({...o}));people7.splice(0,people7.length,...humans.map(o=>({...o})));
 live7=true;open6('row10',false);start10(false);sec7=1+result.length%26;
 nav11.target=t;nav11.arrived=false;
 let begin=performance.now();toggleTrip11();
 const a=excursion11,k={name:t.id,millis:performance.now()-begin,red:[],walked:0,minDist:4.5,maxStep:0,issues:[],wait:[],path:nav11.path};
 const dt=.103;
 let stuck=false;
 for(let i=0;a.on&&i<(a.limit/1.36+132)/dt;i++){
  let x=cx,y=cy,z=cz;
  viewTick11(dt);rideTick10(dt);sec7+=dt;
  if(cx> -729&&cx< -86&&cy> -634&&cy< -425)update7(dt);
  if(i%3===0)routeTick11();
  if(Math.abs(z-cz)>k.maxStep)k.stepAt=[x,y,z,cx,cy,cz,i];k.maxStep=Math.max(k.maxStep,Math.abs(z-cz));
  if(Math.abs(cx-cross7)<2.15&&((cy-center7(cx))*(y-center7(x))<0))k.red.push([i,signal7()]);
  if(hitsCar11(cx,cy,.216)&&k.issues.length<4)k.issues.push([i,cx,cy]);
  if(stuck!==(a.stuck>.64)){stuck=!stuck;k.wait.push([i*dt,cx,cy])}
  k.elapsed=i*dt;
 }
 k.finish=[cx,cy];k.walked=a.travel;k.miss=Math.hypot(cx-nav11.target.x,cy-nav11.target.y);
 k.dialog=$("toast11").textContent;
 if(k.miss>1)k.debug={cars:traffic7.filter(o=>Math.hypot(cx-o.x,cy-o.y)<8),pt:a.j,stuck:a.stuck};
 result.push(k);endTrip11();
 if(performance.now()-p0>5000){await new Promise(r=>setTimeout(r,12));p0=performance.now()}
}
return result
