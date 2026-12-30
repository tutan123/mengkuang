"""Track reconstruction, 221006 19s / 220926 10s.
The running lanes, turf, seats and nets all use the original pitch coordinate frame.
The level stadium is independent from the surrounding 25 m sampling grid.
"""
start('45a · 湘锰中学｜条纹人工草与环形跑道','221006 第 19 秒，220926 第 10 秒。沿用原模型中心、朝向和约 102 × 62 米球场画线，场地按主席台脚点作局部找平。跑道分道、围网和排水细节为推演。')
sportsOrigin=(153.,-1106.,22.94)
sportsAxis=.0349
def fieldpoint(x,y,z=0):return transform(x,y,z,sportsOrigin,sportsAxis)
def fieldheight(x,y):return zroad(*fieldpoint(x,y)[:2])-sportsOrigin[2]
def sportstop(q,k):
 for j in range(1,len(q)-1):
  pts=[q[0],q[j],q[j+1]]
  face(pts,k)
  tops.append([[round(float(v0),4)for v0 in fieldpoint(*p)]for p in pts])
def panel11(x,y,u,w,h,k,solid=False):
 pts=[(x,y,h),(u,y,h),(u,w,h),(x,w,h)]
 if solid:sportstop(pts,k)
 else:face(pts,k)
def sportcoll(x,y,w,d,a=0):
 coll(*fieldpoint(x,y)[:2],w,d,a+sportsAxis)
def lawn11():
 # Use one ring, with a tangent join at the straights, including the non-playable verge.
 def stations(R0):
  for side in (1,-1):
   for i in range(73):
    a=-pi*.5+i*pi/72
    yield side*(43+R0*cos(a)),side*R0*sin(a)
   for j in range(1,44):yield side*(43-86*j/44),R0*side
 def band(r,t,z,k,walk=False):
  A=list(stations(r));B=list(stations(t))
  for i in range(len(A)):
   pts=[(*p,z)for p in (A[i-1],B[i-1],B[i],A[i])]
   if walk:sportstop(pts,k)
   else:face(pts,k)
 # Crown an oval covering the complete yard. The turf is 3.5 cm above the synthetic track.
 outer=list(stations(44.239));yard=list(stations(34.206))
 for i in range(len(yard)):sportstop([(0,0,0),(*yard[i-1],0),(*yard[i],0)],172)
 band(34.206,43.038,.008,170,True)
 band(43.038,44.239,.008,103,True)
 for j in range(16):
  a=-52+j*6.5
  panel11(a,-32,a+6.5,32,.036,168+j%2,True)
 for i in range(9):band(34.248+1.088*i-.028,34.248+1.088*i+.028,.022,171)
 for j in range(8):
  for side in [-1,1]:
   y=side*(34.248+1.088*j)
   x=side*(36.1-3.31*j)
   panel11(x-.037,y,x+.037,y+side*1.089,.024,171)
   for c in range(3):
    u=x-side*(2.382+c*.268)
    panel11(u-.029,y+.109*side,u+.029,y+.325*side,.024,173)
 band(33.886,34.204,.038,177)
 for k in [33.914,34.163]:band(k,k+.028,.044,134)
 for side in [-1,1]:
  for i in range(71):
   x=-42.97+i*1.225
   panel11(x,side*33.89,x+.032,side*34.18,.046,6)
  for x in [0,side*51.]:
   panel11(x-.063,-31.044,x+.063,31.044,.052,171)
  panel11(-51,31*side-.062,51,31*side+.062,.052,171)
  for w,d in [(18.316,5.51),(40.315,16.512)]:
   t=(51-d)*side
   for q in [-.5,.5]:panel11(t,q*w-.059,51*side,q*w+.059,.053,171)
   panel11(t-.057,-w*.5,t+.057,w*.5,.053,171)
  for x in [-18,-9,9,18]:panel11(x-.017,side*30.942,x+.017,side*32,.052,173)
  for p in [-1,1]:
   line([(51*side-.991*side*cos(j*pi/30),31*p-.991*p*sin(j*pi/30),.053)for j in range(16)],.055,171,5)
   segment((51*side,31*p,.043),(51*side,31*p,1.648),.022,4,8)
   for t in range(4):
    a=51*side+.127*t
    face([(a,31*p+.043*sin(t),1.637),(a,31*p+.043*sin(t),1.359+.031*t),(a+.127,31*p+.043*sin(t+1),1.39+.031*t),(a+.127,31*p+.043*sin(t+1),1.622)],20 if t%2 else 21)
  for j in range(36):
   a,b=[-.929+(j+v)*1.858/36 for v in [0,1]]
   face([((40-r*cos(t))*side,r*sin(t),.052)for r,t in [(9.1,a),(9.2,a),(9.2,b),(9.1,b)]],171)
 for x in [-40,0,40]:
  segment((x,0,.048),(x,0,.061),.141,171,16)
 for j in range(90):
  a,b=j*tau/90,(j+1)*tau/90
  face([(r*cos(t),r*sin(t),.052)for r,t in [(9.09,a),(9.21,a),(9.21,b),(9.09,b)]],171)
 finish('中学 · 八分道、田径标记和十六条人工草',777,sportsOrigin,sportsAxis)
 # Earthworks. The platform returns to the existing DEM under the stands and
 # along the rear edge. Steep outer edges get a masonry retaining wall.
 for j,(x,y) in enumerate(outer):
  a,b=outer[j-1]
  def outside(u,w):
   if abs(u)<=43.0001 and w>0:return u,53.02
   return u+1.37*max(-1,min(1,(abs(u)-43)/44))*(1 if u>0 else -1),w*1.031
  def foot(u,w):
   h=fieldheight(u,w)
   if abs(u)<43.01 and w>0:return .012
   return max(-1.27,h-.037)
  X,Y=outside(x,y);A,B=outside(a,b)
  p=(X,Y,foot(X,Y));r=(A,B,foot(A,B))
  sportstop([(a,b,.008),(x,y,.008),p,r],103 if y>0 and abs(x)<46 else 2)
  face([p,r,(A,B,fieldheight(A,B)-.388),(X,Y,fieldheight(X,Y)-.388)],3)
  if abs(x)<43.01 and abs(a)<43.01 and y>0 and b>0:
   sportstop([r,p,(X,58.72,fieldheight(X,58.72)+.037),(A,58.72,fieldheight(A,58.72)+.037)],103)
   continue
  if (x<-47 and x>-60 and y>32)or(61<x<73 and y>26):continue
  if min(fieldheight(x,y),fieldheight(a,b))<-.762:
   # Glavanized top rail, kick rail and welded mesh sit on the inside of the drop.
   u=math.hypot(x-a,y-b)
   for h in [.124,.519,1.137]:
    segment((x,y,h),(a,b,h),.039 if h>1 else .021,7,5)
   box(x,y,.56,.078,.074,1.243,134)
   for j0 in range(1,7):
    t=j0/7
    X=x+(a-x)*t;Y=y+(b-y)*t
    box(X,Y,.613,.019,.015,1.02,6)
   sportcoll((x+a)/2,(y+b)/2,u,.08,atan2(b-y,a-x))
 finish('中学 · 运动场台地、挡墙、围网和排水边',420,sportsOrigin,sportsAxis)
lawn11()
def stand11():
 start('45b · 湘锰中学｜蓝顶主席台','220926 第 10 秒。沿蓝顶屋檐、横向栏杆、红阶和绿黄看台的画面比例复建。背面及通行口位置为推演。')
 box(0,48,1.284,18.026,5.711,2.994,127)
 panel11(-9,45.135,9,50.865,2.795,103,True)
 for edge in [45.145,50.855]:
  s=1 if edge>48 else -1
  for j in range(6):
   x=-7.5+j*3
   box(x,edge+s*.074,1.437,1.374,.165,.922,9)
   for v0 in [-1,1]:
    panel=x+.338*v0
    box(panel,edge+s*.169,1.444,.637,.024,.836,12 if j%3 else 131)
    for f0 in [-.194,.185]:box(panel+f0,edge+s*.201,1.444,.016,.02,.834,116)
   box(x,edge+s*.19,.951,1.56,.298,.091,103)
   box(x,edge+s*.203,1.712,1.388,.042,.044,7)
  box(0,edge+s*.094,2.688,18.197,.263,.128,14)
  box(0,edge+s*.063,.269,18.079,.223,.467,105)
  for j in range(5):box((j-2)*3,edge+s*.043,1.615,.043,.071,2.195,103)
  # Keep both faces closed to walking, while leaving each end open for stairs.
  sportcoll(0,edge,17.99,.114)
  for h in [2.884,3.196,3.71,3.839]:
   segment((-8.973,edge,h),(8.973,edge,h),.028 if h<3.8 else .047,6,7)
  for j in range(111):
   x=-8.956+17.912*j/110
   box(x,edge,3.299,.042 if j%10 else .08,.042 if j%10 else .08,1.078,8 if j%10 else 6)
 for s in [-1,1]:
  for j in range(15):
   a=9.0+j*.302;b=a+.302
   h=2.795*(15-j)/15
   box(s*(a+b)*.5,48,h*.5-.035,b-a+.001,5.71,h+.07,176)
   panel11(s*a,45.145,s*b,50.855,h+.001,176,True)
   panel11(s*b,45.16,s*(b-.024),50.84,h+.005,10)
  for y in [45.192,50.812]:
   for h in [0,.621,.964]:
    segment((s*9,y,2.845+h),(s*13.53,y,.067+h),.033,6,6)
   for i in range(9):
    t=i/8
    box(s*(9+4.53*t),y,.558+2.761*(1-t),.045,.045,1.077,6)
   sportcoll(s*11.265,y,4.548,.065)
  for j in range(7):
   y=44.801+j*.742
   z=.208+j*.214
   for k in range(21):
    x=s*(13.533+.413+.824*k)
    c=174 if k<16 else 175
    box(x,y,z*.5,.827,.744,z,c)
    box(x,y,z+.022,.802,.693,.043,c)
    box(x,y-.351,z-.009,.816,.038,.022,7)
   panel11(s*13.53,y-.37,s*30.837,y+.37,z+.044,174,True)
  for x in [s*13.57,s*30.808]:sportcoll(x,47.019,.08,5.29)
  for x in [s*4.493,s*8.784]:
   for y in [45.711,50.26]:
    box(x,y,4.388,.244,.241,3.319,90)
    box(x,y,2.877,.462,.462,.157,6)
    for side in [-1,1]:
     segment((x,y,5.073),(x+side*1.306,y,5.846),.061,8,5)
    sportcoll(x,y,.244,.244)
    for h in [3.08,5.731]:box(x,y,h,.286,.281,.051,6)
  for y in [45.171,50.837]:
   box(s*22.213,y if y<47 else 49.979,.0,17.36,.069,.199,3)
  # Separate rows of crown moulding along the underside of the steel canopy.
  box(0,48+s*2.377,5.787,20.879,.158,.185,8)
  box(0,48+s*3.28,6.026,21.47,.121,.326,178)
  box(0,48+s*3.33,5.909,21.53,.084,.083,60)
  box(s*10.681,48,6.069,.119,6.612,.257,178)
  segment((s*8.768,50.476,2.799),(s*8.768,50.476,5.979),.078,7,7)
 for j in range(16):
  x=-10.22+j*1.354
  box(x,48,5.904,.064,6.566,.124,6)
 for i in range(106):
  x=(i-52.5)*.201
  box(x,48,6.132,.202,6.513,.062,178)
  box(x-.083,48,6.168,.032,6.501,.046,91)
 for j in range(3):
  x=-13.344+.911*j
  segment((x,51.433,0),(x,51.433,9.333),.049,7,8)
  capsule(x,51.433,9.332,.18,.18,.183,20,5,7,1)
  sportcoll(x,51.433,.11,.11)
 box(-12.433,51.433,.135,3.265,.853,.319,3)
 sportcoll(-12.433,51.433,3.284,.86)
 def flag(t,m):return (-12.428-t*2.126,51.433+sin(11*t)*.143,9.217-1.343*m-.19*t+.076*sin(8*t))
 for i in range(23):
  u=i/23;t=(i+1)/23
  face([flag(u,0),flag(u,1),flag(t,1),flag(t,0)],21)
 for u,d,r in [(1/6,1/4,.137),(.333,.1,.047),(.405,.198,.046),(.403,.331,.043),(.338,.429,.046)]:
  for j in range(10):
   def star(n):
    a=tau*n/10;l=r if n%2==0 else r*.386
    x,y,h=flag(u+l*.65*sin(a),d-l*cos(a))
    return(x,y-.005,h)
   x,y,h=flag(u,d);face([(x,y-.011,h),star(j),star(j+1)],20)
 finish('中学 · 主席台、金属棚、旗杆与分色看台',632,sportsOrigin,sportsAxis)
stand11()
def football11():
 start('45c · 湘锰中学｜球门和灯阵','221006 第 19 秒、220926 第 10 秒。位置与场地同轴。球门净宽 7.32 米，高 2.44 米，网络与灯架推演。')
 for s in [-1,1]:
  for i in [-1,1]:
   y=i*3.717
   segment((s*51,y,0),(s*51,y,2.536),.057,4,12)
   segment((s*51,y,2.54),(s*51.925,y,2.409),.038,4,7)
   segment((s*51.925,y,2.409),(s*53.16,y,.089),.038,4,7)
   segment((s*51,y,.079),(s*53.16,y,.079),.036,4,6)
   sportcoll(s*51,y,.124,.124)
   sportcoll(s*52.086,y,2.126,.041)
   for j in range(19):
    f=j/18
    h=.062+f*2.351
    segment((51*s,y,h),((53.16-1.24*f)*s,y,h),.0065,10,4)
   for j in range(18):
    p=j/18
    segment((s*(51+2.16*p),y,.079),(s*(51+.923*p),y,2.414),.0068,10,4)
  segment((51*s,-3.717,2.535),(51*s,3.717,2.535),.057,4,12)
  for j in range(59):
   y=(j-29)*7.395/58
   line([(s*51,y,2.535),(s*51.922,y,2.409),(s*52.772,y,1.211),(s*53.16,y,.076)],.0059,4,4)
  for j in range(19):
   t=j/18;h=2.409-t*2.319
   x=51.922+(1.238*t+.218*sin(pi*t))
   segment((x*s,-3.717,h),(x*s,3.717,h),.0059,4,4)
  sportcoll(s*53.14,0,.063,7.47)
  for x in [-40.72,-19.5,19.5,40.72]:
   y=s*44.102
   segment((x,y,0),(x,y,9.113),.083,7,9)
   box(x,y,.302,.349,.312,.605,3)
   box(x,y,8.997,2.754,.24,.123,8)
   for j in range(4):
    u=x+(j-1.5)*.703
    box(u,y,9.043,.639,.311,.591,3)
    box(u,y-.169*s,9.042,.544,.039,.471,88)
    for l in range(5):box(u,y-.204*s,8.84+l*.101,.556,.021,.025,7)
   lightmap.append([*fieldpoint(x,y,9.012),.976,.948,.872,14.73])
   sportcoll(x,y,.34,.322)
 finish('中学 · 球门网、球门柱、灯阵',498,sportsOrigin,sportsAxis)
football11()
disabled.append(0)
refs['stadium11']=['221006-19','湘锰中学 · 田径场','绿草带、跑道、蓝檐和红阶依两段校园航拍的比例重建。局部铺场以主席台下沿找平，原始高程网格未改。']
