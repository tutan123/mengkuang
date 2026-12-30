"""Bank apron, street shops and walled courtyard. Separate from the footprint audit.
Paving, edges and parked vehicles follow the same DEM as the game rather than a level plate."""
start('42c · 老十字街｜店面与内院','221006 第 8 至 10 秒，220957 第 64 秒。停车排布、巷道、古树位置、屋顶走势按可见形态推测，绿框、蓝框取自视频。除可读的银行及通信标志，商号为业态示意。')
random.seed(63628)
def oldlotz11(x,y):return ground(x,y)+.056
def lot11(L,R0,A,B,k,step=1.88):
 # Split along the DEM's diagonals for a surface with consistent foot and wheel contact.
 def lines(a,b):
  values=[a]+[m*25 for m in range(ceil(a/25),ceil(b/25))if m*25>a+.02 and m*25<b-.02]+[b]
  out=[]
  for i,j in zip(values,values[1:]):
   n=ceil((j-i)/step)
   out.extend(i+(j-i)*q/n for q in range(n))
  return out+[b]
 xs=lines(L,R0);ys=lines(A,B)
 for a,b in zip(xs,xs[1:]):
  for c,d in zip(ys,ys[1:]):
   m=k((a+b)*.5,(c+d)*.5) if callable(k)else k
   if m<0:continue
   floor([(x,y,oldlotz11(x,y)) for x,y in [(a,c),(b,c),(b,d),(a,d)]],m)
def lotline11(x,y,X,Y,width,k=4,extra=.018):
 dx,dy=X-x,Y-y;d=math.hypot(dx,dy)
 a,b=dy*width*.5/d,-dx*width*.5/d;n=ceil(d/.472)
 def p(i,w):
  q=x+dx*i/n+w*a;t=y+dy*i/n+w*b
  return(q,t,oldlotz11(q,t)+extra)
 for i in range(n):face([p(i,1),p(i+1,1),p(i+1,-1),p(i,-1)],k)
def pavingCourt11():
 # Separate through lane, apron paving and compressed-fines parking shoulders.
 lot11(-114.5,-62.85,-479.75,-477.33,129)
 lot11(-190.51,-40.18,-477.33,-468.98,lambda x,y:129 if x<-145 or -112.5<x<-68.24 else 0)
 lot11(-190.51,-40.18,-468.98,-401.34,lambda x,y:2 if x<-145.12 or -112.13<x<-73.3 else 129 if x>-60.14 else 0)
 lot11(-190.51,-40.18,-401.34,-394.11,0)
 lot11(-190.51,-40.18,-394.11,-389,129)
 lot11(-139,-61.9,-389,-283.92,lambda x,y:2 if (x<-111.58 or x>-97.32)and(y<-338 or y> -328)else 0)
 lot11(-162,-139,-389,-337,lambda x,y:0 if x<-150 else 129)
 for x in [-146.18,-111.35,-61.11]:
  for j in range(14):
   y=-468.81+j*4.48
   lotline11(x,y,x,y+4.43,.128,3,.014)
   if j%2==1:
    for ii in range(8):
     t=y+ii*.0421
     lotline11(x-.151,t,x+.129,t,.021,8,.026)
 for x in [-173.75,-164,-151,-111,-101,-78.5,-57.3]:
  lotline11(x,-477.27,x,-469.04,.022,3)
 for j in range(12):
  y=-467+j*5.
  lotline11(-130.65,y,-130.65,y+1.91,.104,4)
 for j in range(16):
  x=-184.71+j*8.841
  lotline11(x,-397.77,x+3.39,-397.77,.112,4)
 for x,y,a in [(-130,-429,.713),(-130,-461,1.327),(-64.29,-423,.78),(-142.62,-397.176,.76),(-162.748,-472,.977),(-106,-365,.084)]:
  sewer11(x,y,a)
 finish('商业街 · 分段水泥、行车道、排水沟与泄水篦',895)
def parkCourt11():
 def car(x,y,a,idx):
  body=[1,0,2,2,0,1,2,0,1,0,0,3,1][idx%13]
  color=[0,3,1,0,0,1,2,0,7,0,1,6,0,2,0][idx%15]
  X=x+U(-.16,.16);Y=y+U(-.136,.136);ang=a+U(-.044,.045)
  parking.append([X,Y,ang,body,color]);coll(X,Y,4.48,1.927,ang)
 for j,(x,y,n,opening)in enumerate([(-141.29,-464.65,20,1),(-116.94,-464.5,20,-1),(-110.23,-382.61,15,1),(-97.82,-321.01,12,-1),(-135.41,-384.01,16,-1)]):
  for i in range(n+1):
   h=y+i*2.764
   a=x-2.586*opening
   lotline11(a,h,a+5.296*opening,h,.078,4)
   if i==n:break
   lotline11(a,h,a,h+2.764,.067,4)
   if (j==1 and i in(3,4,8,11,15)) or (j==0 and i in (5,6,10,11,12)) or (j==2 and i==0) or random.random()>.68:continue
   car(x,h+1.382,(0 if opening>0 else pi)+(pi if random.random()<.251 else 0),i+j*7)
   for u in (-.48,.48):
    b=a+opening*.583;Y=h+1.382+u
    box(b,Y,oldlotz11(b,Y)+.046,.123,.603,.139,9)
    for v0 in [-.19,.19]:box(b,Y+v0,oldlotz11(b,Y+v0)+.052,.14,.106,.141,79)
 for i,y in enumerate([-453.75,-447.42,-433.92,-414.49]):car(-71.53,y,pi*.5 if i==2 else -pi*.5,i+3)
 for j,x in enumerate([-185.64,-181.82,-177.936,-160.89,-155.568]):
  if j!=2:car(x,-473.44,pi*.5,j+5)
 finish('十字街 · 斜坡停车格和挡轮器',237)
pavingCourt11()
parkCourt11()
def oldShop11():
 loc=(-90.25,-475.387,0)
 # The narrow ribbon of flat-roofed shops backs onto an older, deeper red building.
 fronts=[('手机专卖',17,3,0),('OPPO',18,3,0),('药 房',46,1,0),('日用百货',18,2,0),('米 粉',74,2,0),('粮 油',17,1,24),('理 发',15,3,0),('修 理',16,1,24)]
 w=43.736;span=[4.313,4.26,6.913,8.116,6.223,5.171,4.224,4.516]
 x=-w*.5
 for i,((name,m,typ,shed),ww) in enumerate(zip(fronts,span)):
  u=x+ww*.5;z=zroad(*coords11(u,.861,loc,pi))+.036
  shopunit11(squareMain,u,ww,z,3.682,name,m,typ,loc,pi,shed,i==6)
  s=z+3.73
  box(u,.133,(13.724+s)*.5,ww,.448,13.724-s,63 if i!=2 else 15)
  box(u,.045,13.723,ww+.029,.669,.143,71)
  n=round(ww/1.071)
  for t in range(n):
   q=u+door_shift11(t,ww,n)
   window11(q,.398,(s+13.419)*.5,ww/n-.115,max(.571,13.31-s),90,5*i+t,0)
  box(u,.731,s,ww+.025,1.229,.124,82)
  box(u,.218,13.58,ww,.571,.175,72)
  if i not in [0,4,7]:
   engine11(u,-.66,14.132,1)
   box(u,-.707,13.927,1.342,.628,.372,71)
  if i%3:
   box(u,-4.21,13.698,2.216,1.768,.489,110)
   box(u,-4.21,13.981,2.445,1.947,.128,122)
  x+=ww
 for s in [-1,1]:
  x=(w*.5-.023)*s
  for i in range(3):
   t=-6.113+i*2.319
   box(x,t,10.724,.315,2.231,5.715,97)
   for ii in [.5,1.47]:
    box(x+.174*s,t,10.983+ii,.055,1.384,.765,78)
    box(x+.212*s,t,10.983+ii,.083,.054,.801,6)
   box(x+.17*s,t+1.12,10.936,.29,.273,5.314,42)
 finish('东街 · 通信店、药房、日杂、米粉门面',338,loc,pi)
 loc=(-90.25,-467.942,0)
 for i in range(10):
  u=door_shift11(i,w,10);z=zroad(*coords11(u,.482,loc,0))
  box(u,.133,10.952,4.013,.228,4.841,120 if i%4 else 71)
  window11(u-.851,.289,z+1.783,1.661,1.249,116,i,1)
  box(u+.748,.321,z+1.215,1.121,.176,2.421,48 if i%4 else 135)
  box(u+.757,.429,z+1.73,.829,.126,.687,111)
  for t in range(3):box(u+.487+.276*t,.505,z+1.731,.026,.025,.691,116)
  box(u+.663,.82,z+2.669,1.993,1.819,.149,125)
  box(u+.71,.277,11.83,.854,.066,.409,62)
  if i%3==1:engine11(u-.996,.319,12.151,1)
  segment((u-1.996,.378,z),(u-1.996,.378,13.19),.049,7)
 finish('沿街铺背面 · 员工出入口、通风、雨棚',248,loc)
oldShop11()
def courtWall11(x,y,X,Y,h=1.7,openwork=False):
 d=math.hypot(X-x,Y-y);n=max(1,round(d/2.716))
 a=math.atan2(Y-y,X-x);step=d/n;dx=(X-x)/n;dy=(Y-y)/n
 for j in range(n+1):
  u=x+dx*j;t=y+dy*j;z=oldlotz11(u,t)
  box(u,t,z+h*.486,.457,.395,h+.56,42,0,a)
  box(u,t,z+h+.313,.531,.514,.149,72,0,a)
  if j==n:break
  cx=u+.5*dx;cy=t+.5*dy;b=oldlotz11(cx,cy)
  box(cx,cy,b+.189,step,.337,.747,71,0,a)
  if openwork:
   for k in range(1,17):
    box(u+dx*k/17,t+dy*k/17,b+h*.5+.266,.034,.039,h-.517,8,0,a)
   for k in [.526,h-.061,h-.27]:box(cx,cy,b+k,step,.065,.061,9,0,a)
  else:
   box(cx,cy,b+h*.5,step,.248,h,119 if j%4==2 else 120,0,a)
   box(cx,cy,b+h,step,.399,.136,71,0,a)
 coll((x+X)*.5,(y+Y)*.5,d+.381,.36,a)
def courtTree11(x,y,h,r=1.2):
 z=oldlotz11(x,y)
 for j in range(16):
  a=tau*j/16;b=tau*(j+1)/16
  q=[(x+r*cos(t),y+r*sin(t))for t in (a,b)]
  face([(x,y,z+.129)]+[(u,t,oldlotz11(u,t)+.117)for u,t in q],67)
  box(x+r*cos((a+b)/2),y+r*sin((a+b)/2),oldlotz11(*q[0])+.069,.126,r*.404,.211,72 if j%4 else 71,0,(a+b)*.5)
 plant11(x,y,h,z+.098)
 for j in range(16):
  a=tau*j/16;d=U(.412,.839)*r;u=x+d*cos(a);v0=y+d*sin(a)
  plant11(u,v0,U(.261,.631),oldlotz11(u,v0)+.103)
def courtWorkshop11():
 # Fluted rear wall of the small shed and a lower lean-to on the forecourt.
 for i in range(7):
  y=-464.164+i*3.491;z=zroad(-60.54,y)
  box(-60.233,y,(z+12.16)*.5,.364,3.512,12.368-z,107 if i%3 else 44)
  box(-60.365,y,12.063,.725,3.541,.246,125)
  box(-60.447,y+1.673,(12.106+z)*.5,.166,.194,12.341-z,42)
  if i==2 or i==6:
   h=12.141-z-.155
   box(-60.417,y,z+h*.5,.14,2.798,h,116)
   for j in range(int(h/.107)):box(-60.534,y,z+j*.107,.109,2.76,.024,62)
  else:
   box(-60.48,y,11.133,.123,2.199,.867,12)
   for t in range(8):box(-60.612,y+(t-3.5)*.279,11.133,.081,.038,.997,8)
 # Breezeblock kiosks with thin bent steel roof. They subdivide the long blue shed visible in the film.
 for n,(x,y,w,d,h,c) in enumerate([(-56.2,-435.42,7.912,6.61,3.425,91),(-56.3,-428.4,7.78,6.71,3.167,116),(-55.11,-416.43,9.473,8.705,3.77,125)]):
  z=zroad(x,y);cap=z+h;bottom=min(zroad(x+u*w*.5,y+v0*d*.5)for u in [-1,1]for v0 in [-1,1])-.294
  blockmass11(squareMain,x-w/2,x+w/2,y-d/2,y+d/2,bottom,cap,97 if n!=1 else 117)
  for side in (-1,1):
   segment((x+side*(w*.5+.52),y-d*.5-.4,cap),(x+side*(w*.5+.52),y+d*.5+.4,cap),.084,62)
   for i in range(14):
    Y=y-(d+.872)*.5+i*(d+.872)/14;t=Y+(d+.872)/14+.031
    face([(x,Y,cap+1),(x+side*(w*.5+.52),Y,cap),(x+side*(w*.5+.52),t,cap),(x,t,cap+1)],[c,c,c,125][i%4])
    segment((x,Y,cap+1.019),(x+side*(w*.5+.52),Y,cap+.019),.026,c,4)
   a=y+side*d*.5
   face([(x-w*.499,a,cap),(x+w*.499,a,cap),(x,a,cap+1.028)],44)
  X=x-w*.5-.1
  box(X,y,cap-1.382,.256,d*.721,2.554,135 if n==0 else 110)
  for j in (-1,1):
   box(X-.173,y+j*d*.184,cap-1.016,.071,d*.266,1.063,77)
   for i in range(6):box(X-.231,y+j*d*.184+d*(i-2.5)*.044,cap-1.01,.047,.056,1.072,8)
  box(X-.928,y,cap-.116,1.796,d+.574,.119,125)
 finish('十字巷 · 蓝棚、小修理间、浅坡压型板',476)
def wallGarden11():
 for x,y,h in [(-93.116,-434.777,20.864),(-87.39,-434.277,21.31),(-87.74,-430.5,22.81),(-90.41,-429.707,22.714),(-106.53,-461.736,16.418),(-105.641,-463.812,17.378)]:plant11(x,y,h,oldlotz11(x,y)+.156)
 # Openings at the bank, old building and back gate are kept clear for traversal.
 for a,b,c,d,h,op in [(-107.69,-439.35,-107.69,-416,1.64,True),(-107.69,-411,-92.17,-411,1.927,False),(-85.316,-411,-73.95,-411,1.927,False),
    (-110.17,-456.673,-110.17,-445.77,1.638,True),(-110.17,-466.885,-110.17,-464.25,1.73,False),
    (-106.61,-407.282,-104.5,-407.282,1.834,False),(-104.5,-407.282,-104.5,-411,1.683,False),(-82.58,-410.85,-82.58,-404.51,1.666,False),(-82.58,-404.51,-74.21,-404.51,1.744,False),
    (-74.21,-404.51,-74.21,-411,1.743,False),(-49,-438.177,-49,-410.492,2.103,False)]:
  courtWall11(a,b,c,d,h,op)
 # A blue-roofed lean-to behind the brick screen.
 z=oldlotz11(-78.27,-407.65)+2.46
 for u in [-82.116,-78.856,-74.817]:
  for y in [-404.81,-410.77]:box(u,y,z-1.36,.081,.089,2.917,8)
  box(u,-407.64,z,.091,7.238,.091,8)
 box(-78.29,-407.64,z+.105,9.273,7.29,.172,125)
 for j in range(25):box(-82.791+j*.373,-407.64,z+.191,.037,7.3,.043,125)
 for x,y,h,r in [(-90.42,-432.48,23.131,3.829),(-84.21,-430.12,21.895,1.875),(-92.79,-427.18,21.117,1.328),
                  (-105.682,-462.66,18.485,1.719),(-110.36,-458.9,12.063,1.372),(-83.72,-417.67,8.57,1.317),
                  (-100.195,-403.569,8.86,1.119),(-48.075,-453.86,12.727,1.914),(-47.262,-423.885,14.374,1.64),
                  (-164.822,-472.02,8.31,1.045),(-147.229,-446.77,6.814,1.064),(-147.461,-418.863,5.127,.946),(-164.31,-421,11.97,1.39),
                  (-167.41,-415.1,9.718,1.246),(-167.674,-425.21,9.197,1.331),(-164.917,-428.391,11.574,1.114),
                  (-70.51,-405.147,5.517,.892),(-102.711,-331.212,10.823,1.282),(-111.42,-332.48,10.536,1.266),(-77.387,-331.02,9.276,1.632)]:
  courtTree11(x,y,h,r)
 for x,y,a in [(-90.22,-436.772,pi),(-95.412,-430.84,pi*.5),(-81.26,-426.157,-pi*.5),(-164.849,-417.759,0),(-116.34,-402.75,pi)]:putseat11(x,y,a)
 for x,y,a in [(-96.514,-412.32,pi),(-80.947,-423.97,0),(-112.826,-439.177,0),(-145.92,-434.99,pi*.5),(-113.04,-403.147,0),(-55.177,-403.127,pi),(-166.107,-413.525,0),(-109,-330.63,pi),(-82.551,-327,0)]:yardlight11(x,y,a)
 for x,y,a in [(-107.53,-466.217,0),(-81.31,-413.442,pi*.5),(-163.61,-430.18,0),(-65.69,-393.51,pi)]:rubbish11(x,y,a)
 for x,y,a in [(-107.906,-452.183,0),(-75.923,-460.52,pi*.5),(-152.374,-467.602,pi*.5),(-182.532,-467.693,pi*.5),(-94.232,-404.84,-pi*.5),(-63.201,-438.539,0)]:
  for i in range(3):
   X,Y=coords11(0,i*.871,(x,y,0),a);A=a+U(.22,.489);heroBikes11.append([X,Y,A]);coll(X,Y,1.762,.56,A)
 for x,y,X,Y in [(-148.029,-465.147,-148.029,-447.673),(-169.737,-469.505,-148.293,-469.505),(-105.615,-400.21,-82.413,-400.21),(-87.71,-440.51,-87.71,-436.95),(-69.53,-463.17,-69.53,-439.89),(-122.08,-469.05,-122.08,-450.171),(-111,-416.09,-111,-435.113),(-85.32,-419.34,-95.799,-419.34),(-81,-391.779,-93.69,-391.779)]:
  if math.dist((x,y),(X,Y))>7:stroll11.append([x,y,X,Y])
 finish('红楼庭院 · 墙柱、树池、座椅与里弄壁灯',331)
courtWorkshop11()
wallGarden11()
start('42d · 果沙街口｜连廊、裙房和北塔','221006 8 秒可见横街一排门头、钢棚和画面右侧高层。楼栋对应关系、层高与文字推测。2856 的 GBA 14.95 米和 F13F 的原始资料与视频体量差异大，核对层保留原值。')
def crossing11():
 key='HL-329BAF397'
 # The single-storey retail strip projects towards the camera under the thinner midrise.
 L=-135.86;D=-94.162;B=-394.061;W=D-L
 loc=((L+D)*.5,B,0)
 # Canopy as added geometry, do not replace the existing upper terrace or the registered shell.
 blockmass11(squareNorth,L,D,B,-389.24,10.946,18.82,109)
 box(loc[0],B+2.4,18.94,W+.71,5.678,.268,71)
 finish('果沙街 · 低层商业长廊',574)
 for i,(label,m,t,shutter) in enumerate([('眼 镜',46,1,0),('早餐店',74,3,0),('家常菜',16,3,0),('生活超市',61,2,0),('粮油',15,2,1),('照相馆',17,3,0),('蔬 菜',18,2,0),('窗 帘',74,3,0)]):
  x=door_shift11(i,W,8);Z=zroad(*coords11(x,1,loc,pi))+.031
  shopunit11(squareNorth,x,W/8,Z,min(18.725-Z,4.037),label,m,t,loc,pi,29 if i==7 else 0,shutter)
  if i%2:
   box(x,-2.35,19.471,1.522,1.263,.969,116)
   for j in range(10):box(x,-1.694,19.134+j*.069,1.45,.074,.041,8)
  box(x,.739,18.872,W/8+.011,.229,.173,110)
  box(x-.442*W/8,-.045,19.062,.132,.162,.662,116)
 for i in range(4):
  x=door_shift11(i,W,4);box(x,.571,19.228,W/4-.038,.105,.14,8)
 finish('横街底商八间 · 门窗、雨棚、屋面风机',287,loc,pi)
 # Lightweight metal frame below the tower.
 k='HL-F13F941F6'
 blockmass11(k,-70.67,-56.051,-391.714,-385.107,10.224,16.427,109)
 for i in range(27):
  u=-71.24+i*.597
  box(u,-389.936,16.562,.626,11.73,.198,125 if i%7 else 91)
  box(u,-389.936,16.682,.053,11.756,.058,116)
  if i%6==0:
   z=zroad(u,-395.66)
   box(u,-395.66,(z+16.57)*.5,.157,.162,16.784-z,8)
   coll(u,-395.66,.182,.162)
   segment((u,-395.66,15.531),(u,-394.214,16.372),.062,8)
   segment((u,-395.66,15.454),(u+1.306,-395.66,16.463),.057,8)
 box(-63.427,-395.705,16.41,16.38,.247,.197,116)
 for j in range(4):
  x=-58.079-j*3.624;z=zroad(x,-392.184)
  box(x,-391.796,(z+16.138)*.5,3.377,.289,16.182-z,9 if j%3 else 62)
  for q in range(9):box(x,-391.957,15.867-q*.227,3.337,.048,.037,116)
 finish('蓝钢棚 · 钢檩和卷闸',531)
 refs[k]=['221006-8','双塔旁钢棚 · 位置待核','以视频中蓝棚推演塔边低层门面。地图 F13F 的资料高度为 16.44 米。棚高、进深、屋顶和实际用途待核。']
 k='HL-2856CEA48'
 tower_parts11(k,4,-39.857,-25.322,-404.59,-350.43,16.817,58.131,13,0)
 refs[k]=['221006-8','北侧塔楼 · 对应待核','以右边山墙、阳台和沿街方位推演。沿用 2856 的外轮廓边，顶部按视频估计，原始数据高度 14.95 米。楼栋身份及层数待核。']
 # Follow the outline of the lower red building at the right of the video.
 k='HL-2B8597916';ring=ring11[k][0]
 H=survey11[k]['loc'][2]+survey11[k]['h']
 for size,az,loc in ring_edges(ring):
  if size<1.71:continue
  bays=max(1,round(size/3.824));sz=size/bays
  for i in range(bays):
   x=door_shift11(i,size,bays)
   for j in range(4):
    z=H-3.165*(j+1)
    cornice11(x,.131,z+1.591,sz+.048,.338,3.166,98 if i%6 in (0,1,4) else 106)
    window11(x,.344,z+1.762,sz*.616,1.717,6,i+j%6,j==3)
    box(x,.355,z+.832,sz*.673,.474,.187,71)
    if (3*i+j)%9==2:engine11(x-.97,.389,z+.408,0)
    if j==0 and i%4:
     guard11(x,.831,z+.665,sz*.651,1.944,.473,8,.145)
    if j==1 and i%3 in (0,2):
     box(x,1.012,z+.054,sz,1.939,.168,107)
     box(x,1.915,z+.59,sz,.128,.954,107)
     box(x,1.984,z+1.116,sz,.142,.087,8)
     if i%5==2:washing11(x,1.795,z+2.604,sz*.881)
   if i%3==0:box(x+sz*.426,.531,H-6.25,.103,.107,12.993,116)
  box(0,.417,H-.088,size+.46,1.17,.262,71)
  finish('临街粉砖楼 · 封窗和小挑台',382,loc,az)
 roof11(k,1)
 finish('临街粉砖楼 · 屋面更新',431)
 refs[k]=['221006-8','北侧住宅 · 立面推演','沿 2B85 建筑原始轮廓逐面设置门窗，参考画面右下角窗台、空调与顶棚。']
 # Local alley and tree break visible between the two groups.
 lot11(-61.9,-39.9,-389,-346,lambda x,y:0 if x>-54 and x< -44.4 else 129)
 lot11(-40.18,-12.98,-477.33,-389,lambda x,y:0 if y<-472.4 else 2)
 for j,(x,y,h)in enumerate([(-55.863,-378.51,9.816),(-59.21,-370.61,8.285),(-56.237,-365.19,13.252),(-59.619,-357.949,13.98),(-55.018,-353.261,14.42),(-60,-349.12,15.531),(-62.145,-340.682,10.804),
                  (-41.801,-413,11.653),(-46.596,-435.28,17.963),(-43.059,-441.442,12.17),(-44.77,-450.07,14.59),(-47.11,-461.62,12.21),(-44.519,-466.01,11.87),
                  (-141.126,-393.618,8.479),(-140.45,-402.584,9.921),(-142.514,-407.186,7.916),(-99.966,-331.753,6.751)]):
  courtTree11(x,y,h,1.431 if j%3 else 1.214)
 for j in range(5):
  x=-89.4+j*2.55
  heroBikes11.append([x,-402.272,pi*.49]);coll(x,-402.272,1.712,.543,pi*.49)
 finish('北侧巷道和住宅阴影绿带',567)
crossing11()
# Corrugated roof shades, overhead power and air-conditioner bundles align the massing
# on the right-hand edge of the aerial view without projecting any part of that frame.
def northcaps11():
 for n,(x,y,w,d,z,m) in enumerate([(-34.038,-455.93,6.083,10.664,23.891,133),(-34.157,-436.919,6.219,16.187,23.599,116),(-31.061,-412.879,13.857,15.463,16.32,90),(-61.125,-470.981,12.23,6.473,12.658,133)]):
  for s in (-1,1):
   X=x+w*.477*s
   for i in range(5):
    Y=y+d*.479*(i*.5-1)
    a=22.793 if n<2 else zroad(X,Y)
    box(X,Y,.5*(z+a),.091,.091,z-a+.136,8)
    if n>1:coll(X,Y,.172,.172)
   box(X,y,z-.047,.14,d+.119,.175,8)
  for j in range(6):
   t=y+(j/5-.5)*d
   box(x,t,z-.068,w+.181,.118,.129,8)
  count=round(w/.448)
  for j in range(count):
   u=x+door_shift11(j,w,count)
   box(u,y,z+.093,w/count+.013,d+.194,.112,m)
   box(u+w/count*.483,y,z+.161,.035,d+.196,.055,90 if m==116 else m)
  for s in (-1,1):
   u=x+s*w*.5
   box(u,y,z+.022,.086,d+.392,.213,116)
 finish('粉楼与塔楼 · 红白蓝压型钢棚和检修平台',535)
 traces=[(-61.642,-469.21),(-61.621,-439.344),(-61.924,-408.161),(-60.624,-394.662)]
 for u,t in traces:
  z=oldlotz11(u,t)
  segment((u,t,z-.1),(u,t,z+9.933),.106,71,9)
  coll(u,t,.227,.227)
  for h in [8.81,9.588]:
   box(u,t,z+h,2.714,.138,.112,8)
   for j in [-1,0,1]:segment((u+j*1.067,t,z+h+.021),(u+j*1.067,t,z+h+.277),.064,11,6)
  for j in range(4):
   box(u,t,z+.42+j*.264,.202,.219,.111,5)
 for (u,t),(X,Y)in zip(traces,traces[1:]):
  for i in range(6):
   dx=(i%3-1)*1.067;h=9.046+i//3*.778
   line([(u+dx+(X-u)*a,t+(Y-t)*a,(1-a)*oldlotz11(u,t)+a*oldlotz11(X,Y)+h-4.*a*(1.-a)*(.721+.081*i))for a in (0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1.)],.012,9,4)
 finish('后巷 · 水泥杆、瓷瓶和六根架空线',251)
northcaps11()
