// Original car navigation drawn to a physical screen in the cockpit. Map and
// current position share the same metre-based geometry as the main HUD.
const instruments11={screen:document.createElement('canvas'),map:document.createElement('canvas'),key:'',epoch:0,cx:1e6,cy:1e6,time:0};
instruments11.screen.width=640;instruments11.screen.height=400;
instruments11.map.width=instruments11.map.height=896;
function instrumentUpdate11(){
 const d=drive11,r=rig11.frame,screen=instruments11;
 if(r&&ride10.bike&&!ride10.motor){cycleScreen13(r,screen);return}
 const motor=ride10.motor&&!rig11.third;
 if(!r||!motor&&(!d.active||d.visible))return;
 const x=r.x,y=r.y,angle=motor?r.face:d.angle,t=performance.now();
 const target=nav11.target,name=target?.title||nearestPlace11(x,y)[0]?.title||'鹤岭镇';
 const speed=Math.round(Math.abs(motor?ride10.v:d.v)*3.6);
 const key=[motor,speed,Math.floor(x*1.5),Math.floor(y*1.5),Math.round(angle*83),Math.floor(minutes7),weather7,name,signal7(),!!d.brake].join('/');
 if(key===screen.key||screen.time+61>t&&last7!==Infinity)return;
 screen.key=key;screen.time=t;screen.epoch++;
 const ctx=screen.screen.getContext('2d',{alpha:false});
 const scale=1.641,night=itsSun11().Z<.091;
 const tx=(x-screen.cx)*scale,ty=(y-screen.cy)*scale;
 if(Math.hypot(tx,ty)>109){
  const c=screen.map.getContext('2d',{alpha:false});chartBase11(c,x,y,896,896,scale,false);
  screen.cx=x;screen.cy=y
 }
 ctx.fillStyle=night?'#152128':'#19262c';ctx.fillRect(0,0,640,400);
 ctx.save();ctx.beginPath();ctx.rect(220,0,420,400);ctx.clip();
 ctx.translate(430,246);ctx.rotate(angle);ctx.translate((y-screen.cy)*scale,(x-screen.cx)*scale);ctx.drawImage(screen.map,-448,-448);
 const point=(x,y)=>[(screen.cy-y)*scale,(screen.cx-x)*scale];
 ctx.beginPath();
 if(target&&nav11.path.length){
  for(const [x,y]of nav11.path)ctx.lineTo(...point(x,y))
 }else{
  for(let [x,y] of highway11(103195121))ctx.lineTo(...point(x,y))
 }
 ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#122332';ctx.lineWidth=14;ctx.stroke();
 ctx.strokeStyle=target?'#ffd678':'#5dc5bc';ctx.lineWidth=8;ctx.stroke();
 for(let c of traffic7){
  if(Math.hypot(c.x-x,c.y-y)>134)continue;
  ctx.beginPath();ctx.arc(...point(c.x,c.y),3.5,0,Math.PI*2);ctx.fillStyle='#bbcfcc';ctx.fill()
 }
 ctx.restore();
 const label=(value,x,y,size,color,weight=500,align='center')=>{
   ctx.fillStyle=color;ctx.textAlign=align;
   ctx.font=weight+' '+size+'px "Microsoft YaHei UI",sans-serif';ctx.fillText(value,x,y)
 };
 function square(x,y,w,h,r,color){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill()
 }
 const ink='#e2f7f4',sub='#9bb9be',aqua='#86e0d0';
 ctx.strokeStyle='#72daca55';ctx.lineWidth=5;ctx.beginPath();ctx.arc(430,246,42,0,Math.PI*2);ctx.stroke();
 ctx.fillStyle='#f5b357';ctx.strokeStyle='#fff8eb';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(430,216);ctx.lineTo(451,267);ctx.lineTo(430,257);ctx.lineTo(409,267);ctx.closePath();ctx.fill();ctx.stroke();
 if(motor){
  square(325,26,212,47,12,'#14222aea');
  label(name.slice(0,8),431,58,22,ink,570);
  label(target?meters11(nav11.distance):'鹤岭镇',432,369,25,'#173333',630);
  ctx.fillStyle='#0f171e';ctx.fillRect(0,0,220,400);
  label('KM/H',110,288,33,aqua,580);
  label(String(speed).padStart(2,'0'),112,224,143,ink,580);
  const m=Math.floor(minutes7)%1440;
  label(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),110,78,41,sub,550);
  label(ride10.odometer.toFixed(0)+' m',110,354,28,sub,570);
  return
 }
 square(238,21,378,67,19,'#0d1b22de');
 label(name.length>9?name.slice(0,9):name,258,66,31,ink,600,'left');
 if(target)label(meters11(nav11.distance),594,63,23,aqua,660,'right');
 square(245,334,117,46,17,'#101e27d3');
 label(['北','东北','东','东南','南','西南','西','西北'][(Math.round(-angle/(Math.PI/4))%8+8)%8],303,367,24,ink);
 const current=Math.floor(minutes7)%1440,clock=String(Math.floor(current/60)).padStart(2,'0')+':'+String(current%60).padStart(2,'0');
 label(clock,28,59,32,ink,610,'left');label(d.v<-.02?'R':d.brake?'P':'D',183,59,34,d.brake?'#fdaf8f':aqua,680);
 label(speed,105,196,113,ink,550);label('km/h',106,234,25,sub,560);
 square(37,264,141,8,5,'#496369');square(37,264,Math.max(9,Math.min(62,speed)/62*141),8,4,aqua);
 label('鹤 岭 镇',109,332,31,aqua,620);label('XIANGMENG',110,368,18,sub,650)
}

// The handset and the bike's computer share the existing 640 x 400 dashboard.
// Left 384 pixels are the cycle display, right 188 the portrait map.
function cycleScreen13(f,s){
 const {x,y,face}=f,now=performance.now(),speed=Math.min(99,Math.round(Math.abs(ride10.v)*3.6));
 const nav=nav11,goal=nav.target,night=itsSun11().Z<.091;
 const key=['cycle',speed,Math.round(x),Math.round(y),Math.round(face*64),goal?.id,nav.cursor,Math.floor(minutes7),night,ride10.brake,movingMap13.stats.zoom,nav.arrived,nav.gaps?.length,$('slivers').checked].join('/');
 if(s.key===key||s.key.startsWith('cycle/')&&now-s.time<(rig11.third?250:80)&&last7!==Infinity)return;
 s.key=key;s.time=now;s.epoch++;
 const c=s.screen.getContext('2d',{alpha:false});
 c.fillStyle='#0d1a20';c.fillRect(0,0,640,400);
 const label=(text,x,y,size,color,weight=600)=>{
  c.fillStyle=color;c.font=weight+' '+size+'px "Bahnschrift","Microsoft YaHei UI",sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)
 };
 function panel(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const digits=[63,6,91,79,102,109,125,7,127,111];
 for(let j=0;j<2;j++){
  const mask=digits[j?speed%10:Math.floor(speed/10)];
  c.save();c.translate(125+j*130,181);c.transform(1,0,-.064,1,0,0);
  for(const [i,[a,b,angle]] of [[0,-89,0],[49,-44,1],[49,44,1],[0,89,0],[-49,44,1],[-49,-44,1],[0,0,0]].entries()){
   c.save();c.translate(a,b);c.rotate(angle*PI/2);
   c.fillStyle=(mask>>i)&1?'#daffff':'#1c343d';c.beginPath();
   const l=angle?41:47;
   for(const [u,v]of [[-l,0],[-l+11,-12],[l-11,-12],[l,0],[l-11,12],[-l+11,12]])c.lineTo(u,v);
   c.closePath();c.fill();c.restore()
  }
  c.restore()
 }
 label('KM/H',192,43,30,'#9adcd4');
 for(let i=0;i<5;i++)panel(71+i*50,328,41,26,5,ride10.brake?'#ff9863':i<Math.max(1,speed/5)?'#5aefb6':'#294945');
 const scale=1.45*1.38**movingMap13.stats.zoom,center=543;
 if(!s.cyclePlate||s.bScale!==scale||Math.hypot(x-s.bx,y-s.by)*scale>113||s.bSlivers!==$('slivers').checked){
  s.cyclePlate??=new OffscreenCanvas(768,768);
  chartBase11(s.cyclePlate.getContext('2d'),x,y,768,768,scale,false);
  s.bx=x;s.by=y;s.bScale=scale;s.bSlivers=$('slivers').checked
 }
 c.save();c.beginPath();c.rect(448,0,192,400);c.clip();
 c.translate(center,243);c.rotate(face);c.translate((y-s.by)*scale,(x-s.bx)*scale);
 c.drawImage(s.cyclePlate,-384,-384);
 if(goal&&nav.path.length>1&&!nav.arrived){
  c.lineCap='round';c.lineJoin='round';
  for(const gap of [false,true]){
   if(gap&&!nav.gaps.length)break;
   c.beginPath();c.setLineDash(gap?[5,14]:[]);let contiguous=false;
   for(let j=nav.cursor;j<nav.path.length-1;j++){
    if(nav.gaps.includes(j)!==gap){contiguous=false;continue}
    const [a,b]=nav.path[j+1];
    if(!contiguous){
     const [u,v]=j===nav.cursor?[x,y]:nav.path[j];
     c.moveTo((s.by-v)*scale,(s.bx-u)*scale)
    }
    c.lineTo((s.by-b)*scale,(s.bx-a)*scale);contiguous=true
   }
   c.strokeStyle='#0c2331';c.lineWidth=18;c.stroke();
   c.strokeStyle=gap?'#ffcb78':'#51defb';c.lineWidth=10;c.stroke()
  }
 }
 c.restore();
 panel(449,0,191,73,9,night?'#12473e':'#116957');
 label((goal?.title||nearestPlace11(x,y)[0]?.title||'鹤岭镇').slice(0,6),center,41,25,'#f3ffef');
 c.beginPath();c.moveTo(center,215);c.lineTo(center+22,263);c.lineTo(center,254);c.lineTo(center-22,263);c.closePath();
 c.fillStyle='#18e8d3';c.strokeStyle='#fff';c.lineWidth=5;c.fill();c.stroke();
 panel(451,336,187,64,9,'#11242c');
 const hr=Math.floor(minutes7/60)%24,min=Math.floor(minutes7)%60;
 label(goal?meters11(nav.distance):[hr,min].map(n=>String(n).padStart(2,'0')).join(':'),center,365,30,'#e1fff7')
}

// Hit-test the displayed 3D controls only on a short tap, using the last frame's
// rigid transform and camera including handlebar turns, lean, slopes and zoom.
function cycleControls13(){
 const eye=rig11.frame?.cockpit13;
 if(!eye||!walking||rig11.third||!ride10.bike||ride10.motor||drive11.active)return [];
 const [bar,phone,x,y,z,co,si,ce,se,lens]=eye,rect=canvas.getBoundingClientRect();
 const focal=Math.max(1.12*rect.height,lens*rect.width)*.5;
 const hits=[];
 function hit(id,m,a,b,c,w,h){
  if(!m?.length)return;
  const dx=m[0]+m[4]*a+m[8]*b+m[12]*c-x,dy=m[1]+m[5]*a+m[9]*b+m[13]*c-y,dz=m[2]+m[6]*a+m[10]*b+m[14]*c-z;
  const u=co*dx+si*dy,depth=u*ce-dz*se;
  if(depth<.09)return;
  const s=focal/depth;
  hits.push({id,x:rect.left+.5*rect.width+s*(dx*si-dy*co),y:rect.top+.5*rect.height-s*(u*se+dz*ce),w:Math.max(11,w*s),h:Math.max(11,h*s)})
 }
 hit('map',phone,0,0,.004,.045,.079);
 hit('bell',bar,.033,-.095,1.164,.038,.036);
 for(const side of [1,-1])hit(side>0?'+':'-',bar,-.010,.021+side*.016,1.169,.016,.015);
 return hits
}
function tapCycle13(x,y){
 let item=null,best=Infinity;
 for(const h of cycleControls13()){
  const dx=Math.abs(h.x-x),dy=Math.abs(h.y-y);
  if(dx<=h.w&&dy<=h.h&&dx+dy<best){best=dx+dy;item=h.id}
 }
 if(item==='map')openAtlas11();
 else if(item==='bell')bell11();
 else if(item){movingMap13.command(item);redraw(true)}
}
