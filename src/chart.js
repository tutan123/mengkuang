// Vector cartography. The same rings drive map symbols, picking and physical collision.
const atlas11={points:[],focus:null,factor:1.02,x:0,y:0,custom:null,cache:null,grab:new Map(),travel:0,mode:'spots'};
const hasXY11=(g,x,y,r)=>g[2]<=x+r&&g[4]>=x-r&&g[3]<=y+r&&g[5]>=y-r;
const chartColor11={water:'#255764',wood:'#243f38',scrub:'#2b4138',park:'#2b5041',forest:'#26463c',grassland:'#284338',farmland:'#3c4536',industrial:'#363e40',residential:'#29383b'};
function chartBase11(ctx,x,y,width,height,factor,full){
 const w=width/2,h=height/2,r=Math.hypot(w,h)/factor;
 const path=(p,loop)=>{
  if(!p||!p.length)return;
  ctx.moveTo(w-(p[0][1]-y)*factor,h-(p[0][0]-x)*factor);
  for(let j=1;j<p.length;j++)ctx.lineTo(w-(p[j][1]-y)*factor,h-(p[j][0]-x)*factor);
  if(loop)ctx.closePath()
 };
 ctx.fillStyle='#17292d';ctx.fillRect(0,0,width,height);
 if(rail8()){
   ctx.fillStyle='#364346';ctx.fillRect(w+4*factor,h-53*factor,29*factor,103*factor);
   ctx.strokeStyle='#87908b';ctx.lineWidth=1.2;
   for(let j=0;j<5;j++){
    ctx.beginPath();path([[137,-17-j*5.1],[-135,-17-j*5.1]]);ctx.stroke()
   }
   return
 }
 relief11(ctx,x,y,w,h,factor,full);
 for(let group of [MAP9.land,MAP9.water,MAP9.extra]){
  for(let item of group){
   if(!hasXY11(item,x,y,r))continue;
   ctx.fillStyle=(chartColor11[item[0]]||'#344343')+(group===MAP9.water?'ff':'60');ctx.beginPath();
   for(let ring of item[6])path(ring,true);ctx.fill('evenodd')
  }
 }
 ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<4;i++){
  let kind=['waterway','railway','highway','highway'][i];
  ctx.beginPath();
  for(let item of MAP9.roads){
   if(item[0]!==kind||!hasXY11(item,x,y,r))continue;
   for(let row of item[6])path(row,false)
  }
  ctx.strokeStyle=['#306574','#929389','#101e22','#627075'][i];
  if(i===1)ctx.setLineDash([3,4]);
  ctx.lineWidth=[Math.max(1.22,4*factor),Math.max(.92,factor),Math.max(2.32,factor*8.4)+2,Math.max(1.26,factor*8.2)][i];
  ctx.stroke();ctx.setLineDash([])
 }
 const yard=DISTRICT11.rail;
 linework11(ctx,yard,x,y,r,factor,path);
 if(factor>.062){
  const fullDots=factor>.278;
  let c=0;
  ctx.fillStyle=factor>.22?'#405256':'#394b4f';ctx.strokeStyle='#617173';ctx.lineWidth=.58;ctx.beginPath();
  for(let i=0;i<B.length;i++){
   let row=B[i];
   if(Math.abs(row[4]-x)>r+72||Math.abs(row[5]-y)>r+72)continue;
   const rings=geoRings9.get(row[0]);if(!rings||rings.optional9&&!$('slivers').checked)continue;
   if(fullDots)for(let ring of DISTRICT11.splits?.[row[0]]||rings)path(ring,true);
   else if(row[9]>46)ctx.rect(w-(row[5]-y)*factor-.7,h-(row[4]-x)*factor-.72,1.37,1.44);
   if(++c%385===0){ctx.fill('evenodd');if(fullDots)ctx.stroke();ctx.beginPath()}
  }
  ctx.fill('evenodd');if(fullDots)ctx.stroke();
  if(fullDots){
   ctx.setLineDash([3,3]);ctx.strokeStyle='#cca669';ctx.fillStyle='#504948';
   for(let [,ring] of DISTRICT11.inferred){ctx.beginPath();path(ring,true);ctx.fill();ctx.stroke()}
   for(let [,w,d,h,ring]of DISTRICT11.rail?.plan||[]){ctx.beginPath();path(ring,true);ctx.fill();ctx.stroke()}
   ctx.setLineDash([]);
  }
 }
 if(full){
  const grid=10**Math.ceil(Math.log10(63/factor));
  ctx.lineWidth=.71;ctx.strokeStyle='#c5dcdf0d';ctx.beginPath();
  for(let i=Math.floor((x-r)/grid)*grid;i<x+r;i+=grid){let Y=h-(i-x)*factor;ctx.moveTo(0,Y);ctx.lineTo(width,Y)}
  for(let i=Math.floor((y-r)/grid)*grid;i<y+r;i+=grid){let X=w-(i-y)*factor;ctx.moveTo(X,0);ctx.lineTo(X,height)}
  ctx.stroke()
 }
}
function paintChart11(canvas,full){
 let ratio=Math.max(1,Math.min(full?1.55:1.68,devicePixelRatio||1.2));
 const state=atlas11,width=canvas.clientWidth,height=canvas.clientHeight;
 if(width<16||height<16)return;
 let origin=full?state:{x:cx,y:cy,factor:drive11.active?.544:rig11.drone?.327:ride10.bike?.861:1.193};
 const {x,y,factor}=origin;
 const pt=(a,b)=>[width*.5-(b-y)*factor,height*.5-(a-x)*factor];
 const pixels=Math.ceil(width*ratio),lines=Math.ceil(height*ratio);
 if(canvas.width!==pixels||canvas.height!==lines){canvas.width=pixels;canvas.height=lines}
 const ctx=canvas.getContext('2d',{alpha:false});ctx.setTransform(ratio,0,0,ratio,0,0);
 const cacheKey=full?'atlas':'cache';
 let base=state[cacheKey],rim=full?6:79;
 if(!base||Math.abs(base.x-x)*factor>rim-3||Math.abs(base.y-y)*factor>rim-3||base.w!==width||base.h!==height||base.factor!==factor||base.rail!==!!rail8()||base.footprint!==$('slivers').checked){
  let cv=new OffscreenCanvas(Math.ceil((width+2*rim)*ratio),Math.ceil((height+2*rim)*ratio));
  let g=cv.getContext('2d');g.scale(ratio,ratio);
  chartBase11(g,x,y,width+rim*2,height+rim*2,factor,full);
  state[cacheKey]=base={x,y,w:width,h:height,factor,cv,rail:!!rail8(),footprint:$('slivers').checked}
 }
 ctx.drawImage(base.cv,-rim-(base.y-y)*factor,-rim-(base.x-x)*factor,width+2*rim,height+2*rim);
 ctx.lineJoin='round';ctx.lineCap='round';
 const circle=(x,y,r,c,stroke='',weight=1)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=weight;ctx.stroke()}
 };
 const pos=pt(cx,cy),nav=nav11;
 trainInk11(ctx,pt,factor);
 if(nav.path.length>1&&!rail8()&&!nav.arrived){
  let seg=nav.path;
  for(let layer=0;layer<2;layer++){
   ctx.lineWidth=layer?(full?4.3:2.63):(full?7.63:4.8);
   for(let dash=0;dash<2;dash++){
    ctx.strokeStyle=!layer?'#0c2021':dash?'#ffdc9a':'#ffc968';
    ctx.setLineDash(dash?[3.01,6.3]:[]);ctx.beginPath();
    for(let j=nav.cursor;j<seg.length-1;j++)if(Number(nav.gaps.includes(j))===dash){
     ctx.moveTo(...(j===nav.cursor?pos:pt(...seg[j])));ctx.lineTo(...pt(...seg[j+1]))
    }
    ctx.stroke()
   }
  }
  ctx.setLineDash([])
 }
 if(!full){
  if(!rail8()&&live7&&nav.drawTraffic){
   for(const t of traffic7)circle(...pt(t.x,t.y),1.45,'#d1e2df');
   for(const t of people7)circle(...pt(t.x,t.y),1.14,'#a4d3ae')
  }
  for(let t of targets11)if(!rail8())circle(...pt(t.x,t.y),2.63,'#d8d7b1','#182627',.96);
 }else{
  state.points=[];
  const spots=state.custom?[...targets11,state.custom]:[...targets11];
  spots.sort((a,b)=>Number(b.id===state.focus?.id)-Number(a.id===state.focus?.id));
  let cells=[];
  if(!rail8())for(let t of spots){
   const [a,b]=pt(t.x,t.y);if(a< -39||a>width+39||b< -39||b>height+39)continue;
   const on=t.id===state.focus?.id;
   state.points.push([a,b,t]);
   const active=on||nav.target?.id===t.id;
   if(active||factor<.32)circle(a,b,active?9:5.2,active?'#ffc55b':'#b8d5d3','#162a2a',2.7);
   else movingMap13.symbol(ctx,t,a,b,factor>.77?9:7);
   if(active)circle(a,b,3,'#1e302d');
   if(!on&&cells.some(([X,Y])=>Math.abs(b-Y)<24&&Math.abs(a-X)<112))continue;
   cells.push([a,b]);
   ctx.textAlign='center';ctx.font=(active?'700 14px':'500 12px')+' "Microsoft YaHei UI","PingFang SC",sans-serif';
   ctx.lineWidth=3.9;ctx.strokeStyle='#1a2b2c';ctx.fillStyle=active?'#ffe4a9':'#ecf1e8';
   ctx.strokeText(t.title,a,b-15);ctx.fillText(t.title,a,b-15)
  }
  let scale=10**Math.floor(Math.log10(99/factor));if(scale*factor<26)scale*=5;else if(scale*factor<48)scale*=2;
  ctx.strokeStyle='#bdced1';ctx.lineWidth=1;ctx.fillStyle='#e4eae7';ctx.beginPath();
  let a=26,b=height-26;ctx.moveTo(a,b-5);ctx.lineTo(a,b);ctx.lineTo(a+factor*scale,b);ctx.lineTo(a+factor*scale,b-5);ctx.stroke();
  ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText(meters11(scale),a,b-11)
 }
 if(!rail8()&&nav.target){
  const t=pt(nav.target.x,nav.target.y);circle(t[0],t[1],5.1,'#ffc55b','#1a2b2c',1.3)
 }
 ctx.save();ctx.translate(...pos);ctx.rotate(-(heading+(rig11.orbit||0)));
 let r=full?12.3:8.6;
 const cone=ctx.createRadialGradient(0,0,0,0,0,4.72*r);
 cone.addColorStop(0,'#a4eadd95');cone.addColorStop(1,'#85ebcd00');
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,4.72*r,-2.28,-.86);ctx.fillStyle=cone;ctx.fill();
 ctx.beginPath();ctx.moveTo(0,-r*1.38);ctx.lineTo(.782*r,.983*r);ctx.lineTo(0,.524*r);ctx.lineTo(-.782*r,.983*r);ctx.closePath();
 ctx.fillStyle='#66e9c8';ctx.strokeStyle='#0a3434';ctx.lineWidth=3.18;ctx.stroke();ctx.fill();ctx.restore()
}
function centerChart11(x=cx,y=cy,f=atlas11.factor){
 Object.assign(atlas11,{x,y,factor:clamp(f,.036,6.)});
 paintChart11($('fullMap11'),true)
}
function chartZoom11(mult,X=0,Y=0){
 let a=atlas11,f=clamp(a.factor*mult,.036,6.);
 centerChart11(a.x+Y*(1/f-1/a.factor),a.y+X*(1/f-1/a.factor),f)
}
function bindChart11(){
 const el=$('fullMap11'),a=atlas11;
 function local(e){
  let r=el.getBoundingClientRect();
  return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]
 }
 el.onwheel=e=>{e.preventDefault();chartZoom11(Math.exp(-clamp(e.deltaY,-160,160)*.0026),...local(e))};
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);a.travel=0;a.grab.set(e.pointerId,local(e))};
 const dist=()=>{const [a0,a1]=a.grab.values();return a0&&a1?Math.hypot(a0[0]-a1[0],a0[1]-a1[1]):.0};
 el.onpointermove=e=>{
   const cur=a.grab.get(e.pointerId);if(!cur)return;
   const next=local(e),d=dist();a.grab.set(e.pointerId,next);
   if(a.grab.size>1){a.travel=101;if(d>3)chartZoom11(dist()/d);return}
   const vx=next[0]-cur[0],vy=next[1]-cur[1];a.travel+=Math.hypot(vx,vy);
   centerChart11(a.x+vy/a.factor,a.y+vx/a.factor)
 };
 el.onlostpointercapture=e=>a.grab.delete(e.pointerId);
 el.onpointerup=e=>{
   a.grab.delete(e.pointerId);
   if(a.travel>6||e.button>0||rail8())return;
   const [X,Y]=local(e),u=X+el.clientWidth/2,v=Y+el.clientHeight/2;
   let item=a.points.reduce((best,q)=>{let d=Math.hypot(q[0]-u,q[1]-v);return d<best[0]?[d,q[2]]:best},[19,null])[1];
   if(!item){
    const x=clamp(a.x-Y/a.factor,-10180,13180),y=clamp(a.y-X/a.factor,-3340,14388);
    const [rec]=nearest9(x,y,1,true);
    const id=rec&&rec.d<6?rec.r[0]:'';
    let pt=safe7(x,y);
    if(!pt)return;
    item=a.custom={id:'mark',title:id?(rec.r[1]||rec.r[2]||'建筑'):'地图标记',type:id||coords9(x,y),x:pt[0],y:pt[1],house:id};
   }
   focus11(item,false)
 }
}
