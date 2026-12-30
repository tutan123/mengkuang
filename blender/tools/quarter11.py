"""Reusable residential parts. Placement derives from the winding, distance to the
nearest opposing wall and the surveyed roof. No cadastral silhouette is displaced.
"""
from terrain11 import read
import csv
sq11=random.Random(54860)
# Remove a legacy plate only if we actually authored a new one at an entrance.
oldcards11={q['hl']:q['name'] for q in json.loads((R.parent/'v4/areas/plates.json').read_text(encoding='utf8'))}
oldgroups11={n:[i,j]for n,i,j in json.loads((R.parent/'v4/areas/extras.json').read_text(encoding='utf8'))['groups']}
replacedcards11=[]
doors11=[]
def k11(x):return 'HL-'+x
def label11(k):
 if k in verified11:return verified11[k]
 return registered11.get(k,['',''])[1]
verified11={q[5]:q[0]for q in list(csv.reader((R.parent/'v4/areas/居民楼号复核.csv').open(encoding='utf-8-sig')))[1:]if q[5]}
registered11=read('v7/map/scene.js')['register']
near11=read('v7/map/district10.js')
# The codes remain selectable. A near replacement supersedes its matching strip only, keeping v7 in its own project.
retired11.extend([0,1,2,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])
def best_edge11(key,tar,aim=None):
 def score(e):
  width,a,p=e
  return math.dist(p[:2],tar)-width*.13+(0 if aim is None else (1-cos(a-aim))*18)
 return min(ring_edges(ring11[key][0]),key=score)
def door_shift11(x,w,n):return -.5*w+(x+.5)*w/n
def plate11(x,y,z,w,h,k):
 face([(x-w*.5,y,z-h*.5),(x-w*.5,y,z+h*.5),(x+w*.5,y,z+h*.5),(x+w*.5,y,z-h*.5)],k)
def cornice11(x,y,z,w,d,h,k):
 # Closed where visible with the back against a wall.
 a=x-w*.5;b=x+w*.5;c=y-d*.5;r=y+d*.5;u=z-h*.5;t=z+h*.5
 face([(a,c,u),(a,r,u),(a,r,t),(a,c,t)],k)
 face([(b,c,u),(b,r,u),(b,r,t),(b,c,t)],k)
 face([(a,c,u),(a,r,u),(b,r,u),(b,c,u)],k)
 face([(a,c,t),(a,r,t),(b,r,t),(b,c,t)],k)
 plate11(x,r,z,w,h,k)
def bead11(x,y,z,w,h,m=134):
 plate11(x,y,z,w,h,m)
def window11(x,y,z,w,h,trim=134,style=0,grade=1):
 k=pick([111,112,112,113,114,114,115,131,132])
 if grade:
  # A mesh recess, over-sill, two or three metal casements and the high transom.
  cornice11(x,y-.047,z,w+.167,.149,h+.166,3)
  plate11(x,y+.036,z,w+.098,h+.096,trim)
 else:plate11(x,y+.026,z,w+.135,h+.163,trim)
 plate11(x,y+.047,z,w,h,k)
 if grade:
  for sign in [-1,1]:
   box(x+sign*(w*.5+.012),y+.078,z,.042,.085,h+.044,trim)
  box(x,y+.071,z-h*.5-.072,w+.267,.277,.091,105 if style%3 else 75)
  box(x,y+.094,z+h*.5+.021,w+.129,.145,.055,trim)
 m=2 if w<1.811 else (4 if w>2.66 or style%3==1 else 3)
 for j in range(1,m):
  X=x+w*(j/m-.5)
  if grade:box(X,y+.095,z,.047,.071,h,trim)
  else:plate11(X,y+.055,z,.048,h,trim)
 if style%4!=2:bead11(x,y+.13,z+h*.222,w,.043,trim)
 if style%4==3:bead11(x,y+.13,z-h*.241,w,.042,trim)
 if grade and style%7==1:
  # One sash cracked open, exposing its reveal. It rotates around a real hinge.
  w1=w/m;A=.17 if style%2 else .408
  x0=x-w*.5
  for d in [0,1]:
   box(x0+w1*cos(A)*d,y+.115+w1*sin(A)*d,z-h*.15,.053,.053,.68*h,trim)
  for d in [-.49,.193]:
   box(x0+.5*w1*cos(A),y+.115+w1*.5*sin(A),z+h*d,w1,.038,.048,trim,rot=A)
  box(x0+.5*w1*cos(A),y+.115+w1*.5*sin(A),z-.148*h,w1-.031,.034,h*.656,pick([113,114,132]),rot=A)
def guard11(x,y,z,w,h,depth,m=6,step=.167):
 for s in [-1,1]:
  for a in [0,h]:box(x+s*w*.5,y-depth*.5,z+a,.039,depth,.036,m)
  box(x+s*w*.5,y,z+h*.5,.041,.047,h+.036,m)
 for a in [.01,.189,h-.153,h]:box(x,y,z+a,w+.064,.035,.036,m)
 n=max(3,round(w/step))
 for j in range(1,n):plate11(x+w*(j/n-.5),y+.008,z+h*.5,.021,h,m)
def engine11(x,y,z,grade=1):
 a=pick([10,14,62,116,127,128])
 box(x,y+.189,z,.87,.374,.604,a)
 for dx in [-.269,.286]:
  box(x+dx,y+.19,z-.349,.052,.543,.064,8)
 plate11(x+.099,y+.382,z,.472,.464,51)
 if grade:
  rim=[(x+.092+.218*cos(t),y+.406,z+.218*sin(t))for t in np.arange(0,tau-.02,pi/9)]
  line(rim,.017,6,4,True)
  for i in range(9):
   r=(i-4)*.047
   plate11(x+.093,y+.429,z+r,2*math.sqrt(.0479-r*r),.0185,6)
  segment((x+.094,y+.389,z),(x+.094,y+.436,z),.052,116,7)
  for j in range(3):box(x-.277,y+.393,z-.204+.048*j,.128,.022,.017,116)
  line([(x-.411,y+.183,z-.146),(x-.602,y+.136,z-.319),(x-.681,y+.063,z-.134),(x-.67,y-.13,z+.237)],.026,128,5)
 else:
  for i in range(6):plate11(x+.098,y+.401,z+(i-2.5)*.068,.421,.022,116)
def washing11(x,y,z,w):
 for s in [-1,1]:segment((x+w*.451*s,y-.51,z-.184),(x+w*.454*s,y,z),.014,7,5)
 segment((x-w*.51,y,z),(x+w*.51,y,z),.015,7,6)
 for j in range(3):
  X=x+.251*w*(j-1);d=U(.342,.521);h=U(.46,.812)
  m=pick([55,54,59,28,57,56,25,63])
  def q(u,t):return (X+d*(u-.5)+.012*sin(t*5),y+.029*cos(13*u)+.08*t**2,z-.02-h*t+.046*sin(u*7+t*3)*t)
  grid([[q(t/5,f/3) for t in range(6)]for f in range(4)],m)
  if j%2==1:
   for s in [-1,1]:
    A=X+s*d*.46;B=X+s*d*.829
    face([(A,y,z-.042),(B,y,z-.166),(B-.021*s,y+.036,z-.321),(A,y+.033,z-.193)],m)
  for t in [-.116,.116]:box(X+t,y,z-.014,.022,.041,.084,31)
def portal11(x,y,z,w,style,level,loc,az,address='',detail=1):
 h=min(2.711,level-.333)
 if h<1.95:return
 cornice11(x,y+.046,z+h*.5,w+.39,.279,h+.41,105 if style==0 else 103)
 plate11(x,y+.201,z+h*.5,w+.038,h+.037,51)
 k=pick([47,48,8,116,135])
 for side in [-1,1]:
  dx=x+side*w*.247
  plate11(dx,y+.221,z+h*.439,w*.471,h*.856,k)
  plate11(dx,y+.238,z+h*.551,w*.383,h*.458,78)
  if detail:
   for v0 in [-.124,0,.124]:plate11(dx+v0*w,y+.25,z+h*.551,.023,h*.459,k)
   for j in range(3):plate11(dx,y+.251,z+h*(.353+j*.14),w*.381,.018,k)
   box(dx-side*w*.168,y+.267,z+h*.431,.036,.064,.314,7)
   if style==0:
    box(x+side*(w*.5+.112),y+.176,z+h*.5,.108,.17,h+.04,16)
    for j in range(4):plate11(x+side*(w*.5+.112),y+.27,z+h*.32+j*.212,.036,.097,20)
 for j in range(max(1,int(w/.17))):plate11(x-w*.47+.12+j*.164,y+.233,z+h*.936,.024,h*.122,k)
 box(x,y+.639,z+h+.283,w+.923,1.576,.114,71)
 box(x,y+1.41,z+h+.248,w+.957,.177,.209,109 if style==2 else 105)
 if detail:
  for s in [-1,1]:
   segment((x+s*(w*.44),y+.178,z+h+.584),(x+s*(w*.468),y+1.183,z+h+.327),.024,8)
  box(x,y+.401,z+h+.179,.356,.155,.087,22)
  lightmap.append([*transform(x,y+1.041,z+h+.213,loc,az),.67,.486,.245,2.995])
  if address:
   card=str(address).split('-')[-1]
   box(x+w*.5+.453,y+.227,z+1.963,.753,.059,.379,17)
   box(x+w*.5+.453,y+.261,z+1.963,.68,.019,.324,60)
   line_sign(card,x+w*.5+.453,y+.284,z+1.968,.526,.21,19,loc,az,.012,58)
   box(x-w*.5-.52,y+.232,z+1.431,.474,.124,.552,6)
   for j in [-.123,.123]:
    plate11(x-w*.5-.52+j,y+.299,z+1.483,.147,.091,8)
def roof11(key,style=0,scale=1.,terrace=True):
 # Use a circuit of the real eaves before placing anything on a flat roof.
 r=ring11[key][0];o=survey11[key];X,Y,Z=o['loc']
 z=Z+o['h'];mark=len(v)
 if o['pitch']:return
 pieces=sorted(ring_edges(r),reverse=True)
 eligible=[]
 color=pick([121,122,123,45,75]if style!=2 else[105,110,109])
 for j,(w,az,loc)in enumerate(pieces):
  u,v0,_=loc
  if w<.23:continue
  box(u,v0,z+.153,w+.096,.137,.323,105 if not style else 106,rot=az)
  box(u,v0,z+.341,w+.125,.243,.082,color,rot=az)
  if w>12 and (abs(sin(az))>.77 or j==0):
   eligible.append((w,az,loc))
 if not eligible or not terrace:return
 def inside(x,y):
  flag=False
  for ring in ring11[key]:
   for a,b in zip(ring,ring[1:]+ring[:1]):
    if (a[1]>y)!=(b[1]>y) and x<a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]):flag=not flag
  return flag
 w,az,loc=eligible[0];X,Y,Z=loc;mark=len(v)
 def has(x,y,d,h):
  return all(inside(*coords11(x+d*s,y+h*t,loc,az))for s in [-.51,.51]for t in [-.51,.51])
 if w>20 and has(0,-5.11,5.26,4.26):
  box(0,-5.11,z+.909,4.911,3.72,1.831,105)
  box(0,-5.11,z+1.86,5.126,4.104,.12,121)
  plate11(1.23,-3.247,z+.833,.995,1.617,47)
  plate11(-.751,-3.244,z+1.154,1.392,.652,12)
  box(-.768,-3.249,z+1.154,.054,.052,.657,127)
 if style==2 and w>22:
  for x in [-3.13,4.034]:
   if has(x,-4.186,1.55,2.26):
    box(x,-4.186,z+.732,1.437,2.07,1.482,124)
    for d in [-.439,.439]:segment((x,-4.185+d,z+1.465),(x,-4.185+d,z+1.538),.401,62,10)
 for j in range(max(2,min(int(w/10),6))):
  x=(j+.5)*w/max(2,min(int(w/10),6))-.5*w
  if not has(x,-1.687,2.62,2.381):continue
  if j%3==1 and style!=2:
   # Tubular solar collector and horizontal insulated cylinder.
   segment((x-.956,-2.27,z+1.477),(x+.956,-2.27,z+1.477),.254,124,10)
   for e in [-1,1]:
    box(x+e*.728,-2.27,z+.675,.052,.062,1.357,62)
    segment((x+.79*e,-2.27,z+1.46),(x+.79*e,-.79,z+.354),.033,6)
   face([(x-.834,-2.26,z+1.41),(x+.834,-2.26,z+1.41),(x+.834,-.784,z+.342),(x-.834,-.784,z+.342)],92)
   for a in range(6):segment((x-.741+.29*a,-2.26,z+1.456),(x-.741+.29*a,-.784,z+.38),.026,93,4)
  elif style!=2 and j%2==0:
   H=U(1.171,1.921);q=U(.38,.631)
   segment((x,-1.953,z+.217),(x,-1.953,z+H),q,124,14)
   for b in [.39,H-.14,H]:
    segment((x,-1.953,z+b),(x,-1.953,z+b+.061),q+.016,6,14)
   for a in [-.24,.24]:
    box(x+a,-1.94,z+.138,.072,.614,.282,8)
  else:
   box(x,-1.721,z+.344,.629,.693,.763,103)
   box(x,-1.721,z+.779,.786,.796,.123,122)
 if w>31 and scale>=1 and has(.292*w,-4.7,7.8,5.23)and style!=2 and sq11.random()<.452:
  for a in [-1,1]:
   for b in [-1,1]:box(.292*w+3.267*a,-4.68+b*2,z+1.072,.073,.091,2.159,8)
  face([(.292*w+3.649*a,-4.68+2.38*b,z+2.161+.151*b) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]],pick([125,133,122]))
 to_site11(mark,loc,az)
