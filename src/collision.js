// All coordinates in local meters. Collision rings use the same origin as Blender.
const free7=()=>walking&&!rig11.drone&&(['roam','foot','here','signal'].includes(spot6)||!!spots10[spot6]);
let roadPlanes11,gradePlanes11;
const finish11=new Map(),cell11=(x,y)=>Math.floor(x*.5)*16384+Math.floor(y*.5);
const wild11=new Map(),grid7=new Map(),road7=new Map(),key7=(x,y)=>Math.floor(x/24)*4096+Math.floor(y/24);
function index7(g,x0,y0,x1,y1,o){
 for(let x=Math.floor(x0/24);x<=Math.floor(x1/24);x++)for(let y=Math.floor(y0/24);y<=Math.floor(y1/24);y++){
  const k=x*4096+y;if(!g.has(k))g.set(k,[]);g.get(k).push(o);
 }
}
function obstacle7(rings){
 const a=rings[0].map(p=>p[0]),b=rings[0].map(p=>p[1]);
 index7(grid7,Math.min(...a)-1,Math.min(...b)-1,Math.max(...a)+1,Math.max(...b)+1,rings)
}
function rect7(x,y,w,h){obstacle7([[[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]]])}
function prepare7(p,indices,flora,v,f,grounds11,reserve){
 // Match the original concrete platforms and track surfaces, including the sloped clinic yard.
 if(grounds11)for(let i=154782;i<174006;i+=3){
  const j=4*i,k=grounds11[j+3];
  if(k<56||k>68||k===64||i>=159036&&i<171354)continue;
  const row=[0,4,8].map(b=>[grounds11[j+b],grounds11[j+b+1],grounds11[j+b+2]]);
  if(row.every(([x,y,z])=>Math.abs(z-ground(x,y))<.37))DISTRICT11.tops.push(row)
 }
 for(let [i,rings]of BOUNDS7.entries())if(!DISTRICT11.splits?.[KEYS9[i]])obstacle7(rings);
 for(let [x,y,z,h]of DISTRICT11.plants)if(h>2.6&&z-ground(x,y)<3.29&&!reserve(x,y,3.4))index7(grid7,x-1,y-1,x+1,y+1,{x,y,r:Math.min(.33,h*.026)});
 for(let ring of DISTRICT11.solids)obstacle7([ring]);
 let at=0;
 gradePlanes11=new Float64Array(10*[DISTRICT11,...DISTRICT11.epochs].reduce((s,l)=>s+l.tops.length+l.survey.length/9,0));
 for(const [era,layer]of [[-1,DISTRICT11],...DISTRICT11.epochs.entries()]){
 if(era>=0)for(let r of layer.solids){const item=[r];item.era11=era;obstacle7(item)}
 function addFace(x,y,z,X,Y,Z,P,Q,H){
  let u=X-x,v=Y-y,m=P-x,n=Q-y,d=u*n-m*v;
  if(Math.abs(d)<.0001)return;
  const ob=at;let q=gradePlanes11;
  q[at++]=x;q[at++]=y;q[at++]=z;q[at++]=n/d;q[at++]=-m/d;
  q[at++]=-v/d;q[at++]=u/d;q[at++]=Z-z;q[at++]=H-z;q[at++]=era;
  for(let ix=Math.floor(Math.min(x,X,P)*.5);ix<=Math.floor(Math.max(x,X,P)*.5);ix++)
  for(let iy=Math.floor(Math.min(y,Y,Q)*.5);iy<=Math.floor(Math.max(y,Y,Q)*.5);iy++){
   const index=ix*16384+iy;if(!finish11.has(index))finish11.set(index,[]);finish11.get(index).push(ob)
  }
 }
 const a=layer.survey,n=a.length/9;
 for(let i=0;i<n;i++)addFace(a[i],a[i+n],a[i+2*n],a[i+3*n],a[i+4*n],a[i+5*n],a[i+6*n],a[i+7*n],a[i+8*n]);
 for(let [a,b,c]of layer.tops)addFace(...a,...b,...c);
 delete layer.survey;layer.tops.length=0
 }
 BOUNDS7.length=0;
 // Every FRONT10 elevation has a matched replacement or retained source outline.
 if(DISTRICT11.retired.length!==FRONT10.ranges.length)for(let r of FRONT10.colliders)obstacle7([r]);
 for(let [x,y] of [[-259,-602.2],[-249,-602.15]])rect7(x,y,.15,.15);
 rect7(-336,-508.6,28,1.28);rect7(-336,-506.22,5.88,1.47);
 rect7(-305.9,-498.5,.77,9.3);rect7(143,-1019,9.39,19.7);
 rect7(134.24,-1019.05,1.76,4.58);rect7(126.95,-1019.05,.46,9.9);
 for(let i=0;i<flora.length;i+=4)if(flora[i+3]>2.4){
  let x=flora[i],y=flora[i+1];
  if(Math.abs(x-132)<2.8&&Math.abs(y+1015)<14)continue;
  index7(grid7,x-1,y-1,x+1,y+1,{x,y,r:Math.min(.32,.026*flora[i+3])})
 }
 // Derive vehicle bodies from the last 7704 triangle indices, excluding any preceding curb paint.
 for(let [x,y,r,o,n] of SIX.ranges)if((n===7704||n===7734)){
  let l=1e6,b=1e6,h=-1e6,t=-1e6;
  for(let i=o+n-7704;i<o+n;i++){let k=4*f[i];l=Math.min(l,v[k]);b=Math.min(b,v[k+1]);h=Math.max(h,v[k]);t=Math.max(t,v[k+1])}
  rect7((l+h)/2,(t+b)/2,(h-l)*.46,(t-b)*.47);
 }
 // Count horizontal surfaces before allocating. The road mesh also contains many
 // vertical curb and pole triangles that cannot possibly support an actor.
 let count=0;
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i]*4,b=indices[i+1]*4,c=indices[i+2]*4;
  const u=p[b]-p[a],v=p[b+1]-p[a+1],m=p[c]-p[a],n=p[c+1]-p[a+1];
  if(Math.abs(u*n-m*v)>=.001&&Math.max(Math.abs(u),Math.abs(v),Math.abs(m),Math.abs(n))<=130)count++
 }
 roadPlanes11=new Float64Array(10*count);at=0;
 for(let i=0;i<indices.length;i+=3){
  let a=indices[i]*4,b=indices[i+1]*4,c=indices[i+2]*4;
  const x=p[a],y=p[a+1],z=p[a+2],u=p[b]-x,vv=p[b+1]-y,m=p[c]-x,n=p[c+1]-y,d=u*n-m*vv;
  if(Math.abs(d)<.001||Math.max(Math.abs(u),Math.abs(vv),Math.abs(m),Math.abs(n))>130)continue;
  index7(road7,x+Math.min(0,u,m),y+Math.min(0,vv,n),x+Math.max(0,u,m),y+Math.max(0,vv,n),at);
  const q=roadPlanes11;
  q[at++]=x;q[at++]=y;q[at++]=z;q[at++]=n/d;q[at++]=-m/d;
  q[at++]=-vv/d;q[at++]=u/d;q[at++]=p[b+2]-z;q[at++]=p[c+2]-z;q[at++]=Number(p[a+3]===64);
 }
}
function surface7(x,y){
 let z=ground(x,y),water=false;
 const w=roadPlanes11;
 const road=road7.get(key7(x,y));
 if(road)for(let i of road){
  let dx=x-w[i],dy=y-w[i+1],s=dx*w[i+3]+dy*w[i+4],t=dx*w[i+5]+dy*w[i+6];
  if(s>=0&&t>=0&&s+t<=1){
   let a=w[i+2]+s*w[i+7]+t*w[i+8];if(a>z-.03&&a<z+2.6){water=!!w[i+9];z=Math.max(z,a)}
  }
 }
 const plane=finish11.get(cell11(x,y)),q=gradePlanes11;
 if(plane)for(let i of plane){
  if(q[i+9]>=0&&q[i+9]!==+fused)continue;
  let dx=x-q[i],dy=y-q[i+1],s=dx*q[i+3]+dy*q[i+4],t=dx*q[i+5]+dy*q[i+6];
  if(s>=-.00001&&t>=-.00001&&s+t<=1.00001)z=Math.max(z,q[i+2]+s*q[i+7]+t*q[i+8])
 }
 if(x>126.6&&x<134.29&&Math.abs(y+1019.05)<=21.511)z=Math.max(z,25.36);
 if(x>112&&x<136.3&&Math.abs(y+1019.05)<18)z=Math.max(z,x>126.6?25.37:25.34);
 return [z,water];
}
function blocked7(x,y,r=.29){
 if(x< -10199||x>13199||y< -3349||y>14399||Math.hypot(x-119.36,y+1019.05)<6.7+r||surface7(x,y)[1])return true;
 if(wild11.size){
  let u=Math.floor(x/24),v=Math.floor(y/24);
  for(let i=Math.floor((x-r-.33)/24);i<=Math.floor((x+r+.33)/24);i++)for(let j=Math.floor((y-r-.33)/24);j<=Math.floor((y+r+.33)/24);j++){
   const a=wild11.get(i*4096+j);
   if(a)for(let z=0;z<a.length;z+=3)if((x-a[z])**2+(y-a[z+1])**2<(r+a[z+2])**2)return true
  }
 }
 for(let item of grid7.get(key7(x,y))||[]){
  if(item.era11>=0&&item.era11!==+fused)continue;
  if(item.optional9&&!$('slivers').checked)continue; if(item.r){if((x-item.x)**2+(y-item.y)**2<(item.r+r)**2)return true;continue}
  let hit=false;
  for(let ring of item)for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   let [a,b]=ring[i],[c,d]=ring[j],u=c-a,v=d-b;
   let t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1),0,1);
   if((x-a-t*u)**2+(y-b-t*v)**2<r*r)return true;
   if((b>y)!=(d>y)&&x<a+u*(y-b)/v)hit=!hit;
  }
  if(hit)return true
 }
 return false
}
function safe7(x,y,r=.365){
 if(!blocked7(x,y,r))return [x,y];
 for(let i=1;i<201;i++)for(let j=0;j<36;j++){
  const a=x+.64*i*Math.cos(j*PI/18),b=y+.64*i*Math.sin(j*PI/18);
  if(!blocked7(a,b,r))return [a,b]
 }
 return null
}
function roam7(dx,dy){
 let n=Math.ceil(Math.hypot(dx,dy)/.145);dx/=n;dy/=n;
 function attempt(x,y){
  if(blocked7(x,y)||hitsCar11(x,y,.265))return false;
  let z=surface7(x,y)[0]+1.66;
  if(Math.abs(z-cz)>.45)return false;
  cx=x;cy=y;cz=z;return true
 }
 for(let i=0;i<n;i++)if(!attempt(cx+dx,cy+dy)){if(dx)attempt(cx+dx,cy);if(dy)attempt(cx,cy+dy)}
 redraw(true)
}
SIX.poses.signal=[-365.7,-494,0,.33,-.065,21];
SIX.poses.roam=[-337.8,-499.92,0,-1.17,-.207,22];
SIX.poses.foot=[128.93,-1005.3,0,-1.08,-.12,21];
function start7(){
 let entry=landHere7(),p=entry?entry.slice(0,2):safe7(cx,cy);if(!p)return msg('附近没有找到可落脚的位置');
 SIX.poses.here=[...p,0,entry?entry[2]:heading,-.075,21];loc6.here=active?.key||'tower';open6('here',false)
}


function landHere7(){
 let a=heading,best=-1,q;
 for(let i=0;i<32;i++){
  const phi=a+Math.floor((i+1)/2)*(i%2?1:-1)*Math.PI/16;
  for(let j=1;j<36;j++){
   let x=cx-j*1.25*Math.cos(phi),y=cy-j*1.25*Math.sin(phi);
   if(blocked7(x,y,.68))continue;
   let space=0;
   for(let l=1;l<=7;l++)if(!blocked7(x+l*Math.cos(phi),y+l*Math.sin(phi)))space++;else break;
   let merit=space-j*.068-i*.042;
   if(merit>best){best=merit;q=[x,y,phi]}
   if(space>=7)break
  }
 }
 return q
}
