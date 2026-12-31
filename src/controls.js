function applySatellite(uri){
 const im=new Image();im.onload=()=>{
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sat);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  shaded=true;redraw();msg('Sentinel-2 影像 · 2022-10-19，10 米像元。');
 };im.onerror=satError;im.src=uri;
}
function satError(){msg('影像读取失败，已切回地表图。');$('layer').selectedIndex=0;satLoading=false;redraw()}
$('layer').onchange=()=>{
 if($('layer').selectedIndex==1&&!shaded&&!satLoading){
  const s=document.createElement('script');s.src='data/v3/sat.js';s.onerror=satError;document.body.append(s);satLoading=true;
  msg('读取本地卫星影像…');
 }else msg('楼号、地名或所选坐标系的经纬度。');
 redraw();
};
function select(i,go=true){pin9=null;
 openBuilding(i);selected=i;const r=B[i];
 $('zone').textContent='原图建筑　·　'+r[2];$('name').textContent=r[1]||'未标注建筑面';
 $('code').textContent=r[0];$('coords').textContent=coords9(r[4],r[5]);
 $('flags').replaceChildren();
 for(let s of [r[11],...r[12]]){
  let k=document.createElement('span');k.textContent=s;if(s!==r[11])k.className='warn';$('flags').append(k);
 }
 $('info').replaceChildren();
 const ht=({G:'GBA',C:'CMAB'})[r[8]]||'推估';
 const rows=[['主图源编号',r[3]],['图源面面积',r[9].toFixed(1)+' m²'],['资料楼高 · '+ht,r[7].toFixed(2)+' m'],['代表点海拔',r[6].toFixed(2)+' m'],['墙脚地势',r[10].map(x=>x.toFixed(1)).join(' – ')+' m'],['沿墙高差',(r[10][1]-r[10][0]).toFixed(2)+' m'],['01 接边差',r[14]?r[13].toFixed(3)+' m':'无裁让'],['06 实体立面',DETAIL[0][r[0]]?DETAIL[0][r[0]]+' 面':'未生成'],['01 立面细化',r[19]?r[19]+' 面':'未细化']];
 const extra10=FRONT10.sources[r[0]];
 if(extra10)rows.unshift(['沿街立面',extra10.join(' · ')]);
 const clash=MAP9.conflicts[r[0]];
 if(MAP9.roadMask[r[0]])rows.unshift(['疑似占道',Math.round(100*MAP9.roadMask[r[0]])+'% 与估计路面重合，已调出原面']);
 if(clash)rows.unshift(['路网待核',clash.map(([id,m])=>'OSM '+id+' 相交 '+m+' m').join('、')]);
 if(r[0]==='HL-611A1FEA9'||r[0]==='HL-38BF7D0C2'){$('name').textContent='储罐 · OSM';rows.unshift(['用途来源','OSM man_made=storage_tank'])}
 const [primary,side,pane,edge]=REGISTER[r[0]];
 rows.splice(1,0,['08 模型细节',primary+side?(primary+side)+' 处立面':edge?'附房檐下收边':'仅保留楼体，待核']);
 if(side)rows.splice(2,0,['新增侧墙',side+' 处，推演 '+pane+' 扇窗']);
 if(edge)rows.splice(2,0,['檐口推演',edge+' 段']);
 for(let [a,b] of rows){let k=document.createElement('dt'),n=document.createElement('dd');k.textContent=a;n.textContent=b;$('info').append(k,n)}
 $('section').href=$('back').href='../v3/地形对位.html#'+r[0];
 hash(r[0]);
 if(go){
  cx=r[4];cy=r[5];cz=r[6]-63+r[7]*.36;
  span=clamp(Math.max(2.95*r[18],3.6*r[7]),86,1500);$('showB').checked=true;
 }
 redraw(go);
}
function step(d){let i=list.indexOf(B[selected]);select(ids.get(list[(i<0?0:i+d+list.length)%list.length][0]))}
$('filter').onchange=()=>{
 list=B.filter(filters[$('filter').selectedIndex]);msg(list.length.toLocaleString()+' 条记录，可按 ← → 切换');
 $('mark').checked=[1,2,3,4].includes($('filter').selectedIndex);
 select(ids.get(list[0][0]));
};
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('search').onsubmit=e=>{
 e.preventDefault();let q=$('q').value.trim().toUpperCase(),p=$('result');p.replaceChildren();
 if(!q)return;
 if(q==='公园'||q==='OSM:655952446'){locate9(-1473.43,1606.79,'OSM 公园范围中心');return}
 const pois=POI.filter(o=>[o.name,...(o.aliases||[])].join(' ').toUpperCase().includes(q));
 if(pois.length){
  const exact=pois.find(o=>[o.name,...(o.aliases||[])].some(t=>t.toUpperCase()===q));
  if(exact){visit(exact);return}
  if(pois.length===1){visit(pois[0]);return}
  for(const o of pois.slice(0,28)){let el=document.createElement('button');el.textContent=o.name;el.onclick=()=>visit(o);p.append(el)}
  msg('找到 '+pois.length+' 处地名');return;
 }
 const xy=q.split(/[\s,，]+/).map(Number);
 let matches=[];
 if(xy.length===2&&xy.every(Number.isFinite)){
   if(xy[0]<50&&xy[1]>90)xy.reverse();
   const ll=crs9.value==='gcj'?GeoD9.gcjToWgs(...xy):xy;
   const [x,y]=xy9(...ll);locate9(x,y,crs9.value==='gcj'?'GCJ-02 → WGS84':'WGS84');return
 }else{
  const opts=MAP9.sites.filter(r=>r[0].toUpperCase().includes(q));
  if(opts.length){
   for(let [name,typ,id,x,y]of opts){
    let el=document.createElement('button');el.textContent=name+' · OSM '+id;el.onclick=()=>locate9(x,y,name);p.append(el)
   }
   msg('OSM 地名点 · '+opts.length+' 处');return
  }
  matches=B.filter(r=>r.slice(0,4).join(' ').toUpperCase().includes(q));
  msg(matches.length?'找到 '+matches.length+' 条记录'+(matches.length>30?'，显示前 30 条。':'。'):'未找到楼号、地名或坐标。');
 }
 function go(r){p.replaceChildren();list=B;$('filter').selectedIndex=0;select(ids.get(r[0]))}
 if(matches.length==1)return go(matches[0]);
 for(const r of matches.slice(0,30)){
   const b=document.createElement('button');b.type='button';b.textContent=(r[1]||r[2])+'　'+r[0];b.onclick=()=>go(r);p.append(b)
 }
};
function zoom(f){if(span*f>50)normalView();span=clamp(span*f,16,32000);redraw(true)}
function reset(){visit(POI[0])}
$('reset').onclick=reset;
$('town').onclick=()=>{
 normalView();cx=1500;cy=5525;cz=85;heading=0;elev=PI/2;span=1.055*Math.max(23400*Math.min(1,canvas.width/canvas.height),17750*Math.min(1,canvas.height/canvas.width));redraw(true);
};
$('market').onclick=()=>{reset();span=1530;heading=.12};
$('top').onclick=()=>{normalView();elev=elev>1.56?39*rad:PI/2;heading=0;redraw(true)};
$('north').onclick=()=>{normalView();heading=0;redraw(true)};
$('pan').onclick=()=>{$('pan').classList.toggle('on',pan=!pan)};
$('plus').onclick=()=>zoom(.63);$('minus').onclick=()=>zoom(1/.63);$('focus').onclick=()=>active?visit(active):select(selected);
$('fold').onclick=()=>{$('fold').textContent=document.body.classList.toggle('large')?'查看详情':'展开视图'};
for(let n of ['showR','showB','mark','trees','detail','tags','vintage','slivers'])$(n).onchange=()=>redraw(true);
const fingers=new Map();
canvas.oncontextmenu=e=>e.preventDefault();
function pinch(){const [a,b]=fingers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,move:e.button>0||pan||e.shiftKey,delta:e.button>0?6:0});
 if(fingers.size>1)fingers.forEach(f=>f.delta=10);
};
canvas.onpointermove=e=>{
 let f=fingers.get(e.pointerId);if(!f||!ready)return;
 const dx=e.clientX-f.x,dy=e.clientY-f.y,len=pinch();
 f.delta+=Math.hypot(dx,dy);f.x=e.clientX;f.y=e.clientY;
 if(fingers.size>1){if(len>2&&pinch()>2){if(walking)zoomView11(len/pinch());else zoom(len/pinch())}return}
 if(walking){turnCamera11(dx,dy);return}normalView();if(f.move){
  const q=span/Math.min(canvas.clientWidth,canvas.clientHeight);
  cx=clamp(cx+q*(-dx*Math.sin(heading)+dy*Math.cos(heading)/Math.sin(elev)),-10200,13200);
  cy=clamp(cy+q*(dx*Math.cos(heading)+dy*Math.sin(heading)/Math.sin(elev)),-3350,14400);
  cz=ground(cx,cy);
 }else{
  heading+=dx*.007;elev=clamp(elev+dy*.006,.235,PI/2);
 }
 redraw(true);
};
canvas.onpointerup=e=>{
 const f=fingers.get(e.pointerId);
 if(ready&&f&&f.delta<5){
  if(!walking)pick(e.clientX,e.clientY);
  else if(!f.move&&ride10.bike&&!ride10.motor&&!rig11.third)tapCycle13(e.clientX,e.clientY)
 }
 fingers.delete(e.pointerId);
};
canvas.onpointercancel=e=>fingers.delete(e.pointerId);
canvas.addEventListener('wheel',e=>{e.preventDefault();if(walking)return zoomView11(Math.exp(clamp(e.deltaY,-250,250)*.00134));zoom(Math.exp(clamp(e.deltaY,-250,250)*.0016))},{passive:false});
window.onkeydown=e=>{if($('detail7').open)return;if(e.key==='Escape'&&document.body.classList.contains('frame7'))return toggleFrame7();
 if(['INPUT','SELECT'].includes(e.target.tagName))return;
 if($('cinema').open||$('immersive').open)return;if(walking&&!$('archive').open){if(e.key==='Escape')return spot6?backToMap7():view5('air');let k=e.key.toLowerCase();if('wasd'.includes(k)){e.preventDefault();if(!keys5.size)requestAnimationFrame(go5);keys5.add(k);return}}
 if(e.key==='Escape'){$('settings').open=false;$('archive').close();return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
};
window.onhashchange=route;
function resize(){
 if(optics11.capturing)return;
 const f=ultra11?Math.min(Math.max(1.27,(devicePixelRatio||1)*1.115),2.1,4096/Math.max(canvas.clientWidth,canvas.clientHeight)):Math.min(devicePixelRatio||1,1.65,2300/Math.max(canvas.clientWidth,canvas.clientHeight))*[.62,.83,1][quality7];
 const q=f*budget11.res;
 const w=Math.max(1,Math.floor(canvas.clientWidth*q)),h=Math.max(1,Math.floor(canvas.clientHeight*q));
 if(canvas.width!==w)canvas.width=w;
 if(canvas.height!==h)canvas.height=h;
 redraw(true);
}
new ResizeObserver(resize).observe(canvas);
for(const [zone,id] of DETAIL[1])$('village').add(new Option(zone,id));
$('village').onchange=()=>{
 const id=$('village').value;if(!id)return;
 $('filter').selectedIndex=0;list=B;
 select(ids.get(id));span=690;heading=.54;elev=.746;redraw(true);
 msg('片区取景点取自聚落中的建筑面，不代表村委会位置。');
 $('village').value='';
};
