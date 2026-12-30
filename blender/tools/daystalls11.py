"""Outdoor section in front of the wall, 221006 t=47–48. The fruit crates are
independent of the weather. No figure, cloud, wall or sign contains video pixels."""
def marketFrontQ():
 global courtyardMopeds11
 start('48f · 广场水果摊｜褐篷、紫帐与摊前橘子',refFruit)
 x,y,w,d,h,k=fruitQ['tan']
 a,b,u,r=fruitQ['lilac'];a-=.252
 coords=fruitQ['positions']
 x-=.041;u-=.092
 z=qAt(x,y)
 # A wide central awning with a short ridge. Two purple pop-ups are narrower.
 clothQ(x,y,z,w-.192,d,k,h,252,.018,fabric=252,cols=21,floorAt=qAt)
 for idx in [-1,1]:
  Y=b+idx*1.489
  clothQ(a-.146,Y,qAt(a,Y),u,u,2.172,r,251,.017,fabric=59,floorAt=qAt)
  qTable(a-.045,Y+.678,qAt(a,Y+.678),2.347,.763,.779,116,0,qAt)
  for j in range(4):
   qBin(a-.83+j*.506,Y+.659,qAt(a,Y+.678)+.793,.481,.605,[39,10,38,145][j],[36,36,37,35][j],.152,1,1,1)
  qDisplay(a+.224,Y-.173,1.633,3 if idx>0 else 8,1)
  for dx in [.53,-.637]:box(a+dx,Y+.584,qAt(a+dx,Y+.584)+.339,.678,.518,.543,145)
  finish('双联紫篷｜塑料筐和糖橘',133,smooth=1)
 # Table groups and a narrow side run. Front boxes face the intersection diagonally.
 base=qAt(x,y)
 qTable(x+.05,y-.971,base,3.34,.962,.776,10,.0,qAt)
 for j,K in enumerate([36,36,35,36,37,36]):
  qBin(x-1.33+.559*j,y-.983,base+.788,.546,.766,8,K,.153,1,1,1)
 for j in range(3):
  X=x-1.223+1.046*j
  box(X,y-.991,base+.31,.984,.723,.631,145)
  for f0 in [.143,.513]:box(X,y-1.032,base+f0,1.,.736,.021,146)
 qTable(x+1.328,y+.671,base,.791,2.186,.686,116,.0,qAt)
 for j in range(4):qBin(x+1.316,y-.074+.516*j,base+.692,.723,.504,10,36 if j!=2 else 35,.151,1,1,1)
 qDisplay(x+.538,y+.697,.32,6,1);qDisplay(x-.572,y-.187,-1.705,2,1)
 box(x+.191,y+.424,base+.237,.31,.333,.478,24)
 for t in [-1,1]:
  segment((x+.191,y+.424+t*.136,base+.248),(x+.191,y+.424+t*.136,base+.478),.04,16)
 for j in range(4):
  X=x+1.016-.682*j
  line([(X,y+.384,base+2.231),(X+.157,y+.257,base+1.92),(X+.19,y+.257,base+1.831)],.007,9,4)
  capsule(X+.147,y+.257,base+1.717,.162,.168,.236,[27,10,255,27][j],6,8,.714)
 finish('大篷｜折叠桌、悬挂袋和台下周转筐',161,smooth=1)
 for row in range(2):
  for j in range(9-row):
   x0=-121.483-.529*j-.173*row
   y0=-573.335-.28*sin(j*.782)-.203*j-.562*row
   c=10 if (j+row)%4==0 else 9
   bins=1+int((row==1 and (j<3 or j>4))or(j%4==0))
   qBin(x0,y0,qAt(x0,y0)+.025,.497,.411,c,[36,36,35,33,34,36,36,36,37][j],.236,bins,1,1,.248)
   coll(x0,y0,.477,.393,.248)
   if row==0 and 1<j<6:
    qSack(x0,y0+.423,qAt(x0,y0+.423)+.03,10 if j%3==0 else 255)
    coll(x0,y0+.42,.291,.316)
  finish('路口｜露天水果筐 '+str(row+1),84,smooth=1)
 for j in range(4):
  X=-126.416-.539*j;Y=-571.401+.049*j
  qBin(X,Y,qAt(X,Y)+.042,.497,.531,10 if j%2 else 8,36 if j!=1 else 35,.261,1,1,1,.007)
  coll(X,Y,.514,.51)
 qDisplay(-122.154,-572.925,-1.811,5,0);qDisplay(-123.675,-572.886,-2.091,7,1)
 qDisplay(-118.297,-572.725,-2.571,10,0);qDisplay(-123.242,-577.543,3.264,4,0)
 # Actual latex envelope, knot, bundled strings and support stick.
 bx,by,bz=coords['g'];gz=qAt(bx,by)
 segment((bx,by,gz),(bx,by,bz-.237),.019,128,7)
 for i in range(14):
  r=.151 if i>10 else .486
  x0=bx+r*cos(i*2.479);y0=by+r*sin(i*2.479)
  z0=bz+.247*sin(i*3.21)+.073*i/7
  K=[21,24,37,25,35,40,34,39,254,33,164,21,158,10][i]
  h=.307 if i%3 else .397
  segment((bx,by,bz-.572),(x0,y0,z0-h*.499),.004,134,3)
  capsule(x0,y0,z0,h*.867,h*.836,h,K,7,11,.966)
  segment((x0,y0,z0-h*.574),(x0,y0,z0-h*.417),.021,K,5)
  if i in [5,12]:
   for side in [-1,1]:capsule(x0+side*.101,y0,z0+.159,.146,.124,.154,K,5,9,.887)
 for i in range(8):capsule(bx+.041*cos(i),by+.067*sin(i),bz-.696-.075*i,.124,.113,.128,37 if i%3 else 25,5,8,.91)
 finish('摊前橘子和气球束',141,smooth=1)
 # Red drape beside the tree, with a scalloped twisted front, open to customers.
 rx,ry=coords['r'][:2];rz=qAt(rx,ry)
 for i in [-1,1]:
  for j in [-1,1]:
   X=rx+i*3.264;Y=ry+j*1.663
   box(X,Y,rz+1.221,.052,.049,2.924,116)
   coll(X,Y,.098,.098)
  def drape(t,u):
   return (rx+3.322*t,ry+i*1.714+u*.074+.021*sin(t*54),rz+2.682-.368*u-(.124+.24*u)*abs(sin(pi*t)))
  grid([[drape(t,u)for t in np.linspace(-1,1,53)]for u in np.linspace(0,1,6)],222)
  grid([[(rx+3.321*i+t*.054*sin(l*38),ry+1.733*l,rz+2.664-.667*t-.083*l)for l in np.linspace(-1.,1.,27)]for t in [0,1]],222)
 grid([[(rx+u*3.36,ry+w*1.756,rz+2.752-.25*abs(w)+.048*cos(u*29))for u in np.linspace(-1,1,14)]for w in [-1,-.1,.1,1]],222)
 qTable(rx+.21,ry+.846,rz,5.938,.714,.783,133,.0,qAt)
 for j in range(9):
  X=rx-2.189+.599*j
  box(X,ry+.86,rz+.959,.546,.672,.329,10 if j%3 else 30)
  box(X,ry+.86,rz+1.083,.546,.673,.025,58)
 qShade(rx,ry,0,3.96,2.151,.558)
 qDisplay(rx-.146,ry-.206,1.337,10,1)
 finish('红围幔与折叠架',162)
 # Short bollards down the side alley and a steel divider next to the delivery bay.
 for x0 in np.arange(-154.451,-131.335,1.836):qGate(x0,-578.611+.041*(x0+151),1.056)
 for j in range(5):
  x0=rx+.254+1.2*j;Y=-578.285
  qGate(x0,Y,.941)
  if j<4:segment((x0,Y,qAt(x0,Y)+.833),(x0+1.202,Y,qAt(x0+1.202,Y)+.833),.029,8)
 for x0,y0,a0,model,c0 in [(-119.776,-585.383,1.61,0,0),(-112.754,-585.267,1.465,0,6),(-105.559,-585.351,1.507,1,0),(-94.597,-584.47,1.393,0,0)]:
  parking.append([x0,y0,a0,model,c0]);coll(x0,y0,4.414,1.926,a0)
 courtyardMopeds11=globals().get('courtyardMopeds11',[])
 for x0,y0,a0,idx in [(-119.296,-573.545,.886,4),(-120.607,-580.677,.968,3),(-130.014,-585.181,1.474,2),(-131.326,-585.114,1.163,3),(-97.565,-585.434,1.638,0),(-98.585,-585.384,1.622,3)]:
  courtyardMopeds11.append([x0,y0,a0,idx]);coll(x0,y0,1.947,.814,a0)
 # The bright pink fabric cover over the small scooter.
 X,Y=-119.296,-573.545;phi=.886;Z=qAt(X,Y)
 mark=len(v)
 for i in [-1,1]:
  side=i*.376
  outline=[(.819,side,.973),(.741,side,1.369),(.587,side,1.641),(.316,side,1.738),(-.69,side,1.626),(-.75,side,1.39),(-.64,side,.837)]
  line(outline,.018,9,6)
  face([outline[j]for j in [3,4,5,6]]+[(-.406,side,.923),(-.323,side,1.438)],254)
 grid([[(x0,u,z0+.084*cos(pi*u/.812))for u in np.linspace(-.411,.411,10)]for x0,z0 in [(-.724,1.486),(-.661,1.622),(-.094,1.728),(.28,1.747),(.582,1.659),(.749,1.461)]],254)
 for i in range(4):
  for j in range(5):
   u=(i-1.5)*.162;x0=.394-.217*j
   z0=1.74-.126*max(0,-x0)+.086*cos(pi*u/.812)
   capsule(x0,u,z0,.045,.063,.015,158,3,6,.853)
 to_site11(mark,(X,Y,Z),phi)
 finish('停车与洋红雨篷车',192)
marketFrontQ()
