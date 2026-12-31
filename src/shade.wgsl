 let L=s.sun.xyz;
 let NoL=max(0.,dot(n,L));
 let NoV=max(.016,dot(n,V));
 let warm=s.sky.y;
 let cloud=s.sky.z;
 var shadow=1.;
 let Noff=.012+(.46+.453*(1.-NoL))*s.sun.w/f32(textureDimensions(depth).x);
 let uvw=shadowpos(rel+nd*Noff);let uv=uvw.xy*vec2f(.5,-.5)+.5;
 if(all(uv>vec2f(.001))&&all(uv<vec2f(.999))&&day>.01&&NoL>.0){
   let bias=(.006+(.319+.863*(1.-NoL))*s.sun.w/f32(textureDimensions(depth).x))/1600.;
   let z=uvw.z-bias;
   shadow=textureSampleCompareLevel(depth,pcf,uv,z);
   if(s.screen.w>.5){
    let r=(.824+.569*cloud+.54*warm)/f32(textureDimensions(depth).x);
    let o=vec2f(.826,.362)*r;
    shadow=(shadow+textureSampleCompareLevel(depth,pcf,uv+o,z)+textureSampleCompareLevel(depth,pcf,uv-o,z)+
      textureSampleCompareLevel(depth,pcf,uv+vec2f(o.y,-o.x),z)+textureSampleCompareLevel(depth,pcf,uv-vec2f(o.y,-o.x),z))*.2;
    if(s.screen.w>1.5){
     let e=vec2f(.653,1.39)*r;
     shadow=(5.*shadow+textureSampleCompareLevel(depth,pcf,uv+e,z)+textureSampleCompareLevel(depth,pcf,uv-e,z)+
       textureSampleCompareLevel(depth,pcf,uv+vec2f(e.y,-e.x),z)+textureSampleCompareLevel(depth,pcf,uv-vec2f(e.y,-e.x),z))/9.;
    }
   }
   shadow=mix(1.,shadow,smoothstep(.0,.077,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))));
 }
 let support11=skylineBorder11(p.xy);
 var skyOcclusion11=0.;
 var falloff11=0.;
 if(support11>.002){
   let h=horizon11(p.xy+nd.xy*.812);
   let z=max(.0,p.z-h.x);
   let footprint=mix(.891,1.,smoothstep(.21,1.8,h.y-h.x));
   let exposure=mix(1.,.11,smoothstep(1.16,23.,z));
   skyOcclusion11=support11*exposure*clamp(h.w*footprint,0.,.923);
   if(!slab&&part!=19&&part!=15&&part!=16&&part!=12&&part!=5){
    falloff11=(1.-smoothstep(.05,1.613,z))*support11;
   }
   let far=max(abs(uvw.x),abs(uvw.y));
   if(far>.876&&NoL>.021&&day>.14&&cloud<.876&&part!=5&&s.screen.w>1.5&&d<635.){
    let occ=farShadow11(p,nd);
    shadow=mix(shadow,occ,smoothstep(.876,1.017,far)*(1.-smoothstep(425.,635.,d))*support11);
   }
 }
 let sunColor=mix(vec3f(1.685,1.479,1.267),vec3f(1.952,.841,.307),warm);
 let direct=sunColor*day*max(.02,1.-1.02*cloud)*(1.-s.flags.y*.69);
 let lightDir=direct*shadow;
 let lift=clamp(.54+.46*n.z,.0,1.);
 let skyAmb=mix(vec3f(.247,.34,.475),vec3f(.467,.511,.586)*(1.-.327*rain),cloud)*(1.-.32*warm);
 let bounce=mix(vec3f(.219,.185,.151),vec3f(.157,.151,.142),cloud);
 let skyWeight11=1.-(.779-.158*cloud)*skyOcclusion11;
 let warmWall11=bounce*(.935-.511*skyOcclusion11)*(1.-.327*falloff11);
 let coolSky11=skyAmb*skyWeight11*(1.+.294*cloud);
 let indoor11=.016*vec3f(1.,1.75,3.625)*(.526+.474*lift)*(.637+.363*skyWeight11);
 let ambient=mix(indoor11,mix(warmWall11,coolSky11,lift),day);
 let albedo=pow(clamp(soften(col),vec3f(.009),vec3f(.981)),vec3f(2.13));
 var color=albedo*(ambient+lightDir*NoL)*(1.-falloff11*.284);
 var reflection=.0;
 let lum=dot(albedo,vec3f(.312,.62,.068));
 if(green){
  let sunBack=pow(clamp(dot(-V,L),0.,1.),4.);
  color*=vec3f(.914,.948,.997)*(.77+.23*lift);
  color+=albedo*direct*vec3f(.76,.652,.263)*(.139+.327*sunBack)*(.5+.5*shadow);
 }
 if(part==19&&d<14.){
  // A soft wrap for the face, a grazing thread sheen on fabric. The atlas
  // is already in display space and needs no stucco albedo or relief.
  let portrait=v.data.y>.001;
  let rim=pow(clamp(1.-NoV,0.,1.),3.);
  if(portrait||v.data.y< -3.65){
   let wrap=clamp((dot(n,L)+.31)/1.31,.0,1.);
   color+=albedo*(lightDir*vec3f(1.,.653,.457)*.447*(wrap-NoL)+ambient*.124);
   if(portrait){color+=vec3f(.021,.016,.014)*lightDir*pow(max(0.,dot(n,normalize(V+L))),37.);}
  }else{
   let close15=1.-smoothstep(1.5,4.7,d);
   let seam=.023*(noise(v.data*121.)-.5)*close15;
   color*=1.+seam-.073*rain;
   color+=ambient*(.024+.058*albedo)*rim;
  }
 }
 let coated12=roofSteel||galvanized||ironRust;
 if(glass||enamel||pool||iron||coated12||damp>.0){
  let F=mix(vec3f(.036),albedo,metallic);
  let fres=fresnel(NoV,F);
  let R=reflect(-V,n);
  let level=select(1.,damp,damp>.0&&!pool&&!coated12);
  let wide=smoothstep(-.154,.24,R.z);
  var reflected=mix(vec3f(.056,.067,.081)*(.03+.94*day),sky(R),wide);
  let wetReturn12=groundPlane&&pond>.33&&d<44.&&R.z<.53;
  if(s.screen.w>1.5&&support11>.02&&d<157.&&(wetReturn12||(coated12&&rough<.54)||facadeGlass||part==15||pool||(part==17&&(k==148||k==149||enamel))||(part==16&&k>=65))){
   let street=reflectedStreet11(p,nd,R,reflected);
   let weight12=select(1.-smoothstep(82.,157.,d),smoothstep(.33,.88,pond)*.46*(1.-smoothstep(23.,44.,d))*(1.-smoothstep(.28,.53,R.z)),wetReturn12);
   reflected=mix(reflected,street,support11*weight12);
  }
  let env=mix(reflected,ambient,.63*rough*rough);
  let spec=ggx(n,V,rough,F);
  var amount=level*fres*(1.-rough*.61);
  if(facadeGlass&&!slab){
   let shop=(part==14||part==17)&&abs(p.y+481.)<29.&&p.x> -435.&&p.x< -260.&&p.z<11.;
   let inside=home(p,nd,V,night,shop);
   color=color*.26+inside.rgb*mix(.78,1.1,night);
   amount=(vec3f(.082+.142*lum)+fres*.61)*(1.-.56*rough);
  }
  if(part==17&&k==148){amount=max(amount,vec3f(.65));}
  if(carGlass){color*=.384;amount=.122+.71*fres;}
  if(groundPlane&&damp>.0&&!pool){amount=max(amount,vec3f(.045*wet+.142*pond)+fres*.64*pond);}
  if(part==17&&(k==238||k==239||k==240||k==245)){amount*=.352+.212*pond;}
  if(part==17&&k==246){amount=max(amount*.884,fres*.867*pond+vec3f(.155*pond));}
  if(pool){amount=.16+.811*fres;}
  if(coated12){color*=1.-.58*metallic;}
  color=mix(color,env,min(amount,vec3f(.967)))+lightDir*spec*level*1.441;
  reflection=clamp((amount.r+amount.g+amount.b)/3.,.0,.95);
 }
 let lamplight=clamp(night*1.09+warm*.23*day+.139*cloud,0.,1.);
 if(lamplight>.011){
  if((ad&&!(part==17&&k>=138))||(part==11&&(k==6||k==7))){color+=albedo*lamplight*1.146;}
  if(part==14&&k>=143&&k<=146&&n.z<.24&&abs(p.y+481.)<27.&&abs(p.x+336.)<124.&&p.z<15.){
   color+=albedo*lamplight*.71;
  }
  if(abs(p.y+507.)<12.&&abs(p.x+336.)<30.){
   let u=p-vec3f(-336.,-506.2,6.34);let dx=fract(u.x/4.2+.5)*4.2-2.1;
   color+=lamplight*vec3f(1.,.549,.181)*exp(-.145*dx*dx-.095*u.y*u.y-.122*u.z*u.z)*(1.67*albedo+.042);
   if(abs(u.x)<5.4&&u.z>.13&&u.z<1.55&&col.r>col.g*1.85){color+=lamplight*vec3f(1.51,.074,.009);}
  }
  if(abs(alley)<27.&&abs(p.x+336.)<132.){
    let x=fract((p.x+345.)/25.)*25.-12.5;
    let y=abs(alley)-6.;
    let g=exp(-.034*(x*x+y*y)-.015*(p.z-6.)*(p.z-6.));
    color+=vec3f(1.,.624,.283)*(albedo+.021)*1.93*lamplight*g;
    let edge=abs(abs(alley)-12.92);
    color+=vec3f(.95,.593,.324)*albedo*.83*lamplight*exp(-.112*edge*edge-.12*abs(p.z-6.));
  }
 }
 if(s.flags.x>=2.&&s.flags.x<4.&&groundPlane&&d<23.){
   let delta=p.xy-s.eye.xy;
   let along=dot(delta,s.dir.xy);
   let width=dot(delta,vec2f(s.dir.y,-s.dir.x))/(.79+.28*max(0.,along));
   color+=lamplight*vec3f(.903,.917,.842)*(.025+albedo*2.27)*exp(-width*width-.032*(along-6.)*(along-6.))*smoothstep(.54,2.4,along);
 }
 if(part==17){
  if(k==22||k==23||k==80||k==88){color+=albedo*(.176+lamplight*3.08);}
  if(k==21||k==73){color+=albedo*(.11+lamplight*.82);}
  if(k==21&&abs(p.y+904.16)<2.616&&abs(p.x-167.54)<.24){color+=vec3f(2.27,.018,.006);}
  if(k==226||k==237){color+=day*cloud*vec3f(.265,.238,.236)*albedo*(.678+.322*lift)*(.377+.623*skyWeight11);}
  if(k==22&&abs(p.x-194.396)<.371&&abs(p.y+904.16)<4.17){color*=vec3f(1.16,.814,.488);}
  if(abs(p.y+904.16)<14.44&&p.x>152.81&&p.x<167.644&&p.z<24.152){
   let t=smoothstep(152.81,156.25,p.x)*(1.-smoothstep(164.295,167.644,p.x));
   let tunnel=t*(1.-smoothstep(2.496,3.76,abs(p.y+904.16)));
   color*=1.-.792*tunnel;
   if(k==22||k==23){color+=albedo*(.173+.472*lamplight);}
  }
  if(facadeGlass&&abs(p.y+904.16)<13.99&&p.x>165.73&&p.x<166.68){
   let u=p.y+904.16;
   let stair=abs(u+5.992)<1.04||abs(u-7.625)<1.037;
   color*=mix(vec3f(1.),select(vec3f(.561,.578,.636),vec3f(.639,.862,1.28),stair),day);
   if(stair){color+=vec3f(.011,.027,.074)*day*(.087+.621*cloud);}
  }
 }
 if(part==16&&v.data.y>=159.){
  let inside=abs(v.local.y)<1.071&&v.local.z>.489&&v.local.z<2.61;
  let light=color*.74+albedo*vec3f(.572,.538,.491)*(.119+lamplight*.422);
  color=select(color,light,inside);
  if((k==15&&v.local.z>2.34)||(k==74&&v.local.z>2.536)){color+=vec3f(1.16,.615,.179)*(.369+1.313*lamplight);}
  if(k==20||k==87||k==88||k==77){
   let sheen=pow(1.-clamp(abs(dot(V,n)),.0,1.),4.);
   let r=reflect(-V,n);
   let reflection11=sky(r)*(.19+.69*smoothstep(.0,.35,r.z));
   color=mix(color,reflection11,select(.046+.124*sheen,.393+.411*sheen,k==77));
   let dust=.058*(1.-smoothstep(.36,1.082,v.local.z))*(.25+.75*noise(v.local.xy*14.+v.local.z*2.1));
   color=mix(color,vec3f(.241,.187,.133),dust);
  }
 }
 if(part==16&&v.data.y>31.&&v.data.y<95.&&k<65){color+=albedo*1.16;}
 if(part==16&&k>=100){
  if(k==103){color+=vec3f(.047,.122,.143);}
  if(k==104||k==105){color+=albedo*(.16+1.94*lamplight);}
  if(k>=112&&d<2.5){
   let fabric=sin(835.*(v.local.x+v.local.y))*cos(728.*(v.local.z-v.local.x));
   color*=1.+.066*fabric*(1.-smoothstep(.00088,.003,span));
  }
 }
 if(part==16&&k>=65){
  if(k==96){color+=select(vec3f(.854,.934,.966)*(.71+lamplight*2.17),vec3f(.812,.042,.019),v.data.y>63.);}
  if(k==91){color+=vec3f(.29,.193,.108)*lamplight;}
  if(k==72){color+=vec3f(.86,.948,1.08)*select(.071,.58+lamplight*3.32,v.data.y>31.);}
  if(k==73&&v.data.y>31.){color+=vec3f(1.,.011,.008)*select(.31+.28*lamplight,1.88,(i32(v.data.y+.5)/32)%2==0);}
  if((k==84||k==71)&&v.data.y>31.){color+=albedo*(.301+.25*lamplight);}
  if(k==76){color+=vec3f(.012,.024,.031);}
  if(k==70){color+=sky(reflect(-V,n))*.279;reflection*=.54;}
 }
 if(part==15){
   let lamps=i32(v.data.y+.5)/32;
   if(k==0||carGlass){
    let R=reflect(-V,n);
    let led=pow(max(dot(R,L),.0),384.);
    color+=direct*shadow*led*.72;
   }
   if(lamps>0){
    if(k==14||k==6){color+=vec3f(.967,1.06,1.21)*(.313+4.83*lamplight)*select(.617,1.,k==14);}
    if(k==7||k==15){color+=vec3f(1.,.027,.008)*select(.061+.417*lamplight,2.31,lamps>=3)*select(.51,1.,k==15);}
   }
 }
 if(part==12){color+=max(v.data.y,.0)*albedo*(1.47+1.94*night);}
 if(part==14){
  let grain=noise(p.xy*.29)+noise(p.xy*2.7)*.51;
  if((abs(p.y)>57.||abs(p.x)>220.)&&abs(p.y)<420.&&p.z>1.&&col.g>col.r*1.02&&col.g>col.b&&k<128){
   color=vec3f(.046,.077,.023)*(.39+.74*grain+.273*noise(p.xy*5.))*(ambient+lightDir*NoL);
  }
  if(p.z<.021&&abs(p.x)<173.&&abs(p.y)<119.){
   color=mix(vec3f(.068,.098,.031),vec3f(.254,.175,.11),smoothstep(.26,1.17,grain))*(ambient+lightDir*NoL);
  }
  if(abs(p.y+17.)<9.&&p.z<.36){color*=.512+.561*noise(p.xy*5.19);}
 }
 if(part!=17&&part!=5&&p.x>52.&&p.x<253.&&abs(p.y+1106.)<47.&&p.z<26.){
   if(col.g>col.r*1.055&&col.g>col.b*1.08){color*=vec3f(.392,.693,.476)*(.926+.117*noise(p.xy*.54));}
   if(col.r>col.g*1.4){color*=vec3f(1.06,.58,.684);}
 }
 if(part==11&&k==48){color*=vec3f(.812,.743,.723);}
 if(groundPlane&&(part==0||part==3||commonPaving||part==7||(part==17&&gardenBed)||(part==11&&(k==65||k==50||k==48))||(part==17&&(k<=5||(k>=81&&k<=83)||(k>=161&&k<=162)||(k>=168&&k<=177)||(k>=187&&k<=190)||k==202||k==201||k==105||(k>=215&&k<=220)||(k>=238&&k<=240)||k==245||k==246)))){
  let c=p.xy-vec2f(s.side.w,s.up.w);
  let rim=max(abs(c.x),abs(c.y));
  if(rim<64.){
   let field=textureSampleLevel(contact11,tex,.5+c/128.,0.)*(1.-smoothstep(49.,64.,rim));
   color*=1.-.849*field.w;
   reflection*=1.-.65*field.w;
   color+=field.rgb*lamplight*(.137+albedo*1.48)*(1.-.38*field.w);
  }
 }
 // Diffuse sky occlusion beneath the two joined canopies of the lot 4 office.
 // The bounds are in the same metre frame as minehall11. Both open sides admit skylight.
 if(abs(p.x+543.)<11.&&abs(p.y-391.)<13.&&p.z<8.18){
  let d51=p.xy-vec2f(-548.47,389.77);
  let b51=vec3f(dot(d51,vec2f(.022998,-.999735)),dot(d51,vec2f(.999735,.022998)),p.z-3.281);
  let cov51=min(16.357-b51.y,max(min(b51.y,5.76-abs(b51.x-1.35)),min(b51.y-2.58,3.54-abs(b51.x+6.254))));
  let gap51=max(0.,4.71-b51.z);
  let occ51=smoothstep(-.74-.26*gap51,1.+gap51*.584,cov51)*(1.-smoothstep(4.7,4.85,b51.z));
  let port51=(1.-smoothstep(.617,.692,length(b51.xz-vec2f(4.7474,2.8737))))*(1.-smoothstep(.217,.245,abs(b51.y)));
  color*=mix(vec3f(1.),vec3f(.123,.139,.165),occ51)*(1.-port51*.944);
  reflection*=1.-.925*max(port51,occ51);
  if(abs(b51.z-.392)<.035&&cov51>-.1){
   let dust51=.184*noise(77.*b51.xy)+.214*noise(1.08*b51.xy)+.108*noise(19.*b51.xy);
   color*=vec3f(.585,.576,.563)+dust51;
   rough=max(rough,.76);
  }
 }
 color+=distantLight11;
 let horizon=air(max(-V.z,.0),dot(-V,L));
 // Cloud amount and near-ground extinction are independent. A dry overcast
 // keeps local contrast. The user fog control still reaches full attenuation.
 let aerosol=.000314+.000253*cloud+.00199*rain+.0116*mix(.34,1.,smoothstep(.07,.237,s.flags.y))*s.flags.y;
 let absorb=exp(-aerosol*max(.0,d-1.8)*(.49+.51*smoothstep(.0,49.,d)))*(1.-smoothstep(701.,1490.,d));
 let fogSun=pow(max(dot(-V,L),.0),16.)*(1.-cloud)*day;
 let solarWash=pow(max(.0,dot(normalize(-V.xy+vec2f(.0001)),normalize(L.xy))),5.)*day*(1.-cloud);
 let haze=horizon*.603+sunColor*.165*fogSun+vec3f(.244,.205,.142)*solarWash;
 let highSun=day*(1.-.897*cloud)*(.034+.082*solarWash);
 color+=highSun*albedo*(.45+.55*n.z)*skyWeight11;
 let fog=mix(haze,sky(-V),smoothstep(428.,1330.,d));
 return Pixel(vec4f(mix(fog,color,absorb),reflection*absorb),vec4f(n*.5+.5,rough));
}
