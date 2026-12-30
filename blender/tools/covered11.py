"""Open market sheds. The outer silhouette comes from aerial 221006 13–14.
Individual counters, roof structure and surveyed GBA parcel splits are inferred."""
refFruit='221006｜13.18 和 14.26 秒的屋面、46.74 至 48.38 秒的摊棚。保留屋面间窄缝与次通道。棚下货品与场内摊位为推演，雨中视频的另一组门廊另行校对。'
fruitQ=json.loads((R/'tools/fruit11.json').read_text('utf8'))
marketPeople11=[];marketShade11=[]
def qDisplay(x,y,a,i,act=0):
 marketPeople11.append([round(x,4),round(y,4),round(a,4),i,act])
def qShade(x,y,a,w,d,k=.361):
 marketShade11.append([float(x),float(y),float(a),w,d,k])
def qStripFloor(x,y):
 return max(qGround(x,y)+.084,6.313-.0321*(y+572.)-.014*(x+126.),6.61-.048*(y+588.317) if y< -588.317 else 5.926)
def qAt(x,y):
 return qStripFloor(x,y)+.005
def qStand(x,y,a=0,m=72):
 z=qAt(x,y)
 box(x,y,z+.544,.871,1.013,1.175,m,0,a)
 coll(x,y,.872,1.014,a)
def qGate(x,y,h=1.12):
 z=qAt(x,y)
 box(x,y,z+.056,.24,.245,.142,8)
 segment((x,y,z),(x,y,z+h+.037),.062,8,9)
 for i in range(4):
  u=(i+.381)*h*.25
  segment((x,y,z+u),(x,y,z+u+.104),.065,79,9)
 coll(x,y,.14,.142)
def qKiosk(x,y,w,d,h,a=0,side=0):
 z=qAt(x,y)
 # The payment desk is recessed behind its two door posts. Separate curtain/shutter.
 for j in [-1,1]:
  box(x+j*w*.491,y,z+h*.5-.376,.114,d,h+.75,105)
  box(x+j*w*.477,y+d/2,z+h*.5,.184,.112,h,127)
 box(x,y-d*.491,z+h*.5-.363,w,.158,h+.729,128)
 box(x,y+d*.5-.313,z+h*.5,w-.092,.159,h,6 if side else 113)
 if side:
  for zz in np.arange(.051,h-.016,.189):box(x,y+d*.5-.211,z+zz,w-.2,.048,.026,146)
 else:
  for u in np.arange(x-w*.5+.18,x+w*.5,.781):box(u,y+d*.5-.202,z+h*.5,.058,.099,h,116)
  box(x,y+d*.5-.21,z+1.971,w,.103,.06,116)
 box(x,y,z+h,w+.487,d+.753,.187,224)
 box(x,y+d*.5+.367,z+h-.04,w+.442,.121,.284,223)
 coll(x,y,w,d)
def marketFrameQ():
 start('48d · 集市｜六排通风棚与前排瓦房',refFruit)
 # Footprints that were extracted as whole downtown blocks are now divided into
 # individual rows and internal passages. Retain the far wing beyond the sheds.
 for code in '138EC60FD 9B6D6AFFA 9047D41FC 25A38F02B EE274C8CC'.split():
  splits11[k11(code)]=[]
 # The paved apron abuts the basketball ramp without overlapping the central court.
 for bounds in [(-151.3,-107.315,-649.133,-584.071),(-107.315,-81.662,-649.133,-585.166),(-151.3,-116.579,-584.071,-550.822),(-116.579,-100.129,-584.071,-578.63),(-81.662,-58.296,-596.66,-584.854)]:
  qPaving(*bounds,qStripFloor,129 if bounds[0]==-107.315 else 68,1.599,1.869,True,True)
 finish('集市｜铺地与转弯口',584)
 # Most of the block is a light vented roof. k values are reused between aisles.
 plans=[
  (-93.56,11.16,-593.558,-641.015,13.217,221,'9047D41FC'),
  (-102.591,4.086,-593.163,-639.745,13.386,253,'EE274C8CC'),
  (-111.692,9.396,-593.374,-640.406,13.254,221,'25A38F02B'),
  (-122.512,6.842,-592.758,-637.167,13.371,224,'9B6D6AFFA'),
  (-132.452,8.695,-592.915,-610.32,12.952,221,'138EC60FD'),
  (-131.681,6.441,-612.215,-631.146,12.712,253,'9B6D6AFFA')]
 for i,(x,w,west,east,h,mat,code)in enumerate(plans):
  tag='集市 '+str(i+1)+' 号棚'
  dy=west-east
  a=dy*.5;H=.324+w*.0336
  rows=max(4,round(dy/4.687))
  t=np.linspace(east+.54,west-.54,rows+1)
  def sh(u,y,o=0):return x+u*w*.5,y,h+o+.318*(west-y)/dy-H*abs(u)+.027*sin(37*u+2*y)
  # Off-white fibre cement sheets with narrow vent slits, a returned eave and
  # flashing on the camera-facing edge. Stitch patched red cloth across walkway.
  for r in range(2):
   k=1 if r else -1
   for j in range(rows):
    f0=west-j*dy/rows;f1=f0-dy/rows
    split=5 if w>6 else 3
    for m in range(split):
     u=k*m/split;v0=k*(m+1)/split
     tint=mat if qRng.random()>.224 else qRng.choice([224,221,225,253])
     face([sh(u,f0),sh(v0,f0),sh(v0,f1),sh(u,f1)],tint)
    face([sh(k,f0),sh(k,f1),sh(k,f1,-.157),sh(k,f0,-.157)],253)
    for yq in [f1+.079,f0-.085]:
     segment(sh(0,yq,.019),sh(k,yq,.019),.024,250,5)
   for u in [.281,.638,.961]:
    line([sh(k*u,yq,-.071)for yq in t],.036,191,5)
   face([sh(0,west-.021),sh(k,west-.021),sh(k,west-.021,-.316),sh(0,west-.021,-H-.303)],223 if i else 225)
   face([sh(0,west),sh(k,west),sh(k,west+.421,-.322),sh(0,west+.421,-.338)],223 if i else 225)
  line([sh(0,yq,.019)for yq in t],.06,116,6)
  # Surveyed obstacles are steel posts rather than an impassable exterior shell.
  for j,y1 in enumerate(t):
   for s in [-1,1]:
    X=x+s*(w*.5-.232)
    z=qAt(X,y1);z1=sh(s,y1)[2]-.134
    segment((X,y1,z-.163),(X,y1,z1+.162),.087,191,8)
    coll(X,y1,.217,.189)
    box(X,y1,z+.382,.27,.277,.852,82)
    box(X,y1,z+.813,.31,.312,.063,116)
    segment((X,y1,z1-.882),(X-s*.946,y1,z1),.044,191,6)
    segment((X,y1,z1),sh(0,y1,-.103),.068,191,6)
    for u in [.291,.602]:
     segment((X-u*(X-x),y1,z1),sh((1-u)*s,y1,-.076),.029,146,5)
   z1=sh(1,y1)[2]-.127
   box(x,y1,z1,w,.106,.117,191)
   segment((x,y1,z1),sh(.0,y1,-.067),.057,146,5)
   if j%2:
    box(x,y1,z1-.431,1.328,.167,.081,116)
    box(x,y1,z1-.476,1.236,.152,.041,23)
    for s in [-1,1]:
     segment((x+s*.362,y1,z1-.039),(x+s*.362,y1,z1-.431),.014,9,4)
    lightmap.append([x,float(y1),z1-.548,.791,.827,.83,4.648])
   qShade(x,y1,0,w*.671,3.186,.279)
  for j in range(rows):
   if j==1 or j==rows-2:continue
   y1=(t[j]+t[j+1])*.5
   wd=min(1.488,w*.365)
   d=(t[j+1]-t[j])-.144
   if i==1:wd=1.611
   z=qAt(x,y1)
   box(x,y1,z+.221,wd,d,1.013,226)
   box(x,y1,z+.784,wd+.125,d+.024,.129,128)
   floorPts=[[x+wd*.5*a0,float(y1+d*.5*b0)]for a0,b0 in [(-1,-1),(1,-1),(1,1),(-1,1)]]
   splits11[k11(code)].append(floorPts)
   coll(x,y1,wd+.062,d+.041)
  finish(tag+'｜柱网、灯管与水泥摊台',411)
  # Repaired cross strip and intermittent skylights, visible as the red runs in the flights.
  for j,u1 in enumerate([-607.411,-615.031,-624.086]):
   if not east+.61<u1<west-1. or i+j not in [0,2,3,4,5,10]:continue
   W1=1.837 if i%3 else 3.86
   X1=lambda u: u1+.731*cos(2.94*u+i)+.607*u
   grid([[sh(u,X1(u)+W1*t0,.091+.078*sin(pi*t0)+.046*sin(13*u))for u in np.linspace(-1,1,23)]for t0 in np.linspace(-.469,.474,6)],222)
   if i and i!=5:
    other,ow=plans[i-1][:2]
    ax=x+.5*w;bx=other-.5*ow
    y1=X1(1)
    grid([[(ax+(bx-ax)*t0,y1+b0*W1,h-H-.12-.553*sin(t0*pi))for t0 in np.linspace(0,1,9)]for b0 in [-.501,.51]],222)
  finish(tag+'｜修补篷布',603)
 # Retain the six-sided western end with its service hut, breezeway and extra pitch.
 for j in range(3):
  x=-139.293-3.693*j;y=-601.017
  qKiosk(x,y,3.66,11.77,3.167,side=j!=1)
  splits11[k11('138EC60FD')].append([[x+1.834*u,y+5.912*t]for u,t in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 for j in range(5):
  a=-127.68+j*2.324
  b=-657.47-(j-2)*1.458
  qKiosk(a,b,2.276,19.66,4.532,side=True)
  splits11[k11('9B6D6AFFA')].append([[a+1.14*u,b+9.83*t]for u,t in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 finish('集市｜西侧后门与东侧小楼',570)
 # The long, low wall with dark grey roof and pale advertising boards.
 x1=-137.731;x2=-92.871;ym=-590.503
 blockmass11(k11('9047D41FC'),x1,x2,ym-2.154,ym+1.993,6.137,10.638,207)
 for s in [-1,1]:
  face([(x1-.481,ym,11.276),(x2+.482,ym,11.276),(x2+.482,ym+s*2.409,10.611),(x1-.481,ym+s*2.409,10.611)],253)
  box((x1+x2)*.5,ym+s*2.371,10.563,x2-x1+.91,.088,.168,191)
 for x in np.arange(x1+.1,x2-2,2.13):
  segment((x,ym+2.359,10.564),(x,ym+1.944,10.207),.041,58,6)
 box((x1+x2)*.5,ym+2.009,7.151,x2-x1,.109,.602,228)
 for i in range(6):
  x=-97.323-i*6.302
  box(x,ym+2.052,8.637,5.464,.07,1.923,127)
  box(x,ym+2.094,8.644,5.399,.031,1.842,[141,73,141,141,73,57][i])
  box(x,ym+2.138,7.98,5.215,.053,.132,[57,77,57,57,77,77][i])
  if i%3==1:
   box(x+1.802,ym+2.162,8.775,1.21,.049,1.123,140)
   lettering('绿色生活',x-.765,ym+2.177,8.93,2.321,.342,135,0,.012,82)
   lettering('爱护环境',x-.809,ym+2.18,8.436,1.961,.213,135,0,.012,82)
  else:
   box(x+2.297,ym+2.136,9.106,.316,.052,.583,16)
   for j in range(4):box(x-1.696+j*.441,ym+2.152,8.546,.034,.058,.357,10)
 box(-136.88,-587.887,10.921,4.79,.188,.723,16)
 lettering('文明新风',-136.88,-587.756,10.942,2.383,.461,19,0)
 finish('瓦檐长墙、收边与公益栏',414)
marketFrameQ()
