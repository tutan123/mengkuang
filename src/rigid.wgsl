// Per-instance tilt is fitted to all four probe points on the terrain.
struct Rigid{
 @location(0) p:vec3f,@location(1) id:vec2f,@location(3) n:vec3f,
 @location(4) offset:vec4f,@location(5) grade:vec4f,@location(6) wheel:vec4f,@location(7) controls:vec4f
}
fn rotZ(a:f32)->mat2x2f{return mat2x2f(cos(a),sin(a),-sin(a),cos(a));}
fn vehicleVertex(v:Rigid)->Out{
 var p=v.p;
 var n=v.n;
 if(v.controls.w>.5){
  let axes=mat3x3f(v.grade.xyz,v.wheel.xyz,v.controls.xyz);
  if(v.id.x>=100.&&abs(v.id.y)>255.){
   let bits=u32(abs(v.id.y));
   let dp=vec3f(vec3u(bits, bits>>8u, bits>>16u)&vec3u(255u))-128.;
   p+=dp*.001*select(v.grade.w,v.wheel.w,v.id.y<0.);
  }
  if(v.id.x>=100.&&v.id.y==45.){
   let bend=rotZ((1.-v.grade.w)*smoothstep(-.139,.219,p.x)*.258);
   let pivot=vec2f(.323,0.);
   p=vec3f(pivot+bend*(p.xy-pivot),p.z);n=vec3f(bend*n.xy,n.z);
  }
  p=v.offset.xyz+axes*p;n=normalize(axes*n);
  return Out(project(p),p,vec2f(v.id.x,v.offset.w+select(0.,32.*v.grade.w,v.id.x<100.)),16u,n,v.p);
 }
 let id=i32(v.id.y+.5);
 if(id>0){
   let o=vec3f(select(-1.,1.,id>=3)*v.wheel.y,select(-1.,1.,id%2==0)*v.wheel.w,v.wheel.z);
   let roll=rotZ(-v.wheel.x);
   let steer=rotZ(select(.0,v.controls.x,id>=3));
   let r=roll*(p-o).xz;
   p=o+vec3f(steer*vec2f(r.x,p.y-o.y),r.y);
   let nr=roll*n.xz;
   n=vec3f(steer*vec2f(nr.x,n.y),nr.y);
 }
 let uv=rotZ(v.offset.w);
 let tilt=normalize(vec3f(-v.grade.xy,1.));
 let f=normalize(vec3f(1.,.0,v.grade.x));
 let axes=mat3x3f(f,cross(tilt,f),tilt);
 p=axes*p;n=axes*n;
 p=vec3f(uv*p.xy,p.z)+v.offset.xyz;
 n=vec3f(uv*n.xy,n.z);
 return Out(project(p),p,vec2f(v.id.x,v.grade.z+32.*v.grade.w),15u,n,v.p);
}
@vertex fn vehicle(v:Rigid)->Out{return vehicleVertex(v);}
@vertex fn vehicleCast(v:Rigid)->@builtin(position) vec4f{
 return vec4f(shadowpos(vehicleVertex(v).w-s.eye.xyz),1.);
}
