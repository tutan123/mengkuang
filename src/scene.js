function init(g,buildings,triangles,roads,cover,pal,paves,idx2,plants,older,additional,front,fi,v6,f6,art,skin,leafGeometry,extra8,forest11,vehicles11,district11,P){
 const courtyardVehicles11=[(DISTRICT11.mopeds||[]).concat(DISTRICT11.epochs[0].mopeds||[]),DISTRICT11.mopeds||[]];
 const buf=new Float32Array(plants.length+SIX.plants.length*4+FLIGHTS8.plants.length*4);buf.set(plants);
 
 const bins7=new Map();
 for(let p of SIX.plants){let key=Math.floor(p[0]/14)*4096+Math.floor(p[1]/14);if(!bins7.has(key))bins7.set(key,[]);bins7.get(key).push(p)}
 let indexPlant7=plants.length/4;
 for(let ps of bins7.values()){
   const start=indexPlant7;
   ps.sort((a,b)=>b[3]-a[3]);for(let p of ps)buf.set(p,4*indexPlant7++);
   SURF.forest.push([ps[0][0],ps[0][1],start,ps.length,ps.filter(p=>p[3]>3).length,24])
 }
 const railPlant8=indexPlant7;
 if(indexPlant7===MAP9.instances)for(const [i,x,y]of MAP9.clip){
  if(Math.hypot(buf[4*i]-x,buf[4*i+1]-y)<.02){buf[4*i+3]=0;clipped9++}
 }
 for(let p of FLIGHTS8.plants)buf.set(p,indexPlant7++*4);
 plants=buf;
 const cut11=(DISTRICT11.cleared||[]).map(r=>{
   const u=r.map(p=>p[0]),v=r.map(p=>p[1]);
   return [Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v),r]
 });
 for(let i=0;i<buf.length;i+=4){
  const x=buf[i],y=buf[i+1];
  for(const [u,v,U,V,r]of cut11)if(x>=u&&x<=U&&y>=v&&y<=V){
   let inside=false;
   for(let m=0,l=r.length-1;m<r.length;l=m++){
    const [a,b]=r[m],[c,d]=r[l];
    if((b>y)!=(d>y)&&x<a+(y-b)*(c-a)/(d-b))inside=!inside;
   }
   if(inside){buf[i+3]=0;break}
  }
  if(x>108&&x<197&&y> -934&&y< -824||x> -63&&x< -34&&y< -499&&y> -635)buf[i+3]=0;
  if(x>-598&&x< -591&&((y>-314&&y< -307)||(y>-298.4&&y< -291)))buf[i+3]=0;
  if(x>-398.7&&x< -375.12&&y<center7(x)-3.4&&y>center7(x)-12.7)buf[i+3]=0;
  if(x>126.12&&x<136.56&&y>-1000.65&&y<-978.54)buf[i+3]=0;
  if((x>124.9&&x<135.6&&Math.abs(y+1019)<20&&buf[i+3]>1.25)||Math.abs(x+530.69)<4.93&&Math.abs(y+370.55)<6.97||Math.abs(x+336)<31&&y< -493&&y> -508&&buf[i+3]>2.5)buf[i+3]=0;
 }

 // Local terrace cuts beneath inferred blue roofs. Preserve the original array for the survey.
 const terrainSurvey11=new Float32Array(g);
 for(let [i,h]of DISTRICT11.adjust)g[3*i]=h;
 dz=g;
 const railReserve=new Map();
 for(const path of DISTRICT11.rail?.reserve||[])for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[u,w]=path[i],dx=u-x,dy=w-y;
  const seg=[x,y,dx,dy,1./(dx*dx+dy*dy)];
  for(let a=Math.floor((Math.min(x,u)-4.58)/24);a<=Math.floor((Math.max(x,u)+4.58)/24);a++)
  for(let b=Math.floor((Math.min(y,w)-4.58)/24);b<=Math.floor((Math.max(y,w)+4.58)/24);b++){
   const id=(a<<14)+b;if(!railReserve.has(id))railReserve.set(id,[]);railReserve.get(id).push(seg)
  }
 }
 function onTrack(x,y,r){
  const path=railReserve.get((Math.floor(x/24)<<14)+Math.floor(y/24));
  if(!path)return false;
  return path.some(([a,b,h,k,m])=>{let t=Math.max(0,Math.min(1,((x-a)*h+(y-b)*k)*m));return (x-a-t*h)**2+(y-b-t*k)**2<r*r})
 }
 for(let i=0;i<railPlant8*4;i+=4){
  const x=buf[i],y=buf[i+1],u=(x-153)*.99939+(y+1106)*.03489,w=-(x-153)*.03489+(y+1106)*.99939;
  if(DISTRICT11.packages?.includes('square')&&((x>-39.6&&x< -16.87&&y>-636&&y< -505)||(x>-155.331&&x< -51&&y>-652&&y< -514)))buf[i+3]=0;
  if(x< -1800&&x> -3045&&y<9300&&y> -3350){
   const rows=DISTRICT11.rail?.viaduct?.piers;
   if(rows){
    let a=0,b=rows.length-1;
    while(b>a+1){let m=(a+b)>>1;if(rows[m][2]>y)b=m;else a=m}
    const q=rows[a],p=rows[b],t=(y-q[2])/(p[2]-q[2]);
    if(Math.abs(x-q[1]-(p[1]-q[1])*t)<10.75&&buf[i+2]+buf[i+3]>q[3]-4.19)buf[i+3]=0
   }
  }
  if(x< -710&&x> -2410&&y<35&&y> -881){
   if(onTrack(x,y,buf[i+3]>1.2?4.48:2.02))buf[i+3]=0;
   else buf[i+2]=ground(x,y)-.04
  }
  if(x< -805&&x> -990&&Math.abs(y+300)<121){
   const u=(x+927.75)*.889+.458*(y+298.64),v=-(x+927.75)*.458+.889*(y+298.64);
   if(u>-37&&u<95&&v>-31&&v<39||Math.hypot(x+965.96,y+324.42)<3.55)buf[i+3]=0
  }
  if(x< -1020&&x> -1590&&Math.abs(y+512)<203){
    const north=(x+1307.4)*.90775+(y+513.2)*.41951,west=-(x+1307.4)*.41951+(y+513.2)*.90775;
    if(north>-147&&north<157&&west> -65&&west<53||Math.abs(north-73.8)<4.18&&west>51&&west<150)buf[i+3]=0;
    else buf[i+2]=ground(x,y)-.04
  }
  if(Math.abs(u)<30&&w>41&&w<53||Math.hypot(Math.max(0,Math.abs(u)-43),w)<45.1)buf[i+3]=0
 }
 for(let j=0;j<railPlant8;j++){
  let i=j*4,x=plants[i],y=plants[i+1],h=plants[i+3];
  if(h<.01)continue;
  const z=ground(x,y);
  // Correct open-ground trunks suspended above the parking strip. Keep raised planters.
  if(Math.abs(x+336)<48&&Math.abs(y+480)<8&&plants[i+2]-z>1.6)plants[i+3]=0;
  if(Math.abs(x+336)<38&&Math.abs(y+491)<9.6&&h>2.4)plants[i+3]=0;
  if((x> -190.6&&x< -12&&y> -477.46&&y< -389.3)||(x> -63&&x< -24&&y>-389.3&&y< -346)||(x> -137&&x< -62&&y> -390&&y< -284)){plants[i+3]=0;continue}
  if(x>635.88&&x<649.66&&y> -1010&&y< -992.7){plants[i+3]=0;continue}
  if(x>563&&x<653&&y< -1008&&y> -1116){plants[i+3]=0;continue}
  if(x>462&&x<1133&&y< -969&&y> -1277){if(DISTRICT11.inferred.some(([k,p])=>boundaryDistance9(x,y,[p])<.76))plants[i+3]=0;else plants[i+2]=z-.04}
  if(h>2.5&&Math.abs(plants[i+2]-z)<1.28)plants[i+2]=Math.min(plants[i+2],z+.062);
 }
 // Last vehicle in the V7 market batch shares its range with a 1,368-index
 // architectural detail. Split it without changing the survey's draw order.
 const bundled11=SIX.ranges.find(r=>r[3]===3357618&&r[4]===9072);
 if(bundled11){
  bundled11[4]=1368;
  SIX.ranges.push([-362.38,-478.63,3.517,bundled11[3]+1368,7704])
 }
 // The original grass and old rail ribbons were exported before grading and
 // would otherwise cover the 3D rails. Apply the same local cut to their vertices.
 for(let i=0;i<paves.length;i+=4){
  const x=paves[i],y=paves[i+1],k=paves[i+3];
  // The generic V4 lighting interval put a lamp in the gate sightline at 21.17 s.
  if(k>=10&&k<=13&&x>201.1&&x<206.8&&y> -910.6&&y< -905.4){paves[i]+=1.513;paves[i+1]-=8.06;paves[i+2]+=.707;}
  // A draped rail symbol crosses the top of the tunnel in the source layer.
  // In the walk it is replaced by the actual deck and its below-ground approach.
  if(k===68&&x< -1800&&x> -3110&&y> -3350){
   const rows=DISTRICT11.rail?.viaduct?.piers;
   if(rows){
    let a=0,b=rows.length-1;
    while(b>a+1){const m=(a+b)>>1;if(rows[m][2]>y)b=m;else a=m}
    const q=rows[a],p=rows[b],t=(y-q[2])/(p[2]-q[2]);
    if(Math.abs(x-q[1]-(p[1]-q[1])*t)<(t>1?78:18))paves[i+2]=ground(x,y)-.24;
   }
  }
  if(k===66&&x< -1706&&x> -1767&&y> -468&&y< -447)paves[i+2]=ground(x,y)-.13;
  if((k===68||k===70)&&x< -703&&x> -2410&&y> -843&&y<65){
   const h=ground(x,y);paves[i+2]=Math.min(paves[i+2],h+(k===70?.012:.044));
  }
 }
 prepare7(paves,idx2,buf.subarray(0,4*railPlant8),v6,f6,additional[EXTRA.findIndex(t=>t.part===7)],onTrack);
 const G=gl;G.useProgram(P);
 const loc={};for(let n of ['part','origin','scale','view','sun','sunlight','shadowSize','pass','sel','mode','check','imageTex','depthTex','historic','cutoff','walking','fused','clay'])loc[n]=G.getUniformLocation(P,n);
 // Alternate survey/modern building index sets share immutable vertex storage.
 // Evictable street chunks and changing actors still own their buffers.
 const sharedTown11=new WeakMap();
 let bufferCapture=null;function buffer(target,data){
  const shared=!bufferCapture&&(data===buildings||data===idx);
  if(shared&&sharedTown11.has(data)){G.bindBuffer(target,sharedTown11.get(data));return}
  let b=G.createBuffer();if(shared)sharedTown11.set(data,b);if(bufferCapture)bufferCapture.push(b);G.bindBuffer(target,b);G.bufferData(target,data,G.STATIC_DRAW)}
 const sources7=new WeakMap();function vao(data,stride,inds){
  const v=G.createVertexArray();G.bindVertexArray(v);
  buffer(G.ARRAY_BUFFER,data);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,3,G.FLOAT,false,stride*4,0);
  if(stride>3){G.enableVertexAttribArray(1);G.vertexAttribPointer(1,Math.min(stride-3,2),G.FLOAT,false,stride*4,12)}
  if(inds)buffer(G.ELEMENT_ARRAY_BUFFER,inds);
  sources7.set(v,{a:data,i:inds,stride,gl:stride===8?G.getParameter(G.ARRAY_BUFFER_BINDING):null});G.bindVertexArray(null);return v;
 }
 const idx=new Uint32Array(936*710*6),tiles=[];let start=0;
 for(let y=0;y<710;y+=32)for(let x=0;x<936;x+=32){
  const k=start;
  for(let j=y;j<Math.min(710,y+32);j++)for(let i=x;i<Math.min(936,x+32);i++){
   let n=j*937+i;
   idx[start++]=n;idx[start++]=n+1;idx[start++]=n+938;
   idx[start++]=n;idx[start++]=n+938;idx[start++]=n+937;
  }
  tiles.push([x*25-9800,y*25-2950,k*4,start-k]);
 }
 const surveyLand11=vao(terrainSurvey11,3,idx);

 const pavementTiles11=divideGeometry11(paves,4,idx2,458,SURF.roads[0][2]);
 const land=vao(g,3,idx),houses=vao(buildings,5,triangles),lines=vao(roads,4,null);
 G.enable(G.DEPTH_TEST);G.disable(G.DITHER);G.depthFunc(G.LEQUAL);
 G.uniform1i(loc.imageTex,0);G.uniform1i(loc.depthTex,1);
 const tex=G.TEXTURE_2D,fbo=G.FRAMEBUFFER,shadow=G.createTexture(),frame=G.createFramebuffer();
 G.activeTexture(G.TEXTURE1);G.bindTexture(tex,shadow);
 G.texStorage2D(tex,1,G.DEPTH_COMPONENT24,2048,2048);
 for(let [p,v] of [[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR],[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_COMPARE_MODE,G.COMPARE_REF_TO_TEXTURE],[G.TEXTURE_COMPARE_FUNC,G.LEQUAL]])G.texParameteri(tex,p,v);
 G.bindFramebuffer(fbo,frame);G.framebufferTexture2D(fbo,G.DEPTH_ATTACHMENT,tex,shadow,0);
 G.drawBuffers([G.NONE]);G.readBuffer(G.NONE);
 if(G.checkFramebufferStatus(fbo)!==G.FRAMEBUFFER_COMPLETE)throw Error('shadow buffer');
 G.bindFramebuffer(fbo,null);G.activeTexture(G.TEXTURE0);
 sat=G.createTexture();G.bindTexture(tex,sat);
 G.texImage2D(tex,0,G.RGBA,1,1,0,G.RGBA,G.UNSIGNED_BYTE,new Uint8Array([121,139,95,255]));
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);
 // A stable oblique light, projected in the same local metric frame.
 const atm=G.getUniformLocation(P,'sun7'),eye=G.getUniformLocation(P,'eye7');
 function lighting7(W,H){
  const {day,warm,light:S}=itsSun11();
  G.uniform4f(atm,day,warm,climate10.cloud,climate10.rain);
  G.uniform4f(eye,W,H,climate10.clock,quality7);
  G.uniform1f(G.getUniformLocation(P,'cycling10'),+ride10.bike);G.uniform3f(G.getUniformLocation(P,'weather10'),climate10.mist,climate10.wind,climate10.wet);
  const d=Math.hypot(S[0],S[1]),u=[-S[1]/d,S[0]/d,0],v=[-S[2]*S[0]/d,-S[2]*S[1]/d,d];
 G.uniform3fv(loc.sunlight,S);G.uniformMatrix3fv(loc.sun,false,[u[0],v[0],-S[0],u[1],v[1],-S[1],u[2],v[2],-S[2]]);
 
 }
 const selectFrame=G.createFramebuffer();G.bindFramebuffer(fbo,selectFrame);
 for(const [slot,format] of [[G.COLOR_ATTACHMENT0,G.RGBA8],[G.DEPTH_ATTACHMENT,G.DEPTH_COMPONENT24]]){
   const rb=G.createRenderbuffer();G.bindRenderbuffer(G.RENDERBUFFER,rb);
   G.renderbufferStorage(G.RENDERBUFFER,format,1,1);G.framebufferRenderbuffer(fbo,slot,G.RENDERBUFFER,rb);
 }
 if(G.checkFramebufferStatus(fbo)!==G.FRAMEBUFFER_COMPLETE)throw Error("pick buffer");
 G.bindFramebuffer(fbo,null);
  const textures=(unit,w,h,data,mipmap=false)=>{
   G.activeTexture(G.TEXTURE0+unit);const texture=G.createTexture();G.bindTexture(G.TEXTURE_2D,texture);
   if(mipmap)G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,data);
   else G.texImage2D(G.TEXTURE_2D,0,G.RGBA,w,h,0,G.RGBA,G.UNSIGNED_BYTE,data);
   if(mipmap)G.generateMipmap(G.TEXTURE_2D);
   G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,mipmap?G.LINEAR:G.NEAREST);
   G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,mipmap?G.LINEAR_MIPMAP_LINEAR:G.NEAREST);
   for(let e of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,e,G.CLAMP_TO_EDGE);
 };
 // Reuse the measured height field in WebGL. Two-metre cells keep the
 // secondary copy to 4 MiB. Filter the four source heights per cell once.
 const city12=new Uint8Array(1024*1024*4),heights12=HORIZON11.sky;
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
  const j=(y*1024+x)*4,i=y*16384+x*8;
  for(let k=0;k<3;k++)city12[j+k]=(heights12[i+k]+heights12[i+4+k]+heights12[i+8192+k]+heights12[i+8196+k]+2)>>2
 }
 textures(9,1024,1024,city12);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'skyline12'),9);
 G.activeTexture(G.TEXTURE7);G.bindTexture(tex,G.createTexture());
 G.texImage2D(tex,0,G.RGBA8,800,800,0,G.RGBA,G.UNSIGNED_BYTE,HABITAT11.coeff);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'habitat11'),7);
 const consoleGL11=G.createTexture();let instrumentEpochGL11=-1;
 G.activeTexture(G.TEXTURE8);G.bindTexture(tex,consoleGL11);
 G.texImage2D(tex,0,G.RGBA8,640,400,0,G.RGBA,G.UNSIGNED_BYTE,null);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'console11'),8);
 // Keep only the upper part of the last lit street frame on wet WebGL
 // streets. Camera reprojection uses the previous pose, never a screen flip.
 textures(10,1,1,new Uint8Array(4));
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'streetFrame12'),10);
 const prevEye12=G.getUniformLocation(P,'prevEye12'),prevLens12=G.getUniformLocation(P,'prevLens12');
 const prevBasis12=G.getUniformLocation(P,'prevBasis12');
 let last12=null,frameWidth12=1,frameHeight12=1;
 function streetHistory12(W,H,lens,basis){
  const enabled=quality7===2&&walking&&!historic&&!clay&&!rail8()&&climate10.wet>.06&&!optics11.capturing;
  const h=Math.ceil(H*.63);
  if(!enabled){last12=null;return}
  G.activeTexture(G.TEXTURE10);
  if(frameWidth12!==W||frameHeight12!==h){
   // The game requests an opaque RGB canvas. A copy to RGBA8 is invalid
   // on WebGL implementations that expose RGB8 for this framebuffer.
   G.texImage2D(tex,0,G.RGB8,W,h,0,G.RGB,G.UNSIGNED_BYTE,null);
   frameWidth12=W;frameHeight12=h
  }
  G.copyTexSubImage2D(tex,0,0,0,0,H-h,W,h);
  G.activeTexture(G.TEXTURE0);
  G.uniform4f(prevEye12,cx,cy,cz,H/h);
  G.uniform2f(prevLens12,lens*H/W,lens);
  G.uniformMatrix3fv(prevBasis12,false,basis);
  last12={x:cx,y:cy,z:cz,fused}
 }
 const arr=G.TEXTURE_2D_ARRAY;
 G.activeTexture(G.TEXTURE5);G.bindTexture(arr,G.createTexture());
 G.texStorage3D(arr,10,G.RGBA8,768,768,skin.length);
 skin.forEach((im,i)=>G.texSubImage3D(arr,0,0,0,i,768,768,1,G.RGBA,G.UNSIGNED_BYTE,im));
 G.generateMipmap(arr);G.texParameteri(arr,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR);
 let an=G.getExtension('EXT_texture_filter_anisotropic');if(an)G.texParameterf(arr,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,G.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 G.uniform1i(G.getUniformLocation(P,'skins7'),5);
 textures(2,0,0,cover,true);textures(4,0,0,art,true);G.uniform1i(G.getUniformLocation(P,'signboard'),4);
 if(typeof OLD!=='undefined')OLD.colors.forEach((hex,i)=>{for(let c=0;c<3;c++)pal[127*1024+i*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
 const more=EXTRA.map((o,i)=>{
    o.colors.forEach((hex,j)=>{for(let c=0;c<3;c++)pal[(121+o.part)*1024+j*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
    const v=additional[i];
    if(o.part===9)v.fill(0,21348*4,24048*4);
    if(o.part===8)for(let j=0;j<37158*4;j+=4)if(v[j+3]>=6&&v[j+3]<=11)v[j]=v[j+1]=v[j+2]=0;
    if(o.part===8)for(const [,start,end]of DISTRICT11.plates||[])v.fill(0,start*4,end*4);
    if(o.part===7){
     v.fill(0,5265*4,67365*4);
       v.fill(0,159282*4,171354*4);
     // Secure the flagpole on top of the hospital canopy, clear of both opening doors.
     for(let j=124173*4;j<154782*4;j+=4)if(v[j+3]===55&&v[j+2]<15.21)v[j+2]=15.21;
     // Each 8-sided legacy hedge prism is replaced by an instanced scan on the same bed.
     for(let j=176316*4;j<v.length;j+=4)if(v[j+3]>=83&&v[j+3]<=86)v[j]=v[j+1]=v[j+2]=0;
    }
    if(o.part===7)v.fill(0,174006*4,176316*4);if(o.part===7)for(let k=1557;k<1647;k++)if(Math.abs(v[k*4]+530)<8&&Math.abs(v[k*4+1]+364)<4)v[k*4+1]-=13.6;return [o.part,vao(v,4,null),v.length/4]
 });
 const sixMesh=vao(v6,4,f6);

 const streetTiles11=DISTRICT11.ranges;
 // The clear storefront panes have no shadow or picking pass. They share their
 // block's residency with the jambs and the goods behind them.
 const glazedTiles14=streetTiles11.filter(row=>row[6]===4);
 // Save the survey's 14453 packed top heights and storey counts before inserting
 // vehicle body and clothing swatches in rows 141 through 143.
 pal.copyWithin(198*1024,140*1024,197*1024);
 function streetVisible11(x,y,r,far){
  if(!walking)return span<1160&&span<far*4.12&&visible(x,y,r);
  const reach=far*(ultra11?1.49:[.64,.856,1][quality7]);
  return (cx-x)**2+(cy-y)**2<(r+reach)**2&&(far>350||visible(x,y,r))
 }
 const meshes8=extra8.map(([v,f])=>vao(v,4,f));
 FLIGHTS8.colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[135*1024+j*4+c]=parseInt(h.slice(2*c,2*c+2),16)});
 SIX.colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[132*1024+j*4+c]=parseInt(h.slice(2*c,2*c+2),16)});
 // Remove only the old simplified canopy shells. Each position has a living instance.
 for(let j=0;j<fi.length;j+=3){
   const k=front[fi[j]*4+3];if(k>=45&&k<=56)fi[j]=fi[j+1]=fi[j+2]=0
 }
 const palaceMesh=vao(front,4,fi);
 (["d4bda4", "b3a698", "5c4b42", "b7afa2", "6b3727", "39494c", "343d3f", "49504c", "414c51", "997d66", "293232", "211c1b", "623122", "994737", "ac8648", "c6b5a3", "d0ad88", "e7dfcf", "d2cbbe", "e3dbcd", "d9d1c3", "d0c7b9", "5c5a57", "c03922", "78452f", "eac294", "d4b29d", "c5b097", "e5d0b8", "d1bd99", "d7cdbb", "ac7640", "b18e52", "86704c", "8d5537", "916f39", "b4ad9e", "746958", "ada596", "bfb8a9", "493726", "bcac99", "cfbaa5", "c4b39d", "67665a", "344825", "6c802e", "506225", "3a512a", "314622", "718040", "586e30", "485625", "61543a", "e3a097", "d2736a", "c06567", "646122", "78603e", "645025", "60452e", "856431", "9c782a", "aa8c4e", "244125", "7d9138", "22381d", "52652c", "476625", "354c1b", "8d5746", "47453d", "615550", "383830", "8e887e", "566664", "453633", "595b4c", "665849", "756553", "865541", "84533d", "854b3b", "844f3c", "73503d", "a49582", "89583d", "764838", "5c6054", "8f8973", "777767", "9d917a", "887854", "a8a083", "837462", "768073", "643936", "b3afa1", "47433c", "392d25", "6e4338", "896245", "997451", "354744", "585758", "a13d2d", "46657a", "716c5e", "34322b", "332823", "bcac89", "4e5648", "415052", "4f4d46", "45423f", "45403b", "514b42", "4b4942", "674433", "725140", "6f4c35", "5f4636", "4b3c31", "493e37", "52504a", "807966", "766f61", "8e7861", "938470", "272e2b", "312c27", "38312b", "272725", "797771", "342c27", "cdc2a5", "c47764", "738999", "e2dbcc", "925c45", "615546", "742b1a", "cdc0a3", "386347", "a8a27e", "71684f", "696049", "665349", "9a8f73", "4c634d", "b3a589", "838476", "ffe0a7", "735436", "b59155", "c7ac7a", "984824", "37513e", "78553f", "998e68", "a34829", "554b37", "a87c4f", "5e4536", "887155", "49534f", "ad9344", "c4a761", "622721", "76332f", "654439", "9c2927", "b98132", "997253", "517673", "45705c", "e1d9ae", "355046", "bbb28a", "43664d", "886344", "e9ddbc", "823830", "6a5342", "584534", "abc2ba", "544630", "39472f", "d4c5a1", "493029", "573c32", "84745d", "38455d", "742e2d", "634437", "734f39", "774937", "4b5a49", "6c302e", "5e3b2f", "a18b70", "918071", "b39e7c", "af997e", "9b9e8e", "8c291f", "882b21", "9e6954", "46504c", "89261b", "252425", "a59d91", "30372f", "787e7e", "28221f", "413129", "272822", "a79d8f", "ab9d88", "928272", "484637", "3a3731", "9f9a86", "665f50", "b2ab9b", "282523", "897453", "905035", "bca076", "54643c", "38291f", "987452", "7f694e", "48644a", "b79c7b", "67513b", "c2854f", "edd4aa", "3a5140", "59633b"]).forEach((hex,j)=>{for(let c=0;c<3;c++)pal[131*1024+j*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
 for(const [row,colors] of [[138,DISTRICT11.colors],[143,PEOPLE11.colors],[141,FLEET11.colors],[142,['dadcdc','212731','979fa4','2a4261','57615e','516b74','805a49','92231c','c7beb2','d7dbdf']]]){
  colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[1024*row+4*j+c]=parseInt(h.slice(2*c,2*c+2),16)});
 }
 SIDECOLORS.forEach((h,i)=>{for(let c=0;c<3;c++)pal[(200+i)*4+c]=parseInt(h.slice(c*2,c*2+2),16)});textures(3,256,256,pal);
 G.uniform1i(G.getUniformLocation(P,'coverTex'),2);G.uniform1i(G.getUniformLocation(P,'atlas'),3);G.activeTexture(G.TEXTURE0);
 const groundParts=vao(paves,4,idx2),office=older.length?vao(older,4,null):null;
 // Separate instancing buffers reuse a small set of deterministic crown lobes.
 function plant(lod){
  let d=[],seed=91612,rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
  function ball(x,y,z,w,h,tn,rows,count,stem=false){
    let a=rand()*3;
    const rows0=[];
    for(let i=0;i<=rows;i++){
      let theta=PI*(i/rows-.5),row=[];
      for(let k=0;k<count;k++){
       let p=k*2*PI/count+a+(!stem?i*.33:0),r=w*(stem?1:Math.cos(theta)*(.78+rand()*.4));
       row.push([x+r*Math.cos(p),y+r*Math.sin(p),z+h*Math.sin(theta),tn])
      }rows0.push(row)
    }
    for(let i=0;i<rows;i++)for(let k=0;k<count;k++){
     let j=(k+1)%count,u=rows0[i],v=rows0[i+1];
     if(i||stem)d.push(...u[k],...u[j],...v[k]);
     if(i<rows-1||stem)d.push(...v[k],...u[j],...v[j]);
    }
  }
  ball(0,0,.28,.018,.31,-1,1,lod?7:4,true);
  ball(0,0,.664,lod===2?.225:.302,lod===2?.259:.343,.46,lod?5:3,lod?9:5);
  if(lod)for(let i=0;i<(lod>1?10:6);i++){
   let a=2.409*i,r=(lod===2?.193:.221)+rand()*.024;
   ball(Math.sin(a)*r,Math.cos(a)*r,.48+rand()*.3,.101+rand()*.097,.138+rand()*.085,rand(),lod>1?4:3,lod>1?7:5);
  }
  if(lod===2)for(let i=0;i<leafGeometry.length;i++)d.push(leafGeometry[i]);
 if(lod){
  for(let j=0;j<(lod===2?58:22);j++){
   const phi=j*2.39997,lift=rand()*1.76-.86,rad=.33*Math.sqrt(1-lift*lift),x=rad*Math.cos(phi),y=rad*Math.sin(phi),z=.666+.325*lift;
   const a=.041+.047*rand();
   ball(x,y,z,a,a*.87,.27+.69*rand(),3,4)
  }
 }
  return [vao(new Float32Array(d),4,null),d.length/4];
 }
 const canopy=[plant(0),plant(1),plant(2)],place=G.createBuffer();
 G.bindBuffer(G.ARRAY_BUFFER,place);G.bufferData(G.ARRAY_BUFFER,plants,G.STATIC_DRAW);
 for(let [v] of canopy){G.bindVertexArray(v);G.enableVertexAttribArray(2);G.vertexAttribDivisor(2,1)}
 G.bindVertexArray(null);
 const parts=new Map(),busy=new Set(),bad=new Set(),catalogue=new Map(SURF.tiles.map(t=>[t[0],t]));
 let queue=[],latest=[],total=0;
 const officeIDs=['HL-93C3E144F','HL-ECBC91A7F'].map(n=>ids.get(n)+1);
 let historic=false;
 // TypedArray.filter allocated a temporary boxed list for each entire-town index.
 function omitBuildings11(input,excluded){
  const mask=new Uint8Array(B.length+1);
  for(const id of excluded)mask[id]=1;
  const out=new Uint32Array(input.length);let n=0;
  for(let i=0;i<input.length;i++){
   const vertex=input[i];
   if(!mask[buildings[vertex*5+3]])out[n++]=vertex
  }
  return out.subarray(0,n)
 }
 const clean=omitBuildings11(triangles,officeIDs);
 const current=vao(buildings,5,clean);
 const rebuilt11=new Set(Object.keys(DISTRICT11.splits||{}).map(k=>ids.get(k)+1));
 const toHide=new Set([...SLIVERS].map(n=>ids.get(n)+1));
 const mainIndex=omitBuildings11(triangles,toHide);
 const walkShellIndices11=omitBuildings11(mainIndex,rebuilt11);
 const lightTiles11=divideGeometry11(buildings,5,walkShellIndices11,442);
 const walkHouse11=vao(buildings,5,walkShellIndices11);
 const histIndex=omitBuildings11(clean,toHide);
 const lightHouses=vao(buildings,5,mainIndex),lightOld=vao(buildings,5,histIndex);
 function release(ids){
  for(let k of ids){
   const o=parts.get(k);if(o){wg7?.drop(o.vao);G.deleteVertexArray(o.vao);o.buffers.forEach(b=>G.deleteBuffer(b));total-=o.n;parts.delete(k)}
  }
 }
 let all9=$('slivers').checked;const oldMaps=new Set(officeIDs);
 function panelStatus(){
   $('stream').textContent=!$('detail').checked?'简模':span>540?'全景':!latest.length?'地表':queue.length+busy.size?'载入细节…':'街区详模';
 }
 function nextBatch(){
   while(queue.length&&busy.size<networkSlots11){
    const k=queue.shift();if(parts.has(k)||busy.has(k)||bad.has(k))continue;
    const s=document.createElement('script');busy.add(k);
    s.onload=()=>s.remove();s.onerror=()=>{bad.add(k);busy.delete(k);s.remove();nextBatch();msg('个别分区读取失败，请检查本地 map/parts 文件夹。')};
    s.src=(String(k).startsWith('w')?'data/v5/parts/':'data/v4/parts/')+k+'.js';document.head.append(s);
   }panelStatus();
 }
 // Only trim the plane replaced by a surveyed detail mesh. The original tile files,
 // return walls, roof and masonry behind a new storefront remain available.
 const frontPlanes11=new Map();
 for(const [k,x,y,r,w,z,d]of DISTRICT11.facades){
  const id=ids.get(k)+1;
  if(!frontPlanes11.has(id))frontPlanes11.set(id,[]);
  frontPlanes11.get(id).push([x,y,Math.cos(r),Math.sin(r),.5*w+.183,z+.102,Math.max(d+1.31,1.85)])
 }
 function trimFace11(a,v){
  let t=0;
  for(let i=0;i<a.length;i+=3){
   const k=5*a[i],wall=frontPlanes11.get(v[k+3]);
   if(walking&&rebuilt11.has(v[k+3]))continue;
   if(wall){
    const j=a[i+1]*5,l=a[i+2]*5,x=(v[k]+v[j]+v[l])/3,y=(v[k+1]+v[j+1]+v[l+1])/3,z=(v[k+2]+v[j+2]+v[l+2])/3;
    let hide=false;
    for(const [u,v0,c,s,w,H,limit] of wall){
     const dx=x-u,dy=y-v0,t=dy*c-dx*s;
     if(z<H&&t>-.024&&t<limit&&Math.abs(dx*c+dy*s)<w){hide=true;break}
    }
    if(hide)continue;
   }
   a[t++]=a[i];a[t++]=a[i+1];a[t++]=a[i+2];
  }
  return a.subarray(0,t)
 }
 window.addParts=async(k,c,f)=>{
   try{
    const [xy,ix]=await Promise.all([unpack(c,Int16Array),unpack(f,Uint32Array)]);
    let [,x,y,z,scale]=catalogue.get(k),v=new Float32Array(xy.length),n=xy.length/5;
    for(let i=0,j=0;i<n;i++){
     let id=xy[n*3+i];
     v[j++]=xy[i]*scale+x;v[j++]=xy[i+n]*scale+y;v[j++]=(historic&&oldMaps.has(id)||!all9&&toHide.has(id))?-8000:xy[i+n*2]*scale+z;v[j++]=id;v[j++]=xy[n*4+i];
    }
    const active=trimFace11(ix,v);
    const buffers=[];bufferCapture=buffers;
    parts.set(k,{vao:vao(v,5,active),n:active.length,bounds:radius11(v),buffers});total+=active.length;bufferCapture=null;
   }catch(e){bad.add(k);console.error(e)}
   busy.delete(k);nextBatch();redraw(true);
 };
 let viewReach11=204;
 function updateReach11(){
  viewReach11=(fly8.has(spot6)||rig11.drone||cz-ground(cx,cy)>14)?
   (ultra11?468:[165,251,367][quality7]):(ultra11?267:[96,147,204][quality7])
 }
 function visible(x,y,r){if(walking)return (x-cx)**2+(y-cy)**2<(viewReach11+r)**2;
   const dx=x-cx,dy=y-cy,a=Math.cos(heading),b=Math.sin(heading);
   const hx=span*.5*Math.max(1,canvas.width/canvas.height);
   const hy=span*.5*Math.max(1,canvas.height/canvas.width);
   return Math.abs(dx*b-dy*a)<hx+r+32&&Math.abs((dx*a+dy*b)*Math.sin(elev))<hy+r+48;
 }
 let nearGame11=walking,refreshOrigin11=null;
 function refresh(){
   // Streaming selection in street mode is radial, independent of yaw or pitch.
   const mode=[viewReach11,span<=540,fused,rail8(),isOld(),$('slivers').checked,$('detail').checked,$('showB').checked,quality7,ultra11].join('/');
   if(walking&&refreshOrigin11&&refreshOrigin11[2]===mode&&
     (cx-refreshOrigin11[0])**2+(cy-refreshOrigin11[1])**2<1.44)return;
   refreshOrigin11=walking?[cx,cy,mode]:null;
   refreshTile11();
   if(nearGame11!==walking){nearGame11=walking;release([...parts.keys()])}
   if(historic!==isOld()||all9!==$('slivers').checked){historic=isOld();all9=$('slivers').checked;release([...parts.keys()])}
   latest=!rail8()&&$('detail').checked&&$('showB').checked&&span<=540?SURF.tiles.filter(t=>visible(t[1],t[2],t[5]*1.42)).sort((a,b)=>Math.hypot(a[1]-cx,a[2]-cy)-Math.hypot(b[1]-cx,b[2]-cy)).map(t=>t[0]):[];
   if(total>[3500000,6400000,9600000][quality7])release([...parts.keys()].filter(k=>!latest.includes(k)));
   queue=latest.filter(k=>!parts.has(k)&&!busy.has(k)&&!bad.has(k));nextBatch();
 }
