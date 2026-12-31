 if(part==15&&carControls.w>=1.5){
   int row=int(carControls.w-2.);
   int tag=int(ext.x);
   int a=(tag&31)*3,b=((tag>>5)&31)*3;
   float w=float((tag>>10)&127)/127.;
   vec4 x=mix(joint15(a,row),joint15(b,row),w);
   vec4 y=mix(joint15(a+1,row),joint15(b+1,row),w);
   vec4 z=mix(joint15(a+2,row),joint15(b+2,row),w);
   mat3 axes=mat3(carGrade.xyz,carWheel.xyz,carControls.xyz);
   vec4 h=vec4(p,1.);
   p=carOffset.xyz+axes*vec3(dot(h,x),dot(h,y),dot(h,z));
   normalT=axes*vec3(dot(vehicleNormal,x.xyz),dot(vehicleNormal,y.xyz),dot(vehicleNormal,z.xyz));
   int code=int(abs(ext.y));
   vec3 dye=joint15(51+((tag>>17)&15),row).rgb;
   localPos11=vec3(ivec3(code,code>>8,code>>16)&ivec3(255))/255.*dye;
   vec2 xy=vec2(.0);
   if(ext.y<0.){
    int grid=code-1;
    xy=vec2(float(grid&4095),float(grid>>12))/4095.;
    localPos11=joint15(63,row).rgb;
   }
   data=vec2(300.+xy.x,4096.+xy.y*256.);
 }else if(part==15&&carControls.w>.5){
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
  int id=int(round(ext.y));
  if(id==-1&&carGrade.w<.5)p=vec3(0.);
  if(id<=-11)localPos11=vec3(float((-id-11)%2),float((-id-11)/2),carControls.z);
  if(id>0){
   vec3 axis=vec3((id>=3?1.:-1.)*carWheel.y+carControls.y,(id%2==0?1.:-1.)*carWheel.w,carWheel.z);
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
