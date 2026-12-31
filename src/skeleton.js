// Rigid segments share one normal-aware instancing pipeline with the car meshes.
// This is the local X-forward, Y-left, Z-up armature, never a screen-space sprite.
const bodyMap11=new Map(PEOPLE11.units.map((o,i)=>[o.id,i+wheelInfo11.length]));
const windowIndex15=wheelInfo11.map(o=>bodyMap11.get('mh15_glass'+o.body+'_'+Math.min(1,o.level)));
const glassMeshes15=new Set(windowIndex15);
for(let i=0;i<wheelInfo11.length;i++)if(wheelInfo11[i].alias==null)queue11[windowIndex15[i]]=queue11[i];
const X11=[1,0,0],Y11=[0,1,0],Z11=[0,0,1],I11=[X11,Y11,Z11];
const plus11=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const minus11=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const times11=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot11=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross11=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit11=a=>times11(a,1/(Math.hypot(...a)||1));
const yaw11=a=>[[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0],Z11];
const pitch11=a=>[[Math.cos(a),0,-Math.sin(a)],Y11,[Math.sin(a),0,Math.cos(a)]];
const roll11=a=>[X11,[0,Math.cos(a),Math.sin(a)],[0,-Math.sin(a),Math.cos(a)]];
const rotate11=([u,v,w],[x,y,z])=>[u[0]*x+v[0]*y+w[0]*z,u[1]*x+v[1]*y+w[1]*z,u[2]*x+v[2]*y+w[2]*z];
const compose11=(a,b)=>b.map(p=>rotate11(a,p));
function joint11(a,b,l1,l2,pole){
 const d=minus11(b,a),n=unit11(d),len=clamp(Math.hypot(...d),Math.abs(l1-l2)+.003,l1+l2-.001);
 const u=(l1*l1+len*len-l2*l2)/(2*len);
 const v=Math.sqrt(Math.max(.0,l1*l1-u*u));
 const bend=unit11(minus11(pole,times11(n,dot11(pole,n))));
 return plus11(plus11(a,times11(n,u)),times11(bend,v))
}
const cycleStands13=[...(DISTRICT11.cycles||[]),[-322,-475.93,.21],[-319,-476.12,.09],[-600,-342,1.7],[164,-454,.91]];
function skeleton11(){
 function actor(x,y,z,facing,size,style,slope,lean=0){
  const axes=compose11(yaw11(facing),compose11(pitch11(-slope),roll11(lean))).map(t=>times11(t,size));
  const origin=[x,y,z];
  function put(name,p,r=I11,j=0,thumb=0){
   const pos=plus11(origin,rotate11(axes,p)),[a,b,c]=compose11(axes,r);
   const control=name.startsWith('mh15_')?portrait15(name):1;
   queue11[bodyMap11.get(name)].push(...pos,style,...a,j,...b,thumb,...c,control)
  }
  function limb(name,start,end,length){
   const z=unit11(minus11(start,end)),x=unit11(cross11(Y11,z)),y=cross11(z,x);
   put(name,start,[x,y,times11(z,Math.hypot(...minus11(end,start))/length)])
  }
  return {put,limb}
 }
 passTrains11(actor);
 function scooter(put,turnPoint,bar,moving){
  const axle=[.504,0,.982],rot=moving?ride10.odometer:0;
  const lamp=moving?(ride10.brake||keys5.has('s')?2:1):0;
  put('moped',[0,0,0],I11,moving&&!rig11.third?lamp+2:lamp);put('mopedGlass',[0,0,0]);
  put('mopedBack',[-.697,0,.267],pitch11(rot/.267));
  put('mopedFront',turnPoint([.748,0,.286]),compose11(bar,pitch11(rot/.286)));
  put('mopedBar',axle,bar);
  for(const e of [-1,1]){
   const speed=!moving?0:e>0?ride10.v*3.6/100:Math.min(.96,.172+ride10.v*.049+(keys5.has('w')?.117:0));
   put('mopedPointer',[.4571,.098*e,1.1434],compose11(pitch11(-.7),yaw11(2.473-speed*4.946)),moving?1:0)
  }
  if(!moving)put('mopedStand',[0,0,0])
 }
 function digits(put,speed,p,bike=false){
  const patterns=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const size=bike?.0148:.037;
  const num=Math.round(clamp(speed,0,99)).toString().padStart(2,'0');
  for(let j=0;j<2;j++){
   for(let c of patterns[+num[j]]){
    const [a,b,h]=({a:[0,1,1],b:[1,.5,0],c:[1,-.5,0],d:[0,-1,1],e:[-1,-.5,0],f:[-1,.5,0],g:[0,0,1]})[c];
    const u=(.5-j)*1.48*size-a*.522*size,w=b*size;
    const r=(h?1:.164)*size,L=(h?.164:.931)*size;
    const dims=bike?[L,r,.0011]:[.0017,r,L];
    put('segment',plus11(p,bike?[w,u,0]:[0,u,w]),I11.map((q,i)=>times11(q,dims[i])),1)
   }
  }
 }
 function machine(ob,bike,walk,phase,i,player){
  const shooting=player&&!bike&&!!hoops11.phase,taking=shooting||player&&!bike&&!!kick11.state,athlete=!!ob.jog||taking;
  if(!bike&&!taking&&(!player||rig11.third&&!rig11.frame.hidden)){
   walker15(ob,phase,walk,i,player);return
  }
  const a=actor(ob.x,ob.y,ob.z,ob.face,ob.scale,taking?11:i,ob.slope,bike?.092*ob.lean:.0);
  const sports={body:taking?'playerTop':'runTop',upper:'runSleeve',lower:'bareArm',thigh:'shorts',shin:'runCalf',shoe:taking?'boots':'shoe'};
  const name11=s=>athlete?sports[s]||s:s;
  const put=(name,p,m,j)=>a.put(name11(name),p,m,j),limb=(name,x,y,l)=>a.limb(name11(name),x,y,l);
  const inside=player&&(!rig11.third||rig11.frame.hidden);
  const gait=Math.sin(phase)*walk,rate=Math.cos(phase);
  const jog=!!ob.jog,watching=ob.seat,trader=ob.trader,work=trader?Math.pow(.5+.5*Math.sin(ob.idle*1.793+i),2):0,covered=!ob.booth&&!jog&&!player&&!bike&&!watching&&climate10.rain>.17&&i%7!==0;
  const bag=!jog&&!player&&!bike&&!watching&&[1,4,9,13].includes(i);
  const motor=player&&bike&&ride10.motor;
  const pivot=motor?[-.154,0,.877+.0027*Math.sin(ob.idle*4.1)]:watching?[-.027,.007,.552+.003*Math.sin(ob.idle*2.03)]:bike?[-.089,.009*Math.sin(phase),.975+.007*Math.sin(phase*2)]:[.0,.024*gait,.914-Math.abs(gait)*.042+.0026*Math.sin(ob.idle*3.2)];
  if(trader)pivot[2]-=.028+.036*work;
  if(shooting)pivot[2]-=.156*hoops11.bend;
  if(jog)pivot[2]+=.063*walk*Math.abs(gait);
  const turn=bike?-ride10.steer*.258:0;
  const bar=yaw11(turn);
  const fork=motor?[.504,0,.982]:[.554,0,0];
  const turnPoint=p=>plus11(fork,rotate11(bar,minus11(p,fork)));
  const spine=trader?compose11(yaw11(.17*Math.sin(ob.idle*1.4+i)),pitch11(.119+.318*work)):motor?pitch11(.177):compose11(yaw11(bike?.047*Math.sin(phase):.087*gait),pitch11(watching?.213:bike?.428:.043+(jog?.125:.048)*walk));
  const torso=q=>plus11(pivot,rotate11(spine,q));
  const head=torso([.043,0,.59]);
  const gaze=compose11(yaw11(player?.166*rig11.orbit:.219*sinIdle(ob.idle,i)),pitch11(trader?.286+.239*work:watching?.284:bike?.038:-.012));
  if(motor){
   scooter(put,turnPoint,bar,true);

  }else if(bike){
   put('bicycle',[0,0,0]);
   put('fork',fork,bar);
   put('wheelBack',[-.478,0,.346],pitch11(ride10.odometer/.346));
   put('wheelFront',turnPoint([.664,0,.346]),compose11(bar,pitch11(ride10.odometer/.346)));
   put('crank',[.114,0,.284],pitch11(phase));
   if(inside)digits(put,ride10.v*3.6,turnPoint([.622,0,1.132]),true)
  }
  if(!inside){
   put('body',pivot,spine);put('mh15_head',head,gaze);
   if(!taking&&!jog&&!watching&&!motor&&(player||i%3===2))put('sack',pivot,spine);
   if(bike)put('helmet',head,gaze);
  }
  for(let e of [-1,1]){
   let ankle,foot,hand;
   const hip=plus11(pivot,[0,.092*e,0]);
   if(motor){
    const support=e===1?clamp(1-ride10.v/1.24,0,1):0;
    ankle=[.109-.184*support,e*(.189+.128*support),.412-.326*support];foot=pitch11(-.086+.112*support);
    hand=turnPoint([.356,.326*e,1.056]);
    put(e===1?'gripleft':'gripright',hand,bar,3);
    hand=plus11(hand,rotate11(bar,[-.077,0,.012]));
   }else if(bike){
    const pedal=[.114-e*.162*Math.cos(phase),.128*e,.284+e*.162*Math.sin(phase)];
    put('pedal',pedal);
    ankle=plus11(pedal,[-.066,0,.088]);foot=pitch11(.016+.117*e*Math.sin(phase));
    hand=turnPoint([.552,.298*e,1.067]);
    put(e===1?'gripleft':'gripright',hand,bar);
    hand=plus11(hand,rotate11(bar,[-.083,0,.016]));
   }else{
    ankle=[e*gait*.268,e*.105,.082+Math.max(0,e*rate)*.093*walk];
    foot=compose11(yaw11(e*.097),pitch11(Math.max(0,e*rate)*.29*walk-.116*e*gait));
    hand=[-.247*e*gait+.073,e*(.222+.026*walk),.852+.058*Math.abs(gait)+.012*sinIdle(ob.idle,i)];
    if(shooting){
     const h=hoops11,r=h.hold;
     ankle=[-.075*e-.032,e*.158,.085+.038*r];
     hand=[h.pose[0]-.054+.082*r*(1-r),h.pose[1]+.128*e,h.pose[2]-.092-.035*r];
    }else if(player&&kick11.state){
      const u=shootPose11();
      if(e<0){ankle=[.556*u,-.104,.083+.228*Math.abs(u)];foot=pitch11(.072-.291*u)}
      hand[0]+=.209*e*u;hand[1]+=.236*e*Math.abs(u);hand[2]+=.104*Math.abs(u)
    }else if(jog){
      ankle=[e*gait*.371-.067*walk,e*.108,.082+Math.max(0,e*rate)*.281*walk+.133*Math.max(0,-e*gait)];
      foot=pitch11(Math.max(0,e*rate)*.81*walk-.31*e*gait);
      hand=[.174-.248*e*gait,.232*e,1.02-.166*e*gait]
    }else if(trader){
     const wave=Math.cos(ob.idle*2.1+i+e*1.32);
     hand=[.424+.168*work+.039*wave,.164*e+.111*wave,.971+.122*wave-.029*work];
     ankle=[-.088*e,.143*e,.083];foot=yaw11(e*.129)
    }else if(watching){
     ankle=[.424+.037*e,e*.164,.082];foot=yaw11(e*.087);
     hand=[.357+.012*e,.064*e,.788+.011*sinIdle(ob.idle,i)];
     if(ob.driver)hand=[.441,e*.176-.023,.827];
     else if(e===-1)put('mh_handset',plus11(hand,[.038,0,.031]),pitch11(-.51));
    }else if(covered&&e===1){
     hand=[.247,.216,1.278+.017*gait];put('umbrella',hand,compose11(pitch11(-.107+.05*gait),roll11(.127+.023*gait)));
    }else if(bag&&e===-1){
     hand[1]=-.264;hand[0]*=.57;put('bag',hand,pitch11(.19*gait))
    }
    put('hand',hand,pitch11(shooting?-.61-.598*hoops11.hold:watching?.049:.291*e*gait))
   }
   const knee=watching?[.389,e*.132,.501]:joint11(hip,ankle,.433,.432,[1,e*.121,.04]);
   limb('thigh',hip,knee,.432);limb('shin',knee,ankle,.417);put('shoe',ankle,foot);
   const shoulder=torso([.016,.185*e,.478]);
   const elbow=joint11(shoulder,hand,.312,.267,shooting?[.12,.47*e,-1]:[-1,.332*e,-.42]);
   if(!inside){limb('upper',shoulder,elbow,.302)}
   if(inside&&bike){
     const close=motor?[.034,.273*e,1.098]:[.229,.289*e,1.049];
     limb('lower',close,hand,.263)
   }else limb('lower',elbow,hand,.263)
  }
 }
 function sinIdle(t,i){return Math.sin(t*.87+i*1.101)}
 if(!$('showB').checked||rail8())return;
 if(!walking){if(span<218)passers15();return}
 coachDraw11(actor,machine);
 for(const [x,y,a,style]of courtyardVehicles11[+fused]){
  if(Math.hypot(x-cx,y-cy)>89||!visible(x,y,2))continue;
  const z=d=>surface7(x+Math.cos(a)*d,y+Math.sin(a)*d)[0];
  const back=z(-.697),front=z(.748),slope=Math.atan((front-back)/1.445);
  const ob=actor(x,y,back+.697*Math.tan(slope)+.001,a,1,style,slope);
  scooter(ob.put,t=>t,I11,false)
 }
 if(kick11.state)playerKeeper11(actor);
 const frame=rig11.frame,ride=ride10;
 if(frame&&!frame.auto){
  const bike=frame.bike;
  if(bike&&!ride10.motor)rideManhattan13(actor,frame);
  else machine({...frame,scale:1,lean:rig11.lean,idle:rig11.idle},bike,rig11.step,bike?rig11.spin:ride.phase,0,true)
 }
 if(frame&&frame.auto&&(!rig11.third||frame.hidden)){
  const {put,limb}=actor(frame.x,frame.y,frame.foot,frame.face,1,0,frame.slope);
  put('cabin',[0,0,0]);
  const steer=compose11(pitch11(.254),compose11(roll11(-drive11.turn*3.84),pitch11(-.254)));
  put('steering',[.574,.349,.994],steer);
  put('buttons11',[.574,.349,.994],steer);put('dash11',[0,0,0]);
  for(let s of [-1,1]){
   const handTurn=clamp(-drive11.turn*3.84,-.864,.864);
   const rim=compose11(pitch11(.254),compose11(roll11(handTurn),pitch11(-.254)));
   const w=compose11(rim,roll11(s*.383));
   const p=plus11([.574,.349,.994],rotate11(w,[0,s*.171,0]));
   put(s>0?'driverLeft':'driverRight',p,w);
   const wrist=plus11(p,rotate11(w,[-.091,s*.017,-.031]));
   const elbow=[.214,.349+.207*s-.081*handTurn,.828+.161*handTurn*s];
   limb('lower',elbow,wrist,.263);
   if(s>0)limb('upper',[.072,.587,1.105],elbow,.313);
  }
  for(let j=0;j<2;j++){
   const speed=Math.abs(drive11.v);
   put('pointer11',[.657,.24+j*.225,.96],roll11(-1.874+4.616*(j===0?Math.min(.94,speed/20):.121+Math.min(.732,speed/15))))
  }
  const t=.5-.5*Math.cos(climate10.clock*(4.23+3.84*climate10.rain));
  const u=.041+1.427*t*clamp(climate10.rain*9.,0,1);
  for(let delta of [.438,-.109]){
   const y=[.756*Math.sin(u),Math.cos(u),-.653*Math.sin(u)];
   const x=[.653,0,.756];
   put('wiper',[1.201,delta,1.012],[x,y,cross11(x,y)])
  }
 }
 // Full bicycle rig retained at street level, including the pedal, fork and brake geometry.
 for(const [x,y,a]of cycleStands13){
  const d=(x-cx)**2+(y-cy)**2+(cz-surface7(x,y)[0])**2;
  if(d>[15,27,42][quality7]**2)continue;
  const height=l=>surface7(x+l*Math.cos(a),y+l*Math.sin(a))[0];
  const back=height(-.533),front=height(.533),slope=Math.atan((front-back)/1.066);
  const {put}=actor(x,y,(back+front)*.5+.002,a,1,1+Math.floor(Math.abs(x*7+y))%12,slope,.097);
  put(d<10**2?'mh_parked':d<23**2?'mh_curb':'mh_far',[0,0,0])
 }
 if(live7&&climate10.rain<.32&&itsSun11().Z>-.031)for(let j=0;j<DISTRICT11.seats.length;j++){
  const [x,y,z,a]=DISTRICT11.seats[j];if((cx-x)**2+(cy-y)**2+(cz-z)**2>[23,41,58][quality7]**2||j%4===3)continue;
  const n=.33*Math.sin(j*321);
  machine({x:x+n*Math.cos(a),y:y+n*Math.sin(a),z,scale:1,face:a+PI*.5,slope:0,idle:rig11.idle,seat:true,person15:j*7+8},false,0,0,1+(j*19)%14,false)
 }
 if(live7)for(const [x,y,a,i,work]of DISTRICT11.vendors||[]){
  if((cx-x)**2+(cy-y)**2>[25,45,73][quality7]**2||Math.hypot(cx-x,cy-y)<.37)continue;
  const idle=rig11.idle+i*3.321;
  const face=a+.112*Math.sin(idle*.631+1.732);
  machine({x,y,z:surface7(x,y)[0]+.003,scale:.918+.024*(i%5),face,idle,booth:true,trader:!!work,slope:0},false,0,0,i,false)
 }
 passers15();
 function passers15(){
 if(live7)for(const p of people7){
  const d=Math.hypot(p.x-cx,p.y-cy,cz-surface7(p.x,p.y)[0]-1);
  if(d>(walking?[27,43,79]:[38,60,95])[quality7])continue;
  const i=p.i+1;
  machine({person15:i,jog:p.jog,x:p.x,y:p.y,z:surface7(p.x,p.y)[0]+.003,scale:.899+.031*(i%5),face:p.yaw11??p.angle,slope:0,idle:rig11.idle},false,p.stride11??1,p.s*(p.jog?3.15:4.77),1+i%14,false)
 }
 }
}

// Manhattan 88bd649 pilot geometry and two-link crank constraints (MIT).
// Manhattan +Z forward, +X left, +Y up were permuted once in manhattan13.js.
function rideManhattan13(actor,f){
 if(!rig11.third)f.cockpit13=[queue11[bodyMap11.get('mh_bar')],queue11[bodyMap11.get('mh_navigator')],cx,cy,cz,Math.cos(heading),Math.sin(heading),Math.cos(elev),Math.sin(elev),rig11.zoom*(spot6?SIX.poses[spot6][5]/18:1.58)];
 const offset=.154,co=Math.cos(f.face),si=Math.sin(f.face);
 const x=f.x+co*offset,y=f.y+si*offset;
 const z=t=>surface7(x+co*t,y+si*t)[0];
 const back=z(-.533),front=z(.533);
 const slope=clamp(Math.atan2(front-back,1.066),-.26,.26);
 const lean=.092*rig11.lean,inside=!rig11.third||f.hidden;
 const {put}=actor(x,y,(back+front)*.5+.002+rig11.air,f.face,1,0,slope,lean);
 const frontAxis=[.323,0,0],turn=yaw11(-ride10.steer*.258);
 const steer=p=>plus11(frontAxis,rotate11(turn,minus11(p,frontAxis)));
 const phase=rig11.spin,roll=pitch11(ride10.odometer/.337),crank=pitch11(phase);
 put('mh_frame',[0,0,0]);put('mh_rear',[-.533,0,.337],roll);
 put('mh_front',steer([.533,0,.337]),compose11(turn,roll));
 put('mh_crank',[-.05,0,.306],crank);
 const age=(performance.now()-(ride10.bell13??-1000))*.001;
 const thumb=clamp(age/.077,0,1)*clamp((.26-age)/.132,0,1);
 const squeeze=ride10.pull13||0;
 for(const id of ['mh_bar','mh_glove'])put(id,frontAxis,turn,squeeze,thumb);
 put('mh_mount',frontAxis,turn);
 put('mh_navigator',steer(MHRide13.loc),compose11(turn,pitch11(MHRide13.tilt)));
 const tap=clamp((age-.063)/.031,0,1)*clamp((.146-age)/.04,0,1);
 put('mh_bell',steer([.356,-.095,0]),compose11(turn,yaw11(-.335*tap)));
 const seconds=minutes7*60+(sec7%60);
 for(const [key,period] of [['handH',43200],['handM',3600],['handS',60]]){
  put('mh_'+key,steer([.206,.244,0]),compose11(turn,yaw11(-2*PI*seconds/period)))
 }
 put('mh_sleeve',[0,0,0],I11,1+ride10.steer);
 if(!inside){
  put('mh_jacket',[0,0,0]);
  // cyclePortrait.js: head pivots inside the collar and counter-rolls in bends.
  const pace=clamp((Math.abs(ride10.v)-.18)/4.42,0,1),effort=pace*pace*(3-2*pace);
  const nod=.026+.014*effort+.44*slope+.011*effort*Math.sin(phase*2-.46);
  const look=clamp(-.235*ride10.steer-.3*lean,-.59,.59)+.022*effort*Math.sin(phase+.38);
  const bank=clamp(-.68*lean,-.28,.28)+.019*effort*Math.sin(phase-.26);
  put('mh15_cycleHead',MHRide13.head,compose11(yaw11(look),compose11(pitch11(nod),roll11(bank))))
 }
 for(const e of [1,-1]){
  const dx=e*.163*Math.sin(phase),dz=e*.163*Math.cos(phase);
  put(e>0?'mh_left':'mh_right',[-.05+dx,.108*e,.306+dz]);
  const hip=[-.23,0,.953],hinge=[.10,0,.61],heel=[-.13,0,.225],ankle=[-.13+dx,0,.398+dz];
  const knee=joint11(hip,ankle,.454,.454,[1,0,0]);
  function link(name,old,end,next,to){
   const a=minus11(end,old),b=minus11(to,next),L=Math.hypot(...a);
   const A=unit11(a),B=unit11(b),X=times11(b,1/L);
   const m=[[X[0]*A[0]+B[2]*A[2],0,X[2]*A[0]-B[0]*A[2]],Y11,
    [X[0]*A[2]-B[2]*A[0],0,X[2]*A[2]+B[0]*A[0]]];
   put(name+(e>0?'L':'R'),minus11(next,rotate11(m,old)),m)
  }
  link('mh_thigh',hip,hinge,hip,knee);link('mh_calf',hinge,heel,knee,ankle)
 }
}
