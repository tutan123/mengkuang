// Recessed interior illusion behind the modelled frame. Rays meet actual room planes.
// Window grids are estimated where archival video doesn't resolve interiors.
fn home(p:vec3f,n:vec3f,V:vec3f,level:f32,store:bool)->vec4f{
 let u=select(vec3f(1.,0.,0.),vec3f(0.,1.,0.),abs(n.x)>.71);
 let st=vec2f(dot(p,u),p.z);
 let size=select(vec2f(3.58,3.06),vec2f(5.95,3.73),store);
 let q=st/size+vec2f(.13,.078);
 let win=floor(q);
 let h=hash(win+vec2f(floor(dot(n,p)*.39),2.));
 let led=select(select(.04,.96,smoothstep(.47,.52,h)>.5),.86,store);
 let lamp=vec3f(1.33,.717,.322)*mix(vec3f(1.),vec3f(.728,1.04,1.48),step(.68,h));
 let light=led*lamp*(.045+.534*level);
 let dir=-vec2f(dot(V,u),V.z)/max(.09,dot(n,V));
 let entry=fract(q)*size;
 let wall=select(vec2f(0.),size,dir>vec2f(.0));
 let t=(wall-entry)/(dir+.00001);
 let r=select(2.88,4.61,store);
 let depth=clamp(min(t.x,t.y),.0,r);
 let pt=entry+dir*depth;
 let hit=select(pt,vec2f(depth,pt.y),t.x<min(t.y,r));
 let fall=clamp(min(min(pt.y,size.y-pt.y),min(pt.x,size.x-pt.x))*.64,.0,1.);
 var f=vec3f(.176,.151,.133)*(.332+.7*h)*(.57+.47*fall);
 // Bookcases and merchandise, varied by bay.
 if(pt.y<size.y*.7&&depth>.77&&(h>.58||store)){
  let cell=fract(hit*vec2f(4.1,2.13));
  let book=hash(floor(hit*vec2f(4.1,2.13))+h);
  f=mix(mix(vec3f(.044,.062,.05),vec3f(.381,.13,.055),book),vec3f(.032,.035,.028),max(step(.827,cell.y),step(.971,cell.x)));
  f*=.513+book;
 }
 let ledStrip=(1.-smoothstep(.062,.138,abs(depth-1.47)))*step(.14,pt.x)*step(pt.x,size.x-.14);
 if(pt.y>=size.y-.01){f=vec3f(.51,.51,.492)+ledStrip*1.5;}
 if(pt.y<.02){f=vec3f(.087,.06,.042);}
 let pane=entry+dir*.19;
 let fold=sin(pane.x*42.+cos(pane.x*6.61))*.092+.78;
 let curtain=select(1.-smoothstep(.0,.06,min(pane.x,size.x-pane.x)-.054-1.14*fract(h*8.)),.0,store);
 let blind=(.68+.28*sin(pane.y*107.)) * smoothstep(.0,.04,pane.y-size.y+.239+fract(h*5.)*.714);
 f=mix(f,vec3f(.717,.625,.477)*fold,curtain);
 f=mix(f,vec3f(.78,.77,.679),blind);
 let room=f*(light+vec3f(.042,.048,.059)*(1.-level))+light*.07;
 return vec4f(room,led);
}
fn soften(v:vec3f)->vec3f{return mix(vec3f(dot(v,vec3f(.252,.637,.111))),v,.87);}
fn fresnel(c:f32,f:vec3f)->vec3f{return f+(1.-f)*pow(1.-clamp(c,0.,1.),5.);}
fn ggx(n:vec3f,V:vec3f,R:f32,F:vec3f)->vec3f{
 let L=s.sun.xyz;
 let H=normalize(V+L);
 let NoH=max(dot(n,H),0.);let NoL=max(dot(n,L),0.);
 let NoV=max(dot(n,V),.03);
 let a=max(.01,R*R);
 let k=.5*a;
 let a2=a*a;
 let g=(NoH*a2-NoH)*NoH+1.;
 let D=a2/(3.141593*g*g+.00001);
 let vis=.25/(mix(NoV,1.,k)*mix(NoL,1.,k)+.001);
 return min(vec3f(5.),D*vis*fresnel(max(dot(H,V),0.),F)*NoL);
}
fn groundNoise(p:vec2f)->f32{
 return .56*noise(p)+.28*noise(p*2.08)+.11*noise(p*4.39)+.05*noise(p*9.01);
}
