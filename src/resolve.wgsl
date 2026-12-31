@group(0) @binding(0) var tex:texture_2d<f32>;
@group(0) @binding(1) var z:texture_depth_2d;
struct U{eye:vec4f,dir:vec4f,sun:vec4f,side:vec4f,up:vec4f,sky:vec4f,screen:vec4f,flags:vec4f,prevEye:vec4f,prevDir:vec4f,j:vec4f}
@group(0) @binding(2) var<uniform> s:U;
@group(0) @binding(3) var nor:texture_2d<f32>;
@group(0) @binding(4) var samp:sampler;
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 return vec4f(select(-1.,3.,i==1u),select(-1.,3.,i==2u),0.,1.);
}
fn at(p:vec2i)->vec2i{return clamp(p,vec2i(0),vec2i(s.screen.xy)-1);}
fn dist(p:vec2i)->f32{return .09/(1.00002-textureLoad(z,at(p),0));}
fn sample(p:vec2i)->vec3f{return textureLoad(tex,at(p),0).rgb;}
fn luma(c:vec3f)->f32{return dot(c,vec3f(.24,.68,.08));}
fn rand(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711,.005837))));}
// INCLUDE temporal.wgsl
fn eye(v:vec3f)->vec3f{
 let f=dot(v.xy,s.dir.xy);
 return vec3f(dot(v.xy,vec2f(s.dir.y,-s.dir.x)),-f*s.dir.w-v.z*s.dir.z,f*s.dir.z-v.z*s.dir.w);
}
fn project(q:vec3f)->vec2f{
 return .5*s.screen.xy+q.xy*(.5*s.eye.w*s.screen.y/q.z);
}
// March a reflected ray in camera space with a growing stride and binary refinement.
// Disocclusion, thin geometry, the screen rim and offscreen hits fade to the sky probe.
fn trace(origin:vec3f,N:vec3f,rough:f32,jit:f32)->vec4f{
 let V=normalize(origin);
 let direction=reflect(V,N);
 let sourceRay=origin+N*max(.041,.0026*origin.z);
 var travel=.083+.016*origin.z;
 var prev=.0;
 let count=select(14,28,s.screen.w>1.5);
 let scale=select(1.46,1.197,s.screen.w>1.5);
 var got=false;
 var value=vec4f(0.);
 for(var i=0;i<count;i++){
  let h=travel*(.96+.09*jit);
  let v=sourceRay+direction*h;
  if(v.z<.14||h>101.){break;}
  let pix=project(v);
  let safe=min(pix,s.screen.xy-pix);
  if(min(safe.x,safe.y)<2.){break;}
  let diff=v.z-dist(vec2i(pix));
  if(diff<0.){prev=h;got=true;}
  if(diff>0.&&got&&diff<.42+.94*(h-prev)){
   var hi=h;var lo=prev;
   for(var j=0;j<4;j++){
    let m=.5*(hi+lo);let t=sourceRay+direction*m;
    if(t.z<dist(vec2i(project(t)))){lo=m;}else{hi=m;}
   }
   let hit=sourceRay+direction*hi;
   let uv=project(hit);
   let delta=abs(hit.z-dist(vec2i(uv)));
   if(delta<.113+.019*hi&&hi>.171){
    let edge=smoothstep(.0,.076,min(safe.x/s.screen.x,safe.y/s.screen.y));
    let fade=edge*(1.-smoothstep(39.,92.,hi))*(1.-smoothstep(.39,.65,rough));
    // Project the specular cone in pixels and reject foreground silhouettes.
    let blur=clamp(rough*rough*hi*37./max(3.,hit.z)*s.screen.y/810.,.0,5.);
    let tap=vec2f(.32,.923)*blur;
    let bw=1.-smoothstep(.15,.79,abs(dist(vec2i(uv+tap))-hit.z));
    let cw=1.-smoothstep(.15,.79,abs(dist(vec2i(uv-tap))-hit.z));
    let a=textureSampleLevel(tex,samp,uv/s.screen.xy,0.).rgb;
    let b=textureSampleLevel(tex,samp,(uv+tap)/s.screen.xy,0.).rgb;
    let c=textureSampleLevel(tex,samp,(uv-tap)/s.screen.xy,0.).rgb;
    value=vec4f((a+.636*(bw*b+cw*c))/(1.+.636*(bw+cw)),fade);
    break;
   }
   got=false;
  }
  travel=travel*scale+.053;
 }
 return value;
}
fn occlusion(p:vec2i,v:vec3f,n:vec3f,seed:f32)->f32{
 if(v.z>97.){return 1.;}
 let inv=2./(s.screen.y*s.eye.w);
 let amount=select(7,14,s.screen.w>1.5);
 let radius=clamp(.725/(inv*v.z),3.,66.);
 let bias=max(.012,.0008*v.z);
 var shadow=.0;
 var angle=6.283*seed;
 var dir=vec2f(cos(angle),sin(angle));
 let twist=mat2x2f(-.73737,.67549,-.67549,-.73737);
 for(var i=0;i<amount;i++){
  let x=(f32(i)+.73)/f32(amount);
  let q=at(p+vec2i(round((.81+x*x*radius)*dir)));
  let d=dist(q);
  let pos=vec3f((vec2f(q)+.5-.5*s.screen.xy)*inv,1.)*d;
  let o=pos-v;
  let q2=dot(o,o);
  let ao=max(.0,(dot(n,o)-bias)*inverseSqrt(.00062+q2)-.064);
  shadow+=ao*max(.0,1.-q2*.773);
  dir=twist*dir;
 }
 return clamp(1.-2.84*shadow/f32(amount),.32,1.);
}
fn film(c:vec3f)->vec3f{
 let x=max(vec3f(.0),c*mix(1.23,1.,s.sky.x));
 let y=x*(1.92*x+.259)/(x*(1.93*x+1.26)+.191);
 let t=mix(y,vec3f(luma(y)),.057);
 let v=pow(max(t,vec3f(.0)),vec3f(.47));
 return clamp((v-.412)*1.057+.405,vec3f(.0),vec3f(1.));
}
fn rainStreaks(pos:vec2f,id:f32)->f32{
 let p=vec2f(pos.x-pos.y*(.032+s.flags.z*.23),pos.y);
 let c=p.x/(8.+id*4.);
 let h=rand(vec2f(floor(c),id+1.));
 let speed=s.screen.z*(557.+h*571.)/(id+.91);
 let y=(p.y-speed)/(180.+id*71.)+h*5.03;
 let center=rand(vec2f(floor(y),floor(c)*.432));
 let stroke=(1.-smoothstep(.018,.11,abs(fract(c)-center)))*smoothstep(.964-.043*s.sky.w,.995,fract(y));
 return h*stroke;
}
@fragment fn fs(@builtin(position) pos:vec4f)->@location(0) vec4f{
 let p=vec2i(pos.xy);let d=dist(p);
 let data=textureLoad(tex,p,0);
 let material=textureLoad(nor,p,0);
 let n=normalize(eye(2.*material.rgb-1.));
 let v=vec3f((pos.xy*2.-s.screen.xy)/(s.screen.y*s.eye.w),1.)*d;
 var color=data.rgb;
 let seed=rand(pos.xy+s.j.w*vec2f(5.311,9.217));
 if(s.screen.w>.5){
  let l=sample(p-vec2i(1,0));let r=sample(p+vec2i(1,0));
  let u=sample(p-vec2i(0,1));let b=sample(p+vec2i(0,1));
  let contrast=abs(luma(l-r))+abs(luma(u-b));
  color=mix(color,(l+r+u+b)*.25,select(.421,.142,s.screen.w>1.5)*smoothstep(.081,.345,contrast*inverseSqrt(.164+luma(color))));
  if(d<97.){
   let ao=occlusion(p,v,n,seed);
   color*=mix(vec3f(ao),vec3f(1.),vec3f(.0,.044,.102));
  }
  if(data.a>.051&&material.w<.57&&d<74.){
    let hit=trace(v,n,material.w,seed);
    let k=hit.w*data.a;
    let attenuation=select(1.09,1.48,n.y<-.48&&s.flags.w>.09);
    color=color*max(.154,1.-k*attenuation)+hit.rgb*k;
  }
  if(s.j.z>.5){
   let lo=min(min(l,r),min(u,b));let hi=max(max(l,r),max(u,b));
   color=reprojection(pos.xy,v,color,.25*(l+r+u+b),lo,hi);
  }
 }
 let off51=s.eye.xy-vec2f(-548.47,389.77);
 let hall51=vec2f(dot(off51,vec2f(.022998,-.999735)),dot(off51,vec2f(.999735,.022998)));
 let dry51=s.eye.z<7.98&&hall51.y<13.13&&((hall51.y>.0&&abs(hall51.x-1.35)<5.76)||(hall51.y>2.58&&abs(hall51.x+6.254)<3.54));
 let shelter11=dry51||s.flags.x>=4.||(abs(s.eye.y+904.16)<1.964&&s.eye.x>154.1&&s.eye.x<166.92&&s.eye.z<22.626);
 if(s.sky.w>.015&&d>1.34&&(!shelter11||d>select(18.,5.7,s.flags.x>=4.))){
  let r=rainStreaks(pos.xy,0.)+.59*rainStreaks(pos.xy*1.391+71.53,1.);
  color+=vec3f(.65,.782,.927)*(.066+.241*s.sky.x)*s.sky.w*r*select(1.,.224,shelter11);
 }
 return vec4f(color,d);
}
