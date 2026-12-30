"""South Square. Local x follows the road, y follows the light spine on the 10 m raster.
The proxy axis is tied to a recorded POI. No measured mine machinery coordinates are claimed.
"""
from math import atan2,hypot
pt11=(742.94,-880.02,0);pa11=-.14
def park_point(x,y,z=0):return transform(x,y,z,pt11,pa11)
def pg(x,y):return ground(*park_point(x,y)[:2])
def make11(name,far):finish(name,far,pt11,pa11)
def barrier11(x,y,w,d,az=0):coll(*park_point(x,y)[:2],w,d,pa11+az)
def park_tree(x,y,h,z=None):
 if z is None:z=pg(x,y)-.043
 sprouts.append([round(float(k),3)for k in (*park_point(x,y,z),h)])
def pf(t,k,walk=True):
 if walk:
  for i in range(1,len(t)-1):
   tops.append([[round(float(c),5)for c in park_point(*t[j])]for j in [0,i,i+1]])
 face(t,k)
def quad11(x,y,a,b,z,k,walk=False):
 pf([(x,y,z),(a,y,z),(a,b,z),(x,b,z)],k,walk)
def skirt11(x,y,a,b,z,d,h,k):
 w=hypot(a-x,b-y);az=atan2(b-y,a-x)
 box((x+a)*.5,(y+b)*.5,z,w,d,h,k,rot=az)
def treads(x0,x1,y0,y1,h0,h1,n,k=81,kerb=0):
 for j in range(n):
  a=y0+(y1-y0)*j/n;b=y0+(y1-y0)*(j+1)/n
  u=h0+(h1-h0)*j/n;z=h0+(h1-h0)*(j+1)/n
  quad11(x0,a,x1,b,z,k,True)
  face([(x0,a,u-.024),(x1,a,u-.024),(x1,a,z),(x0,a,z)],3 if k==81 else 85)
  if kerb:quad11(x0,a,x1,a+.035,z+.004,kerb)
 for x in [x0,x1]:
  face([(x,y0,h0+.04),(x,y1,h1+.05),(x,y1,h0-1.66),(x,y0,h0-1.66)],3 if k==81 else 85)
def rail11(a,b,h=.99,k=84,studs=3):
 x,y,z=a;u,w,t=b
 n=max(1,round(math.dist(a,b)/1.43))
 for d in [.102,h*.45,h]:
  segment((x,y,z+d),(u,w,t+d),.034 if d==h else .024,k,6)
 for j in range(n*studs+1):
  q=j/n/studs
  r=.032 if not j%studs else .012
  A=x+(u-x)*q;B=y+(w-y)*q;H=z+(t-z)*q
  box(A,B,H+h*.5,2*r,2*r,h+.034,k)
def bench11(x,y,z,a):
 def place(t,d,h,w,v,b,k):
  r,s,c=transform(t,d,h,(x,y,z),a)
  box(r,s,c,w,v,b,k,rot=a)
 for side in [-1,1]:
  for e in [-1,1]:place(side*.71,e*.185,.218,.074,.082,.433,8)
  place(side*.708,0,.41,.082,.567,.056,8)
  place(side*.71,.255,.66,.057,.057,.54,8)
  place(side*.764,.03,.666,.052,.537,.067,8)
  place(side*.764,-.191,.56,.049,.051,.21,8)
 for j in range(5):place(0,(j-2)*.102,.453,1.84,.087,.041,89 if j!=2 else 31)
 for j in range(3):place(0,.211,.644+j*.108,1.84,.049,.094,89)
 barrier11(x,y,1.83,.518,a)
def p_light(x,y,z,h=5):
 box(x,y,z+.147,.526,.526,.291,3);box(x,y,z+.522,.344,.344,.579,7)
 segment((x,y,z+.37),(x,y,z+h),.097 if h<8 else .14,7,9)
 if h<8:
  for t in range(3):box(x,y,z+h-.48+t*.21,.226,.221,.062,69)
  segment((x,y,z+h-.093),(x,y,z+h+.445),.205,88,9)
  for t in range(3):segment((x,y,z+h+.403+t*.061),(x,y,z+h+.458+t*.061),.262+t*.041,6,9)
  lightmap.append([*park_point(x,y,z+h),.96,.853,.659,5.72])
 else:
  for a in np.arange(0,tau-.02,pi/3):
   u,r=.543*cos(a),.543*sin(a)
   segment((x,y,z+h-.6),(x+u,y+r,z+h),.039,8)
   box(x+u,y+r,z+h,.43,.31,.22,7,rot=a);box(x+u,y+r,z+h-.125,.4,.302,.04,88,rot=a)
 barrier11(x,y,.45,.45)
start('38a · 矿山公园｜南广场六进大阶','南广场点 112.85854915,27.97402631。轴线拟合本地 2022-10-19 Sentinel-2 亮带与春兰路，阶数、坡段、扇形石铺范围参考 221006 的 23、26、41、44 秒推演。')
plaza11=55.35
def south_steps():
 # Six separated runs and paved landings, conforming to the crest of the original hill.
 W=13.13
 y=-99.6
 for j in range(20):
  l=-20+j*2;r=l+2
  for k,(a,b)in enumerate([(-112.23,-110),(-110,-107.6),(-107.6,y)]):
   def access(x,j):
    if j==-112.23:return zroad(*park_point(x,j)[:2])+.032
    if j==-110:return pg(x,j)+.824
    if j==-107.6:return pg(x,j)+.624
    return max(44.62,pg(x,j)+.051)
   pf([(x,u,access(x,u))for x,u in [(l,a),(r,a),(r,b),(l,b)]],83)
 h=44.62
 runs=[(11,46.74),(11,48.95),(10,50.94),(9,52.71),(8,54.18),(6,plaza11)]
 for j,(n,t) in enumerate(runs):
  d=10.65 if j!=5 else 11.35
  r=y+.403*n
  treads(-W,W,y,r,h,t,n,81,2)
  quad11(-W,r,W,y+d,t,81,True)
  for side in [-1,1]:
   for w in [4.6,9.4]:
    quad11(side*w,r,side*(w+.135),y+d,t+.008,2)
   x=side*(W+.87)
   box(x,r+.597,t+.028,1.701,1.33,.54,2)
   box(x,r+.61,t+.297,1.52,1.151,.08,67)
   for k in range(5):park_tree(x+U(-.611,.611),r+U(.26,1.02),U(.53,1.043),t+.28)
   barrier11(x,r+.61,1.68,1.32)
   for k,G0 in enumerate([(y,h),(r,t),(y+d,t)]):
    if k==2:break
    end=[r,y+d][k];a,z=G0
    X=W*side;B=side*(W+1.79)
    pf([(X,a,z+.169),(B,a,z+.169),(B,end,t+.169),(X,end,t+.169)],3)
    face([(B,a,z+.169),(B,end,t+.169),(B,end,t-3.8),(B,a,z-3.8)],2)
    face([(X,a,z+.169),(X,end,t+.169),(X,end,t-1.04),(X,a,z-1.04)],2)
    C=side*(W+8.66)
    pf([(B,a,z+.11),(C,a,pg(C,a)-.18),(C,end,pg(C,end)-.18),(B,end,t+.11)],96)
   for k in range(8):park_tree(side*U(15.83,23.42),U(y,y+d),U(.72,1.876))
  h=t;y+=d
 for side in [-1,1]:
  barrier11(side*(W+1.18),(-99.6+y)*.5,2.14,64.62)
 for j in range(1,6):
  a=-107.6+j*1.61
  for side in [-1,1]:
   l,r=(side*20,side*53)
   pf([(x,b,pg(x,b)+.055)for x,b in [(l,a-1.61),(r,a-1.61),(r,a),(l,a)]],83)
 make11('公园 · 六进台阶｜石材铺地与收边',447)
 return y
yPark=south_steps()
exec(compile((R/'tools/stonecourt11.py').read_text(encoding='utf8'),'stonecourt11','exec'))
start('38b · 矿山公园｜红钢斜架与山脊平台','220957 55、57、59 秒，221006 33、36、38、44 秒及 220959 46 秒。黄罐与红架按投影关系推演，轴线同南广场，山顶高程随地形及相对比例估计。')
exec(compile((R/'tools/ridge11.py').read_text(encoding='utf8'),'ridge11','exec'))
def incline():
 # Twin steel tracks, diamond bracing, flank trusses and an elevated service gantry.
 a=45.29;b=74.41;low=55.7;high=79.5
 q=(high-low)/(b-a)
 def iz(y):return low+(y-a)*q
 for l,r,z,k in [(-3.4,3.4,0,86),(-3.58,-3.21,.34,1),(3.21,3.58,.34,1),(-1.98,1.98,.12,85)]:
  face([(l,a,low+z),(r,a,low+z),(r,b,high+z),(l,b,high+z)],k)
  for x in [l,r]:
   face([(x,a,low+z),(x,b,high+z),(x,b,high-1.84),(x,a,low-1.84)],k)
 face([(-3.45,a,low+.01),(3.45,a,low+.01),(3.45,a,low-1.13),(-3.45,a,low-1.13)],3)
 for side in [-1,1]:
  for u in [1.28,1.684,2.463,2.715,3.4]:
   segment((side*u,a,low+.303),(side*u,b,high+.303),.091 if u<2 else .064,84,6)
  x=side*3.467
  rail11((x,a,low+.29),(x,b,high+.29),.976,84,6)
  for t in range(8):
   u=a+t*(b-a)/8;r=u+(b-a)/8
   box(x,u,iz(u)-.7,.348,.378,1.95,2)
   segment((x,u,iz(u)-1.4),(x,r,iz(r)-.09),.088,85,5)
   segment((x,u,iz(u)-.09),(x,r,iz(r)-1.4),.088,85,5)
   segment((x,u,iz(u)-1.4),(x,r,iz(r)-1.4),.12,84,6)
   if t%2==0:
    h=pg(x,u)
    box(x,u,(iz(u)-1+h)*.5,.56,.614,max(.5,iz(u)-h-.59),2)
 for j in range(10):
  u=a+j*(b-a)/10;r=u+(b-a)/10
  for sign in [-1,1]:segment((sign*1.24,u,iz(u)+.26),(-sign*1.24,r,iz(r)+.26),.061,85,5)
  box(0,u,iz(u)+.215,4.84,.154,.136,84)
  for x in [-2.366,2.366]:
   for j2 in range(5):
    y=u+(r-u)*j2/5
    box(x,y,iz(y)+.172,.696,.249,.116,86)
 for u in [a+2.21,a+25.32]:
  for x in [-1.69,1.69]:
   box(x,u,iz(u)+.43,.23,4.2,.39,84)
  for y in [u-2.05,u+2.05]:box(0,y,iz(y)+.403,3.51,.237,.427,84)
 barrier11(0,(a+b)*.5,7.09,b-a+.13)
 for x in [-4.77,5.546]:
  box(x,41.15,plaza11+.248,.461,.461,.5,2)
  segment((x,41.15,plaza11),(x,41.15,plaza11+4.282),.065,7,9)
  for sign in [-1,1]:
   line([(x,41.15,plaza11+3.417),(x+sign*.339,41.15,plaza11+3.79),(x+sign*.639,41.15,plaza11+3.97)],.046,7)
   capsule(x+sign*.643,41.15,plaza11+4.08,.48,.48,.49,88,7,10,1)
  barrier11(x,41.15,.45,.45)
  lightmap.append([*park_point(x,41.15,plaza11+4.11),.87,.71,.42,5.2])
 make11('矿山公园 · 双轨工字钢、斜撑与双头球灯',476)
incline()
deckZ11=80.826
def scaffold():
 y=79;z=deckZ11
 for x in [-5.03,-3.406,3.406,5.03]:
  for a in [75.490,79.490,82.490]:
   h=pg(x,a)
   box(x,a,h+.7,1.168,1.089,2.44,2)
   box(x,a,(h+z)*.5,.337,.334,z-h,85)
   for b in [h+1.931,z-1.64,z-.61]:box(x,a,b,.628,.623,.149,84)
  for a in [75.490,79.490]:
   for s in [-1,1]:segment((x,a,z-4.818+s*2.929),(x,a+3.37,z-4.818-s*2.929),.117,85,6)
 for yy in [74.340,76.950,79.180,81.260,83.760]:box(0,yy,z-.467,13.524,.27,.631,85)
 box(0,y,z-.2,13.63,10.09,.382,84)
 quad11(-6.831,y-5.061,6.831,y+5.061,z,84,True)
 for k in range(27):box(-6.53+.5*k,y,z-.011,.028,10.026,.047,85)
 for side in [-1,1]:
  x=side*6.765
  rail11((x,73.985,z),(x,84.037,z),1.148,84,8)
  rail11((x,84.037,z),(side*1.74,84.037,z),1.148,84,8)
  barrier11(x,85,.095,10.168)
  barrier11(side*4.22,84.035,5.04,.096)
 rail11((-6.76,73.978,z),(6.76,73.978,z),1.14,84,8)
 barrier11(0,73.978,13.5,.128)
 for j in range(2):
  w=[2.39,1.796][j];h=[4.36,2.47][j];z0=z+4.36*j
  for i in range(4):
   az=pi*.5*i
   def qp(a,b,c):return transform(a,b,c,(0,y,z0),az)
   def part(x,r,t,l,d,f,k):box(*qp(x,r,t),l,d,f,k,rot=az)
   for dx in [-w,0,w]:part(dx,w,h*.5,.168,.195,h,84)
   for height in [0,h*.49,h]:
    part(0,w,height,w*2+.25,.263,.192,84)
    for k in range(7):part((k-3)*w*.255,w+.149,height,.075,.039,.076,69)
   for a in [0,.5]:
    for d in [-w,0]:
     p=(i+j+int(a*2))%2
     segment(qp(d,w,h*(a+.5*p)),qp(d+w,w,h*(a+.5*(1-p))),.103,84,5)
   part(0,w+.21,h-.047,w*2+1.021,.619,.146,86)
   part(0,w+.51,h+.577,w*2+1.021,.062,.069,84)
   for k in range(13):part((k-6)*(2*w+.94)/12,w+.51,h+.303,.043,.045,.626,84)
  barrier11(0,y,2*w+.44,2*w+.44)
 segment((0,y,z-7.11),(0,y,z+7.933),.958,87,28)
 capsule(0,y,z+7.94,1.907,1.907,.876,87,7,23,1)
 for dz in [-6.83,-5.05,-3,-1.15,.04,2.02,4.03,6.101,7.849]:
  segment((0,y,z+dz),(0,y,z+dz+.063),.991,79,24)
 segment((0,y,z+7.99),(0,y,z+8.93),.232,87,13)
 segment((0,y,z+8.93),(0,y,z+13.52),.039,7,9)
 for side in [-1,1]:
  for h in [z-6.52,z-4.92,z-3.31,z-1.71]:
   a=side*1.21
   box(a,y,h,.245,2.776,.168,84);box(0,y+a,h,2.57,.21,.17,84)
   for t in [-1,1]:box(a,y+t*1.22,z-3.64,.169,.169,7.31,84)
 make11('矿山公园 · 架空平台、塔身与黄色竖罐',517)
scaffold()
def catwalk():
 # Keep the direction of the steps in the reference. A short return stair and trail permit access from the upper hill.
 z=deckZ11
 for j in range(5):
  y=84.037+j*6.56
  treads(-1.73,1.73,y+5.15,y,z-2.942,z,16,86,84)
  quad11(-1.73,y+5.15,1.73,y+6.563,z-2.942,86,True)
  for side in [-1,1]:
   a=side*1.68
   rail11((a,y,z),(a,y+5.15,z-2.942),1,84,4)
   rail11((a,y+5.15,z-2.942),(a,y+6.56,z-2.942),1,84,4)
   segment((a,y,z-.23),(a,y+5.15,z-3.172),.157,85,5)
   h=pg(a,y+.3)
   if z-h>.31:box(a,y,(z+h)*.5,.194,.194,z-h,85)
  z-=2.942
 for s in [-1,1]:barrier11(s*1.68,100.44,.097,32.69)
 y=116.837
 line0=[(0,y,z),(0,119,pg(0,119)+.13),(-2,121.16,pg(-2,121.16)+.16),(-10,121.69,pg(-10,121.69)+.125),(-18,116,pg(-18,116)+.14),(-23,106,pg(-23,106)+.15),(-21,90,pg(-21,90)+.15),(-21,74,pg(-21,74)+.15),(-19,62,pg(-19,62)+.17),(-18,46,plaza11+.18),(-18,37,plaza11+.107),(-19,33,plaza11+.04)]
 def sidepair(i):
  x,y,z=line0[i];a,b,_=line0[max(i-1,0)];c,d,_=line0[min(i+1,len(line0)-1)]
  l=hypot(a-c,b-d)
  return [(x+(b-d)/l*u,y+(c-a)/l*u,z)for u in [-1.57,1.57]]
 # All adjacent intervals reuse one cross-section, including the cut on the
 # uphill side. Stair treads are level across the running direction.
 rims=[]
 for j,(x,y,h)in enumerate(line0):
  pq=sidepair(j)
  level=max([h]+[pg(u,w)+.113 for u,w,_ in pq])
  if j==0:level=h
  rims.append([(*pt[:2],level)for pt in pq])
 for i in range(1,len(line0)):
  A,B=rims[i-1];C,D=rims[i]
  dz=C[2]-A[2];L=.5*(math.dist(A[:2],C[:2])+math.dist(B[:2],D[:2]))
  stepped=abs(dz)>L*.18
  n=max(1,math.ceil(abs(dz)/.182 if stepped else L/1.142))
  def slice11(j,hh):
   t=j/n
   return [(x+(u-x)*t,y+(v-y)*t,hh)for (x,y,_),(u,v,_)in [(A,C),(B,D)]]
  for j in range(n):
   lo=A[2]+dz*j/n;hi=A[2]+dz*(j+1)/n;z0=max(lo,hi)
   P,Q=slice11(j,z0 if stepped else lo);T,U0=slice11(j+1,z0 if stepped else hi)
   pf([P,Q,U0,T],81)
   if stepped:
    j0=j if dz>0 else j+1
    face([*slice11(j0,max(lo,hi)),*slice11(j0,min(lo,hi)-.027)[::-1]],3)
    m=.103 if dz>0 else -.103
    pf([*slice11(j0,z0+.003),*slice11(j0+m,z0+.003)[::-1]],2,False)
   for p,q in [(P,T),(Q,U0)]:
    def heel(P):
     u,w,h=P
     return u,w,min(pg(u,w)-.111,h-.18)
    face([p,q,heel(q),heel(p)],2)
   if abs(dz)>.253 or i==1:
    for a,b in zip(slice11(j,lo+.917),slice11(j+1,hi+.917)):
     segment(a,b,.038,8,6)
     segment((*a[:2],a[2]-.391),(*b[:2],b[2]-.391),.024,8,5)
     if j%max(1,int(1.52*n/L))==0:
      segment((*a[:2],a[2]-1.047),a,.035,8,6)
     if j==n-1:segment((*b[:2],b[2]-1.047),b,.035,8,6)
  if abs(dz)>.25 or i==1:
   for p,q in [(A,C),(B,D)]:
    barrier11((p[0]+q[0])*.5,(p[1]+q[1])*.5,math.dist(p[:2],q[:2]),.077,atan2(q[1]-p[1],q[0]-p[0]))
 make11('矿山公园 · 后侧扶梯与山脊回路',268)
catwalk()
start('38c · 矿山公园｜山脊复绿和廊架','221006 第 26、33、44 秒与公园现场照片。树群分布、步道与亭廊细节推演。')
def pergola():
 # East-west walk, white square piers, timber purlins and tiled rest bays.
 x=118
 for i in range(27):
  d=-21+i*3.46
  h=max(pg(x-1.31,d),pg(x+1.31,d))+.139
  t=max(pg(x-1.31,d+3.46),pg(x+1.31,d+3.46))+.139
  pf([(x-1.27,d,h),(x+1.27,d,h),(x+1.27,d+3.46,t),(x-1.27,d+3.46,t)],81)
  for side in [-1,1]:
   a=x+side*1.183
   if i%2==0:
    box(a,d,h+1.336,.178,.178,3.267,90)
    box(a,d,h+.09,.309,.309,.47,2)
    barrier11(a,d,.231,.231)
   segment((a,d,h+2.98),(a,d+3.46,t+2.98),.134,90,4)
   if i==26:
    box(a,d+3.46,t+1.336,.178,.178,3.267,90)
    barrier11(a,d+3.46,.198,.198)
  for j in range(5):
   box(x,d+j*.692,h+(t-h)*j*.2+3.136,2.888,.103,.197,31)
  if i in (1,9,17,25):
   for s in [-1,1]:
    A=x+s*2.939
    z=pg(A,d)
    for L in [-1,1]:
     for V in [0,1]:
      a=A+L*1.311;r=d+3.46*V
      box(a,r,z+1.12,.165,.165,3.779,31)
      barrier11(a,r,.195,.195)
    box(A,d+1.73,z+3,3.432,4.262,.124,31)
    for s0 in [-1,1]:
     face([(A,d-.44,z+3.763),(A,d+3.9,z+3.763),(A+s0*1.99,d+3.9,z+3.11),(A+s0*1.99,d-.44,z+3.11)],49)
    box(A,d+1.73,z+3.755,.159,4.552,.135,49)
    bench11(A,d+1.67,z,pi*.5)
 make11('矿山公园 · 白柱、红木廊架与瓦亭',337)
pergola()
def mine_forest():
 for j in range(4520):
  x=U(-149,197);y=U(-87,238)
  # Keep the uphill path, deck approach, iron ramp, terrace, landings and pergola clear.
  if y<max(46+max(0,abs(x)-13)*.39,min(99,20+abs(x)*1.06)) and abs(x)<109:continue
  if x>105 and (abs(x-118)<8 or y<45 and x>121):continue
  if abs(x)<(8.18 if 70<y<88 else 5.07 if y<82 else 3.47)and y<122:continue
  if -28<x<4 and 103<y<126:continue
  if -27.48<x<-13.87 and 37<y<112:continue
  h=pg(x,y)
  dense=abs(x)<51 and 46<y<181 or (x>81 and x<193 and y>110)
  if not dense and U(0,1)<.817:continue
  if x>142 and y<96:continue
  height=U(2.84,10.18) if dense else U(2.11,5.493)
  if abs(x)<21 and y<97:height=U(2.46,9.83)
  park_tree(x,y,height,h-.11)
  if j%2:park_tree(x+U(-.35,.35),y+U(-.37,.38),U(.726,1.962),h-.05)
 for side in [-1,1]:
  for i in range(117):
   a=U(-91,91)
   if abs(a)<16.12:continue
   b=U(-92,-43.5)
   if (i+int(side))%2:park_tree(a,b,U(.253,.814))
  for j in range(90):
   a=side*U(5.9,12.5);b=U(52.11,75.617)
   if abs(a)<7 and b>70:continue
   park_tree(a,b,U(.426,2.047))
mine_forest()
# Forest mantle conceals the footings but leaves the service route and stair landing free.
for side in [-1,1]:
 for j in range(56):
  v0=U(50.1,92.4)
  u=side*U(7.08 if v0<72.5 else 10.46,14.31)
  park_tree(u,v0,U(5.63,10.49))
 for j in range(59):
  u=side*U(3.51,10.39)
  park_tree(u,U(93.21,108.3),U(1.29,4.84))
 for j in range(88):
  u=118+side*U(5.6,16.367);b=U(-29.26,71.13)
  if abs(u)<109:continue
  park_tree(u,b,U(.294,1.213) if j%11!=0 else U(2.521,4.93))
refs['park11']=['221006-44','矿山公园 · 南广场','从春兰路上台阶可至石坪。S2 影像亮带和南广场公开点约束轴线，台阶、植被及扇形铺地按视频推演。']
refs['derrick11']=['221006-38','红色斜架与平台','斜架上部的两段支架、黄色罐体、后梯与护栏参照航拍。山脊位置、尺寸和绕行步道为推演。']
