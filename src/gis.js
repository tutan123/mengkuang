let active=null,last=POI[0],cutoff=20000;
function normalView(){if(walking)reset10();spot6=null;if(walking){walking=false;span=92;elev=.55;mode5=fused?"air":"now";ui5()}cutoff=20000;$('sectionLabel').hidden=true}
// Offline vectors in Blender metres. Rasterize land use once onto the 10 m base.
function land9(image){
 const cv=document.createElement('canvas');cv.width=image.width;cv.height=image.height;
 const c=cv.getContext('2d');c.drawImage(image,0,0);
 const colors={wood:'#405f40',forest:'#486747',farmland:'#b7a96a',residential:'#bbaa93',industrial:'#968b7c',grassland:'#98aa66',scrub:'#789158',wetland:'#648d7c',bare_rock:'#948270',farmyard:'#b6a380',meadow:'#a1ae75',park:'#59814d',water:'#437670'};
 for(const [kind,,,,,,rings]of [...MAP9.land,...MAP9.water,...MAP9.extra]){
   if(!colors[kind])continue;
   c.fillStyle=colors[kind];c.globalAlpha=kind==='water'||kind==='park'?.87:.57;
   c.beginPath();
   for(const ring of rings){
    for(let i=0;i<ring.length;i++){
     const [x,y]=ring[i],a=(14405-y)/10,b=(10205+x)/10;
     if(i)c.lineTo(a,b);else c.moveTo(a,b)
    }
    c.closePath()
   }
   c.fill('evenodd')
 }
 return cv
}
for(let id of Object.keys(MAP9.roadMask))SLIVERS.add(id);
const geoRings9=new Map(),geoIssues9=[],crs9=$('crs9');
let pin9=null,clipped9=0;
for(let i=0;i<BOUNDS7.length;i++){
 const ring=BOUNDS7[i],id=KEYS9[i];geoRings9.set(id,ring);
 if(SLIVERS.has(id))ring.optional9=true
}
for(let id of Object.keys(MAP9.conflicts))if(ids.has(id))geoIssues9.push(B[ids.get(id)]);
const ll9=(x,y)=>[112.857-(y+727.6)/98386.374,27.973+(x-629.21)/110819.015];
const xy9=(lng,lat)=>[(lat-27.973)*110819.015+629.21,-727.6-(lng-112.857)*98386.374];
function coords9(x,y){
 let ll=ll9(x,y);
 if(crs9.value==='gcj')ll=GeoD9.wgsToGcj(...ll);
 return (crs9.value==='gcj'?'GCJ-02':'WGS84')+'  '+ll.map(v=>v.toFixed(6)).join(', ')
}
function boundaryDistance9(x,y,rings){
 let inside=false,d=Infinity;
 for(const ring of rings)for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  let [a,b]=ring[i],[c,d1]=ring[j],u=c-a,v=d1-b;
  let t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1),0,1);
  d=Math.min(d,(x-a-t*u)**2+(y-b-t*v)**2);
  if((b>y)!==(d1>y)&&x<a+(y-b)*u/v)inside=!inside
 }
 return inside?0:Math.sqrt(d)
}
function nearest9(x,y,num,walk=false){
 // r[18] is a display extent only. Use an exact lower bound for pruning.
 const top=[];
 for(let r of B){
  let rings=geoRings9.get(r[0]);if(!rings||walk&&rings.optional9&&!$('slivers').checked)continue;
  let d=top.length<num?Infinity:top[num-1].d;
  if(Math.abs(x-r[4])>d+EXT9.get(r[0])||Math.abs(y-r[5])>d+EXT9.get(r[0]))continue;
  const distance=boundaryDistance9(x,y,rings);
  if(top.length<num||distance<d){
   top.push({r,d:distance});top.sort((a,b)=>a.d-b.d);top.length=Math.min(top.length,num)
  }
 }
 return top
}
const EXT9=new Map();
for(const r of B){
 const ring=geoRings9.get(r[0])?.[0];if(!ring)continue;
 let d=0;for(const [x,y]of ring)d=Math.max(d,Math.abs(x-r[4]),Math.abs(y-r[5]));
 EXT9.set(r[0],d+.01)
}
function plan9(x,y,width=230){
 stopFly8();normalView();$('vintage').checked=false;
 cx=x;cy=y;cz=ground(x,y);heading=0;elev=PI/2;span=width;
 $('check9').checked=true;$('settings').open=false;
 $('showR').checked=true;redraw(true)
}
function locate9(x,y,label){
 if(x< -10200||x>13200||y< -3350||y>14400){msg('超出地图范围，请核对坐标系与数值。');return}
 pin9=[x,y];plan9(x,y);
 const near=nearest9(x,y,5);
 msg(label+' · '+(near[0].d<.001?'落在建筑面内':'距最近轮廓 '+near[0].d.toFixed(1)+' m'));
 const p=$('result');p.replaceChildren();
 for(const {r,d}of near){
  let el=document.createElement('button');el.type='button';
  el.textContent=(r[1]||r[0])+' · '+d.toFixed(1)+' m';
  el.onclick=()=>{p.replaceChildren();select(ids.get(r[0]));pin9=[x,y];redraw()};
  p.append(el)
 }
}
function clearResults9(){$('result').replaceChildren();$('q').value='';msg('')}
function gotoCheck9(){
 const [x,y]=rail8()?[-336,-526]:[cx,cy];
 plan9(x,y,walking?275:clamp(span,155,1400))
}
$('plan9').onclick=()=>{if(!walking&&$('check9').checked){$('check9').checked=false;pin9=null;redraw()}else gotoCheck9()};
$('check9').onchange=()=>{if($('check9').checked)gotoCheck9();else {pin9=null;redraw()}};
crs9.onchange=()=>{if(!walking)redraw();if(!active&&B[selected])$('coords').textContent=coords9(B[selected][4],B[selected][5]);msg('已选择 '+crs9.selectedOptions[0].textContent+'，可输入经纬度后搜索。')};
$('step9').onclick=()=>{
 clearResults9();const i=geoIssues9.indexOf(B[selected]);
 let r=i<0?geoIssues9.reduce((a,b)=>Math.hypot(b[4]-cx,b[5]-cy)<Math.hypot(a[4]-cx,a[5]-cy)?b:a):geoIssues9[(i+1)%geoIssues9.length];
 select(ids.get(r[0]));plan9(r[4],r[5],Math.max(125,3*r[18]))
};
$('end9').onclick=()=>{$('check9').checked=false;pin9=null;redraw()};
function render9(px,w,h,scale){
 const on=$('check9').checked&&!walking;
 document.body.classList.toggle('verify9',on);$('status9').hidden=!on;$('plan9').classList.toggle('enabled',on);
 $('plan9').textContent=on?'退出核对':'地图核对';
 if(!on)return;
 const [gx,gy]=pin9||[cx,cy];$('read9').textContent=coords9(gx,gy)+'　·　'+(ground(gx,gy)+63).toFixed(1)+' m';
 const range=Math.hypot(w,h)/scale*.62/Math.max(.16,Math.sin(elev))+120;
 ctx.save();ctx.setLineDash([]);ctx.lineJoin='round';
 function path(rings,close=true){
  ctx.beginPath();
  for(let ring of rings){
   let start=true;
   for(let [x,y]of ring){
    const q=px(x,y,ground(x,y));if(start)ctx.moveTo(...q);else ctx.lineTo(...q);start=false
   }
   if(close)ctx.closePath()
  }
 }
 function stroke(style,width){ctx.strokeStyle=style;ctx.lineWidth=width;ctx.stroke()}
 const colors={water:'#65dcff',waterway:'#65dcff',highway:'#ffe89e',railway:'#fcab63',building:'#53ffe5'};
 for(const data of [MAP9.water,MAP9.roads,MAP9.osm,MAP9.extra])for(const [kind,id,x,y,X,Y,rings]of data){
  if(x>cx+range||y>cy+range||X<cx-range||Y<cy-range)continue;
  path(rings,data!==MAP9.roads);
  if(data===MAP9.roads){stroke('#483527ad',span<2800?3.8:1.9);if(kind==='railway')ctx.setLineDash([6,4])}
  stroke(colors[kind]||'#B6FF9D',span<2800?1.9:.9);ctx.setLineDash([]);
 }
 for(const r of geoIssues9){
  if(Math.abs(r[4]-cx)>range||Math.abs(r[5]-cy)>range)continue;
  path(geoRings9.get(r[0]));ctx.fillStyle='#ec304659';ctx.fill('evenodd');stroke('#ff4d5c',1.7)
 }
 if(!pin9&&active===null&&B[selected]&&Math.hypot(cx-B[selected][4],cy-B[selected][5])<1){
  const rings=geoRings9.get(B[selected][0]);if(rings){path(rings);stroke('#fff',2)}
 }
 const target=pin9?px(...pin9,ground(...pin9)):[w/2,h/2];
 ctx.translate(...target);ctx.beginPath();ctx.arc(0,0,7,0,PI*2);
 for(let t=0;t<4;t++){ctx.moveTo(0,4);ctx.lineTo(0,14);ctx.rotate(PI/2)}
 stroke('#183028',4);stroke('#fff',1.8);ctx.restore()
}

const byKey=new Map(POI.map(o=>[o.key,o]));
