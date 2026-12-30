// A circle of confusion projected onto a 36 mm wide full-frame sensor.
// Distances are view-axis metres and defocus is measured in output pixels.
@group(0) @binding(5) var distance11:texture_depth_2d;
fn lensZ11(p:vec2i)->f32{
 return .09/max(.00002,1.00002-textureLoad(distance11,clamp(p,vec2i(0),vec2i(s.screen.xy)-1),0));
}
fn nearMedian11(p:vec2i)->f32{
 let a=lensZ11(p+vec2i(-2,0));let b=lensZ11(p);let c=lensZ11(p+vec2i(2,0));
 return max(min(a,b),min(max(a,b),c));
}
fn aperture11(color:vec3f,p:vec2i)->vec3f{
 if(s.lens.y<.5||s.screen.w<.5){return color;}
 var aim=s.lens.x;
 if(aim<0.){
  let m=vec2i(.5*s.screen.xy);
  let l=nearMedian11(m-vec2i(0,2));let t=nearMedian11(m);let r=nearMedian11(m+vec2i(0,2));
  aim=max(.37,max(min(l,t),min(max(l,t),r)));
 }
 let f=clamp(s.lens.w,10.,112.)*.001;
 let focus=f*f*.5*s.screen.x/(.036*s.lens.y*max(.14,aim-f));
 let z0=lensZ11(p);
 let signedR=focus*(1.-aim/z0);
 let limit=min(25.,.011*s.screen.x);
 let radius=clamp(abs(signedR),0.,limit);
 if(radius<.44){return color;}
 let taps=select(12,28,s.screen.w>1.5);
 var dir=vec2f(1.,0.);
 let step=mat2x2f(-.737369,.67549,-.67549,-.737369);
 var sum=color*.783;var weight=.783;
 for(var i=0;i<taps;i++){
  let t=sqrt((f32(i)+.61)/f32(taps));
  dir=step*dir;
  let offset=dir*radius*t;
  let q=vec2f(p)+.5+offset;
  let z=lensZ11(vec2i(q));
  let other=focus*(1.-aim/z);
  let cover=smoothstep(t*radius-1.02,t*radius+.39,abs(other));
  let behind=smoothstep(.013,.036,(z-z0)/z0);
  let same=1.-smoothstep(.027,.14,abs(z-z0)/z0);
  let cross=select(.0,.82,signedR*other>.0);
  let w=mix(cover*mix(cross,1.,behind),1.,same);
  let a=src(q/s.screen.xy);
  let pixelLight=(1.+.29*smoothstep(.34,1.67,y(a)))*w;
  sum+=pixelLight*a;weight+=pixelLight;
 }
 return mix(color,sum/weight,smoothstep(.47,1.39,radius));
}
