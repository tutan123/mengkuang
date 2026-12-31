// Browser search, picked building and route destinations share the same coordinate system.
function nearestPlace11(x=cx,y=cy){
 let result=null,d=1e7;
 for(let t of targets11){let m=Math.hypot(t.x-x,t.y-y);if(m<d){result=t;d=m}}
 return [result,d]
}
function choice11(r){
 const pt=safe7(r[4],r[5]);
 if(!pt)return null;
 return {title:r[1]||r[2]||'未标注房屋',id:'mark',type:r[0],house:r[0],x:pt[0],y:pt[1]}
}
function focus11(t,recenter=true){
 if(!t)return;
 const a=atlas11;
 a.focus=t;a.custom=t.id==='mark'?t:null;
 $('aim11').textContent=t.title;
 const far=Math.hypot(t.x-cx,t.y-cy);
 $('meter11').textContent=t.flight?t.type:rail8()?'切换至全镇坐标':(t.house?t.house+' · ':'')+meters11(far)+' · 直线';
 $('routeGo11').hidden=!!t.flight||!!rail8();
 $('goto11').textContent=t.flight?'起飞':'前往';
 $('audit11').textContent=t.flight?'原片对照':'核对建筑 ↗';
 for(let el of $('sites11').children)el.classList.toggle('selected11',el.dataset.key===(t.house||t.id));
 if(recenter&&!rail8()&&t.local!==true){
  const d=Math.hypot(t.x-cx,t.y-cy);
  if(!t.house&&d>63&&d<1800){
   let map=$('fullMap11'),factor=.66*Math.min(map.clientWidth/(1+Math.abs(t.y-cy)),map.clientHeight/(1+Math.abs(t.x-cx)));
   centerChart11((cx+t.x)*.5,(cy+t.y)*.5,Math.min(1.75,factor))
  }else centerChart11(t.x,t.y,t.house?2.26:1.68)
 }else paintChart11($('fullMap11'),true)
}
function entries11(){
 const a=atlas11,flights=a.mode==='flights',query=$('query11').value.trim().toUpperCase();
 const list=$('sites11');list.replaceChildren();
 $('streetList11').classList.toggle('selected11',!flights);$('flightList11').classList.toggle('selected11',flights);
 $('query11').placeholder=flights?'搜索镜头或视频编号':'搜索地名、楼号或建筑编号';
 function add(t,lookup){
  const b=document.createElement('button'),icon=document.createElement('i'),name=document.createElement('span'),label=document.createElement('b'),sub=document.createElement('small'),d=document.createElement('em');
  b.dataset.key=t.house||t.id;
  if(!t.house&&footprints11[t.id])b.classList.add('stamped11');
  icon11(icon,t.flight?'drone':t.house?'house':'pin');
  label.textContent=t.title;sub.textContent=t.type;
  d.textContent=t.flight?t.local?'老站':'航拍':rail8()?'':meters11(Math.hypot(t.x-cx,t.y-cy));
  if(b.classList.contains('stamped11'))d.textContent='✓ '+d.textContent;
  b.classList.toggle('selected11',b.dataset.key===(a.focus?.house||a.focus?.id));
  b.onclick=()=>{let f=lookup?lookup():t;if(f)focus11(f);else{$('meter11').textContent='附近没有找到落脚点'}};
  b.ondblclick=()=>{if(a.focus?.id===t.id&&a.focus?.house===t.house)$('goto11').click()};
  name.append(label,sub);b.append(icon,name,d);list.append(b);
 }
 if(flights){
  for(let [id,title,src,sec,area,[x,y]]of AIR8)if((id+title+area+src+(area==='rail'?'老站':'')).toUpperCase().includes(query))
   add({id,title,flight:true,local:area==='rail',x,y,type:src+' · 第 '+sec+' 秒'})
 }else{
  for(let t of targets11)if((t.title+t.type+t.id).toUpperCase().includes(query))add(t);
  if(query){
   let taken=0;
   for(let r of B){
    if(!r.slice(0,4).join(' ').toUpperCase().includes(query))continue;
    add({title:r[1]||r[2],house:r[0],type:r[0],id:'mark',x:r[4],y:r[5]},()=>choice11(r));
    if(++taken>=40)break
   }
  }
 }
 if(!list.childElementCount){const p=document.createElement('p');p.textContent='没有找到对应地点。试试地名中的两个字。';list.append(p)}
 else if(query||flights&&!a.focus?.flight||!flights&&a.focus?.flight)list.firstChild.click()
}
function openAtlas11(){
 popup11('');idleRide11();document.exitPointerLock?.();stopFly8();
 if($('atlas11').open)return;
 const a=atlas11;
 $('query11').value='';a.mode=rail8()?'flights':'spots';
 const base=nav11.target||nearestPlace11()[0];
 a.focus=base;a.custom=base?.id==='mark'?base:null;
 $('atlas11').showModal();$('exitMap11').focus({preventScroll:true});
 centerChart11(cx,cy,rail8()?2.81:Math.min($('fullMap11').clientWidth/790,.817));
 focus11(base,false);entries11();
 if(rail8()){
  const choice=[...$('sites11').children].find(b=>b.dataset.key===spot6);
  choice?.click();choice?.scrollIntoView({block:'nearest'})
 }
}
function jump11(t){
 clearTimeout(deck11.timer);$('toast11').classList.remove('show11');
 const mode=deck11.intro?'walk':motionMode11();
 leaveTitle11();$('atlas11').close();stopFly8();idleRide11();selectRoute11(null);
 if(t.flight){fly8From(t.id,true);return}
 if(t.id==='mark'){
  if(rail8())open6('row10',false);
  if(!placeFree11(t.x,t.y)){toast11('附近没有可站立的位置');return}
  history.replaceState(null,'','#land-'+[cx.toFixed(2),cy.toFixed(2),heading.toFixed(4)].join(','))
 }else open6(t.id);
 if(mode==='cycle'||mode==='moped')start10(true,mode==='moped');
 else if(mode==='drone')mode11('drone');
 else if(mode==='car'&&['row10','bazaar11'].includes(t.id))mode11('car');
 else start10(false);
 hud11(true);hint11()
}
function openSurvey11(t){
 leaveTitle11();popup11('');$('atlas11').close();stopFly8();idleRide11();selectRoute11(null);document.exitPointerLock?.();
 if(t?.house&&ids.has(t.house)){list=B;$('filter').selectedIndex=0;select(ids.get(t.house));return}
 if(t&&loc6[t.id]&&byKey.has(loc6[t.id])){visit(byKey.get(loc6[t.id]));return}
 backToMap7()
}
function setupTravel11(){
 bindChart11();
 for(let k of ['mini-open','insignia11','choose11'])$(k).onclick=openAtlas11;
 $('exitMap11').onclick=()=>$('atlas11').close();
 $('locate11').onclick=()=>centerChart11(cx,cy,Math.max(atlas11.factor,.942));
 $('larger11').onclick=()=>chartZoom11(1.61);
 $('smaller11').onclick=()=>chartZoom11(.621);
 $('query11').oninput=entries11;
 $('query11').onkeydown=e=>{if(e.key==='Enter')$('sites11').querySelector('button')?.click()};
 for(let [id,mode]of [['streetList11','spots'],['flightList11','flights']])$(id).onclick=()=>{
   atlas11.mode=mode;$('query11').value='';entries11()
 };
 $('routeGo11').onclick=()=>{
  const t=atlas11.focus;if(!t||t.flight||rail8())return;
  if(deck11.intro||!free7()){const title=deck11.intro;leaveTitle11();if(title){open6('row10');start10(true)}else mode11('walk')}
  $('atlas11').close();selectRoute11(t);hud11(true);
  if(nav11.gaps.length)toast11('虚线为缺少路网或通行依据的区段')
 };
 $('stopRoute11').onclick=()=>{selectRoute11(null);hud11(true)};
 $('goto11').onclick=()=>{if(atlas11.focus)jump11(atlas11.focus)};
 $('playAll11').onclick=()=>{
  $('atlas11').close();leaveTitle11();selectRoute11(null);idleRide11();
  fly8From(AIR8[0][0]);hint11(AIR8.length+' 组航拍连飞　·　拖动画面接管镜头')
 };
 $('audit11').onclick=()=>{
  let t=atlas11.focus;
  if(t?.flight){openStory11(t.id);return}
  openSurvey11(t)
 };
 $('goMap11').onclick=()=>openSurvey11();
 $('return11').onclick=()=>{start7();if(!free7())open6('row10');hud11(true)};
 new ResizeObserver(()=>{if($('atlas11').open)paintChart11($('fullMap11'),true)}).observe($('fullMap11'));
 for(let el of [$('instructions11'),$('atlas11')])el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}});
}
function routeHud11(){
 const s=nav11;
 $('route11').hidden=!s.target||!!rail8();
 if(!s.target||rail8())return;
 routeTick11();
 $('routeText11').textContent=s.target.title+'　'+(s.arrived?'已到达':meters11(s.distance));
 const theta=angle11(heading+rig11.orbit-Math.atan2(s.next[1]-cy,s.next[0]-cx));
 $('routeArrow11').style.transform='rotate('+theta+'rad)';
 const dir=Math.abs(theta)<.327?'直行':Math.abs(theta)>2.35?'向后方':theta<0?'向左':'向右';
 $('routeTurn11').textContent=s.arrived?'目的地附近':(s.gaps.includes(s.cursor)?'路况待核 · ':'')+dir+'　'+meters11(Math.hypot(s.next[0]-cx,s.next[1]-cy))
}
