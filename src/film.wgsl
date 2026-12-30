// Optical bloom in linear light, tone mapping and a deliberately slight film grain.
struct S{eye:vec4f,dir:vec4f,sun:vec4f,side:vec4f,up:vec4f,sky:vec4f,screen:vec4f,flags:vec4f,
 prevEye:vec4f,prevDir:vec4f,j:vec4f,lens:vec4f}
@group(0) @binding(0) var original:texture_2d<f32>;
@group(0) @binding(1) var linear:sampler;
@group(0) @binding(2) var<uniform> s:S;
@group(0) @binding(3) var small:texture_2d<f32>;
@group(0) @binding(4) var large:texture_2d<f32>;
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 return vec4f(select(-1.,3.,i==1u),select(-1.,3.,i==2u),0.,1.);
}
fn src(q:vec2f)->vec3f{return textureSampleLevel(original,linear,q,0.).rgb;}
fn blur(q:vec2f,step:vec2f)->vec3f{
 var a=src(q)*.19;
 for(var i=0;i<9;i++){
  let t=f32(i)*.69813;
  let dis=vec2f(cos(t),sin(t))*step;
  a+=src(q+dis)*.09;
 }
 return a;
}
fn y(c:vec3f)->f32{return dot(c,vec3f(.24,.68,.08));}
@fragment fn bloom(@builtin(position) pos:vec4f)->@location(0) vec4f{
 let uv=pos.xy/ceil(s.screen.xy*.25);
 let c=blur(uv,vec2f(1.84)/s.screen.xy);
 let light=y(c);
 let soft=smoothstep(.11+.48*s.sky.x,.68+.57*s.sky.x,light);
 return vec4f(c*soft,1.);
}
@fragment fn diffuse(@builtin(position) pos:vec4f)->@location(0) vec4f{
 let uv=pos.xy/ceil(s.screen.xy*.0625);
 return vec4f(blur(uv,vec2f(12.25)/s.screen.xy),1.);
}
fn film(c:vec3f)->vec3f{
 // Compensate for lost direct sunlight. Deep storm and night exposures remain separate.
 let meter=1.+.779*s.sky.x*smoothstep(.54,.95,s.sky.z)*(1.-.694*s.sky.w)*(1.-.59*s.flags.y);
 let x=max(vec3f(.0),c*meter*mix(1.079,1.098,s.sky.x));
 let shoulder=x*(1.946*x+.24)/(x*(1.966*x+1.20)+.191);
 let t=mix(shoulder,vec3f(y(shoulder)),.031);
 let v=pow(max(t,vec3f(.0)),vec3f(.474));
 return clamp((v-.412)*(1.066+.062*s.sky.x*s.sky.z)+.401,vec3f(.0),vec3f(1.));
}
// INCLUDE focus11.wgsl
@fragment fn finish(@builtin(position) pos:vec4f)->@location(0) vec4f{
 let uv=pos.xy/s.screen.xy;
 let p=vec2i(pos.xy);
 var c=textureLoad(original,p,0).rgb;
 if(s.screen.w>1.5&&all(pos.xy>vec2f(1.))&&all(pos.xy<s.screen.xy-1.)){
  let edges=src(uv+vec2f(1.,.0)/s.screen.xy)+src(uv-vec2f(1.,.0)/s.screen.xy)+
      src(uv+vec2f(.0,1.)/s.screen.xy)+src(uv-vec2f(.0,1.)/s.screen.xy);
  c+=clamp(.137*(c-.25*edges),-.08*c,.093*c);
 }
 if(s.screen.w>.5){
  let d=vec2f(3.21)/s.screen.xy;
  let near=.25*(textureSampleLevel(small,linear,uv+d,0.).rgb+textureSampleLevel(small,linear,uv-d,0.).rgb
    +textureSampleLevel(small,linear,uv+d*vec2f(1,-1),0.).rgb+textureSampleLevel(small,linear,uv+d*vec2f(-1,1),0.).rgb);
  let wide=textureSampleLevel(large,linear,uv,0.).rgb;
  c+=(near*.54+wide*.46)*mix(.286,.052,s.sky.x);
 }
 c=aperture11(c,p)*exp2(s.lens.z);
 let screen=uv-.5;
 let vign=1.-.258*dot(screen,screen);
 let grain=fract(52.982*fract(dot(pos.xy,vec2f(.06711,.005837))))-.5;
 return vec4f(film(c*vign)+grain*.0043,1.);
}
