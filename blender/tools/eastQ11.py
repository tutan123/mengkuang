"""East row and unloading court. Near lamp, rear corner of vehicle and paving
have image control points in fruit11. Openings behind the trees are inferred."""
def vanQ(x,y,a):
 z=qAt(x,y)+.006
 # Two rear doors facing the stalls, an off-centre hitch, raised chassis,
 # cab-over front and small paired wheels sharing the pitch of the forecourt.
 i=len(v)
 box(0,0,.521,4.871,1.623,.293,145)
 box(-.714,0,1.851,3.524,2.041,2.188,90)
 box(-.684,0,.716,3.693,2.112,.138,147)
 box(1.788,0,1.18,1.413,1.919,1.165,90)
 box(1.796,0,1.988,1.324,1.893,.726,149)
 box(1.737,0,2.394,1.49,2.025,.106,90)
 face([(2.498,-.952,1.56),(2.498,.952,1.56),(2.247,.926,2.35),(2.247,-.926,2.35)],149)
 box(2.53,0,.899,.061,1.124,.56,145)
 box(2.475,0,.567,.195,1.974,.175,146)
 box(-2.521,0,.507,.191,2.119,.144,146)
 box(-2.632,0,.542,.036,.47,.143,17)
 box(-2.499,0,1.869,.056,.038,2.112,116)
 for side in [-1,1]:
  b=side*1.023
  for h in [.824,2.92]:box(-.718,b,h,3.539,.034,.054,7)
  for u in [-2.462,1.023]:box(u,b,1.867,.061,.048,2.116,134)
  for j in range(10):box(-2.267+j*.35,b,.855,.241,.045,.1,154 if j%3==0 else 211)
  box(-2.502,.518*side,1.88,.045,.955,2.027,211)
  box(-2.555,.195*side,1.89,.038,.034,1.846,7)
  for h in [1.136,1.76,2.636]:
   box(-2.556,.876*side,h,.064,.26,.073,116)
  box(-2.589,.319*side,1.46,.062,.283,.061,146)
  box(-2.583,.805*side,.693,.101,.323,.147,155)
  box(-2.586,.553*side,.691,.098,.135,.11,154)
  box(2.507,.767*side,.98,.107,.305,.228,88)
  box(1.192,.953*side,1.994,.119,.078,.799,90)
  box(2.351,.954*side,1.994,.097,.081,.799,90)
  box(1.392,.986*side,1.433,.219,.057,.053,146)
  segment((2.289,b*.951,1.817),(2.421,b*1.111,1.816),.022,145)
  box(2.413,b*1.108,1.876,.132,.083,.261,145)
  for j in [1.984,-1.598]:
   segment((j,side*.708,.369),(j,b,.369),.376,150,20)
   segment((j,b,.369),(j,b*1.019,.369),.249,146,16)
   segment((j,b*1.02,.369),(j,b*1.037,.369),.181,7,16)
   segment((j,b*1.039,.369),(j,b*1.062,.369),.085,8,12)
   line([(j+.414*cos(u),b,.358+.416*sin(u))for u in np.linspace(.09,pi-.21,12)],.037,145,6)
 to_site11(i,(x,y,z),a)
 for j in range(i,len(v)):
  u,t,h=v[j][:3]
  v[j]=(u,t,h+qAt(u,t)-z,*v[j][3:])
 qShade(x,y,a,2.411,.94,.656)
 coll(x,y,5.114,2.09,a)
 finish('卸货区｜双开门白厢车',183)
start('48h · 东排铺面和卸货区','221006，14.26 秒可见蓝顶、橙色门面、背街屋面和晒台，47.16 秒至 48.38 秒可见车厢后门。店面、层数、背面和车辆细节为推断。')
vanQ(-116.547,-585.437,-1.588)

def streetWingQ():
 code=k11('0EE30381D')
 # Parcel is a connected series of short plots; at the north corner the blue
 # sheet lean-to is shallower than the adjoining dwellings.
 splits11[code]=[]
 if code in oldcards11 and oldcards11[code] in oldgroups11:replacedcards11.append([code,*oldgroups11[oldcards11[code]]])
 for idx,(x,r,ns,ft,level,n,style) in enumerate([
  (-76.389,-63.271,-600.015,-613.418,8.361,3,242),
  (-77.204,-66.823,-613.5,-625.238,8.756,4,227),
  (-76.717,-65.884,-625.266,-645.55,9.294,3,102),
  (-77.468,-69.16,-645.613,-659.316,9.385,3,207),
  (-77.319,-69.351,-659.459,-673.896,9.14,2,120)]):
  length=ns-ft;w=r-x;cx0=(r+x)*.5;cy0=(ns+ft)*.5;H=level+3.545+(n-1)*3.078
  blockmass11(code,x+.217,r,ft,ns,level-2.016,H,style)
  # Offset head walls are stepped with the alley floor.
  box(cx0,cy0,H+.092,w+.418,length+.457,.211,228)
  box(cx0,cy0,H+.221,w-.358,length-.279,.083,123 if idx!=3 else 235)
  for s in [-1,1]:
   box(cx0+s*(w*.5-.117),cy0,H+.46,.234,length,.644,style)
   box(cx0,cy0+s*(length*.5-.122),H+.436,w,.244,.563,228)
   box(cx0+s*(w*.5-.117),cy0,H+.823,.298,length+.145,.089,228)
  X0=r-1.846;Y0=ft+2.934
  box(X0,Y0,H+1.255,2.867,4.621,2.253,228)
  box(X0,Y0,H+2.439,3.231,4.917,.159,224 if idx%2 else 253)
  for m in range(4):
   u=x+3.071+m*.971
   box(u,ns-2.963,H+.737,.129,3.561,.096,191)
   for s in [-1,1]:segment((u,ns-2.963+1.652*s,H+.232),(u,ns-2.963+1.652*s,H+.745),.043,146)
  if idx%2==0:
   segment((x+2.818,ns-2.091,H+1.127),(x+6.233,ns-2.091,H+1.127),.313,7,12)
   face([(x+2.774,ns-2.078,H+1.157),(x+6.249,ns-2.078,H+1.157),(x+6.249,ns-3.975,H+.618),(x+2.774,ns-3.975,H+.618)],92)
  finish('沿街单元 '+str(idx+1)+'｜水箱和通风间',661)
  # A single vertical row of windows on the blind end is clearly visible in 14.26.
  if idx==0:
   for k in range(n):
    z0=level+1.687+k*3.078
    window11(x+4.134,ns+.012,z0,1.786,1.673,211,k)
    if k<2:guard11(x+4.134,ns+.381,z0-.869,1.965,1.717,.302,6)
   box(x+2.171,ns+.124,level+4.677,.107,.114,9.543,116)
   for k in range(6):box(x+2.171,ns+.127,level+.4+1.692*k,.186,.195,.083,146)
   finish('广场端头｜窗笼和雨落管',358)
  count=max(3,round(length/3.494));l=length/count
  for a in range(count):
   y=ft+(a+.5)*l
   z=qAt(x-.511,y)
   mark=len(v)
   # Local +Y looks into the market lane.
   rot=pi/2
   closed=(a+idx*2)%4==0
   box(0,.029,z+.318,l,.523,.794,228)
   if closed:
    box(0,.021,z+1.358,l-.16,.196,2.818,147)
    for m in range(18):box(0,.136,z+.125+m*.144,l-.263,.048,.024,146)
    box(0,.138,z+.039,l-.151,.052,.061,8)
   else:
    box(0,.029,z+1.195,l,.166,2.645,113)
    for m in range(4):
     box((m/3-.5)*(l-.218),.155,z+1.197,.067,.079,2.421,116)
    for u in [.323,1.97]:box(0,.149,z+u,l-.036,.106,.068,134)
    for side in [-1,1]:
     box(.421*side,.221,z+1.017,.039,.039,.314,7)
     box(.922*side,.18,z+1.491,.372,.046,.536,141 if a else 16)
   for side in [-1,1]:box(side*(l/2-.036),.136,z+1.566,.17,.371,3.421,128)
   box(0,.213,z+2.885,l-.031,.271,.794,[241,184,107,135,104,16][(a+idx*3)%6])
   box(0,.372,z+3.231,l,.082,.096,116)
   reach=[.935,1.646,1.076,1.297][(a+idx)%4]
   tint=pick([222,250,125,224,200,254,133])
   face([(-l/2,.213,z+2.61),(l/2,.213,z+2.61),(l/2,reach,z+2.264),(-l/2,reach,z+2.264)],tint)
   box(0,reach,z+2.181,l,.054,.173,tint)
   for j in [-1,1]:
    segment((j*l*.431,.176,z+1.894),(j*l*.431,reach,z+2.262),.031,191)
   for m in range(n-1):
    h=level+4.997+3.078*m
    enclosed=(a+idx)%3==1
    extend=.914 if enclosed else .211
    if enclosed:
     box(0,.412,h,l-.198,.937,3.076,128 if idx%2 else style)
     box(0,.556,h-1.463,l,.862,.152,228)
    window11(0,extend,h,l*.717 if enclosed else 1.816,1.752,211 if a%3 else 116,m+a+idx)
    if (m+idx)%3==0:guard11(0,extend+.429,h-.884,l*.784 if enclosed else 2.062,1.782,.351,116)
    if (a+m+idx)%3==0:engine11(-l*.285,extend+.114,h-1.254)
   if a%3==0:
    segment((l*.403,.398,z),(l*.403,.398,H+.333),.057,116)
   to_site11(mark,(x,y,0),rot)
   if (a+idx)%5==1:
    parkingX=x-1.637
    courtyardMopeds11.append([parkingX,y,1.184,(a+idx)%5]);coll(parkingX,y,1.812,.717,1.184)
   if idx==0 and a==2:line_sign('日用百货',0,.38,z+2.86,l*.804,.431,19,(x,y,0),rot)
   if idx==2 and a==5:line_sign('小吃',0,.38,z+2.863,l*.551,.446,19,(x,y,0),rot)
   qShade(x-.415,y,rot,l*.564,.826,.44)
  finish('背街商铺与封窗 '+str(idx+1),291)
  mark=len(v)
  for a in range(count):
   for m in range(n):
    window11((a-(count-1)*.5)*l,.016,level+1.861+m*3.078,1.48,1.673,116,a,0)
  to_site11(mark,(r,cy0,0),-pi/2)
  finish('后排楼梯间 '+str(idx+1),273)
 for i,(x,y,w,d,h) in enumerate([(-73.461,-596.175,5.461,6.812,3.527),(-68.217,-595.431,4.855,6.717,2.907),(-64.211,-596.885,3.063,5.887,3.378)]):
  qKiosk(x,y,w,d,h,side=i==0)
  splits11[code].append([[x+u*w*.5,y+t*d*.5] for u,t in ((-1,-1),(-1,1),(1,1),(1,-1))])
  if i==0:
   box(x,y+d*.5+.011,qAt(x,y)+1.534,w-.377,.107,2.891,203)
   for zz in np.arange(.061,2.89,.137):box(x,y+d*.5+.082,qAt(x,y)+zz,w-.371,.039,.022,205)
   for u in [-1,0,1]:box(x+u*(w*.5-.151),y+d*.5+.094,qAt(x,y)+1.561,.103,.084,3.04,191)
  if i!=2:box(x,y,qAt(x,y)+h+.107,w+.434,d+.534,.067,200 if i==1 else 92)
 finish('三间小屋｜蓝色铁皮和橘色卷闸',475)
streetWingQ()

def apronQ():
 def qRamp(x,y):
  # Match three separate road levels at the basketball ramp.
  r=min(1.,max(0.,(x+104.415)/4.731))
  h=qStripFloor(x,y)
  return h*(1-r)+max(qGround(x,y)+.054,5.866)*r
 qPaving(-116.579,-99.684,-578.63,-559.457,qRamp,239,1.071,1.137,True,True)
 qPaving(-116.579,-99.684,-559.457,-551.035,lambda x,y:max(qGround(x,y)+.021,qRamp(x,y)-.029*(y+559.457)),68,1.143,.921,True,True)
 qPaving(-88.11,-76.416,-648.887,-596.66,qStripFloor,239,2.467,1.627,True,True)
 # The street continues uphill above the marketplace. Keep continuous paving
 # across a crest instead of prolonging the roof-shed gradient.
 qPaving(-88.216,-76.608,-675.041,-648.887,lambda x,y:max(qGround(x,y)+.068,qStripFloor(x,-648.887)-.071*abs(y+648.887)),239,2.,1.743,True,True)
 finish('集市｜上坡穿巷',465)
 # Repaired concrete cracks extending from saw cuts.
 for h in range(14):
  x=qRng.uniform(-136.85,-118.295);y=-564.217-3.681*(h%5)
  p=qRng.uniform(-pi,pi)
  def crack(x1,y1,angle,count,width,branch):
   def pt(u,t,d):return (u,t+d,qStripFloor(u,t+d)+.011)
   for m in range(count):
    angle+=qRng.uniform(-.513,.537)
    l=qRng.uniform(.166,.509)
    a=x1+l*cos(angle);b=y1+l*sin(angle)
    w=qRng.uniform(.419,1.693)*width
    face([pt(x1,y1,-width),pt(x1,y1,width),pt(a,b,w),pt(a,b,-w)],8)
    x1=a;y1=b
    if branch and m%6==2:crack(a,b,angle+.974,5,width*.513,False)
  crack(x,y,p,16,.014,True)
 for x in [-133.652,-128.927,-124.617,-119.541]:
  qPaving(x,x+.015,-580.079,-558.081,lambda a,b:qAt(a,b)+.007,82,.666,.021,False)
 for y in [-578.627,-573.246,-567.468,-561.583]:
  qPaving(-137.791,-116.712,y,y+.018,lambda a,b:qAt(a,b)+.007,82,.023,.654,False)
 finish('广场｜分格缝和修补缝',95)
apronQ()
