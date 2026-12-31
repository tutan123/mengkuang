struct Scene {
 eye:vec4f, dir:vec4f, sun:vec4f, side:vec4f, up:vec4f,
 sky:vec4f, screen:vec4f, flags:vec4f,prevEye:vec4f,prevDir:vec4f,j:vec4f
}
@group(0) @binding(0) var<uniform> s:Scene;
@group(1) @binding(0) var atlas:texture_2d<f32>;
@group(1) @binding(1) var land:texture_2d<f32>;
@group(1) @binding(2) var art:texture_2d<f32>;
@group(1) @binding(3) var skins:texture_2d_array<f32>;
@group(1) @binding(4) var depth:texture_depth_2d;
@group(1) @binding(5) var tex:sampler;
@group(1) @binding(6) var pcf:sampler_comparison;
@group(1) @binding(8) var rear11:texture_2d<f32>;
@group(1) @binding(9) var contact11:texture_2d<f32>;
@group(1) @binding(10) var habitat11:texture_2d<f32>;
@group(1) @binding(11) var dash11:texture_2d<f32>;
struct In {
 @location(0) xyz:vec3f,@location(1) ext:vec2f,
 @builtin(vertex_index) vid:u32,@builtin(instance_index) part:u32
}
struct Out {
 @builtin(position) p:vec4f,@location(0) w:vec3f,@location(1) data:vec2f,
 @location(2) @interpolate(flat) part:u32,@location(3) norm:vec3f,@location(4) local:vec3f
}
fn shadowpos(v:vec3f)->vec3f{
 return vec3f(dot(s.side.xyz,v)/s.sun.w,dot(s.up.xyz,v)/s.sun.w,.5-dot(s.sun.xyz,v)/1600.);
}
fn project(p:vec3f)->vec4f{
 let d=p-s.eye.xyz;
 let z=dot(d.xy,s.dir.xy);
 let f=z*s.dir.z-d.z*s.dir.w;
 return vec4f((d.x*s.dir.y-d.y*s.dir.x)*s.eye.w*s.screen.y/s.screen.x,
 (z*s.dir.w+d.z*s.dir.z)*s.eye.w,f*1.00002-.09,f)+vec4f(s.j.xy*vec2f(2.,-2.)*f/s.screen.xy,0.,0.);
}
fn scene(v:In)->Out{
 var p=v.xyz;
 if(v.part==0u){p=vec3f(f32(v.vid%937u)*25.-10200.,f32(v.vid/937u)*25.-3350.,v.xyz.x);}
 if(v.part==17u&&fract(v.ext.x)>0.){
  let b=u32(fract(v.ext.x)*65536.)-1u;
  let a=vec2f(f32(b%128u),f32(b/128u))*(2./127.)-1.;
  let z=1.-abs(a.x)-abs(a.y);
  let n=normalize(vec3f(select(a,(1.-abs(a.yx))*sign(a),z<0.),z));
  return Out(project(p),p,vec2f(floor(v.ext.x),2.),17u,n,vec3f(0.));
 }
 return Out(project(p),p,v.ext,v.part,vec3f(0.,0.,1.),vec3f(0.));
}
// INCLUDE rigid.wgsl
fn arbor(v:In,ins:vec4f)->Out{
 let n=fract(dot(ins.xy,vec2f(.121,.719)));
 let a=n*6.28;
 let rot=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 let loc=vec3f(rot*v.xyz.xy*(.81+.39*n),v.xyz.z*(.88+.23*fract(ins.x*.83)));
 var p=ins.xyz+loc*ins.w;
 let sway=.47*sin(s.screen.z*1.53+ins.x*.12)+.26*sin(s.screen.z*2.4+ins.y);
 p+=vec3f(.075,.043,0.)*s.flags.z*min(ins.w,12.)*pow(max(v.xyz.z,0.),2.)*sway;
 return Out(project(p),p,vec2f(n,v.ext.x),5u,normalize(vec3f(loc.xy,v.xyz.z-.61)),v.xyz);
}
@vertex fn vs(v:In)->Out{return scene(v);}
@vertex fn tree(v:In,@location(2) ins:vec4f)->Out{return arbor(v,ins);}
@vertex fn shadowVertex(v:In)->@builtin(position) vec4f{return vec4f(shadowpos(scene(v).w-s.eye.xyz),1.);}
@vertex fn castTree(v:In,@location(2) ins:vec4f)->@builtin(position) vec4f{return vec4f(shadowpos(arbor(v,ins).w-s.eye.xyz),1.);}
@vertex fn screen(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 return vec4f(select(-1.,3.,i==1u),select(-1.,3.,i==2u),.999999,1.);
}
fn hash(p:vec2f)->f32{
 var a=fract(p.xyx*.1031);a+=vec3f(dot(a,a.yzx+33.33));return fract((a.x+a.y)*a.z);
}
fn noise(p:vec2f)->f32{
 let i=floor(p);var f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2f(1,0)),f.x),mix(hash(i+vec2f(0,1)),hash(i+1.),f.x),f.y);
}
struct Pixel{@location(0) color:vec4f,@location(1) normal:vec4f}
// INCLUDE sky.wgsl
// INCLUDE window.wgsl
fn board(pos:vec3f,col:vec3f)->vec3f{
 let delta=pos.xy-vec2f(-335.940506,-509.600392);
 let sx=dot(delta,vec2f(.9998977,.0143035));let sy=dot(delta,vec2f(-.0143035,.9998977));
 var uv7=vec2f(-1.);
 if(abs(sy-1.7490)<.004 && sx>18.1 && sx<27.73&&pos.z>8.14&&pos.z<11.19){
 let u=(27.73-sx)/9.629999999999999;let vv=(11.19-pos.z)/3.049999999999999;
 uv7=mix(mix(vec2f(404.0,162.0),vec2f(465.0,192.0),u),mix(vec2f(406.0,211.0),vec2f(466.0,244.0),u),vv);
 }
 if(abs(sy-1.7290)<.004 && sx>8.98 && sx<18.02&&pos.z>8.14&&pos.z<11.15){
 let u=(18.02-sx)/9.04;let vv=(11.15-pos.z)/3.01;
 uv7=mix(mix(vec2f(473.0,197.0),vec2f(546.0,233.0),u),mix(vec2f(474.0,242.0),vec2f(550.0,278.0),u),vv);
 }
 if(abs(sy-1.7630)<.004 && sx>-16.07 && sx<-6.54&&pos.z>8.17&&pos.z<11.992){
 let u=(-6.54-sx)/9.530000000000001;let vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2f(709.0,316.0),vec2f(832.0,374.0),u),mix(vec2f(707.0,374.0),vec2f(827.0,432.0),u),vv);
 }
 if(abs(sy-1.7790)<.004 && sx>-27.65 && sx<-16.14&&pos.z>8.17&&pos.z<11.992){
 let u=(-16.14-sx)/11.509999999999998;let vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2f(842.0,380.0),vec2f(1010.0,464.0),u),mix(vec2f(833.0,443.0),vec2f(997.0,522.0),u),vv);
 }
 if(abs(sy-1.7900)<.004 && sx>-17.33 && sx<-8.74&&pos.z>6.321&&pos.z<8.079){
 let u=(-8.74-sx)/8.589999999999998;let vv=(8.079-pos.z)/1.758000000000001;
 uv7=mix(mix(vec2f(710.0,395.0),vec2f(846.0,462.0),u),mix(vec2f(709.0,419.0),vec2f(842.0,485.0),u),vv);
 }
 if(abs(sy-1.7800)<.004 && sx>-21.36 && sx<-17.46&&pos.z>6.34&&pos.z<8.12){
 let u=(-17.46-sx)/3.8999999999999986;let vv=(8.12-pos.z)/1.7799999999999994;
 uv7=mix(mix(vec2f(853.0,465.0),vec2f(907.0,495.0),u),mix(vec2f(846.0,489.0),vec2f(898.0,518.0),u),vv);
 }
 if(abs(sy-1.4100)<.004 && sx>-3.96 && sx<3.96&&pos.z>17.418&&pos.z<19.38){
 let u=(3.96-sx)/7.92;let vv=(19.38-pos.z)/1.9619999999999997;
 uv7=mix(mix(vec2f(580.0,101.0),vec2f(681.0,137.0),u),mix(vec2f(581.0,132.0),vec2f(677.0,168.0),u),vv);
 }
 if(abs(sy-1.7200)<.004 && sx>-3.69 && sx<3.69&&pos.z>10.54&&pos.z<13.944){
 let u=(3.69-sx)/7.38;let vv=(13.944-pos.z)/3.4040000000000017;
 uv7=mix(mix(vec2f(601.0,225.0),vec2f(650.0,246.0),u),mix(vec2f(602.0,273.0),vec2f(651.0,295.0),u),vv);
 }
 
 if(uv7.x>0.){return textureSampleLevel(art,tex,uv7/vec2f(1280.,720.),0.).rgb;}
 return col;
}
fn pal(x:i32,y:i32)->vec3f{return textureLoad(atlas,vec2i(x,y),0).rgb;}
// INCLUDE horizon11.wgsl
// Separate tint pass. The physical plate does not replace the geometry behind it,
// affect the depth buffer or block anti-aliasing of the instruments.
@fragment fn windscreen(v:Out)->Pixel{
 let V=normalize(s.eye.xyz-v.w);let N=normalize(v.norm);
 let R=reflect(-V,N);
 let direct=pow(max(.0,dot(R,s.sun.xyz)),351.)*s.sky.x*(1.-s.sky.z);
 let fres=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
 var reflected=sky(R);
 let sedan=v.data.y<128.;
 if(sedan){
   reflected=mix(vec3f(.061,.081,.096)*(.23+.77*s.sky.x),reflected,smoothstep(-.145,.22,R.z));
   if(s.screen.w>.5&&distance(s.eye.xyz,v.w)<64.){
    reflected=reflectedStreet11(v.w,N,R,reflected);
   }
 }
 let inside=1.-smoothstep(.77,1.28,distance(s.eye.xyz,v.w));
 var tint=vec3f(.042,.073,.104)+reflected*(.288+.43*fres)+vec3f(2.49,2.21,1.95)*direct;
 var a=(.305+.422*fres+.23*direct)*(1.-.651*inside);
 if(sedan){
  let dark=v.data.x>10.;
  tint=vec3f(.017,.028,.036)+reflected*(.326+.52*fres)+direct*vec3f(1.61,1.47,1.22);
  a=clamp(select(.379,.557,dark)+.38*fres+.22*direct,.0,.93)*(1.-.55*inside);
 }
 // Accumulate droplets in pane space. The local phase follows the articulated
 // blades, so moving the camera cannot make water slide over the glass.
 if(v.data.y>=255.){
  let q=v.local;
  let cabin=s.flags.x>=4.;
  a*=select(1.26,.318+.49*fres,cabin);
  tint=mix(tint,vec3f(.056,.094,.136),.286);
  let density=s.sky.w*(1.-smoothstep(5.4,16.,distance(s.eye.xyz,v.w)));
  if(density>.032){
   let face=abs(q.x)>3.8;
   let pt=vec2f(select(q.x,q.y,face),q.z);
   var wet=1.;
   if(q.x>3.8){
    let phase=fract(v.data.y/32.);
    let swing=.6835*(1.-cos(6.283185*phase));
    let rel=pt-vec2f(select(-.957,.064,pt.x>.015),1.22);
    let polar=atan2(rel.y,rel.x);
    let r=length(rel);
    let swept=smoothstep(.177,.229,r)*(1.-smoothstep(.874,.936,r))*smoothstep(.068,.101,polar)*(1.-smoothstep(1.41,1.476,polar));
    // A fine film grows back between the outward and return strokes.
    let clean=1.-smoothstep(.0,.253,abs(polar-(swing+.112)));
    let since=select(swing-polar,polar-swing,phase>.5);
    wet=1.-swept*(.846+.151*clean-.23*smoothstep(.22,1.6,abs(since)));
   }
   let cell=pt*vec2f(41.,31.);
   let id=floor(cell);
   let seed=hash(id+4.137);
   let offset=vec2f(hash(id+34.39),hash(id-77.21));
   let v2=fract(cell)-.23-.54*offset;
   let R=.044+seed*seed*.193;
   let t=length(v2)/R;
   let bead=(1.-smoothstep(.713,1.29,t))*smoothstep(.57-.339*density,.69,seed);
   let spark=1.-smoothstep(.12,.53,length(v2/R-vec2f(.29,.41)));
   let scatter=vec3f(.202,.277,.331)*(.43+.403*t)+vec3f(2.41,2.737,2.952)*spark*(.26+.74*s.sky.x);
   let drip=cell*vec2f(.53,.034)+vec2f(.02*sin(cell.y),s.screen.z*.318);
   let trail=fract(drip)-vec2f(.49,.49);
   let run=(1.-smoothstep(.01,.086,abs(trail.x)))*(1.-smoothstep(.0,.357,abs(trail.y)))*step(.847,hash(floor(drip)));
   let coverage=clamp(density*wet*(bead+.459*run),0.,1.);
   tint=mix(tint,scatter,coverage);
   a=mix(a,.84,coverage);
  }
 }
 return Pixel(vec4f(tint,a),vec4f(0.));
}
// Transparent shopfront. The physical objects behind the pane already own
// depth and normals. Tint and street reflection affect only the color target.
@fragment fn shopGlass14(v:Out)->Pixel{
 let p=v.w;
 let V=normalize(s.eye.xyz-p);
 let face=normalize(cross(dpdy(p),dpdx(p)));
 let N=select(face,-face,dot(V,face)<0.);
 let q=vec2f(p.x+p.y,p.z);
 let dirt=smoothstep(.37,.84,noise(q*vec2f(11.,.64))*.62+.38*noise(q*137.));
 let ray=reflect(-V,N);
 let f=pow(1.-clamp(dot(N,V),0.,1.),5.);
 let day=s.sky.x;
 let dist=distance(p,s.eye.xyz);
 var env=mix(vec3f(.038,.046,.053)*(.09+.91*day),sky(ray),smoothstep(-.18,.21,ray.z));
 if(s.screen.w>.5&&dist<78.){
  let urban=reflectedStreet11(p,N,ray,env);
  env=mix(env,urban,.89*(1.-smoothstep(39.,78.,dist)));
 }
 let peak=pow(max(dot(ray,s.sun.xyz),0.),380.)*day*(1.-s.sky.z);
 let coating=select(.115,.169,v.data.x>100.);
 let tint=vec3f(.026,.064,.076)*(.11+.89*day)+env*vec3f(.51,.62,.66)+vec3f(3.,2.67,2.18)*peak;
 let opacity=clamp(coating+.66*f+.042*dirt+.108*peak,.09,.87);
 return Pixel(vec4f(tint,opacity),vec4f(0.));
}
@fragment fn paint(v:Out)->Pixel{
 let p=v.w;
 let part=i32(v.part);let k=i32(v.data.x+.5);
 let nd=normalize(cross(dpdy(p),dpdx(p)));
 var n=nd;
 if(part==17&&v.data.y>1.){let N=normalize(v.norm);n=select(N,-N,dot(N,nd)<.0);}
 let slab=abs(n.z)>.675;
 let rel=p-s.eye.xyz;let d=length(rel);let V=-normalize(rel);
 let span=max(length(dpdx(p)),length(dpdy(p)));
 if(d>1495.){discard;}

 if(part==16&&(k==101||k==102)){
   let dial=vec2f((.5+(.021-v.local.y)/.064)*.6,.5-(dot(v.local.xz-vec2f(.028,1.179),vec2f(.9297765,.3681246))-.007)/.060);
   let uv=select(dial,vec2f(.849-.290*v.local.y/.068,.5-.982*v.local.x/.1432),k==102);
   let led=textureSampleLevel(dash11,tex,clamp(uv,vec2f(.002),vec2f(.998)),0.).rgb;
   let glare=.012+.084*pow(1.-clamp(abs(dot(nd,V)),0.,1.),4.);
   let reflection=sky(reflect(-V,nd));
   return Pixel(vec4f(pow(led,vec3f(1.91))*mix(.54,1.36,s.sky.x)+reflection*glare,0.),vec4f(nd*.5+.5,.18));
 }
 if(part==16&&k==78&&abs(v.local.y)>.301&&v.data.y>95.&&s.j.z>=0.){
   let corner=sign(v.local.y);
   let uv=vec2f(.5+corner*.247+(v.local.y-.404*corner)*2.74,.502-(v.local.z-1.173)*9.16);
   let c=textureSampleLevel(rear11,tex,clamp(uv,vec2f(.004),vec2f(.996)),0.).rgb;
   let F=pow(1.-max(.025,abs(dot(V,normalize(v.norm)))),3.)*.20;
   return Pixel(vec4f(c*vec3f(.735,.837,.898)+.017*s.sky.x+F*.13,0.),vec4f(nd*.5+.5,.173));
 }
 if(part==16&&(k==81||k==82)&&v.data.y>95.&&s.j.z>=0.){
   let phone=k==81;
   let q=v.local-select(vec3f(.455,0.,1.143),vec3f(.32,.167,1.122),phone);
   let vertical=dot(q,vec3f(.764842,0.,.644218));
   let uv=select(vec2f(.171875-q.y*5.055,.5-vertical/.052),vec2f(.672-q.y*4.639,.5-vertical/.148),phone);
   let lcd=textureSampleLevel(dash11,tex,clamp(uv,vec2f(.001),vec2f(.999)),0.).rgb;
   let L=pow(lcd,vec3f(1.897))*mix(.459,1.032,s.sky.x)+.010*s.sky.x;
   return Pixel(vec4f(L,0.),vec4f(nd*.5+.5,.218));
 }
 if(part==16&&k==64){
   let uv=clamp(vec2f(.5-(v.local.y+.144)/.305,.5-(v.local.z-.941)/.19),vec2f(.005),vec2f(.995));
   let lcd=textureSampleLevel(dash11,tex,uv,0.).rgb;
   let glare=pow(1.-abs(dot(nd,V)),3.)*.159+.013;
   let energy=mix(.511,1.22,s.sky.x);
   let L=pow(lcd,vec3f(1.915))*energy+glare*vec3f(.432,.628,.815);
   return Pixel(vec4f(L,0.),vec4f(nd*.5+.5,.21));
 }
 if(part==16&&k==29&&s.j.z>=0.){
   let sideMirror=abs(v.local.y)>.46;
   var uv=vec2f(.5+(v.local.y-.048)*2.88,.5-(v.local.z-1.41)*9.6);
   if(sideMirror){
    uv=vec2f(.5+sign(v.local.y)*.259+(v.local.y-sign(v.local.y)*.935)*1.283,.58-(v.local.z-1.035)*6.3);
   }
   let c=textureSampleLevel(rear11,tex,clamp(uv,vec2f(.007),vec2f(.993)),0.).rgb;
   return Pixel(vec4f(c*vec3f(.828,.876,.924)+.012*s.sky.x,0.),vec4f(nd*.5+.5,.181));
 }
 let st=select(vec2f(select(p.x,p.y,abs(n.x)>.71),p.z),p.xy,slab);

 if((part==1||part==4)&&k==CONFLICT){discard;}
 if((part==7||part==8||part==9)&&p.x>126.6&&p.x<136.&&abs(p.y+1019.05)<20.){discard;}
 if((s.flags.x==1.||s.flags.x==3.||s.flags.x==5.)&&abs(p.x+97.)<30.&&p.y> -583.&&p.y< -491.&&(part==7||part==8||part==9)){discard;}
 var col=vec3f(.5);let day=s.sky.x;let night=1.-day;
 if(part==0){
   let uv=(vec2f(14400.-p.y,p.x+10200.)+5.)/vec2f(17760.,23410.);
   col=textureSampleLevel(land,tex,uv,0.).rgb*(.93+.12*noise(p.xy*.12));
   let bio=(p.yx+vec2f(2920.,3252.)+3.)/vec2f(4800.,5952.);
   let band=1.-smoothstep(.448,.497,max(abs(bio.x-.5),abs(bio.y-.5)));
   if(band>.0){
    let grain=groundNoise(p.xy*.072);
    let q=textureSampleLevel(habitat11,tex,bio+(grain-.5)*.00117,.0);
    let fertile=smoothstep(.169,.743,q.r+.392*(grain-.493));
    let hilite=.767+.294*grain+.097*noise(p.xy*.439)+.142*noise(p.xy*.0243);
    let field=mix(vec3f(.439,.417,.275),vec3f(.551,.383,.258),q.g);
    let soil=mix(field,vec3f(.164,.238,.113),fertile);
    let cement=vec3f(.581,.553,.507);
    let result=mix(soil,cement,smoothstep(.177,.702,q.b));
    let shade=mix(1.,.567,q.w)*(.813+.298*noise(p.xy*.018));
    col=mix(col,result*shade*hilite,.91*band);
   }
 }else if(part==1){
   col=pal(k%256,select(64,2,n.z>.32)+k/256)*(.896+.15*hash(vec2f(f32(k),.42))+.082*noise(st*.28));
 }else if(part==3){
   col=pal(k,1);
   if(abs(p.y+486.86-.06*(p.x+336.))<4.51&&abs(p.x+336.)<78.&&(k==0||k==1||k==66||k==67)){col=vec3f(.421,.42,.426);}
   if(k==64){col=mix(vec3f(.19,.39,.4),vec3f(.42,.61,.56),noise(p.xy*vec2f(.077,.027)));}
   if(abs(p.x+369.)<1.58&&abs(p.y+488.84)<4.65&&fract((p.y+488.84)*1.23)<.47){col=mix(col,vec3f(.82,.8,.743),.62+.24*noise(st*17.));}
 }else if(part==4){
   col=pal(i32(v.data.y+.5),0);
 }else if(part==5){
   if(v.data.y<0.){col=vec3f(.296,.222,.151);}
   else{
    let a=noise(p.xy*12.+p.z*7.4)*.68+.32*noise(p.yz*4.+p.x*1.7);
    let h=clamp(.71*v.data.y+.29*v.data.x,.0,1.);
    let variegate=noise(p.xy*.122+13.8);
    let green0=mix(vec3f(.096,.178,.076),vec3f(.445,.579,.256),h);
    let green1=mix(vec3f(.142,.136,.063),vec3f(.675,.47,.268),h);
    let patina=smoothstep(.765,.941,.24*variegate+.68*v.data.x+.19*noise(p.xy*.028));
    col=mix(green0,green1,patina*.813)*(.661+.387*a+.173*noise(p.xy*2.21+p.z*1.72));
    if(d>84.&&span<.247&&a<.123){discard;}
    n=normalize(mix(n,v.norm,.648));
   }
 }else if(part==19){
   let nn=normalize(v.norm);
   n=select(nn,-nn,dot(nn,nd)<0.);
   col=v.local;
   if(v.data.y>.001){
    let xy=fract(v.data*4.);
    let side=abs(xy.x-.5)+.067*smoothstep(.738,.928,xy.y);
    let ink=(1.-smoothstep(.195,.34,side))*smoothstep(.063,.26,xy.y)*(1.-smoothstep(.806,.953,xy.y));
    let skin=textureSampleLevel(faces15,tex,clamp(v.data,vec2f(.001),vec2f(.999))*vec2f(1.,1254./1942.),clamp(log2(max(.8,d*.573)),0.,4.)).rgb;
    col=mix(col,skin,ink);
   }
 }else if(part==16){
   let nn=normalize(v.norm);n=select(nn,-nn,dot(nd,nn)<.0);
   let style=i32(v.data.y+.5)%32;
   col=pal(k,143);
   if(k==100&&style>0){col=mix(col,pal(46+style%12,143),.78);}
   if(k==9&&v.data.y>95.){col=vec3f(.139,.177,.228);}
   if(style>0&&k==0){col=pal(46+style,143);}
   if(style>0&&k==1){col=pal(46+style,143)*.77;}
   if(style>0&&k==2){col=mix(pal(2,143),pal(42+style%4,143),.684);}
   if(style>0&&k==3){col=mix(col,pal(63,143),f32(style%4)*.27);}
   if(k==0||k==1||k==2||k==8||k==7){col*=.921+.132*noise(p.xy*267.+p.z*198.);}
 }else if(part==15){
   let nn=normalize(v.norm);
   n=select(nn,-nn,dot(nd,nn)<.0);
   col=select(pal(k,141),pal(i32(v.data.y+.5)%32,142),k==0);
   if(k==9||k==10){
    let plate=i32(v.local.z+.5);
    let offset=vec2f(f32(plate%4)*313.,1254.+86.*f32(select(plate/4,6+(plate/4)%2,k==10)));
    let uv=(offset+vec2f(1.)+vec2f(311.,84.)*v.local.xy)/vec2f(1254.,1942.);
    col=textureSampleLevel(faces15,tex,uv,clamp(log2(max(1.,.9*d)),.0,4.)).rgb;
   }
 }else if(part==12){
   col=vec3f(f32((k>>16)&255),f32((k>>8)&255),f32(k&255))/255.;
 }else{
   col=pal(k,121+part);
   if(part==11){col=board(p,col);}
 }
 // INCLUDE returns11.wgsl
 // INCLUDE surface.wgsl
 // INCLUDE weathered11.wgsl
 // INCLUDE shade.wgsl
