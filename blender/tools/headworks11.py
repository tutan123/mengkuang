"""Foot of the machinery. Recessed slab and painted steel gate based on 220959 t46.
The timber sun shelters are interpreted from t48, stored in the alternate layer."""
start('44a · 公园｜斜架下端','220959 第 46 秒，221006 第 41 和 44 秒。双球灯、底端网栏与方形交叉钢梁按画面推演。')
def railfoot11():
 z=plaza11+.019
 def fence(a,b,n):
  x,y=a;u,t=b
  for j in range(n+1):
   if a[0]==b[0]and j==0:continue
   X=x+(u-x)*j/n;Y=y+(t-y)*j/n
   box(X,Y,z+.515,.112,.112,1.047,163)
   box(X,Y,z+1.058,.136,.136,.037,58)
   box(X,Y,z+.019,.163,.163,.059,8)
  for f in [.591,.934]:skirt11(x,y,u,t,z+f,.06,.074,163)
 fence((-4.33,37.71),(4.33,37.71),5)
 barrier11(0,37.71,8.7,.11)
 for j in [-1,1]:
  x=j*4.33
  fence((x,37.71),(x,46.95),5)
  barrier11(x,42.33,.116,9.31)
  for k in range(4):
   a=38.44+.447*k
   box(j*3.87,a,z+.076+.092*k,.715,.46,.152+.184*k,1)
 box(0,42.308,z+.176,7.17,5.97,.352,86)
 for x in [-3.49,0,3.49]:box(x,42.308,z+.414,.166,5.965,.147,84)
 for y in [39.393,45.211]:box(0,y,z+.423,7.121,.172,.168,84)
 for s in (-1,1):
  for t in (-1,1):
   skirt11(0,42.308+2.842*t,s*3.4,42.308-2.842*t,z+.454,.175,.123,85)
 for i in range(6):box(0,39.228-.268*i,z+.257-.051*i,7.176,.264,.061,84)
 def net(a,b,rise):
  x,y=a;u,v=b
  d=math.hypot(u-x,v-y);h=1.473
  def pt(t,H):return (x+(u-x)*t,y+(v-y)*t,z+.425+rise*t+H)
  n=math.ceil(d/.114)
  for i in range(1,n):
   t=i/n;segment(pt(t,.046),pt(t,h),.009,79,4)
  for j in range(5):segment(pt(0,h*j/4),pt(1,h*j/4),.019 if 0<j<4 else .036,79,5)
  for j in [0,1]:
   segment(pt(j,-.021),pt(j,h+.035),.048,79,6)
 net((-3.581,44.6),(3.581,44.6),0)
 for side in [-1,1]:
  for j in range(3):
   x=side*3.58
   y=44.6+1.848*j
   d=(79.5-55.7)/(74.41-45.29)
   # offset the post heights for the receding ramp
   z0=z;z+=j*1.848*d;net((x,y),(x,y+1.848),1.848*d);z=z0
 box(0,44.541,z+1.277,1.224,.06,.502,20)
 box(0,44.493,z+1.277,1.135,.039,.437,143)
 lettering('禁止攀爬',*park_point(0,44.46,z+1.263),.861,.221,9,pa11+pi,.009,94)
 make11('斜架 · 实木隔栏、钢轨底板、菱形支撑和安全隔离网',384)
railfoot11()
def blooms11(x,y):
 z=plaza11+.026
 box(x,y,z+.108,1.839,2.995,.238,3)
 box(x,y,z+.234,1.768,2.927,.053,67)
 for i in range(54):
  u=x+U(-.774,.774);b=y+U(-1.345,1.345)
  h=z+U(.42,.712)
  segment((u,b,z+.25),(u,b,h),.009,166,4)
  for k in range(7):
   a=k*2.398+.33*i;c=.103*cos(a);d=.103*sin(a);t=h-.04-.025*k
   face([(u,b,t),(u+c*.51-d*.19,b+d*.51+c*.19,t+.047),(u+c,b+d,t+.062),(u+c*.51+d*.19,b+d*.51-c*.19,t+.047)],160 if k%2 else 166)
  if i%8==2:continue
  colour=165 if i%7==0 else 164 if i%4 else 36
  capsule(u,b,h,.103,.104,.06,colour,3,7,.81)
  capsule(u,b,h+.022,.073,.076,.045,159 if i%2==0 else colour,3,6,.87)
 barrier11(x,y,1.839,2.994)
def sorting11():
 for s in [-1,1]:
  x=s*6.411;y=34.179;z=plaza11+.023
  box(x,y,z+.422,.652,.559,.867,140)
  box(x,y,z+.909,.696,.617,.109,38)
  box(x,y-.313,z+.729,.497,.047,.154,9)
  box(x,y-.293,z+.42,.331,.017,.28,141)
  for i in range(3):
   a=i*tau/3
   segment((x+.094*cos(a),y-.313,z+.426+.084*sin(a)),(x+.094*cos(a+2.1),y-.313,z+.426+.084*sin(a+2.1)),.015,140,4)
  barrier11(x,y,.657,.58)
  blooms11(s*6.41,37.)
 make11('广场 · 石边花床、橙菊和回收桶',116)
sorting11()
start('43a · 广场新貌｜遮阳长廊','220959 第 48 秒。画面可辨棕色方柱、灰色棚底、座椅与相邻灯座，暂按靠近其中一排灯布置。航拍复原层不叠加。')
def canopy11():
 z=plaza11
 x=16.972
 prior=len(solids)
 for i in range(12):
  y=-30.1+4.25*i
  for s in [-1,1]:
   u=x+1.579*s
   for v0 in ([y,y+4.25]if i==11 else [y]):
    box(u,v0,z+1.604,.199,.184,3.226,163)
    box(u,v0,z+.074,.265,.257,.146,9)
    box(u,v0,z+3.061,.242,.219,.093,58)
    barrier11(u,v0,.248,.243)
   box(x+1.918*s,y+2.125,z+3.347,.114,4.252,.474,58)
   box(x+1.918*s,y+2.125,z+3.596,.16,4.254,.046,163)
  box(x,y+2.125,z+3.309,3.806,4.243,.264,127)
  for n in range(11):box(x,y+.38636*n,z+3.145,3.788,.05,.07,134)
  if i%2:bench11(x-.943,y+2.199,z,pi/2)
  if i%3:box(x,y+1.793,z+3.114,.243,1.137,.04,88)
  box(x,y+2.125,z+3.473,3.779,4.217,.041,72)
 epochs11[0]['solids'].extend(solids[prior:]);del solids[prior:]
 make11('广场新貌 · 休息廊与木椅｜位置推演',380)
canopy11()
