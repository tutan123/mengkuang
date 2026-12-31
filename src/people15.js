// One palette per pedestrian. Bone rows are three affine vec4s in the native
// Manhattan bind frame. They are shared by forward, shadow and rear-view passes.
const crowdLimit15=256,poseRows15=new Float32Array(crowdLimit15*256);
let poseCount15=0;
const jointsGL15=G.createTexture();
G.activeTexture(G.TEXTURE11);
G.bindTexture(G.TEXTURE_2D,jointsGL15);
G.texStorage2D(G.TEXTURE_2D,1,G.RGBA32F,64,crowdLimit15);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.NEAREST);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.NEAREST);
G.uniform1i(G.getUniformLocation(P,'joints15'),11);
G.activeTexture(G.TEXTURE12);
G.bindTexture(G.TEXTURE_2D,G.createTexture());
G.texImage2D(G.TEXTURE_2D,0,G.RGBA8,G.RGBA,G.UNSIGNED_BYTE,MHStreet15.image);
G.generateMipmap(G.TEXTURE_2D);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR);
G.uniform1i(G.getUniformLocation(P,'faces15'),12);
G.activeTexture(G.TEXTURE0);
function uploadWalk15(){
 if(!poseCount15)return;
 G.activeTexture(G.TEXTURE11);
 G.bindTexture(G.TEXTURE_2D,jointsGL15);
 G.texSubImage2D(G.TEXTURE_2D,0,0,0,64,poseCount15,G.RGBA,G.FLOAT,poseRows15,0);
 G.activeTexture(G.TEXTURE0)
}
const types15=[2,1,0,5,8,3,4,2,5,4,1,0,3,8,2,1,0,5,4,3,8,1,2,0];
function jointRow15(type,style,phase,idle,weight,seat,wet){
 const m=MHStreet15.motion[type],row=poseCount15++,base=row*256;
 const [a,n]=m.start[seat?'sit':wet?'wet':'walk'];
 const [b,d]=m.start[wet?'wait':'idle'];
 const t=(seat?idle*.129:phase/(PI*2)),at=(t-Math.floor(t))*n;
 const u=(.144*idle+style*.139),bt=(u-Math.floor(u))*d;
 const i=(a+Math.floor(at))*208,j=(a+(Math.floor(at)+1)%n)*208;
 const k=(b+Math.floor(bt))*208,l=(b+(Math.floor(bt)+1)%d)*208;
 const f=at%1,g=bt%1,h=seat?1:clamp(weight,0,1);
 const P=m.poses,out=poseRows15;
 for(let r=0;r<204;r++){
  const walk=P[i+r]+(P[j+r]-P[i+r])*f;
  const still=P[k+r]+(P[l+r]-P[k+r])*g;
  out[base+r]=(still+(walk-still)*h)*.0001
 }
 // Hide hand luggage only when the other hand is holding a rain canopy.
 // The wrap coat and skirt use the same slot for a moving lap panel.
 if(wet&&(type===1||type===4||type===8)){
  const c=base+(type===4?9:16)*12;
  out.fill(0,c,c+12);out[c+7]=.96;
 }
 const variant=(Math.imul(style+31,2654435761)>>>8)%12;
 const dye=variant*36;
 for(let j=0;j<12;j++){
  const u=base+204+4*j;
  for(let v=0;v<3;v++)out[u+v]=m.colors[dye+3*j+v]*.001
 }
 for(let j=0;j<3;j++){
  const q=204+(j+2)%3;
  out[base+252+j]=((P[i+q]+(P[208*(a+(Math.floor(at)+1)%n)+q]-P[i+q])*f)*h+(P[k+q]+(P[l+q]-P[k+q])*g)*(1-h))*.0001;
 }
 // The last swatch stores the neutral, per-portrait skin tone. Reconstruct
 // the umbrella anchor from the three sampled end controls before reusing it.
 return row
}
function walker15(ob,phase,walk,style,player){
 if(poseCount15>=crowdLimit15)return;
 const serial=player?27:Math.abs(ob.person15??style)|0;
 const type=player?2:ob.jog?6+(serial&1):ob.driver?4:types15[(serial+(ob.seat?4:0))%types15.length];
 const d=Math.hypot(cx-ob.x,cy-ob.y,cz-ob.z-1);
 const lod=d<[4.8,7.6,10.5][quality7]?0:d<[13,21,32][quality7]?1:2;
 const wet=!!(!ob.booth&&!ob.jog&&!ob.seat&&climate10.rain>.17&&serial%7!==0);
 const row=jointRow15(type,serial,phase,ob.idle,walk,ob.seat,wet);
 const a=ob.face,s=Math.sin(a),c=Math.cos(a),w=ob.scale*(player?1:.933+.0159*((serial*7)%10));
 const h=ob.scale*(type%2?.948:1.012);
 // Rig faces +Z and is Y-up. Build the axis permutation into each transform.
 const grade=ob.slope||0,alt=ob.z+(ob.seat?.015:0);
 if(ob.seat){
  // Feet meet the slope in front of the seat, independently of the level rails.
  for(const j of [5,12]){
   const b=row*256+12*j,lat=j===5?-.103:.103;
   const z=surface7(ob.x+.417*c-s*lat,ob.y+.417*s+c*lat)[0];
   const dy=clamp((z-alt)/h,-.137,.115);
   poseRows15[b+7]+=dy;poseRows15[b-5]+=.382*dy
  }
 }
 queue11[bodyMap11.get('mh15_'+type+'_'+lod)].push(ob.x,ob.y,alt,style,-s*w,c*w,0,0,-grade*c*h,-grade*s*h,h,0,c*h,s*h,grade*h,row+2);
 if(wet){
  const q=256*row+252,F=poseRows15[q]*h,L=poseRows15[q+1]*w,U=poseRows15[q+2]*h;
  queue11[bodyMap11.get('mh15_rain')].push(ob.x+c*F-s*L,ob.y+s*F+c*L,alt+U,1+serial%13,c*h,s*h,0,0,-s*h,c*h,0,0,0,0,h,1)
 }
 const neutral=MHStreet15.motion[type].neutral;
 for(let i=0;i<3;i++)poseRows15[256*row+252+i]=neutral[i]/255;
}

// Local paving only. Motion and lofted rock dove from Manhattan city/birds.js
// (Blendi, MIT). The flock has no persistent navigation blockers.
const flock15=[],shadeDoves15=[];
function populateDoves15(){
for(const [x,y,n] of [[-317.57,-493.62,3],[-355.08,-493.16,3],[-119.37,-492.41,2],
 [735.17,-899.21,4],[-122.37,-566.13,3],[-314.91,-591.09,2],[200.4,-900.15,2]]){
 for(let j=0;j<n;j++){
  const a=j*2.43+.57,u=x+.69*(j-(n-1)*.5),v=y+.28*Math.cos(a);
  if(!blocked7(u,v,.22))flock15.push({u,v,x:u,y:v,a,t:-9,step:j,phase:a+.031*x})
 }
}
}
function birds15(){
 if(!flock15.length)populateDoves15();
 if(!live7||!walking||climate10.rain>.35||itsSun11().Z<.049||rail8())return;
 const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const out=poseRows15;
 for(const f of flock15){
  if((f.u-cx)**2+(f.v-cy)**2>[9,16,22][quality7]**2||poseCount15>=crowdLimit15)continue;
  const t=sec7+f.phase,dt=clamp(sec7-f.t,0,.116);
  if(dt>0||f.t<0){
   f.t=sec7;
   const j=t*.171,k=Math.floor(j),a=k*1.69+f.phase+1.69*sm((j-k)*2.32);
   let x=f.u+.283*Math.sin(a),y=f.v+.246*Math.cos(a);
   const dodge=(X,Y,r)=>{
    const dx=f.x-X,dy=f.y-Y,d=Math.hypot(dx,dy);
    if(d>=r||d<.001)return;
    const shift=sm((r-d)/(r*.81))*(r<1?.31:1.107)/d;
    x+=dx*shift;y+=dy*shift
   };
   if(Math.abs(cz-surface7(f.x,f.y)[0])<3.1)dodge(cx,cy,ride10.bike?2.29:1.62);
   for(const o of people7)if(Math.abs(o.x-f.x)<1.5)dodge(o.x,o.y,1.18);
   for(const o of flock15)if(o!==f)dodge(o.x,o.y,.48);
   const dx=x-f.x,dy=y-f.y,d=Math.hypot(dx,dy),step=Math.min(d,d*dt*6.9,dt*1.77);
   const theta=Math.atan2(dy,dx)-f.a;
   f.walk=sm(d/.093);
   if(step>.0001){
    const X=f.x+dx*step/d,Y=f.y+dy*step/d;
    if(!blocked7(X,Y,.113)&&Math.abs(surface7(f.x,f.y)[0]-surface7(X,Y)[0])<.091){
     f.a+=Math.atan2(Math.sin(theta),Math.cos(theta))*Math.min(1,dt*13);
     f.x=X;f.y=Y;f.step+=step*36
    }else f.walk=0
   }
   f.nib=(sm(1-Math.abs(j-k-.647)/.075)+sm(1-Math.abs(j-k-.83)/.07))*(1-f.walk)
  }
  const row=poseCount15++,b=row*256,s=Math.sin(f.a),c=Math.cos(f.a),z=surface7(f.x,f.y)[0]+.002;
  const walk=f.walk||0,nib=f.nib||0,bob=Math.sin(f.step)*walk,lift=Math.cos(f.step);
  const h=.096+.007*Math.abs(lift)*walk,p=.5*nib,cp=Math.cos(p),sp=Math.sin(p);
  const u=.42*Math.sin(2.77*t)*(1-nib),v=nib*1.437-.12,C=Math.cos(u),S=Math.sin(u),A=Math.cos(v),B=Math.sin(v);
  const forward=.056+.01*bob;
  out.set([1,0,0,0,0,cp,-sp,h,0,sp,cp,0,
   C,S*B,S*A,0, sp*S,cp*A-sp*C*B,-cp*B-sp*C*A,h+.038*cp-forward*sp,
   -cp*S,sp*A+cp*C*B,-sp*B+cp*C*A,.038*sp+forward*cp],b);
  for(let j=0;j<2;j++){
   const t=j?1:-1,X=.017*t,Z=.042*t*bob;
   const H=surface7(f.x+Z*c-X*s,f.y+Z*s+X*c)[0]+.002-z;
   out.set([1,0,0,X,0,1,0,H+.027*walk*Math.max(0,t*lift),0,0,1,Z],b+24+j*12)
  }
  out.fill(1+.127*Math.sin(f.phase),b+204,b+207);
  queue11[bodyMap11.get('mh15_dove')].push(f.x,f.y,z,0,-s,c,0,0,0,0,1,0,c,s,0,row+2);
  shadeDoves15.push(f)
 }
}

// The sports rig already solves ball release, dives, steering and the pedal
// chain. Attach the fitted head at its live neck pivot without re-solving it.
function portrait15(name){
 const template=name==='mh15_keeper'?6:2;
 const row=poseCount15++,b=row*256,out=poseRows15;
 out.set([1,0,0,0, 0,1,0,0, 0,0,1,0],b);
 out.fill(1,b+204,b+252);out.set([.52,.514,.53],b+208);
 const neutral=MHStreet15.motion[template].neutral;
 for(let i=0;i<3;i++)out[b+252+i]=neutral[i]/255;
 return row+2
}
