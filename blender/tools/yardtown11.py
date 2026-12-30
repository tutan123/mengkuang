"""Pedestrian link is a reconstruction into the nearest real service street.
The 2-storey white store and back wall are silhouetted beyond the track on 221006/54 and 56.
"""
start('46m · 老站东街与西院便道',legend+' 白墙仓房、红屋面、路旁院墙参照 221006 第 54、56 秒。西院进站路取自楼间可走净距，走向与坡道为通行推演。')
def service_path():
 # Lay the walk over the DEM. Avoid smoothing the original neighbouring building footprints.
 ey=[17,33,43,83,100,109,120,130,138,144,148,151.25]
 ex=[74.4,72,74,74,74,74.22,74.67,74.21,73.6,73,72.75,72.56]
 def center(v):return float(np.interp(v,ey,ex))
 def width(v):return float(np.interp(v,[17,42,104,122,136,141,149],[1.79,1.875,1.92,1.47,1.46,1.46,1.87]))
 def datum(x,y):return ground(*gp(x,y)[:2])-O[2]
 def height(v):
  x=center(v)
  base=float(np.interp(v,[17,43,52,57,63,76,94,99,103,108,113,117,120,140,152],[.047,.047,-.07,-.225,-.586,-1.962,-3.877,-4.401,-4.679,-4.791,-4.79,-4.765,-4.705,-3.932,-2.774]))
  return max(base,max([datum(x+w,v)for w in (-width(v),0,width(v))])+.061) if v<146 else max(base,zroad(*gp(x,v)[:2])-O[2]+.021)
 def point(v,t,z=0):
  return(center(v)+width(v)*t,v,height(v)+z-.029*abs(t))
 def rim(v,e):
  x,y,z=point(v,e)
  return x+e*(.27+min(1.924,max(0,z-datum(x,y))*1.39)),y
 def guard(v,e):
  x,y,z=point(v,e);return(x+e*.147,y,z-.007)
 edge=[float(v)for v in np.linspace(17,148.2,166)]
 for i,(a,b)in enumerate(zip(edge,edge[1:])):
  for e in (-1,1):
   A0=point(a,0);B0=point(b,0);A1=point(a,e);B1=point(b,e)
   plane([A0,A1,B1,B0],105 if a<45 or a>132 else 71)
   u,v=rim(a,e);x,y=rim(b,e)
   q=(u,v,datum(u,v)-.042);p=(x,y,datum(x,y)-.042)
   plane([A1,q,p,B1],67 if a<64 or a>103 else 137)
   if 58<a<104:
    t=Vector(guard(a,e));w=Vector(guard(b,e))
    for z,h,k in [(.003,.19,3),(.462,.058,71),(.837,.134,7)]:
     polybeam(t+Vector((0,0,z)),w+Vector((0,0,z)),.126,h,k)
    if not i%3:
     box(t.x,t.y,t.z+.357,.154,.132,.934,71)
     box(t.x-e*.087,t.y,t.z+.727,.038,.118,.182,79)
   if i%5==1:
    polybeam(Vector(A1)+Vector((0,0,.009)),Vector(A0)+Vector((0,0,.009)),.022,.009,72)
 # Splayed top and matching bottom kerb. Do not block access to houses at the junction.
 for e in [-1,1]:
  for a,b in [(59.1,103.7)]:
   v=(a+b)/2;wall(center(v)+e*(width(v)+.127),v,.204,b-a)
  for j in range(13):
   v=noise(57.2,101.46);x=center(v)+noise(4.493,6.56)*e;green(x,v,noise(.514,1.429))
 for v,e in [(44,1),(61,-1),(99,1),(116,-1)]:
  x=center(v)+e*(width(v)+1.2);z=datum(x,v)-.04
  segment((x,v,z),(x,v,z+5.626),.068,71,10)
  line([(x,v,z+5.456),(x-e*.356,v,z+5.646),(x-e*1.227,v,z+5.702)],.035,6)
  box(x-e*1.22,v,z+5.648,.742,.329,.177,8);box(x-e*1.22,v,z+5.537,.542,.279,.058,88)
  wall(x,v,.182,.181);lamp(x-e*1.22,v,z+5.19,9.2)
 station11['access']=[gp(center(y),y)[:2]for y in ey]
 end('西侧进站路 · 填坡、步道与栏杆',352)
 # Connections onto the plane of the check rails; keep clear of the old switches.
 for x in (-111,-59.4,72.86):
  for y0,y1 in [(-8.17,-5.18),(-21.073,-19.51),(-32.826,-31.446),(-26.269,-24.291)]:
   for e in [-1,1]:
    plane([(x+e*2,y0,.316),(x+e*3.53,y0,.059),(x+e*3.53,y1,.059),(x+e*2,y1,.316)],2)
  for y in [-37.17,-24.99,-12.388,2.11]:
   for e in [-1,1]:
    box(x+1.862*e,y,.32,.081,1.137,.013,143)
  for a in range(25):
   y=-36.561+a*1.519
   box(x,y,.323,3.986,.016,.014,3)
  for y in [-35.72,-5.99]:
   for e in [-1,1]:
    if y>-6 and x==72.86 and e<0:continue
    u=x+2.719*e
    for j in range(6):segment((u,y,.157*j),(u,y,.157*(j+1)),.087,79 if j%2 else 9,8)
    wall(u,y,.183,.183)
 # Worn concrete ground and freight lane.
 for j in range(66):
  x=-119+j*3.96
  box(x,-41.6,.087,.017,7.83,.015,71)
  if j%17!=0:box(x,-45.242,.091,3.911,.08,.014,127)
  if j%4==1:
   box(x+.41,-38.47,.091,.927,.471,.014,8)
   for g in range(15):box(x-.019+.061*g,-38.47,.108,.017,.421,.016,71)
  if j%3==1:box(x,-41.937,.093,1.44,.109,.018,127)
 for x in [-84,-29.11,26.65,84.27,105]:
  # Old floodlight post with tie bars and brackets.
  y=-37.05
  segment((x,y,-.066),(x,y,7.334),.138,71,11);wall(x,y,.28,.28)
  line([(x,y,6.911),(x,y-.72,7.52),(x,y-2.251,7.64)],.042,6,7)
  box(x,y-2.231,7.63,.414,1.017,.197,8)
  box(x,y-2.339,7.483,.364,.831,.081,88);lamp(x,y-2.251,7.017,16.2)
 for a,b in [(-84,-29.11),(-29.11,26.65),(26.65,84.27),(84.27,105)]:
  for d in [-.22,.167]:
   line([(a+(b-a)*t,-37.061+d,6.7+d*.41-.86*4*t*(1-t))for t in np.linspace(0,1,19)],.017,8,5)
 end('旧道口 · 砼板缓坡、立柱与路灯',253)
service_path()
def east_store11():
 # Two additional views. The 54s camera gives y=-46…-49 at ground level.
 # 56s gives x=37…65 for seven bays and a lower reinforced annex.
 x=50.044;y=-47.411;w=31.936;d=9.432;m=y-d*.5;h=6.618;r=1.943
 note('白墙双门仓房',x,m,w,d,h+r)
 box(x,m,h*.5-.058,w,d,h+.116,106)
 for e in [-1,1]:
  t=x+e*w*.5
  face([(t+e*.073,y+.021,h-.117),(t+e*.073,y-d,h-.117),(t+e*.073,m,h+r)],199)
  for v in [y,y-d]:box(t,v,h*.5,.184,.226,h+.027,71)
  # Eaves, fascia, tar-stained clay tile roof and ridge end flashing.
  a=m+e*(d*.5+.592)
  polybeam((x,m,h+r+.117),(x,a,h+.057),w+.974,.178,122)
  box(x,a,h+.023,w+.988,.13,.292,181)
  for j in range(161):
   u=x-w*.5-.382+j*(w+.764)/160
   segment((u,m,h+r+.21),(u,a,h+.188),.053,122 if j%11 else 49,5)
  for a1 in [m-d*.242,m+d*.242]:
   box(t+e*.074,a1,h*.723,.13,1.586,1.457,78)
   for k in range(5):box(t+e*.15,a1+(k-2)*.308,h*.723,.066,.031,1.471,191)
   box(t+e*.15,a1,h*.723,.081,1.581,.052,191)
  for j in range(8):
   u=x-w*.5+j*w/7;v=m+e*d*.5
   box(u,v,h*.5,.151,.203,h+.09,128)
   if j%2==0:
    line([(u,v+e*.204,h+.026),(u,v+e*.174,.66),(u,v+e*.354,.29)],.071,71,8)
   if j>6:continue
   u+=w/14
   window(u,v+e*.2,5.44,1.262,1.739,2,3,e,False,True)
   if j in [2,5]:
    box(u,v+e*.091,1.785,3.488,.182,3.574,191)
    for i in range(25):box(u+(i-12)*.131,v+e*.197,1.736,.022,.052,3.321,58)
    for s in (-1,1):
     box(u+s*1.631,v+e*.228,1.771,.11,.092,3.533,8)
     box(u+s*.125,v+e*.266,1.428,.038,.076,.414,6)
    box(u,v+e*.279,3.639,3.879,.589,.126,71)
   else:
    box(u,v+e*.048,.456,w/7-.042,.096,.952,199)
    if j%2:window(u,v+e*.2,2.384,1.887,1.065,4,2,e,True,True)
    if j==6:
     box(u,v+e*.109,.91,1.024,.146,1.893,191)
     box(u,v+e*.192,1.022,.761,.08,1.759,115)
 segment((x-w*.5-.584,m,h+r+.224),(x+w*.5+.583,m,h+r+.224),.116,49,10)
 note('仓房南端配房',28.03,-52.334,11.651,8.593,6.247)
 box(28.03,-52.334,3.039,11.651,8.593,6.352,127)
 box(28.03,-52.317,6.249,12.134,8.992,.122,3)
 for j in range(4):
  q=22.68+j*3.006
  polybeam((q,-47.63,3.642),(q,-45.797,.047),.359,.31,71)
  wall(q,-46.789,.36,1.97)
  box(q,-47.971,2.163,.292,.336,4.441,71)
 for t in (22.17,33.57):
  for v in (-51.63,-54.88):box(t,v,4.537,.216,1.632,1.371,78)
 # Rear lean-to, black accordion gate, machined wheels, and small entrance building.
 bed(65.9,-67.1,81.6,-45.22,.072,2,4)
 for t in [66.931,80.193]:
  box(t,-47.622,1.473,.648,.739,3.047,183);box(t,-47.622,3.028,.811,.89,.189,71)
  box(t,-47.212,1.694,.52,.112,.869,135)
  wall(t,-47.622,.675,.749)
 for u in [67.431,77.644]:
  wall(u+1,-47.67,2.21,.597)
  for j in range(11):
   t=u+.182*j
   for s in [-1,1]:
    segment((t-.174*s,-47.74+s*.013,.217),(t+.174*s,-47.74+s*.013,1.655),.034,8,5)
   if j%2==0:
    segment((t,-47.824,.21),(t,-47.488,.21),.141,8,8)
 for t,y0,w0,d0,h0,r0,k0 in [(86.132,-51.63,11.272,8.16,4.875,2.344,133),(102.42,-53.62,20.423,8.804,3.881,1.681,122),(-9.631,-52.317,14.753,9.421,6.454,1.523,49)]:
  note('红檐门房' if k0==133 else '路旁配房',t,y0,w0,d0,h0+r0)
  box(t,y0,h0*.5-.033,w0,d0,h0+.125,181 if k0==133 else 199)
  for e in [-1,1]:
   u=t+e*w0*.5;v=y0+e*d0*.5
   face([(u+e*.013,y0-d0*.5,h0-.126),(u+e*.013,y0+d0*.5,h0-.126),(u+e*.013,y0,h0+r0)],181)
   polybeam((t,y0,h0+r0+.09),(t,v+e*.47,h0-.067),w0+1.394,.137,k0)
   box(t,v+e*.43,h0-.159,w0+1.297,.141,.227,85 if k0==133 else 48)
   for j in range(38):
    a=t+(.5-j/37)*(w0+.932)
    segment((a,y0,h0+r0+.173),(a,v+e*.518,h0+.016),.049,k0,5)
   for j in range(int(w0/3.379)):
    a=t+(.5-(j+.5)/int(w0/3.379))*w0
    if j==1 and e>0:
     box(a,v+.073,1.435,2.692,.226,2.822,48 if k0!=133 else 196)
     box(a,v+.217,1.433,.067,.157,2.781,9)
    else:window(a,v+e*.219,2.119,1.712,1.598,4,3,e,True,True)
    if h0>5.9:window(a,v+e*.212,5.019,1.933,1.674,4,3,e,False,True,True)
    if t<0 and e>0:
     polybeam((a,v,3.487),(a,v+1.83,3.032),w0/int(w0/3.379)+.011,.114,133)
     box(a-1.732,v+1.642,1.532,.059,.062,3.121,8)
 end('老站对街 · 双门七开间、南配房与红檐门房',497)
 # Warm grey courtyard panels, cobbled coping and repair patches.
 for a,b in [(111.7,148),(-96,-23.14)]:
  N=int((b-a)/4.51)
  for j in range(N):
   x=a+(j+.5)*(b-a)/N;y=-47.85
   box(x,y,1.14,(b-a)/N,.304,2.397,127 if j%6 else 181)
   box(x,y,2.348,(b-a)/N,.409,.118,71)
   box(x-(b-a)/N*.5,y,1.225,.386,.48,2.553,71)
   box(x,y,.231,(b-a)/N,.344,.484,182)
  wall((a+b)*.5,-47.85,b-a,.462)
 end('对街 · 旧院墙与水泥压顶',352)
east_store11()
start('46n · 货场边坡｜荒草、石垒与电缆',legend+' 西院外杂草、北侧荒草与照明高杆结构来自 220957 第 47 秒和 221006 第 54 秒。植物品种和数量为推演。')
def yard_growth11():
 def height(x,y):return ground(*gp(x,y)[:2])-O[2]
 def grass(x,y,h=1,b=1):
  z=height(x,y)
  inner=-120<x<140 and -54<y<46
  z=max(.0,z) if inner else z
  green(x,y,h,z)
  if b:beds.append([*gp(x,y)[:2],A+noise(-.46,.46),.16+h*.61,.13+h*.437,noise(.159,.368)])
 def row(x0,y0,x1,y1,spread,N,low=.09,high=.37,fade=False,shade=False):
  for i in range(N):
   t=noise(.0,1.);x=x0+(x1-x0)*t+noise(-spread,spread);y=y0+(y1-y0)*t+noise(-spread,spread)
   if 68.62<x<78.52 and y>9:continue
   h=noise(low,high)
   if fade:h*=.31+(.689*sin(4.169*t)**2)
   grass(x,y,h,shade)
 for params in [(-129,-62,16,-59,2.8,26,4.71,13.24),(19,-62,57,-62,1.49,8,5.59,11.5),
   (88,-65,139,-62,1.86,11,4.826,10.36),(-149,7,-53,63,3.,21,4.7,11.7),
   (112,24,154,36,2.59,9,3.3,8.7),(-32,52,59,43,1.861,10,5.91,12.3),
   (85,42,128,59,3.11,13,5.67,9.212),(-66,38,-27,34,3.26,8,5.22,10.454)]:
  row(*params)
 for a,b,c,d,e,n in [(-91,-47,-21,-46.79,.372,157),(108,-46.49,131,-46.57,.458,61),
  (-53,-45.88,-78,-45.911,.287,114),(-46,31,-21,34,4.1,100),(-127,-4,-72,3,5.2,147),
  (-72,1,-28,12,3.4,105),(-91,27,-49,35,11,134),(-124,46,-56,47,5,118),
  (-127,46,-126,-21,4.09,119),(143,41,144,-14,5.37,101),
  (-74,16,-52,16,4.11,94),(24,44,57,38,1.14,71),(2,50,59,44,1.9,102),
  (81,48,118,29,2.44,106),(83,23,145,20,3.157,137),
  (86,36,124,33,7.177,159),(79,52,81,103,1.563,91),(68,60,67,100,1.88,113),
  (40,-60,24,-60,1.462,54),(91,-60,117,-61,4,58)]:
  row(a,b,c,d,e,n,.21,1.68,True,True)
 for a,b,c,d,e,n in [(-22,46,0,43,1.19,65),(-21,49,48,38,.632,122),
   (11,45,63,38,.88,125),(-12,28,-9,33,.397,69),(12,29,19,26,.26,35),
   (-24,-6.9,-18,-6.911,.098,44),(-12,-6.864,11,-6.888,.078,68),
   (22,-6.387,53,-5.741,.39,176),(59.55,1.764,62.39,1.991,.24,61),
   (-17,11,-15,15,.585,37),(23,12,42,12.329,.334,66),
   (-11,19,-19,21,2.26,78),(26,12.716,32,13.6,.18,41),
   (41,13.44,54,13.657,.913,99),(20,26.97,24.89,28.82,.422,101),
   (18,27.693,23.75,30.72,1.431,80),(54,41,46,39,1.11,129),
   (76,9,83,4,.24,30),(75,58,76,93,.29,94),(72.216,64,71.59,114,.321,195)]:
  row(a,b,c,d,e,n,.117,.592,True)
 for lane in (0,2,3,4):
  for a,b in [(-113,-61),(-57,-30),(-29,1),(24,65),(76,124)]:
   for x in np.linspace(a,b,int(noise(8.4,18.7))):
    if abs(x+59.4)<2.992 or abs(x+111)<3.31:continue
    y=track(x,lane)+(-1 if lane%2 else 1)*noise(1.606,2.114)
    row(x,y,x+noise(.696,2.866),y+.087,.264,rnd.randint(3,11),.067,.326,True)
 # Rock footing and capped pilasters of a former loading dock on the west side.
 for x0,x1,y0 in [(-138,-71,9.434),(94,151,16.97)]:
  wall((x0+x1)/2,y0,x1-x0,.576)
  for i in range(3):
   x=x0
   while x<x1:
    w=noise(.349,1.311)
    box(x+w*.5,y0+noise(-.093,.091),.153+.307*i,w+.013,.459,noise(.277,.341),pick((44,71,3,137,72)),0,noise(-.11,.114))
    x+=w
  row(x0,y0-.766,x1,y0-.74,.417,161,.163,.893,True,True)
 end('边坡毛石垒、护脚',177)
 # Lattice yard floodlights, a photographed north-end marker.
 for a,b,h in [(111,-1.58,16.933),(-81,-35.216,14.523)]:
  wall(a,b,1.205,1.205)
  for ex,ey in [(-1,-1),(1,-1),(1,1),(-1,1)]:
   segment((a+ex*.49,b+ey*.49,.0),(a+ex*.364,b+ey*.364,h),.064,191,7)
   box(a+ex*.49,b+ey*.49,.312,.326,.326,.632,71)
   for j in range(14):
    z=h/14;w=.49-.126*j/14;t=w-.009
    p=(a+ex*w,b+ey*w,j*z)
    q=(a-ey*w,b+ex*w,j*z)
    segment(p,q,.035,8,5)
    segment(p,(a-ey*t,b+ex*t,j*z+z),.034,8,5)
  box(a,b,h,1.414,1.587,.127,8)
  for e in [-1,1]:
   box(a,b+.356*e,h+.272,.456,.493,.427,191)
   box(a-.219,b+.356*e,h+.206,.11,.378,.301,88)
  lamp(a,b,h-.614,21.52)
 for a,b in [(100.63,-35.85),(-79,-11.36),(-69,9.09),(128,13.7)]:
  segment((a,b,.0),(a,b,8.57),.103,71,9)
  wall(a,b,.264,.267)
  for j in range(2):
   box(a,b,7.482+j*.77,.101,2.222,.14,191)
   for e in [-1,1]:segment((a,b+e*.78,7.53+j*.77),(a,b+e*.78,7.83+j*.77),.082,127,7)
 end('装车线白炽泛光灯塔与混凝土杆',371)
 # Abandoned rails, short lengths of tube and timber cable reels.
 for x,y in [(79.6,15.13),(-30,18.43),(82.11,-5.45),(-47,9.17),(105,13.12)]:
  u=noise(.39,.77)
  wall(x,y,.877,u*2)
  for e in (-1,1):segment((x+.394*e,y,u),(x+.433*e,y,u),u,31,19)
  segment((x-.382,y,u),(x+.382,y,u),u*.747,191,19)
  for j in range(21):
   segment((x-.36+.034*j,y,u),(x-.341+.034*j,y,u),u*.762,8 if j%7 else 189,15)
  segment((x-.462,y,u),(x+.462,y,u),.106,8,8)
 for x,y,w in [(-62,-7,16),(-53,9.65,19.1),(99,-4.343,12),(95,11.54,13.4),(88,4.75,11.52),(110,11.5,14.54)]:
  wall(x,y,w,1.72)
  for j in range(10):
   for i in range(3 if j in (3,4,5)else 2):
    box(x+noise(-.469,.467),y-.877+.184*j,.134+.152*i,w,.134,.141,189,0,.001*j)
 end('卸下的钢轨与木制线盘',145)
yard_growth11()
