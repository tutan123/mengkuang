// Walk and ride an actual loop using the game's live input rather than teleporting through obstacles.
const net=network11();
sceneDate11(false,false);
// Local coordinates of the Blender deck. Each run starts from a real pad.
const town=([x,y])=>[-613.716+.95*(Math.cos(-.465)*x-Math.sin(-.465)*y),333.921+.95*(Math.sin(-.465)*x+Math.cos(-.465)*y)];
const line=[[-4.624,41.272],[-4.636,35.81],[-5.22,24.822],[-5.211,11.02],[-5.193,-2.936],[-5.847,-17.31],[-6.084,-28.821],[-6.750,-34.23]].map(town);
const lane=[[-6.347,-61.626],[-6.348,-81.432],[-6.137,-97.62],[-6.339,-129.715],[-6.128,-159.821],[-7.12,-182.002],[-6.323,-197.832]].map(town);
const entry=[[22.81,81.719],[19.872,77.928],[17.053,73.711],[13.161,68.474],[10.816,64.727],[7.992,59.661],[5.777,56.644],[.632,54.571]].map(town);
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
  live7=false;open6('belt11',false);start10(bike);ride10.motor=false;ride10.bike=bike;ride10.v=0;ride10.steer=0;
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
