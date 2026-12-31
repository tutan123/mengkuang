const many11=(query)=>[...document.querySelectorAll(query)];
const prefs11=new URLSearchParams(location.search);
const deck11={intro:false,entered:false,slide:0,hud:0,mode:'',timer:0,tip:0,sound:0,panel:'',lastPaint:0,
 places:[['hotel11','鹤岭大厦',868,0],['headframe11','红架与山脊',607,0],['bankSky11','老十字街',907,0],['petal11','湘锰小学',837,0],['orbit','湘锰中学',979,0],['freight','老站货场',550,0],['avenue8','沿街商铺',1049,4],['rows11','红旗家属院',925,0],['gates11','湘鹤医院',621,0],['millSky11','厂房与扇形广场',782,1]],
 sky:['sun','overcast','rain','fog','drizzle','storm']};
function toast11(text){
 $('toast11').textContent=text;$('toast11').classList.add('show11');clearTimeout(deck11.timer);
 deck11.timer=setTimeout(()=>$('toast11').classList.remove('show11'),2650)
}
function hint11(custom){
 const s=$('hint11');
 const defaults={
  bus:'C 前排 / 侧窗 / 车外　 拖动环看　 K 按铃下车',
  car:'W 前进　 S 减速 / 倒车　 C 视角　 H 喇叭　 M 地图',
  moped:'W 加油　 A D 转向　 S 减速　 空格刹车　 C 视角　 J 巡游',
  cycle:'W 骑行　 A D 转向　 空格刹车　 C 视角　 J 巡游　 M 地图',
  walk:'W A S D 行走　 E 查看建筑　 C 视角　 J 巡游　 M 地图',
  drone:'W A S D 航拍　 R Q 升降　 Shift 加速　 1 落地',
  view:'拖动环视　 4 自由航拍　 M 选择地点'
 };
 s.textContent=custom||defaults[motionMode11()];
 s.classList.add('show11');clearTimeout(deck11.tip);deck11.tip=setTimeout(()=>s.classList.remove('show11'),5400)
}
function switchSlide11(delta=0){
 const d=deck11;d.slide=(d.slide+delta+d.places.length)%d.places.length;
 let [id,label,time,weather]=d.places[d.slide];
 open6(id,false);setClimate10(weather);Object.assign(climate10,target10);
 climate10.wet=wetness11(climate10.rain);
 minutes7=time;time7();$('introPlace11').textContent=label;d.pose=[cx,cy,cz,heading,elev];d.t=0;
}
function titleTick11(dt){
 if(!deck11.intro)return;
 const d=deck11;
 d.t+=dt;let f=d.t*.073,p=d.pose;
 if(!p)return;
 const shift=4.4*Math.sin(f);
 cx=p[0]+shift*Math.cos(p[3]);cy=p[1]+shift*Math.sin(p[3]);cz=p[2]+1.19*Math.sin(f*.89);
 heading=p[3]+.044*Math.sin(f*.78);elev=p[4]+.025*Math.sin(f*.83);redraw(true)
}
function showTitle11(){
 deck11.intro=true;deck11.entered=false;
 popup11('');document.body.classList.add('title11');$('intro11').hidden=false;
 document.exitPointerLock?.();idleRide11();stopFly8();selectRoute11(null);
 history.replaceState(null,'',location.pathname+location.search);
 if(auto7)$('cycle7').click();
 switchSlide11()
}
function leaveTitle11(){
 document.body.classList.remove('title11');deck11.intro=false;
 $('intro11').hidden=true;deck11.mode='';deck11.entered=true
}
function play11(){
 leaveTitle11();rig11.third=false;
 history.replaceState(null,'','#cycle10');
 open6('row10',false);start10(true);
 hud11(true);hint11('W 骑行　 鼠标拖动环看　 C 视角　 J 巡游　 M 地图　 ? 帮助')
}
function popup11(name){
 const d=deck11;
 d.panel=d.panel===name?'':name;
 if(d.panel){document.exitPointerLock?.();idleRide11()}
 for(let el of many11('#ui11 .pop11'))el.hidden=el.id!==d.panel;
 for(let [id,panel]of [['sky11','weatherPanel11'],['config11','settingsPanel11'],['shot11','cameraPanel11']])$(id).classList.toggle('on11',panel===d.panel);
 updateOptics11();
 $('thirds11').hidden=!(d.panel==='cameraPanel11'&&$('grid11').checked);
 if(d.panel)hud11(true)
}
function displayWeather11(){
 const label=$('weather7').options[weather7].textContent,sun=itsSun11(),night=sun.Z<-.051;
 $('clock11').textContent=$('time7').value;
 $('wx11').textContent=weather7===0&&night?'晴夜':label;
 icon11($('skyIcon11'),weather7===0&&night?'moon':deck11.sky[weather7]);
 if($('weatherPanel11').hidden)return;
 $('solarStatus11').textContent='鹤岭 · '+seasonName11[season11];
 $('riseSet11').textContent='日出约 '+localMinute11(sun.sunrise)+'　日落约 '+localMinute11(sun.sunset);
 $('autoTime11').classList.toggle('on11',auto7);
 $('sunTime11').value=minutes7;$('readTime11').textContent=$('time7').value;
 $('autoWeather11').checked=$('auto10').checked;
 many11('[data-weather]').forEach(el=>el.classList.toggle('on11',+el.dataset.weather===weather7));
 many11('[data-sky]').forEach(el=>el.classList.toggle('on11',+el.dataset.sky===$('preset10').selectedIndex));
 for(let k of ['mist','wind','rain']){
  $(k+'11').value=Math.round(100*target10[k]);$(k+'Out11').value=$(k+'11').value+'%'
 }
}
function displaySettings11(){
 const dim=canvas.width+' × '+canvas.height,engine=active7?'WebGPU':load7?'准备中':'WebGL 2';
 $('timing11').textContent=[engine,dim,$('fps7').textContent].filter(Boolean).join('   ·   ');
 if(!$('cameraPanel11').hidden){
  updateOptics11();$('pixels11').textContent=dim+' 像素　·　保存当前镜头的无界面画面';
  many11('[data-lens]').forEach(el=>el.classList.toggle('on11',Math.abs(+el.dataset.lens-rig11.zoom)<.014))
 }
 if($('settingsPanel11').hidden)return;
 const q=ultra11?3:quality7;
 $('gpuToggle11').textContent=engine;$('gpuToggle11').disabled=!!fail7||load7;
 $('gpuToggle11').classList.toggle('on11',active7);
 for(const b of many11('[data-era]')){
  const selected=Boolean(+b.dataset.era)===fused;
  b.disabled=rail8();b.classList.toggle('on11',selected);b.setAttribute('aria-pressed',String(selected))
 }
 $('liveToggle11').checked=live7;$('greenToggle11').checked=$('trees').checked;
 many11('[data-level]').forEach(el=>el.classList.toggle('on11',+el.dataset.level===q));
 const info=['降低像素密度与树木细节','适合大范围漫游','完整近景与材质细节','提高内部渲染分辨率，最长边 4096 像素'];
 $('qText11').textContent=dim+'　'+info[q]+(budget11.on?' · 动态 '+Math.round(budget11.res*100)+'%':'')+(fail7?'。本机暂用 WebGL 2。':'')
}
function hud11(force=false){
 const t=performance.now(),d=deck11;
 if(!ready||!force&&t-d.hud<102)return;
 d.hud=t;
 if(!walking||d.intro||document.body.classList.contains('frame7'))return;
 const mode=motionMode11();
 if(d.mode!==mode||force){
  if(d.mode!==mode)hint11();
  d.mode=mode;
  document.body.classList.toggle('manual11',rig11.drone);
  for(let el of many11('[data-mode]')){
   const on=el.dataset.mode===(mode==='view'?'drone':mode);
   el.classList.toggle('on11',on);el.setAttribute('aria-pressed',String(on))
  }
  $('inspect11').disabled=false;$('person11').disabled=!free7();
  $('touchUp11').textContent=rig11.drone?'上升':'加速';
  $('touchBrake11').textContent=rig11.drone?'下降':mode==='walk'?'跳跃':'刹车';
  $('touch11').hidden=mode==='view'||mode==='bus'
 }
 $('person11').classList.toggle('on11',free7()&&rig11.third);
 const f=Math.round((3600-(heading+rig11.orbit)/rad)%360+360)%360;
 $('dir11').textContent=['北','东北','东','东南','南','西南','西','西北'][Math.round(f/45)%8];
 $('angle11').textContent=String(f).padStart(3,'0')+'°';
 const [near,dist]=nearestPlace11();
 const fly=fly8.get(spot6);
 $('district11').textContent=rail8()?(fly?.[1]||'鹤岭老站'):mode==='view'&&fly?fly[1]:dist<152?near.title:'鹤岭镇';
 $('velocity11').textContent=(drive11.active&&drive11.v<-.05?'R ':'')+Math.round(ride10.v*3.6);
 $('trip11').textContent=mode==='drone'||mode==='view'?'高度 '+meters11(Math.max(0,cz-(rail8()?0:ground(cx,cy)))):ride10.blocked?'前方受阻':meters11(ride10.odometer);
 displayWeather11();displaySettings11();routeHud11();tripHud11();kickHUD11();
 if(nav11.mini&&(force||nav11.dirty||t-d.lastPaint>132)){
  movingMap13.draw();nav11.dirty=false;d.lastPaint=t
 }
}
function quality11(level){
 ultra11=level===3;quality7=Math.min(2,level);
 $('quality7').selectedIndex=quality7;refreshBudget11();
 resize();hud11(true)
}
function saveFrame11(){
 const image=active7?$('wg7'):canvas;
 draw();
 image.toBlob(blob=>{
  if(!blob){toast11('浏览器未返回图像');return}
  let url=URL.createObjectURL(blob),a=document.createElement('a');
  a.download='湘锰_'+$('district11').textContent+'_'+$('clock11').textContent.replace(':','')+'_'+Date.now()+'.png';
  a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);toast11('已保存 '+image.width+' × '+image.height+' 画面')
 },'image/png')
}

function setupDeck11(){
 const on=(id,fn)=>$(id).onclick=fn;
 for(let [i,n]of deck11.sky.entries()){
  let b=document.createElement('button'),ic=document.createElement('i');
  b.dataset.weather=i;icon11(ic,n);
  b.append(ic,$('weather7').options[i].textContent);
  b.onclick=()=>{setClimate10(i);$('preset10').selectedIndex=0;displayWeather11()};
  $('conditions11').append(b)
 }
 for(let [id,title]of [['rain','降雨'],['mist','雾气'],['wind','风力']]){
  let k=document.createElement('label');k.className='toggle11';
  const input=document.createElement('input'),output=document.createElement('output');
  input.type='range';input.min=0;input.max=100;input.id=id+'11';input.setAttribute('aria-label',title);output.id=id+'Out11';
  input.oninput=()=>{let el=$(id+'10');el.value=input.value;el.dispatchEvent(new Event('input'));displayWeather11()};
  k.append(title,input,output);$('parameters11').append(k)
 }
 for(let el of many11('[data-icon]'))icon11(el,el.dataset.icon);
 for(let el of many11('[data-mode]'))el.onclick=()=>{popup11('');mode11(el.dataset.mode);hud11(true)};
 for(let el of many11('[data-exit]'))el.onclick=()=>el.closest('dialog').close();
 for(let el of many11('[data-hide]'))el.onclick=()=>popup11('');
 for(let el of many11('[data-level]'))el.onclick=()=>quality11(+el.dataset.level);
 for(let el of many11('[data-lens]'))el.onclick=()=>{rig11.zoom=+el.dataset.lens;redraw(true);displaySettings11()};
 for(let el of many11('[data-season]'))el.onclick=()=>solarChoice11(+el.dataset.season);
 for(let el of many11('[data-sky]'))el.onclick=()=>{
  $('preset10').selectedIndex=+el.dataset.sky;$('preset10').dispatchEvent(new Event('change'));hud11(true)
 };
 on('sky11',()=>popup11('weatherPanel11'));on('config11',()=>popup11('settingsPanel11'));on('shot11',()=>popup11('cameraPanel11'));
 on('person11',()=>{popup11('');changeView11();hud11(true)});
 on('inspect11',()=>{popup11('');idleRide11();inspect7()});
 on('help11',()=>{popup11('');document.exitPointerLock?.();idleRide11();$('instructions11').showModal()});
 on('hint11',()=>$('help11').click());
 on('autoTime11',()=>{$('cycle7').click();displayWeather11()});
 on('sound11',()=>startSound11());
 on('liveToggle11',()=>{$('live7').click();hud11(true)});
 for(let b of many11('[data-era]'))b.onclick=()=>{
   if(rail8()||Boolean(+b.dataset.era)===fused)return;
   idleRide11();selectRoute11(null);
   sceneDate11(Boolean(+b.dataset.era),true);hud11(true);
   toast11(fused?'已显示旧文化宫 · 原址、朝向为推定':'已切换到鹤岭广场')
 };
 on('greenToggle11',()=>{$('trees').checked=$('greenToggle11').checked;redraw(true)});
 on('miniToggle11',()=>{$('mini11').hidden=!(nav11.mini=$('miniToggle11').checked);hud11(true)});
 on('fpsToggle11',()=>{$('timing11').hidden=!$('fpsToggle11').checked});
 on('gpuToggle11',async()=>{await switch7();redraw(true)});
 on('expand11',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast11('请用浏览器全屏键切换')}});
 on('grid11',()=>{$('thirds11').hidden=!$('grid11').checked});
 on('clean11',()=>{popup11('');toggleFrame7()});
 on('capture11',saveFrame11);
 on('backTitle11',showTitle11);on('slidePrev11',()=>switchSlide11(-1));on('slideNext11',()=>switchSlide11(1));on('explore11',play11);
 $('volume11').oninput=()=>{audio11.volume=+$('volume11').value/100;if(!audio11.on)startSound11(true)};
 $('autoWeather11').onchange=()=>{$('auto10').checked=$('autoWeather11').checked;climate10.next=0};
 $('sunTime11').oninput=()=>{if(auto7)$('cycle7').click();minutes7=+$('sunTime11').value;time7();displayWeather11()};
 for(let el of many11('#ui11 input'))el.addEventListener('change',()=>el.blur());
 for(let el of many11('#ui11 button'))el.addEventListener('click',()=>el.blur());
 canvas.addEventListener('pointerdown',()=>popup11(''));
 for(let [id,dir]of [['touchUp11',1],['touchBrake11',-1]]){
  let el=$(id);
  el.onpointerdown=e=>{
   el.setPointerCapture(e.pointerId);
   if(rig11.drone)rig11.boostFly=dir;
   else if(dir>0)ride10.boost=true;
   else if(ride10.bike||drive11.active)ride10.brake=true;
   else if(!rig11.air)rig11.vertical=3.416
  };
  el.onlostpointercapture=()=>{rig11.boostFly=0;if(dir>0)ride10.boost=false;else ride10.brake=false}
 }
 on('touchBell11',bell11);
 setupTravel11();setupBook11();setupPitch11();startLens11();
 $('ui11').hidden=false;
 if(!location.hash&&!location.pathname.endsWith('map.html'))showTitle11();
 else deck11.entered=true;
 if(prefs11.has('level'))quality11(clamp(Math.floor(+prefs11.get('level')||0),0,3));
 hud11(true)
}
function hot11(e){
 if(!ready||e.metaKey||e.altKey||e.ctrlKey||document.querySelector('dialog[open]'))return;
 const k=e.key.toLowerCase(),d=deck11;
 if(!walking||document.body.classList.contains('frame7'))return;
 const catch11=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(d.intro){
  if(['enter',' ','arrowright','arrowleft','m'].includes(k)){
   catch11();if(e.repeat)return;
   if(k==='enter'||k===' ')play11();else if(k==='m')openAtlas11();else switchSlide11(k==='arrowright'?1:-1)
  }else if(k!=='tab')e.stopImmediatePropagation();
  return
 }
 if(k==='escape'&&d.panel){catch11();popup11('');return}
 if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(nav11.mini&&['o','y','-','+','='].includes(k)){catch11();if(!e.repeat)movingMap13.command(k);return}
 const fn={m:openAtlas11,t:()=>$('sky11').click(),p:()=>$('shot11').click(),l:()=>$('sound11').click(),h:bell11,'?':()=>$('help11').click(),'/':()=>$('help11').click()}[k];
 if(fn){catch11();if(!e.repeat)fn()}
}
window.addEventListener('keydown',hot11,true);
window.addEventListener('keydown',e=>{
 if($('detail7').open&&e.key.toLowerCase()==='e'&&!e.repeat){e.preventDefault();$('detail7').close();e.stopImmediatePropagation();return}
 if(document.querySelector('.dialog11[open]'))e.stopImmediatePropagation()
},true);
window.addEventListener('hashchange',()=>{if(ready&&deck11.intro)leaveTitle11()});
for(let el of many11('dialog'))el.addEventListener('close',()=>{if(ready){idleRide11();redraw(true);hud11(true)}});
