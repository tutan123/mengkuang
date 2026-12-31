// Rigid-body placement. Recover the original parking center and front from the two
// headlamps, independently of the earlier range's (sometimes off-centre) bound.
const trafficMesh11=[];
for(const [j,[a,i]]of vehicles11.entries()){
 const alias=FLEET11.units[j]?.alias;
 trafficMesh11.push(alias!=null?trafficMesh11[alias]:[vao(a,8,i),i.length])
}
const wheelInfo11=FLEET11.units, vehicleCap11=1696;
const units11=new Float32Array(vehicleCap11*16),trafficDraw11=[];
const queue11=vehicles11.map(()=>[]);
const stallPaint11=new Map([[28,7],[30,0],[31,2],[32,1],[33,3]]);
const streetIndex11=[];
let carCount11=0;
function wheelPose11(x,y,angle,body){
 const a=Math.cos(angle),b=Math.sin(angle),item=wheelInfo11[body*3];
 const w=item.track,f=item.axle,bias=item.bias;
 function height11(dx,dy){return surface7(x+a*(dx+bias)-b*dy,y+b*(dx+bias)+a*dy)[0]}
 let fl=height11(f,w),fr=height11(f,-w),rl=height11(-f,w),rr=height11(-f,-w);
 const dx=clamp((fl+fr-rl-rr)/(4*f),-.215,.215),dy=clamp((fl+rl-fr-rr)/(4*w),-.19,.19);
 const z=(fl+fr+rl+rr)*.25-dx*bias;
 return [z,dx,dy]
}
for(const item of SIX.ranges){
 const [x,y,r,o,n]=item;
 if(n!==7704&&n!==7734){streetIndex11.push(item);continue}
 let mx=1e9,my=1e9,Mx=-1e9,My=-1e9,ax=0,ay=0,nx=0,paint=0;
 for(let j=o+n-7704;j<o+n;j++){
  const i=f6[j]*4,u=v6[i],v=v6[i+1],key=v6[i+3];
  mx=Math.min(mx,u);my=Math.min(my,v);Mx=Math.max(Mx,u);My=Math.max(My,v);
  if(key===15){ax+=u;ay+=v;nx++}
  if(stallPaint11.has(key))paint=stallPaint11.get(key)
 }
 if(!nx||Math.max(Mx-mx,My-my)>5.3){streetIndex11.push(item);continue}
 if(n===7734)streetIndex11.push([x,y,r,o,30]);
 const X=(mx+Mx)/2,Y=(my+My)/2,angle=Math.atan2(ay/nx-Y,ax/nx-X),i=parked11.length;
 const body=[0,1,4,2,5,1,0,3,1,6,0,2,4,5,1,2,0][i%17];
 const tone=[0,1,2,0,1,7,4,0,3,0,2,1,0,1,6,2,0,3,0][i%19];
 const pose=wheelPose11(X,Y,angle,body);
 parked11.push({x:X,y:Y,pose,angle,body,color:i%4?tone:paint});
}
for(let [x,y,angle,body,color]of DISTRICT11.parking){
 if(body===0)body=[4,5,0,0,6,0,5][parked11.length%7];
 const pose=wheelPose11(x,y,angle,body);
 parked11.push({x,y,pose,angle,body,color})
}
SIX.ranges=streetIndex11;
const itemGL11=G.createBuffer();
G.bindBuffer(G.ARRAY_BUFFER,itemGL11);G.bufferData(G.ARRAY_BUFFER,units11.byteLength,G.DYNAMIC_DRAW);
for(const [v] of trafficMesh11){
 G.bindVertexArray(v);
 const def=sources7.get(v);G.bindBuffer(G.ARRAY_BUFFER,def.gl);
 G.enableVertexAttribArray(3);G.vertexAttribPointer(3,3,G.FLOAT,false,32,20);
 for(let j=4;j<8;j++){G.enableVertexAttribArray(j);G.vertexAttribDivisor(j,1)}
}
G.bindVertexArray(null);
// Cars cast shadows beyond the view cone. Keep one transform, and let
// paint and glass share one contiguous interval per camera. Order by
// front only / both cameras / rear only / outside. No per-view GPU copy.
const trafficRear15=[],trafficCast15=[],masks15=new Uint8Array(vehicleCap11);
function carCone15(x,y,z,angle,tilt,aspect,lens){
 const a=Math.cos(angle),b=Math.sin(angle),c=Math.cos(tilt),s=Math.sin(tilt);
 const tx=aspect/lens+.024,ty=1/lens+.024;
 // 3.66 m exceeds the fitted cargo van's half-diagonal, including mirrors.
 const ex=3.66*Math.hypot(1,tx),ey=3.66*Math.hypot(1,ty);
 return (X,Y,Z)=>{
  const u=X-x,v=Y-y,h=Z+1.11-z,near=u*a+v*b,f=near*c-h*s;
  return f>=-3.66&&Math.abs(u*b-v*a)<tx*f+ex&&Math.abs(near*s+h*c)<ty*f+ey
 }
}
function batchCars15(i,list,count,main,back){
 let front=0,both=0,rear=0;
 for(let j=0;j<count;j++){
  const k=16*j,x=list[k],y=list[k+1],z=list[k+2];
  const eye=!main||main(x,y,z),rev=back&&back(x,y,z);
  if(eye&&rev){masks15[j]=1;both++}
  else if(eye){masks15[j]=0;front++}
  else if(rev){masks15[j]=2;rear++}
  else masks15[j]=3
 }
 const b=carCount11,base=[b,b+front,b+front+both,b+front+both+rear];
 for(let j=0;j<count;j++){
  const t=16*base[masks15[j]]++;
  for(let k=0;k<16;k++)units11[t+k]=list[16*j+k]
 }
 trafficCast15.push([i,b,count]);
 if(front+both)trafficDraw11.push([i,b,front+both]);
 if(rear+both)trafficRear15.push([i,b+front,both+rear]);
 carCount11+=count
}
let fleetUploaded11=false;
function fleetBuild11(){
 fleetUploaded11=false;poseCount15=0;shadeDoves15.length=0;
 trafficDraw11.length=trafficRear15.length=trafficCast15.length=0;carCount11=0;
 for(const a of queue11)a.length=0;
 if(rail8()||!$('showB').checked||span>810)return;
 function add(o,move=false){
  const d=Math.hypot(o.x-cx,o.y-cy);
  if(walking&&d>[99,154,208][quality7]||!walking&&!visible(o.x,o.y,5))return;
  let body=o.body??[0,1,2,3,0][o.i%5];
  const angle=o.angle??(o.dir===1?.05993:PI+.05993);
  const info=wheelInfo11[3*body],color=o.color??[1,0,2,3,0,6,4][o.i%7];
  const [z,gx,gy]=o.pose||wheelPose11(o.x,o.y,angle,body);
  const dist=walking?Math.hypot(d,cz-z):span*.62;
  const lod=dist<[14,24,36][quality7]?0:1;
  const list=queue11[3*body+lod],lit=move?1+(o.v<.44||o.brake?2:0):0;
  const seed=move?(o.i??21):Math.abs(Math.floor(o.x*13+o.y*37));
  list.push(o.x,o.y,z-.003,angle,gx,gy,color,lit,
   (o.dist||0)/info.wheel,info.axle,info.wheel,info.track,o.turn||0,info.bias,seed%24,0);

 }
 for(const x of parked11)add(x);
 if(live7)for(const x of traffic7)add(x,true);
 if(drive11.active&&drive11.visible)add(drive11,true);
 skeleton11();birds15();
 const aspect=canvas.width/Math.max(1,canvas.height);
 const lens=rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58);
 const main=walking?carCone15(cx,cy,cz,heading,elev,aspect,Math.max(1.12,lens*aspect)):null;
 const r=rig11.frame;
 let back=null;
 if(r&&(drive11.active&&!drive11.visible||ride10.motor&&!rig11.third)){
  const m=ride10.motor,t=m?1.09:1.86;
  back=carCone15(r.x-Math.cos(r.face)*t,r.y-Math.sin(r.face)*t,r.foot+(m?1.261:1.367)-r.slope*t,r.face+PI,m?.051:.065,608/192,m?2.12:2.525);
 }
 for(let i=0;i<queue11.length;i++){
  let batch=queue11[i];if(!batch.length||glassMeshes15.has(i))continue;
  const count=Math.min(vehicleCap11-carCount11,batch.length/16);
  if(count<=0)break;
  if(i<wheelInfo11.length){batchCars15(i,batch,count,main,back);continue}
  units11.set(count===batch.length/16?batch:batch.slice(0,count*16),carCount11*16);
  const draw=[i,carCount11,count];
  trafficDraw11.push(draw);if(back)trafficRear15.push(draw);
  if(!clearUnits11.has(i))trafficCast15.push(draw);
  carCount11+=count
 }
 for(const draws of [trafficDraw11,trafficRear15]){
  const end=draws.length;
  for(let k=0;k<end;k++){
   const [i,b,n]=draws[k];
   if(i>=wheelInfo11.length)break;
   draws.push([windowIndex15[i],b,n])
  }
 }
}
function fleetGL11(clearcoat=false,shadow15=false){
 if(!carCount11)return;
 G.bindBuffer(G.ARRAY_BUFFER,itemGL11);
 if(!fleetUploaded11){uploadWalk15();G.bufferSubData(G.ARRAY_BUFFER,0,units11,0,carCount11*16);fleetUploaded11=true}
 G.uniform1i(loc.part,15);
 for(const [i,offset,n] of shadow15?trafficCast15:trafficDraw11){
  if(clearUnits11.has(i)!==clearcoat)continue;
  const [mesh,count]=trafficMesh11[i];
  G.bindVertexArray(mesh);
  for(let j=0;j<4;j++)G.vertexAttribPointer(4+j,4,G.FLOAT,false,64,offset*64+j*16);
  G.drawElementsInstanced(G.TRIANGLES,count,G.UNSIGNED_INT,0,n);
 }
}
