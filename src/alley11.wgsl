  if(part==17&&k>=242&&k<=250){
    let ax=select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(nd.x)>.73);
    let yz=select(vec2f(dot(ax,p),p.z),p.xy,slab);
    let vis=1.-smoothstep(.019,.081,span);
    let stipple=vis*(speck-.493);
    let grain=groundNoise(yz*4.8+.179*noise(yz*2.37));
    let stain=groundNoise(yz*vec2f(3.552,.412)+.517*noise(yz*1.112));
    if(k==242||k==243){
     // A separate street-level datum for the market and the uphill courtyard.
     let h=p.z-select(select(20.216-.033*clamp(p.y+915.7,0.,72.),21.793,p.x>=154.),8.052-.043*clamp(p.y+609.,-29.,15.),p.x<0.);
     let baseDirt=1.-smoothstep(.157,.694+.946*grain+.611*stain,h);
     let moss=smoothstep(.478,.748,grain+.26*stipple+.229*(g-.516));
     let leak=smoothstep(.46,.821,stain+.146*stipple);
     let crust=groundNoise(yz*1.53+.11*grain)+.192*stipple;
     let broken=1.-smoothstep(.139,.228,crust+.182*(sediment-.46));
     let track=fract(yz.x*.186+groundNoise(yz*.98)*.052+.007*stipple);
     let crack=(1.-smoothstep(.00079,.00219+.037*span,min(track,1.-track)))*vis*smoothstep(.41,.729,stain);
     let concrete=vec3f(.399,.374,.324)*(.667+grain*.516+stipple*.47);
     col*=1.077+.211*stipple+.269*(grain-.46)-.199*leak-.109*wet+.165*(g-.43);
     col=mix(col,concrete,broken*.94+.26*crack);
     col=mix(col,vec3f(.133,.153,.094)*(.746+.463*grain),baseDirt*(.238+.573*moss+.132*leak));
     col*=1.-.319*crack;
     n=normalize(n+ax*(.153*stipple+.074*(grain-.45)-.11*crack));
     rough=.871-.167*leak*wet;
    }else if(k==245||k==246){
     let q=yz*vec2f(29.46,32.712);
     let micro=hash(floor(q))-.499;
     let edge=fract(q)-.5;
     let rock=1.-smoothstep(.118,.461,length(edge)+.218*micro);
     let shale=groundNoise(.957*yz+.184*noise(yz*2.361));
     let tint=mix(vec3f(.501,.459,.389),vec3f(.599,.582,.582),smoothstep(.319,.599,shale));
     col=mix(col,tint,.482)*(1.+.512*(grain-.517)+.781*stipple+.884*vis*micro*rock);
     col=mix(col,vec3f(.192,.217,.107),.438*smoothstep(.57,.856,grain+.243*sediment-.088*wet));
     if(k==245){n=normalize(n+vec3f(edge*.633*vis*rock,.0));}
     rough=.761+.17*stipple;
    }else if(k==247||k==248||k==250){
     let rust=1.-smoothstep(.166,.303,grain+.244*stipple+.147*(g-.51));
     col*=1.044+.183*stipple-.199*smoothstep(.46,.811,stain);
     col=mix(col,vec3f(.326,.173,.107),rust*.821);
     rough=.472+.31*rust;
     metallic=.267;
     if(k==250){
      let wave=sin(32.882*yz.x);
      n=normalize(n+ax*wave*(.41*vis));
      col*=1.+wave*.077*vis-.17*wet;
     }
    }else if(k==249){
     col*=vec3f(1.138,1.,.814)*(.712+.516*grain+.249*stipple);
     rough=.694-.28*wet;
    }else{rough=.43;}
  }
