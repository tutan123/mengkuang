"""South Square in the 221006 footage. Ground plane deduced with register_park11.py.
The shape of the opposite wing is estimated where hidden behind the tree line."""
start('38a2 · 南广场｜双帧校准铺地','221006 第 41、44 秒的两排灯座、树池和高杆灯。十处灯座为画面对齐控制，不代表实测。外缘折坡与地形过渡为推演。')
def lightpier11(x,y,z):
 # Cast concrete plinth with recessed base, service door and fluted aluminium body.
 for h0,h1,r,k in [(0,.052,.773,3),(.052,.102,.718,6),(.102,.843,.657,3),(.843,.893,.692,2),(.893,.947,.629,10),(.947,1.004,.584,6)]:
  box(x,y,z+(h0+h1)/2,r,r,h1-h0,k)
 box(x,y-.331,z+.451,.366,.022,.485,8)
 box(x,y-.35,z+.451,.33,.022,.452,3)
 for q in [-1,1]:box(x+.124*q,y-.363,z+.567,.033,.013,.03,6)
 for j in range(4):
  a=j*pi/2
  for i in range(6):
   X,Y,Z=transform(.0665*(i-2.5),.192,2.453,(x,y,z),a)
   box(X,Y,Z,.046,.047,2.933,90,rot=a)
 box(x,y,z+2.443,.372,.376,2.944,10)
 for h,l,w,k in [(1.063,.077,.46,6),(1.18,.046,.43,7),(3.374,.048,.451,6),(3.854,.049,.452,7),(3.916,.063,.476,8),(4.533,.063,.796,6),(4.592,.07,.86,8)]:
  box(x,y,z+h,w,w,l,k)
 for j in range(4):
  def pt(r,t,H):return transform(r,t,H,(x,y,z),j*pi/2)
  face([pt(-.208,.208,3.93),pt(.208,.208,3.93),pt(.389,.389,4.513),pt(-.389,.389,4.513)],88)
  for k in range(6):
   a=k/5-.5
   segment(pt(.417*a,.219,3.93),pt(.785*a,.405,4.513),.016 if 0<k<5 else .023,6,5)
 for j in range(3):
  t=.151*j;w=.538+.615*t
  box(x,y,z+4.065+t,w,w,.015,7)
 barrier11(x,y,.752,.752)
 lightmap.append([*park_point(x,y,z+4.249),.96,.853,.659,5.94])
def pit11(x,y,side,sample):
 z=plaza11
 a=side*.739
 def pt(q,b,h):return transform(q,b,h,(x,y,z),a)
 box(x,y,z+.082,2.156,2.156,.173,3,rot=a)
 for j in range(4):
  for i in range(2):
   r=[-.52,.52][i]
   box(*transform(r,.923,.174,(x,y,z),a+j*pi/2),1.034,.278,.324,162,rot=a+j*pi/2)
   box(*transform(r,.923,.342,(x,y,z),a+j*pi/2),1.034,.294,.036,4,rot=a+j*pi/2)
 box(x,y,z+.205,1.578,1.578,.128,67,rot=a)
 barrier11(x,y,2.16,2.16,a)
 for i in range(6):park_tree(*pt(U(-.5,.5),U(-.5,.5),.232)[:2],U(.258,.443),z+.222)
 h=U(3.35,5.135)
 # A winter sapling is deliberately not an adult broadleaf asset.
 line([pt(.0,.0,.222),pt(.02,-.013,1.76),pt(-.03,.04,h*.737),pt(.065,-.102,h)],lambda i:[.069,.044,.029,.008][i],58,7)
 for j in range(8):
  phase=j*2.399+sample
  u,w=cos(phase),sin(phase);t=U(.575,.854)*h
  e=U(.325,.736)
  line([pt(.0,.0,t),pt(e*.28*u,e*.284*w,t+.13),pt(e*u,e*w,t+.914)],lambda i:[.024,.017,.006][i],31,4)
  for s in [-1,1]:
   segment(pt(e*.53*u,e*.53*w,t+.415),pt(e*.87*u-.226*s*w,e*.87*w+.226*s*u,t+.858),.008,58,4)
 for j in range(3):
  q=j*tau/3+.3
  segment(pt(.629*cos(q),.629*sin(q),.26),pt(.02*cos(q),.02*sin(q),1.511),.023,31,5)
 segment(pt(0,0,1.31),pt(0,0,1.501),.068,135,8)
# Use monotone cross-sections. Clip the curved stripes to the wing instead of
# covering the surface with overlapping coplanar decals.
def wing11(d):
 lower=yPark+max(0,d-49.5)*.465+max(0,d-79.8)*.487
 edge=np.interp(d,[0,8,13.21,16,20,24,28,32,35,41,49.9],[25,25.13,25.935,26.71,28.05,29.81,31.68,33.9,36.19,41.861,50.343])
 upper=edge-max(0,d-49.9)*.969
 return float(lower),float(upper)
def draw_wing11(side):
 z=plaza11
 def strips(d):
  v,w=wing11(d)
  t=-22.842+.408*max(0,d-51.5)+.522*max(0,d-72.2)
  u=-13.783+.406*max(0,d-50.8)+.504*max(0,d-67.7)
  s=6.236+.409*max(0,d-44.9)+.522*max(0,d-55.84)
  b=15.336+.429*max(0,d-43)+.511*max(0,d-51.42)
  return [(side*d,min(w,max(v,a)),z)for a in [v,t,t+.36,u-.36,u,s,s+.36,b-.36,b,w]]
 def quad(a,b,c,d,k):
  pts=[q for j,q in enumerate((a,b,c,d))if math.dist((d,a,b,c)[j],q)>.00011]
  if len(pts)>2:pf(pts,k)
 dist=[13.21,16,20,24,28,32,35,41,43,44.9,49.5,49.9,50.8,51.42,51.5,55.84,58,61,65,67.7,70,72.2,76,79.8,82,86,89,92,94,96,97.31]
 for l,r in zip(dist,dist[1:]):
  X,Y=strips(l),strips(r)
  for i,k in enumerate([82,162,161,162,82,162,161,162,82]):quad(X[i],Y[i],Y[i+1],X[i+1],k)
  # The pale stepped seating on the outer face.
  for i in range(7):
   t=z-.183*(i+1);riser=.535
   ax,ay,_=X[0];bx,by,_=Y[0]
   y=ay-i*riser;v=by-i*riser
   pf([(ax,y,t),(bx,v,t),(bx,v-riser,t),(ax,y-riser,t)],81)
   face([(ax,y,t),(bx,v,t),(bx,v,t+.183),(ax,y,t+.183)],3)
   pf([(ax,y-riser,t+.004),(bx,v-riser,t+.004),(bx,v-riser+.057,t+.004),(ax,y-riser+.057,t+.004)],2,False)
  # Tie the edges into the raster. Shorter returns at the approach to the central stair.
  for step in range(3):
   def seat(q,step):
    x,y,_=q;f=step/3
    y-=3.745
    extension=min(12.04,1.12+.69*(abs(x)-13.21))
    return (x,y-extension*f,(z-1.281)*(1-f)+(pg(x,y-extension)-.027)*f)
   pf([seat(X[0],step),seat(Y[0],step),seat(Y[0],step+1),seat(X[0],step+1)],95)
  if l>=49.9:
   for f0 in range(3):
    def bank(p,j):
     x,y,z=p
     ex=x+side*14.39;ey=y+12.62
     return (x+(ex-x)*j/3,y+(ey-y)*j/3,z+(pg(ex,ey)-.056-z)*j/3)
    pf([bank(X[-1],f0),bank(Y[-1],f0),bank(Y[-1],f0+1),bank(X[-1],f0+1)],94)
    for h0 in [0,.48]:
     x,y,z0=bank(tuple(p+(q-p)*h0 for p,q in zip(X[-1],Y[-1])),.17)
     park_tree(x,y,U(.436,1.22),z0-.148)
 a,b=wing11(dist[-1])
 pf([(side*97.31,a,z),(side*97.31,b,z),(side*106.46,b+2,pg(side*106.46,b+2)),(side*107.28,a-6,pg(side*107.28,a-6))],94)
def civic_loop11(side):
 # Graded service loop bent around the foot of the hoist in aerial view 41.
 z=plaza11
 def node(d,f):
  m=wing11(min(49.9,d))[1]+max(0,d-49.9)*.97
  width=5.61+1.61*min(1,max(0,d-14)/18)
  x=side*d;y=m+width*f
  t=max(0,(d-51)/37);t=t*t*(3-2*t)
  return (x,y,z+.014-(z+.014-pg(x,y)-.04)*t)
 D=[0,4.5,7.4,8,11,13.21,16,20,24,28,32,35,41,43,44.9,49.5,49.9]+list(range(52,89,2))
 for l,r in zip(D,D[1:]):
  a,b,c,d=node(l,0),node(r,0),node(r,1),node(l,1)
  pf([a,b,c,d],83)
  if l>=13.21 and r<=49.9:
   n=round(max(1,math.dist(a,b)/.641))
   for j in range(n):
    s,u,t=node(l+(j+.5)/n*(r-l),.012)
    box(s,u,t+.065,math.dist(a,b)/n-.011,.151,.129,4 if j%2 else 8,rot=atan2(b[1]-a[1],b[0]-a[0]))
  if l>=7.4:
   # Settled edge first, then the concave earth slope outside the loop.
   for p,q in [(c,d)]:
    skirt11(*p[:2],*q[:2],.5*(p[2]+q[2])+.037,.138,.147,1) if r<=49.9 else segment((*p[:2],p[2]+.034),(*q[:2],q[2]+.034),.068,1,6)
   def verge(q,j):
    x,y,h=q;L=min(17.4,10.12+abs(x)*.321);w=j/4
    return (x,y+L*w,h+(pg(x,y+L)-h-.038)*w**1.24)
   for k in range(4):pf([verge(c,k),verge(d,k),verge(d,k+1),verge(c,k+1)],94 if l>22 else 96)
   if l>9.2 and r<58 and (l in [11,16,24,28,35,43,49.5,54]):
    x,y,h=verge(c,1.31)
    if not(side<0 and abs(x+18)<3.6):
     park_tree(x,y,U(3.769,6.826),h-.044)
     for _ in range(5):park_tree(x+U(-.7,.7),y+U(-.7,.7),U(.25,.617),h-.069)
  if l>49.9-.01:
   def verge(q,j):
    x,y,h=q;w=j/4
    return (x+side*17.26*w,y-6.529*w,h+(pg(x+side*17.26,y-6.529)-h-.047)*w)
   for k in range(4):pf([verge(a,k),verge(b,k),verge(b,k+1),verge(a,k+1)],94)
  if l<7.4:pf([c,d,(d[0],47,z+.014),(c[0],47,z+.014)],81)
 if side==-1:
  x,y,h=node(38.42,.672);u,b,_=node(38.91,.672)
  a=atan2(b-y,u-x)+pa11;X,Y,_=park_point(x,y)
  parking.append([X,Y,a,0,3]);coll(X,Y,4.776,2.015,a)
def square_design11():
 z=plaza11
 for side in [-1,1]:
  for l,r in [(0,4.5),(4.5,7.4),(7.4,8),(8,11),(11,13.21)]:
   pf([(side*l,yPark,z),(side*r,yPark,z),(side*r,wing11(r)[1],z),(side*l,wing11(l)[1],z)],81)
  for j in range(5):
   dist=11.38+j*.201
   x=dist*side+.53*(1-j)
   lightpier11(x,18.12-j*11.42,z)
  x=-40.5 if side==-1 else 36.2
  y=-31 if side==-1 else -30.1
  p_light(x,y,z,14.12)
  for dz,r,m in [(.061,.28,167),(.72,.216,167),(1.08,.186,167),(1.19,.178,10)]:
   segment((x,y,z+dz),(x,y,z+dz+.342),r,m,10)
  for j in range(26):park_tree(side*U(27,87),U(-92,-48),U(.53,2.82))
  for j in range(10):
   x=side*U(27,80);park_tree(x,-100.51+.019*x,U(3.1,6.02))
  draw_wing11(side)
  civic_loop11(side)
  make11('广场 · '+('西' if side>0 else '东')+'翼｜曲线环道、双带铺装与五盏庭院灯',584)
  pits=[(44.6,22.7),(49.9,29.3),(56.1,35.7),(53.1,15.0),(58.8,21.3),(64.4,27.8),(61.4,7.2),(67.2,13.5),(73.3,19.6),(69.6,-.3),(75.4,5.8),(81.2,12.14)]
  for i,(x,y)in enumerate(pits):
   pit11(side*x,y,side,i)
  make11('广场 · '+('西' if side>0 else '东')+'翼｜斜置树池与撑杆',325)
square_design11()
