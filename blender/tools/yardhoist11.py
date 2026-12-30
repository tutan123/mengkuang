"""North yard. The footprint here looks like a warehouse in the vector layer.
The view from the road and the filmed rail approach instead show open ground and a gantry.
Keep the polygon in the base survey. Clear it only for walk rendering/collision.
"""
start('46p · 北货场｜电化铁路门吊','220959 第 25.41、26.876、28.35 秒拼读横梁全称，220957 第 47 秒核对端景。用 OSM 103195116 与公开影像相对位置交叉校核。吊机位置、颜色年代、标高与跨度为推定。原轮廓 HL-5B38F54EE 在测绘层保留。')
def crane11():
 splits11['HL-5B38F54EE']=[]
 loc=(-927.75,-298.64,-3.428)
 az=.476;c,s=cos(az),sin(az)
 def pt(u,v,h=0):return(loc[0]+u*c-v*s,loc[1]+u*s+v*c,loc[2]+h)
 def solid(u,v,w,d,a=0):coll(*pt(u,v)[:2],w,d,a+az)
 def done(label,far=214):finish(label,far,loc,az)
 def beam(a,b,w,k,h=None):polybeam(a,b,w,w if h is None else h,k)
 def slope(x,y):
  return ground(*pt(x,y)[:2])-loc[2]
 def plane2(q,k):floor([pt(*p)for p in q],k)
 station11['hoist']=[*loc,az]
 station11['retained_survey']='HL-5B38F54EE'
 # Structural steel depth and folds estimated from the letter spacing.
 def girder(u,y0,y1,z,w,h,k):
  box(u,(y0+y1)*.5,z,w,y1-y0,h,k)
  for t in [-1,1]:box(u,(y0+y1)*.5,z+t*(h*.5+.028),w+.129,y1-y0,.056,205 if t<0 else 203)
 for e in [-1,1]:
  u=8.186*e
  girder(u,-26.122,-4.163,13.085,1.116,1.645,203)
  girder(u,-4.163,25.946,13.085,1.116,1.645,204)
  girder(u+.091*e,-25.47,25.58,14.021,.161,.124,8)
  # Main conical legs with stiffened neck, running bogies and outriggers.
  for w,sign in [(-18.943,1),(12.081,-1)]:
   loops=[]
   for z,dx,dy in [(1.064,1.15,1.036),(3.191,1.329,1.118),(11.921,1.859,1.746),(14.087,1.536,1.591),(16.839,.384,.447)]:
    loops.append([(u+i*dx*.5,w+j*dy*.5,z)for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]])
   grid(loops,204,True);face(loops[-1],203)
   for r0,r1 in zip(loops,loops[1:]):
    for a,b in zip(r0,r1):segment(a,b,.046,205,5)
   for z in [11.993,13.931]:box(u,w,z,2.017,1.984,.136,205)
   box(u,w,.947,3.726,1.316,.804,203)
   solid(u,w,3.799,1.369)
   for t in (-1,1):
    x=u+1.171*t
    segment((x,w-.473,.624),(x,w+.473,.624),.412,8,16)
    for g in (-1,1):
     box(x,w+.526*g,.637,.839,.123,.671,205)
     segment((x,w+.537*g,.638),(x,w+.617*g,.638),.182,191,10)
    segment((u,w,16.527),(u,w+t*5.607,13.978),.079,205,7)
   # bolts, deck reinforcement and inspection light
   for g in (-1,1):
    for z in [12.142,14.018]:
     for j in range(6):segment((u+.962*g,w-.691+.269*j,z),(u+1.086*g,w-.691+.269*j,z),.038,191,6)
   for h in [3.348,9.163]:
    box(u+e*.991,w,h,.727,.782,.059,205)
   box(u+e*.871,w,9.087,.473,.386,.102,88)
   lightmap.append([*pt(u+e*.936,w,8.614),.939,.777,.545,13.48])
   if e==1:
    for endU in (-1,1):
     segment((u+.893,w+endU*.298,1.25),(u+.893,w+endU*.298,14.903),.043,203,6)
    for j in range(43):
     z=1.491+j*.311;segment((u+.909,w-.293,z),(u+.909,w+.293,z),.026,191,5)
     if j%3==2:line([(u+.907+.652*sin(t),w+.438*cos(t),z)for t in np.linspace(0,pi,12)],.026,205,5)
  for t in [-1,1]:
   v=t*25.692
   if e==1:
    box(0,v,13.57,16.446,.462,.643,205)
   box(u+.114*e,v,12.109,.401,.471,.333,8)
   line([(u,v,12.189),(u-.013,v,10.844),(u-.088,v,10.093),(u-.183,v,10.874)],.021,189,5)
  for i in range(68):
   v=-25.83+i*.769
   if e==1:
    box(u-.576,v,13.079,.057,.054,1.585,205)
   elif i in (2,7,36,52,65):box(u+.599*e,v,13.061,.034,.051,1.598,205)
  box(u+.934*e,-.114,13.936,.932,51.051,.091,191)
  # The narrow catwalk is continuous but its white guard rail has three independent bars.
  for v in np.linspace(-25.491,25.329,26):
   box(u+1.181*e,v,14.763,.049,.058,1.711,127)
   beam((u+.438*e,v,13.258),(u+1.193*e,v,13.909),.063,205)
  for z in [14.33,14.549,14.804,15.536]:box(u+e*1.191,-.081,z,.041,50.916,.053,191 if z>15 else 10)
 # Beam tie, hook carriage and cabin.
 for v in [12.081,-18.943]:beam((-8.47,v,16.709),(8.47,v,16.709),.384,203,.419)
 for v in [-23.451,-19.601]:
  box(0,v,14.546,17.917,.596,.881,203)
  box(0,v,14.935,18.213,.754,.126,205)
  for e in [-1,1]:segment((8.163*e-.177,v,14.351),(8.163*e+.184,v,14.351),.295,8,14)
 box(.0,-21.334,14.764,14.766,4.892,.381,205)
 box(4.071,-21.08,15.578,3.979,1.787,1.631,203)
 for j in range(19):box(2.497+j*.179,-20.148,15.696,.114,.069,.694,8)
 segment((-4.441,-21.326,15.749),(1.913,-21.326,15.749),.786,191,21)
 for j in range(43):
  u=-4.303+j*.139
  segment((u,-21.326,15.749),(u+.063,-21.326,15.749),.808,8,12)
 for u in [-4.173,-.753]:
  for v in [-20.626,-21.994]:segment((u,v,15.671),(u,-21.302,6.193),.034,8,5)
 box(-2.469,-21.302,6.316,4.057,.683,.896,206)
 for x in [-4.187,-.756]:segment((x,-21.79,6.43),(x,-20.857,6.43),.42,191,14)
 line([(-2.442,-21.3,6.02),(-2.442,-21.3,5.649),(-2.153,-21.3,5.31),(-2.223,-21.3,5.019),(-2.469,-21.3,4.942),(-2.78,-21.3,5.25)],.136,8,9)
 box(-7.514,-21.135,9.581,2.929,2.668,1.111,206)
 box(-7.618,-21.18,11.01,2.626,2.372,1.838,112)
 for e in (-1,1):
  for t in [-1,1]:
   box(-7.662+e*1.265,-21.172+t*1.184,11.022,.135,.131,2.201,206)
  for j in range(4):box(-8.998,-22.338+j*.77,11.013,.111,.073,1.918,206)
 box(-7.553,-21.235,11.954,3.252,2.861,.187,206)
 done('箱梁、锥腿、猫道、卷扬机、钢丝绳与司机室',617)
 # Ten individually spaced glyphs, as legible in contiguous shots, not a guessed logo.
 chars='湘潭电化铁路有限公司'
 for j,glyph in enumerate(chars):
  lettering(glyph,*pt(-8.773,21.703-4.186*j,13.084),1.015,1.038,19,az+pi/2,.031,339)
 # The steel wheels sit at 0.212 on two long runway rails, independent of the track.
 for w in [-18.943,12.081]:
  for z,d,h,k in [(.042,.88,.162,71),(.119,.266,.029,191),(.152,.051,.088,189),(.199,.127,.032,134)]:
   box(24.314,w,z,104.117,d,h,k)
  for u in np.arange(-26.398,75.545,1.181):
   for t in (-1,1):box(u,w+.194*t,.137,.128,.103,.086,8)
  for u in [-27.019,75.962]:box(u,w,.463,.661,.679,.777,205);solid(u,w,.661,.679)
 done('大车走行钢梁、车挡与螺栓',183)
 # Deck and grade. The satellite DEM rounds the loading apron into a 1.1 m rise,
 # incompatible with two shared running rails. Cut only those high samples.
 for j in range(117,128):
  for i in range(368,378):
   x=i*25-10200;y=j*25-3350
   u=c*(x-loc[0])+s*(y-loc[1]);w=c*(y-loc[1])-s*(x-loc[0])
   if -49<u<107 and -39<w<49:
    old=station_dem[j,i];h=min(old,loc[2]-.084)
    if h<old-.003:
     adjust.append([j*937+i,round(float(h),4),round(float(old),4)])
     station_dem[j,i]=h
 def apron(u,w):
  fade=max(.0,min(1.,(u+37.)/8,(91-u)/13,(39-w)/15,(w+31)/9))
  return min(0.,(1.-fade)*(slope(u,w)+.048)) if fade>.001 else slope(u,w)+.024
 def pane(u,w):return(u,w,apron(u,w))
 for j in range(32):
  a=-37.21+j*4
  for k in range(14):
   w=-30.47+k*4.983
   plane2([pane(a,w),pane(a+4,w),pane(a+4,w+4.983),pane(a,w+4.983)],201 if k>7 else 202 if j%5 else 190)
 finish('起重钢轨地坪',468)
 for k in range(6):
  u=-22.81+16.88*k
  for t in [-1,1]:
   for j in range(6):
    w=t*(14.72+j*.394)
    if k==0 and t==1:continue
    if t==-1 and k in (1,4):continue
    for i in range(2 if j%5 else 1):
     segment((u-6.711,w,.201+i*.371),(u+6.744,w,.201+i*.371),.189,191 if j%3 else 189,9)
   if not(k==0 and t==1 or t==-1 and k in (1,4)):solid(u,t*15.72,13.4,2.28)
 done('装载堆场',264)
 # Perimeter wall. Model it from the road centre, avoiding crossings and the door.
 a,b=-988.559,-309.556;u,w=-904.669,-387.232
 yaw=math.atan2(w-b,u-a);rc,rs=cos(yaw),sin(yaw)
 def street(x,y,z=0):return (a+x*rc-y*rs,b+x*rs+y*rc,z)
 def z0(x,y):return zroad(*street(x,y)[:2])
 def wallpart(x0,x1,t,h,deep,k,low=0):
  a0=z0(x0,t);b0=z0(x1,t)
  for e in [-1,1]:
   v=t+deep*.5*e
   face([street(x0,v,a0+low),street(x1,v,b0+low),street(x1,v,b0+h),street(x0,v,a0+h)],k)
  face([street(x0,t-deep*.5,a0+h),street(x1,t-deep*.5,b0+h),street(x1,t+deep*.5,b0+h),street(x0,t+deep*.5,a0+h)],k)
  for x,z in ((x0,a0),(x1,b0)):face([street(x,t-deep*.5,z+low),street(x,t+deep*.5,z+low),street(x,t+deep*.5,z+h),street(x,t-deep*.5,z+h)],k)
 for x0,x1 in [(16.4,20.3),(32.146,94.342)]:
  n=int((x1-x0)/3.764)+1
  for j in range(n):
   x=x0+j*(x1-x0)/n;v=x0+(j+1)*(x1-x0)/n
   wallpart(x,v,9.562,2.892,.253,207 if j%6 else 208,-.291)
   wallpart(x,v,9.562,2.971,.384,71,2.836)
   wallpart(x,v,9.562,.246,.294,182,-.173)
   for t in np.linspace(x,v,11)[:-1]:
    p=street(t,9.55,z0(t,9.562)+2.994);box(*p,.039,.371,.045,72,0,yaw)
  coll(*street(.5*(x0+x1),9.56)[:2],x1-x0,.356,yaw)
 finish('货场侧墙与水泥压檐',337)
 # Worn forecourt trace to the apron. Includes the gate, with flush thresholds.
 for i in range(10):
  for j in range(32):
   t=20.59+i*1.124;v=7.67+j*1.151
   def p2(x,y):
    ax,ay,_=street(x,y)
    blend=max(0.,min(1.,(y-12.44)/23.63))
    z=max(z0(x,y)+.034,z0(x,10.116)*(1-blend)+loc[2]*blend+.027)
    return(ax,ay,z)
   floor([p2(x,y)for x,y in ((t,v),(t+1.124,v),(t+1.124,v+1.151),(t,v+1.151))],105)
 finish('门前混凝土衔接口',232)
 # Little gatehouse. Open gates and a walkable tie-in from the crossing.
 X,Y,Z=street(17.43,13.244,0);Z=z0(17.43,13.244)
 coll(X,Y,6.352,4.864,yaw)
 station11['plan'].append(['铁路北货场门房',6.352,4.864,4.021,solids[-1]])
 box(0,0,1.729,6.361,4.871,3.838,181)
 box(0,0,.283,6.407,4.925,.682,180)
 for e in (-1,1):
  polybeam((0,0,4.839),(0,e*2.894,3.714),7.054,.161,133)
  segment((-3.453,e*2.838,3.641),(3.452,e*2.838,3.641),.087,85,7)
  face([(e*3.181,-2.436,3.566),(e*3.181,2.436,3.566),(e*3.181,.0,4.88)],181)
  window(-1.308,e*2.671,2.281,1.927,1.453,4,3,e,True,True,True)
  if e<0:box(1.258,-2.519,1.284,1.392,.186,2.691,48)
  else:window(1.308,2.647,2.298,1.327,1.466,3,3,1,False,True)
 box(3.216,0,2.243,.154,2.689,1.531,112)
 for j in range(7):box(3.321,(j-3)*.414,2.248,.069,.046,1.601,184)
 finish('货场耳房 · 三面观测窗',216,(X,Y,Z),yaw)
 for x in [20.624,31.79]:
  t=9.825;z=z0(x,t)
  point=street(x,t,z+.5*3.438);box(*point,.676,.711,3.571,181,0,yaw)
  box(*street(x,t,z+3.477),.822,.836,.171,71,0,yaw)
  coll(*point[:2],.747,.713,yaw)
  for j in range(9):
   v=t+.513+j*.456
   box(*street(x,v,z+1.324),.068,.064,2.223,135,0,yaw)
  for h in (.359,2.188):box(*street(x,t+2.328,z+h),.086,4.225,.092,135,0,yaw)
  coll(*street(x,t+2.328)[:2],.121,4.361,yaw)
 # Steel shelter above the wall, doubling as a consistent height cue in the shot.
 for x in (34.36,40.21,46.066,51.92,57.77):
  for y in (11.086,15.21):
   z=z0(x,y);p=street(x,y)
   segment((*p[:2],z-.164),(*p[:2],.48),.077,8,8)
   coll(*p[:2],.187,.191)
   for e in [-1,1]:
    polybeam((*p[:2],-.223),street(x+e*1.136,y,.448),.08,.107,8)
    polybeam((*p[:2],.438),street(x+e*2.966,y,.438),.096,.133,8)
 for j in range(163):
  x=31.466+j*.183
  polybeam(street(x,10.131,.521),street(x,16.276,.729),.189,.057,122)
  segment(street(x,10.131,.567),street(x,16.276,.781),.034,49,5)
 for j in range(4):
  row=[street(9+u*69,8.39+j*.431,6.581+j*.44-3.61*u*(1-u))for u in np.linspace(0,1,33)]
  line(row,.016,8,4)
 for x in (9,78):
  i,j,k=street(x,9.06)
  segment((i,j,z0(x,9)),(i,j,8.187),.119,71,8);coll(i,j,.259,.259)
  for y in [6.51,7.396]:box(i,j,y,.133,2.096,.131,8,0,yaw)
 # Shade trees along the aged wall, with exposed grass tufts at the base.
 for j in range(216):
  x=noise(32.95,94.35);y=noise(9.093,9.353)
  p=street(x,y,z0(x,y)-.057)
  sprouts.append([*p,noise(.068,.228)])
 for j in range(12):
  x=noise(65.8,93.37);y=noise(11.6,14.63)
  p=street(x,y,z0(x,y)-.091)
  sprouts.append([*p,noise(3.13,7.74)])
 finish('新旧墙面、压顶、进货门与薄铁皮雨棚',299)
crane11()
