
  if(part==17&&k>=251&&k<=255){
   let grain=(speck-.49)*(1.-smoothstep(.018,.083,span));
   if(k==252){
    let uvf=select(p.xy,p.xz+p.yy,abs(nd.z)<.597);
    let l=uvf*13.95;
    let a=fract(l)-.5;
    let radial=length(a);
    let petals=cos(atan2(a.y,a.x)*5.+8.43*hash(floor(l)));
    let mask=(1.-smoothstep(.09,.257+.135*petals,radial))*(1.-smoothstep(.018,.066,span));
    col=mix(col,vec3f(.967,.841,.723),mask*.719);
   }
   if(k==253){
    let r=sin(78.45*select(p.y,p.x,abs(nd.x)>.258))*(1.-smoothstep(.026,.146,span));
    n=normalize(n+vec3f(.0,.197,.063)*r);
    col*=.876+.156*g+.121*r;
   }
   col*=.941+.084*g+.17*grain;
   rough=.786+.089*grain;
  }
  if(part==17&&k>=209&&k<=225){
    let grain=(speck-.48)*(1.-smoothstep(.018,.086,span));
    let uvh=select(p.yz,p.xz,abs(nd.x)<.611);
    if(k==209||k==210){
     // Header joints are half a tile apart between courses.
     let units=uvh/vec2f(.217,.074);
     let ij=units+vec2f(.5*floor(units.y),0.);
     let chip=hash(floor(ij))-.5;
     let d=min(fract(ij),1.-fract(ij))*vec2f(.217,.074);
     let vis=1.-smoothstep(.014,.081,span);
     let m=(1.-smoothstep(.0012,.0044+.18*span,min(d.x,d.y)))*vis;
     let damp=smoothstep(.56,.827,noise(uvh*vec2f(2.641,.263))+.116*grain);
     col=mix(col*(1.+chip*.154*vis+.16*grain),vec3f(.858,.831,.806),.64*m)*(1.-.17*damp);
     rough=.492+.131*grain+.132*m;
    }else if(k==211){
     col*=.935+.081*g+.12*grain;rough=.768;
    }else if(k==212||k==213||k>=221){
     let ridge=select(p.y,p.x,abs(nd.y)>abs(nd.x));
     let axis=ridge*select(13.227,7.36,k==212||k==213);
     let rib=sin(axis*6.283185)*(1.-smoothstep(.014,.085,span));
     n=normalize(n+select(vec3f(0.,1.,0.),vec3f(1.,0.,0.),abs(nd.y)>abs(nd.x))*.366*rib);
     col*=.916+.129*g+.079*grain+.087*rib;
     rough=select(.598,.335,k==212||k==213);
    }else if(k>=215&&k<=220){
     let worn=smoothstep(.44,.759,groundNoise(p.xy*.57)+grain*.345+.113*(1.-g));
     col=mix(col,vec3f(.614,.596,.544),.152*worn+.151*sediment);
     col*=.903+.172*g+grain*.217;
     rough=.768+.14*worn;
    }
  }
