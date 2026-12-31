// Pedestrian routing near active vehicle paths. Build once from the actual resampled
// traffic lanes, in map metres. Do not change road centre lines or surveyed footprints.
let walkingField11=null,bakedWalk11=null;
function walkGrid11(){
 if(walkingField11)return walkingField11;
 const xmin=-703,ymin=-601,dx=.72,col=854,row=241,n=col*row;
 const key=(x,y)=>Math.round((x-xmin)/dx)+col*Math.round((y-ymin)/dx);
 const pos=i=>[xmin+(i%col)*dx,ymin+Math.floor(i/col)*dx];
 const inside=(x,y)=>x>xmin+2&&y>ymin+2&&x<xmin+(col-4)*dx&&y<ymin+(row-4)*dx;
 const lanes=new Float32Array(n).fill(28),price=new Float32Array(n).fill(1);
 for(let road of roadLanes11)for(let [x,y]of road.samples){
  const j=key(x,y);
  for(let k=-7;k<=7;k++)for(let h=-7;h<=7;h++){
   let i=j+k*col+h,[u,v]=pos(i),d=(u-x)**2+(v-y)**2;
   if(lanes[i]>d)lanes[i]=d
  }
 }
 for(let i=0;i<n;i++)if(lanes[i]<28){
  const [x,y]=pos(i),d=Math.sqrt(lanes[i]);
  // A continuous pedestrian crossing at the animated traffic lights.
  const zebra=Math.abs(x-cross7)<.74&&Math.abs(y-center7(x))<5.615;
  price[i]=zebra?1.112:d<1.68?11:d<2.232?5:d<2.76?1.91:d<3.28?1.175:1;
 }
 const cache=new Int8Array(n*8);
 return walkingField11={n,col,row,key,pos,inside,lanes,price,cache}
}
// Keep the corners retained by the routing grid when a chord would cut
// across a raised apron or drop from a loading platform onto the road.
function walkSpan11(a,b){return clearSpan11(a,b,.248,.097)}
function sidewalkPath11(path,mask=bakedWalk11){
 if(!roadLanes11.length||path.length<2||!path.some(([x,y])=>x>-690&&x< -91&&y>-595&&y< -446))return path;
 const {n,col,key,pos,inside,lanes,price,cache}=walkGrid11();
 const near=p=>inside(...p)&&lanes[key(...p)]<24;
 let first=path.findIndex(near),last=path.findLastIndex(near);
 if(first<0)return path;
 if(first&&inside(...path[first-1]))first--;
 if(last+1<path.length&&inside(...path[last+1]))last++;
 if(first===last)return path;
 const a=path[first],b=path[last],d=Math.hypot(...minus11xy(a,b));
 if(d<3.4)return path;
 // Retain the original walk's corridor. The local solver must not turn a main-street
 // route into a shortcut through private yards or across the middle of a block.
 const band=new Uint8Array(n).fill(25);
 for(let k=first;k<last;k++){
  const [x,y]=path[k],dx=path[k+1][0]-x,dy=path[k+1][1]-y;
  const count=Math.max(1,Math.ceil(Math.hypot(dx,dy)/1.934));
  for(let j=0;j<=count;j++){
   let idx=key(x+dx*j/count,y+dy*j/count);
   for(let l=-20;l<=20;l++)for(let h=-20;h<=20;h++){
    const u=idx+h+l*col,r=Math.min(25,Math.round(Math.sqrt(h*h+l*l)));
    if(r<band[u])band[u]=r
   }
  }
 }
 const q=new Heap11(),closed=new Uint8Array(n),best=new Float32Array(n).fill(Infinity),parent=new Int32Array(n);
 let offsets=[1,-1,col,-col,1+col,-1-col,col-1,1-col];
 function cost(u,v,l){
  let j=(u[0]+v[0])*.5,k=(u[1]+v[1])*.5;
  return l*((price[key(...u)]+2*price[key(j,k)]+price[key(...v)])*.25+Math.max(0,band[key(j,k)]-9)*.128)
 }
 function add(i,prev,cost){
  if(closed[i]||cost>=best[i])return;
  best[i]=cost;parent[i]=prev;
  let [x,y]=pos(i);
  q.add(i,cost+1.107*Math.hypot(x-b[0],y-b[1]))
 }
 const origin=key(...a);
 for(let i of [origin,...offsets.map(k=>origin+k)]){
  let p=pos(i);
  if(walkSpan11(a,p))add(i,-1,cost(a,p,Math.hypot(...minus11xy(a,p))))
 }
 let visits=0;
 while(q.q.length&&visits<(mask?47000:11340)){
  const i=q.pull();if(closed[i])continue;
  closed[i]=1;visits++;
  const p=pos(i),left=Math.hypot(...minus11xy(p,b));
  if(left<1.336&&walkSpan11(p,b)){
   let r=[b];for(let j=i;j>=0;j=parent[j])r.push(pos(j));
   r.push(a);r.reverse();
   const knots=[a];
   for(let j=0;j<r.length-1;){
    let k=j+1,z=Math.min(j+20,r.length-1),margins=[1.19];
    for(let f=j+1;f<=z;f++){
     const t=price[key(...r[f])];
     if(t>=4){z=f-1;break}
     margins.push(Math.max(t,margins.at(-1)))
    }
    // Check long lines first so a clear, straight pavement is traced only once.
    for(let f=z;f>j+1;f--){
     const p=r[f],maxPrice=margins[f-j];
     const dx=p[0]-r[j][0],dy=p[1]-r[j][1],m=Math.ceil(Math.hypot(dx,dy)/.36);
     let clear=true;
     for(let h=1;h<m;h++)if(price[key(r[j][0]+dx*h/m,r[j][1]+dy*h/m)]>Math.max(1.19,maxPrice)){clear=false;break}
     if(clear&&walkSpan11(r[j],p)){k=f;break}
    }
    if(Math.hypot(...minus11xy(knots.at(-1),r[k]))>.008)knots.push(r[k]);
    j=k
   }
   if(mask&&knots.some((p,i)=>i&&!walkSpan11(knots[i-1],p)))return sidewalkPath11(path,null);
   return [...path.slice(0,first),...knots,...path.slice(last+1)]
  }
  for(let u=0;u<8;u++){
   const j=i+offsets[u];if(closed[j])continue;
   if(mask&&!(mask[i]&(1<<u)))continue;
   let r=pos(j);if(!inside(...r))continue;
   const c=best[i]+cost(p,r,u<4?.72:1.018234);
   if(c>=best[j])continue;
   if(mask){add(j,i,c);continue}
   let section=i*8+u;
   if(!cache[section])cache[section]=walkSpan11(p,r)?1:-1;
   if(cache[section]>0)add(j,i,c)
  }
 }
 return path
}
