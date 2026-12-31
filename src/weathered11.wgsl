 // Local PBR layers: xy are tangent normals, b is roughness. Poly Haven CC0 scans.
 // Sample matched scales on both sides of every footprint skirt, including sloped terrain.
 let roofSteel=part==17&&(k==91||k==99||k==125||k==133);
 let galvanized=part==17&&!roofSteel&&(k==62||k==116||k==110||k==124);
 let bark=part==5&&v.data.y<0.;
 let commonPaving=groundPlane&&((part==7&&k>=52)||(part==3&&k==71)||(part==17&&(k==129||k==2||k==1)));
 let ironRust=(part==17&&(k==32||k==85||k==86||k==84||k==8))||(part==14&&(k==10||k==13));
 if(close>.002){
  if(groundPlane&&unpaved){
   let T=p.xy;
   let humidity=groundNoise(T*.136);
   let grain=groundNoise(T*1.09+vec2f(.091,.067)*humidity);
   let habit=(p.yx+vec2f(2920.,3252.)+3.)/vec2f(4800.,5952.);
   let bio=textureSampleLevel(habitat11,tex,clamp(habit,vec2f(.001),vec2f(.999)),0.);
   let spread=clamp(.432+.51*(bio.r-.36)+.88*(humidity-.5)+.33*(grain-.46)-.14*bio.b,.07,.99);
   let woodland=smoothstep(.45,.714,spread);
   let tint=select(vec3f(.466,.406,.296),vec3f(.318,.376,.215),spread>.42);
   let uv=mat2x2f(.67,.742,-.742,.67)*T*.324+.039*noise(T*.57);
   let lod=clamp(log2(max(.001,span*198.)),.0,9.);
   let uv2=vec2f(uv.y,-uv.x)*1.672+.161;
   let path=textureSampleLevel(skins,tex,uv,12,lod).rgb;
   let detA=textureSampleLevel(skins,tex,uv,13,lod).rgb;
   let mud=textureSampleLevel(skins,tex,uv2,16,lod+.51).rgb;
   let litter=textureSampleLevel(skins,tex,uv*.88+.45,14,lod).rgb;
   let mat=mix(mud*vec3f(1.03,1.064,1.026),litter*.738,smoothstep(.39,.685,humidity+.257*(grain-.5)));
   let moss=textureSampleLevel(skins,tex,uv2,20,lod+.56).rgb;
   let detB=textureSampleLevel(skins,tex,uv2,21,lod+.56).rgb;
   let grass=vec3f(.79,.985,.524)*vec3f(moss.r,moss.r*.81+moss.g*.55,moss.g);
   let m=smoothstep(.229,.618,spread+.218*(noise(T*4.)-.51));
   let mixture=mix(mat,mix(grass,path*vec3f(.552,.769,.417),.47),m);
   let detail=clamp(mix(path.g-.49,mud.y-.293,.671),-.214,.287);
   let pigment=mix(mixture,vec3f(.209,.281,.119)*(1.+1.57*detail),woodland*.47);
   let base=pigment*(.873+.241*grain+.58*detail+.19*(humidity-.5));
   let dark=select(1.,.79,part==17&&k==67);
   col=mix(col,base*dark,mix(.223,.896,close)*select(1.,.66,gardenBed&&k!=67));
   let mnr=mix(detA,detB,m);
   rough=mix(rough,max(.62,mnr.b),.73);
   n=normalize(n+vec3f((mnr.xy-.5)*vec2f(.843,-.843),.0)*close);
  }
  if(bark){
   let scale=1.14;
   let uv=vec2f(dot(p.xy,vec2f(-nd.y,nd.x)),p.z)*scale;
   let lod=clamp(log2(max(.001,span*700.)),.0,9.);
   let diffuse=textureSampleLevel(skins,tex,uv,18,lod).rgb;
   let det=textureSampleLevel(skins,tex,uv,19,lod).rgb;
   let moss=groundNoise(p.xy+p.z*.26);
   col=mix(col,diffuse*mix(vec3f(.857,.771,.674),vec3f(.618,.733,.412),smoothstep(.623,.85,moss)),close);
   n=normalize(n+(det.x-.5)*vec3f(-nd.y,nd.x,.0)+vec3f(0.,0.,det.y-.5));
   rough=mix(.83,det.b,.531);
  }
  if(roofSteel||ironRust||galvanized){
   let uv=select(st*.467,st*vec2f(.317,.281),roofSteel);
   let layer=select(22,24,roofSteel);
   let lod=clamp(log2(max(.001,span*328.)),.0,9.);
   let metalMap=textureSampleLevel(skins,tex,uv,layer,lod).rgb;
   let det=textureSampleLevel(skins,tex,uv,layer+1,lod).rgb;
   let poolMargin=groundNoise(st*vec2f(.209,1.371)+1.16*noise(st*.429));
   let oxidized=clamp(1.38*(metalMap.r-metalMap.b)+.941*(poolMargin-.42),.0,1.);
   let patina=smoothstep(.41,.732,oxidized)*select(.315,.754,ironRust);
   let flaked=mix(col*(.32+1.367*metalMap.g),vec3f(.447,.217,.103)*(.183+1.3*metalMap.r),patina);
   col=mix(col,flaked,close*select(.742,.942,roofSteel));
   let arm12=textureSampleLevel(skins,tex,uv,select(28,29,roofSteel),lod).rgb;
   let exposed12=(1.-smoothstep(.18,.72,oxidized))*smoothstep(.42,.97,arm12.x);
   col*=mix(1.,arm12.x,.51*close);
   metallic=mix(metallic,clamp(arm12.z+.57*exposed12,.018,.89),close);
   rough=mix(rough,clamp(arm12.y-.32*exposed12-.16*wet+.12*oxidized,.23,.942),.89*close);
   let t=select(select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(nd.x)>.71),vec3f(1.,0.,0.),slab);
   let b=select(vec3f(0.,0.,1.),vec3f(0.,1.,0.),slab);
   n=normalize(n+close*((det.x-.5)*t+(det.y-.5)*b)*select(.868,1.711,roofSteel));
  }
  if(commonPaving){
   let lage=groundNoise(p.xy*.182);
   let k0=noise(p.xy*.8)+.383*noise(p.xy*5.41);
   let crack=abs(fract(vec2f(p.x+.62,p.y+.829)/3.221+.0021*(k0-.5))-.5);
   let seam=1.-smoothstep(.0015,.005+.14*span,min(crack.x,crack.y));
   let waterflow=noise(p.xy*1.52+.176*noise(p.xy*3.69));
   let split=abs(lage+.038*waterflow+.019*noise(p.xy*4.154)+.011*abs(k0-.64)-.599);
   let sandLines=(1.-smoothstep(.0005,.0018+.053*span,split))*smoothstep(.39,.61,noise(p.xy*1.09+1.78));
   let soil=textureSampleLevel(skins,tex,p.xy*.273,16,max(0.,log2(max(.01,span*175.)))).rgb;
   let grit=1.-smoothstep(.023,.086,span);
   let speck=(noise(st*96.7)-.5)*grit;
   let wetPatch=smoothstep(.651,.784,lage+.296*(k0-.632));
   let base=col*vec3f(1.034,1.011,.963)*clamp(.815+.243*waterflow+.178*(k0-.513)+.217*speck,.52,1.17);
   let distressed=mix(base,soil*vec3f(.756,.827,.784),.524*wetPatch);
   col=mix(col,distressed*(1.-.431*seam*grit-.223*grit*sandLines*smoothstep(.31,.61,k0)),close);
   n=normalize(n+.102*grit*seam*vec3f(.9,.5,.0));
   rough=clamp(.68-.426*wet+.095*speck+.23*(k0-.53),.2,.92);
  }
 }
