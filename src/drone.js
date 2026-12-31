let return7;
function backToMap7(){
 if(spot6==='here'&&return7){
  normalView();[cx,cy,cz,heading,elev,span]=return7;return7=null;
  ui5();redraw(true);return;
 }
 if(active)visit(active);else select(selected)
}
const AIR8=[["field", "田径场上空", "221006", 19, "middle", [-40, -1107, 115, 170, -1107, 17, 31], [-13, -1108, 104, 171, -1107, 17, 31]], ["stand8", "蓝顶主席台", "220926", 10, "middle", [152, -1092, 59, 151, -1057, 26, 31], [152, -1089, 50, 151, -1057, 26, 31]], ["gable", "教学楼山墙", "220926", 14, "middle", [115, -1046, 36, 141, -1017, 31, 27], [122, -1054, 42, 140, -1018, 31, 27]], ["orbit", "校园环飞", "220926", 16, "middle", [93, -1072, 60, 141, -1024, 29, 30], [113, -1081, 65, 143, -1024, 29, 30]], ["bazaar", "街市与摊棚", "220954", 13, "tower", [-312, -489, 17.1, -349, -492, 6.5, 26], [-324, -489.5, 15.2, -365, -493, 6, 26]], ["avenue8", "主街纵深", "220954", 55, "tower", [-291, -494, 38, -355, -491, 8, 34], [-305, -495, 31, -364, -491, 8, 34]], ["rise", "街区天际线", "220954", 22, "tower", [-392, -494, 36, -236, -484, 15, 36], [-402, -490, 49, -229, -483, 15, 36]], ["blocks", "家属院屋顶", "220957", 14, "hongqi", [70, -561, 43, 38, -427, 27, 36], [89, -555, 49, 57, -427, 26, 36]], ["depot", "红砖机库", "220957", 36, "rail", [-52, 34, 23, 5, 4, 5, 32], [-46, 41, 26, 9, 2, 5, 32]], ["freight", "货车与股道", "220957", 50, "rail", [61, -17, 11, -55, -18, 3.4, 34], [38, -17, 10, -72, -15, 3, 34]], ["yard8", "老站全景", "221006", 52, "rail", [103, -19, 30, -8, -10, 4, 30], [73, -18, 25, -21, -10, 4, 30]]];
AIR8.splice(4,0,...[["fan11","矿山公园南广场","221006",26,"park",[495.8421,-1085.5501,177,746.0099,-858.2352,48,31],[534.9382,-1044.6051,168,747.5583,-854.4139,51,31]],["headframe11","红架与山脊","221006",38,"park",[688.23,-848.09,103.57,752.4,-804.5,81.7,38],[709.27,-819.37,95.8,753.67,-802.7,82.5,36]],["plaza11","扇形广场与新厂房","220957",59,"park",[761.0538,-737.1498,128,749.1604,-878.8768,64,27],[762.3901,-770.6642,118,743.525,-890.2012,62,27]],["terrace11","树池与台阶","221006",44,"park",[626.9318,-857.6126,92,742.1027,-885.9613,54,25],[662.7191,-861.646,84,743.9436,-887.2306,54,25]]]);
AIR8.splice(AIR8.findIndex(a=>a[0]==='depot'),0,
 ["hotel11","鹤岭大厦正街","221006",2,"tower",[-391,-467,37,-335,-506,11,32],[-377,-468,32,-331,-505,11,31]],
 ["cross11","药房与医院路口","220959",5,"hospital",[-252,-484,31,-305,-495,11,32],[-272,-483,20,-307,-495,10,35]],
 ["gates11","门诊前院","220959",5,"hospital",[-231,-553,34,-254,-603,15.94,34],[-246,-568,27,-254,-603,15,32]],
 ["petal11","粉栏板外廊","220951",31,"school",[-613,-320,23,-585,-287,17.2,30],[-612,-301,18,-586,-284,16.4,30]],
 ["playground11","小学操场","220951",39,"school",[-676,-401,52,-608,-344,14,28],[-663,-381,43,-609,-344,14,29]],
 ["rows11","红旗楼间","221006",11,"hongqi",[184,-393,36,146,-449,13,34],[172,-405,32,149,-449,13,34]],
 ["brickAir11","红窗老楼与后巷","220957",11,"hospital",[-280,-557,43,-321,-614,16,36],[-282,-578,39,-318,-620,15,33]],
 ["yardWay11","果沙塘院落","220957",22,"guosha",[-146,-301,51,-215,-296,12,32],[-168,-303,45,-213,-292,12,33]],
 ["oldWarehouse11","老站月台","221002",10,"rail",[-24,-12,6.5,6,1,4,29],[-14,-12,5.3,17,0,4,28]]);
AIR8.splice(4,0,
 ["bankSky11","老十字街 · 红砖楼","221006",8,"guosha",[-21.151,-520.9342,75.7186,-80.5446,-420.3878,19.8325,29.0484],[-28.193,-511.1542,69.2926,-83.2846,-416.8438,18.3125,29.0484]],
 ["westCourt11","果沙街区全景","220957",64,"guosha",[-62,-683,98,-133,-419,13.7,23.5],[-70,-656,88,-132,-420,15.1,23.5]],
 ["millSky11","厂房与扇形广场","220957",61,"park",[740,-736,132,762,-942,53,19],[744,-772,122,765,-943,55,19]]);
AIR8.splice(5,0,
 ['plazaAir11','鹤岭广场 · 推演','220959',18,'square',[-106,-472,38,-89,-528,6.2,26],[-91,-493,30,-88,-531,5.8,28]],
 ['oldAir11','旧文化宫 · 位置推定','220959',16,'court',[-106,-472,38,-97,-528,9.4,26],[-91,-493,30,-97,-532,10.7,28]]);
// The midpoints of both shots use a two-view fit in the authors' local park coordinates.
AIR8.splice(AIR8.findIndex(s=>s[0]==='terrace11'),1,
 ["wing11","树阵与环路","221006",41,"park",[634.9,-814.709,97.9306,728.5023,-889.7997,52.6252,24.5749],[648.58,-821.589,93.6106,742.1823,-896.6797,48.3052,25.1009]],
 ["terrace11","石坪与双列灯座","221006",44,"park",[619.685,-846.726,96.2198,736.0342,-876.1004,51.7352,24.6922],[633.365,-853.606,91.8998,749.7142,-882.9804,47.4152,25.2182]]);
AIR8.splice(AIR8.findIndex(a=>a[0]==='millSky11')+1,0,
 ["plantPan11","山脊望向厂区","220957",61,"park",[675.398,-711.09,130.181,730.96,-997.228,54.399,30.76],[701.938,-711.09,133.481,764.34,-992.83,52.639,32.64]],
 ['westOffice11','办公楼与厂房','221006',44,'park',[943.67,-954.91,89,1019,-905.63,63.8,29],[968.34,-861.15,83.5,1013,-894.25,64,31]]);
// The local study remains in v7. Replace its flight IDs with town-coordinate views.
for(let j=AIR8.length-1;j>=0;j--)if(AIR8[j][4]==='rail')AIR8.splice(j,1);
AIR8.push(
 ["depot","鹤岭老站 · 机库","220957",38,"mine",[-1368.3847,-511.8829,24.602,-1331.2582,-507.5986,14.4276,22.82061],[-1357.6291,-511.3188,20.602,-1331.2582,-507.5986,14.4276,22.82061]],
 ["warehouse11","机库与修理房","220957",32,"mine",[-1344.6485,-422.0033,27.716,-1319.1549,-445.4442,21.5592,28.18165],[-1322.8625,-411.9352,28.216,-1319.1549,-445.4442,21.5592,28.18165]],
 ["yard8","老站北端","221006",54,"mine",[-1169.5018,-449.6431,23.494,-1212.0883,-466.9458,13.9833,29.01902],[-1194.793,-461.6615,20.794,-1212.0883,-466.9458,13.9833,29.01902]],
 ["freight","货车与股道","220957",50,"mine",[-1230.7823,-507.3597,10.016,-1274.2559,-527.7049,6.5973,34.44852],[-1259.3521,-521.8187,7.216,-1274.2559,-527.7049,6.5973,34.44852]],
 ["oldWarehouse11","蓝窗站房","221002",8,"mine",[-1304.0531,-535.4957,1.896,-1280.2919,-510.0167,0.1833,24.00006],[-1298.7744,-532.6155,1.096,-1280.2919,-510.0167,0.1833,24.00006]],
 ["engineAir11","西院蒸汽机车","220957",38,"mine",[-1290.9749,-449.1458,11.26,-1309.19,-480.8453,-1.7809,29.26016],[-1302.0525,-453.7804,8.54,-1309.19,-480.8453,-1.7809,29.26016]],
 ["redRoof11","红棚和机务院","221006",56,"mine",[-1254.4383,-394.8609,21.593,-1279.2783,-423.9387,16.388,28.33131],[-1284.3325,-392.1517,27.593,-1279.2783,-423.9387,16.388,28.33131]]);
AIR8.push(
 ["gateAir11","公司门前与道口","220959",26,"mine",[-964,-365,15,-954,-314,5,27],[-949,-350,12,-950,-311,6,28]],
 ["craneAir11","装卸场与吊梁","220957",47,"mine",[-867,-337,39,-923,-286,3.9,25],[-882,-347,32,-931,-294,6.2,28]],
 ["railEast11","东街和车站","221006",56,"mine",[-1174,-587,46,-1280,-519,3,26],[-1187,-560,37,-1306,-523,4,28]],
 ["bridgeSouth11","道口与桥下步道","221006",54,"mine",[-2212,-659,44,-2190,-714,-.7,27],[-2189,-650,37,-2168,-709,3.1,25]],
 ["speedAir11","沪昆高铁与老线","221006",54,"mine",[-2034,-822,49,-2152,-716,16,29],[-2076,-793,42,-2157,-687,20,28]],
 ["trainAir11","列车出谷","221006",54,"mine",[-2196,-765,38,-2139,-676,19,28],[-2181,-706,33,-2141,-635,21.5,29]]);
AIR8.push(["red81Sky","红旗村 · 白楼与背巷","rain",30,"hongqi",[252.16,-934.48,64.25,159.132,-906.502,27.62,27.9],[234.69,-854.337,52.951,162.26,-901.726,25.151,28.14]]);
AIR8.push(["court82Sky","红旗村 · 长楼的落差","rain",79,"hongqi",[184.38,-943.851,57.627,133.823,-898.173,25.978,26.5],[160.179,-912.805,46.961,132.029,-887.491,22.861,24.9]]);
AIR8.push(["plazaTrack11","蓝顶街楼与双联球场","221006","13_18","square",[-65.791053,-444.197591,81.307061,-72.8753404600597,-584.0182363682118,6.690795689173811,29.614014],[-67.372297,-459.108328,79.554051,-73.42746179428508,-598.9773202009666,5.064115617337748,29.614014]]);
AIR8.push(["plazaBack11","朝集市望广场","220957","64_05","square",[-290,-725,105.742,-222.29191470198265,-602.4617807160704,78.3814354969149,31.842],[-257.36,-742.67,100.844,-199.6610693380556,-615.1128230146647,77.53205916472093,30.816]]);
AIR8.push(["beltSky11","转运塔与立交廊","iron","312","mine",[-616.3054091793736,420.3651551775004,37.0145,-611.8546734702678,280.4359196630887,-11.565544288815993,29.682000000000002],[-566.0127803846027,403.85871578967726,27.3435,-645.547748559163,288.6450497709636,-4.110252731617454,27.54]]);
AIR8.push(["trussAir11","从钢桁架回望双塔","iron","354","mine",[-717.061484410919,240.9932484668197,51.725249999999996,-612.5505533580815,334.14616195034444,-10.794906479843313,27.252],[-685.3592257591165,273.132587534685,36.291549999999994,-585.2423707665325,370.9927701749903,-12.288494288815997,27.773999999999997]]);
AIR8.push(["officeAirH11","合力办公楼 · 弧形窗带","iron","154.42","mine",[-581.24,419.58,26.94,-468.2813355061758,336.8736512970639,-26.717591988043818,30.006],[-577.61,385.34499999999997,18.224,-440.5987350710277,414.11848228079054,-20.220858765905103,27.36]]);
const fly8=new Map(AIR8.map(v=>[v[0],v])),rail8=()=>walking&&fly8.get(spot6)?.[4]==='rail';
function flightPose8(k,t=.5){
 const [,label,src,sec,site,a,b]=fly8.get(k);
 const v=t*t*(3-2*t)*.5+t*.5;
 let [x,y,z,u,w,h,l]=a.map((n,i)=>n+(b[i]-n)*v);
 return [x,y,z,Math.atan2(w-y,u-x),Math.atan2(z-h,Math.hypot(u-x,w-y)),l]
}
let flyToken8=0,flying8=false,advancing8=false;
const select8=$('air8');select8.options[0].textContent='航拍 · '+AIR8.length+' 个机位';
for(const [key,n,src,sec,loc]of AIR8){
 SIX.poses[key]=flightPose8(key);loc6[key]=loc==='rail'?'mine':loc;
 let el=new Option((loc==='rail'?'老站 · ':'')+n,key);select8.add(el)
}
function stopFly8(){
 ++flyToken8;flying8=false;$('auto8').textContent='连飞';$('auto8').classList.remove('on')
}
function ui8(){
 let a=fly8.get(spot6);if(flying8&&!a&&!advancing8)stopFly8();
 if(select8.value!==(a?spot6:''))select8.value=a?spot6:'';
 if($('source8').dataset.key===(a?spot6:''))return;
 $('source8').dataset.key=a?spot6:'';
 if(!a){$('source8').hidden=true;return}
 $('source8').hidden=!FRAMES11[a[2]+'-'+a[3]];$('source8').textContent=rail8()?'局部推演 · 原片 ↗':'看原片 ↗';$('source8').href=FRAMES11[a[2]+'-'+a[3]]||'#'
}
function fly8From(key,single=false){
 stopFly8();const id=flyToken8;flying8=true;$('auto8').textContent='暂停';$('auto8').classList.add('on');
 function run(k){
  if(id!==flyToken8)return;
  advancing8=true;open6(k);advancing8=false;let start=0,prev=0,clock=0;
  function frame(t){
   if(id!==flyToken8)return;if(spot6!==k||!walking){stopFly8();return}
   if(!start)start=t;
   if(ready&&!document.hidden&&prev&&(!dirty||t-start>1500))clock+=Math.min(80,t-prev);
   prev=t;
   const f=clamp(clock/5600,0,1);
   [cx,cy,cz,heading,elev]=flightPose8(k,f);
   redraw(true);
   if(f<1)requestAnimationFrame(frame);
   else{
    const next=AIR8.findIndex(r=>r[0]===k)+1;
    if(single||next===AIR8.length)stopFly8();else run(AIR8[next][0]);
   }
  }
  requestAnimationFrame(frame)
 }
 run(key)
}
select8.onchange=()=>{if(select8.value)fly8From(select8.value,true);select8.blur()};
$('auto8').onclick=()=>flying8?stopFly8():fly8From(fly8.has(spot6)?spot6:AIR8[0][0]);
canvas.addEventListener('pointerdown',stopFly8);canvas.addEventListener('wheel',stopFly8);
window.addEventListener('keydown',e=>{if(flying8&&['w','s','a','d','Escape'].includes(e.key))stopFly8()});
function railPanel8(k){
 const a=fly8.get(k),site=$('site');site.replaceChildren();
 const label=document.createElement('div');label.className='k';label.textContent='鹤岭老站　/　局部坐标 · 待定位';
 const title=document.createElement('h2');title.textContent=a[1];
 let note=document.createElement('p');note.textContent='飞书 '+a[2]+' 第 '+a[3]+' 秒。老站机库、股道、车列与远景按视频推演，未绑定到未经证实的全镇地块。回地图返回矿区总览。';
 site.append(label,title,note)
}

function open6(k,put=true){reset10();
 const came=SIX.poses[k];if(!came)return;
 dateFor11(k,false);
 if(['viaduct11','level11','speedAir11','bridgeSouth11','trainAir11'].includes(k))trainClock11=k==='trainAir11'?1.44:.254;
 if(k==='here')return7=[cx,cy,cz,heading,elev,span];
 else {return7=null;visit(byKey.get(loc6[k]||k),false)}
 spot6=k;walking=true;mode5=k;if(rail8())railPanel8(k);
 [cx,cy,cz,heading,elev]=came;
 rig11.facing=rig11.bearing=heading;
 if(free7()){[cx,cy]=safe7(cx,cy)||[cx,cy];cz=surface7(cx,cy)[0]+1.66;}
 span=82;ui5();redraw(true);
 if(put)history.replaceState(null,'','#view-'+k);
}
for(const [k,n] of Object.entries(menu6)){
 const b=document.createElement('button');b.id='look-'+k;b.textContent=n;b.onclick=()=>open6(k);$('street6').append(b)
}
let exit6=document.createElement('button');exit6.id='exit6';exit6.textContent='回地图';exit6.onclick=backToMap7;$('street6').append(exit6);
// A single courtyard may be seen in either the original study or the plaza recording.
function dateFor11(k,safe){
 if(['plazaTrack11','plazaBack11','basket11','blue11','fieldstall11','awning11'].includes(k)||k==='shade11'||k==='gStone11'||k==='bus11'||k==='plazaAir11')sceneDate11(false,safe);
 if(k==='plantPan11'||k==='terrace11'||k==='wing11'||k==='palace11'||k==='porch11'||k==='oldAir11')sceneDate11(true,safe)
}
function sceneDate11(value,safe){
 if(value===fused)return;
 set5(value);if(walkingField11)walkingField11.cache.fill(0);
 if(safe&&free7()&&((Math.abs(cx+97)<39&&Math.abs(cy+535)<58)||(Math.abs(cx-759)<19&&Math.abs(cy+886)<44))){
  const spot=safe7(cx,cy,ride10.bike?.62:.37);
  if(spot){[cx,cy]=spot;cz=surface7(cx,cy)[0]+(ride10.bike?1.533:1.66)}
 }
 redraw(true)
}
function set5(v){
 fused=v;
 const [x,y,lon,lat]=v?[-97,-546,112.857-181.6/98386.374,27.973-726.21/110819.015]:ref5;
 Object.assign(court5,{name:v?'湘锰文化宫':'锰矿文化宫导航点',x,y,lon,lat,confidence:v?'老照片复原　/　位置与朝向推定':'现状底图　/　旧名导航点',note:v?'主楼和花坛参照老照片，试放在鹤岭广场一带。两侧店铺与宿舍为推演。切换到现状可查看原导航点，距试放门面约 68 米。':'以下坐标来自公开导航点。保留现状广场与街区，供对照文化宫选址。'});
 $('fusion').checked=v
}
set5(true);
function ui5(){ui8();if(!free7()&&$('spawn10').value)$('spawn10').value='';document.body.classList.toggle('free7',free7());$('land7').hidden=walking;
 document.body.classList.toggle('walking',walking);
 $('tour').hidden=!!spot6||active?.key!=='court'&&!walking;
 $('street6').hidden=(!spot6&&active?.key==='court')||(!spot6&&walking);
 for(let b of $('street6').querySelectorAll('button'))b.classList.toggle('on',b.id==='look-'+spot6);
 $('enter360').hidden=!fused;for(let b of $('tour').querySelectorAll('button'))b.classList.toggle('on',(b.id==='back5'?'back':b.id)===mode5);
 $('gray').classList.toggle('on',clay);
 $('gray').textContent=clay?'彩色':'灰模';
}
function view5(name){
 const old=name==='now';
 if(!walking&&old&&active?.key==='court'){
   const pose=[cx,cy,cz,span,heading,elev];set5(false);visit(court5);[cx,cy,cz,span,heading,elev]=pose
 }else{
   set5(!old);visit(court5);
 }
 mode5=name;walking=!['air','now'].includes(name);
 if(walking){
   const p=({axis:[-98,-497,1.64,-1.56,-.092],alley:[-86.6,-497.4,1.62,-1.24,-.076],back:[-98,-539,1.7,1.8,-.03]})[name];
   [cx,cy,cz,heading,elev]=p;cz+=7.38;span=68;
 }
 ui5();redraw(true);
}
for(let name of ['air','axis','alley','now','back5'])$(name).onclick=()=>view5(name==='back5'?'back':name);
$('gray').onclick=()=>{clay=!clay;ui5();redraw()};
$('fusion').onchange=()=>{if(active===court5)view5($('fusion').checked?'air':'now');else{set5($('fusion').checked);redraw(true)}};
