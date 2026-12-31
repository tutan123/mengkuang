// Walkable lattice, 0.5 m per edge. Keep pedestrians on the apron or the campus path.
const center7=x=>-486.86+.06*(x+336);
const cross7=-369, people7=[];
function plan7(from,to){
 let [a,b]=from.map(x=>Math.round(x*2)),[u,v]=to.map(x=>Math.round(x*2));
 let start=a*65536+b,end=u*65536+v,g=new Map([[start,0]]),back=new Map(),open=[[a,b,0]],done=new Set();
 let xmin=Math.min(a,u)-20,xmax=Math.max(a,u)+20,ymin=Math.min(b,v)-14,ymax=Math.max(b,v)+14;
 const walk=(x,y)=>x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax&&(a>0||y/2<=center7(x/2)-5||Math.abs(x/2-cross7)<1.25||y/2>=center7(x/2)+5)&&!blocked7(x*.5,y*.5,.27);
 if(!walk(a,b)||!walk(u,v))return [];
 while(open.length&&done.size<11000){
  let j=0;for(let i=1;i<open.length;i++)if(open[i][2]<open[j][2])j=i;
  let [x,y]=open[j],tail=open.pop();if(j<open.length)open[j]=tail;
  let id=x*65536+y;if(done.has(id))continue;done.add(id);
  if(id===end){
   let route=[[u/2,v/2]];while(id!==start){let p=back.get(id);route.push([p[0]/2,p[1]/2]);id=p[0]*65536+p[1]}return route.reverse()
  }
  for(let [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
   let i=x+dx,k=y+dy,node=i*65536+k,c=g.get(id)+Math.hypot(dx,dy);
   if(done.has(node)||c>=(g.get(node)??Infinity)||!walk(i,k)||dx&&dy&&(!walk(i,y)||!walk(x,k)))continue;
   if(Math.abs(surface7(i/2,k/2)[0]-surface7(x/2,y/2)[0])>.4)continue;
   back.set(node,[x,y]);g.set(node,c);open.push([i,k,c+Math.hypot(u-i,v-k)])
  }
 }
 return []
}
function populate7(){
 for(let [i,[x,y,X,Y]]of [
  [-361,-500,-311,-500],[-312,-492,-355,-494],[-347,-500,-338,-502],[-326,-500,-353,-500],
  [-369,-496,-369,-482],[-341,-493,-315,-492],[-320,-492,-365,-494],
  [130,-1035,130,-1003],[129,-1008,129,-1036],[131,-1031,131,-1004],
  [113,-1009,113,-1030],[124,-1028,116,-1011],
  [-308,-600,-308,-635],[-304,-577,-260,-576],[-267,-589,-255,-598],
  [-612,-353,-600,-314],[-576,-339,-559,-344],[-564,-343,-562,-377],
  [-422,-495,-405,-494],[-408,-496,-427,-495],[-321,-476,-287,-475],
  [-337,-475,-368,-476],[-281,-483,-319,-482],
  [-448,-482,-417,-480],[-436,-495,-476,-499],
  [-628,-487,-664,-487],[-755,-496,-738,-496],[-401,-474,-380,-475],
  [-317,-492,-356,-492],[-349,-477,-339,-471],
  [-176,-468,-151,-469],[117,-428,117,-403],[162,-478,162,-447],
  ...DISTRICT11.stroll.filter(([x,y,X,Y],j)=>j%3!==2&&Math.max(Math.abs(x-X),Math.abs(y-Y))<31)
 ].entries()){
  const route=plan7([x,y],[X,Y]);if(route.length<2)continue;
  const j=Math.floor((i===4?0:(i*.353+.16)%1)*(route.length-1));
  let [px,py]=route[j];if(i>11&&people7.some(p=>Math.hypot(p.x-px,p.y-py)<1.75))continue;people7.push({route,i,crossing:i===4,j:j+1,x:px,y:py,dir:1,speed:.91+.125*(i%5),angle:Math.atan2(route[j+1][1]-py,route[j+1][0]-px),s:i,wait:0})
 }
 // Keep the old sleepers clear. Residents walk on the access lane or opposite pavement.
 for(let [i,line] of [[-41,-39.14,-9,-39.14],[3,-39.14,43,-39.14],[62,-39.4,38,-39.35],
   [47.2,-7.367,17,-7.36],[-6.3,-7.53,13.126,-7.42],[71.38,31.52,74.43,55.71],
   [74.26,102.67,74.13,78.12]].entries()){
  let a=stationLocal11(...line),b=stationLocal11(...line.slice(2));if(!clearSpan11(a,b))continue;
  const len=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*1.8),j=Math.trunc((i*.327+.23)%1*len);
  const route=Array.from({length:len+1},(_,k)=>[a[0]+(b[0]-a[0])*k/len,a[1]+(b[1]-a[1])*k/len]);
  people7.push({route,i:137+i,crossing:false,j:j+1,x:route[j][0],y:route[j][1],dir:1,speed:.92+i%3*.103,angle:Math.atan2(b[1]-a[1],b[0]-a[0]),s:i,wait:0})
 }
 runners11();makeTraffic11();
}
function signal7(){let t=sec7%32;return t<14?0:t<17?1:t<19?2:t<29?3:2}
function update7(dt){
 let light=signal7(),canCross=light===3&&(!coach11.unit||Math.abs(coach11.unit.x-cross7)>6.18)&&!traffic7.some(c=>Math.abs(c.x-cross7)<3.6&&Math.abs(c.y-center7(c.x))<4.18);
 for(let p of people7){
  const range=(cx-p.x)**2+(cy-p.y)**2;
  if(range>165*165)continue;
  if(range>87*87){
   p.slow11=(p.slow11||0)+dt;
   if(p.slow11<.11)continue
  }
  let frameDt=dt+(p.slow11>0?Math.max(0,p.slow11-dt):0);p.slow11=0;
  p.yaw11=(p.yaw11??p.angle)+angle11(p.angle-(p.yaw11??p.angle))*(1.-Math.exp(-dt*9.1));
  p.stride11=mix11(p.stride11??1,p.walk11?1:0,9.32,dt);
  p.walk11=false;
  if(p.jog){runnerPose11(p,frameDt);continue}
  p.wait-=frameDt;if(p.wait>0)continue;
  let [x,y]=p.route[p.j],d=Math.hypot(x-p.x,y-p.y),mid=center7(p.x);
  if(p.crossing&&Math.abs(p.y-mid)>=4.7&&Math.abs(y-mid)<5&&!canCross)continue;
  if(free7()&&!coach11.aboard&&Math.hypot(cx-x,cy-y)<.65)continue;
  if(p.i>=12&&live7&&traffic7.some(c=>(c.x-x)**2+(c.y-y)**2<5.11))continue;
  let h=Math.min(p.speed*(1+.179*climate10.rain)*frameDt,d);if(d>0){p.walk11=true;p.angle=Math.atan2(y-p.y,x-p.x);p.x+=h*(x-p.x)/d;p.y+=h*(y-p.y)/d;p.s+=h}
  if(d<=h+.00001){
   if(p.j===p.route.length-1||p.j===0){p.dir*=-1;p.wait=1.2+.47*(p.i%5)}
   p.j+=p.dir
  }
 }
 trafficTick11(dt,light);
 coachTick11(dt,light)
}
let last7=0,lastClock7=0,frames7=0,stamp7=0;
function animate7(t){
 requestAnimationFrame(animate7);
 if(ready){soundTick11();hud11()}
 if(budget11.on)adaptFrames11(t);
 if(!ready||optics11.busy||document.hidden||document.querySelector('dialog[open]')){last7=t;return}
 if(optics11.locked&&walking&&!deck11.intro){
  const dt=Math.min(.12,(t-last7)*.001);last7=t;
  if(dt>0)viewTick11(dt);
  if(!drive11.active&&!ride10.bike&&!rig11.drone&&keys5.size)rideTick10(dt);
  return
 }
 if(!stamp7)stamp7=t;
 if(t-stamp7>=1200){$('fps7').textContent=frames7>6?Math.round(frames7*1000/(t-stamp7))+' fps':'';frames7=0;stamp7=t}
 // Keep simulation time separate from the display cadence. Rounding the
 // elapsed interval every tick used to cap 144 Hz screens at 48 fps.
 if(t<=last7)return;
 const rate=budget11.cap||[30,60,60][quality7],period=1000/rate;
 if(t+.55<budget11.next)return;
 budget11.next=(t-budget11.next>period*.87?t:budget11.next)+period;
 const dt=Math.min(.16,(t-last7)*.001);last7=t;weatherTick10(dt);if(deck11.intro)titleTick11(dt);else{viewTick11(dt);rideTick10(dt);matchTick11(dt);hoopTick11(dt);suspension11(dt)}
 if(auto7&&t-lastClock7>240){minutes7=(minutes7+Math.min(.45,(t-lastClock7)*.001)*7.5)%1440;lastClock7=t;time7()}
 if(live7&&walking&&cx< -738&&cx> -4561){
  trainClock11+=dt;
  if(Math.abs(cx+2141)<1571)redraw()
 }
 if(live7&&span<218&&!rail8()&&(Math.abs(cx+269)<719&&Math.abs(cy+533)<778||Math.hypot(cx-741,cy+866)<290||Math.hypot(cx+1307,cy+513)<310)){
  sec7+=dt;update7(dt);redraw()
 }else if(weather7===2&&walking){sec7+=dt;redraw()}
}
