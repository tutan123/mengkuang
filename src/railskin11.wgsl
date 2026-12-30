// Yard materials, measured in the shed axes. Unit courses, efflorescence,
 // damp at foundation and small aggregate are filtered independently.
 if(part==17&&k>=179&&k<=208){
  let station=mat2x2f(.907753,-.41951,.41951,.907753)*(p.xy-vec2f(-1307.4,-513.2));
  let z0=p.z+1.714;
  let grain=(speck-.47)*(1.-smoothstep(.012,.067,span));
  if(k<=182&&!slab){
   let az=select(vec2f(.907753,.41951),vec2f(-.41951,.907753),abs(dot(nd.xy,vec2f(.907753,.41951)))>.68);
   let P=vec2f(dot(p.xy,az),p.z);
   let q=P/vec2f(.251,.065);
   let stagger=q+vec2f(.5*floor(q.y),.0);
   let uvb=fract(stagger);
   let dist=min(uvb,1.-uvb)*vec2f(.251,.065);
   let fade=1.-smoothstep(.026,.108,span);
   let mortar=(1.-smoothstep(.0018,.0054+span*.28,min(dist.x,dist.y)))*fade;
   let course=hash(floor(stagger))-.5;
   let crust=groundNoise(P*vec2f(.177,.848));
   let damp=smoothstep(.48,.684,groundNoise(P*vec2f(1.57,.261))+.164*(.44-g));
   let baseMoss=1.-smoothstep(.0,.773+crust*.925,z0);
   let chalk=smoothstep(.622,.806,crust+.116*grain+.063*course);
   let soot=.056+.384*baseMoss+.15*damp+.076*(1.-sediment);
   let copper=vec3f(.187,.015,-.081)*course*fade;
   col=mix(col*(.975+.321*course*fade+.146*grain)+copper,vec3f(.506,.468,.407)*(1.+grain*.32),mortar*.874);
   col=mix(col,vec3f(.733,.711,.631),chalk*.291);
   col=col*(1.-soot)+baseMoss*vec3f(.012,.033,.009);
   n=normalize(n+vec3f(az*(uvb.x-.5),uvb.y-.5)*mortar*.27);
   rough=.709+.18*sediment;
  }else if(k==188||k==201||k==202||k==193){
   let stain=groundNoise(station*.377+.67*sediment);
   let gravel=groundNoise(station*18.139);
   let detail=1.-smoothstep(.018,.093,span);
   let fac=select(.312,.771,k==188||k==193)*detail;
   col*=.894+.251*(g-.44)+.456*(stain-.47)+fac*(grain*.53+gravel-.43);
   if(k==201||k==202){
    let scrub=smoothstep(.529,.814,stain*.412+.488*g+.182*gravel);
    col=mix(col,vec3f(.217,.269,.129)*(.681+.621*sediment),.64*scrub);
   }
   n=normalize(n+vec3f(grain,gravel-.45,.0)*fac*.4);rough=.881;
  }else if(k==183||k==199||k==184){
   let streak=smoothstep(.49,.713,groundNoise(st*vec2f(1.732,.183))+.112*(sediment-.47));
   let moss=(1.-smoothstep(.05,.639+.493*g,z0))*.531;
   col*=1.02-.274*streak-moss+.175*grain+.297*(g-.513);
   if(k==184){col=mix(col,vec3f(.306,.221,.166),smoothstep(.617,.84,sediment+.15*grain)*.784);}
  }else if(k==207||k==208){
   let high=p.z+4.118;
   let grime=1.-smoothstep(.046,.479+.398*sediment,high);
   let veil=1.-smoothstep(.04,.401,abs(high-2.957));
   let seal=groundNoise(st*vec2f(.593,1.37));
   let drip=groundNoise(st*vec2f(3.952,.194));
   col*=.839+.166*g+.173*seal+.126*grain-.467*grime-.254*veil*drip-.219*smoothstep(.63,.823,drip);
  }else if(k>=203){
   let runoff=groundNoise(st*vec2f(1.139,.107));
   let fleck=groundNoise(st*5.13);
   let rust=smoothstep(.676,.793,runoff+.169*(fleck-.283)+grain*.127);
   col=mix(col*(.812+.267*g+.176*sediment),vec3f(.362,.19,.128),rust*.453);
   metallic=.268-.182*rust;rough=.453+.256*rust;
  }else if(k>=189&&k<=197&&k!=193){
   let rust=groundNoise(st*2.319)+.079*grain;
   let grainy=smoothstep(.453,.734,rust+.113*sediment);
   col=mix(col,vec3f(.364,.24,.183)*(.663+.46*g),grainy*select(.249,.678,k==189||k==191));
   metallic=.326-.18*grainy;rough=.48+.24*grainy;
  }
 }
