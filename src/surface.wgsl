 let alley=p.y+486.86-.06*(p.x+336.);
 let mainRoad=abs(alley)<4.59&&abs(p.x+336.)<80.;
 let road=(slab&&part==17&&k==0)||(slab&&((part==3&&(k==0||k==1||k==66||k==67))||(part==11&&k==65)));
 let sidewalk=slab&&part==3&&(k==4||k==15);
 let paintMark=(part==17&&slab&&(k==4||k==5))||(part==3&&slab&&(k==5||k==6||k==14||k==69||k==68));
 let plinth=part==3&&(k==2||k==3);
 let carGlass=(part==16&&(k==70||k==78||k==90||k==91))||(part==17&&k==149)||(part==15&&(k==1||k==16))||(part==11&&k==29)||(part==12&&k==0x1c2b30);
 let facadeGlass=(part==17&&(k==11||k==12||k==77||k==78||(k>=111&&k<=115)||k==131||k==132||k==198))||(part==14&&((k>=128&&k<133)||k==31||k==35))||(part==11&&((k>=53&&k<=56)||k==59))
    ||(part==4&&(i32(v.data.y+.5)==4||i32(v.data.y+.5)==6||i32(v.data.y+.5)==8))
    ||(part==10&&(k==5||k==6||k==10));
 let glass=facadeGlass||carGlass;
 let pool=(part==11&&k==62)||(part==3&&k==64);
 let ad=(part==17&&((k>=16&&k<=23)||k==73||k==80||(k>=138&&k<=143)))||(part==11&&k>=67&&k<=79);
 let iron=(part==16&&k>=106&&k<=111)||(part==17&&((k>=6&&k<=10)||k==61||k==69||(k>=84&&k<=87)||(k>=90&&k<=93)||k==116||k==124||k==125||k==133||k==134||k==138||k==148))||(part==16&&(k==11||k==12||k==15||k==20||k==29||k==23||k==67||k==77))||(part==14&&(k==135||k==148||k==149))||(part==11&&(k==5||k==31||k==58))||(part==3&&(k==12||k==19));
 let enamel=(part==16&&k==100)||(part==16&&(k==65||k==71||k==72||k==73||k==74||k==76||k==79||k==80||k==87||k==88||k==92))||(part==17&&(k==144||k==146||k==147||k==154||k==155))||(part==15&&(k==0||k==3||k==5||k==6||k==7||k==15||k==14))||(part==11&&(k==11||k==28||k==32||k==33||k==50||k==51||k==52));
 let anyCar=enamel||carGlass;
 let green=part==5&&v.data.y>=0.;
 let gardenBed=part==17&&(k==66||k==67||k==94||k==95||k==96);
 let unpaved=part==0||(part==3&&k==70)||gardenBed;
 var rough=select(.774,.388,iron);
 var metallic=select(.0,.49,iron);
 let close=1.-smoothstep(78.,227.,d);
 let rain=s.sky.w;
 let wet=s.flags.w;
 let upSat=max(.0,nd.z);
 let groundPlane=slab&&upSat>.78;
 var pond=.0;
 var damp=.0;
 if(close>.0&&part!=19&&part!=16&&part!=15&&!(green||glass||pool||ad||enamel||(part==17&&k==148))&&(part!=12||v.data.y<.0)){
  let brick=(part==17&&(k==42||k==43||(k>=117&&k<=120)||(k>=179&&k<=182)))||(part==10&&(k==70||k==139||k==207))||((part==1||part==14)&&!slab&&col.r>col.g*1.2&&col.r<.81);
  let worn=(part==1&&k%5==1)||(part==14&&k>=128&&k%3==1)||part==4;
  var layer=select(select(5,select(2,4,worn),!slab),3,brick);
  if(slab){layer=select(1,0,road||paintMark);}
  let size=select(select(select(3.09,2.31,brick),5.47,unpaved),3.79,road||paintMark);
  var uv=st/size;
  let lod=clamp(log2(max(.001,span*768./size)),.0,9.);
  // Relief maps 26/27 share the exact UV and scale of the old diffuse pairs.
  // Normalise the native median and range of each displacement scan.
  var relief12=0.;
  if(s.screen.w>.5&&d<56.&&!unpaved&&!iron){
   let channel=layer%3;
   let packed=textureSampleLevel(skins,tex,uv,26+layer/3,lod).rgb;
   let mid=select(vec3f(118.,114.,150.),vec3f(64.,126.,184.),layer>=3);
   let gain=select(vec3f(.15,.085,.018),vec3f(.062,.065,.032),layer>=3);
   let fade12=(1.-smoothstep(19.,56.,d))*(1.-smoothstep(2.,4.6,lod));
   relief12=clamp((packed[channel]*255.-mid[channel])*gain[channel],-1.,1.)*fade12;
   let tangent=select(vec2f(select(V.x,V.y,abs(nd.x)>.71),V.z),V.xy,slab);
   uv+=tangent*relief12*select(.0052,.008,brick)/max(.32,abs(dot(nd,V)))/size;
  }
  let base=textureSampleLevel(skins,tex,uv,layer*2,lod).rgb;
  let det=textureSampleLevel(skins,tex,uv,layer*2+1,lod).rgb;
  let w=close*select(select(.78,1.125,slab),.52,part==17&&k>=81);
  let g=groundNoise(st*.293+1.247*noise(st*.152));
  let sediment=noise(st*.91+noise(st*1.317)*.341);
  let speck=noise(st*56.2);
  let wear=clamp(.83+g*.257+sediment*.132-.043,.56,1.24);
  let rot=mat2x2f(.717,.698,-.698,.717);
  let second=textureSampleLevel(skins,tex,(rot*uv)*.393,layer*2,max(0.,lod-1.35)).rgb;
  let dep=select(.36,.69,smoothstep(.17,.88,g)>.52);
  let map=mix(base,second,select(.0,.43*dep,slab));
  col*=clamp(1.+w*((map-.504)*select(1.718,2.55,slab)+.33*(g-.51)),vec3f(.231),vec3f(1.57));
  rough=mix(rough,clamp(.397+.51*det.b+.21*(sediment-.5),.17,.995),min(w,.87));
  if(s.screen.w>.5){
   let t=select(select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(nd.x)>.71),vec3f(1.,0.,0.),slab);
   let b=select(vec3f(0.,0.,1.),vec3f(0.,1.,0.),slab);
   n=normalize(n+w*((det.x-.5)*t+(det.y-.5)*b)*select(1.147,2.73,road));
  }
  // INCLUDE railskin11.wgsl
  // INCLUDE plazaSkin11.wgsl
  // INCLUDE yardRain11.wgsl
  // INCLUDE alley11.wgsl
  if(part==17 && (k==145||k==205||k==206) && p.x> -585. && p.x< -552. && p.y>371. && p.y<406.){
    // Paint flaking through to the concrete on the angled guard faces.
    let pos=vec2f(.899*p.x+.44*p.y,p.z);
    let nick=groundNoise(pos*7.71)+.32*groundNoise(pos*33.19)+.17*(speck-.5);
    let scar=1.-smoothstep(.432,.495,nick+.12*(g-.5));
    let topEdge=smoothstep(2.021,2.329,p.z);
    col=mix(col*(.798+.228*g),vec3f(.713,.687,.618),.112+.783*scar+.171*topEdge);
    rough=.843;metallic=.033;
  }
  if(road||paintMark){
   let g2=noise(st*1.63);
   let groove=abs(abs(alley)-1.656);
   let rut=abs(groove-.713);
   let track=exp(-rut*rut*5.17);
   let verge=1.-smoothstep(.13,.83,abs(abs(alley)-4.524));
   let stain=groundNoise(st*vec2f(.202,1.981));
   let resurfaced=groundNoise(st*vec2f(.237,.272)+7.);
   let seam=abs(fract(.0804*st.x+.281*g+.041*g2+.009*noise(st*11.94))-.5);
   let crack=(1.-smoothstep(.00039,.0014+.07*span,seam))*smoothstep(.447,.59,g)*(1.-smoothstep(.015,.077,span));
   let join=1.-smoothstep(.004,.023+span,abs(resurfaced-.647)*3.);
   let granule=(speck-.51)*(1.-smoothstep(.01,.036,span));
   let mark=1.-smoothstep(.21,.32,g2*.21+g*.22+speck*.18+.44*det.b);
   let grit=select(1.,1.-.127*track+.117*(stain-.486)-.416*verge*(.417+.819*g2),mainRoad);
   if(road){
    col*=vec3f(.91,.94,.984)*grit*(.954+.21*granule+.258*(g2-.55)-.159*join-.115*smoothstep(.653,.686,resurfaced)-.44*crack);
   }else{
    col=mix(col*vec3f(.936,.928,.898),vec3f(.334,.348,.365),clamp(.814*mark+.125*g2+.23*track+.21*granule,.0,.92));
   }
   rough=clamp(.71-.16*track+.21*(stain-.4)+.27*granule,.34,.95);
  }
  if(part==17&&groundPlane&&((k>=81&&k<=83)||k==161||k==162)){
   let lane=mat2x2f(.990216,.139543,-.139543,.990216)*(p.xy-vec2f(742.94,-880.02));
   let dark=k==82||k==161;
   let dim=select(select(vec2f(.761,.612),vec2f(.673,.685),k==81),vec2f(.268,.385),dark);
   let P=lane/dim;
   let p2=P+vec2f(select(.0,.5,dark)*floor(P.y),.0);
   let edge=min(fract(p2),1.-fract(p2))*dim;
   let border=1.-smoothstep(.0,.0051+span*.48,min(edge.x,edge.y));
   let grain=noise(st*157.3);
   let band=hash(floor(p2));
   let moss=groundNoise(st*.214+1.4);
   let crisp=1.-smoothstep(.016,.119,span);
   let grout=border*(.28+.72*crisp);
   let run=groundNoise(lane*vec2f(1.214,.093)+sediment*.141);
   let bleach=smoothstep(.33,.746,.249*g+.796*run+.096*(speck-.54));
   if(dark){
    let fine=noise(lane*vec2f(7.413,1.372)+.215*g);
    let stone=clamp(.851+.28*(band-.621)-.241*grout+.206*(fine-.55)+.336*crisp*(grain-.52),.413,1.219);
    let scuffed=clamp(bleach*.75+.286*sediment+.44*(fine-.549)+.123*speck,.0,1.);
    col=col*stone+vec3f(.23,.218,.208)*pow(scuffed,3.3)*select(1.,1.21,k==161);
    rough=.601+.246*(1.-scuffed);
   }else{
    col*=clamp(1.061+.34*crisp*(grain-.5)+.184*(band-.607)-.279*grout-.225*smoothstep(.512,.81,moss+.086*sediment)+.108*(bleach-.5),.266,1.35);
   }
   n=normalize(n+vec3f(.12*border*(fract(p2)-.5),.0));
  }
  if(part==17&&groundPlane&&k>=168&&k<=176){
   let stripe=mat2x2f(.999391,-.034893,.034893,.999391)*(p.xy-vec2f(153.,-1106.));
   let pore=noise(stripe*121.)-.5;
   let fibre=noise(stripe*vec2f(134.,38.)+.08*sin(stripe.y*23.))-.5;
   let fine=1.-smoothstep(.009,.055,span);
   let grit=groundNoise(stripe*1.07);
   if(k==168||k==169||k==172){
    let joins=smoothstep(.474,.501,abs(fract(stripe.x/3.25+.5)-.5))*(1.-smoothstep(.012,.115,span));
    let used=smoothstep(.472,.766,g*.51+.612*grit+.055*fibre);
    let path=exp(-.0072*dot(stripe*vec2f(.474,1.),stripe*vec2f(.474,1.)));
    let end=vec2f((abs(stripe.x)-50.67)*1.4,stripe.y*.432);
    let penalty=vec2f(abs(stripe.x)-40.,stripe.y);
    let boot=exp(-.394*dot(end,end))+exp(-1.46*dot(penalty,penalty));
    let patchy=groundNoise(stripe*vec2f(.198,.307)+1.31*grit);
    let nap=groundNoise(stripe*vec2f(1.33,4.78));
    let worn=smoothstep(.053,.713,(.101+path)*used+boot*(.384+.63*nap));
    let scuff=smoothstep(.506,.823,.393*grit+.243*nap+.5*patchy);
    let culm=mix(vec3f(.181,.344,.159),vec3f(.268,.43,.189),select(.104,1.,k==169));
    let greenish=mix(culm,vec3f(.351,.368,.165),worn*.693+.126*scuff);
    let blade=textureSampleLevel(skins,tex,stripe*.513,12,max(.0,lod-1.22)).g-.5;
    col=greenish*(1.081+.166*(grit-.53)+.264*(patchy-.5)+.172*(nap-.534)+.162*(g-.511)-.105*joins+.514*fine*fibre+.389*blade);
    n=normalize(mix(n,nd,.66)+vec3f(.216*fibre,-.151*pore,.0)*fine+vec3f(blade,.8*blade,.0)*.234);rough=.842+.124*sediment;
   }else if(k==170||k==171||k==173){
    let worn=smoothstep(.621,.769,.59*groundNoise(stripe*.316)+.546*grit+.044*pore);
    col=select(mix(vec3f(.593,.211,.166),vec3f(.468,.204,.153),worn),col,k!=170)*(.976+.152*(grit-.5)+.496*fine*pore);
    n=normalize(mix(n,nd,.35)+vec3f(.127*pore,-.071*fibre,.0)*fine);rough=.756+.21*pore;
   }
  }
  if(part==10&&(k==4||k==12||k==13)){
    let flute=noise(st*vec2f(71.,2.47)+.31*noise(st*3.24));
    let tips=1.-smoothstep(8.24,8.84,p.z);
    col=mix(col,pal(k,131),.72)*(.852+.286*flute-.202*tips*sediment+.064*g);
    rough=.418+.228*flute;
    n=normalize(mix(n,nd,.69)+vec3f(.015,0.,.031)*(flute-.51));
  }
  if(part==8&&k>=21&&k<=24){
    let grain=noise(st*242.);
    let pores=noise(st*102.);
    let cut=1.-smoothstep(.002,.006+span*.75,abs(fract((p.x+91.0396)/.775+.5)-.5)*.775);
    let textureFade=1.-smoothstep(.0027,.013,span);
    if(k==24){metallic=.73;rough=.316;col=vec3f(.984,.815,.436);}
    else{
     let pink=mix(vec3f(.613,.417,.395),vec3f(.794,.602,.576),.71+.24*(g-.55)+.212*(sediment-.5));
     col=select(pink,vec3f(.528,.274,.226),k==21);
     col*=1.+textureFade*(.412*(pores-.5)+.282*(grain-.52))-.611*cut*(1.-smoothstep(.011,.026,span))-.064*noise(vec2f(floor((p.x+91.0396)/.775),1.));
     n=normalize(mix(nd,n,.17));rough=.256+.117*sediment;
    }
  }
  if(groundPlane&&part==7&&k==58&&abs(p.x+89.)<34.&&abs(p.y+536.)<48.){
    let q=st/vec2f(.138,.282);
    let block=q+vec2f(0.,floor(q.x)*.5)+.017*noise(st*9.3);
    let groove=min(fract(block),1.-fract(block))*vec2f(.138,.282);
    let fade=1.-smoothstep(.026,.11,span);
    let chip=1.-smoothstep(.00091,.0046+.0023*speck+span*.413,min(groove.x,groove.y));
    let hue=hash(floor(block));
    let stain=smoothstep(.65,.833,.58*g+.57*sediment+.14*speck);
    col=mix(vec3f(.537,.525,.503),col,.22)*(.944+.36*(hue-.49)*fade-.401*chip*fade+.212*(g-.46)-.241*stain+.11*(speck-.42));
    rough=clamp(.693+.27*hue+.13*stain,.4,1.);
    n=normalize(n+vec3f((fract(block)-.5)*.271*chip*fade,0.));
  }
  if(sidewalk){
   let q=vec2f(p.x/.283,(alley+.022*g)/.146);
   let face=vec2f(q.x+.5*floor(q.y),q.y);
   let gap=abs(fract(face)-.5);
   let c=hash(floor(face));
   let joint=smoothstep(.435,.492,max(gap.x,gap.y));
   let r=1.-smoothstep(.02,.135,span);
   col*=vec3f(.966,1.,1.031)*(.873+.23*g+.116*(sediment-.52))*(1.+r*((c-.65)*.277-.26*joint));
   n=normalize(n+vec3f(.047*joint*r,.113*joint*r*(fract(face.y)-.5),0.));
  }
  if(plinth){col*=.823+sediment*.233;}
  if(part==17&&!slab&&k>=97&&k<=128&&!iron){
   let dampWall=groundNoise(st*vec2f(1.02,.074)+.164*noise(st*2.39));
   let crawl=groundNoise(st*vec2f(6.6,.411)+.166*dampWall);
   let stain=smoothstep(.57,.76,dampWall+.182*(crawl-.35));
   col*=mix(vec3f(1.026,1.021,.998),vec3f(.561,.568,.517),stain*mix(.583,.264,smoothstep(12.,68.,d)));
   if(k>=126&&k<=128){
    let q=st*vec2f(8.89,12.02);
    let edge=abs(fract(q)-.5);
    let border=smoothstep(.43,.497,max(edge.x,edge.y))*(1.-smoothstep(.006,.024,span));
    col*=1.+.085*(hash(floor(q))-.51)-.231*border;
   }
   if(brick){
    let u=st*vec2f(3.991,12.25);
    let q=vec2f(u.x+.5*floor(u.y),u.y);
    let edge=abs(fract(q)-.5);
    let grout=max(smoothstep(.464,.493,edge.x),smoothstep(.426,.486,edge.y))*(1.-smoothstep(.006,.057,span));
    col=mix(col*(.816+.363*hash(floor(q))),vec3f(.459,.424,.38),grout*.737);
    n=normalize(n-.119*grout*vec3f(.19,.19,sign(fract(q.y)-.5)));
   }
  }
  if(!slab&&!iron&&part!=5&&part!=3&&!(part==17&&(k==226||k==237||k==229||k==231))){
   let run=groundNoise(st*vec2f(3.27,.327)+.07*sediment);
   let streak=smoothstep(.573,.812,run)*(.457+.543*g);
   col*=mix(vec3f(1.),vec3f(.733,.686,.588),streak*close);
   let stain=mix(.85,1.014,smoothstep(.1,.59,g+.076*sediment));
   col*=stain*(1.-.13*wet);
  }
  if(unpaved){
   let soil=vec3f(.471,.417,.328)*(.781+.37*sediment+.17*g);
   let grass=vec3f(.248,.322,.154)*(.754+.36*g+.17*sediment+.34*(speck-.5));
   let fertile=clamp(.37+2.3*(col.g-col.r)+.29*(g-.51),.0,1.);
   col=mix(col,mix(soil,grass,smoothstep(.238,.633,groundNoise(st*.094)+.84*(fertile-.51))),close*.671);
  }
  if(relief12!=0.){
   col*=1.+.115*min(0.,relief12)+.046*relief12;
   rough=clamp(rough-.09*relief12,.12,.98);
  }
  if(groundPlane&&(road||sidewalk||paintMark||plinth||(part==11&&!iron)||unpaved||part==3||part==7||part==8||part==10||(part==17&&(k==129||k<4||(k>=81&&k<=83)||k==161||k==162||(k>=168&&k<=176)||(k>=187&&k<=190)||k==202||k==201||(k>=215&&k<=220)||(k>=238&&k<=240)||k==245||k==246)))&&wet>.01){
   let pan=clamp(.278*noise(st*2.37)+.476*groundNoise(st*.63)+.417*noise(st*.167)+.148*det.b-.059*relief12,.0,1.);
   pond=smoothstep(.644,.749,pan+.115*wet)*wet*select(.54,1.,road||paintMark||(part==17&&k==239));
   let porous=part==17&&((k>=238&&k<=240)||k==245||k==246);
   if(porous){
    let shelter=(1.-smoothstep(1.643,2.15,abs(p.y+904.16)))*smoothstep(154.06,156.,p.x)*(1.-smoothstep(165.,167.32,p.x));
    pond*=.479*(1.-.964*shelter);
    if(k==246){pond=wet*(.638+.341*smoothstep(.322,.671,pan));}
    damp=(.587*wet+.512*pond)*(1.-.731*shelter);
   }else{damp=clamp(wet*.73+pond*.48,0.,1.);}
   // Smooth the micro-normal only where standing water covers the aggregate.
   n=normalize(mix(n,nd,pond*.875));
   if(rain>.03&&pond>.05){
    let q=st*3.3;
    let cell=floor(q);
    let phase=fract(1.81*s.screen.z+hash(cell));
    let z=fract(q)-.5;
    let ring=sin(53.*(length(z)-phase*.49))*exp(-108.*(length(z)-phase*.49)*(length(z)-phase*.49));
    n=normalize(n+vec3f(z,.0)*ring*.135*rain*(1.-phase));
   }
   rough=mix(mix(rough,.286+.064*relief12,wet*.79),.078,pond);
   col*=1.-select(.33,.17,porous)*damp;
  }
 }
 if(glass){rough=.118;}
 if(facadeGlass&&!slab&&d<95.&&s.screen.w>.5){
  let film12=st*vec2f(1.86,.31);
  let streak12=noise(film12+.034*noise(st*24.));
  let pane12=hash(floor(st/vec2f(1.52,2.78)));
  let edge12=1.-smoothstep(47.,95.,d);
  rough=clamp(rough+edge12*(.07*(pane12-.42)+.13*smoothstep(.53,.93,streak12)-.031*wet),.069,.265);
  n=normalize(n+vec3f(-nd.y,nd.x,0.)*edge12*(.009*(pane12-.5)+.008*(streak12-.5)));
 }
 if(enamel){rough=.261;metallic=.216;}
 if(part==16&&k==77){rough=.182;metallic=.811;}
 if(part==15){
  if(k==0){rough=.219-.044*wet;metallic=.184;}
  if(k==3||k==5){rough=.259;metallic=.74;}
  if(k==4||k==24){col*=.841+.245*noise(p.xy*68.+p.z*73.);}
 }
 if(part==17&&k==148){
  n=normalize(mix(nd,n,.942));rough=.176;metallic=.885;col=vec3f(.832,.844,.87);
 }
 if(part==17&&k>=150&&k<=153){
  n=normalize(mix(nd,n,.286));rough=select(.73,.514,k>=152);col=mix(pal(k,138),col,.184);
 }
 if(pool){
  rough=.105;pond=1.;damp=1.;col=vec3f(.156,.316,.321);
  n=normalize(n+vec3f(noise(st*1.6+s.screen.z*.19)-.5,noise(st*2.11-s.screen.z*.125)-.5,.0)*.216);
 }
