// HLOD for survey buildings. Heights and pitch are resolved by the same ID
// used for inspection. This is a material approximation on the original shell.
// Facade meshes stay authoritative within the streamed neighbourhood.
var distantLight11=vec3f(0.);
if(part==1){
 let category=textureLoad(atlas,vec2i(k%256,select(64,2,n.z>.32)+k/256),0);
 let wallType=i32(category.w*255.+.5);
 let rng=hash(vec2f(f32(k),.713));
 let altitude=textureLoad(atlas,vec2i(k%256,198+k/256),0)*255.;
 let top11=(altitude.x+256.*altitude.y)*.0125-128.;
 let storey=max(2.243,altitude.z*(1./48.));
 let floor11=(top11-p.z)/storey;
 let zbase=p.z-top11+altitude.w*.25;
 let dist=smoothstep(173.,283.,d);
 let axis=normalize(nd.xy+vec2f(.000002));
 let U=dot(vec2f(axis.y,-axis.x),p.xy);
 let fres=.17+.83*pow(1.-clamp(dot(V,nd),.0,1.),3.);
 if(n.z>.32){
  let sheet=wallType==6||wallType==7||wallType==1;
  let tiles=wallType==2||wallType==4||wallType==8||wallType==9||wallType==11;
  let ro=select(p.xy,p.yx,abs(n.x)>abs(n.y));
  let tone=groundNoise(ro*.183+f32(k)*.696);
  let course=fract(ro*vec2f(1.23,.769)+rng);
  let seam=1.-smoothstep(.014,.019+.184*span,min(course.x,course.y));
  let fade=1.-smoothstep(.024,.754,span);
  col*=.767+.348*tone+.121*noise(ro*.489);
  if(sheet){
   col*=1.+(.045*sin(ro.x*37.)-.136*seam)*fade;
  }else if(tiles){
   let wave=.067*sin(24.3*ro.x)+.039*sin(18.31*ro.y);
   col*=1.+fade*(wave-.213*seam)+.116*(hash(floor(ro*vec2f(.84,1.195)))-.5)*fade;
  }else{
   let channel=groundNoise(ro*vec2f(.246,.417)+6.);
   col*=1.+.083*noise(ro*.821)-.189*smoothstep(.577,.783,channel);
  }
 }else if(abs(n.z)<.31&&altitude.w>10.){
  let grime=noise(vec2f(U*.947,p.z*.087)+1.71*rng);
  let masonry=wallType==2||wallType==6||wallType==5;
  col*=.909+.124*grime+.096*noise(p.xy*.179);
  col*=.738+.262*smoothstep(-.1,1.78,zbase);
  let band=clamp(abs(fract(floor11)-.5),.0,.5);
  if(dist>.0&&zbase>.34&&floor11>.012){
   let narrow=abs(axis.x)<.306&&rng>.431;
   let pitch=mix(2.88,4.318,rng);
   let q=vec2f(U/pitch+1.013*rng,floor11);
   let block=floor(q);
   let local=fract(q);
   let openingKind=hash(vec2f(block.x,f32(k)));
   let seed=hash(block+vec2f(5.73,f32(k)));
   let balcony=(!narrow&&openingKind>.632&&altitude.w>30.);
   let bars=select(vec2f(.258,.236),vec2f(.408,.309),balcony);
   let dims=select(bars,vec2f(.143,.185),narrow&&openingKind<.618);
   let mask=abs(local-vec2f(.51,.489));
   let beam=clamp(.01+span*.098,.015,.26);
   let edge=max(mask.x-dims.x,mask.y-dims.y);
   let inset=1.-smoothstep(-beam,beam,edge);
   let sill=(1.-smoothstep(.003,.031+beam,abs(edge)))*(.895-.7*beam);
   let mullion=1.-smoothstep(.007,.019+beam*.437,min(mask.x,abs(mask.y-.118)));
   let skyReturn=reflect(-V,n).z;
   let window=mix(vec3f(.134,.162,.174),vec3f(.397,.499,.544),.46*seed+.26*fres+.19*skyReturn+.09*openingKind);
   var shade11=mix(window,vec3f(.524,.498,.432),select(.012,.721,seed>.876));
   let ac=select(.0,1.,openingKind>.434&&seed>.523&&abs(local.x-.079)<.107&&abs(local.y-.748)<.102);
   let shadeUnder=1.-smoothstep(.412,.511,band);
   var body=col*(1.-.148*(1.-shadeUnder)-.157*ac);
   body=mix(body,col*select(.918,1.159,masonry),.73*sill);
   shade11=mix(shade11,col*.797,.475*mullion);
   let railing=smoothstep(.603,.657,local.y)*(1.-smoothstep(.765,.83,local.y));
   if(balcony){shade11=mix(shade11,body*.824,railing*.947);}
   let combined=mix(body,shade11,inset);
   col=mix(col,combined,dist*(1.-.39*smoothstep(.76,2.02,span)));
   let lit11=select(.0,1.,seed>.689&&openingKind>.211);
   distantLight11=lit11*dist*inset*(1.-mullion*.56)*night*night*mix(vec3f(.47,.239,.088),vec3f(.213,.267,.281),openingKind)*(.361+.513*seed);
  }
 }
}
