  if(part==17&&k>=226&&k<=241){
    let tang=select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(nd.x)>.67);
    let xz=select(vec2f(dot(tang,p),p.z),p.xy,slab);
    let visible=1.-smoothstep(.022,.113,span);
    let grain=(speck-.48)*visible;
    let wetRuns=groundNoise(xz*vec2f(3.16,.231)+.093*noise(xz*1.175));
    let drip=smoothstep(.488,.782,wetRuns+.154*grain);
    let baseMoist=1.-smoothstep(.0,.973+.664*sediment,p.z-19.47);
    if(k==226&&!slab){
      let pitch=vec2f(.282,.096);
      let tile=xz/pitch+.006*grain;
      let c=fract(tile);let edge=min(c,1.-c)*pitch;
      let grout=(1.-smoothstep(.001,.0037+span*.31,min(edge.x,edge.y)))*visible;
      let variation=hash(floor(tile))-.5;
      let lime=groundNoise(xz*.873)+.115*grain;
      let chip=1.-smoothstep(.16,.236,lime+.084*variation);
      let runoff=smoothstep(.37,.818,groundNoise(xz*vec2f(1.28,.448)+.059*grain));
      let dirt=.144*drip+.074*(1.-g)+.149*baseMoist+.313*chip+.066*runoff;
      col=mix(col,vec3f(.996,.962,.947),.648);
      col=mix(col*(1.015+.081*variation*visible+.094*grain),vec3f(.419,.413,.397),grout*.485);
      col=mix(col,vec3f(.265,.246,.197),dirt);
      n=normalize(n+.48*grout*(tang*(c.x-.5)+vec3f(0.,0.,c.y-.5)));
      rough=mix(.385,.852,clamp(grout+chip,0.,1.));
    }else if(k==236){
      let deformed=xz*vec2f(18.84,3.891)+noise(xz*2.48)*.98;
      let fissure=groundNoise(deformed+.7*grain);
      col*=vec3f(1.07,1.046,.97)*(.677+.842*fissure+.269*grain-.219*wet);
      let barkPatch=smoothstep(.569,.764,groundNoise(xz*3.437)+.226*grain);
      col=mix(col,vec3f(.41,.384,.301),barkPatch*.533);
      n=normalize(n+tang*(grain*.21+.17*(fissure-.51)));
      rough=.871-.134*wet;
    }else if(k==227||k==228||k==229||k==234){
      let flake=groundNoise(xz*2.977+.291*noise(xz*3.822))+.138*grain;
      let gap=1.-smoothstep(.251,.376,flake+.238*(g-.433));
      let stain=smoothstep(.44,.712,wetRuns+.177*grain+.153*baseMoist);
      col*=1.02+.257*grain-.198*stain+.228*(sediment-.47);
      col=mix(col,col*vec3f(.535,.518,.471),gap*.732);
      let moss=smoothstep(.419,.811,groundNoise(xz*5.2)+grain*.298);
      col=mix(col,vec3f(.134,.152,.075),(.189+.604*moss)*baseMoist);
      col*=1.-wet*(.114*drip+.056);
      if(k==229){
        let fleck=groundNoise(xz*4.27+noise(xz*2.419));
        let rock=smoothstep(.38,.61,fleck+.218*grain);
        col=mix(col,vec3f(.36,.358,.354),.38+.496*rock);
        if(abs(nd.y)>.71){col=mix(col,vec3f(.697,.692,.691),.376*rock+.131);}
      }
      if(k==227&&p.x>169.9&&abs(p.y+900.269)<.32){col=mix(col,vec3f(.916,.777,.587),.617*(1.-stain*.541));}
      rough=.831-.151*wet+.171*gap;
    }else if(k==239||k==238||k==240){
      let bed=groundNoise(p.xy*.615+.281*noise(p.xy*2.621));
      let drymix=groundNoise(p.xy*2.76+.198*bed);
      let silt=smoothstep(.38,.71,bed+.23*(drymix-.41));
      let grit=select(.187,.556,k==238);
      let tint=mix(vec3f(.761,.718,.659),vec3f(.514,.448,.392),silt);
      col=mix(col,tint,.58)*(1.01+grit*grain+.252*(drymix-.412));
      col=mix(col,vec3f(.288,.289,.176),.274*smoothstep(.64,.837,drymix)*(1.-g));
      if(k==240){col=mix(col,vec3f(.207,.247,.104)*(.713+.483*bed),.793);}
      rough=.761+.108*grain;
    }else if(k==231||k==232||k==230||k==233){
      let chip=1.-smoothstep(.154,.265,groundNoise(xz*13.72)+.188*grain);
      col=mix(col,vec3f(.416,.343,.291),chip);
      rough=.433+.142*drip;metallic=.291;
    }
  }
