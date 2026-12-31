const net=network11();
sceneDate11(false,false);
const town=([x,y])=>[-548.47+Math.sin(.023)*x+Math.cos(.023)*y,389.77-Math.cos(.023)*x+Math.sin(.023)*y];
const line=[[-4.518,-20.958],[-4.026,-18.882],[-3.128,-15.314],[-2.97,-9.939],[-2.738,-4.413],[-2.724,-2.532],[-2.721,.234],[-2.522,2.873],[-1.387,5.491],[-.286,7.463],[-.323,8.87],[-1.304,9.809],[-1.699,10.334]].map(town);
const lane=[[.213,-12.44],[.268,-8.318],[1.728,-5.611],[2.638,-3.949],[2.628,-1.001],[1.658,.818],[.637,3.967],[-.161,7.143],[-.534,9.562]].map(town);
const entry=[[1.168,5.874],[-.913,5.874],[-3.976,5.874],[-6.173,5.874],[-7.722,5.791]].map(town);
const errors=[],trips=[];
for(let points of [line,lane,entry]){
 let step=0;
 for(let i=1;i<points.length;i++){
  let [u,v]=points[i-1],[x,y]=points[i],N=Math.ceil(Math.hypot(u-x,v-y)/.056),prev=surface7(u,v)[0];
  for(let j=1;j<=N;j++){
   const a=u+(x-u)*j/N,b=v+(y-v)*j/N,z=surface7(a,b)[0];
   if((Math.abs(z-prev)>.201||blocked7(a,b,.383))&&errors.length<12)errors.push({a,b,z,prev,blocked:blocked7(a,b,.383)});
   step=Math.max(step,Math.abs(z-prev));prev=z
  }
 }
 for(const bike of [false,true]){
  live7=false;open6('officeH11',false);start10(bike);ride10.motor=false;ride10.bike=bike;ride10.v=0;ride10.steer=0;
  [cx,cy]=points[0];cz=surface7(cx,cy)[0]+1.66;
  keys5.add('w');
  const t={bike,step,i:0,dist:0,frames:0,hits:0};
  let failed=false;
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i];
   let j=0;
   while(Math.hypot(x-cx,y-cy)>.18&&j++<1800){
    const a=cx,b=cy;heading=Math.atan2(y-cy,x-cx);
    ride10.v=Math.min(ride10.v,2.77);
    rideTick10(1/42);
    t.dist+=Math.hypot(cx-a,cy-b);t.frames++;
    if(ride10.blocked)t.hits++;
    if(t.hits>9)break
   }
   t.i=i;if(Math.hypot(x-cx,y-cy)>.21){t.stop=[cx,cy,x,y];failed=true;break}
  }
  keys5.clear();t.ok=!failed;trips.push(t);await new Promise(done=>setTimeout(done,1))
 }
}
return {errors,trips,sets:net.sets.length,blocked:targets11.filter(t=>{dateFor11(t.id,false);return blocked7(t.x,t.y,.353)}).map(t=>t.id)}
