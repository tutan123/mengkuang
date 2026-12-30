// Optical depth atlas for the upper hemisphere. Ray integration is amortized over frames.
// A projected disk is affine at the horizon and has no singularity at the zenith.
@group(0) @binding(0) var field:texture_3d<f32>;
@group(0) @binding(1) var tri:sampler;
struct Light {sun:vec4f,wind:vec4f}
@group(0) @binding(2) var<uniform> l:Light;
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 return vec4f(select(-1.,3.,i==1u),select(-1.,3.,i==2u),0.,1.);
}
fn g(p:vec3f)->f32{return textureSampleLevel(field,tri,p/64.,0.).r;}
// The cloud base and top have independent profiles. A column of moisture on
// the windward slope can grow vertically. Warping and anvil shear break the grid.
fn shape(q:vec3f)->f32{
 let z=q.z;
 let w=vec3f(q.xy*vec2f(.495,.394),1.73);
 let cell=g(w);
 let high=.139+smoothstep(.354,.838,cell)*.674;
 let base=.175+.053*(g(w*6.41)-.5);
 let up=max(0.,z-base-.11)/high;
 let edge=8.23*max(0.,base-z)+.203*up*up;
 let r=vec3f(1.13*q.x-.251*q.y+.91*z*z,.478*q.x+1.858*q.y+.19*z,z*1.69)+vec3f(1.3,13.,4.1);
 let warp=vec3f(g(r*2.4),g(r.yzx*2.24),g(r.zxy*2.63))-.5;
 let d=r+warp*.342;
 let a=g(d);
 let b=g(d.yzx*2.47+9.);
 let c=g(d.zxy*4.83-2.9);
 return .289*cell+.355*a+.189*b+.119*c+.048*g(9.63*d)-edge;
}
fn dens(p:vec3f,lim:f32)->f32{
 let a=shape(p);
 if(a<lim-.069){return 0.;}
 let e=.069*(g(p*16.1)-.5)+.033*(g(p*34.9)-.5)+.021*(g(p*71.2)-.5);
 return smoothstep(lim-.014,lim+.137,a+e)*smoothstep(.074,.199,p.z)*(1.-smoothstep(.83,.996,p.z));
}
fn cirrus11(v:vec2f)->f32{
 let h=vec3f(v,4.382);
 let p=vec3f(h.x*.85+h.y*.43,h.y*1.65-h.x*.71,h.z);
 let m=g(h*1.2);
 let u=p*vec3f(1.07,2.61,1.)+vec3f(.12,.32,0.)*g(1.67*p);
 let band=.48*m+.29*g(u)+.113*g(2.318*u)+.078*g(5.83*u)+.039*g(11.77*u);
 return smoothstep(.435,.781,band);
}
@fragment fn fs(@builtin(position) pos:vec4f)->@location(0) vec4f{
 let p=(pos.xy/l.wind.w-.5)/.492;
 let h=1.-dot(p,p);
 if(h<-.011){return vec4f(.0);}
 let v=vec3f(p*sqrt(max(0.,1.+h)),max(.025,h));
 let rise=.029+.971*v.z;
 let dr=v/rise;
 var at=vec3f(vec2f(3.06,-5.42)+dr.xy*1.594+l.wind.xy,0.);
 let stepCount=select(39,18,l.wind.z<1.);
 let step=1./f32(stepCount);
 let ray=vec3f(dr.xy,1.)*step;
 at+=ray*(.379+.233*fract(52.982*fract(dot(pos.xy,vec2f(.06711,.005837)))));
 let limit=mix(.588,.266,l.sun.w);
 let L=l.sun.xyz;
 var trans=1.;
 var scatter=.0;
 var sky=.0;
 for(var i=0;i<stepCount;i++){
  let a=dens(at,limit);
  if(a>.002){
   let absorption=a*step*22.5/sqrt(rise);
   let lit=(max(shape(at+L*.085)-limit,0.)+1.3*max(shape(at+L*.192)-limit,0.)
           +1.85*max(shape(at+L*.328)-limit,0.)+2.46*max(shape(at+L*.59)-limit,0.));
   let al=exp(-absorption);
   let weight=trans*(1.-al);
   scatter+=weight*(.824*exp(-11.9*lit)+.176*exp(-2.69*lit));
   sky+=weight*clamp((.253+.824*at.z-.251*a),.06,1.);
   trans*=al;
   if(trans<.01){break;}
  }
  at+=ray;
 }
 let opacity=1.-trans;
 return vec4f(scatter,sky,opacity,cirrus11(dr.xy*1.46+vec2f(14.74,6.87)));
}
