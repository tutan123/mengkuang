"""West service yard studied in the high angle 32/38 s and north end 54 s frames."""
start('46e · 老站西院｜砖木修理房和铁皮棚',legend+' 工棚开间和屋顶高差按两侧航拍推演。电力设施为同类构造参照。')
def shedwork11():
 def one(x,y,w,d,h,r,name,brick=179,roof=122):
  note(name,x,y,w,d,h+r)
  box(x,y,h*.5-.032,w,d,h+.128,brick)
  for s in [-1,1]:
   box(x+s*w/2,y,h*.53,.196,d+.185,h*1.052,181)
   face([(x+s*(w/2+.09),y-d*.5,h-.038),(x+s*(w/2+.09),y+d*.5,h-.038),(x+s*(w/2+.09),y,h+r)],brick)
   window(x+s*w*.303,y+s*(d*.5+.221),h*.547,1.35,1.67,4,4,s,True,True)
   full=w+1.064;N=int(full/.263)
   for j in range(N):
    t=x-full/2+(j+.5)*full/N
    u=(t,y,h+r+.127);v0=(t,y+s*(d*.5+.485),h+.059)
    k=roof if j%34<17 else 71
    polybeam(u,v0,full/N+.005,.103,k)
    line([Vector(u)+Vector((0,0,.059)),Vector(v0)+Vector((0,0,.059))],.029,k,5)
   polybeam((x-w/2-.51,y+s*(d*.5+.418),h-.012),(x+w/2+.51,y+s*(d*.5+.418),h-.012),.117,.178,191)
   for j in range(int(w/3.951)):
    t=x-w*.5+2.086+j*3.951
    if abs(abs(t-x)-w*.303)<1.643:continue
    if j!=2 or w<18:window(t,y+s*(d*.5+.212),h*.532,1.619,1.703,4,4,s,False,True)
    else:
     box(t,y+s*(d*.5+.103),1.44,1.651,.21,2.834,48)
     box(t,y+s*(d*.5+.25),1.444,.064,.12,2.803,9)
  segment((x-w*.5-.592,y,h+r+.197),(x+w*.5+.587,y,h+r+.197),.124,71,9)
  for s in [-1,1]:
   box(x+s*(w*.5+.116),y,h*.51,.083,1.551,1.586,8)
   box(x+s*(w*.5+.169),y,h*.51,.043,1.421,1.426,198)
   for a in [-.367,.0,.367]:
    box(x+s*(w*.5+.221),y+a,h*.51,.046,.036,1.411,191)
    box(x+s*(w*.5+.221),y,h*.51+a,.046,1.411,.042,191)
 one(*(estimates[k]for k in ('houseX','houseY','houseL','houseW','houseH','housePeak')),'砖木修理房')
 one(72.9,6.31,7.023,4.39,3.78,1.09,'小库房',182,3)
 one(62.9,25.41,10.78,5.11,4.348,1.08,'检修值班房',181,122)
 note('门房',-5.42,29.487,7.131,3.171,3.324)
 box(-5.42,29.487,1.589,7.131,3.171,3.367,182)
 box(-5.42,29.487,3.37,7.666,3.714,.183,123)
 window(-3.476,31.264,1.571,1.63,1.611,3,3,1,True,True)
 box(-6.792,31.146,1.311,1.62,.38,2.593,31)
 for s in [-1,1]:box(-6.792+s*.392,31.341,1.94,.663,.096,.863,198)
 # weathered industrial store, rail cut-offs, workshop lean-to
 box(-16.39,11.598,1.94,4.196,5.28,3.897,181)
 box(-16.39,11.598,3.841,4.498,5.614,.175,110)
 wall(-16.39,11.598,4.31,5.27)
 for i in range(13):
  x=-18.423+i*.34
  box(x,11.598,3.981,.035,5.614,.062,7)
 for j in range(9):
  x=-18.622+j*.146
  line([(x,11.24,.043),(x,12.23,3.886)],.04,31 if j%2 else 189,7)
 for j in range(12):
  x=69.1+j*.31
  for q in range(int(2+.65*sin(j))):box(x,2.992,.187+q*.176,.195,5.147,.141,189)
 end('西侧人字坡、库房、门房与堆场',449)
 # Long red shelter follows a curved spur back to the goods siding.
 for j in range(34):
  x=28.32+j*.83;t=track(x,6);u=x+.838;w=track(u,6)
  for s in [-1,1]:
   p=(x,t,6.162);q=(x,t+s*3.136,5.373)
   face([p,q,(u,w+s*3.136,5.373),(u,w,6.162)],133 if j%6 else 85)
   for a in [.0,.204,.416,.616]:
    y=track(x+a,6)
    segment((x+a,y,6.172),(x+a,y+s*3.134,5.411),.044,84,5)
   if j%5==0:
    y=t+s*2.5
    segment((x,y,-.043),(x,y,5.56),.078,191,9)
    segment((x,y,4.332),(x,t+s*1.243,5.739),.047,189,6)
    wall(x,y,.183,.179)
    polybeam(p,q,.08,.107,191)
  if j%5==0:segment((x,t-2.872,5.3),(x,t+2.872,5.3),.065,8,7)
 for s in [-1,1]:
  path=[(x,track(x,6)+s*3.112,5.338)for x in np.arange(28.2,56.6,1.6)]
  line(path,.081,85,6)
 # Upper yard boundary wall, split near the service crossing.
 for j in range(-5,13):
  x=j*4.79;y=47.3-.177*x
  for h,d,c in [(1.029,2.146,182),(2.13,.11,71)]:box(x,y,h,4.917,.31,d,c,0,-.175)
  box(x-2.341,y+.423,1.117,.462,.424,2.285,180,0,-.175)
  wall(x,y,4.901,.356,-.175)
 box(32.5,13.7,.552,.673,1.479,1.031,191,0,.19)
 # Old tank and steel retaining hoops
 segment((26.35,13.231,1.331),(31.88,13.231,1.331),.882,32,19)
 wall(29.106,13.23,5.74,1.84)
 for x in [26.33,27.419,30.468,31.913]:
  segment((x,13.231,1.331),(x+.132,13.231,1.331),.897,191,18);box(x,13.231,.351,.239,1.41,.683,71)
 for a in [-1,1]:polybeam((29.1,13.13,3.186),(29.1,13.137+1.52*a,2.713),5.81,.091,184)
 for x in [26.44,31.76]:
  for y in [12.21,14.17]:segment((x,y,.0),(x,y,2.938),.045,8,6)
 end('西院 · 红棚、退役罐与矮围墙',406)
 # A service crane, an old gantry for material loading and poles spanning the walk.
 for i in range(2):
  x=36.163+i*3.122;y=14.582
  segment((x,y,.0),(x,y,11.287),.113,71,9)
  wall(x,y,.241,.241)
  for j in range(3):
   box(x,y,7.986+j*1.37,.134,2.546,.104,8)
   for s in [-1,1]:
    for t in range(3):box(x,y+s*.972,8.074+j*1.37+t*.09,.197,.201,.043,4)
 box(37.713,14.583,3.785,2.683,1.645,1.941,135)
 for j in range(13):box(36.532+j*.19,14.596,3.798,.119,1.903,1.814,62)
 box(37.711,14.583,2.65,3.72,1.93,.217,8)
 for i in range(4):
  x=-32.21+i*31.37
  y=-8.1
  if i!=1:
   segment((x,y,.04),(x,y,8.011),.066,8,9)
   wall(x,y,.17,.17)
   for j in range(2):segment((x,y,7.53+j*.431),(x,y-.732,7.53+j*.431),.032,191,7)
 for u in [0,.47]:
  line([(-31.986+62.347*t,-8.29-u,7.731+u-.89*4*t*(1-t))for t in np.linspace(0,1,27)],.014,8,5)
 line([(-6.14+62.51*t,-6.553-.471*t,5.03+.544*t-.791*4*t*(1-t))for t in np.linspace(0,1,24)],.014,8,5)
 end('横担、陶绝缘子和老电缆',162)
shedwork11()
