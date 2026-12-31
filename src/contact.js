// A camera-local orthographic projection shared by both realtime backends.
// Alpha carries soft occlusion. RGB stores illumination from road and moving lamps.
// The sheet is sampled on floors only. Instanced oriented patches never cover the sky.
const sheet11={x:0,y:0,n:0,points:new Float32Array(4096*12)};
function patch11(x,y,a,w,h,density,edge=.76,R=0,G=0,B=0,type=0){
 const sh=sheet11;
 if(Math.abs(x-sh.x)>64+w||Math.abs(y-sh.y)>64+h||sh.n>=4096)return;
 const j=sh.n++*12,p=sh.points;
 p[j]=x-sh.x;p[j+1]=y-sh.y;p[j+2]=w;p[j+3]=h;p[j+4]=Math.cos(a);p[j+5]=Math.sin(a);
 p[j+6]=edge;p[j+7]=type;p[j+8]=R;p[j+9]=G;p[j+10]=B;p[j+11]=density
}
function carPatch11(x,y,a,body,moving,lit,stop){
 if(Math.abs(x-cx)>77||Math.abs(y-cy)>77)return;
 const info=wheelInfo11[3*body],len=(info.length||4.55)*.5,width=info.width*.5;
 const c=Math.cos(a),s=Math.sin(a);
 patch11(x,y,a,len*1.345,width*1.721,.535,.32);
 patch11(x,y,a,len*1.062,width*1.081,.525,.58);
 for(let dir of [-1,1])for(let side of [-1,1]){
  const u=info.axle*dir+info.bias,v=info.track*side;
  patch11(x+u*c-v*s,y+u*s+v*c,a,.56,.325,.62,.11)
 }
 if(!moving||!lit)return;
 for(let sign of [-1,1]){
   const w=sign*width*.744;
   patch11(x+(len+.15)*c-w*s,y+(len+.15)*s+w*c,a+sign*.038,15.36,3.77,0,.1,.462,.552,.591,1);
   patch11(x-(len+.299)*c-w*s,y-(len+.299)*s+w*c,a,1.142,.631,0,.1,stop?.824:.213,.023,.009)
 }
}
function buildSheet11(){
 const sh=sheet11;sh.x=Math.round(cx*8)*.125;sh.y=Math.round(cy*8)*.125;sh.n=0;
 if(!walking||rail8())return;
 if(kick11.state)penaltyShade11();
 if(hoops11.phase)hoopShade11();
 const lit=itsSun11().Z<.316||climate10.cloud>.56;
 if($('showB').checked){
  for(let [x,y,a,w,d,k]of DISTRICT11.shades||[])patch11(x,y,a,w,d,k,.366);
  if(live7)for(let [x,y,a]of DISTRICT11.vendors||[])footPatch11(x,y,a,0);
  for(let c of parked11)carPatch11(c.x,c.y,c.angle,c.body,false);
  if(live7)for(let c of traffic7)carPatch11(c.x,c.y,c.angle??(c.dir===1?.05993:PI+.05993),c.body??[0,1,2,3,0][c.i%5],true,lit,c.brake||c.v<.1);
  if(live7&&coach11.unit){
   const b=coach11.unit,a=b.angle;
   patch11(b.x,b.y,a,5.61,1.928,.51,.32);
   patch11(b.x,b.y,a,4.16,1.286,.69,.624);
   for(let l of [-2.275,1.98])for(let t of [-1,1]){
    const [x,y]=coachWindow11(b,l,t,.0);patch11(x,y,a,.589,.331,.79,.164)
   }
   if(lit)for(let e of [-1,1]){
    const [x,y]=coachWindow11(b,4.129,.821*e,0);patch11(x,y,a+.035*e,17.5,3.7,0,.08,.53,.563,.61,1)
   }
  }
  if(drive11.active)carPatch11(drive11.x,drive11.y,drive11.angle,drive11.body,true,lit,drive11.brake);
  for(let [x,y,a]of DISTRICT11.cycles||[])patch11(x,y,a,1.09,.39,.462,.12);
  for(const [x,y,a]of courtyardVehicles11[+fused]){
   patch11(x,y,a,1.28,.638,.522,.14);
   for(const u of [-.697,.748])patch11(x+u*Math.cos(a),y+u*Math.sin(a),a,.29,.171,.872,.27)
  }
  for(const f of shadeDoves15)patch11(f.x,f.y,f.a,.183,.096,.671,.19);
  if(live7)for(let p of people7)footPatch11(p.x,p.y,p.angle,p.s);
  if(free7()&&!drive11.active&&rig11.frame){
   let f=rig11.frame;
   if(ride10.bike)patch11(f.x,f.y,f.face,1.27,.376,.514,.12);
   else footPatch11(f.x,f.y,f.face,ride10.phase*.22,rig11.air);
  }
  if(lit)for(let [x,y,z,r,g,b,d]of DISTRICT11.lights)patch11(x,y,0,d,d,0,.015,.818*r,.818*g,.818*b);
  for(let [x,y,angle,w,h,amp]of DISTRICT11.beds)patch11(x,y,angle,w,h,amp,.171);
  for(let bank of [DISTRICT11.solids,DISTRICT11.epochs[+fused].solids])for(let ring of bank){
   if(ring.length!==4)continue;
   const x=(ring[0][0]+ring[2][0])*.5,y=(ring[0][1]+ring[2][1])*.5;
   if(Math.abs(x-cx)>78||Math.abs(y-cy)>78)continue;
   let [u,v]=minus11xy(ring[1],ring[0]),[dx,dy]=minus11xy(ring[2],ring[1]);
   patch11(x,y,Math.atan2(v,u),Math.hypot(u,v)*.5+.361,Math.hypot(dx,dy)*.5+.31,.423,.46)
  }
  const sign=-336;
  patch11(sign,-508.67,.0143,31.4,3.466,.543,.507);
  for(let x of [-8.77,-6.06,5.76,9.49])patch11(sign+x,-505.6,.021,1.66,1.44,.27,.08);
  patch11(-306.231,-498.28,1.588,10.725,2.59,.454,.426);
  patch11(-301.6,-473.899,-.039,28.132,2.31,.461,.511);
  patch11(-414.14,-499.122,-.019,17.91,3.004,.527,.52);
  patch11(-254,-606.173,.006,24.7,4.78,.43,.45);
  patch11(134.35,-1019.047,1.571,21,3.85,.456,.51)
 }
 if($('trees').checked){
  const ix=Math.floor(cx/48),iy=Math.floor(cy/48);
  for(let i=ix-2;i<=ix+2;i++)for(let j=iy-2;j<=iy+2;j++){
   const a=treeCells11.get(4096*i+j)?.[2];if(!a)continue;
   for(let k=0;k<a.length;k+=4){
    let h=a[k+3];if(h<.19)continue;
    const rad=Math.min(3.851,.361*h+.233);
    patch11(a[k],a[k+1],0,rad,rad,h>7.5?.488:h>1.85?.395:.38,.073);
    if(h>3)patch11(a[k],a[k+1],0,.52,.52,.591,.0)
   }
  }
 }
}
function footPatch11(x,y,a,s,h=0){
 const pressure=clamp(1.-h*1.2,.22,1);
 patch11(x,y,a,.711,.501,.508*pressure,.027);
 for(let d of [-1,1]){
  let dx=.201*d*Math.sin(s*4.68),dy=.094*d;
  patch11(x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a),a,.253,.173,.63*pressure,.09)
 }
}
const maskGL11=G.createTexture();
G.activeTexture(G.TEXTURE6);G.bindTexture(tex,maskGL11);G.texImage2D(tex,0,G.RGBA8,1024,1024,0,G.RGBA,G.UNSIGNED_BYTE,null);
G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
G.uniform1i(G.getUniformLocation(P,'contact11'),6);
const anchor11=G.getUniformLocation(P,'contactOrigin11');
G.activeTexture(G.TEXTURE0);
const maskFbo11=G.createFramebuffer();G.bindFramebuffer(fbo,maskFbo11);G.framebufferTexture2D(fbo,G.COLOR_ATTACHMENT0,tex,maskGL11,0);G.bindFramebuffer(fbo,null);
const maskPipe11=G.createProgram();
for(let [stage,src]of [
 [G.VERTEX_SHADER,`#version 300 es
 layout(location=0)in vec4 dims;layout(location=1)in vec4 axis;layout(location=2)in vec4 energy;
 out vec4 uv;out vec4 rgb;
 void main(){
  vec2 p=vec2((gl_VertexID&1)==0?-1.:1.,gl_VertexID<2?-1.:1.);
  vec2 q=vec2(axis.w>.5?.5+.5*p.x:p.x,p.y);
  gl_Position=vec4((dims.xy+mat2(axis.xy,vec2(-axis.y,axis.x))*(q*dims.zw))/64.,0.,1.);
  uv=vec4(q,axis.zw);rgb=energy;
 }`],
 [G.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec4 uv;in vec4 rgb;out vec4 color;
 void main(){
   vec2 q=abs(uv.xy);
   float d=mix(length(q),max(q.x,q.y),uv.z*.917);
   float alpha=1.-smoothstep(uv.z*.621,1.,d);
   if(uv.w>.5){
    float h=q.y/(.157+.883*q.x);
    alpha=(1.-smoothstep(.14,1.,h))*smoothstep(.005,.136,q.x)*(1.-smoothstep(.11,1.,q.x));
   }
   color=rgb*alpha;
 }`]]){
 const sh=G.createShader(stage);G.shaderSource(sh,src);G.compileShader(sh);
 if(!G.getShaderParameter(sh,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(sh));
 G.attachShader(maskPipe11,sh)
}
G.linkProgram(maskPipe11);if(!G.getProgramParameter(maskPipe11,G.LINK_STATUS))throw Error(G.getProgramInfoLog(maskPipe11));
const maskVAO11=G.createVertexArray(),maskBuffer11=G.createBuffer();
G.bindVertexArray(maskVAO11);G.bindBuffer(G.ARRAY_BUFFER,maskBuffer11);G.bufferData(G.ARRAY_BUFFER,sheet11.points.byteLength,G.DYNAMIC_DRAW);
for(let i=0;i<3;i++){
 G.enableVertexAttribArray(i);G.vertexAttribPointer(i,4,G.FLOAT,false,48,i*16);G.vertexAttribDivisor(i,1)
}
G.bindVertexArray(null);
function maskPassGL11(){
 if(!walking||rail8())return;
 G.useProgram(maskPipe11);G.bindFramebuffer(fbo,maskFbo11);
 G.viewport(0,0,1024,1024);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);
 G.disable(G.DEPTH_TEST);G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE);
 G.bindVertexArray(maskVAO11);G.bindBuffer(G.ARRAY_BUFFER,maskBuffer11);
 if(sheet11.n){
  G.bufferSubData(G.ARRAY_BUFFER,0,sheet11.points,0,sheet11.n*12);
  G.drawArraysInstanced(G.TRIANGLE_STRIP,0,4,sheet11.n)
 }
 G.bindVertexArray(null);G.bindFramebuffer(fbo,null);G.disable(G.BLEND);G.enable(G.DEPTH_TEST);
 G.useProgram(P);G.uniform2f(anchor11,sheet11.x,sheet11.y)
}
