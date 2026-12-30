function hash(s){if(location.hash!=='#'+s)location.hash=s}
const mainSites=['mine','court','hospital','office','school','middle','hongqi','yuejin','guosha','baichong','tower','square'];
const thin={'court':'文化宫街区','middle':'湘锰中学','office':'矿办大楼 · 待考'};
const svgPaths={
 mine:'M2 18l7-12 4 6 3-4 6 10z M13 12l-3 6',
 court:'M12 11C-1 5 13 -3 13 8C19 -2 27 14 15 12C27 18 10 26 12 15C3 25 -3 8 9 12ZM12 10v4',
 hospital:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 school:'M1 9l11-6 11 6-11 6zM6 12v6l6 3 6-3v-6M22 10v7',
 office:'M2 21h20M4 18V8l8-5 8 5v10M7 10h10M8 13v5m4-5v5m4-5v5',
 house:'M2 11l10-8 10 8m-17-2v12h14V9M10 21v-7h4v7'};
function setup(){
 for(let k of mainSites){
   const o=byKey.get(k),btn=document.createElement('button');btn.id='go-'+k;btn.type='button';
   btn.innerHTML='<span class="ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+(svgPaths[k]||svgPaths[k==='middle'?'school':'house'])+'"/></svg></span>';
   btn.append(thin[k]||o.name);btn.onclick=()=>k==='court'?view5('air'):visit(o);$('book').append(btn);
 }
 $('return').onclick=()=>visit(last);
 $('today').onclick=()=>{$('vintage').checked=false;redraw(true)};
 $('past').onclick=()=>{$('vintage').checked=true;redraw(true)};
 $('q').addEventListener('input',()=>{$('result').replaceChildren();msg('')});
 $('archive').onclick=e=>{if(e.target===$('archive'))$('archive').close()};
}
const isOld=()=>$('vintage').checked;
function route(){
 let k=decodeURIComponent(location.hash.slice(1));
 if(active?.key===k||(!active&&k&&k===B[selected][0]&&$('building').hidden===false))return;
 if(ids.has(k.toUpperCase())){select(ids.get(k.toUpperCase()));return}
 if(k.startsWith('land-')){
  let [x,y,a]=k.slice(5).split(',').map(Number);
  if([x,y,a].every(Number.isFinite)&&x>=-10190&&x<=13190&&y>=-3342&&y<=14390&&placeFree11(x,y,a))return
 }
 if(k==='check'){visit(byKey.get('mine'),false);plan9(-336,-510,420);return}
 if(k==='moped11'){open6('row10',false);start10(true,true);return}
 if(k==='cycle10'||k==='rain10'){
  open6('row10',false);start10(true);
  if(k==='rain10'){setClimate10(2);minutes7=1200;time7();Object.assign(climate10,target10);climate10.wet=.85}
  return
 }
 if(k.startsWith('view-')&&SIX.poses[k.slice(5)])return open6(k.slice(5),false);
 if(!k)return open6('street',false);
 visit(byKey.get(k)||POI.find(o=>o.name===k)||byKey.get('tower'),false);
}
function openBuilding(i){
 let six=SIX.register[B[i][0]];
 $('detail6').textContent=six?'住宅细部推演　'+(six[1]||'楼号待核')+'　'+Object.entries(six[2]).map(([k,n])=>({机:'外机',晾:'晾架',表:'表箱',管:'落水管',笼:'窗笼',檐:'雨棚'}[k]||k)+' × '+n).join('　'):'';
 if(SLIVERS.has(B[i][0])){$('slivers').checked=true;dirty=true}
 normalView();active=null;$('building').hidden=false;$('site').hidden=true;$('compare').hidden=true;
 if(isOld()){$('vintage').checked=false;dirty=true}
 $('scroll').scrollTop=0;
 document.querySelectorAll('#book button').forEach(e=>e.classList.remove('on'));
}
function photo(o,i=0){
 const e=$('gallery');e.replaceChildren();$('reference').hidden=true;$('pair').classList.remove('paired');
 o.images.forEach(([src,n],j)=>{
  let b=document.createElement('button');b.textContent=n;b.className=i===j?'on':'';b.onclick=()=>photo(o,j);e.append(b)
 });
 const r=o.images.find(q=>q[1].startsWith('复原')),ref=o.images.find(q=>/^(实景|原图|老照片|花园市场)/.test(q[1]));
 if(r&&ref){
  let compare=document.createElement('button');compare.textContent='原始资料与模型并排看';compare.onclick=()=>{
    $('reference').src=ref[0];$('reference').hidden=false;$('full').src=r[0];$('pair').classList.add('paired');
    $('caption').textContent=o.name+'　·　原始资料与模型（不同视角）';for(const b of e.children)b.classList.toggle('on',b===compare)
  };e.prepend(compare)
 }
 $('caption').textContent=o.name+'　·　'+o.images[i][1];$('full').src=o.images[i][0];
 if(!$('archive').open)$('archive').showModal();
}
function visit(o,put=true){pin9=null;
 if(!o)return;
 normalView();last=active=o;if(o.key==='square')set5(false);if(put)hash(o.key);
 document.body.classList.remove('large');$('fold').textContent='展开视图';
 $('building').hidden=true;$('site').hidden=false;$('result').replaceChildren();$('q').value='';msg('');
 let k=o.key,has=o.x!=null,old=k==='office';
 $('compare').hidden=!old;$('vintage').checked=old;
 let area=o.type==='老片区',entry=k==='mine',court=k==='court';
 for(let t of mainSites)$('go-'+t).classList.toggle('on',k===t);
 const s=$('site');s.replaceChildren();
 function el(tag,text,cl='',parent=s){let e=document.createElement(tag);e.textContent=text;e.className=cl;parent.append(e);return e}
 el('div',entry?'湖南　/　湘潭市雨湖区':old?'2015 年附图　·　矿办归属待证':o.confidence,'k');
 el('h2',entry?'湘潭锰矿':old?'湘锰管理服务中心':o.name);
 if(o.images?.length){
  let b=el('button','','photo');b.onclick=()=>photo(o);
  let im=el('img','','',b);im.src=o.images[0][0];im.alt=o.name;
  el('span',o.images[0][1]+'　 /　共 '+o.images.length+' 张','',b);
 }
 if(court){
   const play=el('button','▶  看 12 秒街区漫游','btnlink');
   play.onclick=()=>{const d=$('cinema');d.showModal();$('film5').play().catch(()=>{})};
  }
  el('p',o.note);
 if(o.images?.length&&o.images.some(q=>q[1].startsWith('复原'))){
  const pair=el('button','原始资料与模型并排看','btnlink');
  pair.onclick=()=>{photo(o);$('gallery').firstChild.click()}
 }
 if(court)el('a','查看独立花坛研究与历史原图　↗','btnlink').href='../v4/palace/index.html';
 if(old)el('p','切换地图右下角的年份，可对比现有楼形和旧院复原。楼高、材质、院坪高差含推演。','sub');
 if(entry){
   el('button','走进文化宫前庭','btnlink').onclick=()=>view5('axis');
   el('button','北上矿山公园　→','backlink').onclick=()=>visit(byKey.get('park'));
  }
 if(k==='square')el('button','切换到文化宫复原','btnlink').onclick=()=>view5('air');if(k==='school')el('div','校界与操场沿 OSM 轮廓。硬地球场、蓝色球台及看台参照照片布置，位置为推演。','sub');
 if(k==='middle')el('div','操场参照卫星影像估绘。圆池和金属星饰参照视频与校园照片。','sub');
 if(k==='tower')el('div','玻璃中庭和灯笼参照现场照片，店招细字、尺度和配色含推演。','sub');
 if(k==='hospital'||k==='tower'){
  const more=el('div','','mini');let close=el('button',k==='tower'?'看大厦门厅':'看门诊正面','',more);
  close.onclick=()=>{
   if(walking)return open6(k==='tower'?'front':'entry');if(cutoff!==20000){visit(o);return}
   span=k==='tower'?30:29;heading=-1.571;elev=.165;cz=k==='tower'?12:16;cy=k==='tower'?-509:-604;
   cutoff=k==='tower'?-492:-583;$('sectionLabel').hidden=false;
   $('sectionLabel').onclick=()=>visit(o);redraw(true)
  }
 }
 if(has){
  el('div',o.lon.toFixed(6)+'° E　'+o.lat.toFixed(6)+'° N','sub');
  const row=el('div','','mini');
  if(o.hl&&ids.has(o.hl))el('button','查看关联面 '+o.hl,'',row).onclick=()=>select(ids.get(o.hl));
  if(area){
    el('a','核对四片区门牌 ↗','',row).href='../v4/areas/四片区复核.html';
    for(let a of POI.filter(p=>p.type==='楼号'&&p.name.startsWith(o.name.slice(0,2))))el('button',a.name.slice(2),'',row).onclick=()=>visit(a);
  }else if(['hospital','school','middle','office'].includes(k)){
   let pat=({hospital:/湘鹤/,school:/湘锰小学/,middle:/中学/,office:/管理服务中心/})[k];
   for(let a of POI.filter(p=>p!==o&&pat.test(p.name)&&p.key.startsWith('site')))el('button',a.name.replace(/湘鹤医院|湘锰小学|湘锰中学|湘锰管理服务中心（现地图）/g,t=>t.includes('现地图')?'现地图点位':''),'',row).onclick=()=>visit(a);
  }
  if(o.type==='楼号')el('div','公开门牌点只用来核对图源面，楼号与轮廓归属仍需复核。','sub');
 }
 if(o.sources?.length){
  const row=el('div','','mini');
  Array.from(new Set(o.sources)).slice(0,5).forEach((url,j)=>{
    let a=el('a','资料 '+(j+1)+' ↗','',row);a.href=url;a.title=url;a.target='_blank';a.rel='noopener noreferrer';
  });
 }
 $('scroll').scrollTop=0;
 $('back').href='../v3/地形对位.html'+(o.hl?'#'+o.hl:'');
 if(has){cx=o.x;cy=o.y;cz=ground(cx,cy)+4;span=o.span||150;heading=old?.29:k==='school'?.52:.44;elev=old?.82:k==='hospital'?.68:.93;}
 else{cx=-236;cy=-633;cz=11;span=1060;heading=.12;elev=1.03}
 if(k==='school'){cx=-605;cy=-327;cz=ground(cx,cy)+5}
 if(old){cx=242;cy=-401;cz=16}
 if(court){mode5=fused?'air':'now';cx=-97;cy=-523;cz=11.5;heading=-1.116;elev=.646;span=canvas.width<canvas.height?108:81}
 if(k==='hospital'){heading=-1.32;elev=.54;span=85;cx=-254;cy=-609;cz=16}
 if(k==='tower'){heading=-1.31;elev=.418;span=63;cz=13}
 if(k==='middle'){cx=150;cy=-1061;cz=25;span=292;heading=-1.16;elev=.93}
 if(k==='school'){heading=.21;elev=.84;span=194}
 if(o.name==='湘锰中学西门'){span=39;heading=-1.67;elev=.62}
 if(o.name==='湘锰小学北门'){span=34;heading=3.065;elev=.38}
 if(o.name==='湘鹤医院西门'){span=63;heading=-1.57;elev=.30;cy=-602;cz=16}
 if(k==='square'){span=152;elev=.63;heading=-.23}
 $('showB').checked=true;$('showR').checked=true;$('settings').open=false;redraw(true);
}
const buttons=new Map();
function labels(){ui5();if(walking){
 if(spots10[spot6]&&$('spawn10').value!==spot6)$('spawn10').value=spot6;
 return
}
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(w,h)/span,s=Math.sin(heading),c=Math.cos(heading),u=Math.sin(elev),v=Math.cos(elev),boxes=[];
 const old=isOld();$('past').classList.toggle('on',old);$('today').classList.toggle('on',!old);
 const dist=88/scale,a=Math.pow(10,Math.floor(Math.log10(dist))),d=[5,2,1].find(k=>k*a<=dist)*a;
 $('ruler').style.width=(d*scale)+'px';$('ruler').textContent=d>=1000?d/1000+' km':d+' m';
 const seen=new Set();
 function px(x,y,z){let dx=x-cx,dy=y-cy;return [w/2+scale*(s*dx-c*dy),h/2-scale*((c*dx+s*dy)*u+(z-cz)*v)]}
 render9(px,w,h,scale);
 function overlayRing(ring,line){
  ctx.setLineDash([5,3]);ctx.beginPath();
  for(let [x,y] of ring)ctx.lineTo(...px(x,y,ground(x,y)+.2));
  ctx.closePath();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([])
 }
 const kiosk=o=>(active?.key==='hospital'&&o.name.includes('医院')&&span<110)||(active?.key==='tower'&&span<100);
 if($('tags').checked&&cutoff===20000){
  if((active?.key==='school'||span<420)&&Math.abs(cx+600)<680)overlayRing(SURF.campus.ring,'#ffefad');
  if(typeof CAMPUS2!=='undefined'&&(active?.key==='middle'||span<470)&&Math.abs(cx-150)<650)overlayRing(CAMPUS2,'#ffefad');
  const draw=(o,label=o.name,area=false)=>{
   let key=o.key;if(!Number.isFinite(o.x)||seen.has(key))return;
   const isActive=active?.key===key,sw=label.length*(area?16:12.5)+32;
   const r=o.hl&&B[ids.get(o.hl)];let z=ground(o.x,o.y)+.8;
   if(r)z=r[6]-63+r[7];if(key==='office'&&old)z=13;if(fused&&key==='court')z=23;if(fused&&key==='square')return;if(fused&&span<105&&active?.key==='court')return;
   const [x,y]=px(o.x,o.y,z);
   if(x<sw*.5+3||x>w-sw*.5-3||y<44||y>h-20)return;
   if((x<290&&y<112)||(x>w-98&&y<306)||(x<350&&y>h-33))return;
   if(!isActive&&((!active||active?.x!=null)&&span<280&&Math.hypot(x-w*.5,y-h*.5)<55))return;
   if(boxes.some(([l,t,r,b])=>x+sw/2>l&&x-sw/2<r&&y>t&&y-40<b))return;
   let e=buttons.get(key);if(!e){
    e=document.createElement('button');e.title=o.name;e.addEventListener('click',()=>o.zone?select(ids.get(o.zone)):visit(o));buttons.set(key,e);$('labels').append(e)
   }
   e.textContent=label;e.className=isActive?'active':area?'area':'';e.style.left=x+'px';e.style.top=y-13+'px';e.style.display='flex';e.style.setProperty('--c',area?'#cf9d58':key==='hospital'?'#b53e24':o.type==='楼号'?'#c48339':'#217264');
   if(!area)e.prepend(document.createElement('i'));
   seen.add(key);boxes.push([x-sw/2,y-46,x+sw/2,y+3]);
  };
  if(span>2100){
   for(let [name,id]of DETAIL[1]){
    const r=B[ids.get(id)];draw({name,zone:id,key:'zone'+id,x:r[4],y:r[5]},name,true)
   }
  }else{
   if(active&&active.x!=null&&span>112)draw(active,active.key==='office'?'管理服务中心 · 2015':active.key==='court'?(fused?'文化宫 · 推定':'文化宫 · 导航点'):active.name);
   for(const o of [POI[1],...POI.slice(6,10),...POI.slice(2,6),byKey.get('tower'),...POI.slice(10)]){
     if(o===active&&span<=112)continue;
     if(kiosk(o))continue;
     if(o.tier===2&&o.key!=='tower'&&span>790&&!['鹤龄大厦','鹤岭农贸市场','中国邮政','鹤龄派出所','鹤岭广场'].includes(o.name))continue;
     if(o.tier===3&&span>425||o.tier===4&&span>392)continue;
     draw(o,o.key==='court'?(fused?'文化宫 · 推定':'文化宫 · 导航点'):o.key==='office'?'管理服务中心 · 2015':o.key==='middle'?'湘锰中学':o.name,o.type==='老片区');
   }
  }
  const used=new Set();
  for(const [name,points] of ROADS){
    if(used.has(name)||points.length<2)continue;
    let a=null,prev=null;
    for(let [x,y,z]of points){
      let p=px(x,y,z+.22);
      if(!a){a=p;continue}
      if(Math.hypot(a[0]-p[0],a[1]-p[1])<name.length*16+22)continue;
      let X=(a[0]+p[0])/2,Y=(a[1]+p[1])/2,ang=Math.atan2(p[1]-a[1],p[0]-a[0]);a=p;
      if(X<50||X>w-50||Y<90||Y>h-65||boxes.some(([l,t,r,b])=>X+36>l&&X-36<r&&Y+35>t&&Y-35<b))continue;
      ctx.save();ctx.translate(X,Y);ctx.rotate(Math.cos(ang)<0?ang+PI:ang);ctx.font='bold 12px Microsoft YaHei';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#394636ca';ctx.fillStyle='#fff1bd';ctx.strokeText(name,0,4);ctx.fillText(name,0,4);ctx.restore();used.add(name);break;
    }
  }
 }
 for(let [k,e] of buttons)if(!seen.has(k))e.style.display='none';
}

let walking=false,fused=true,clay=false,mode5='air';
const court5=byKey.get('court'),ref5=[court5.x,court5.y,court5.lon,court5.lat];
for(const o of POI)o.images=[];
let spot6=null;
const loc6={roam:'tower',signal:'tower',foot:'middle',far:'middle',close:'middle',side:'middle',pond:'middle',street:'tower',front:'tower',kiosk:'tower',shops7:'tower',market:'tower',stall:'tower',shops:'tower',avenue:'tower',campus:'middle',stand:'middle',quad:'middle',playground:'school',lane2:'yuejin',entry:'hospital'};
const menu6={roam:'沿街走',signal:'路口',foot:'校园走',close:'教学楼',pond:'圆池',side:'侧翼',street:'主街',front:'大厦',hospital:'医院',school:'小学',lane2:'跃进巷'};
