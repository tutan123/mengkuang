 if(part==15&&carControls.w>.5){
   mat3 axes=mat3(carGrade.xyz,carWheel.xyz,carControls.xyz);
   vec3 localN=vehicleNormal;
   if(ext.x>=100.&&abs(ext.y)>255.){
    uint bits=uint(abs(ext.y));
    vec3 dp=vec3(uvec3(bits,bits>>8u,bits>>16u)&uvec3(255u))-128.;
    p+=.001*dp*(ext.y<0.?carWheel.w:carGrade.w);
   }
   if(ext.x>=100.&&ext.y==45.){
    mat2 bend=rot11((1.-carGrade.w)*smoothstep(-.139,.219,p.x)*.258);
    p.xy=vec2(.323,0.)+bend*(p.xy-vec2(.323,0.));localN.xy=bend*localN.xy;
   }
   p=carOffset.xyz+axes*p;normalT=normalize(axes*localN);
   data=vec2(ext.x,4096.+carOffset.w+(ext.x<100.?32.*carGrade.w:0.));
 }else if(part==15){
  vec3 n=vehicleNormal;
  int id=int(ext.y+.5);
  if(id>0){
   vec3 axis=vec3((id>=3?1.:-1.)*carWheel.y,(id%2==0?1.:-1.)*carWheel.w,carWheel.z);
   mat2 roll=rot11(-carWheel.x),steer=rot11(id>=3?carControls.x:0.);
   p-=axis;p.xz=roll*p.xz;p.xy=steer*p.xy;p+=axis;
   n.xz=roll*n.xz;n.xy=steer*n.xy;
  }
  vec3 up=normalize(vec3(-carGrade.xy,1.)),front=normalize(vec3(1.,0.,carGrade.x));
  mat3 axes=mat3(front,cross(up,front),up);
  p=axes*p;n=axes*n;
  mat2 spin=rot11(carOffset.w);
  p.xy=spin*p.xy;p+=carOffset.xyz;
  normalT=vec3(spin*n.xy,n.z);
  data=vec2(ext.x,carGrade.z+32.*carGrade.w);
 }
