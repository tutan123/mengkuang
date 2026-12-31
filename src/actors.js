const actors7=G.createVertexArray(),stream7=G.createBuffer(),arr7=new Float32Array(5*235000);
G.bindVertexArray(actors7);G.bindBuffer(G.ARRAY_BUFFER,stream7);G.bufferData(G.ARRAY_BUFFER,arr7.byteLength,G.DYNAMIC_DRAW);
G.vertexAttribPointer(0,3,G.FLOAT,false,20,0);G.enableVertexAttribArray(0);
G.vertexAttribPointer(1,2,G.FLOAT,false,20,12);G.enableVertexAttribArray(1);G.bindVertexArray(null);
function actorsDraw7(native=false){
 if(span>=218||!free7()&&Math.min(Math.hypot(cx+336,cy+487),Math.hypot(cx-130,cy+1018))>145)return;
 let n=0,ox=0,oy=0,oz=0,c=1,s=0,h=1;
 function point(a,b,z,k,lit=0){
  arr7[n++]=ox+h*(a*c-b*s);arr7[n++]=oy+h*(a*s+b*c);arr7[n++]=oz+h*z;arr7[n++]=k;arr7[n++]=lit
 }
 function ring(x,y,z,rx,ry,top,u,v,k,m=8,dx=0,dy=0,lit=0){
  for(let j=0;j<m;j++){
   let a=j*2*PI/m,b=(j+1)*2*PI/m,r=Math.cos(a),q=Math.sin(a),t=Math.cos(b),p=Math.sin(b);
   point(x+rx*r,y+ry*q,z,k,lit);point(x+rx*t,y+ry*p,z,k,lit);point(x+dx+u*t,y+dy+v*p,top,k,lit);
   point(x+dx+u*t,y+dy+v*p,top,k,lit);point(x+dx+u*r,y+dy+v*q,top,k,lit);point(x+rx*r,y+ry*q,z,k,lit)
  }
 }
 const shadows=(w,d)=>ring(0,0,.016,w,d,.018,.001,.001,0x49473e,14);
 if($('showR').checked&&Math.hypot(cx+336,cy+487)<140){
  for(let dir of [-1,1]){
   ox=cross7+dir*2.1;oy=center7(ox)+dir*5.08;oz=surface7(ox,oy)[0];
   ring(0,0,0,.067,.067,3.9,.05,.05,0x4e544f);
   ring(0,0,3.05,.219,.171,3.95,.219,.171,0x202522,6);
   for(let k=0;k<3;k++){
    let lit=Math.min(signal7(),2)===k;
    ring(-dir*.186,0,3.08+.29*k,.084,.116,3.292+.29*k,.084,.116,lit?[0x29ce8e,0xffb330,0xff392a][k]:0x2f312b,9,0,0,+lit);
   }
   ring(0,0,2.06,.107,.114,2.34,.107,.114,signal7()===3?0x36cfaa:0xd84128,8,0,0,.86);
  }
 }
 // Roadside cycle racks use the same instance batches as the courtyards.
 if(kick11.state)n=ballDraw11(arr7,n);
 if(hoops11.phase)n=hoopDraw11(arr7,n);
 if(!n)return;
 if(native)return arr7.subarray(0,n);G.uniform1i(loc.part,12);G.bindVertexArray(actors7);G.bindBuffer(G.ARRAY_BUFFER,stream7);
 G.bufferSubData(G.ARRAY_BUFFER,0,arr7,0,n);G.drawArrays(G.TRIANGLES,0,n/5)
}
// Truncate an icosahedron into its twelve pentagons and twenty hexagons.
// Each panel is curved independently with a dark stitched recess.
function panels11(){
 const p=[],g=(1+Math.sqrt(5))*.5,out=[];
 for(let x of [-1,1])for(let y of [-g,g])p.push([x,y,0],[y,0,x],[0,x,y]);
 const adj=p.map(a=>p.filter(b=>Math.abs(Math.hypot(...minus11(a,b))-2)<1e-4));
 const cut=(a,b)=>unit11(plus11(times11(a,2),b));
 function patch(points,c){
  let center=unit11(points.reduce(plus11,[0,0,0]));
  if(dot11(cross11(minus11(points[0],center),minus11(points[1],center)),center)<0)points.reverse();
  for(let j=0;j<points.length;j++){
   const a=points[j],b=points[(j+1)%points.length];
   const edge=v=>times11(v,.977);
   const inner=v=>unit11(plus11(v,times11(center,.053)));
   const U=edge(a),V=edge(b),u=inner(a),v=inner(b);
   const mid=q=>unit11(plus11(q,center)),i=mid(a),l=mid(b);
   out.push([center,i,l,c],[i,u,v,c],[i,v,l,c],[u,U,V,0x303435],[u,V,v,0x555856])
  }
 }
 for(let i=0;i<p.length;i++){
  const a=p[i],n=adj[i],F=unit11(cross11(a,Z11)),S=unit11(cross11(a,F));
  const angle=q=>Math.atan2(dot11(q,S),dot11(q,F));
  n.sort((u,v)=>angle(u)-angle(v));
  patch(n.map(t=>cut(a,t)),0x24303d);
  for(let j=0;j<5;j++){
   const b=n[j],c=n[(j+1)%5];
   if(p.indexOf(b)<i||p.indexOf(c)<i)continue;
   patch([cut(a,b),cut(b,a),cut(b,c),cut(c,b),cut(c,a),cut(a,c)],0xf2eee0)
  }
 }
 return out
}
function ballDraw11(buf,n){
 const k=kick11,[a,b,c]=k.ball,[x,y]=pitchPoint11(a,b,k.axis);
 const m=k.mesh??=panels11();if(n+m.length*15>buf.length)return n;
 const R=compose11(yaw11(k.axis+k.yaw),compose11(pitch11(.272+k.spin),roll11(.232)));
 for(let f of m)for(let j=0;j<3;j++){
  const v=rotate11(R,f[j]);
  buf[n++]=x+.11*v[0];buf[n++]=y+.11*v[1];buf[n++]=22.976+c+.11*v[2];
  buf[n++]=f[3];buf[n++]=0
 }
 return n
}
function playerKeeper11(actor){
 const k=kick11,[x,y]=pitchPoint11(50.17,k.guard,k.axis);
 const {put,limb}=actor(x,y,22.977+k.dive*.289,k.axis+PI,1.021,8,0);
 const z=.782+.022*Math.sin(k.touch*6.73)+k.dive*.098;
 const hip=[0,0,z],axis=compose11(roll11(k.lean*.605),pitch11(.254)),torso=a=>plus11(hip,rotate11(axis,a));
 put('keeperTop',hip,axis);put('mh15_keeper',torso([.031,0,.596]),pitch11(-.074));
 for(let e of [-1,1]){
   const pelvis=plus11(hip,[0,.095*e,0]),h=[-.071,.323*e+k.lean*.27,.083+.181*k.dive];
   const knee=joint11(pelvis,h,.433,.432,[1,e*.39,.0]);
   limb('shorts',pelvis,knee,.432);limb('runCalf',knee,h,.417);put('boots',h,yaw11(e*.19));
   const a=torso([.016,.187*e,.481]),hand=torso([.231,.663*e,-.047+.17*k.dive+.37]);
   const elbow=joint11(a,hand,.312,.267,[-1,.43*e,-.61]);
   limb('runSleeve',a,elbow,.302);limb('bareArm',elbow,hand,.263);put('keeperHand',hand,compose11(roll11(1.24*e),pitch11(-.23)))
 }
}
function penaltyShade11(){
 const k=kick11,[a,b,h]=k.ball;
 const [x,y]=pitchPoint11(a,b,k.axis),[u,v]=pitchPoint11(50.17,k.guard,k.axis);
 patch11(x,y,k.axis,.21+h*.135,.195+h*.126,.753/(1+2*h),.021);
 patch11(u,v,k.axis,.617,.773,.524-.289*k.dive,.109)
}

// A grooved, rotating ball. Two meridians and two curved seams cut into
// the pebbled orange shell, drawn using the shared live-actor stream.
function hoopShell11(){
 const m=[],A=44,B=24;
 function p(i,j){
  const a=2*PI*i/A,b=PI*(j/B-.5);
  return [Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]
 }
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){
  const a=p(i,j),b=p(i+1,j),c=p(i+1,j+1),d=p(i,j+1);
  let col=[0xc3531d,0xcc5923,0xc75622,0xbf501b][(i*11+j*31+Math.floor(i*j/12))%4];
  if(j)m.push([a,b,c,col]);if(j+1<B)m.push([a,c,d,col])
 }
 function seam(f){
  const t=64;
  function edge(i,q){
   let u=i/t*PI*2,v=f(u),axis=unit11(cross11(v,minus11(f(u+.02),f(u-.02))));
   return times11(unit11(plus11(v,times11(axis,q*.025))),1.009)
  }
  for(let i=0;i<t;i++){
   let a=edge(i,-1),b=edge(i,1),c=edge(i+1,1),d=edge(i+1,-1);
   m.push([a,b,c,0x392523],[a,c,d,0x211d1a])
  }
 }
 seam(t=>[Math.cos(t),Math.sin(t),0]);seam(t=>[0,Math.cos(t),Math.sin(t)]);
 for(let s of [-1,1])seam(t=>unit11([Math.cos(t),s*(.344+.74*Math.sin(t)**2),Math.sin(t)]));
 return m
}
function hoopDraw11(a,n){
 const o=hoops11;if(o.out||o.phase==='done')return n;
 const m=o.mesh??=hoopShell11();if(n+m.length*15>a.length)return n;
 const rot=compose11(yaw11(o.theta+.182),compose11(pitch11(-o.angle),roll11(.367)));
 for(const f of m)for(let i=0;i<3;i++){
  const v=rotate11(rot,f[i]);
  for(let j=0;j<3;j++)a[n++]=o.pos[j]+.12*v[j];
  a[n++]=f[3];a[n++]=0
 }
 return n
}
function hoopShade11(){
 const o=hoops11;if(o.out||o.phase==='done')return;
 const [x,y,z]=o.pos,h=Math.max(.11,z-DISTRICT11.basket.z);
 patch11(x,y,o.theta,.202+h*.177,.194+h*.154,.756/(1+h*1.774),.045)
}
