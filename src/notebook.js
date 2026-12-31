// The local exposure and source image remain separate. Nothing from the gallery is
// drawn behind geometry, used as sky, or submitted to a server.
const bookKey11='xiangmeng.field-notes.1',footprints11=Object.create(null);
try{
 const stored=JSON.parse(localStorage.getItem(bookKey11)||'{}');
 for(let [k,v]of Object.entries(stored))if(v&&typeof v.thumb==='string'&&v.thumb.startsWith('data:image/jpeg;'))footprints11[k]=v
}catch{}
const fieldNotes11={
 officeH11:["iron-159_94","iron-154_42","iron-152_84","iron-162_21","iron-195","三段实拍共同校对弧形会议室、竖向题字、立柱、雨棚、石狮和圆窗。楼前为合力焦化片区 4 号地块，绝对位置和楼后未实测。此处与矿办大楼分开记录。仅供游戏内参观，现实为风险管控区。"],
 porchH11:["iron-162_21","iron-163_44","iron-159_94","iron-195","门厅的玻璃隔断、座椅、旧物、顶板脱落和水磨石地面取自 162 至 164 秒。室外连廊可通行，未拍到的房间不开放。"],
 belt11:["iron-312","iron-317","iron-306","iron-318","矿区片中两端塔楼、通风孔和交叉斜廊的相对位置由多帧估算。沿长料棚轴线推定厂址，地图绝对位置待核。游戏内可自由探索，现实为风险管控区，请勿进入。"],
 yellow11:["iron-266_65","iron-282","iron-222","iron-288_55","从黄黑桥栏看向旧门房，右侧为合力焦化片区 2 号地块标识。桥长、坡度和管线按实拍透视推演。"],
 hopper11:["iron-318","iron-317","iron-305","iron-312","沿梁底仰看转运楼。砖仓下沿可以辨认出多组锥斗和折返钢梯。远端结构、锈迹与梯级按同类工业构件推定。"],
 truss11:["iron-354","iron-347","iron-339","iron-312","沿公开建筑轮廓的长轴，从开敞的卸料区走进钢桁架下。桁架与侧柱按矿区片复原，剩余顶棚长度与缺口为推定。"],
 fieldstall11:["221006-47_16","221006-48_38","221006-14_26","从粉红色车篷旁看向长墙。两顶折叠棚、灯杆和水果筐的位置参考同一段近景与航拍。摊主、果品和棚下陈设为推演。"],
 awning11:["221006-14_26","221006-13_18","221006-47_16","从篮球场南端绕过瓦房，顺棚下的柱网往里走。六段屋面和红色补篷取自航拍，内部通行路线与摊位按可见间距构建。"],
 basket11:["221006-14_26","221006-13_18","220957-64_05","两段航拍能看清两个篮架及两块红边绿地。球场长宽由透视推算，标线按场地净宽调整。按 K 开始五次投篮，左右键或拖动瞄准，再按住 K 蓄力，绿区松手。"],
 blue11:["221006-6_4","221006-7_23","220957-64_05","221006-14_26","221006-13_18","蓝瓦檐口、粉砖柱列、黑色铁栏、楼梯间与白墙值班房清晰可见。屋檐位置由两组航拍拟合，两段沿街楼高度按可见层数修正。门牌、商户和屋后未能逐一核实。"],
 alley81:["rain-48","rain-49","rain-39","rain-58","39 至 58 秒的厨房笼窗、黄色表箱、电杆与两层附房共用一组透视参数。楼外墙之间约 2.8 米，留有明沟和抬高的栏杆道。尺寸由影像估算。"],
 bend81:["rain-75","rain-68","rain-72","rain-79","rain-82","从蓝栏处转向背巷。瓦顶、墙脚和电线可见，附近棚屋被树挡住的部分按屋檐走势推演。"],
 court82:["rain-94","rain-87","rain-91","rain-97","白色梯窗、黄蓝挂箱、院落门和老树可辨。82 栋点位在这排住宅旁，单元数和远端立面属推演。"],
 shed82:["rain-106","rain-101","rain-109","rain-111","第二个门洞贴红联，左边有水泥台和两棵向路心伸展的乔木。右侧小屋按屋脊、旧铁皮和地块拆分。春联文字、颜色与门洞位置属于推演。"],
 gate81:["rain-30","rain-28_64","rain-21_17","rain-33_15","柱上的“红旗村 81 栋”可辨。前门、楼梯通窗、旧衣回收箱、围墙和两棵树据四帧共同定位。主楼与过道根据分栋轮廓和透视估算。"],
 hall81:["rain-28_64","rain-30","rain-33_15","白砖楼下的过道连通两侧庭院。开口宽约 3.6 米。配电箱、车棚和窗下停放的车辆参照画面配置，楼后布置与滚动字幕为推演。"],
 railgate11:["220959-26","220959-25","220959-28","由门额辨认公司名称。两侧的门卫房、道口和门吊按不同视频的朝向推定，门址未现场核实。"],
 lifting11:["220957-47","221006-56","220959-26","用机库、轨道方向和吊机横梁校对相对位置。拆分了原图中被当成一幢建筑的吊运区，保留测绘层原轮廓。"],
 eastStore11:["221006-56","221006-54","220957-47","站房背后的双层白墙仓库和路边红门在几段影像中相互遮挡，建筑的宽度与纵深按相对尺度推定。"],
 viaduct11:["221006-54","221006-56","220957-32","老站南端可望见远处横跨山谷的桥梁。取 OSM 高铁双线与矿区专用线交会处，用画面中八座桥墩估算高度及间距。步道、车型及会车时刻为游戏设计。"],
 level11:["221006-54","220957-38","从老站南侧的公路转入 OSM 103258182 可到达专用线道口。原片只拍到远处，路肩、红白标志和桥下便道均为通行推演。"],
 oldBank11:["221006-8","221006-10","220957-64","航拍能看到屋顶字、低层店面和背后住宅塔。沿原 6BBF 楼群轮廓推演裙房向西的一段，沿街门店的具体名称、进深和停车格仍待核。"],
 courtyard11:["221006-8","221006-10","同一街区的 EAB、CMAB 都有 L 形建筑。街巷版把 OSM 的合并轮廓分成前厅、侧翼、后房和沿街店铺。位置与屋顶罐体依据视频反推，楼名待考。"],
 eastShop11:["221006-10","221006-8","街道边缘可见一排商铺，红雨棚和蓝绿色招牌较清楚。文字不清的店铺按同类业态布置，不能用于确认店名。"],
 twins11:["220957-64","221006-8","221006-10","原 9984 街区在航拍可见两座主要塔楼。塔楼分段、2856 的上部、钢棚与低层商业均按画面推演，实测高度和门牌还需复核。"],
 blueLane11:["221006-10","221006-8","沿红楼后侧走能看到双圆罐、蓝钢棚和窄巷。院内侧翼、棚高、构架和街边布线均按视频推测。"],
 officeView11:['221006-44','221006-41','220957-61','CMAB 将七层配套办公楼独立标出，约 26.6 米。同一位置的原图有一部分与后方生产楼相连，此处采用分开的轮廓。老矿办的位置仍待核。'],
 worksView11:['220957-61','220957-59','221006-44','转角通窗、蓝顶和浅色厂房来自两段不同方向的航拍。白楼的长宽、入口位置及层高为画面估计。'],
 millApron11:["220957-61","220957-59","221006-26","厂房的宽窄与朝向按山脊航拍、已下载卫星图和原厂房轮廓推算。新增蓝顶、门卫与管线未做现场测量。"],
 station11:["221002-8","221002-3","221006-54","蓝色窗框、铁栅、悬挑顶棚和绿色标语来自第 3、8 秒。以股道和副跨校对位置，站内布局与标高为推定。"],
 steel11:["221002-13","221002-10","220957-32","按上部钢气窗、下层铁栅及突出砖墩细化检修跨，轨旁通道的宽度依相对尺度推定。"],
 steam11:["220957-38","220957-32","221006-56","红棚前的黑色蒸汽机车和后挂煤水车。影像看不清车号，轮径、连杆、管线与汽包按轮廓及同类构造复原。"],
 fold11:["220957-43","220957-38","221006-54","影像联合校对了主库、白顶副跨和独立修理房。红色折门、钢窗与沿墙管线保留立体结构，尺寸为估算。"],
 cargo11:["220957-50","220957-38","221006-52","高边敞车、车钩与转向架依航拍和车体比例推演。编组、装载状态与停靠位置未逐辆核实。"],
 repair11:["221006-56","220957-32","220957-38","西院有独立砖木修理房、红色长棚和小型库房。坡脚道路与院墙间距为推定。"],
 plantLane11:["220957-59","220957-61","221006-26","原片能见到广场后方蓝色屋面。新增厂房进深、门岗和路边细节为区域布局推演。"],
 row10:['221006-2','220954-8','220954-55','从鹤岭大厦北看，马路两边的店铺、路边停靠的车辆和临时摊点构成了主街。摊位间距和交通时序按游戏尺度设置。'],
 hall11:['221006-2','221006-1','220954-22','楼顶红字、门面分区与北端转角按航拍重做。门口细部和难以辨认的广告小字为示意。'],
 corner11:['221006-2','220954-54','航拍可辨药房、鞋园及门头的相对位置。地坪按街道坡度分段，店内陈设、楼顶和服饰店部分字样为推测。'],
 bazaar11:['220954-8','220954-13','220954-16','参考竖向路牌、沿街棚架和人行道宽度。店铺内部与布棚下的货物为同类陈设。'],
 booth11:['220954-8','220954-13','220954-24','对照视频里路缘的遮阳伞、棚顶和沿街门头。摊位、商贩及货物为现场陈设推演。'],
 clinic10:['photo_hospital_2','photo_hospital_0','220959-5','正面照片可见门诊二字、屋顶红字、七开间门面和两侧宣传板。院内停车和门前地坪依现有地形推演。'],
 entry11:['photo_hospital_2','photo_hospital_1','220959-5','保留砖红屋瓦、浅色墙面、檐下暗门厅和左右两条宣传板。门上标识、台阶和灯具为推演。'],
 clinic11:['220959-5','photo_hospital_2','视频中的蓝色导向牌和花池可辨。路牌放在通向医院的路口，具体位置仍需核实。'],
 arcade10:['220951-31','photo_primary_2','photo_primary_1','外廊以白色柱列、错挑的粉栏板和金属扶手为主。球场、看台和教学楼依现有校区范围推演，楼栋对应有待核实。'],
 rose11:['220951-31','photo_primary_1','实拍中的走廊有四层，粉色栏板交错，首层有台地、坐凳和小树。朝向、标高和两段台阶为推定。'],
 steps11:['220951-39','220951-35','220951-31','参照白瓷墙、蓝门和蓝色扶手制作外阶。对联文字、台阶级数和所处楼栋为推演。'],
 brickYard11:['220951-46','220951-50','220957-12','红砖墙、窗洞和旧门套参考视频中的老房。此处采用原有建筑轮廓，房屋身份未经确认。'],
 foot:['220926-7','220926-14','220926-5','photo_high_0','可见外廊、两座楼梯塔、山墙透孔和圆池。雕塑外形、池径与教学楼对应位置为推算。'],
 stadium11:['221006-19','220926-10','photo_high_2','跑道、田径场方向和主席台参照校区航拍。球门、灯具和围栏的具体位置未经测量。'],
 flats10:['220957-30','221006-11','220957-20','将同一矿区实拍中的封窗、外机、晒衣架、落水管与水刷石墙面应用到原有住宅轮廓。视频不足以逐栋确认门牌。'],
 commune10:['220957-24','221006-14','220957-20','保留果沙塘片区房屋轮廓。屋面、水泥院道和小花池参考同类型矿区住宅，院内小品的摆放为推演。'],
 lane10:['220957-22','221006-16','220957-25','跃进片区的楼间距跟随现有地图，外立面和院巷借鉴家属区航拍中的同类建筑。'],
 white10:['220957-30','221006-11','白冲片区的窗格和阳台参照矿区住宅类型。树池、车位与坐凳按通行净宽布置。'],
 homeAlley11:['220957-20','220957-12','可沿后巷观察晾晒杆、防盗网和红木窗。窗框颜色与房屋用途为类型推定。'],
 northCourt11:['221006-11','220957-22','对应原图红旗片区的楼间通道。近处的住宅门扇、楼牌、空调支架与围栏都能单独编辑。'],
 bus11:['220959-23','220959-22','220959-24','站旁按 K 乘车，C 切换前排、侧窗或车外，途中按 K 预约下一站下车。只模拟锰矿、鹤岭大厦和运输部三个站点。大厦站位、车体和涂装为推定。公交站公开点位和实拍站牌对照。2 路终点、票价和首末班时间对应视频拍摄时的牌面。站牌朝向、立杆间距为估计，模糊的途经站以点线代替。'],
 gStone11:['220959-18','220959-16','220959-12','photo_square_0','可见粉红花岗岩碑体、金色题字、错缝小砖和深色踏板车。纪念碑在广场范围内的位置、朝向、车体尺寸与树种为推演。场景选项里可切换到文化宫年代。'],
 porch11:['photo_square_0','220959-18','六级踏步按原有文化宫复原模型取高，楼址及花坛在此处的关系是推定。按 M 可回到现在的广场。'],
 palace11:['photo_square_0','沿用既有文化宫历史复原。参考为广场资料，文化宫位置和花坛尺寸仍属推测。'],
 south10:['220954-55','220954-54','220954-58','沿街商业的分层、红色门头和玻璃窗参考视频。门洞分隔与商铺陈设待核。'],
 textile11:['220954-55','220954-54','沿街服饰门面按已有商业楼落位。展示架、服装和货品为场景布置。'],
 stoneWing11:["221006-41","221006-44","220959-61","航拍两帧中定位了 11 个树池，另 1 个依间距推算。另一侧用相近的阵列推演。板缝、支架和树种为近景补充。"],
 grille11:["220959-46","221006-41","220959-57","实拍能辨认黄色防护网、交叉撑、木栏和双球灯。护网字样、种植边界和设施高度为推演。"],
 shade11:["220959-48","221006-44","220959-61","地面画面可见深棕色方柱和长椅，航拍中未辨认出棚面。仅在新貌图层沿灯列示意，年代和实际位置仍待核。"],
 standTop11:['220926-10','221006-19','220926-14','主席台正面有一排开窗，蓝色压型板覆盖钢梁，两侧接红阶和绿黄看台。几何按视频比例推演。'],
 park11:['221006-44','221006-38','220957-59','南广场公开点和卫星影像的亮色铺地约束了轴线。扇形铺装、绿化和坡度衔接按视频推演。'],
 derrick11:['221006-38','221006-41','220957-57','红色斜架、平台和黄色构件来自山脊航拍。可沿后梯上到平台，钢架尺寸与平台标高待测。'],
 pergola11:['221006-44','221006-36','沿扇形台地外缘布置的廊架。位置与开间关系依据山体和画面推演。'],
 brick10:['220957-11','220957-12','220951-46','按老矿区办公建筑的窗间墙、红窗和檐口做法制作。无法据此确认原矿办大楼的地址。']
};
const story11={id:null,preview:false,frame:null,links:[],nearest:null,mode:'',memo:null,returnMap:false};
function placeCard11(id){
 const fly=fly8.get(id),t=targets11.find(e=>e.id===id);
 if(fly){
  let [k,title,src,sec,site]=fly;
  const note=site==='rail'?'老站使用独立的局部坐标。货场、股道、车列和仓库按实拍关系推演，未绑定到未经确认的地块。':
   site==='park'?'依山脊、植被与蓝色屋面辨认视线关系。广场和厂区结合公开影像绘制，飞行高度和镜头轨迹为推算。':
   '这是用实拍特征安排的游戏航线。建筑取自地图轮廓，机位和镜头运动为推演，实拍画面仅供辨认环境。';
  let more={tower:'row10',hongqi:'flats10',guosha:'commune10',school:'rose11',hospital:'clinic10',middle:'foot',park:'park11',rail:'rail'}[site];
  const detail={officeAirH11:"officeH11",beltSky11:"belt11",trussAir11:"truss11",plazaTrack11:"basket11",plazaBack11:"blue11",red81Sky:'gate81',gateAir11:'railgate11',craneAir11:'lifting11',railEast11:'eastStore11',speedAir11:'viaduct11',bridgeSouth11:'level11',depot:'fold11',warehouse11:'fold11',yard8:'repair11',freight:'cargo11',engineAir11:'steam11',redRoof11:'repair11',oldWarehouse11:'station11',plantPan11:'worksView11',westOffice11:'officeView11',wing11:'stoneWing11',terrace11:'grille11',bankSky11:'courtyard11',westCourt11:'twins11',millSky11:'millApron11'}[id];
  if(detail){
   const row=fieldNotes11[detail];
   return {id:k,title,flight:true,local:false,type:'航拍',links:[...new Set([src+'-'+sec,...row.slice(0,-1)])],note:row.at(-1)}
  }
  const extras=more==='rail'?['221002-13','220957-36','221006-52']:(fieldNotes11[more]||[]).slice(0,-1);
  return {id:k,title,flight:true,local:site==='rail',type:'航拍',links:[src+'-'+sec,...extras],note}
 }
 if(t){
  const n=fieldNotes11[id]||[];
  return {...t,links:n.slice(0,-1),note:n.at(-1)||t.type}
 }
 return null
}
function frameTitle11(k){
 if(!k)return '';
 if(k.startsWith('photo_'))return '资料照片 · '+(k.includes('hospital')?'门诊':k.includes('primary')?'小学':k.includes('high')?'中学':'广场');
 let [a,b]=k.split('-');return ({rain:'雨天闲逛',iron:'矿区纪行'}[a]||a)+' · '+b.replace('_','.')+' 秒'
}
function localStory11(){
 if(fly8.has(spot6))return placeCard11(spot6);
 const [near,dist]=nearestPlace11();
 const [g]=nearest9(cx,cy,1,true);
 const assigned=targets11.find(q=>q.id===spot6);
 if(assigned&&Math.hypot(assigned.x-cx,assigned.y-cy)<9.5)return placeCard11(spot6);
 if(dist<22)return placeCard11(near.id);
 const h=g?.r,k=h?.[0],rec=DISTRICT11.sources[k];
 if(h&&(dist>42||g.d<10||rec))return {id:k,title:h[1]||rec?.[1]||h[2]||'地图建筑',type:'附近建筑',links:rec?[rec[0]]:[],note:rec?.[2]||'此处只有建筑轮廓和资料高度。立面为类型推演，没有找到可核对的原片。'};
 return placeCard11(near.id)
}
function showOriginal11(k){
 offerMatch11(k);
 const file=k&&FRAMES11[k];
 $('videoBox11').hidden=!file;
 if(file){
  $('evidence7').src=file;$('evidence7').alt='原片 · '+frameTitle11(k);
  $('sourceLink11').href=file;
  $('capOrig11').textContent=frameTitle11(k)+(k.includes('photo')?'':' · 视频取帧');
  for(let b of $('altRefs11').children)b.classList.toggle('isRead11',b.dataset.k===k)
 }else $('evidence7').removeAttribute('src')
}
function bookSection11(album=false){
 if(album)resetMatch11();
 $('albumPane11').hidden=!album;$('readPanel11').hidden=!!album;
 $('albumTab11').classList.toggle('isRead11',album);
 $('readTab11').classList.toggle('isRead11',!album);
 $('bookCount11').textContent=Object.keys(footprints11).length;
 $('detail7').scrollTop=0;
 if(album)fillAlbum11()
}
function fillAlbum11(){
 const box=$('albumGrid11');box.replaceChildren();
 const cards=targets11.concat(AIR8.map(([id])=>placeCard11(id)));
 let count=cards.filter(t=>footprints11[t.id]).length;
 $('albumDesc11').textContent='已收录 '+count+' / '+cards.length+' 处街景与航拍。选择一张照片查看记录，浅色地名可直接前往。';
 const other=Object.keys(footprints11).filter(k=>ids.has(k)).map(id=>({id,title:footprints11[id].title,type:'地图建筑'}));
 for(let t of [...cards,...other].sort((a,b)=>(footprints11[b.id]?.time||0)-(footprints11[a.id]?.time||0))){
  const data=footprints11[t.id],b=document.createElement('button'),name=document.createElement('b'),sub=document.createElement('span');
  if(data){
   const im=document.createElement('img');im.alt='漫游截帧';im.src=data.thumb;b.append(im);
   sub.textContent='✓ '+data.caption;b.className='visited11';b.onclick=()=>openStory11(t.id,true)
  }else{
   b.style.paddingTop='13px';sub.textContent=t.flight?'起飞 ↗':'前往 ↗';b.onclick=()=>goFromBook11(t.id)
  }
  name.textContent=t.title;b.append(name,sub);box.append(b)
 }
}
function goFromBook11(id){
 let t=placeCard11(id);
 if(!t&&ids.has(id))t=choice11(B[ids.get(id)]);
 if(!t)return;
 $('detail7').close();jump11(t)
}
// The entrance pier can be farther from the apartment than from a small outbuilding.
const photoShapes11={
 alley81:['HL-9269B20B4','CMAB 576-572',164.78,-924.92,18.54,'巷侧厨房与山墙'],
 bend81:['HL-48D4ACB9F','CMAB 576-569',130.61,-915.716,25.22,'沿坡住宅'],
 court82:['HL-48D4ACB9F','CMAB 576-569',130.61,-915.716,25.22,'沿坡住宅'],
 shed82:['HL-C0BF32C30','EAB-XT-169146',138.46,-884.26,2.9,'院内低矮附房'],
 gate81:['HL-CDE5AAC81','CMAB 576-573',166.27,-904.16,19.78,'原合并轮廓'],
 hall81:['HL-CDE5AAC81','CMAB 576-573',166.27,-904.16,19.78,'原合并轮廓']
};
function matchShape11(id){
 const entry=photoShapes11[id];
 if(!entry||!ids.has(entry[0]))return null;
 const r=B[ids.get(entry[0])];
 return {r,subject:entry}
}
const yardMeasures11={
 belt11:['高架输送廊','两塔间净跨','约 39.8 m','梁底高差','约 9.4 m'],
 hopper11:['料仓与外梯','端面宽度','约 5.6 m','纵向进深','约 17.2 m'],
 yellow11:['老厂桥头','桥栏净距','约 6.5 m','护栏高度','约 1.0 m'],
 truss11:['敞口长料棚','排架跨度','约 24.9 m','参照轮廓','HL-C9C7881E8']
};
function catalog11(closest,local){
 const box=$('bookHouse11');box.replaceChildren();
 const row=(a,b)=>{let l=document.createElement('div'),s=document.createElement('span');s.textContent=a;l.append(s,document.createTextNode(b));box.append(l)};
 const tag=document.createElement('b');box.append(tag);
 const site11=yardMeasures11[story11.id];
 if(site11){
  tag.textContent=site11[0]+' · 影像推算';
  row(site11[1],site11[2]);row(site11[3],site11[4]);row('地图定位','长料棚轴线推定');
  const info=document.createElement('small');info.textContent='六帧联合估算，厂址及尺寸未经实测。';box.append(info);
  return
 }
 if(closest?.subject){
  const [hl,name,x,y,h,source]=closest.subject;
  tag.textContent=name+' · 对应楼体';
  row('图源编号',hl);row('楼高推算',h.toFixed(1)+' m');row('核对范围',source);
  const [lon,lat]=ll9(x,y),info=document.createElement('small');
  info.textContent='取景参照点 · WGS84 '+lon.toFixed(6)+' , '+lat.toFixed(6);box.append(info);
  return
 }
 if(local){tag.textContent='老站 · 独立场景';row('定位依据','实拍视频');row('空间关系','局部坐标');return}
 if(!closest){
  const v=fly8.get(story11.id),site=targets11.find(t=>t.id===story11.id),p=v?v[5]:site?[site.x,site.y,ground(site.x,site.y)]:[cx,cy,cz];
  tag.textContent=(v?'航拍机位':'手记位置')+' · WGS84';
  let [lon,lat]=ll9(...p);row('经度',lon.toFixed(6));row('纬度',lat.toFixed(6));row('海拔约',Math.round(p[2]+63)+' m');return
 }
 const {r,d}=closest;
 tag.textContent=r[0]+(Number.isFinite(d)?' · 附近轮廓':'');
 row('资料高度',r[7].toFixed(1)+' m');row('图源面积',Math.round(r[9])+' m²');
 if(Number.isFinite(d))row('距外墙约',meters11(d));
 const [lon,lat]=ll9(r[4],r[5]);let hint=document.createElement('small');
 hint.textContent='轮廓代表点 · WGS84 '+lon.toFixed(6)+' , '+lat.toFixed(6);box.append(hint)
}
function openStory11(id=null,memory=false){
 const modal=$('detail7');
 if(!ready)return;
 const preview=typeof id==='string',memo=memory&&footprints11[id];
 const card=preview?placeCard11(id)||(memo&&{id,title:memo.title,links:[memo.source],type:'地图建筑',note:memo.note}):localStory11();
 if(!card)return;
 idleRide11();stopFly8();popup11('');document.exitPointerLock?.();
 story11.frame=null;
 let snap=null;
 if(!preview){
  draw();
  const im=active7?$('wg7'):canvas;
  try{snap=im.toDataURL('image/jpeg',.95)}catch{}
 }else if(memo)snap=memo.thumb;
 const k=card.id,flight=card.flight;
 const close=flight||yardMeasures11[k]?null:matchShape11(k)|| (preview?(ids.has(memo?.building)?{r:B[ids.get(memo.building)]}:null):nearest9(cx,cy,1,true)[0]);
 const links=[...new Set(card.links.filter(f=>FRAMES11[f]))].slice(0,4);
 const caption=(memo?memo.caption:($('clock11').textContent+' · '+$('wx11').textContent));
 Object.assign(story11,{id:k,preview,frame:snap,links,nearest:close?.r,caption,title:card.title,note:card.note});
 $('name7').textContent=card.title;$('desc7').textContent=card.note;
 $('sheetCode11').textContent=(flight?'空中取景':card.type)+(memo?'　/　已收录':preview?'　/　原片预览':'　/　游戏现场');
 $('altRefs11').replaceChildren();
 for(let ref of links){
  const button=document.createElement('button');button.textContent=frameTitle11(ref);
  button.dataset.k=ref;button.onclick=()=>showOriginal11(ref);
  $('altRefs11').append(button)
 }
 $('altRefs11').hidden=links.length<=1;showOriginal11(links[0]);
 $('snapBox11').hidden=!snap;$('diptych11').hidden=!snap&&!links.length;
 if(snap){$('snapshot11').src=snap;$('capGame11').textContent=(memo?'足迹':'实时渲染')+' · '+caption}
 catalog11(close,card.local);
 $('record7').hidden=!close;$('trail11').hidden=!!preview;
 $('stampLabel11').textContent=preview?(flight?'起飞':'前往这里'):footprints11[k]?'更新足迹':'收录此刻';
 $('stamp11').disabled=!preview&&!snap;
 $('stamp11').onclick=preview?()=>goFromBook11(k):collect11;
 $('trail11').textContent=flight?'下一组航拍':'导航到下一站';
 $('trail11').onclick=()=>{
  if(flight){
   const j=AIR8.findIndex(r=>r[0]===k);goFromBook11(AIR8[(j+1)%AIR8.length][0]);return
  }
  const list=targets11.filter(t=>t.id!==k&&Math.hypot(t.x-cx,t.y-cy)>8)
   .sort((a,b)=>Number(!!footprints11[a.id])-Number(!!footprints11[b.id])||Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy));
  if(!list.length)return;
  $('detail7').close();if(!free7())mode11('walk');selectRoute11(list[0]);hud11(true);toast11('下一站　'+list[0].title)
 };
 if(!modal.open)modal.showModal();
 bookSection11(false);$('readTab11').focus({preventScroll:true});
}
async function collect11(){
 const r={...story11};
 if(!r.frame||r.preview)return;
 const pic=new Image();pic.src=r.frame;
 try{await pic.decode()}catch{return}
 if(story11.id!==r.id)return;
 const c=document.createElement('canvas');c.width=470;c.height=Math.round(470*pic.height/pic.width);
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(pic,0,0,c.width,c.height);
 const entry={title:r.title,caption:r.caption,note:r.note,source:r.links[0],time:Date.now(),building:r.nearest?.[0],thumb:c.toDataURL('image/jpeg',.81)};
 footprints11[r.id]=entry;
 let saved=true;
 try{localStorage.setItem(bookKey11,JSON.stringify(footprints11))}catch{saved=false}
 $('stampLabel11').textContent=saved?'已收录 ✓':'已收录至本次漫游';
 $('bookCount11').textContent=Object.keys(footprints11).length;
}
function setupBook11(){
 $('readTab11').onclick=()=>bookSection11(false);
 $('albumTab11').onclick=()=>bookSection11(true);
 $('record7').onclick=()=>{
  let row=story11.nearest;if(!row)return;
  $('detail7').close();openSurvey11({id:'mark',house:row[0]})
 };
 $('detail7').addEventListener('close',()=>{
  $('snapshot11').removeAttribute('src');story11.frame=null;
  if($('atlas11').open)entries11()
 });
 $('detail7').addEventListener('click',e=>{
  if(e.target!==$('detail7'))return;
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)$('detail7').close()
 })
}
