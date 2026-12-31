const vert=`#version 300 es
precision highp float;
layout(location=0)in vec3 vert;
uniform highp sampler2D joints15;
vec4 joint15(int j,int row){return texelFetch(joints15,ivec2(j,row),0);}
layout(location=1)in vec2 ext;
layout(location=2)in vec4 instance;
layout(location=3)in vec3 vehicleNormal;
layout(location=4)in vec4 carOffset;
layout(location=5)in vec4 carGrade;
layout(location=6)in vec4 carWheel;
layout(location=7)in vec4 carControls;
mat2 rot11(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
uniform int part,pass,walking;
uniform vec3 origin;
uniform vec2 scale;
uniform mat3 view,sun;
uniform vec3 weather10;uniform vec4 eye7;uniform float shadowSize,lens6;
out vec3 pos;
out vec2 data;
out vec3 ls;
out vec3 normalT;
out vec3 localPos11;
void main(){
 if(part==13){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,.9999999,1.);return;}
 localPos11=vert;vec3 p=vert;data=ext;normalT=vec3(0.,0.,1.);
 if(part==17&&fract(ext.x)>0.){
  uint b=uint(fract(ext.x)*65536.)-1u;
  vec2 a=vec2(b%128u,b/128u)*(2./127.)-1.;
  float z=1.-abs(a.x)-abs(a.y);
  normalT=normalize(vec3(z<0.?(1.-abs(a.yx))*sign(a):a,z));
  data=vec2(floor(ext.x),2.);
 }
 if(part==0){
    p=vec3(float(gl_VertexID%937)*25.-10200.,float(gl_VertexID/937)*25.-3350.,vert.x);
    data=vert.yz;
 }
 if(part==5){
   if(instance.w<=0.){gl_Position=vec4(2,2,2,1);return;}
   float n=fract(dot(instance.xy,vec2(.121,.719)));
   float a=n*6.28,c=cos(a),s=sin(a);
   mat2 rot=mat2(c,s,-s,c);
   p.xy=rot*p.xy*(.81+.39*n);
   p.z=vert.z*(.88+.23*fract(instance.x*.83));
   p=instance.xyz+p*instance.w;
   p.xy+=vec2(.075,.043)*weather10.y*min(instance.w,12.)*pow(max(vert.z,0.),2.)*(.47*sin(eye7.z*1.53+instance.x*.12)+.26*sin(eye7.z*2.4+instance.y));
   normalT=normalize(vec3(rot*vert.xy,vert.z-.61));
   data=vec2(n,ext.x);
 }
// INCLUDE rigid.glsl
 vec3 v=p-origin;
 vec3 vCam=view*v;
 vec3 w=(sun*v)/vec3(shadowSize,shadowSize,5000.);
 gl_Position=pass==1?vec4(w,1.):vec4(vCam.xy*scale,-vCam.z/min(32000.,max(850.,shadowSize*2.)),1.);
 if(walking==1&&pass!=1){
   float d=-vCam.z;
   float f=max(1.12,lens6*scale.y/scale.x);
   gl_Position=vec4(vCam.x*f*scale.x/scale.y,vCam.y*f,d*1.00004-.18,d);
 }
 pos=p;ls=w*.5+.5;
}`;
const frag=`#version 300 es
precision highp float; precision highp int;
precision highp sampler2DShadow;
in vec3 pos;
in vec2 data;
in vec3 ls;
in vec3 normalT;
in vec3 localPos11;uniform sampler2D console11;
uniform int part,pass,sel,mode,check;
uniform float shadowSize;
uniform vec3 sunlight;
uniform sampler2D imageTex,coverTex,atlas,signboard,contact11,habitat11,faces15;
uniform vec2 contactOrigin11;
uniform sampler2DShadow depthTex;
out vec4 color;
uniform int historic,walking,fused,clay;uniform vec3 origin;
uniform float cutoff;
bool inYard(vec2 p){
 if(p.x<210.||p.x>275.||p.y< -438.||p.y> -360.)return false;
 const vec2 poly[10]=vec2[10](vec2(265.793,-360.699),vec2(272.624,-371.97),vec2(274.081,-408.491),vec2(272.988,-429.802),vec2(268.343,-433.628),vec2(251.403,-435.54),vec2(216.977,-437.453),vec2(211.148,-434.584),vec2(210.465,-370.376),vec2(210.352,-361.61));
 bool hit=false;
 for(int k=0;k<10;k++){
  vec2 a=poly[k],b=poly[(k+1)%10];
  if((a.y>p.y)!=(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }
 return hit;
}
float hash(vec2 p){
 vec3 p3=fract(p.xyx*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
uniform vec4 eye7;float shadow(){
 if(min(ls.x,ls.y)<.001||max(ls.x,ls.y)>.999)return 1.;
 vec3 q=ls;if(eye7.w<.5)q.xy*=.5;q.z-=(.034+min(2.1,shadowSize*.0013))/10000.;
 if(eye7.w<.5)return texture(depthTex,q);float light=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)light+=texture(depthTex,q+vec3(float(i),float(j),0.)*(.84/2048.));
 return light/9.;
}
uniform highp sampler2DArray skins7;
uniform float cycling10;uniform vec3 weather10;
uniform vec4 sun7; // daylight, sunset, clouds, rain
 // canvas, time, quality
uniform mat3 view;
uniform vec2 scale;
uniform float lens6;
vec3 sky7(vec3 v){
 float h=clamp(v.z,0.,1.);
 vec3 rim=mix(vec3(.071,.108,.17),vec3(.824,.849,.86),sun7.x);
 vec3 zen=mix(vec3(.019,.033,.074),vec3(.254,.482,.695),sun7.x);
 rim=mix(rim,vec3(.967,.586,.331),sun7.y*.72);
 zen=mix(zen,vec3(.425,.486,.534)*(.2+.8*sun7.x),sun7.z);
 vec3 sky=mix(rim,zen,sqrt(h));
 vec2 p=v.xy/(.13+h)*1.41+eye7.z*weather10.y*vec2(.012,.006);
 float n=.52*noise(p)+.26*noise(2.9*p)+.13*noise(8.*p)+.09*noise(p*19.);
 sky=mix(sky,vec3(.948,.942,.927)*(.118+.87*sun7.x-.22*sun7.z),smoothstep(.38-.3*sun7.z,.79,n)*.88);
 return mix(sky,vec3(.78,.818,.827)*(.11+.89*sun7.x),weather10.x*.91)+vec3(1.,.88,.7)*pow(max(dot(v,sunlight),0.),35.)*.35*sun7.x*(1.-sun7.z);
}
uniform highp sampler2D skyline12,streetFrame12;
uniform vec4 prevEye12;
uniform mat3 prevBasis12;
uniform vec2 prevLens12;
// Short world-space march through the same terrain, roof and canopy heights
// as WebGPU. Outside the survey and at low quality keep the sky response.
vec3 urban12(vec3 p,vec3 n,vec3 r,vec3 env,float rough){
 if(eye7.w<.5||r.z>.68||r.z<-.45||rough>.65)return env;
 float t=1.8;
 vec3 start=p+n*(n.z>.7?.14:1.26);
 // The avenue has continuous shop fronts along two parallel building lines.
 // Intersect that corridor before the coarser town field to avoid steps in
 // the reflections when the march skips across a thin facade.
 float crossSt=p.y+486.86-.06*(p.x+336.);
 float sideways=r.y-.06*r.x;
 float dist12=(sign(sideways)*12.8-crossSt)/(abs(sideways)<.001?.001:sideways);
 float streetWeight=0.;
 if(prevEye12.w>0.&&n.z>.78&&abs(crossSt)<12.&&abs(p.x+336.)<80.&&dist12>0.){
  float depth12=clamp(dist12,2.,86.);
  vec3 q=start+r*depth12;
  vec3 view12=prevBasis12*(q-prevEye12.xyz);
  vec2 screen=.5+.5*prevLens12*view12.xy/max(-view12.z,.1);
  screen.y=1.-(1.-screen.y)*prevEye12.w;
  vec2 edge=min(screen,1.-screen);
  streetWeight=smoothstep(.02,.145,min(edge.x,edge.y))*smoothstep(.6,3.,-view12.z)
   *(1.-smoothstep(53.,80.,abs(p.x+336.)))*(1.-smoothstep(7.,12.,abs(crossSt)))
   *smoothstep(.15,1.2,q.z-prevEye12.z)*(1.-smoothstep(11.,22.,q.z-p.z));
  if(streetWeight>.01){
   vec2 blur=vec2(.00091,.0042)*(.55+rough*6.);
   vec3 local=.5*textureLod(streetFrame12,screen,0.).rgb
      +.25*(textureLod(streetFrame12,screen+blur,0.).rgb+textureLod(streetFrame12,screen-blur,0.).rgb);
   env=mix(env,local*(1.+.49*(1.-sun7.x)),streetWeight*.86);
   if(streetWeight>.97)return env;
  }
 }
 for(int i=0;i<10;i++){
  vec3 q=start+r*t;
  vec2 uv=(q.xy+vec2(912.,1592.))/2048.;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.49)break;
  vec3 h=textureLod(skyline12,uv,0.).rgb*153.-16.;
  float wall=min(h.y-q.z,h.y-h.x-1.),crown=min(h.z-q.z,q.z-h.x-1.4);
  if(max(wall,crown)>.0){
   vec2 cell=vec2(dot(q.xy,vec2(-r.y,r.x))*.31,(q.z-h.x)*.309);
   float seed=hash(floor(cell));
   vec2 local=abs(fract(cell)-.5);
   float pane=1.-smoothstep(.12,.37,max(local.x,local.y));
   vec3 facade=mix(vec3(.42,.39,.36),vec3(.145,.20,.24),pane)*(.84+.23*seed);
   vec3 lit=pane*vec3(.94,.67,.31)*smoothstep(.61,.77,seed);
   vec3 tint=crown>wall+.51?vec3(.19,.26,.136)*(.68+.51*noise(q.xy)):facade;
   vec3 light=mix(tint*.091+(crown>wall+.51?vec3(0.):lit),tint,sun7.x);
   if(prevEye12.w>0.&&n.z>.78&&q.z>prevEye12.z-.4){
    vec3 prev=prevBasis12*(q-prevEye12.xyz);
    vec2 screen=.5+.5*prevLens12*prev.xy/max(-prev.z,.1);
    screen.y=1.-(1.-screen.y)*prevEye12.w;
    vec2 edge=min(screen,1.-screen);
    float vis=smoothstep(.015,.12,min(edge.x,edge.y))*smoothstep(1.,3.,-prev.z);
    if(vis>.01){
     vec2 radius=vec2(.00053,.006)*(.33+rough*4.);
     vec3 tap=textureLod(streetFrame12,screen,0.).rgb*.5;
     tap+=.25*(textureLod(streetFrame12,screen-radius,0.).rgb+textureLod(streetFrame12,screen+radius,0.).rgb);
     light=mix(light,tap*(1.+.37*(1.-sun7.x)),vis*.86);
    }
   }
   float mask=smoothstep(0.,1.98+.035*t,max(wall,crown))*(1.-smoothstep(41.,87.,t));
   return mix(env,light,mask*(1.-streetWeight)*(1.-smoothstep(.24,.68,r.z))*(1.-rough*.73));
  }
  t=t*1.34+1.36;
 }
 return env;
}
vec3 rain7(vec3 c){
 if(sun7.w<.025||walking!=1||part==15&&data.y>=4095.5)return c;
 vec2 p=gl_FragCoord.xy;p.x+=p.y*(.016+weather10.y*.16);
 float st=floor(p.x*.089),s=hash(vec2(st,3.));
 float i=fract((p.y+eye7.z*(435.+240.*s))/188.+s);
 return mix(c,vec3(.788,.843,.89),.23*sun7.w*s*step(.962-.066*sun7.w,i)*step(.902,fract(p.x*.089)));
}
void main(){
 if(part==13){
  float f=max(1.12,lens6*scale.y/scale.x);
  vec2 q=(gl_FragCoord.xy/eye7.xy*2.-1.)/f;
  vec3 ray=normalize(transpose(view)*vec3(q.x*scale.y/scale.x,q.y,-1.));
  color=vec4(rain7(sky7(ray)),1.);return;
 }


 if(part==15&&data.y>=4095.5&&(int(data.x+.5)==101||int(data.x+.5)==102)){
   vec2 dial=vec2((.5+(.021-localPos11.y)/.064)*.6,.5-(dot(localPos11.xz-vec2(.028,1.179),vec2(.9297765,.3681246))-.007)/.060);
   vec2 uv=int(data.x+.5)==102?vec2(.849-.290*localPos11.y/.068,.5-.982*localPos11.x/.1432):dial;
   vec3 led=texture(console11,clamp(uv,.002,.998)).rgb;
   color=vec4(led*(.82+.22*sun7.x)+.021,1.);return;
 }
 if(part==15&&data.y>=4191.&&(int(data.x+.5)==81||int(data.x+.5)==82)){
   bool phone=int(data.x+.5)==81;
   vec3 q=localPos11-(phone?vec3(.32,.167,1.122):vec3(.455,0.,1.143));
   float h=dot(q,vec3(.764842,0.,.644218));
   vec2 uv=phone?vec2(.672-q.y*4.639,.5-h/.148):vec2(.171875-q.y*5.055,.5-h/.052);
   color=vec4(texture(console11,uv).rgb,1.);return;
 }
 if(part==15&&data.y>=4095.5&&int(data.x+.5)==64){
   vec2 uv=clamp(vec2(.5-(localPos11.y+.144)/.305,.5-(localPos11.z-.941)/.19),vec2(.004),vec2(.996));
   color=vec4(texture(console11,uv).rgb,1.);return;
 }
 if((part==7||part==8||part==9)&&pos.x>126.6&&pos.x<136.&&abs(pos.y+1019.05)<20.)discard;
 if((part==1||part==4)&&int(data.x+.5)==${ids.get('HL-FA0FB7DE5')+1}&&sel!=int(data.x+.5))discard;



 if(fused==1&&abs(pos.x+97.)<30.&&pos.y> -583.&&pos.y< -491.&&(part==7||part==8||part==9))discard;
 if(cutoff<18000.&&part!=0&&part!=3&&pos.y>cutoff)discard;
 if(historic>0&&(part==0||part==3||part==5)&&inYard(pos.xy))discard;
 if(part==5&&data.y>=0.&&walking==0&&shadowSize<400.){
   float a=noise(pos.xy*12.+pos.z*7.4)*.68+.32*noise(pos.yz*4.+pos.x*1.7);
   if(a<.344)discard;
 }
 if(pass==1){color=vec4(1);return;}
 int id=part==1||part==4?int(data.x+.5):0;

 if(part==10)id=65001;if(pass==2){color=vec4(float(id%256),float(id/256),0.,255.)/255.;return;}
 vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
 if(part==17&&data.y>1.)normal=normalize(dot(normal,normalT)<0.?-normalT:normalT);
 float m=pos.z+63.;
 float closeup=1.-smoothstep(410.,1450.,shadowSize);
 float alt=1.-smoothstep(2200.,7500.,shadowSize);
 vec3 col;
 if(part==0){
   vec2 tc=(vec2(14400.-pos.y,pos.x+10200.)+5.)/vec2(17760.,23410.);
   float n=noise(pos.xy*.061);
   col=texture(coverTex,tc+(n-.5)*.00021).rgb;
   col*=.91+.112*n+.115*(noise(pos.xy*.42)-.5)*alt+.067*noise(pos.xy*.017);
   vec2 bio=(pos.yx+vec2(2920.,2100.)+3.)/4800.;
   float band=1.-smoothstep(.448,.497,max(abs(bio.x-.5),abs(bio.y-.5)));
   vec4 q=texture(habitat11,bio+(n-.5)*.001);
   vec3 field=mix(vec3(.439,.417,.275),vec3(.551,.383,.258),q.g);
   vec3 soil=mix(field,vec3(.164,.238,.113),smoothstep(.168,.743,q.r+.392*(n-.493)));
   col=mix(col,mix(soil,vec3(.581,.553,.507),smoothstep(.177,.702,q.b))*(.855+.277*n)*mix(1.,.49,q.w),band*.874);
   if(mode==1)col=texture(imageTex,vec2(data.x,1.-data.y)).rgb*1.07+vec3(.035,.033,.031);
   if(mode==2||mode==3){
    col=mix(vec3(.75,.802,.667),vec3(.32,.556,.467),smoothstep(42.,176.,m));
    col=mix(col,vec3(.18,.36,.35),smoothstep(166.,245.,m));
    col=mix(col,vec3(.72,.694,.526),smoothstep(245.,390.,m));
   }
   if(mode==2){
    float stepZ=max(fwidth(m),.045);
    float dist=abs(fract(m*.1+.5)-.5)*10.;
    float strength=1.-smoothstep(0.,stepZ*1.2,dist);
    float bold=step(.44,fract((m+25.)/50.))*step(fract((m+25.)/50.),.56);
    col=mix(mix(col,vec3(.98,.955,.848),.51),vec3(.112,.284,.24),(.44+.29*bold)*strength*(1.-smoothstep(3.,9.,stepZ)));
   }
 }else if(part==15){
   vec3 n=normalize(normalT);if(dot(normal,n)<0.)n=-n;normal=n;
   int k=int(data.x+.5),key11=int(data.y+.5)%32;
   // Perspective interpolation can place a 4096 tag a fraction below the exact integer.
   if(data.y<4095.5&&(k==1||k==16)){
    vec3 viewDir=normalize(origin-pos),R=reflect(-viewDir,normal);
    float f=pow(1.-clamp(abs(dot(viewDir,normal)),0.,1.),3.),range15=distance(origin,pos);
    vec3 env=mix(vec3(.085,.109,.124)*(.26+.74*sun7.x),sky7(R),smoothstep(-.145,.22,R.z));
    if(eye7.w>.5&&range15<64.)env=urban12(pos,normal,R,env,.115);
    color=vec4(vec3(.054,.087,.113)+env*(.51+.36*f),((k==1?.415:.597)+.31*f)*(.45+.55*smoothstep(.77,1.28,range15)));return;
   }else if(data.x>299.){
    col=localPos11;
    vec2 uv=vec2(data.x-300.,(data.y-4096.)/256.);
    if(uv.y>.001){
     vec2 xy=fract(uv*4.);
     float side=abs(xy.x-.5)+.067*smoothstep(.738,.928,xy.y);
     float ink=(1.-smoothstep(.195,.34,side))*smoothstep(.063,.26,xy.y)*(1.-smoothstep(.806,.953,xy.y));
     vec3 skin=textureLod(faces15,clamp(uv,.001,.999)*vec2(1.,1254./1942.),clamp(log2(max(.8,distance(origin,pos)*.573)),0.,4.)).rgb;
     col=mix(col,skin,ink);
    }
   }else if(data.y>=4095.5){
    if(k==70){
     vec3 viewDir=normalize(origin-pos);float f=pow(1.-clamp(abs(dot(normal,viewDir)),0.,1.),3.);
     bool coach=data.y>4351.;
     vec2 q=vec2(abs(localPos11.x)>3.8?localPos11.y:localPos11.x,localPos11.z)*vec2(39.,28.);
     vec2 pq=fract(q)-.5;
     float h=hash(floor(q));
     float wet=coach?sun7.w*(1.-smoothstep(.054,.19,length(pq)))*step(.46,h):0.;
     if(localPos11.x>3.8&&localPos11.z<2.05)wet*=.163;
     vec3 tint=vec3(.1,.167,.213)+.49*sky7(reflect(-viewDir,normal));
     float a=(.27+.37*f)*smoothstep(.24,1.13,distance(origin,pos));
     color=vec4(mix(tint,vec3(.52,.63,.72),wet),mix(a,.792,wet));return;
    }
    if(data.y>4191.&&k==9)k=13;
    if(key11>0&&k==0)k=46+key11;
    col=texelFetch(atlas,ivec2(k,143),0).rgb;
    if(k==100&&key11>0)col=mix(col,texelFetch(atlas,ivec2(46+key11%12,143),0).rgb,.78);
   }else if(k==9||k==10){
    int plate=int(localPos11.z+.5);
    vec2 offset=vec2(float(plate%4)*313.,1254.+86.*float(k==10?6+(plate/4)%2:plate/4));
    vec2 uv=(offset+1.+vec2(311.,84.)*localPos11.xy)/vec2(1254.,1942.);
    col=textureLod(faces15,uv,clamp(log2(max(1.,.9*distance(origin,pos))),.0,4.)).rgb;
   }else col=texelFetch(atlas,k==0?ivec2(key11,142):ivec2(k,141),0).rgb;
 }else if(part==12){col=mod(floor(data.x/vec3(65536.,256.,1.)),256.)/255.;}else if(part==1){
   bool roof=normal.z>.32;
   vec4 mat=texelFetch(atlas,ivec2(id%256,(roof?2:64)+id/256),0);
   int k=int(mat.a*255.+.5);
   col=mat.rgb;
   vec2 st=roof?pos.xy:vec2(dot(pos.xy,normalize(vec2(normal.y,-normal.x))),pos.z);
   col*=.88+.17*hash(vec2(float(id),2.))+.124*noise(st*.35);
   if(roof&&k>0&&k!=3&&k!=5&&k!=10){
      float line=fract(st.y*3.3);
      col*=1.+(.064*cos(st.x*34.)-.125*smoothstep(.82,1.,line))*closeup;
   }else if(!roof&&closeup>.3){
      vec2 brick=st*vec2(3.76,10.4);
      brick.x+=.5*floor(brick.y);
      vec2 b=fract(brick);
      if(k==2||k==5||k==6)col+=closeup*(.069*(hash(floor(brick))-.5)+.067*step(.91,max(b.x,b.y)));
   }
   if(!roof&&normal.z>-.32&&shadowSize<2700.&&shadowSize>550.){
     vec4 measurements=texelFetch(atlas,ivec2(id%256,198+id/256),0)*255.;
     float top=(measurements.x+256.*measurements.y)/80.-128.;
     float fz=max(2.25,measurements.z/48.),level=(top-pos.z)/fz;
     vec2 cell=vec2(st.x/(3.1+.8*hash(vec2(float(id),6.))),level);
     vec2 jamb=abs(fract(cell)-vec2(.5,.472));
     float frame=1.-smoothstep(.257,.274,max(jamb.x,jamb.y*.968));
     if(level>0.&&level*fz<measurements.w*.25&&frame>.001){
       vec3 glass=mix(vec3(.17,.235,.26),vec3(.38,.427,.4),hash(floor(cell)+float(id)));
       if(max(jamb.x,jamb.y*.968)>.235||jamb.x<.013||abs(jamb.y-.119)<.009)glass=mix(col,glass,.44);
       col=mix(col,glass,frame*.92);
     }
   }
   int flag=int(data.y+.5);
   if(check!=0&&flag!=0)col=flag>1?vec3(.85,.293,.225):vec3(.72,.434,.826);
   if(id==sel)col=mix(col,vec3(1.,.52,.15),.48);
 }else if(part==3){
   int k=int(data.x+.5);
   col=texelFetch(atlas,ivec2(k,1),0).rgb;
   if(k==64){
     col=mix(vec3(.19,.39,.4),vec3(.42,.61,.56),noise(pos.xy*vec2(.077,.027)));
     col+=.044*noise(pos.xy*vec2(2.,.22))*alt;
   }else if(k==73){
     col*=.93+.10*step(.49,fract(pos.x/8.));
   }else if(k<5||k==15||(k>64&&k<72)){
     col*=.91+.118*noise(pos.xy*.25)+.105*noise(pos.xy*2.7)*closeup;
     if(k==4||k==15)col*=1.-.12*closeup*step(.93,max(fract(pos.x*5.),fract(pos.y*9.)));
   }
 }else if(part==4){
   int k=int(data.y+.5);col=texelFetch(atlas,ivec2(k,0),0).rgb;
   if(k==4||k==6||k==7||k==8||k==13||k==30||k==37)col+=vec3(.049,.064,.07)*noise(pos.xy*.21+pos.z);
 }else if(part==5){
   if(data.y<0.)col=vec3(.32,.26,.17);
   else{
    float n=.45*data.y+.55*data.x;
    col=mix(vec3(.135,.282,.169),vec3(.49,.59,.226),n);
    col*=.84+.24*noise(pos.xy*2.21+pos.z*1.72)+.14*noise(pos.xy*.66+pos.z);
    normal=normalize(mix(normal,normalT,.68));
   }
 }else{
   int k=int(data.x+.5);col=texelFetch(atlas,ivec2(k,121+part),0).rgb;
   col*=.96+.079*noise(pos.xy*.82);
   if(part==11){vec2 delta=pos.xy-vec2(-335.940506,-509.600392);
 float sx=dot(delta,vec2(.9998977,.0143035)),sy=dot(delta,vec2(-.0143035,.9998977));
 vec2 uv7=vec2(-1.);
 if(abs(sy-1.7490)<.004 && sx>18.1 && sx<27.73&&pos.z>8.14&&pos.z<11.19){
 float u=(27.73-sx)/9.629999999999999,vv=(11.19-pos.z)/3.049999999999999;
 uv7=mix(mix(vec2(404.0,162.0),vec2(465.0,192.0),u),mix(vec2(406.0,211.0),vec2(466.0,244.0),u),vv);
 }
 if(abs(sy-1.7290)<.004 && sx>8.98 && sx<18.02&&pos.z>8.14&&pos.z<11.15){
 float u=(18.02-sx)/9.04,vv=(11.15-pos.z)/3.01;
 uv7=mix(mix(vec2(473.0,197.0),vec2(546.0,233.0),u),mix(vec2(474.0,242.0),vec2(550.0,278.0),u),vv);
 }
 if(abs(sy-1.7630)<.004 && sx>-16.07 && sx<-6.54&&pos.z>8.17&&pos.z<11.992){
 float u=(-6.54-sx)/9.530000000000001,vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2(709.0,316.0),vec2(832.0,374.0),u),mix(vec2(707.0,374.0),vec2(827.0,432.0),u),vv);
 }
 if(abs(sy-1.7790)<.004 && sx>-27.65 && sx<-16.14&&pos.z>8.17&&pos.z<11.992){
 float u=(-16.14-sx)/11.509999999999998,vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2(842.0,380.0),vec2(1010.0,464.0),u),mix(vec2(833.0,443.0),vec2(997.0,522.0),u),vv);
 }
 if(abs(sy-1.7900)<.004 && sx>-17.33 && sx<-8.74&&pos.z>6.321&&pos.z<8.079){
 float u=(-8.74-sx)/8.589999999999998,vv=(8.079-pos.z)/1.758000000000001;
 uv7=mix(mix(vec2(710.0,395.0),vec2(846.0,462.0),u),mix(vec2(709.0,419.0),vec2(842.0,485.0),u),vv);
 }
 if(abs(sy-1.7800)<.004 && sx>-21.36 && sx<-17.46&&pos.z>6.34&&pos.z<8.12){
 float u=(-17.46-sx)/3.8999999999999986,vv=(8.12-pos.z)/1.7799999999999994;
 uv7=mix(mix(vec2(853.0,465.0),vec2(907.0,495.0),u),mix(vec2(846.0,489.0),vec2(898.0,518.0),u),vv);
 }
 if(abs(sy-1.4100)<.004 && sx>-3.96 && sx<3.96&&pos.z>17.418&&pos.z<19.38){
 float u=(3.96-sx)/7.92,vv=(19.38-pos.z)/1.9619999999999997;
 uv7=mix(mix(vec2(580.0,101.0),vec2(681.0,137.0),u),mix(vec2(581.0,132.0),vec2(677.0,168.0),u),vv);
 }
 if(abs(sy-1.7200)<.004 && sx>-3.69 && sx<3.69&&pos.z>10.54&&pos.z<13.944){
 float u=(3.69-sx)/7.38,vv=(13.944-pos.z)/3.4040000000000017;
 uv7=mix(mix(vec2(601.0,225.0),vec2(650.0,246.0),u),mix(vec2(602.0,273.0),vec2(651.0,295.0),u),vv);
 }
 if(uv7.x>0.)col=textureLod(signboard,uv7/vec2(1280.,720.),0.).rgb;
   vec2 uv=abs(normal.z)>.65?pos.xy:(abs(normal.x)>.68?pos.yz:pos.xz);
   col*=.83+.14*noise(uv*.85)+.12*noise(uv*vec2(9.,1.3))+.08*noise(uv*35.);
 }else if(part==10){
     vec2 uv=abs(normal.z)>.65?pos.xy:(abs(normal.x)>.68?pos.yz:pos.xz);
     float grit=mix(noise(uv*30.),.5,smoothstep(.018,.086,length(fwidth(uv))));
     float stain=noise(uv*vec2(6.,.55));
     col*=.77+.18*noise(uv*1.3)+.17*grit+.112*stain;
     if(abs(normal.z)<.3){
       float foot=1.-smoothstep(7.37,7.92,pos.z);
       col*=1.-.48*foot*stain;
       if(k==70||k==139||k==207){
         vec2 b=uv*vec2(3.91,12.2);b.x+=.5*floor(b.y);
         col+=(.048*(hash(floor(b))-.5)+vec3(.11)*step(.92,max(fract(b.x),fract(b.y))))*(1.-smoothstep(.28,1.,length(fwidth(b))));
       }
     }
     if(k>=5&&k<=10&&k!=9)col+=vec3(.07,.09,.126)*(.45+.55*noise(uv*1.4));
   }
 }
 float d7=distance(origin,pos);
 vec3 V=walking==1?normalize(origin-pos):normalize(transpose(view)*vec3(0.,0.,1.));
 if(part==18){
  vec3 N=dot(normal,V)<0.?-normal:normal;
  vec3 ray=reflect(-V,N);
  vec2 q=vec2(pos.x+pos.y,pos.z);
  float dirt=smoothstep(.37,.84,noise(q*vec2(11.,.64))*.62+.38*noise(q*137.));
  float f=pow(1.-clamp(dot(N,V),0.,1.),5.);
  vec3 env=mix(vec3(.139,.156,.169)*(.31+.69*sun7.x),sky7(ray),smoothstep(-.18,.21,ray.z));
  if(eye7.w>.5&&distance(origin,pos)<78.)env=mix(env,urban12(pos,N,ray,env,.119),.89*(1.-smoothstep(39.,78.,distance(origin,pos))));
  float peak=pow(max(dot(ray,sunlight),0.),380.)*sun7.x*(1.-sun7.z);
  vec3 tint=vec3(.041,.092,.101)*(.13+.87*sun7.x)+env*vec3(.66,.76,.78)+vec3(1.5,1.33,1.17)*peak;
  color=vec4(tint,clamp((data.x>100.?.177:.137)+.64*f+.042*dirt+.108*peak,.09,.87));return;
 }
 if(part==3&&abs(pos.y+486.86-.06*(pos.x+336.))<4.51&&abs(pos.x+336.)<78.&&(int(data.x+.5)<=1||int(data.x+.5)==66||int(data.x+.5)==67))col=vec3(.421,.42,.426);
 float rough=.76,metal=0.,relief12=0.;
 vec3 geom12=normal;
 int key=int(data.x+.5);
 bool slab=abs(normal.z)>.7;
 bool road=part==17&&key==0||part==3&&(key<2||key==66||key==67)||part==11&&key==65;
 bool glass=part==17&&(key==11||key==12||key==77||key==78||key>=111&&key<=115||key==131||key==132||key==149||key==198)||(part==14&&key>=128&&key<133)||(part==11&&(key==29||key>=53&&key<=56||key==59))||(part==4&&(int(data.y+.5)==4||int(data.y+.5)==6));
 bool pool=part==11&&key==62||part==3&&key==64;
 bool roof12=part==17&&(key==91||key==99||key==125||key==133);
 bool steel12=roof12||part==17&&(key==62||key==116||key==110||key==124||key==32||key==85||key==86||key==84||key==8)||part==14&&(key==10||key==13);
 bool auto12=part==15&&data.y>=4095.5&&(key==100||key>=106&&key<=111||key==65||key==71||key==72||key==73||key==74||key==76||key==79||key==80||key==87||key==88||key==92);
 bool isAd=part==17&&(key>=16&&key<=23||key==73||key==80||key==88||key>=138&&key<=149)||part==11&&key>=67&&key<=79;
 if((part==17&&!glass&&!isAd||part==14||part==1||part==3&&key!=64||part==11&&!isAd&&!glass&&!pool||part>=6&&part<=10)&&closeup>.02&&d7<185.){
  bool brick=(part==10&&(key==70||key==139||key==207))||(part==17&&(key>=117&&key<=120||key>=179&&key<=182))||(part==1||part==14)&&!slab&&col.r>col.g*1.28;
  int id7=road?0:slab?1:brick?3:part==1?4:part==11&&key==48?2:5;
  vec3 t=slab?vec3(1,0,0):normalize(vec3(-normal.y,normal.x,0.));
  vec3 b=cross(normal,t);
  vec2 st=vec2(dot(pos,t),dot(pos,b));
  // Keep UVs stable as face normals vary over sloping roads.
  if(slab)st=pos.xy;
  vec2 map7=st/(road?4.73:brick?2.25:3.32);
  if(eye7.w>.5&&walking==1&&d7<56.&&!steel12&&!glass){
   int channel=id7%3;
   vec3 heights=texture(skins7,vec3(map7,float(26+id7/3))).rgb;
   vec3 mid=id7<3?vec3(118.,114.,150.):vec3(64.,126.,184.);
   vec3 gain=id7<3?vec3(.15,.085,.018):vec3(.062,.065,.032);
   relief12=clamp((heights[channel]*255.-mid[channel])*gain[channel],-1.,1.)*(1.-smoothstep(19.,56.,d7));
   map7+=vec2(dot(V,t),dot(V,b))*relief12*(brick?.0035:.0014)/max(.32,abs(dot(normal,V)));
  }
  vec3 base=texture(skins7,vec3(map7,float(id7*2))).rgb;
  vec3 detail=texture(skins7,vec3(map7,float(id7*2+1))).rgb;
  float weight=(1.-smoothstep(48.,176.,d7))*(slab?.83:.58);
  float g=noise(st*.27+2.*noise(st*.14));
  col*=1.+weight*((base-.504)*1.18+.15*(g-.54));
  col*=1.+.12*min(0.,relief12)+.055*relief12;
  rough=clamp(mix(.68,detail.b,weight)-.09*relief12,.12,.985);
  if(eye7.w>.5)normal=normalize(normal+weight*((detail.x-.5)*t+(detail.y-.5)*b)*1.82);
  if(part==8&&key==22){
   float seam=abs(fract((pos.x+91.0396)/.775+.5)-.5);
   col=vec3(.738,.561,.52)*(.957+.127*g+.12*(noise(st*154.)-.5)-.517*(1.-smoothstep(.002,.007,seam)));rough=.34;
  }
  if(part==7&&key==58&&abs(pos.x+89.)<34.&&abs(pos.y+536.)<48.){
   vec2 q=pos.xy/vec2(.138,.282);
   vec2 cell=q+vec2(0.,.5*floor(q.x));
   vec2 gap=min(fract(cell),1.-fract(cell))*vec2(.138,.282);
   float fade=1.-smoothstep(.025,.136,length(fwidth(pos.xy)));
   col=mix(vec3(.54,.52,.5),col,.23)*(.95+.25*(g-.5)+(.48*(hash(floor(cell))-.5)-.59*(1.-smoothstep(.0008,.0063,min(gap.x,gap.y))))*fade);
  }
  if(road){
    float seam=abs(fract(.082*st.x+.191*g+.029*noise(st*2.))-.5);
    float strip=pos.y+486.86-.06*(pos.x+336.);
    float tyre=abs(abs(abs(strip)-1.64)-.74);
    float lane7=step(abs(strip),4.6)*step(abs(pos.x+336.),86.);
    col*=vec3(.936,.965,.987)*(1.-lane7*(.094*exp(-tyre*tyre*6.)+.25*(1.-smoothstep(.06,.47,abs(abs(strip)-4.45)))));
    col*=.956+.086*g-.21*(1.-smoothstep(.0004,.0021,seam))*smoothstep(.42,.63,g)*weight;
    float chip=noise(st*vec2(.244,.185)+.08)+.042*noise(st*4.738);
    col*=(1.-.139*smoothstep(.649,.669,chip)*weight-.118*(1.-smoothstep(.001,.007,abs(chip-.65))))*(.934+.154*noise(st*vec2(.301,1.719)));
  }
 }
 if(closeup>.02&&d7<155.){
   float influence=1.-smoothstep(68.,155.,d7);
   if(slab&&(part==0||part==3&&key==70||part==17&&key==67)){
    vec2 uv=mat2(.67,.742,-.742,.67)*pos.xy*.324;
    vec3 dirt=texture(skins7,vec3(uv*1.78,16.)).rgb;
    vec3 grass=texture(skins7,vec3(uv,12.)).rgb*vec3(.587,.772,.383);
    float f=smoothstep(.32,.71,.78*noise(pos.xy*.136)+.22*noise(pos.xy*1.09));
    col=mix(col,mix(dirt,grass,f),.824*influence);
   }
   if(part==5&&data.y<0.){
    vec3 bark=texture(skins7,vec3(dot(pos.xy,vec2(-normal.y,normal.x)),pos.z,18.)).rgb;
    col=mix(col,bark*vec3(.875,.781,.718),influence);
   }
   if(part==17&&(key==168||key==169||key==172)){
    vec2 q=mat2(.999391,-.034893,.034893,.999391)*(pos.xy-vec2(153.,-1106.));
    float s=.6*noise(q*.34)+.4*noise(q*2.47);
    vec2 wear=vec2((abs(q.x)-50.67)*1.4,q.y*.432);
    float worn=smoothstep(.153,.837,exp(-.342*dot(wear,wear))*(.34+.954*s));
    float blade=texture(skins7,vec3(q*.531,12.)).g-.5;
    col=mix(key==169?vec3(.268,.43,.189):vec3(.181,.344,.159),vec3(.369,.386,.196),.62*worn)*(1.07+.319*(s-.5)+.427*blade);
   }
   if(steel12){
    vec2 uv=slab?pos.xy:vec2(abs(geom12.x)>.71?pos.y:pos.x,pos.z);
    uv*=roof12?vec2(.317,.281):vec2(.467);
    vec3 sheet=texture(skins7,vec3(uv,roof12?24.:22.)).rgb;
    vec3 arm=texture(skins7,vec3(uv,roof12?29.:28.)).rgb;
    float bare=(1.-smoothstep(.1,.44,sheet.r-sheet.b))*smoothstep(.38,.94,arm.r);
    metal=clamp(arm.b+.57*bare,.018,.89)*influence;
    col*=mix(1.,(.30+1.36*sheet.g)*(.56+.44*arm.r),influence);
    rough=mix(rough,clamp(arm.g-.32*bare-.16*weather10.z,.23,.942),influence);
    if(eye7.w>.5){
     vec2 det=texture(skins7,vec3(uv,roof12?25.:23.)).rg-.5;
     vec3 tangent=slab?vec3(1,0,0):abs(geom12.x)>.71?vec3(0,1,0):vec3(1,0,0);
     normal=normalize(geom12+(det.x*tangent+det.y*(slab?vec3(0,1,0):vec3(0,0,1)))*influence);
    }
   }
 }
 if(part==5&&data.y>=0.){
   float leaf=noise(pos.xy*11.+pos.z*6.4);
   col=mix(col,vec3(.121,.249,.135),.39)*(.65+.58*leaf+.11*noise(pos.xz*18.));
 }
 if(glass){rough=.098+.081*noise(vec2(pos.x+pos.y,pos.z)*vec2(1.9,.25));}
 if(auto12){rough=.216-.064*weather10.z;metal=.184;}
 if(pool){rough=.085;col=vec3(.539,.693,.167);normal=normalize(normal+vec3(noise(pos.xy*6.)-.5,noise(pos.xy*11.)-.5,0.)*.087);}
 bool wet=geom12.z>.71&&!glass&&!pool&&!steel12&&(road||part==3||part==11||part==17&&(key<6||key==129));
 float puddle=wet?weather10.z*(.23+.77*smoothstep(.32,.72,noise(pos.xy*.39)+noise(pos.xy*2.8)*.17-.081*relief12)):0.;
 if(wet){
  normal=normalize(mix(normal,geom12,puddle*.85));
  rough=mix(rough,.317,weather10.z*.71);
  col*=1.-.14*weather10.z;
 }
 rough=mix(rough,.093,puddle);col*=1.-.28*puddle;
 float sun=clamp(dot(normal,sunlight),0.,1.);
 float f=mix(1.,shadow(),alt);
 float day=sun7.x,night=1.-day;
 vec3 amb=mix(vec3(.124,.175,.254),vec3(.612,.663,.729),day)*(.823+.177*normal.z);
 vec3 direct=mix(vec3(.671,.602,.486),vec3(1.,.538,.236),sun7.y)*(1.-.92*sun7.z)*day;
 vec3 shade=amb+direct*sun*f+vec3(.104,.089,.067)*sun7.z*day;
 if(part==3&&abs(pos.x+369.)<1.58&&abs(pos.y+488.84)<4.65&&fract((pos.y+488.84)*1.23)<.47)col=mix(col,vec3(.82,.801,.73),.65+.19*noise(pos.xy*18.));
 if(part==0||part==3)shade*=.885+.115*f;
 if(part==5)shade+=.055*day;
 if(part==14){
   float grain8=noise(pos.xy*.29)+noise(pos.xy*2.7)*.51;
   if((abs(pos.y)>57.||abs(pos.x)>220.)&&abs(pos.y)<420.&&pos.z>1.&&col.g>col.r*1.02&&col.g>col.b)col=vec3(.195,.288,.152)*(.59+.53*grain8+.221*noise(pos.xy*5.));
   if(pos.z<.021&&abs(pos.x)<173.&&abs(pos.y)<119.)col=mix(vec3(.275,.324,.18),vec3(.495,.428,.342),smoothstep(.26,1.17,grain8));
   if(abs(pos.y+17.)<9.&&pos.z<.36)col*=.65+.34*noise(pos.xy*5.19);
  }
  if(part!=5&&pos.x>52.&&pos.x<253.&&abs(pos.y+1106.)<47.&&pos.z<26.){
   if(col.g>col.r*1.055&&col.g>col.b*1.08)col*=vec3(.54,.811,.66)*(.926+.117*noise(pos.xy*.54));
   if(col.r>col.g*1.4)col*=vec3(1.03,.71,.829);
  }
  if(clay==1)col=vec3(.798,.792,.766);
 vec3 a=col*shade;
 if(part==15&&clay==0&&data.y<4095.5){
   int l11=int(data.y+.5)/32;
   vec3 R=reflect(-V,normal);float f11=pow(1.-abs(dot(V,normal)),4.);
   vec3 env=mix(vec3(.117,.142,.148)*(.24+.76*day),sky7(R),smoothstep(-.163,.23,R.z));
   if(key==0||key==1||key==3||key==5||key==16){
    if(eye7.w>1.5&&d7<78.)env=urban12(pos,normal,R,env,.18);
    a=mix(a,env,.071+(key==1||key==3||key==16?.17:.0)+.44*f11);
    a+=direct*pow(max(.0,dot(R,sunlight)),154.)*.68;
   }
   if(l11>0&&(key==14||key==6))a+=col*(.22+.78*night);
   if(l11>0&&key==15)a+=col*(l11>=3?1.83:.5);
 }
 if(clay==0&&(glass||pool||steel12||auto12||puddle>.05)){
    vec3 ray=reflect(-V,normal);
    float fres=pow(1.-clamp(dot(normal,V),0.,1.),5.);
    float spec=pow(max(dot(ray,sunlight),0.),min(340.,2./max(.004,rough*rough)));
    vec3 refl=sky7(ray);
    refl=mix(vec3(.137,.159,.155)*(.32+.68*day),refl,smoothstep(-.095,.2,ray.z));
    if(walking==1&&d7<87.&&eye7.w>.5&&(glass||pool||auto12||steel12||puddle>.24)){
     float mask=(1.-smoothstep(43.,87.,d7))*(wet?smoothstep(.24,.79,puddle):1.);
     refl=mix(refl,urban12(pos,geom12,ray,refl,rough),mask);
    }
    float f0=glass?.187:pool?.12:wet?.161:auto12?.092:.049+.42*metal;
    float weight=(f0+(1.-f0)*fres)*(1.-rough*.69)*(wet?puddle:1.);
    a=mix(a,refl,clamp(weight,0.,.835))+direct*spec*(1.-rough)*.73*f*(wet?puddle:1.);
 }
 if(night>.01&&clay==0){
   if(glass&&hash(floor(vec2((pos.x+pos.y)/2.9,pos.z/3.)))>.486)a+=vec3(.79,.543,.284)*night*.74;
   if(isAd||part==11&&(key==6||key==7))a+=col*night*.71;
   if(abs(pos.y+507.)<9.&&abs(pos.x+336.)<28.){
    vec3 p=pos-vec3(-336.,-506.2,6.34);
    float dx=mod(p.x+2.1,4.2)-2.1;
    float lit=exp(-.105*dx*dx-.095*p.y*p.y-.122*p.z*p.z);
    a+=night*vec3(1.,.623,.287)*lit*(.91*col+.132);
    if(abs(p.x)<5.4&&p.z>.13&&p.z<1.55&&col.r>col.g*1.85)a+=night*vec3(.56,.117,.023)*(.39+.61*sun);
   }
   if(abs(pos.y+491.)<21.&&abs(pos.x+336.)<120.){
    float x=mod(pos.x+345.,25.)-12.5;
    float y=abs(pos.y+486.86-.06*(pos.x+336.))-6.;
    a+=vec3(1.,.766,.482)*col*.68*night*exp(-.029*(x*x+y*y));
   }
 }
 if(part==14&&key>=128&&normal.z<.2&&abs(pos.y+481.)<25.&&pos.x> -435.&&pos.x< -270.&&pos.z<15.)a+=night*col*.41;
 if(part==14&&key>=128&&key<133&&normal.z<.2){
  float evening=1.-sun7.x;
  a+=vec3(.65,.392,.177)*evening*step(.57,hash(floor(pos.xy*.26)+floor(pos.z*.29)));
 }
 if(cycling10>.5&&walking==1&&slab&&d7<19.){
   vec3 light10=view*(pos-origin);
   float along=-light10.z;
   float rad10=light10.x/(.66+.25*max(0.,along));
   a+=night*vec3(.88,.84,.69)*(.085+col)*exp(-rad10*rad10-.023*(along-5.)*(along-5.))*smoothstep(1.,2.,along);
 }
 if(part==15&&data.y>=4095.5&&key>=103&&key<=105)a+=col*(.27+.85*night);
 if(part==15&&data.y>=4255.&&(key==72||key==73||key==74||key==15&&localPos11.z>2.29))a+=col*.584;
 if(part==15&&data.y>=4128.&&data.y<4191.&&(key<65||key==72||key==73))a+=col*.57;
 if(part==12&&data.y>0.)a+=data.y*col;
 if((part==0||part==3&&key==70)&&d7<145.){
  vec3 bt=texture(skins7,vec3(pos.xy/4.37,2.)).rgb;
  float unpaved=smoothstep(.31,.63,noise(pos.xy*.16)*.61+noise(pos.xy*.048)*.39);
  a*=vec3(.88,.914,.93)*(.79+.37*bt+.115*noise(pos.xy*.54));
  a=mix(a,a*vec3(.57,.674,.569),.67*unpaved);
 }
 if(part==11&&key==48)a*=vec3(.872,.817,.812);
 if(walking==1&&slab&&(part==0||part==3||(part==11&&(key==65||key==50||key==48))||(part==17&&(key<=5||key==67||key==129||key>=81&&key<=83||key>=161&&key<=162||key>=168&&key<=177||key>=187&&key<=190||key==202||key==201||key==105)))){
  vec2 delta=pos.xy-contactOrigin11;
  float rim=max(abs(delta.x),abs(delta.y));
  if(rim<64.){
   vec4 field=textureLod(contact11,.5+delta/128.,0.)*(1.-smoothstep(49.,64.,rim));
   a*=1.-.612*field.a;
   a+=field.rgb*night*(.157+.612*col)*(1.-.38*field.a);
  }
 }
 // Diffuse sky occlusion beneath the two joined canopies of the lot 4 office.
 // The bounds are in the same metre frame as minehall11. Both open sides admit skylight.
 if(abs(pos.x+543.)<11.&&abs(pos.y-391.)<13.&&pos.z<8.18){
  vec2 d51=pos.xy-vec2(-548.47,389.77);
  vec3 b51=vec3(dot(d51,vec2(.022998,-.999735)),dot(d51,vec2(.999735,.022998)),pos.z-3.281);
  float cov51=min(16.357-b51.y,max(min(b51.y,5.76-abs(b51.x-1.35)),min(b51.y-2.58,3.54-abs(b51.x+6.254))));
  float gap51=max(0.,4.71-b51.z);
  float occ51=smoothstep(-.58-.29*gap51,1.+gap51*.78,cov51)*(1.-smoothstep(4.7,4.85,b51.z));
  float port51=(1.-smoothstep(.617,.692,length(b51.xz-vec2(4.7474,2.8737))))*(1.-smoothstep(.217,.245,abs(b51.y)));
  a*=mix(vec3(1.),vec3(.412,.428,.462),occ51)*(1.-port51*.753);
  if(abs(b51.z-.392)<.035&&cov51>-.1){
   float dust51=.184*noise(77.*b51.xy)+.214*noise(1.08*b51.xy)+.108*noise(19.*b51.xy);
   a*=vec3(.585,.576,.563)+dust51;
  }
 }
 if(clay==0)a=(a-.37)*(1.+.068*day)+.37;
 vec3 fog=mix(vec3(.064,.093,.145),vec3(.796,.84,.875),day);
 if(walking==1){
  float veil=1.-exp(-.016*weather10.x*max(0.,d7-4.));
  a=mix(a,fog,max(veil,.865*smoothstep(58.,mix(637.,214.,sun7.z),d7)));
 }
 a=mix(a,fog,.018+.069*(1.-alt));
 color=vec4(clamp(rain7(a),0.,1.),1.);
}

`;
