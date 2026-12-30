// The history stores pre-exposure HDR + previous linear Z. Geometry reprojects via
// the previous camera. Widen colour bounds slightly for subpixel lines, reject motion.
@group(0) @binding(5) var history:texture_2d<f32>;
fn reprojection(pos:vec2f,v:vec3f,C:vec3f,avg:vec3f,lo:vec3f,hi:vec3f)->vec3f{
 let cs=s.dir.xy;let ps=s.prevDir;
 let loc=vec3f(cs*(s.dir.z*v.z-s.dir.w*v.y)+vec2f(cs.y,-cs.x)*v.x,-s.dir.z*v.y-s.dir.w*v.z);
 let p=s.eye.xyz-s.prevEye.xyz+loc;
 let along=dot(p.xy,ps.xy);
 let prevZ=along*ps.z-p.z*ps.w;
 let proj=vec2f(p.x*ps.y-p.y*ps.x,-along*ps.w-p.z*ps.z);
 let q=s.screen.xy*.5+proj*(.5*s.prevEye.w*s.screen.y/max(.01,prevZ));
 if(prevZ<.08||any(q<vec2f(.5))||any(q>s.screen.xy-.5)){return C;}
 let prior=textureSampleLevel(history,samp,q/s.screen.xy,0.);
 let z=textureLoad(history,vec2i(q),0).w;
 let diff=min(abs(prior.w-prevZ),abs(z-prevZ))/(.061+.018*prevZ);
 let edge=smoothstep(.25,1.63,diff);
 let speed=distance(q,pos);
 let k=mix(.881,.647,smoothstep(.06,14.2,speed))*(1.-.953*edge);
 let width=max((hi-lo)*.731,vec3f(.005))+abs(avg-C)*.45;
 let radiance=clamp(prior.rgb,min(lo,C)-width*.25,max(hi,C)+width*.25);
 let change=abs(luma(radiance)-luma(C))/(.079+luma(C)+luma(avg));
 return mix(C,radiance,k*(1.-.525*smoothstep(.31,.76,change)));
}
