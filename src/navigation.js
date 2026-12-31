// Local metric routing and cartography. Only matching OSM way vertices share a graph
// node. A bridge crossing a road does not automatically create a turn.
// Restore the clipped 47.98 m part of 103195121. The original OSM centreline
// runs uninterrupted between (-1008.595,-302.718) and (-1243.964,-300.249).
// Reuse identical split endpoints, preserving both the surveyed axes and building rings.
if(MAP9.roads.filter(r=>r[1]===103195121).length===2){
 MAP9.roads.push(['highway',103195121,-1147.908,-301.76,-1099.927,-301.257,[[[-1099.927,-301.76],[-1147.908,-301.257]]]])
}
if(DISTRICT11.rail?.roads)MAP9.roads.push(...DISTRICT11.rail.roads);
const nav11={network:null,target:null,path:[],steps:[],off:[],distance:0,next:null,
 cursor:0,last:[1e6,1e6],lastPaint:0,arrived:false,guide:false,center:null,zoom:1.15,
 hover:null,dirty:true,mini:true,drawTraffic:true,atlas:null};
const meters11=d=>d<995?Math.round(d)+' m':(d*.001).toFixed(d<9900?2:1)+' km';
const targets11=[
 ['row10','鹤岭大厦','主街 · 商铺','street','221006-1',-359.8,-491.32],
 ['bazaar11','鹤岭商业美食街','摊棚 · 路口','stall','220954-8',-369.04,-491.29],
 ['clinic10','湘鹤医院','门诊 · 庭院','hospital','photo_hospital_2',-254,-585],
 ['arcade10','湘锰小学','外廊 · 球场','playground','220951-31',-609,-300],
 ['foot','湘锰中学','圆池 · 教学楼','middle','220926-7',128.93,-1005.3],
 ["railgate11","电化铁路门前","公司门楼 · 影像推定","gateAir11","220959-26",-968.1957,-325.685],
 ["lifting11","北货场门吊","吊钩 · 装卸线","craneAir11","220957-47",-955.9474,-311.132],
 ["eastStore11","老站东街","仓房 · 围墙","railEast11","221006-56",-1209.6923,-507.7041],
 ["viaduct11","高铁桥下步道","专用线 · 双线桥","speedAir11","221006-54",-2073.941,-695.141],
 ["level11","南段道口","乡道 · 轨旁","bridgeSouth11","221006-54",-2246.85,-700],
 ["station11","鹤岭老站","蓝窗站房 · 推定","oldWarehouse11","221002-8",-1301.4083,-533.1497],
 ["steel11","机库侧巷","红砖墙 · 钢窗","depot","221002-13",-1275.5897,-507.4478],
 ["steam11","蒸汽机车","西院 · 退役机车","engineAir11","220957-38",-1294.3916,-464.0048],
 ["fold11","红色折门","检修库 · 八开间","warehouse11","220957-43",-1345.384,-525.2545],
 ["cargo11","敞车编组","平车 · 货场","freight","220957-50",-1244.709,-519.6002],
 ["repair11","老站修理房","坡屋面 · 红棚","yard8","221006-56",-1286.2043,-481.0727],
 ["gate81","红旗村 81 栋","球灯门柱 · 雨巷","red81Sky","rain-30",200.362,-903.534],
 ["hall81","81 栋过道","灯箱 · 双梯窗","red81Sky","rain-28_64",179.536,-904.16],
 ["alley81","红旗村 · 蓝栏小巷","侧巷 · 白瓷砖","red81Sky","rain-48",177.619,-923.18],
 ["bend81","蓝栏转角","老墙 · 树下棚屋","court82Sky","rain-75",148.17,-923.403],
 ["court82","红旗村 · 沿坡宿舍","水表箱 · 落叶","court82Sky","rain-94",135.243,-913.167],
 ["shed82","棚屋旁的斜树","春联 · 小门","court82Sky","rain-106",134.664,-901.719],
 ["basket11","广场篮球场","五球投篮 · K","plazaTrack11","221006-14_26",-77.285,-570.634],
 ["blue11","红旗社区蓝顶楼","玻璃底商 · 楼间停车场","plazaBack11","221006-6_4",-49.013,-553.737],
 ["fieldstall11","广场水果摊","折叠篷 · 水果筐","plazaTrack11","221006-47_16",-119.87,-568.81],
 ["awning11","集市长廊","棚架 · 摊位","plazaTrack11","221006-14_26",-90.814,-595.69],
 ["belt11","合力高架输送廊","十六孔 · 双塔","beltSky11","iron-312",-600.1002658546704,370.3885631077291],
 ["yellow11","老厂桥头","黄黑桥栏 · 门房","beltSky11","iron-266_65",-563.517814,391.97292],
 ["hopper11","料斗外梯","锥斗 · 窄钢梯","beltSky11","iron-318",-617.5151202391579,346.11220522480943],
 ["truss11","敞口长料棚","钢桁架 · 侧窗","trussAir11","iron-354",-661.8802490047381,254.51180328455595],
 ["officeH11","合力矿冶集团办公楼","石狮与红雨棚 · 落位推定","officeAirH11","iron-159_94",-561.896,389.593],
 ["porchH11","合力 · 旧门厅","水磨石地面与玻璃门廊","officeAirH11","iron-162_21",-546.21,391.92],
 ['standTop11','田径场主席台','蓝檐 · 红阶','stand8','220926-10',150.0591,-1059.4253],
 ['stadium11','田径场','看台 · 绿茵','stand','221006-19',123,-1078],
 ['flats10','红旗片区','家属院 · 阳台','hongqi','220957-30',162.5,-421],
 ['commune10','果沙塘片区','院巷 · 民居','guosha','220957-24',-199,-297],
 ['lane10','跃进片区','巷口 · 家属楼','yuejin','220957-30',-581,-594],
 ['white10','白冲片区','街坊 · 住宅','baichong','220957-30',-127,-721],
 ['coachOut11','鹤岭大厦站 · 往运输部','2 路 · 站位推定','hotel11',null,-320.172,-481.411],
 ['coachIn11','鹤岭大厦站 · 往锰矿','2 路 · 站位推定','hotel11',null,-319.772,-490.734],
 ['coachBack11','运输部公交站','2 路返程 · K 上车','bankSky11',null,-819.643,-457.069],
 ['bus11','锰矿（鹤岭镇）站','2 路往运输部 · K 上车','bankSky11','220959-23',-124.45,-492.19],
 ['gStone11','鹤岭广场','广场碑 · 踏板车','bankSky11','220959-18',-89.386,-494.15],
 ['porch11','文化宫台阶','六级踏步 · 位置推定','front','photo_square_0',-97,-543.4],
 ['palace11','湘锰文化宫','老照片复原 · 位置推定','front',null,-97,-493.6],
 ['south10','万顺沿街','商铺 · 门头','south10','220954-55',-408,-480],
 ["stoneWing11","扇形广场树阵","树池 · 双帧拟合","wing11","221006-41",690.534,-837.048],
 ["grille11","红架下站","底梁 · 黄网","terrace11","220959-46",754.393,-849.378],
 ["shade11","南广场休息廊","新貌 · 推演","wing11","220959-48",745.198,-898.542],
 ["park11","矿山公园南广场","石坪 · 主轴推定","fan11","221006-44",735.7696,-902.2368],
 ["derrick11","矿山红架","山脊平台 · 推演","headframe11","221006-38",749.217,-804.093],
 ["pergola11","公园长廊","白柱 · 瓦亭推演","terrace11",null,857.5528,-912.3295],
 ["hall11","大厦门廊","临街入口 · 石象","tower","221006-2",-336.72,-497],
 ["corner11","惠民大药房","转角 · 百姓鞋园","tower","221006-2",-321,-493],
 ["clinic11","医院路口","蓝色导向牌","hospital","220959-5",-285,-490.2],
 ["entry11","医院门前","玻璃门 · 檐廊","hospital","photo_hospital_2",-254,-594],
 ["rose11","湘锰小学外廊","粉色栏板 · 台地","school","220951-31",-601,-302],
 ["steps11","蓝门台阶","白瓷砖 · 外阶","school","220951-39",-565,-348.02],
 ["brickYard11","砖楼小院","红砖和格窗","school","220951-46",-567,-351],
 ["textile11","万顺门面","沿街店屋 · 货架","tower","220954-55",-410,-494.1],
 ["homeAlley11","医院北巷","住宅与入户院道","hospital","220957-20",-308,-583],
 ["northCourt11","红旗院口","车棚与楼道","hongqi","221006-11",157.1,-406],
 ["booth11","前街集市","果蔬 · 摊位","tower","220954-8",-374,-491.84],
 ["oldBank11","湘潭农商行街口","沿街裙楼 · 位置推定","bankSky11","221006-8",-134.481,-424.11],
 ["courtyard11","老十字街红砖楼","内院 · 双圆罐","bankSky11","221006-8",-87.4,-419],
 ["eastShop11","十字街东铺","门市 · 雨棚","bankSky11","221006-10",-113.67,-481.13],
 ["twins11","果沙街口","塔楼 · 长廊","westCourt11","220957-64",-127.5,-431.142],
 ["blueLane11","蓝棚后巷","红砖窗 · 压型板","bankSky11","221006-10",-67.522,-462.6],
 ["worksView11","春兰路白楼","街角 · 影像推演","plantPan11","220957-61",912.13,-1043.64],
 ["officeView11","园区办公楼","CMAB 单列 · 估高","westOffice11","221006-44",992.78,-907.74],
 ["millApron11","春兰路厂房","蓝顶 · 生产区推定","millSky11","220957-61",644,-999],
 ["plantLane11","厂前路","门岗 · 厂前广场","millSky11","220957-59",918.3,-1026],
 ['brick10','红窗老楼','立面类型参照','brick10','220957-11',-305,-600]
].map(([id,title,type,shot,source,x,y])=>({id,title,type,shot,source,x,y}));
for(const [k,label,site,x,y,a,b]of [
 ["hall11","大厦门廊","tower",-336.72,-497,-1.46,-0.215],
 ["corner11","惠民大药房","tower",-321,-493,-0.28,-0.189],
 ["stroll15","药房街角 · 街景","tower",-314.16,-491.539,-2.67,.154],
 ["rest15","院落 · 长椅","tower",-314.033,-589.02,-.525,.218],
 ["verge15","大厦外 · 休息点","tower",-325.29,-493.62,2.25,.238],
 ["clinic11","医院路口","hospital",-285,-490.2,-2.877,-0.12],
 ["entry11","医院门前","hospital",-254,-594,-1.56,-0.046],
 ["rose11","湘锰小学外廊","school",-601,-302,0.526,-0.311],
 ["steps11","蓝门台阶","school",-565,-348.02,3.137,-0.212],
 ["brickYard11","砖楼小院","school",-567,-351,0.071,-0.139],
 ["textile11","万顺门面","tower",-410,-494.1,-2.303,-0.099],
 ["homeAlley11","医院北巷","hospital",-308,-583,-1.82,-0.041],
 ["northCourt11","红旗院口","hongqi",157.1,-406,-1.75,-0.022],
 ["booth11","前街集市","tower",-374,-491.84,3.395,0.034],
 ['bazaar11','鹤岭商业美食街','tower',-369.04,-491.29,-.282,-.094],
 ["railgate11","电化铁路门前","mine",-968.1957,-325.685,1.01,-0.08],
 ["lifting11","北货场门吊","mine",-955.9474,-311.132,1.066,-0.272],
 ["eastStore11","老站东街","mine",-1209.6923,-507.7041,-2.3801,0.076],
 ["viaduct11","高铁桥下步道","mine",-2073.941,-695.141,-3.069,-0.178],
 ["level11","南段道口","mine",-2246.85,-700,-0.361,-0.118],
 ["station11","鹤岭老站","mine",-1301.4083,-533.1497,0.7609,-0.072],
 ["steel11","机库侧巷","mine",-1275.5897,-507.4478,3.4399,-0.169],
 ["steam11","蒸汽机车","mine",-1294.3916,-464.0048,-2.2911,0.018],
 ["fold11","红色折门","mine",-1345.384,-525.2545,0.2309,-0.199],
 ["cargo11","敞车编组","mine",-1244.709,-519.6002,3.4119,-0.082],
 ["repair11","老站修理房","mine",-1286.2043,-481.0727,3.5199,-0.048],
 ["gate81","红旗村 81 栋","hongqi",200.362,-903.534,3.028,-0.146],
 ["hall81","81 栋过道","hongqi",179.536,-904.16,3.112,-0.082],
 ["alley81","红旗村 · 蓝栏小巷","hongqi",177.619,-923.18,3.116,-0.019],
 ["bend81","蓝栏转角","hongqi",148.17,-923.403,2.548,-0.079],
 ["court82","红旗村 · 沿坡宿舍","hongqi",135.243,-913.167,1.86,-.01],
 ["shed82","棚屋旁的斜树","hongqi",134.664,-901.719,1.61,-.026],
 ["basket11","广场篮球场","square",-77.285,-570.634,0.137,-0.187],
 ["blue11","红旗社区蓝顶楼","square",-49.013,-553.737,0.865,-0.244],
 ["fieldstall11","广场水果摊","square",-119.87,-568.81,-2.244,0.01],
 ["awning11","集市长廊","square",-90.814,-595.69,-1.653,0.017],
 ["belt11","合力高架输送廊","mine",-600.1002658546704,370.3885631077291,-1.993,-0.304],
 ["yellow11","老厂桥头","mine",-563.517814,391.97292,-2.664138,-0.067],
 ["hopper11","料斗外梯","mine",-617.5151202391579,346.11220522480943,-2.783,-0.498],
 ["truss11","敞口长料棚","mine",-661.8802490047381,254.51180328455595,-2.016,-0.162],
 ["officeH11","合力矿冶集团办公楼","mine",-561.896,389.593,-0.065,-0.299],
 ["porchH11","合力 · 旧门厅","mine",-546.21,391.92,-0.646,0.102],
 ['standTop11','蓝顶主席台','middle',150.0591,-1059.4253,-1.494,.167],
 ['stadium11','田径场','middle',123,-1078,.608,-.113],
 ["stoneWing11","扇形广场树阵","park",690.534,-837.048,-0.912,0.1],
 ["grille11","红架下站","park",754.393,-849.378,2.005,-0.218],
 ["shade11","南广场休息廊","park",745.198,-898.542,0.812,-0.033],
 ["park11","矿山公园南广场","park",735.7696,-902.2368,1.385,-0.112],
 ["derrick11","矿山红架","park",749.217,-804.093,-1.286,0.304],
 ["pergola11","公园长廊","park",857.5528,-912.3295,1.43,-0.04],
 ["oldBank11","湘潭农商行街口","guosha",-134.481,-424.11,3.1416,-0.157],
 ["courtyard11","老十字街红砖楼","guosha",-87.4,-419,-1.96,-0.201],
 ["eastShop11","十字街东铺","guosha",-113.67,-481.13,0.319,-0.112],
 ["twins11","果沙街口","guosha",-127.5,-431.142,0.852,-0.362],
 ["blueLane11","蓝棚后巷","guosha",-67.522,-462.6,1.768,-0.129],
 ["worksView11","春兰路白楼","park",912.13,-1043.64,-.611,-.233],
 ["officeView11","园区办公楼","park",992.78,-907.74,0.745,-0.31],
 ["millApron11","春兰路厂房","park",644,-999,-1.596,-0.072],
 ["plantLane11","厂前路","park",918.3,-1026,-3.188,-.05],
 ['coachOut11','鹤岭大厦站 · 往运输部','tower',-320.172,-481.411,-3.034,.099],
 ['coachIn11','鹤岭大厦站 · 往锰矿','tower',-319.772,-490.734,-.147,.118],
 ['coachBack11','运输部公交站','yuejin',-819.643,-457.069,-.84,.086],
 ['bus11','锰矿（鹤岭镇）站','square',-124.45,-492.19,1.564,.115],
 ['gStone11','鹤岭广场','square',-89.386,-494.15,-1.685,.239],
 ['porch11','文化宫台阶 · 推定','court',-97,-543.4,1.56,.062],
 ['palace11','湘锰文化宫前','court',-97,-493.6,-1.573,-.156]
]){
 spots10[k]=[label,site,x,y,a,b];loc6[k]=site;SIX.poses[k]=[x,y,0,a,b,17.53];
 $('spawn10').add(new Option(label,k))
}
function stationLocal11(u,v){
 const [x,y,z,a]=DISTRICT11.rail?.pose||[-1307.4,-513.2,-1.714,.4329],c=Math.cos(a),s=Math.sin(a);
 return [x+u*c-v*s,y+u*s+v*c]
}
function network11(){
 if(nav11.network&&nav11.network.fused===fused)return nav11.network;
 const nodes=[],where=new Map(),routes=[];
 function make(x,y,join=true){
  const k=x+':'+y;
  if(join&&where.has(k))return where.get(k);
  let i=nodes.length;
  nodes.push([x,y,[]]);if(join)where.set(k,i);return i
 }
 for(const [kind,id,x0,y0,x1,y1,rings]of MAP9.roads){
  if(kind!=='highway')continue;
  for(const ring of rings){
   if(!ring.length)continue;
   let prev=make(...ring[0]);
   for(let j=1;j<ring.length;j++){
    let [x,y]=ring[j-1],[x2,y2]=ring[j],d=Math.hypot(x2-x,y2-y);
    const count=Math.max(1,Math.ceil(d/8.7));
    for(let k=1;k<=count;k++){
     let i=k===count?make(x2,y2):make(x+(x2-x)*k/count,y+(y2-y)*k/count,false);
     if(i!==prev){nodes[prev][2].push([i,d/count,id]);nodes[i][2].push([prev,d/count,id]);routes.push([prev,i,id])}
     prev=i
    }
   }
  }
 }
 // Park walks use local model geometry. Connect once to way 660707567 at its nearest sample.
 const parkHub=[726.4739,-996.8655];
 let entry=0,d0=Infinity;
 for(let i=0;i<nodes.length;i++){
  const [x,y]=nodes[i],d=Math.hypot(x-parkHub[0],y-parkHub[1]);
  if(d<d0&&nodes[i][2].some(q=>q[2]===660707567)){entry=i;d0=d}
 }
 let plantEntry=0,plantMin=Infinity;
 for(let i=0;i<nodes.length;i++){
  const [x,y,eg]=nodes[i],d=Math.hypot(x-995,y+1028);
  if(eg.some(q=>q[2]===660707567)&&d<plantMin){plantEntry=i;plantMin=d}
 }
 const links=[[[727.8693,-986.9633],[729.2648,-977.0612],[732.1952,-956.2666],[738.056,-914.6776],[735.7696,-902.2368],[741.6439,-867.7188],[742.1752,-849.6158],[729.8606,-843.8409],[731.6746,-830.9681],[732.7776,-815.9753],[732.4717,-803.8136],[734.7043,-787.9702],[734.957,-771.848],[741.303,-762.643],[750.019,-758.125],[757.867,-759.766],[759.546,-762.184],[759.244,-764.326],[754.667,-796.805],[754.546,-797.663],[750.176,-797.286],[749.217,-804.093]],[[735.7696,-902.2368],[745.5054,-890.4803],[778.8803,-890.1342],[807.0384,-898.1418],[836.4523,-897.2375],[852.4488,-905.551],[857.5528,-912.3295],[869.414,-828.1612]]];
 links.push(...[[[735.7696,-902.2368],[735.338,-887.815],[727.924,-882.953],[707.558,-865.945],[699.425,-857.73],[693.055,-847.036],[690.534,-837.048]],[[741.6439,-867.7188],[744.268,-856.152],[749.689,-851.119],[754.393,-849.378]],[[735.7696,-902.2368],[745.198,-898.542]]]);
  links.push([nodes[plantEntry].slice(0,2),[995,-1013],[995.4,-981.4],[996,-938],[996,-919],[992.78,-907.74]]);
  for(let [n,list] of links.entries()){
  let prev=n?make(...list.shift()):entry;
  for(let [x,y]of list){
   let i=make(x,y),a=nodes[prev],len=Math.hypot(x-a[0],y-a[1]);
   a[2].push([i,len,'park11']);nodes[i][2].push([prev,len,'park11']);prev=i
  }
 }
 // Access from the northern road to the square, with the alternative palace axis
 // following the modelled open space between flowerbeds in the archive layer.
 const arrivals=fused?[[-97,-490.55],[-97,-493.6],[-97,-505.4],[-97,-518.32],[-97,-530.7],[-97,-539.9],[-97,-543.4]]:
  [[-92.045,-490.5],[-89.386,-494.15],[-91.909,-497.14],[-92.274,-501.921],[-91.8,-506.54],[-88.715,-516.17],[-88.715,-536.38],[-88.715,-551.5],[-88.715,-564.14]];
 let gate=-1,best=7.5;
 for(let [j,p]of nodes.entries()){
  const d=Math.hypot(p[0]-(fused?-100.1:-91.99),p[1]+484.61);
  if(d<best){gate=j;best=d}
 }
 if(gate>=0)for(const pos of arrivals){
   const i=make(...pos),p=nodes[gate],length=Math.hypot(pos[0]-p[0],pos[1]-p[1]);
   p[2].push([i,length,'court']);nodes[i][2].push([gate,length,'court']);gate=i;
 }
 // Former station. This access follows the gap between HL-B2DBCF015 and
 // HL-F82AA0F60 into a modelled service path. The crossing isn't a public OSM way.
 const railGate=stationLocal11(72.56,151.25);
 let portal=-1,nearest=9;
 for(let i=0;i<nodes.length;i++){
  const [x,y,edges]=nodes[i],d=Math.hypot(x-railGate[0],y-railGate[1]);
  if(d<nearest&&edges.some(e=>e[2]===103258116)){portal=i;nearest=d}
 }
 if(portal>=0)for(const [k,line]of [
  [[72.56,151.25],[73,144],[73.6,138],[74.21,130],[74.67,120],[74.22,109],[74,100],[74,83],[74,68],[74,43],[72,33],[74.4,16],[70,10.5],[66,10.1],[65,4],[65,-6.3],[72.86,-7],[72.86,-20.4],[72.86,-32.2],[72.86,-41.5]],
  [[65,-6.3],[51,-7.577],[31.289,-8.123],[30.9,-7.45],[28,-7.43],[1,-7.82],[-26,-7.6],[-39.537,4.992]],
  [[72,33],[60,33],[48,34.9],[32.446,39.2]],
  [[65,4],[59.75,15],[48,18],[32.718,20.272]],
  [[72.86,-20.4],[54,-20.46],[29,-20.61],[-2.93,-20.623]],
  [[72.86,-41.5],[85,-41.5],[91,-36]],
  [[72.86,-32.2],[54.223,-32.109]]
 ].entries()){
  let prev=k?make(...stationLocal11(...line[0])):portal;
  for(let pos of line.slice(1)){
   const [x,y]=stationLocal11(...pos),i=make(x,y),a=nodes[prev],d=Math.hypot(x-a[0],y-a[1]);
   a[2].push([i,d,'yard']);nodes[i][2].push([prev,d,'yard']);prev=i
  }
 }
 // Residential links follow openings in the edited footprints, separate from OSM roads.
 for(const line of [
  [[199.321,-904.873],[193,-904.16],[186.3,-904.16],[179.536,-904.16],[172,-904.16],[166.27,-904.16],[160.22,-904.16],[152.8,-904.16],[146.231,-904.16],[139.32,-904.16],[134.771,-904.16]],
  [[199.321,-904.873],[200.729,-912.328],[202.142,-919.791],[199.861,-922.585],[194.79,-922.711],[189.017,-923.101],[183.97,-923.391],[177.619,-923.18],[170.982,-923.362],[164.587,-923.374],[158.152,-923.287],[152.783,-923.321],[148.17,-923.403],[142.681,-923.416],[137.637,-923.232],[135.401,-922.486],[135.287,-918.319],[135.243,-913.167],[134.771,-904.16],[134.664,-901.719],[134.277,-896.805],[134.416,-890.463],[134.529,-885.803],[133.068,-879.047],[132.948,-872.841],[132.264,-867.665],[132.052,-861.161],[131.922,-855.37],[131.574,-849.274],[131.638,-843.413],[131.842,-837.821]],
  DISTRICT11.rail?.trail,[[-988.559,-309.556],[-982.679,-315.092],[-975.12,-321.087],[-968.1957,-325.685],[-964.619,-321.896],[-961.281,-317.672],[-955.9474,-311.132]]]){
  if(!line?.length)continue;
  let prev=make(...line[0]);
  for(const pos of line.slice(1)){
   const i=make(...pos),a=nodes[prev],len=Math.hypot(pos[0]-a[0],pos[1]-a[1]);
   a[2].push([i,len,'yard']);nodes[i][2].push([prev,len,'yard']);prev=i
  }
 }
 let label=0;const sets=new Int32Array(nodes.length);
 for(let i=0;i<nodes.length;i++){
  if(sets[i])continue;
  label++;let open=[i];sets[i]=label;
  while(open.length){let j=open.pop();for(let [k]of nodes[j][2])if(sets[k]===0){sets[k]=label;open.push(k)}}
 }
 return nav11.network={nodes,sets,routes,fused}
}
function nearestNode11(x,y,group=0){
 const {nodes,sets}=network11();let min=Infinity,k=-1;
 for(let i=0;i<nodes.length;i++){
   if(group&&sets[i]!==group)continue;
   let p=nodes[i],d=(p[0]-x)**2+(p[1]-y)**2;
   if(d<min){k=i;min=d}
 }
 return [k,Math.sqrt(min)]
}
class Heap11{
 constructor(){this.q=[]}
 add(key,weight){
  let i=this.q.length;
  while(i>0){let j=(i-1)>>1;if(this.q[j][1]<=weight)break;this.q[i]=this.q[j];i=j}
  this.q[i]=[key,weight]
 }
 pull(){
  let h=this.q,out=h[0][0],e=h.pop(),n=h.length;
  if(n){
   let j=0;
   while((2*j+1)<n){let k=2*j+1;if(k+1<n&&h[k+1][1]<h[k][1])k++;if(h[k][1]>=e[1])break;h[j]=h[k];j=k}
   h[j]=e
  }
  return out
 }
}
function roadSearch11(start,end){
 let {nodes}=network11(),cost=new Float64Array(nodes.length),prev=new Int32Array(nodes.length),closed=new Uint8Array(nodes.length);
 cost.fill(Infinity);cost[start]=0;const heap=new Heap11();heap.add(start,0);
 const [a,b]=nodes[end];
 while(heap.q.length){
  const j=heap.pull();if(closed[j])continue;closed[j]=1;
  if(j===end){
   let route=[nodes[j].slice(0,2)],k=j;
   while(k!==start){k=prev[k];route.push(nodes[k].slice(0,2))}
   return route.reverse()
  }
  for(const [k,d]of nodes[j][2]){
   const n=cost[j]+d;
   if(n>=cost[k]||closed[k])continue;
   cost[k]=n;prev[k]=j;heap.add(k,n+Math.hypot(a-nodes[k][0],b-nodes[k][1]))
  }
 }
 return []
}
function clearSpan11(a,b,stepLimit=.425,spacing=.205){
 const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.max(1,Math.ceil(Math.hypot(dx,dy)/spacing));
 let h=surface7(...a)[0];
 for(let j=1;j<=m;j++){
  let x=a[0]+j*dx/m,y=a[1]+j*dy/m;
  if(blocked7(x,y,.331))return false;
  const z=surface7(x,y)[0];if(Math.abs(z-h)>stepLimit)return false;h=z;
 }
 return true
}
// Small local A* for the last courtyard approach. Failed approaches remain dotted.
// Endpoints are in metres, and the grid never joins across a wall diagonally.
function yardPath11(a,b,limit=3000){
 if(clearSpan11(a,b))return [a,b];
 if(Math.hypot(a[0]-b[0],a[1]-b[1])>142)return [];
 const size=1.12,neighbors=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 let start=0,best=new Map([[0,0]]),parent=new Map(),closed=new Set(),at=new Map([[0,a]]),q=new Heap11();
 q.add(start,0);
 while(q.q.length&&closed.size<limit){
  let cur=q.pull();if(closed.has(cur))continue;closed.add(cur);
  let p=at.get(cur),left=Math.hypot(b[0]-p[0],b[1]-p[1]);
  if(left<2.36&&clearSpan11(p,b)){
   let res=[b,p];while(cur!==0){cur=parent.get(cur);res.push(at.get(cur))}
   res.reverse();let knots=[a],j=0;
   while(j<res.length-1){
    let k=Math.min(res.length-1,j+13);
    while(k>j+1&&!clearSpan11(res[j],res[k]))k--;
    knots.push(res[k]);j=k
   }
   return knots
  }
  for(let [i,j]of neighbors){
   const index=cur+i*4096+j,cost=best.get(cur)+size*(i&&j?1.414214:1);
   if(closed.has(index)||cost>=(best.get(index)??Infinity))continue;
   let e=[p[0]+i*size,p[1]+j*size];
   if(!clearSpan11(p,e))continue;
   best.set(index,cost);parent.set(index,cur);at.set(index,e);
   q.add(index,cost+1.023*Math.hypot(e[0]-b[0],e[1]-b[1]))
  }
 }
 return []
}
function routeFrom11(x,y,t){
 const a=[x,y],b=[t.x,t.y],sep=Math.hypot(t.x-x,t.y-y);
 if(sep<=58){
   const path=yardPath11(a,b);if(path.length)return {path,gaps:[]}
 }
 let [st,sd]=nearestNode11(x,y),[en,ed]=nearestNode11(t.x,t.y,network11().sets[st]);
 if(sd>171||ed>171)return {path:[a,b],gaps:[0]};
 let core=roadSearch11(st,en);if(!core.length)return {path:[a,b],gaps:[0]};
 // A public centreline can intersect a mapped building or the edge of a terrace.
 // Find a local detour around a complete run of bad edges, including the final approach.
 const points=[a,...core,b],path=[a],gaps=[],last=points.length-1;
 let probes=0;
 for(let i=0;i<last;){
  if(clearSpan11(points[i],points[i+1])){if(Math.hypot(...minus11xy(points[i],points[i+1]))>.001)path.push(points[i+1]);i++;continue}
  let j=i+1;while(j<last&&(blocked7(...points[j],.32)||!clearSpan11(points[j],points[j+1])))j++;
  let link=++probes<=14?yardPath11(points[i],points[j],3600):[];
  if(link.length)path.push(...link.slice(1));
  else{gaps.push(path.length-1);path.push(points[j])}
  i=j
 }
 if(path.length===1)path.push(b);
 return {path,gaps}
}
function selectRoute11(t){
 const r=nav11;
 r.target=t;r.arrived=false;r.dirty=true;r.cursor=0;r.path=[];r.distance=0;r.gaps=[];
 if(!t||rail8())return;
 dateFor11(t.id,true);
 const xy=safe7(t.x,t.y);
 if(xy)t=r.target={...t,x:xy[0],y:xy[1]};
 const out=routeFrom11(cx,cy,t);
 r.path=!out.gaps.length&&motionMode11()==='walk'?sidewalkPath11(out.path):out.path;r.gaps=out.gaps;r.last=[cx,cy];r.steps=Array(r.path.length).fill(0);
 for(let j=r.path.length-2;j>=0;j--)r.steps[j]=r.steps[j+1]+Math.hypot(...minus11xy(r.path[j],r.path[j+1]));
 r.distance=r.steps[0]||0;r.next=r.path[1]||[t.x,t.y]
}
function minus11xy(a,b){return [a[0]-b[0],a[1]-b[1]]}
function routeTick11(){
 const s=nav11;
 if(!s.target||!s.path.length||s.arrived||rail8())return;
 let distance=Math.hypot(cx-s.target.x,cy-s.target.y);
 if(distance<3.35){s.arrived=true;s.distance=0;s.dirty=true;return}
 let best=1e10;
 for(let i=Math.max(0,s.cursor-2);i<Math.min(s.path.length-1,s.cursor+23);i++){
  const [x,y]=s.path[i],next=s.path[i+1],[dx,dy]=minus11xy(next,[x,y]);
  const t=clamp(((cx-x)*dx+(cy-y)*dy)/(dx*dx+dy*dy||1),0,1);
  const d=Math.hypot(x+dx*t-cx,y+dy*t-cy);
  if(d>best+.01)continue;
  best=d;s.cursor=i;s.distance=s.steps[i+1]+Math.hypot(dx,dy)*(1-t)+d;
  s.next=s.path[t>.714?Math.min(i+2,s.path.length-1):i+1]
 }
 if(best>14&&Math.hypot(cx-s.last[0],cy-s.last[1])>21&&!rig11.drone)selectRoute11(s.target)
}
