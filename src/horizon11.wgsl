// Urban horizon field. The ground, roof and crown heights stay in town coordinates,
// so an off-screen building does not disappear from glass as the camera pans.
@group(1) @binding(12) var districtSky11:texture_2d<f32>;
fn skylineUV11(q:vec2f)->vec2f{return (q+vec2f(912.,1592.))/2048.;}
fn horizon11(p:vec2f)->vec4f{
 let t=textureSampleLevel(districtSky11,tex,skylineUV11(p),0.);
 return vec4f(t.xyz*153.-16.,t.w);
}
fn skylineBorder11(p:vec2f)->f32{
 let t=abs(skylineUV11(p)-.5);
 return select(1.-smoothstep(.443,.491,max(t.x,t.y)),0.,s.flags.x<0.);
}
fn farShadow11(p:vec3f,n:vec3f)->f32{
 let l=s.sun.xyz;
 let pre=p+vec3f(n.xy*1.599,max(.513,n.z*.468));
 var r=1.682;
 var cover=.0;
 for(var j=0;j<13;j++){
  let t=pre+r*l;
  let h=horizon11(t.xy);
  let body=smoothstep(.436,1.61+.027*r,h.y-t.z);
  let foliage=smoothstep(.76,2.724+.023*r,h.z-t.z);
  cover=max(cover,max(body,foliage*.67));
  if(cover>.975){break;}
  r=r*1.319+1.52;
 }
 return 1.-cover;
}
fn reflectedStreet11(p:vec3f,n:vec3f,r:vec3f,lit:vec3f)->vec3f{
 if(r.z>.715||r.z<-.451){return lit;}
 var d=1.391;
 let start=p+n*select(1.113,.24,n.z>.79);
 let smoothReturn12=select(1.,.63,n.z>.79);
 var result=lit;
 for(var i=0;i<15;i++){
  let t=start+r*d;
  let h=horizon11(t.xy);
  let delta=h.y-t.z;
  let tree=min(h.z-t.z,t.z-h.x-1.023);
  if(delta>0.||tree>0.){
   let near=1.-smoothstep(52.,137.,d);
   let cell=vec2f(dot(t.xy,vec2f(-r.y,r.x))*.301,(t.z-h.x)*.315);
   let face=abs(fract(cell)-.5);
   let window=(1.-smoothstep(.169,.34,max(face.x,face.y)))*smoothstep(2.5,4.,h.y-h.x);
   let tint=hash(floor(cell));
   let glow=vec3f(.648,.368,.143)*smoothstep(.638,.756,tint)*window;
   let brick=vec3f(.143,.134,.126)*(.673+.548*tint)*mix(1.,.321,window);
   let shade=vec3f(.019,.043,.016)*(.631+.913*noise(t.xy*.769));
   let summer=select(brick,shade,tree>delta+.515);
   let factor=near*smoothstep(.0,(.927+.026*d)/smoothReturn12,max(delta,tree));
   let lighting=mix(.019*summer+glow,summer,s.sky.x);
   result=mix(lit,lighting,factor*.906);break;
  }
  d=d*1.238+1.21;
 }
 return result;
}
