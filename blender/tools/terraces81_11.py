"""Low sheds and trees viewed from the smaller lane. Fitted from rain 72, 79,
91, 97 and 106 s, their exact ground outlines are not cadastral observations.
"""
def shed82(center,az,length,depth,height,kind,roof,door_count,metal=0,idx=0):
 rng=random.Random(540915+idx)
 cx0,cy0=center;level=ground(*center)+.052
 loc=(cx0,cy0,level)
 w=length;d=depth;z=height
 tints=[243,71,242,42,228,243,243,228,227,71,227,243]
 door_colors=[48,9,76,58,243,244,47,71,135,47,48,8]
 dr=door_colors[idx%len(door_colors)]
 box(0.,-d/2,z/2-.538,w,d,z+1.076,kind)
 box(0,-d/2,-.184,w+.037,d+.039,.799,243)
 coll(*coords11(0,-d*.5,loc,az),w,d,az)
 if idx>=4:
  splits11.setdefault(shedkey82,[]).append([list(coords11(a,b,loc,az))for a,b in [(-w/2,0),(w/2,0),(w/2,-d),(-w/2,-d)]])
 # Sloping roof with turned down lips, visible screws and irregular overlapping sheets.
 incline=U(-.021,.047)
 def ht(t):return z+.093-t*incline
 def p(x,y):return (x,y,ht(y))
 a=-w/2-.208;b=w/2+.212
 edge=.426 if idx%3 else .653
 for s in [-.043,.036]:
  face([(x,y,ht(y)+s)for x,y in [(a,edge),(b,edge),(b,-d-.219),(a,-d-.219)]],roof)
 for t in [(-d-.087,edge)]:
  for x in [a,b]:segment(p(x,t[0]),p(x,t[1]),.052,71,5)
 for y in [-d-.197,edge]:
  box(.0,y,ht(y),w+.487,.071,.126,123 if not metal else roof)
 for x in np.arange(a+.133,b,.152 if metal else 1.334):
  segment(p(x,edge),p(x,-d-.213),.045,roof,5)
 for x in (-w*.499,w*.499):
  face([(x,0,z),(x,-d,z),(x,-d,ht(-d)),(x,0,ht(0))],kind)
  box(x,.003,z*.5,.091,.119,z,228)
  for y in np.arange(-d+.529,.0,.986):
   box(x,y,ht(y)-.136,.267,.144,.166,58)
 if idx%2==0:
  base=z+.212
  for j in range(4):
   a0=-w*.454+U(.19,.41)
   box(a0+j*.448,.261,base,.296,.193,.137,71 if j!=2 else 42,rot=U(-.196,.141))
 finish('小平房 · 斜屋面 %02d'%(idx+1),462,loc,az)
 # A padlocked slat or sheet door and three different window positions.
 pitch=w/door_count
 for i in range(door_count):
  x=-w/2+(i+.44)*pitch
  W=min(pitch*.733,1.512 if i%2 else 1.084);h=min(z-.142,rng.uniform(1.818,2.113))
  for j in [-1,1]:box(x+j*(W/2+.054),.067,h*.5,.099,.182,h+.029,71)
  box(x,.076,h+.082,W+.228,.237,.136,228)
  box(x,.053,h*.5,W,.059,h,8)
  c=dr if i==0 else rng.choice(door_colors)
  if idx in [1,5] and not i:c=48
  if idx==6:c=76
  n=7 if idx%3 else 2
  for j in range(n):
   u=x+((j+.5)/n-.5)*W
   box(u,.089,h*.492,W/n-.008,.046,h*.984,c if j%8 else 58)
  if n==2:
   for j in range(17):box(x+(.5-(j+.5)/17)*W,.127,h*.507,.032,.022,h*.924,c)
  else:
   for t in [.267,.902]:box(x,.125,h*t,W-.016,.036,.093,dr)
  for j in [-1,1]:
   for b in [.173,.847]:
    box(x+j*W*.469,.132,h*b,.159,.027,.049,8)
  box(x+.166,.142,.979,.228,.057,.051,8)
  segment((x+.28,.171,.963),(x+.28,.171,.911),.017,7,5)
  box(x+.28,.171,.899,.057,.043,.054,58)
  box(x,.153,.017,W+.247,.341,.153,71)
  if pitch>2.671:
   u=x+W*.5+.539
   box(u,.027,h*.68,.613,.077,.691,8)
   for t in [0,1,2,3]:box(u+(t-1.5)*.163,.113,h*.68,.028,.031,.683,7)
   box(u,.166,h*.49,.813,.318,.071,71)
  if metal:
   box(x,.291,z+.037,W+.642,.847,.059,125)
   for s in [-1,1]:segment((x+s*.51,.055,z-.474),(x+s*.51,.691,z+.025),.019,8,5)
 if idx in [0,3,5,7,8]:
  x=w*.477;z0=z+.038
  line([(x,.49,z0),(x,.409,z0-.15),(x,.148,z0-.326),(x,.143,.422),(x,.163,.174),(x,.312,.141)],.051,116,7)
 for q in [1,-1]:
  box(w*.502*q,-d*.441,1.845,.062,.629,.261,51)
  for i in [-2,-1,0,1,2]:
   box(w*.504*q,-d*.441+.121*i,1.84,.073,.028,.209,7)
 if idx==3:
  for i in range(7):
   spliced82((-w/2,.184,z-.147+.024*i),(w/2,.143,z+.087+.033*i),U(.052,.226),244,.016)
 finish('木扇、门搭扣与雨棚 · %02d'%(idx+1),126,loc,az)
 # Windblown leaf litter gathers at the edges of the sheets.
 n=362 if idx==0 else 92
 for i in range(n):
  x=rng.uniform(-w*.491,w*.498);y=rng.uniform(-d*.899,.26)if i%5 else rng.uniform(-.26,.371)
  a,b=rng.uniform(.013,.063),rng.uniform(.011,.031);r=rng.uniform(-pi,pi)
  face([(x+u*a*cos(r)-t*b*sin(r),y+u*a*sin(r)+t*b*cos(r),ht(y)+.052+.052*abs(metal)+dz) for u,t,dz in [(-1,0,.011),(-.037,1,0),(1,0,.014),(-.27,-1,.004)]],rng.choice([249,121,49,71,58,94]))
 for i in range(11 if idx==0 else 5):
  x=rng.uniform(-w*.485,w*.485);y=U(-.53,.184)
  xx,yy=coords11(x,y,loc,az)
  plant11(xx,yy,U(.071,.126),level+ht(y)+.031)
 finish('铁皮上积落的梧桐叶 · %02d'%(idx+1),49,loc,az)
def store82():
 start('48f · 红旗村｜小棚、檐板与斑驳木门',note82)
 data=[
 (139.011,-917.854,4.163,5.628,2.122,243,71,2,0),
 (139.115,-912.139,6.941,6.205,2.315,243,250,2,1),
 (139.7,-897.735,6.426,5.338,2.532,227,71,2,0),
 (137.654,-891.022,5.511,7.503,2.451,243,250,2,1),
 (138.461,-884.263,4.611,8.251,2.301,243,123,1,0),
 (138.188,-879.491,4.962,7.611,2.903,242,71,2,0),
 (138.891,-874.57,4.89,6.96,2.661,243,250,1,1),
 (137.977,-867.48,9.08,7.669,2.734,227,125,3,1),
 (137.67,-861.818,2.472,7.462,2.648,243,71,1,0)]
 for j,(x,y,w,d,z,k,r,n,m)in enumerate(data):
  shed82((x,y),pi*.5+.046+U(-.012,.012),w,d,z,k,r,n,m,j)
 refs[shedkey82]=['rain-106','红旗村 · 矮檐小棚','沿 EAB-XT-169146 拆分，门洞位置、远端棚顶和雨棚据雨天录像推演。']
 # A lower enclosure in the back yard beside the stair.
 for j,(x,y,d,w,h)in enumerate([(150.128,-917.791,4.452,5.968,2.076),(144.593,-917.876,3.799,4.633,2.196),(150.517,-912.314,3.639,5.328,2.614)]):
  z=ground(x,y)
  m=3 if j!=1 else 123
  box(x,y,z+h*.5-.581,w,d,h+1.162,243)
  box(x,y,z+h,w+.325,d+.126,.119,m)
  box(x,y-d*.5,z+h-.163,w+.213,.141,.206,71)
  coll(x,y,w,d)
  for t in range(2):
   box(x-w*.5,y-d*.248+t*1.614,z+.976,.083,1.103,2.262,58)
  for i in range(156):
   xx=x+U(-w*.5,w*.5);yy=y+U(-d*.5,d*.5);a=U(.019,.054);b=U(.01,.064)
   face([(xx-a,yy,z+h+.079),(xx,yy+b,z+h+.067),(xx+a,yy,z+h+.087),(xx+a*.394,yy-b,z+h+.064)],pick([58,249,123,71,121]))
  for i in range(8):
   xx=x+U(-w*.462,w*.497);yy=y+U(-d*.5,d*.451)
   plant11(xx,yy,U(.063,.231),z+h+.064)
 finish('过道下的小院棚屋、散叶和压檐石',141)
 for x0,x1,y0,y1,h in [(149.894,151.889,-920.556,-920.556,2.521),(155.265,155.265,-921.909,-918.219,2.669),(150.829,150.829,-920.498,-916.8,2.352)]:
  z=ground(x0,y0)
  box((x0+x1)/2,(y0+y1)/2,z+h*.5-.131,x1-x0+.176,y1-y0+.188,h+.236,243)
  box((x0+x1)/2,(y0+y1)/2,z+h,x1-x0+.261,y1-y0+.27,.069,71)
  coll((x0+x1)/2,(y0+y1)/2,x1-x0+.176,y1-y0+.188)
 finish('阶沿短墙',164)
store82()
def archTree82(x,y,h,sx,sy,r,seed,base=0):
 # A leaning trunk with pressure roots and a crown following real branch tips.
 rng=random.Random(seed);z=base or ground(x,y)+.076
 def t(a,b,c):return x+a,y+b,z+c
 def axis(m):return t(sx*(.63*m+.37*m*m)+r*.398*sin(m*11.99),sy*m+r*.572*sin(m*9.01),m*h)
 pts=[axis(k)for k in [-.06,.034,.186,.262,.403,.477,.621,.699,.86,.963,1]]
 line(pts,lambda j:r*[1.34,1.17,.951,.903,.751,.629,.511,.374,.227,.13,.018][j],236,12)
 coll(x,y,r*2.12,r*2.12)
 for n in range(7):
  a=rng.uniform(0,tau)
  line([t(.0,.0,.701),t(.792*r*cos(a),.792*r*sin(a),.171),t(2.1*r*cos(a),2.1*r*sin(a),.052),t(4.311*r*cos(a),4.311*r*sin(a),-.098)],lambda j:r*(.621-.17*j),236,8)
 for k in range(12):
  p=pts[4+k//3];alpha=2.398*k+seed
  a,b=cos(alpha),sin(alpha)
  d=U(.134,.391)*h;start0=p[2]-z
  q0=(p[0]+a*d*.294,p[1]+b*d*.287,p[2]+h*U(.04,.131))
  q1=(p[0]+a*d*.591,p[1]+b*d*.638,p[2]+h*U(.159,.227))
  q2=(p[0]+a*d,p[1]+b*d,p[2]+h*U(.211,.316))
  line([p,q0,q1,q2],lambda j:r*(.41-.123*j)*(1.-k*.039),236,8)
  for j in [-1,1]:
   a0=alpha+j*rng.uniform(.746,1.692)
   d0=rng.uniform(.058,.149)*h
   e=(q1[0]+d0*cos(a0),q1[1]+d0*sin(a0),q1[2]+rng.uniform(.021,.171)*h)
   m=((q1[0]+e[0])*.5,(q1[1]+e[1])*.5,(q1[2]+e[2])*.5+.338)
   line([q1,m,e],lambda j1:r*(.169-.074*j1),236,5)
   for j1 in [-1,1]:
    a1=a0+j1*rng.uniform(.41,1.191)
    line([m,(m[0]+.31*cos(a1),m[1]+.31*sin(a1),m[2]+.37),(m[0]+.71*cos(a1),m[1]+.71*sin(a1),m[2]+.53)],lambda idx:.018-.008*idx,236,4)
  size=U(.317,.521)*h
  plant11(q2[0],q2[1],max(2.529,size),max(ground(*q2[:2])+3.576,q2[2]-size*.609))
 for t0 in range(3):
  a=rng.uniform(0,tau)
  xx=x+sx+1.53*cos(a);yy=y+sy+1.53*sin(a)
  plant11(xx,yy,.45*h,z+h*.667)
 finish('树干 · 不对称分杈、根颈与侧枝',271,smooth=1)
def treeLine82():
 start('48g · 红旗村｜向巷心水平伸出的树冠',note82)
 for i,(x,y,h,sx,sy,r)in enumerate([(132.29,-887.76,12.718,-.188,.224,.164),(132.37,-880.36,10.677,6.492,.264,.232),(131.056,-874.191,9.316,.745,-.184,.144),(146.761,-914.635,9.528,-2.119,-.476,.229),(138.817,-913.024,7.418,-1.597,-.417,.122),(134.121,-870.382,9.865,-1.927,-.475,.16),(130.344,-865.71,10.913,4.117,2.552,.217),(138.726,-897.018,8.341,-1.419,-.324,.156)]):
  if i==4:x,y=147.971,-912.062
  if i==7:x,y=141.115,-906.965
  if i==3:x,y=147.49,-914.931
  if i==5:x=130.029
  archTree82(x,y,h,sx,sy,r,768892+i,bed82(x,y))
 for x,y in [(146.719,-912.754),(147.772,-915.216),(137.611,-918.916),(143.726,-907.885),(136.339,-858.463),(132.11,-884.83),(132.799,-893.179),(131.782,-888.093),(131.548,-876.151)]:
  for i in range(11):
   a,b=x+U(-.491,.431),y+U(-.819,.814);plant11(a,b,U(.094,.313),bed82(a,b)-.063)
 for i,(x,y,h) in enumerate([(142.62,-908.163,8.18),(179.516,-918.671,9.188),(143.473,-891.562,10.848),(115.186,-915.498,11.782),(135.881,-857.976,11.447),(151.117,-855.441,7.169),(170.941,-928.997,9.71),(178.931,-932.618,9.163),(117.131,-862.17,7.434),(118.414,-887.341,7.392),(148.389,-868.673,10.241)]):
  if i==4:archTree82(x-.24,y+.619,h,-1.326,.876,.156,153176)
  elif i!=6:plant11(x,y,h,ground(x,y)-.163)
treeLine82()
def endwalls82():
 start('48h · 红旗村｜山墙、巷底与公用电线',note82+' 第 68、82 秒巷口的山墙、旧瓦和架空电线。位置以土坎和窗透视推演。')
 w=4.617;a=151.354;yt=-924.935;yb=-929.786;cx=a-.5*w
 h=passageHeight81(a);b=h+2.871
 box(cx,(yb+yt)*.5,(b+h-3.782)*.5,w,yt-yb,b-h+3.782,242)
 coll(cx,(yb+yt)*.5,w,yt-yb)
 box(cx,yt,h-.348,w,.157,.988,243)
 box(cx,(yb+yt)*.5,b,w+.438,yt-yb+.618,.126,71)
 box(cx,yt+.372,b-.063,w+.424,.117,.169,123)
 for x in [a,a-w]:
  box(x,yt+.081,h+1.361,.131,.117,3.075,227)
  segment((x-.093,yt+.161,h-.384),(x-.093,yt+.161,b+.116),.056,128,8)
 window11(cx,yt+.021,h+1.659,1.086,1.082,48,19,0)
 roofEdge82(cx,yt,h+2.311,1.346,.471,250)
 box(152.957,yt-.055,h+.647,3.511,.234,2.672,242)
 box(152.957,yt-.084,h+2.044,3.571,.382,.157,71)
 coll(152.957,yt-.055,3.496,.233)
 for j in range(12):
  x=cx+U(-2.,2.)
  box(x,yt+.027,h+.468,.069,.057,.102,71)
 finish('上坡小平房与旧墙',214)
 # Public service cable from the pole at the turn into the fuse boxes at shoulder height.
 x=132.068;y=-917.202;z=passageHeight81(x)
 for u in [(-.181,.54,.143),(.241,-.21,.177),(.829,.27,.056)]:
  spliced82((x,y+u[1],z+5.557+u[0]),(X82+.426,Y82+.587,25.019+u[1]),u[2]+.168,244,.018,13)
 for i,(m,q,r0) in enumerate([(132.095,-914.52,24.479),(131.19,-904.821,23.49),(130.752,-896.349,23.136),(130.339,-890.695,22.818)]):
  if i==0:
   m0,q0,r1=m,q,r0;continue
  for j in range(3):spliced82((m0,q0,r1+j*.086),(m,q,r0+j*.082),U(.119,.432),8 if j==2 else 244,.011+j*.0014,13)
  m0,q0,r1=m,q,r0
 for j in range(4):
  spliced82((x,y+.112*j,z+4.162+.081*j),(112.296,-921.041+j*.146,23.56+.071*j),.363,244,.013,18)
 finish('巷尾线网',189)
endwalls82()
