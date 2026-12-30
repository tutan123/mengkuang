// Walk and ride an actual loop using the game's live input rather than teleporting through obstacles.
const net=network11();
const line=[[201.31,-922.58],[194.79,-922.711],[189.017,-923.101],[183.97,-923.391],[177.619,-923.18],[170.982,-923.362],[164.587,-923.374],[158.152,-923.287],[152.783,-923.321],[148.17,-923.403],[142.681,-923.416],[137.637,-923.232],[135.401,-922.486],[135.287,-918.319],[135.243,-913.167],[134.771,-904.16],[139.32,-904.16],[146.231,-904.16],[152.8,-904.16],[160.22,-904.16],[166.27,-904.16],[172,-904.16],[179.536,-904.16],[186.3,-904.16],[193,-904.16],[199.321,-904.873]];
const lane=line.slice(0,16).concat([[134.664,-901.719],[134.277,-896.805],[134.416,-890.463],[134.529,-885.803],[133.068,-879.047],[132.948,-872.841],[132.264,-867.665],[132.052,-861.161],[131.922,-855.37],[131.574,-849.274],[131.638,-843.413],[131.842,-837.821]]);
const errors=[],trips=[];
for(let points of [line,lane]){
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
  live7=false;open6('alley81',false);start10(bike);ride10.motor=false;ride10.bike=bike;ride10.v=0;ride10.steer=0;
  [cx,cy]=points[0];cz=surface7(cx,cy)[0]+1.66;
  keys5.add('w');
  const t={bike,step,i:0,dist:0,frames:0,hits:0};
  let failed=false;
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i];
   let j=0;
   while(Math.hypot(x-cx,y-cy)>.18&&j++<660){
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
