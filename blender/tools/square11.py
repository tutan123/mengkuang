"""Calibrated block study at the rural bank. Points in world metres. For the game
three coarse envelopes are broken down into separately colliding exterior masses.
The original building survey, source cells and identifiers remain available in plan.
"""
from math import ceil
squareMain='HL-C80E233C4';squareBank='HL-6BBFEF9D5';squareNorth='HL-99840B692'
start('42a · 老十字街｜双翼砖楼和内院','221006 第 8、10 秒正侧面，220957 第 64 秒屋脊。EAB-XT-167515 与 CMAB-576-340 均为 L 形。原 OSM 660707557 把院、楼和店面合并，保留于核对图。身份、窗数与局部高度推定。')
random.seed(22613)
def blockmass11(id,x1,x2,y1,y2,low,high,k=105,solid=True):
 ring=[[x1,y1],[x1,y2],[x2,y2],[x2,y1]]
 if solid:
  splits11.setdefault(id,[]).append(ring)
  coll((x1+x2)/2,(y1+y2)/2,x2-x1,y2-y1)
 box((x1+x2)/2,(y1+y2)/2,(low+high)/2,x2-x1,y2-y1,high-low,k)
 return ring
def oldcap11(u,r,y,t,z):
 box((u+r)/2,(y+t)/2,z+.141,r-u+.372,t-y+.379,.281,71)
 for x in [u,r]:
  box(x,(y+t)/2,z+.649,.331,t-y+.412,.81,42)
  box(x,(y+t)/2,z+1.091,.429,t-y+.482,.133,72)
 for v0 in [y,t]:
  box((u+r)*.5,v0,z+.642,r-u+.287,.307,.798,42)
  box((u+r)*.5,v0,z+1.062,r-u+.45,.48,.117,72)
 for i in range(1,round((r-u)/4)):
  x=u+i*4.
  box(x,(y+t)/2,z+.283,.09,t-y-.11,.048,3)
def oldbuilding11():
 # Intersections are explicit instead of one building-sized solid spanning the old courtyard.
 ba,bb=-106.85,-73.82
 yc,yd=-456.52,-444.89
 blockmass11(squareMain,ba,bb,yc,yd,5.1,22.43,42)
 blockmass11(squareMain,ba,-98.73,yd,-414.46,6.8,21.794,42)
 blockmass11(squareMain,-112.13,-68.37,-475.37,-467.94,5.836,13.313,97)
 blockmass11(squareMain,-60.11,-51.94,-465.74,-441.49,5.49,12.291,107)
 # The projecting central stair hall is visible in CMAB-576-340. The rear
 # return carrying the tanks is inferred from the camera fit, not the parcel.
 blockmass11(squareMain,-101.81,-79.43,-459.64,yc,5.91,22.43,120)
 blockmass11(squareMain,-80.17,bb,yd,-431.91,7.746,21.531,42)
 blockmass11(squareMain,-79.55,-73.87,-431.91,-413.064,8.171,14.622,120)
 box(-90.623,-452.283,23.415,22.373,14.679,2.025,120)
 for j in range(10):
  x=-101.889+(j+.5)*2.246
  box(x,-452.284,24.472,2.259,14.971,.191,105 if j in (0,5,7) else 103 if j%3 else 75)
  box(x+1.112,-452.284,24.582,.073,14.919,.047,71)
 for t in [-101.852,-79.412]:box(t,-452.28,24.534,.193,15.014,.353,71)
 for d in [-459.723,-444.864]:
  box(-90.647,d,24.519,22.711,.217,.397,71)
  box(-90.647,d,24.77,22.827,.311,.109,120)
 oldcap11(ba,bb,yc,yd,22.43)
 oldcap11(ba,-98.73,yd,-414.46,21.794)
 oldcap11(-80.17,bb,yd,-431.91,21.531)
 oldcap11(-79.55,-73.87,-431.91,-413.064,14.622)
 oldcap11(-112.13,-68.37,-475.37,-467.94,13.313)
 box(-56.012,-453.54,12.48,8.865,24.566,.384,125)
 finish('老十字街 · 砖楼侧翼、抬高厅顶与临街店屋',1726)
 # Surviving structure is asymmetrical. Deep rectangular outer frames in front of old steel sashes.
 def brickfront(loc,a,W,start,story,n,bays,major=False,material=42):
  pitch=W/bays
  for i in range(bays):
   x=door_shift11(i,W,bays)
   z=zroad(*coords11(x,.77,loc,a))
   box(x,.034,(start+n*story+z)/2-.278,pitch+.012,.123,n*story+start-z+.59,material if i%7 else 120)
   box(x,.108,z+.268,pitch+.005,.249,.962,71)
   for j in range(n):
    k=i+j*17;B=start+story*j
    if j==0 and (i==1 or i==bays-2) and (major or start<z+.64):
     roomW=min(pitch-.519,3.182);h=max(1.396,min(B+story-z-.436,3.633))
     box(x,.195,z+h*.5,roomW+.315,.282,h+.229,8)
     for s in (-1,1):
      box(x+s*roomW*.251,.343,z+h*.49,roomW*.489,.116,h*.958,48 if major else 135)
      box(x+s*roomW*.253,.421,z+h*.661,roomW*.392,.037,h*.449,78)
      for t in (-1,0,1):
       box(x+s*roomW*.253+t*.133*roomW,.457,z+h*.661,.035,.046,h*.464,7)
     box(x,1.153,z+h+.147,roomW+1.171,2.263,.234,72)
    else:
     width=min(pitch*.724,2.427 if major else 1.513)
     height=story*(.652 if major and j!=0 else .519)
     zh=B+story*.551
     if zh-height*.49<z+.289:continue
     trim=71 if major else 48
     cornice11(x,.101,zh,width+.39,.174,height+.426,71 if major else 43)
     window11(x,.214,zh,width,height,trim,k,1)
     box(x,.335,zh-height*.5-.117,width+.391,.424,.176,72)
     for side in [-1,1]:box(x+side*width*.226,.398,zh,.031,.051,height+.034,48)
     if i%4==0 and j<=1 and not major:
      guard11(x,.661,zh-height*.5-.118,width+.29,height+.263,.331,8,.189)
     if j>0 and (3*i+j)%6==0 and not major:engine11(x+width*.667,.354,zh-.787,0)
    if major:
     cornice11(x,.296,B+story-.165,pitch+.09,.562,.34,71)
     box(x,.642,B+story-.061,pitch+.031,.167,.087,44)
    elif (k%3!=1):
     cornice11(x,.157,B+story-.083,pitch+.005,.263,.125,120)
   pole=x-pitch*.5
   if major:
    box(pole,.352,start+n*story*.5,.49,.814,story*n+.471,71)
    box(pole,.761,start+n*story*.5,.303,.052,story*n-.123,72)
   if i%4==0:
    zt=start+story*n
    box(pole+.27,.316,(zt+z)*.5,.104,.088,zt-z+.116,8)
    for m in range(n):box(pole+.27,.325,start+m*story+1.014,.192,.163,.119,116)
  if major:box(W*.5,.355,start+n*story*.5,.53,.831,story*n+.613,71)
  cornice11(0,.267,start+n*story,W+.33,.714,.258,71)
  finish('老砖楼 · '+('正立面钢窗、门廊、饰线' if major else '侧面砖拱与分格侧窗'),425,loc,a)
 brickfront((-90.62,-459.64,0),pi,22.38,9.016,4.457,3,6,True)
 brickfront((-104.33,yc,0),pi,5.04,9.151,4.42,3,2)
 brickfront((-76.625,yc,0),pi,5.61,9.15,4.42,3,2)
 for u,az in [(-101.81,pi/2),(-79.43,-pi/2)]:
  brickfront((u,-458.08,0),az,3.12,9.156,4.421,3,1)
 brickfront((bb,-444.215,0),-pi*.5,24.61,9.61,3.984,3,8)
 brickfront((bb-.05,-422.487,0),-pi*.5,18.846,10.987,3.61,1,6)
 brickfront((-80.17,-438.4,0),pi*.5,12.98,9.66,3.961,3,4)
 brickfront((-79.55,-422.487,0),pi*.5,18.846,10.972,3.61,1,5)
 brickfront((-76.71,-413.064,0),0,5.68,11.401,3.2,1,2)
 brickfront((ba,-435.49,0),pi*.5,42.06,10.713,3.687,3,12)
 brickfront((-98.73,-429.675,0),-pi*.5,30.43,10.698,3.686,3,9)
 brickfront((-89.45,yd,0),0,18.56,9.134,4.419,3,5)
 brickfront((-102.79,-414.46,0),0,8.12,10.73,3.682,3,2)
 # Rain-stained fascia and deep, stepped concrete piers projecting in front of the hall.
 for side in [-101.646,-79.622]:
  box(side,-459.97,16.185,.615,.956,14.676,120)
  box(side,-460.43,16.193,.389,.311,14.646,71)
  box(side,-460.594,16.193,.078,.083,14.679,72)
 box(-90.644,-460.019,23.538,22.731,.833,1.717,105)
 for j in range(12):
  x=-100.812+j*1.851
  box(x,-460.455,23.518,1.758,.103,1.237,71 if j%4==0 else 104)
  if j in (1,9):box(x,-460.512,23.539,.543,.087,.438,62)
 finish('砖厅 · 山墙、矮墙和柱套',416)
 # Two cylindrical rust-red tanks, vents and parapet scuppers visible above the north return.
 for u,yt in [(-76.238,-437.719),(-76.126,-441.617)]:
  for x in [-.967,.964]:
   for y in [-.958,.96]:box(u+x,yt+y,22.964,.121,.121,2.721,8)
  segment((u,yt,24.164),(u,yt,25.883),1.438,32,28)
  for z in [24.174,25.039,25.834]:segment((u,yt,z),(u,yt,z+.075),1.467,8,28)
  segment((u,yt,25.892),(u,yt,26.031),1.441,76,28)
  segment((u,yt,26.03),(u,yt,26.23),.183,8,8)
  line([(u+1,yt+.93,25.05),(u+1.48,yt+1.47,25.05),(u+1.48,yt+1.47,22.766),(u+2.694,yt+1.47,22.766),(u+2.694,yt+1.47,10.41)],.044,8)
  for k in range(3):box(u+k-1,yt-1.813,22.179,.371,.449,1.142,72)
 for i in range(9):
  v0=-444.084+3.294*i
  box(-102.71,v0,22.231,7.349,.072,.058,8)
 box(-103.51,-418.465,23.06,4.704,5.341,2.313,42)
 box(-103.51,-418.465,24.26,5.255,5.622,.178,82)
 finish('老十字街 · 双圆形罐、楼梯房、屋顶排水管',405)
oldbuilding11()
refs[squareMain]=['221006-8','主街 · 红砖楼与院落','EAB-XT-167515 与 CMAB-576-340 为相近的 L 形，水罐下侧翼、院墙和后房按 221006 取景反推，原图层 OSM 660707557 合并店面与院子。漫游按影像推演拆分。GBA 与 CMAB 高度差异大，楼层及罐体按视频估计。']
start('42b · 果沙街口｜双塔与银行裙房','221006 第 8、10 秒，220957 第 64 秒和 220954 第 24 秒。保留 6BBF 与 9984 的地块，塔身退台、分段、商业面和楼层按可见立面推演，原始高度与轮廓在全镇核对模式保留。')
def tower_parts11(key,index,l,r,a,b,low,top,n,wing=0,mass=True):
 # The thinner north return is distinct from the inhabited, south-facing balcony stacks.
 w=b-a;T=r-l;xc=(l+r)/2;yc=(a+b)/2;story=(top-low)/n
 title=key+' · '+str(index)
 coat=[106,102,104,107][wing%4]
 slate=[65,110,82,71][wing%4]
 warm=[15,101,117,15][wing%4]
 if mass:blockmass11(key,l,r,a,b,min(ground(x,y)for x in (l,r)for y in (a,b))-2.61,top,coat)
 if mass:
  for x0 in [l,r]:box(x0,yc,top+.388,.239,w+.253,.873,coat)
  for q in (a,b):box(xc,q,top+.391,T+.151,.253,.832,coat)
  box(xc,yc,top+.038,T+.398,w+.399,.117,122)
  # Stair and lift heads with an open shadow gap under the crown, vent slats and roof tank.
  for s in (-1,1):
   u=xc-.38*s;v0=yc+s*w*.258
   box(u,v0,top+1.426,T*.531,7.732,2.778,coat)
   box(u,v0,top+2.832,T*.537+.423,8.417,.161,slate)
   box(u,v0,top+3.036,T*.552+.529,8.531,.216,106)
   for z in [top+.792,top+1.885]:
    for d in [-1,1]:box(u+T*.266*d,v0,z,.112,2.51,.658,9)
   for k0 in [-1,1]:
    for d in (-1,1):box(u+d*T*.247,v0+3.516*k0,top+3.592,.144,.151,1.36,slate)
    box(u,v0+3.516*k0,top+4.248,T*.597,.318,.237,slate)
   for i in range(4):box(u+(i-1.5)*T*.175,v0,top+4.316,.182,7.801,.263,coat)
  for h in [top-.237,top+.852]:
   box(xc,yc,h,T+.625,w+.69,.148,slate)
  finish(title+' · 主体退层、出屋面机房与屋檐',1846)
 # Wrap the main stack around an exposed stair shaft. Keep actual surveyed returns when
 # present. Vary balconies and inset panels by bay, without randomizing floor alignment.
 if mass:
  walls=[(w,pi/2,(l,yc,0)),(w,-pi/2,(r,yc,0)),(T,pi,(xc,a,0)),(T,0,(xc,b,0))]
 else:walls=list(ring_edges(ring11[key][0]))
 for face_index,(size,az,loc)in enumerate(walls):
  wide=size>24;sunny=cos(az-pi/2)>.72
  def component(d,h,z,u,v0,a,k):box(d,h,z,u,v0,a,k)
  if size<1.22:continue
  base=min(ground(*coords11(dx,.515,loc,az))for dx in [-.477*size,.0,.477*size])
  if not mass:cornice11(0,.111,(base+top)*.5-.66,size+.173,.281,top-base+1.324,coat)
  cornice11(0,.323,top-.039,size+.482,.737,.29,coat)
  cornice11(0,.372,top-.324,size+.276,.442,.203,slate)
  if not wide:
   # Side return shows a single dark full-height shaft, shallow glass slots and inset bedrooms.
   X=size*(.09 if face_index%2 else -.061)
   for i in (0,1):
    u=X+(-1 if i==0 else 1)*min(1.48,size*.126)
    cornice11(u,.176,(top+low)*.5,size*.137,.324,top-low,slate)
   cornice11(X,.264,(top+low)*.5,1.729,.378,top-low,65)
   for i in range(n):
    z=low+story*i
    window11(X,.515,z+.594*story,1.227,1.769,8,i,0)
    cornice11(X,.522,z+.143,1.838,.38,.233,warm)
    if size>10.4:
     q=size*(.415 if face_index%2 else -.415)
     window11(q,.336,z+.602*story,1.024,1.839,116,i,0)
     if i%3 and i<7:engine11(q,.306,z+.371,0)
   for d in [-1,1]:
    u=size*.429*d
    cornice11(u,.294,(top+low)*.5,.246,.427,top-low-.318,107)
   for i in range(0,n,4):cornice11(0,.181,low+i*story+.027,size+.299,.524,.142,108)
  else:
   cnt=max(5,round(size/(3.241 if sunny else 3.867)))
   bay=size/cnt
   for j in range(cnt):
    x=door_shift11(j,size,cnt)
    balcony=sunny and (j%6 in (0,1,4,5)) or (not sunny and j in [0,cnt-1])
    loggia=(j%6 in (2,3)) if sunny else j%5 in (1,3)
    deep=.616 if balcony else .312 if loggia else .221
    topwall=slate if loggia else warm if balcony else coat
    cornice11(x,.118,(top+low)*.5,bay+.012,.239,top-low,topwall)
    for i in range(n):
     z=low+i*story;detail=i<3
     if balcony:
      cornice11(x,.245,z+.561*story,bay-.08,.213,story-.184,9)
      window11(x,deep-.208,z+.532*story,bay*.821,story*.765,8,7*i+j,detail)
      cornice11(x,.761,z+.093,bay+.046,1.413,.204,coat if i%5==1 else 65)
      box(x,1.403,z+.235,bay+.021,.138,.238,slate)
      # Mixed glazed and open balconies as on the east street elevation.
      if (i*19+j*7+index)%8 in (0,5):
       window11(x,1.432,z+story*.628,bay-.208,story*.638,8,j+i,0)
       for s in [-1,1]:box(x+s*(bay*.5-.073),.928,z+story*.57,.073,1.17,story*.769,111)
      else:
       box(x,1.395,z+.713,bay-.089,.046,.738,78 if i%3 else 112)
       box(x,1.423,z+1.14,bay,.071,.097,8)
       for t in range(3):box(x+bay*(t-1)*.45,1.418,z+.728,.047,.072,.91,8)
       if detail and (i+j+index)%7==0:washing11(x,1.385,z+2.286,bay*.83)
      if i%3==2 and j%2 and i<6:
       box(x+.82,1.173,z+.59,.409,.379,.597,15)
       plant11(*coords11(x+.82,1.195,loc,az),U(.43,.72),z+.874)
     else:
      ww=bay*(.741 if loggia else .548)
      zh=z+story*.564
      if loggia:
       cornice11(x,.358,z+story*.521,ww+.289,.736,story*.767,110 if sunny else 106)
       window11(x,.742,zh,ww,story*.562,8,i+j,detail)
       cornice11(x,.666,zh-story*.305,ww+.371,.61,.096,105)
      else:
       window11(x,.358,zh,ww,story*.517,116,3*i+j,detail)
       if i%3!=0:engine11(x-.265,.372,z+.392,detail and j%3==0)
      cornice11(x,.194,z+.091,bay+.037,.429,.173,coat if i%4 else warm)
    if balcony:
     for s in [-1,1]:
      cornice11(x+s*bay*.478,.616,(top+low)*.5,.132,1.185,top-low,slate if j%2 else 108)
    if j%4==1:
     box(x-.458*bay,.493,(top+low)*.5,.086,.089,top-low,7)
     for i in range(n):box(x-.458*bay,.484,low+1.52+i*story,.171,.131,.04,8)
   if low-base>2.4:
    for j in range(max(1,int(size//4.8))):
     x=door_shift11(j,size,max(1,int(size//4.8)));q=zroad(*coords11(x,.51,loc,az));h=low-q-.237
     if h<2.12:continue
     if j%5==2:
      cornice11(x,.196,q+h*.417,2.817,.311,h*.87,9)
      for f0 in [-1,1]:
       box(x+f0*.635,.395,q+h*.432,1.237,.107,h*.769,77)
       box(x+f0*.133,.498,q+1.16,.039,.061,.717,61)
      box(x,1.04,q+h*.904,3.466,2.012,.264,110)
     else:window11(x,.321,q+h*.591,2.32,min(2.096,h*.711),8,j,0)
  if low-base>.284:cornice11(0,.242,low-.149,size+.12,.586,.279,slate)
  finish(title+' · '+['南向挑台','背立面设备','东侧竖窗','西侧竖窗'][face_index%4],493 if wide else 462,loc,az)
 if not mass:
  roof11(key,2)
  finish(title+' · 屋面机房与收口',705)
def bank11():
 # L-shaped street front. The high bar sits behind the low two-storey shop front,
 # on the long leg of the source's L. Set back the southern wall to clear way 652149968.
 k=squareBank
 tower_parts11(k,1,-189.216,-175.378,-454,-411.143,15.37,51.278,11,0)
 blockmass11(k,-189.238,-150.351,-465.489,-453.729,6.07,16.893,65)
 blockmass11(k,-162.281,-150.382,-453.729,-406.701,6.962,16.872,65)
 box(-169.78,-459.529,17.019,39.49,12.19,.381,82)
 box(-156.324,-430.215,16.956,12.19,47.622,.37,82)
 finish('商业街转角 · 银行低层与挑檐',1711)
 for name,loc,az,w in [('北面',(-150.351,-436.091,0),-pi*.5,58.78),('东面',(-169.797,-465.494,0),pi,38.77)]:
  labels=[('眼 镜',9),('商 贸',18),('茶 叶',56),('生 鲜',46),('小 吃',16),('米粉',76)]if az==pi else [('照 相',15),('面 馆',56),('湘 潭 农 村 商 业 银 行',63),('ATM',16),('蒸饺',74),('包 子',15),('家常菜',16),('面 包',46)]
  widths=[w*r for r in ([.13,.17,.15,.178,.154,.218]if az==pi else [.09,.11,.303,.07,.1,.086,.13,.111])]
  x=-w*.5
  for i,((label,m),ww)in enumerate(zip(labels,widths)):
   p=x+ww*.5;z=zroad(*coords11(p,1.,loc,az))
   bank=len(label)>8
   shopunit11(k,p,ww,z,4.123,label,m if not bank else 16,3 if bank else 2,loc,az,0,az==pi and i==0)
   n=round(ww/2.564)
   for t in range(n):
    X=p+door_shift11(t,ww,n)
    window11(X,.163,(13.48+16.58)*.5,ww/n-.214,2.35,9,i+t,0)
   x+=ww
  box(0,.739,13.169,w+.262,1.526,.27,65)
  box(0,.434,16.942,w+.306,1.521,.471,107)
  for t in range(9):box((t/8-.5)*w,.219,15.1,.193,.677,3.31,110)
  if name=='北面':
   box(-8.729,.627,16.145,19.32,.359,1.941,63)
   line_sign('湘潭农村商业银行',-8.729,.913,16.155,16.366,1.491,65,loc,az,.09,337)
  for i in range(6):
   x=door_shift11(i,w,6)
   box(x,-.76,17.516,.247,1.42,.759,116)
   box(x,.41,17.85,.571,.326,.233,8)
  finish('银行 '+name+' · 门市、楼带字与屋面泛光灯',337,loc,az)
 refs[k]=['221006-8','鹤岭商业美食街 · 银行裙房','用原 6BBF 长短边定位塔身和低层正街，向西商业延伸依视频推演，原标记高度 42.73 米。开间、其他门头、道路边退让和低层回折为推演。']
bank11()
def northern11():
 k=squareNorth
 # The two stepped silhouettes share the 106 m public envelope. Counts remain estimates.
 tower_parts11(k,2,-92.763,-70.82,-389.28,-340.341,17.483,58.28,13,1)
 tower_parts11(k,3,-88.441,-70.76,-323.28,-284.91,14.284,55.278,13,2)
 blockmass11(k,-94.12,-70.89,-389.52,-380.47,10.284,18.614,109)
 box(-82.505,-385.194,18.713,23.72,9.58,.37,9)
 finish('果沙社区楼组 · 基座',661)
 loc=(-82.505,-389.554,0)
 for j,(label,m)in enumerate([('便民服务',16),('便利店',18),('餐饮',74),('药房',46),('干洗',60)]):
  u=door_shift11(j,23.216,5);z=zroad(*coords11(u,.623,loc,pi))
  shopunit11(k,u,4.642,z,4.038,label,m,1,loc,pi,0,j==4)
  box(u,.22,18.059,4.668,.183,1.147,110)
  box(u,-3.14,19.154,1.311,1.152,.616,10)
  box(u,-3.14,19.472,1.021,1.06,.057,8)
 for j in range(7):
  u=11.728+j*.99
  box(u,1.711,17.991,.918,4.65,.127,125)
  if j%3==0:box(u,3.851,15.138,.133,.147,5.66,110)
 finish('果沙社区 · 东向底铺与轻钢棚',241,loc,pi)
 refs[k]=['220957-64','果沙街口 · 双塔','按原 9984 边界分成两组，塔楼进深、屋顶、13 层上部和基座为目测推演，保留资料中 GBA 34.46 米与 CMAB 18.47 米的差异，不认定门牌。']
 for key in ['HL-09CA27D06','HL-329BAF397']:
  o=survey11[key];H=o['loc'][2]+o['h'];n=9
  tower_parts11(key,1,0,1,0,1,H-3.056*n,H,n,3,False)
  refs[key]=['221006-10','果沙组团 · 住宅','依原屋顶标高和每条实有轮廓边建窗，深开间、外廊、窗色及阳台推演。']
northern11()
