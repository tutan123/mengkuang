"""Reusable sheets, folded frames, open crates & produce. The metre-based
primitives are also used by the covered service alleys in the rain footage."""
def clothQ(x,y,z,w,d,h,apex,k,a=0,offset=0,fabric=0,cols=12,floorAt=None):
 # z is the ground height at centre. h,apex are relative.
 st=len(v)
 def pt(u,r,t):return (x+u*cos(a)-r*sin(a),y+u*sin(a)+r*cos(a),z+t)
 e0=w*.5-.054;e1=d*.5-.03
 for i in [-1,1]:
  for j in [-1,1]:
   X,Y,_=pt(i*e0,j*e1,0);p=(i*e0,j*e1,(floorAt(X,Y)-z-.027)if floorAt else -.211)
   segment(p,(i*e0,j*e1,h),.021,146,7)
   box(i*e0,j*e1,p[2]+.062,.096,.124,.11,144)
   segment((i*e0,j*e1,h),(0,0,apex-.049),.017,116,5)
   segment((i*e0,j*e1,h-.596),(i*e0*.61,j*e1,h-.033),.014,134,5)
   segment((i*e0,j*e1,h-.596),(i*e0,j*e1*.55,h-.033),.014,134,5)
   coll(X,Y,.097,.107)
 # Tent seams converge at the crown. Ribbing and hems are actual geometry.
 for u,s in enumerate([-1,1]):
  for j,b in enumerate([0,1]):
   def f(t,r):
    U=s*w*.5*r;V=d*(t-.5)*r
    dz=-.063*sin(t*pi)*r-.127*sin(pi*t)*sin(pi*r)+.012*sin(61*t+.817*r)*r
    q=(1.-r)**1.516
    return (U if not b else V*w/d,V if not b else U*d/w,h+q*(apex-h)+dz)
   rows=[[f(t,r) for t in np.linspace(0,1,cols+1)]for r in np.linspace(.0,1,7)]
   grid(rows,k)
   tint=fabric or k
   grid([[(x0,y0,z0-(.156+.025*cos(q*pi*.5)+.018*sin(q))*l)for q,(x0,y0,z0)in enumerate(rows[-1])]for l in [0,1]],tint)
   segment(rows[-1][0],rows[-1][-1],.015,8,5)
   line([row[0]for row in rows],.013,58 if k==252 else 10,4)
   I=8 if w>3.3 else 6
   for u1 in range(I):
    for j1 in [-1,1]:
     obj=[]
     for a1,t0 in [(0,(u1+.5-j1*.5)/I),(1,(u1+.5+j1*.5)/I)]:
      b1,b2,b3=f(t0,.975);obj.append((b1,b2,h-.294*(1-a1)-.021))
     segment(*obj,.012,6,4)
 segment((0,0,h-.266),(0,0,apex+.034),.031,116,6)
 box(0,-.025,h-.208,.824,.109,.073,23)
 to_site11(st,(x,y,z),a)
 qShade(x,y,a,.67*w,.66*d,.441)
def qProduce(x,y,z,k,r=.056,b=0,detail=1):
 if k in [33,34,47]:
  def point(a,t,rho,dz):
   return (x+t*r*rho*cos(a),y+t*r*rho*sin(a),z+dz*r+t*r*1.116)
  num=6 if detail else 4
  for l in range(num):
   a=l*tau/num+.119*b
   c=.4+.298*(l%3)
   face([(x,y,z-.647*r),point(a-.644,.637,c+.33,-.722),point(a,.997,c,.434),point(a+.66,.721,c+.36,-.742)],34 if l%3 else 33)
 elif k in [47,55]:
  segment((x,y,z-r),(x-.19*r,y+.68*r,z+r),r*.66,k,5)
 else:
  # Convex fruit with broad shoulders and a shallow dimple for the calyx.
  N=7 if detail else 5
  a=[tau*j/N+.121*b for j in range(N)]
  rows=[]
  for rad,dz in ([(.3,-.82),(.83,-.587),(1.,.188),(.721,.752),(.127,.829)] if detail else [(.341,-.718),(1.,.075),(.6,.735)]):
   rows.append([(x+rad*r*cos(t),y+.981*rad*r*sin(t),z+r*dz)for t in a])
  grid(rows,k,True)
  face(rows[-1],k)
  if detail:
   if b%3==0:
    face([(x,y,z+.914*r),(x+.157*r,y+r*.282,z+r),(x+.829*r,y+.228*r,z+r*.94),(x+.496*r,y-.087*r,z+r*.851)],33)
   if b%5==1:segment((x,y,z+.746*r),(x+.006,y+.004,z+1.116*r),.0049,58,4)
def qBin(x,y,z,w,d,C,K,h=.253,bins=1,dense=1,detail=1,a=0):
 st=len(v)
 for i in range(bins):
  Z=i*h
  box(0,0,Z+.016,w-.024,d-.024,.033,C)
  box(0,0,Z+h*.39,w-.049,d-.046,h*.744,145 if C==145 else C)
  for s in [-1,1]:
   for j in ([0,1,2] if detail else [2]):
    box(w*.477*s,0,Z+.036+(h-.059)*.5*j,.032,d,.037,C)
    box(0,d*.478*s,Z+.036+(h-.059)*.5*j,w,.032,.037,C)
   if detail:
    for t in range(8):
     box((t/7-.5)*(w-.064),d*.471*s,Z+h*.516,.021,.029,h-.029,C)
     if t%2==0:box(w*.481*s,(t/7-.5)*(d-.042),Z+h*.516,.031,.023,h-.023,C)
  if detail and i==bins-1:
   for r in [-1,1]:box(w*.479*r,0,Z+h-.088,.028,d*.376,.072,51)
 if K:
  n=5 if dense else 3;m=max(2,round(n*d/w))
  if K in [33,34,47]:n=3;m=3
  b=0;r=.492*min((w-.061)/n,(d-.047)/m)
  for layer in range(2 if dense else 1):
   for j in range(m-layer):
    for i in range(n-layer):
     if layer and qRng.random()<.29:continue
     X=(i+.5+.5*layer-n*.5)*(w-.069)/n+qRng.uniform(-.009,.009)
     Y=(j+.5+.5*layer-m*.5)*(d-.052)/m+qRng.uniform(-.009,.009)
     Z=bins*h-.023+r*1.357*layer+qRng.uniform(-.013,.013)
     qProduce(X,Y,Z,K,r*qRng.uniform(.936,1.114),b,detail)
     b+=1
 to_site11(st,(x,y,z),a)
def qTable(x,y,z,w,d,t,k,a=0,floorAt=None):
 st=len(v)
 for j in [-1,1]:
  for i in [-1,1]:
   x0=i*(w*.5-.087);y0=j*(d*.5-.051)
   h=-.14
   if floorAt:h=floorAt(x+x0*cos(a)-y0*sin(a),y+x0*sin(a)+y0*cos(a))-z-.02
   segment((x0,y0,h),(x0,y0,t),.029,146,6)
   segment((x0,y0,h+.057),(-x0,y0,t-.06),.013,116,5)
 box(0,0,t-.054,w,d,.096,k)
 box(0,0,t-.013,w+.043,d+.036,.045,116)
 to_site11(st,(x,y,z),a)
 coll(x,y,w,d,a)
def qSack(x,y,z,c=255,r=.185):
 capsule(x,y,z+.172,1.784*r,1.626*r,.333,c,5,8,.743)
 line([(x,y,z+.236),(x+.041,y-.042,z+.377)],.041,c,7)
 a=[tau*j/12 for j in range(12)]
 grid([[(x+.038+.031*cos(k),y-.042+.031*sin(k),z+.357)for k in a],[(x+.038+.073*cos(k),y-.042+.083*sin(k),z+.426+.038*cos(3*k))for k in a]],c,True)
def qCounters():
 start('48e · 集市｜菜筐、台面、台秤与货袋',refFruit)
 for i,(x,y0,dd,n) in enumerate([(-93.56,-593.558,46.916,10),(-102.591,-593.163,46.582,10),(-111.692,-593.374,47.032,10),(-122.512,-592.758,44.409,9),(-132.452,-592.915,17.405,4),(-131.681,-612.215,18.931,4)]):
  for j in range(n):
   if j in (1,n-2):continue
   if j>3 and (j+i)%3!=0 and j!=n-1:continue
   y=y0-.54-(j+.5)*(dd-1.08)/n;z=qAt(x,y)+.854
   levels=[35,36,33,34,37,35,36,33,34]
   for k in range(4):
    Y=y+(k-1.5)*.741
    X=x+.109*sin(i*j*1.342+k*8.15)
    if j>2 and k%2:
     qSack(X-.169,Y,z,pick([127,10,255,129]));qSack(X+.169,Y-.161,z,pick([127,10,255,129]))
    else:
     qBin(X,Y,z,.969,.634,[38,39,8,10][(k+j)%4],levels[(k*2+j+i)%9],.174,1,0,0)
   if (i+j)%3==0:
    box(x+.156,y+1.696,z+.094,.379,.388,.187,146)
    box(x+.156,y+1.696,z+.203,.439,.43,.033,7)
    box(x+.339,y+1.72,z+.112,.047,.236,.084,46)
   if j==0 or (i*2+j)%6==0:
    qDisplay(x+1.128,y-.576,pi+(j%2-.5)*.581,2+(i*13+j*7)%11,1)
    if j==0 and i%2==0:qDisplay(x-1.317,y+.483,-.244,3+i+1,0)
   finish('棚内第 %d 排 · %d 档'%(i+1,j+1),66)
qCounters()
