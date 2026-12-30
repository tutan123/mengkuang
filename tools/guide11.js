const run=[],traffic=traffic7.map(x=>({...x})),people=people7.map(x=>({...x}));
for(let [mode,t,wet,spot,target]of [
 ['moped',0,0],['moped',18,.71],['car',0,0],['cycle',16,.13],['cycle',0,.87],['car',7,.8],['cycle',22,0,'south10'],['car',27,.3,'cross11'],['walk',1,0],['walk',18,.55,'row10','clinic10'],['walk',1,0,'row10','south10'],['walk',0,.8,'park11','derrick11']]){
 traffic7=traffic.map(x=>({...x}));people7.splice(0,people7.length,...people.map(o=>({...o})));
 sec7=t;live7=true;open6(spot||'row10',false);start10(mode==='cycle'||mode==='moped',mode==='moped');if(mode==='car')mode11('car');
 selectRoute11(target?targets11.find(o=>o.id===target):null);climate10.wet=wet;
 toggleTrip11();let a=excursion11,k={mode,t,wet,spot,target:nav11.target?.id,path:a.j,len:a.limit,start:[cx,cy,heading],wait:[],cross:[],issues:[],frames:0};
 let state=false,dt=1/30;
 for(let i=0;i<30*(mode==='walk'?380:217)&&a.on;i++){
   let old=cx;
   viewTick11(dt);rideTick10(dt);sec7+=dt;update7(dt);if(i%6===0)routeTick11();
   let waiting=a.stuck>.47;
   if(waiting!==state)k.wait.push([waiting,+(i/30).toFixed(1),Math.round(cx),Math.round(cy),signal7()]);
   state=waiting;
   if((old-cross7)*(cx-cross7)<0&&Math.abs(cy-center7(cx))<4.32)k.cross.push([i/30,signal7()]);
   if(i%5===0&&k.issues.length<4){
    if(mode==='car'?autoHit11(cx,cy,heading):hitsCar11(cx,cy,.30))k.issues.push([i/30,cx,cy,a.stuck]);
   }
   k.frames++
 }
 k.elapsed=k.frames/30;k.end=[cx,cy];k.done=mode==='walk'?nav11.arrived:a.done;k.progress=[a.travel,a.limit];k.stuck=a.stuck;
 if(!k.done){k.problem=[a.j,nav11.path[a.j],traffic7.filter(o=>Math.hypot(cx-o.x,cy-o.y)<9.33).map(o=>[o.i,o.x,o.y,o.v,o.angle]),people7.filter(o=>Math.hypot(cx-o.x,cy-o.y)<2.87).map(o=>[o.i,o.x,o.y]),$('toast11').textContent]}
 run.push(k);endTrip11()
}
return run
