// Rigid-body placement. Recover the original parking center and front from the two
// headlamps, independently of the earlier range's (sometimes off-centre) bound.
const trafficMesh11=vehicles11.map(([a,i])=>[vao(a,8,i),i.length]);
const wheelInfo11=FLEET11.units, vehicleCap11=1696;
const units11=new Float32Array(vehicleCap11*16),trafficDraw11=[];
const queue11=vehicles11.map(()=>[]);
const stallPaint11=new Map([[28,7],[30,0],[31,2],[32,1],[33,3]]);
const streetIndex11=[];
let carCount11=0;
function wheelPose11(x,y,angle,body){
 const a=Math.cos(angle),b=Math.sin(angle),item=wheelInfo11[body*3];
 const w=item.width*.5-.117,f=item.axle;
 function height11(dx,dy){return surface7(x+a*dx-b*dy,y+b*dx+a*dy)[0]}
 let fl=height11(f,w),fr=height11(f,-w),rl=height11(-f,w),rr=height11(-f,-w);
 const dx=clamp((fl+fr-rl-rr)/(4*f),-.215,.215),dy=clamp((fl+rl-fr-rr)/(4*w),-.19,.19);
 const z=(fl+fr+rl+rr)*.25;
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
 const body=[0,1,0,2,0,1,0,3,1,0,0,2,1][i%13];
 const tone=[0,1,2,0,1,7,4,0,3,0,2,1,0,1,6,2,0,3,0][i%19];
 const pose=wheelPose11(X,Y,angle,body);
 parked11.push({x:X,y:Y,pose,angle,body,color:i%4?tone:paint});
}
for(let [x,y,angle,body,color]of DISTRICT11.parking){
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
let fleetUploaded11=false;
function fleetBuild11(){
 fleetUploaded11=false;
 trafficDraw11.length=0;carCount11=0;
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
  const lod=quality7===2&&dist<26?0:quality7&&dist<56?1:2;
  const list=queue11[3*body+lod],lit=move?1+(o.v<.44||o.brake?2:0):0;
  list.push(o.x,o.y,z-.004,angle,gx,gy,color,lit,
   (o.dist||0)/info.wheel,info.axle,info.wheel,info.width*.5-.117,o.turn||0,0,0,0)
 }
 for(const x of parked11)add(x);
 if(live7)for(const x of traffic7)add(x,true);
 if(drive11.active&&drive11.visible)add(drive11,true);
 skeleton11();
 for(let i=0;i<queue11.length;i++){
  let batch=queue11[i];if(!batch.length)continue;
  const count=Math.min(vehicleCap11-carCount11,batch.length/16);
  if(count<=0)break;
  units11.set(count===batch.length/16?batch:batch.slice(0,count*16),carCount11*16);
  trafficDraw11.push([i,carCount11,count]);carCount11+=count
 }
}
function fleetGL11(clearcoat=false){
 if(!carCount11)return;
 G.bindBuffer(G.ARRAY_BUFFER,itemGL11);
 if(!fleetUploaded11){G.bufferSubData(G.ARRAY_BUFFER,0,units11,0,carCount11*16);fleetUploaded11=true}
 G.uniform1i(loc.part,15);
 for(const [i,offset,n] of trafficDraw11){
  if(clearUnits11.has(i)!==clearcoat)continue;
  const [mesh,count]=trafficMesh11[i];
  G.bindVertexArray(mesh);
  for(let j=0;j<4;j++)G.vertexAttribPointer(4+j,4,G.FLOAT,false,64,offset*64+j*16);
  G.drawElementsInstanced(G.TRIANGLES,count,G.UNSIGNED_INT,0,n);
 }
}
