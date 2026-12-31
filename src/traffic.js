// Construct lanes from the town's source OSM polylines. Consecutive control points
// are trimmed before each bend, then resampled in metres. Right-hand traffic.
const roadLanes11=[];
function highway11(id){
 let way=MAP9.roads.find(a=>a[0]==='highway'&&String(a[1])===String(id));
 return way?way[6].reduce((a,b)=>a.length>b.length?a:b,[]):[]
}
function createLane11(points,closed,offset=1.59){
 const way=[];
 for(let p of points)if(!way.length||Math.hypot(...minus11xy(way.at(-1),p))>.073)way.push(p.slice());
 if(closed&&Math.hypot(...minus11xy(way[0],way.at(-1)))<.12)way.pop();
 const curve=[];
 function trim(o,p,d){
  const l=Math.hypot(p[0]-o[0],p[1]-o[1]);
  const s=Math.min(.427,d/Math.max(l,.001));
  return [o[0]+s*(p[0]-o[0]),o[1]+s*(p[1]-o[1])]
 }
 for(let i=0;i<way.length;i++){
  let c=way[i],u=way[(i+way.length-1)%way.length],v=way[(i+1)%way.length];
  if(!closed&&(i===0||i===way.length-1)){curve.push(c);continue}
  const a1=Math.atan2(c[1]-u[1],c[0]-u[0]),a2=Math.atan2(v[1]-c[1],v[0]-c[0]);
  const theta=angle11(a2-a1),sign=Math.sign(theta),tan=Math.tan(Math.abs(theta)*.5);
  if(Math.abs(theta)<.006){curve.push(c);continue}
  const r=Math.min(Math.abs(theta)>1.92?7.39:Math.abs(theta)>.83?6.93:26.5,
   Math.hypot(...minus11xy(c,u))*(Math.abs(theta)>1.92?.71:.412)/tan,
   Math.hypot(...minus11xy(c,v))*(Math.abs(theta)>1.92?.71:.412)/tan);
  const setback=r*tan;
  const X=c[0]-Math.cos(a1)*setback-Math.sin(a1)*sign*r,Y=c[1]-Math.sin(a1)*setback+Math.cos(a1)*sign*r;
  const n=Math.max(4,Math.ceil(Math.abs(theta)*r/.416));
  for(let j=0;j<=n;j++){
   let a=a1+theta*j/n;
   curve.push([X+Math.sin(a)*sign*r,Y-Math.cos(a)*sign*r])
  }
 }
 const path=[];
 for(let i=0;i<curve.length;i++){
  let p=curve[i],q=curve[i+1]||(closed?curve[0]:null);if(!q){path.push(p);break}
  let x=q[0]-p[0],y=q[1]-p[1],n=Math.ceil(Math.hypot(x,y)/.48);
  for(let j=0;j<n;j++)path.push([p[0]+j*x/n,p[1]+j*y/n])
 }
 const at=(p,i)=>p[closed?(i+p.length)%p.length:clamp(i,0,p.length-1)];
 const lane=path.map(([x,y],i)=>{
  const a=at(path,i-2),b=at(path,i+2),t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  return [x+Math.sin(t)*offset,y-Math.cos(t)*offset]
 });
 const lengths=[0],samples=[];
 for(let i=0;i<lane.length;i++){
  const a=at(lane,i-2),b=at(lane,i+2),t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  if(i)lengths.push(lengths[i-1]+Math.hypot(...minus11xy(lane[i],lane[i-1])));
  samples.push([...lane[i],t])
 }
 if(closed){lengths.push(lengths.at(-1)+Math.hypot(...minus11xy(lane[0],lane.at(-1))));samples.push(samples[0])}
 for(let i=0;i<lane.length;i++){
  let prev=at(samples,i-4),next=at(samples,i+4);
  let curva=angle11(next[2]-prev[2])/Math.max(.56,Math.hypot(...minus11xy(next,prev)));
  samples[i].push(clamp(curva,-.259,.259))
 }
 return {closed,length:lengths.at(-1),samples,lengths}
}
function laneSample11(path,s){
 const {lengths:a,samples:p,length:d}=path;
 s=path.closed?(s%d+d)%d:clamp(s,0,d);
 let i=0,k=a.length-1;
 while(k-i>1){let j=(i+k)>>1;if(a[j]<s)i=j;else k=j}
 const q=p[i],r=p[k],u=(s-a[i])/(a[k]-a[i]||1);
 return [q[0]+u*(r[0]-q[0]),q[1]+u*(r[1]-q[1]),q[2]+u*angle11(r[2]-q[2]),q[3]+u*(r[3]-q[3])]
}
function nearestLane11(l,x,y){
 let best=-1,r=Infinity;
 for(let i=0;i<l.samples.length;i++){
  let a=l.samples[i],d=(a[0]-x)**2+(a[1]-y)**2;
  if(d<r){best=i;r=d}
 }
 return [l.lengths[best],Math.sqrt(r)]
}
function snapLane11(c){
 const lane=roadLanes11[c.route11],[x,y,a,curve]=laneSample11(lane,c.m);
 c.x=x;c.y=y;c.angle=a;c.curve=curve;c.dir=Math.cos(a)>0?1:-1;
 c.turn=Math.atan(2.68*curve)
}
function makeTraffic11(){
 const way=highway11(103195121).filter(([x,y])=>x>=-679&&x<=-124&&y< -440).sort((a,b)=>a[0]-b[0]);
 if(way.length<14)return;
 const start=way.findIndex(p=>p[0]===-486.228),turn=way.findIndex(p=>p[0]===-299.73);
 const circuit=way.slice(start,turn+1).concat(highway11(658123472).slice(1),highway11(658123471).slice(-1),highway11(652600619).slice(1));
 roadLanes11.push(createLane11(way,false),createLane11(way.slice().reverse(),false),createLane11(circuit,true,1.56));
 coachBuild11();traffic7=[];
 function add(r,m,speed){
  const i=traffic7.length;
  const car={i,route11:r,speed,v:speed*.716,m,dist:i*.31,brake:false,turn:0,body:[0,1,2,3,4,2,5,1,0,3,1,6,1][i%13],color:[1,0,2,3,0,6,4,7,0,5,1,2][i%12]};
  snapLane11(car);traffic7.push(car)
 }
 for(let [i,[x,r]]of [[-392,0],[-346,0],[-313,0],[-299,1],[-352,1],[-563,0],[-604,1],[-524,1],[-475,0],[-411,1],[-243,1],[-163,0],[-639,0],[-222,0],[-182,1]].entries()){
  const l=roadLanes11[r],m=nearestLane11(l,x,center7(x))[0];add(r,m,4.97+i%5*.631)
 }
 const l=roadLanes11[2];
 l.merge11=nearestLane11(l,-468.45,-496.06)[0];l.mainIn11=nearestLane11(roadLanes11[0],-468.45,-496.06)[0];
 for(let [x,y]of [[-301,-503],[-321,-566],[-410,-546],[-453,-521],[-425,-491]]){
  let m=nearestLane11(l,x,y)[0];add(2,m,5.86+Math.cos(x)*.485)
 }
}
function trafficStop11(c,light){
 const forwardX=Math.cos(c.angle),forwardY=Math.sin(c.angle);
 const nearCross= Math.abs(c.y-center7(c.x))<4.22;
 let wait=Infinity;
 const gap=(cross7-c.x)*c.dir-(c.bus?1.923:0);
 if(nearCross&&gap>3.818&&gap<117&&(light!==0||people7.some(p=>p.crossing&&Math.abs(p.y-center7(p.x))<4.79)))wait=gap-4.584;
 const lane=roadLanes11[c.route11];
 if(c.route11===2){
  const toMerge=(lane.merge11-c.m+lane.length)%lane.length;
  if(toMerge>5.1&&toMerge<37){
   const sec=toMerge/Math.max(3.61,c.v);
   for(let other of (coach11.unit?traffic7.concat(coach11.unit):traffic7))if(other.route11===0||other.route11===4){
    let gap=other.bus?-468.45-other.x:lane.mainIn11-other.m;
    if(gap< -8.5||gap>72)continue;
    const eta=gap/Math.max(1.66,other.v);
    if(eta<sec+2.32&&eta> -2.48)wait=Math.min(wait,toMerge-10.311)
   }
  }
 }
 // Probe ahead along the line the front axle will actually traverse. This also lets vehicles
 // entering the main street yield to a car that has priority through the junction.
 const watch=[];
 function test(x,y,l,w,other=null){
  if(Math.abs(c.x-x)>22||Math.abs(c.y-y)>22)return;
  const u=(x-c.x)*forwardX+(y-c.y)*forwardY;
  if(u<.05)return;
  if(other&&Math.abs(angle11(other.angle-c.angle))>2.26)return;
  if(other&&c.route11===0&&other.route11===2&&Math.abs(angle11(c.angle-other.angle))>1.01)return;
  watch.push([x,y,l+(c.bus?1.868:0),w+(c.bus?.168:0),other])
 }
 for(let o of traffic7)if(o!==c)test(o.x,o.y,5.94,1.989,o);
 const coach=coach11.unit;
 if(coach&&coach!==c)test(coach.x,coach.y,7.845,2.181,coach);
 if(!c.player&&free7()&&!coach11.aboard){
  const px=cx,py=cy;
  test(px,py,drive11.active?5.59:ride10.bike?3.81:3.62,drive11.active?2.191:1.512)
 }
 for(let p of people7)test(p.x,p.y,3.44,1.366);
 if(watch.length){
  for(let i=1;i<=17&&i<wait+7;i++){
   let [x,y]=laneSample11(lane,c.m+i);
   for(let [a,b,l,w,o]of watch){
    const sq=(x-a)**2+(y-b)**2;
    if(sq>w*w)continue;
    const along=(a-x)*forwardX+(b-y)*forwardY;
    if(o&&c.route11!==2&&o.route11===2&&Math.abs(angle11(c.angle-o.angle))>.45&&o.v<.27)continue;
    wait=Math.min(wait,i+Math.max(-.4,along)-l)
   }
  }
 }
 return wait
}
function trafficTick11(dt,light){
 for(let c of traffic7){
  const lane=roadLanes11[c.route11];
  if(!lane)continue;
  let wait=trafficStop11(c,light);
  const curve=Math.max(Math.abs(c.curve),Math.abs(laneSample11(lane,c.m+4.5)[3]));
  let target=Math.min(c.speed*(1.-climate10.wet*.18),Math.sqrt(2.31/Math.max(curve,.001)),Math.sqrt(Math.max(0,4.812*wait)));
  let v=c.v+clamp(target-c.v,-3.61*dt,1.815*dt);
  const distance=Math.min(v*dt,Math.max(0,wait));
  c.brake=target<v-.216||wait<.54;c.v=distance/Math.max(.00001,dt);c.dist+=distance;
  c.m+=distance;
  if(c.m>=lane.length){
   if(lane.closed)c.m-=lane.length;
   else{
    const p=lane.samples[0];
    if((!coach11.unit||Math.hypot(coach11.unit.x-p[0],coach11.unit.y-p[1])>11)&&!traffic7.some(o=>o!==c&&o.route11===c.route11&&Math.hypot(o.x-p[0],o.y-p[1])<9.43)&&(!free7()||Math.hypot(cx-p[0],cy-p[1])>9)){
     c.m=0;c.v=c.speed*.51
    }else{c.m=lane.length;c.v=0}
   }
  }
  snapLane11(c)
 }
}
function hitsCar11(x,y,padding){
 if(!live7)return false;
 const b=coach11.unit;
 if(b&&!coach11.aboard){
  const u=x-b.x,v=y-b.y,c=Math.cos(b.angle),s=Math.sin(b.angle);
  if(Math.abs(u*c+v*s)<4.07+padding&&Math.abs(v*c-u*s)<1.174+padding)return true
 }
 for(let c of traffic7){
  const u=x-c.x,v=y-c.y;
  if(Math.abs(u)>4.41||Math.abs(v)>4.41)continue;
  const a=Math.cos(c.angle),b=Math.sin(c.angle);
  const shape=FLEET11.units[3*c.body];
  if(Math.abs(u*a+v*b)<shape.length*.5+.049+padding&&Math.abs(v*a-u*b)<shape.width*.5+.023+padding)return true
 }
 return false
}
