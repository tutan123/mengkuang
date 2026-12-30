"""Courtyards, paved lanes and tree pits following the real house rows.
Mapped road triangles, surveyed footprints and accessible doors have priority.
Vernacular micro-landscaping is an interpretation of the footage.
"""
start('39e · 家属院｜入户支路、花池、树荫和邻里设施','220957 第 15、20、22 秒与 221006 第 11、16 秒。按实有门面、原路面和邻房净宽补画，过道、树穴和坐凳实际位置待核。')
from collections import defaultdict
space11=defaultdict(list);tree11=defaultdict(list);stroll11=[];chairs11=[];heroBikes11=[];skipPlants11=[]
def zone11(x,y):return (int(x//13),int(y//13))
def zoneadd11(data,x1,y1,x2,y2,o,d=1.8):
 for i in range(math.floor((x1-d)/13),math.floor((x2+d)/13)+1):
  for j in range(math.floor((y1-d)/13),math.floor((y2+d)/13)+1):data[(i,j)].append(o)
def saveTree11(x,y,h):
 if h<2.35:return
 zoneadd11(tree11,x,y,x,y,(x,y,h),min(6.7,.26*h+3.2))
def nearTree11(x,y,r=.49):
 return any((x-u)**2+(y-t)**2<(r+.022*h)**2 for u,t,h in tree11[zone11(x,y)])
def farWall11(x,y,r=.4,skip=None):
 for k,poly in space11[zone11(x,y)]:
  if skip and k==skip:continue
  ins=False
  for ring in poly:
   X,Y=ring[-1]
   for u,b in ring:
    t=X-u;d=Y-b
    w=max(0,min(1,((x-u)*t+(y-b)*d)/(t*t+d*d or 1)))
    if (u+w*t-x)**2+(b+w*d-y)**2<r*r:return False
    if (Y>y)!=(b>y)and x<u+t*(y-b)/d:ins=not ins
    X,Y=u,b
  if ins:return False
 return True
def protect11(k,poly):
 u=[p[0]for p in poly[0]];b=[p[1]for p in poly[0]]
 zoneadd11(space11,min(u),min(b),max(u),max(b),(k,poly))
for key,row in ring11.items():
 x,y,_=survey11[key]['loc']
 if key in hide11 or abs(x+321)>759 or abs(y+568)>691:continue
 if row and row[0]:protect11(key,row)
for poly in solids:
 if abs(poly[0][0]+320)<790 and abs(poly[0][1]+590)<633:protect11('solid',[poly])
from terrain11 import arr
baseveg11=arr(read('v4/map/terrain.js')['veg'])
g11=baseveg11[(abs(baseveg11[:,0]+338)<728)&(abs(baseveg11[:,1]+533)<688)&(baseveg11[:,3]>2.26)]
for X,Y,Z,H in g11.tolist()+read('v7/map/scene.js')['plants']:
 saveTree11(X,Y,H)
def blockedSoil11(x,y):
 return kernel(x,y,True)[1]not in [-1,70,71]
def shrub11(x,y,sz=.67,solid=False):
 if not farWall11(x,y,.146)or blockedSoil11(x,y):return
 plant11(x,y,sz,zroad(x,y)+.013)
def tuck11(x,y,sz):
 if not farWall11(x,y,1.291)or blockedSoil11(x,y) or nearTree11(x,y,3.57):return False
 if abs(x-119.36)<25 and abs(y+1019)<31:return False
 if abs(y-axis(x))<5.74 and abs(x+335)<584:return False
 z=zroad(x,y)
 plant11(x,y,sz,z+.027);saveTree11(x,y,sz)
 beds.append([x,y,U(-pi,pi),U(.691,1.135),U(.624,1.126),.387])
 return True
def putseat11(x,y,a,s=1.):
 z=zroad(x,y)
 mark=len(v)
 # Fastened slats, joints and two return legs.
 for side in [-1,1]:
  u=side*.717*s
  for d in [-1,1]:
   X,Y=coords11(u,d*.174,(x,y,0),a);q=zroad(X,Y)-z
   if q>.336:q=.308
   box(u,.174*d,(.4+q)*.5-.036,.083,.081,.49-q,8)
  box(u,0,.381,.081,.491,.083,8)
  segment((u,-.176,.352),(u,-.29,.853),.033,9)
 for j in range(5):
  box(0,(j-2)*.099,.441,1.92*s,.085,.05,pick([31,89,58]))
 for j in range(3):
  box(0,-.224-j*.024,.592+.119*j,1.87*s,.044,.092,89)
  for side in [-.717,.717]:segment((side*s,-.221-j*.024,.592+.119*j),(side*s,-.196-j*.024,.592+.119*j),.012,7,5)
 to_site11(mark,(x,y,z),a);coll(x,y,1.921*s,.547,a)
 protect11('bench',[solids[-1]]);chairs11.append([x,y,z,a])
def yardlight11(x,y,a):
 z=zroad(x,y)-.02;mark=len(v)
 segment((0,0,0),(0,0,3.713),.052,8,8)
 segment((0,0,0),(0,0,.41),.096,8,8)
 segment((0,0,3.702),(0,.468,3.702),.03,8)
 segment((0,.417,3.562),(0,.417,3.747),.118,8,7)
 segment((0,.417,3.431),(0,.417,3.561),.111,22,7)
 segment((0,.413,3.412),(0,.413,3.443),.143,8,7)
 for i in range(3):segment((0,0,.65+i*.153),(0,0,.73+i*.153),.055,79,8)
 to_site11(mark,(x,y,z),a);coll(x,y,.13,.13,a)
 lightmap.append([*transform(0,.416,3.481,(x,y,z),a),.729,.618,.398,5.131])
def rubbish11(x,y,a):
 mark=len(v)
 for i in range(2):
  m=[18,26][i];u=(i-.5)*.616
  for n in [-1,1]:segment((u+.211*n-.026,-.176,.103),(u+.211*n+.026,-.176,.103),.094,41,10)
  box(u,0,.514,.497,.481,.783,m)
  box(u,0,.898,.528,.52,.055,9)
  box(u,-.065,.946,.524,.596,.051,m)
  box(u,.041,.348,.541,.491,.05,m)
  box(u,.247,.638,.176,.032,.179,10)
 to_site11(mark,(x,y,zroad(x,y)),a)
 coll(x,y,1.163,.568,a);protect11('bins',[solids[-1]])
def weatherbox11(x,y,a,w=2.18):
 mark=len(v)
 for sign in [-1,1]:
  box(sign*w*.452,0,1.102,.064,.074,2.216,6)
  box(sign*w*.452,0,.098,.141,.141,.293,7)
 box(0,.021,1.454,w,.094,1.186,17)
 box(0,.088,1.454,w-.067,.064,1.109,73)
 box(0,-.036,2.056,w+.251,.425,.094,110)
 for j in range(5):
  X=w*(j-2)*.176
  H=U(.407,.573)
  plate11(X,.127,1.478,w*.155,H,pick([4,54,10,19,40]))
  plate11(X,.132,1.478+H*.359,w*.126,.052,16)
  for k in range(6):plate11(X,.135,1.411+H*(k-2.6)*.091,w*U(.073,.127),.013,8)
 to_site11(mark,(x,y,zroad(x,y)),a)
 coll(x,y,w,.142,a);protect11('notice',[solids[-1]])
def sewer11(x,y,a):
 z=zroad(x,y)+.075;r=.284
 X,Y=coords11(.2,0,(x,y,0),a);U0,V0=coords11(0,.2,(x,y,0),a)
 sx=(zroad(X,Y)+.075-z)*5;sy=(zroad(U0,V0)+.075-z)*5
 def pos(u,t):return transform(u,t,sx*u+sy*t,(x,y,z),a)
 for R0,R1,depth,m in [(.296,.325,0,3),(.279,.296,.008,9),(.0,.279,.009,62)]:
  if R0==0:
   face([pos(R1*cos(j*tau/20),R1*sin(j*tau/20))for j in range(20)],m)
  else:
   for j in range(20):
    face([pos(R*cos(q*tau/20),R*sin(q*tau/20))for R,q in [(R0,j),(R1,j),(R1,j+1),(R0,j+1)]],m)
 for i in range(-3,4):
  d=math.sqrt(.061-(i*.061)**2);p0=pos(i*.061,-d);p1=pos(i*.061,d)
  segment(p0,p1,.006,8,4)
def court11(k,edge,focus,old=False):
 w,a,p=edge;half=w*.5
 off=.01
 try:
  mode=hero11[k[3:]]
 except KeyError:mode=None
 def point(u,v0):return coords11(u,v0,p,a)
 def G(u,v0):return zroad(*point(u,v0))
 def at(u,v0):return kernel(*point(u,v0),True)[1]
 def free(u,v0,r=.272):
  x,y=point(u,v0)
  return farWall11(x,y,r)
 def clear(u,v0,r=.741):return free(u,v0,r)and not nearTree11(*point(u,v0),r)
 def cull(u,v0):
  return not free(u,v0,.126)or at(u,v0)not in [-1,70,71]
 doors=[]
 for key,x,y,z,r,width,pr in doors11:
  if key!=k or abs(r-a)>.01:continue
  doors.append((x-p[0])*cos(a)+(y-p[1])*sin(a))
 if not doors:return
 show=focus or old
 steps=np.linspace(-half+.517,half-.517,max(4,math.ceil(w/1.47)+1))
 def slab(u,x,y,b,m,t=.041):
  q=[(*point(l,h),G(l,h)+t)for l,h in [(u,y),(x,y),(x,b),(u,b)]]
  if max(a[2] for a in q)-min(a[2]for a in q)>.517:return
  floor(q,m,walk=show)
 def link(u,x,y,b,m,r=.039,raise0=.0):
  start=(*point(u,y),G(u,y)+raise0)
  end=(*point(x,b),G(x,b)+raise0)
  if abs(start[2]-end[2])<.554:segment(start,end,r,m,5)
 def away(x,min0=1.49):return all(abs(x-u)>min0 for u in doors)
 def freebar(u,w,y):return all(clear(u+t*w,y,.343)for t in [-.52,-.29,0,.29,.52])
 gaps=[]
 for s,t in zip(steps,steps[1:]):
  u=(s+t)*.5
  if cull(u,1.281):gaps.append(0);continue
  gap=next((d-.32 for d in [2.15,2.828,3.837,4.798,5.93,7.23,8.83] if cull(u,d)),9.93)
  gaps.append(gap)
 gap=np.median(gaps)
 if gap<1.6:return
 broad=gap>=6.286 and show
 # The threshold path stops at the actual pavement, or opens into a shared central path.
 outer=6.81 if old else 5.685 if broad else min(gap,3.613) if show else 2.376
 if k=='HL-CE83BF323':outer=3.051
 if k=='HL-7F9DDDF08':outer=4.311
 border=2.459 if not old else 3.542
 points=[]
 for j,(s,t) in enumerate(zip(steps,steps[1:])):
  end=min(outer,gaps[j])
  if end<1.1:continue
  u=(s+t)*.5
  paved=not away(u,1.197)
  y0=.284
  if not show:
   if paved:slab(s,t,y0,end,129,.034)
   elif j%2==0:
    for i in range(4):
     x=U(s,t);y=U(1.31,end)
     if free(x,y,.265):shrub11(*point(x,y),U(.297,.641))
   continue
  # Fine steps minimize overhang across changing terrain. Low edging wall has open gates.
  slab(s,t,y0,.89,105)
  if end>1.151:
   slab(s,t,.89,min(end,border),129 if paved or not broad else 67,.045)
  if end>border+.232:
   for m0,n0 in [(border,border+1.59),(border+1.59,end)]:
    if n0-m0<.15 or m0>end-.12:continue
    slab(s,t,m0,min(n0,end),129,.048)
   if gap>4.31 and end>border+1.371 and clear(u,border+.876,.28):points.append(point(u,border+.876))
  if not paved and end>border+.08 and broad:
   link(s,t,border-.038,border-.038,105,.089,.091)
   link(s,t,border-.038,border-.038,1,.051,.159)
   for m in range(4):
    x=U(s+.051,t-.051);y=U(1.18,border-.273)
    if away(x,1.24)and not nearTree11(*point(x,y),.23):shrub11(*point(x,y),U(.317,.867))
   for m in range(4):
    x=U(s,t);y=U(1.01,border-.24)
    if away(x,1.21):shrub11(*point(x,y),U(.141,.316))
  if end>3.51:
   link(s,t,end-.148,end-.148,3,.022,.052)
   if j%3==0:
    link(s,s,border+.021,end-.126,3,.007,.049)
    if j%6==3 and end>4.972:
     X,Y=point(s+.631,end-.749)
     if free(s+.631,end-.749):sewer11(X,Y,a)
  if paved:
   if end>border:
    link(s,t,.94,.94,3,.024,.047)
   if abs(u-doors[0])<.9:beds.append([*point(u,1.68),a,1.373,.637,.219])
  if j%7==2 and end>=2.256 and not paved and clear(u,1.804):yardlight11(*point(u,1.82),a)
 if not show:return
 if points and len(points)>4:
  entry=points[0]
  for pt in points[1:]:
   if math.dist(entry,pt)>12.4:
    stroll11.append([*entry,*pt]);entry=pt
  if math.dist(entry,points[-1])>7.11:stroll11.append([*entry,*points[-1]])
 # Give trees a biologically plausible mature crown clearance and avoid every entrance.
 freq=7.65 if old else U(6.69,10.579)
 for xi,x in enumerate(np.arange(-.5*w+2.278,.5*w-1.045,freq)):
  y=outer+U(.749,1.413) if broad else (3.748 if gap>4.3 else 1.768)
  if not away(x,1.87) or not clear(x,y,1.26):continue
  X,Y=point(x,y)
  if not tuck11(X,Y,U(6.861,10.408) if broad else U(4.8,6.31)):continue
  for j in range(12):
   A=U(0,tau);R0=U(.248,.868)
   shrub11(X+R0*cos(A),Y+R0*sin(A),U(.163,.626))
  if not broad:continue
  for j in range(4):
   theta=.5*pi*j
   link(x+cos(theta)-sin(theta),x+cos(theta)+sin(theta),y+sin(theta)+cos(theta),y+sin(theta)-cos(theta),3,.079,.112)
 if broad:
  for j,x in enumerate(np.linspace(-half+4.47,half-4.082,max(2,int(w/8.816)))):
   y=outer-.659
   if not away(x,1.961)or not freebar(x,2.965,y) or cull(x,y):continue
   if j%5==0:
    weatherbox11(*point(x,y),a+pi)
   elif j%5==1:
    putseat11(*point(x,y),a+pi)
   elif j%5==2 and not old:
    rubbish11(*point(x,y),a+pi)
   else:
    for h in [-.377,.37]:
     if not clear(x+h,y,.611):continue
     X,Y=point(x+h,y)
     heroBikes11.append([X,Y,a+U(.917,1.431)])
     coll(X,Y,1.479,.417,a+1.16)
 # Smaller footprints stay navigable through all four approaches.
 finish(k+' · 里弄、树池与坐凳',172)
random.seed(9259)
for k,pos in [('8980442F1',(-317,-619)),('8643F5023',(-10,-447)),('480A8EFE4',(-552,-350))]:
 court11(k11(k),best_edge11(k11(k),pos),True,True)
for key,x0,y0,a,w,H,d in facades11:
 if key[3:]not in hero11 and key not in registered11 and key not in verified11:continue
 if key[3:] not in hero11 and key in exclude11:continue
 focus=key[3:]in hero11 or key in verified11
 if not focus and not 12<w<66:continue
 if v:finish('院角 · 绿荫与入户小径',134)
 court11(key,(w,a,(x0,y0,0)),focus)
finish('院角 · 绿荫与入户小径',134)
print('court stats',len(stroll11),len(chairs11),len(heroBikes11),'extra plants',len(sprouts),flush=True)
