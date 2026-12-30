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
 if(!walking&&live7&&$('showB').checked)for(let o of people7){
  let d=Math.hypot(o.x-cx,o.y-cy);if(d>[38,60,95][quality7])continue;
  let i=o.i;ox=o.x;oy=o.y;oz=surface7(ox,oy)[0]+.011;c=Math.cos(o.angle);s=Math.sin(o.angle);h=.912+.031*(i%5);
  let coat=[0x3e586d,0x8f4036,0xd4bf96,0x343c3e,0x485854,0xd1d8d1,0x785233][i%7],pants=[0x283238,0x35465c,0x4e4539][i%3],skin=[0xc69979,0xbf9270,0xd8a381][i%3],hair=0x292624;
  shadows(.28,.182);
  const swing=Math.sin(o.s*4.76),bounce=.025*Math.abs(swing);
  ring(0,0,.765+bounce,.129,.165,1.14+bounce,.117,.175,coat,11,.016);
  ring(.016,0,1.14+bounce,.117,.175,1.398+bounce,.122,.202,coat,11,.021);
  ring(.037,0,1.398+bounce,.122,.202,1.456+bounce,.085,.082,coat,11);
  ring(.037,0,1.45+bounce,.061,.065,1.521+bounce,.058,.062,skin);
  const rf=d<12?20:10;
  ring(.064,0,1.476+bounce,.045,.051,1.51+bounce,.088,.071,skin,rf,.014);
  ring(.078,0,1.51+bounce,.088,.071,1.564+bounce,.096,.087,skin,rf,-.009);
  ring(.069,0,1.564+bounce,.096,.087,1.63+bounce,.103,.086,skin,rf,-.006);
  ring(.063,0,1.63+bounce,.103,.086,1.674+bounce,.087,.082,skin,rf,-.009);
  ring(.046,0,1.642+bounce,.124,.098,1.688+bounce,.108,.093,hair,rf,-.006);
  ring(.04,0,1.688+bounce,.108,.093,1.724+bounce,.068,.062,hair,rf,-.006);
  ring(.034,0,1.724+bounce,.068,.062,1.738+bounce,.001,.001,hair,rf);
  ring(-.011,0,1.516+bounce,.041,.064,1.666+bounce,.067,.096,hair,rf,-.002);
  if(i%3===1)ring(-.034,0,1.39+bounce,.065,.101,1.633+bounce,.061,.102,hair,rf);
  if(i%4===3) {
   ring(.063,0,1.636+bounce,.125,.098,1.697+bounce,.111,.09,0x384152,rf);
   ring(.132,0,1.647+bounce,.114,.101,1.659+bounce,.107,.095,0x384152,rf);
   ring(.132,0,1.659+bounce,.108,.096,1.66+bounce,.001,.001,0x384152,rf);
  }
  if(d<18){
   for(let e of [-1,1]){
    ring(.054,e*.082,1.538+bounce,.012,.009,1.593+bounce,.018,.017,skin,9);
    ring(.154,e*.036,1.588+bounce,.009,.014,1.597+bounce,.009,.015,0x4b3931,9);
    ring(.153,e*.037,1.606+bounce,.012,.019,1.611+bounce,.01,.018,0x513628,9);
    ring(.139,e*.073,1.206+bounce,.012,.041,1.264+bounce,.012,.043,coat,7);
    ring(.042,e*.074,1.415+bounce,.08,.029,1.458+bounce,.055,.027,coat,8,-.017);
    ring(.008,e*.125,.808+bounce,.088,.047,.967+bounce,.064,.046,coat,7);
    if(i%3===2)ring(.126,e*.126,1.007+bounce,.015,.026,1.414+bounce,.019,.029,0x4d4036,6,-.061);
   }
   ring(.163,0,1.548+bounce,.017,.016,1.591+bounce,.009,.009,skin,9,.001);
   ring(.161,0,1.526+bounce,.006,.022,1.531+bounce,.006,.023,0x995f53,9);
   for(let j=0;j<6;j++)ring(.15,0,.946+.076*j+bounce,.006,.008,.955+.076*j+bounce,.007,.008,0x877d67,6);
   ring(0,0,.812+bounce,.14,.173,.841+bounce,.139,.171,0x393636,11);
  }
  if(i%3===2)ring(-.137,0,.968+bounce,.079,.162,1.34+bounce,.081,.13,0x53483b);
  for(let e of [-1,1]){
   let a=e*swing*.257,b=Math.max(0,-e*Math.cos(o.s*4.76))*.092;
   ring(a+.062,e*.104,b,.125,.058,.084+b,.102,.058,i%2?0x262b29:0xc7b8a1,7);
   ring(a,e*.104,.067+b,.052,.059,.438+b,.075,.074,pants,8,-a*.45+.062);
   ring(a*.55+.062,e*.104,.438+b,.075,.074,.81+bounce,.11,.083,pants,8,-a*.55-.062);
   ring(.019,e*.191,1.41+bounce,.041,.039,1.356+bounce,.081,.076,coat,10,-.019);
   ring(0,e*.191,1.356+bounce,.081,.076,1.1+bounce,.065,.052,coat,10,-a*.49,e*.01);
   ring(a+.062,e*.104,b,.13,.064,.022+b,.13,.064,0x383537,9);
   ring(-a*.49,e*.201,1.1+bounce,.065,.052,.878+bounce,.044,.043,i%2?coat:skin,7,-a*.42+.055);
   ring(-a*.91+.055,e*.201,.878+bounce,.039,.042,.777+bounce,.028,.029,skin);
  }
 }
 // Bicycle in world metres, projected with the same depth buffer and lighting as the street.
function bikeMesh10(ride){
 let dark=0x283235,chrome=0xa6afab,paint=0x1b615b,leather=0x623c2a,tire=0x202326;
 const a=ride?ride10.steer*-.22:0;
 function tube(A,B,r,k,m=8,r2=r){
   let [x,y,z]=A,u=B[0]-x,v=B[1]-y,w=B[2]-z,L=Math.hypot(u,v,w)||1,D=Math.hypot(u,v),i=D?v/D:1,j=D?-u/D:0;
   const e=-j*w/L,f=i*w/L,g=(u*j-v*i)/L;
   function vert(t,b){let r0=b?r2:r,C=Math.cos(t)*r0,S=Math.sin(t)*r0;
    point(x+b*u+i*C+e*S,y+b*v+j*C+f*S,z+b*w+g*S,k)}
   for(let l=0;l<m;l++){let t=l*2*PI/m,t2=t+2*PI/m;vert(t,0);vert(t2,0);vert(t2,1);vert(t,0);vert(t2,1);vert(t,1)}
 }
 function turn(x,y,z){return [.72+(x-.72)*Math.cos(a)-y*Math.sin(a),(x-.72)*Math.sin(a)+y*Math.cos(a),z]}
 function rim(x,y,z,r,k,width,m=32){
  let t0=[x+r,y,z];for(let i=1;i<=m;i++){let b=i*2*PI/m,t1=[x+r*Math.cos(b),y,z+r*Math.sin(b)];tube(t0,t1,width,k,5);t0=t1}
 }
 for(const x of ride?[.84]:[-.29,.84]){
  rim(x,0,.346,.321,tire,.026);rim(x,0,.346,.29,chrome,.009);
  for(let i=0;i<16;i++){let t=i*PI/8+(ride?ride10.odometer/.346:0);tube([x,.028*(i%2?1:-1),.346],[x+.289*Math.cos(t),0,.346+.289*Math.sin(t)],.002,chrome,3)}
 }
 for(let side of [-1,1]){
  tube([.84,side*.055,.346],[.70,side*.038,.811],.018,paint);
  if(!ride){tube([-.29,side*.057,.346],[.18,0,.28],.014,paint);tube([-.29,side*.057,.346],[.084,0,.799],.012,paint)}
  let p=turn(.71,.24*side,1.061),q=turn(.67,.363*side,1.074);
  tube([.73,0,1.035],p,.014,chrome,12);tube(p,q,.023,leather,14);
  for(let i=0;i<9;i++)tube(turn(.71-i*.004,.244*side+.012*i*side,1.061+.0013*i),turn(.71-i*.004,.249*side+.012*i*side,1.061+.0013*i),.024,0x89583e,10);
  tube(q,turn(.663,.369*side,1.075),.024,dark,12,.001);
  tube(p,turn(.785,.24*side,1.047),.012,dark);
  tube(turn(.785,.24*side,1.047),turn(.75,.348*side,1.044),.008,chrome);
  let prev=p;for(let j=1;j<=14;j++){let t=j/14,q1=turn(.71+.21*Math.sin(t*PI),side*(.24-.21*t),1.061-.39*t);tube(prev,q1,.003,dark,5);prev=q1}
 }
 tube([.67,0,.72],[.73,0,1.04],.021,chrome,12);
 tube([.73,-.055,1.035],[.73,.055,1.035],.025,dark,16);
 tube([.73,0,1.03],[.73,0,1.058],.018,chrome,10,.001);
 tube([.73,.165,1.04],[.73,.165,1.104],.037,dark,12,.028);
 tube([.73,.165,1.1],[.73,.165,1.118],.033,0xd1af60,12,.002);
 tube([.18,0,.28],[.68,0,.74],.025,paint);
 if(!ride){
  tube([.1,0,.74],[.696,0,.797],.021,paint);tube([.18,0,.28],[.057,0,.914],.019,paint);
  tube([.0,0,.909],[.191,0,.916],.068,leather,10,.024);rim(.18,-.069,.28,.086,dark,.008,15);
  tube([.18,0,.28],[.03,.13,.012],.01,dark);tube([.18,.12,.28],[.18,-.12,.28],.012,chrome)
 }
}
for(const [x,y,ang]of [[-322,-475.93,.21],[-319,-476.12,.09],[-600,-342,1.7],[164,-454,.91]]){
 if(Math.hypot(x-cx,y-cy)>52)continue;
 ox=x;oy=y;oz=surface7(x,y)[0];c=Math.cos(ang);s=Math.sin(ang);h=1;bikeMesh10(false)
}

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
 put('keeperTop',hip,axis);put('face',torso([.031,0,.596]),pitch11(-.074));put('hair',torso([.031,0,.596]),pitch11(-.074));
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
