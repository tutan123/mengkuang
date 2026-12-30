// Original car navigation drawn to a physical screen in the cockpit. Map and
// current position share the same metre-based geometry as the main HUD.
const instruments11={screen:document.createElement('canvas'),map:document.createElement('canvas'),key:'',epoch:0,cx:1e6,cy:1e6,time:0};
instruments11.screen.width=640;instruments11.screen.height=400;
instruments11.map.width=instruments11.map.height=896;
function instrumentUpdate11(){
 const d=drive11,r=rig11.frame,screen=instruments11;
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
