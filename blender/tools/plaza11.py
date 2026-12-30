"""Roadside portraits from 220959, 00:16–00:24. No raster reference is used."""
def stop_board11():
 start('43b · 锰矿（鹤岭镇）｜2 路终点站','公开站点坐标 + 220959 第 22 至 24 秒。车次和标价记录拍摄时的版面，行经各站小字不足以逐站辨读。')
 loc=(-124.45,-490.0,zroad(-124.45,-490));az=pi+.027
 def panel(x,h,w,d,c,y=.0,dep=.009):box(x,y,h,w,dep,d,c)
 def mark(s,x,h,w,d,c,y=.019,f=39):
  line_sign(s,x,y,h,w,d,c,loc,az,.0024,f)
 def circle(x,h,rx,rz,c,y=.020,n=18):
  face([(x+rx*cos(tau*i/n),y,h+rz*sin(tau*i/n))for i in range(n)],c)
 # Oval bent stainless tube with crimped corners, welded feet and inset panels.
 for i in [-1,1]:
  x=i*.544
  line([(x,0,-.135),(x,0,1.976)]+[(i*(.469+.075*cos(j*pi/12)),0,1.976+.075*sin(j*pi/12))for j in range(1,7)]+[(i*.29,0,2.051)],.033,148,16)
  segment((x,0,-.101),(x,0,.126),.041,6,16)
  segment((x,0,.002),(x,0,.018),.086,7,16)
  for j in [-1,1]:
   for s in [-1,1]:segment((x+j*.044,s*.039,.017),(x+j*.044,s*.039,.029),.0086,8,6)
  for j in [.49,.824,1.158,1.492,1.826,2.002]:
   segment((x,.026,j),(x,.039,j),.0067,6,8)
 panel(0,2.051,.715,.296,6,.0,.079);panel(0,2.051,.681,.247,139,.042,.009)
 for i in [-1,1]:
  panel(i*.343,2.051,.031,.301,148,.042,.018)
  panel(0,2.051+i*.134,.656,.024,7,.042,.018)
  for j in [-1,1]:circle(i*.34,2.051+j*.106,.0038,.0038,62,.053,9)
 mark('锰　矿',0,2.097,.465,.087,141,.049,90)
 mark('（ 鹤 岭 镇 ）',0,1.991,.466,.053,141,.049,72)
 for j in range(4):panel(0,.657+.334*j,1.068,.334,[142,141,140,141][j],-.012,.034)
 for j in range(5):
  panel(0,.49+j*.334,1.039,.024,7,.008,.043)
  panel(0,.482+j*.334,1.035,.003,62,.03,.003)
 for i in [-1,1]:panel(i*.516,1.158,.019,1.323,148,.012,.029)
 finish('不锈钢管 · 压边、螺帽与四层展板',165,loc,az,1)
 # Upper panel. Screen-printed queue and pictogram.
 panel(-.388,1.66,.236,.305,139,.009,.004)
 panel(.137,1.518,.746,.021,60,.008,.005)
 panel(.476,1.66,.049,.21,9,.01,.004);panel(.476,1.686,.041,.14,17,.013,.003)
 panel(.285,1.613,.006,.184,8,.01,.004);panel(.285,1.707,.084,.042,46,.01,.004)
 for a in range(3):panel(.285,1.694+.012*a,.07,.005,141,.016,.003)
 circle(-.388,1.74,.051,.051,17,.016)
 for i in [-1,1]:
  for j in range(3):
   u=-.388+i*(.006+j*.011);y=.021;h=1.727+j*.012
   line([(u,y,1.703),(u,y,h),(u+i*.007,y,h+.009),(u+i*.024,y,h+.009)],.0022,141,4)
 mark('请守秩序',-.388,1.633,.184,.042,141);mark('文明乘车',-.388,1.559,.18,.044,141)
 mark('文明乘车  从我开始！',-.07,1.761,.349,.038,17)
 for j in range(9):
  x=.226-.038*j;y=.016;h=.122+sin(1.5*j+.1)*.018
  circle(x,1.532+h,.011,.014,145,y);panel(x,1.532+.633*h,.024,h*.55,145,y,.004)
  for i in [-1,1]:
   line([(x+i*.005,y,1.539+.39*h),(x+i*.009,y,1.524),(x+i*.009+.008,y,1.524)],.0052,145,5)
   line([(x+i*.009,y,1.53+.78*h),(x+i*.017,y,1.526+.41*h)],.0041,145,5)
 # Second panel depicts the priority seating notice.
 panel(.366,1.324,.287,.305,141,.009,.003)
 for j in range(2):
  x=.312+.116*j
  circle(x,1.417,.029,.034,27,.014);circle(x,1.438,.028,.017,[9,54][j],.017)
  line([(x,.021,1.38),(x,.021,1.285),(x-.057,.021,1.272)],.029,[60,57][j],7)
  line([(x,.022,1.361),(x-.071,.022,1.31)],.009,27,6)
 panel(-.05,1.203,.907,.061,145,.016,.004)
 for h,s in [(1.409,'文明让座我快乐'),(1.307,'爱心传递你我他')]:
  mark(s,-.129,h,.563,.07,19,.017);mark(s,-.129,h,.55,.062,20,.021)
 mark('请为老、弱、病、残、孕及抱婴儿者让座！',-.068,1.204,.737,.037,141,.023)
 finish('文明乘车 · 印刷图标与等候剪影',38,loc,az)
 # Route 2. Reproduce legible text only. Use a separate unlabelled line for the illegible stops.
 panel(0,1.082,1.022,.123,140,.008,.006)
 panel(.283,1.082,.003,.115,141,.013,.003)
 panel(-.38,1.103,.251,.073,141,.013,.003)
 for row in [('2 路',.405,1.096,.146,.069,141),('无人售票车',.403,1.039,.154,.025,143),
             ('锰矿  开往  河西公交总站',.088,1.105,.344,.032,143),
             ('首班车  6:00    末班车  21:30',.089,1.05,.344,.019,141),
             ('下站',-.19,1.101,.062,.03,141),('鹤岭大厦',-.382,1.103,.203,.05,139),('票价 2元/人·次',-.371,1.041,.21,.021,143)]:
  mark(*row)
 panel(-.189,1.069,.085,.004,143,.017,.003)
 face([(-.243,.019,1.069),(-.224,.019,1.076),(-.224,.019,1.062)],143)
 for e in [-1,1]:panel(e*.388,.852,.217,.004,139,.016,.003)
 mark('湘潭交通运输集团有限公司',.004,.856,.398,.021,139,.02,18)
 for i in range(24):
  x=.456-i*.0394
  circle(x,.983,.0053,.0053,143 if i<2 else 60,.018,10)
  if i:panel(x+.0197,.983,.036,.0027,17,.015,.002)
  if i in [0,1,23]:
   s=['锰矿','鹤岭大厦','河西公交总站'][min(i,2)]
   for k,ch in enumerate(s):mark(ch,x,.959-k*.016,.014,.014,9,.02,18)
  else:
   for j in range(1+i%4):panel(x,.946-j*.018,.012,.004,62,.015,.002)
 # Sunflower field on the bottom card.
 for j in range(3):
  x=-.416+.05*j;z=.714+sin(j*3.14+.697)*.048-.028*j
  for i in range(13):
   a=i*tau/13
   circle(x+.034*cos(a),z+.038*sin(a),.011,.014,37,.018,8)
  circle(x,z,.027,.027,58,.022)
  segment((x,.011,.498),(x,.011,z),.0034,33,6)
  circle(x-.017,.566,.022,.009,33,.018,8)
 for i in range(8):circle(.417-.096*i,.78-i%3*.117,.052,.009,57,.011,12)
 for x,h,s in [(.145,.719,'公德在我心'),(.011,.585,'文明伴我行')]:
  mark(s,x,h,.528,.084,19,.015);mark(s,x,h,.514,.077,143,.019)
 finish('2 路公交 · 线路板和向日葵',34,loc,az)
 coll(*loc[:2],1.143,.134,az)
stop_board11()
def monument11():
 start('43a · 鹤岭广场｜拼缝与压顶','220959 第 16 至 18 秒。保留原题字和石碑位置，补分缝、侧边和周边植被。')
 x0=-88.7146;y0=-499.4272;z0=6.6486
 for j in range(6):
  x=x0-2.325+.775*j
  if j:
   segment((x,y0+.001,z0),(x,y0-.3412,z0+1.18),.0034,137,6)
   segment((x,y0-.3412,z0+1.18),(x,y0-.782,z0+1.18),.0034,137,6)
   segment((x,y0-.005,z0),(x,y0-.005,z0-.419),.0034,137,6)
  # A thin chamfer along the honed leading edge.
  segment((x,y0-.338,z0+1.172),(x+.771,y0-.338,z0+1.172),.0041,64,7)
 for e in [-1,1]:
  for i in range(3):
   x=x0+e*(3.16+.81*i)
   box(x,-499.613,6.784,.184,.184,.031,82)
   box(x,-499.613,6.723,.183,.183,.023,70)
 finish('条石勾缝 · 石柱蘑菇顶',44)
 # Flower clusters retain the positions of the flower geometry in Blender 08.
 start('43h · 文化宫（位置推演）｜花坛复原','保留 Blender 第八场的花序分组，按原植株冠缘恢复浅粉花、雄蕊和萼片。')
 old=read_epoch('v5/map/fusion.js')
 c=arr_epoch(old['v']);rnd=random.Random(1811)
 centers=c[(c[:,3]>=54)&(c[:,3]<=56),:3].reshape(-1,30,3).mean(axis=1)
 for x,y,z in centers:
  a=rnd.uniform(0,tau);U=Vector((cos(a),sin(a),0));W=Vector((-sin(a),cos(a),0))
  Up=Vector((0,0,1));normal=(U*.66+Up*.79).normalized();B=normal.cross(W)
  r=rnd.uniform(.023,.047)
  base=Vector((x,y,z+.065));K=rnd.choice([156,156,157,158])
  for b in range(6):
   a=b*pi/3;d=W*cos(a)+B*sin(a);e=W*sin(a)-B*cos(a)
   q=base+.8*r*d
   face([base,q+r*.484*e+.27*r*normal,base+d*r*1.14+normal*.466*r,q-e*r*.484+normal*.28*r],K)
  face([base+.23*r*normal+r*.31*(W*cos(tau*j/6)+B*sin(tau*j/6))for j in range(6)],159)
  face([base,base+W*.082+U*.038-Up*.031,base+W*.105-Up*.095,base+W*.041-U*.025-Up*.048],160)
 finish('粉花 · 六瓣、花心、低叶',58)
monument11()
