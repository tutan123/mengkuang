"""Heli coking plant. Inclined, open-sided concrete and brick galleries. The
first high gallery and the descending gallery have actual window holes.
No photographic surfaces. Measured proportions and inference in conveyorfit11.
"""
from worksframe11 import rawI,uvI,ORIGIN as siteI,YAW as azI,SCALE as scaleI
iron11=json.loads((R/'tools/conveyor11.json').read_text(encoding='utf8'))['geometry']
from worksframe11 import CLEAR
cleared11=globals().get("cleared11",[])
cleared11.append([list(rawI(*p)[:2])for p in CLEAR])
sI,lI,rI,hI,HlI,hBinI,gradeI,wLI,dLI,wRI,dRI,cI=iron11['span']
rearI=iron11['back'];rightI=-sI/2;leftI=sI/2
seedI=random.Random(2120359)
refI='合力焦化片区 2 号地块 · 用户矿区片 222、266.65、282、306、312 和 317 秒。廊桥在片内联合拟合；落位参考 HL-C9C7881E8 长轴，非测量定位。后排厂房长宽与内部为估计。'
def doneI(name,dist=392):
 for j,pt in enumerate(v):v[j]=rawI(*pt)
 finish(name,dist)
def collI(x,y,w,d,a=0):
 coll(*rawI(x,y)[:2],w*scaleI,d*scaleI,azI+a)
def localI(x,y,ori,a):
 return ori[0]+cos(a)*x-sin(a)*y,ori[1]+sin(a)*x+cos(a)*y
def switchI(i,x,y,a):
 to_site11(i,(x,y,0),a)
def pieI(x,y,w,d,z,Z,k):
 if Z-z>.002:box(x,y,(z+Z)*.5,w,d,Z-z,k)
def gI(x,y):
 return (float(zroad(*rawI(x,y)[:2]))-siteI[2])/scaleI
def fI(x,y):
 # Built aprons above ground. Feather to unmodified road/terrain on all sides.
 top=.016+.0054*y+.000016*y*y+min(.03,max(-.058,-x*.002))
 if y< -54:top-=min(1.491,(-54-y)*.0337)
 if y>45:top-=.0037*(y-45)
 # Gravel area above the right column bases.
 t=max(0.,min(1.,(-x-4.11)/14.68))
 top+=t*min(1.,max(0.,(y+54.)/29.89))*min(1.,max(0.,(38.-y)/20.47))*(gradeI+.104)
 w=max(0.,min(1.,(y+218.)/16.711,(98-y)/14.,(44.-x)/13.,(x+53.)/15.381))
 if y< -72:w=min(w,max(0.,min(1.,(32.-abs(x+6.67))/11.66+max(0.,y+93)/21.)))
 ground0=gI(x,y)
 return max(ground0+.052,top*w+(ground0+.031)*(1-w))
def faceI(points,mat,walk=False):
 if walk:
  for i in range(1,len(points)-1):tops.append([[round(t,5)for t in rawI(*points[j])]for j in (0,i,i+1)])
 face(points,mat)
def fieldI():
 # The deck was below the interpolated crest at the 266.65 s shot.
 # Retain the original DEM elevation in the inspection layer.
 for i,j,target in [(386,150,1.367)]:
  if G[j,i]>target:
   adjust.append([j*937+i,target,round(float(G[j,i]),4)])
   G[j,i]=target
 start('49a · 合力｜旧混凝土场坪与地基',refI)
 # The archival GBA polygon was an opaque extruded block. Retain the plot for
 # the map, leaving the entire trussed length walkable between individual posts.
 key=k11('C9C7881E8')
 splits11[key]=[ring11[key][0]]
 for band in range(8):
  for ix0 in range(4):
   for ix1 in range(10):
    x=-54.+(ix0*10+ix1)*2.45
    for iy in range(16):
     y=-218.+(band*16+iy)*2.467
     if y< -93 and (x>26. or x< -40.):continue
     pt=[(a,b,fI(a,b))for a,b in [(x,y),(x+2.45,y),(x+2.45,y+2.467),(x,y+2.467)]]
     u=x+1.225;t=y+1.233
     # The main pad, maintenance road and the abandoned track house read as a
     # continuous walkable surface even at low geometry settings.
     gravel=u< -11 and -37<t<19 and u<-.816*t-6.91+1.1*sin(u)
     yard=abs(u)<31.7 and -84<t<56 or abs(u+6.6)<16.4 and -201<t< -75 or abs(u+.18-.58*(t-57))<14 and t>45
     mat=245 if gravel else (199 if yard else 201)
     faceI(pt,mat,True)
     for j in range(4):
      a,b=pt[j],pt[(j+1)%4]
      if min(a[0],b[0])< -50 or max(a[0],b[0])>41 or y< -215 or y>92 or(y<-89 and (x< -37. or x>22.)):
       face([a,b,(b[0],b[1],b[2]-1.456),(a[0],a[1],a[2]-1.456)],201)
   doneI('厂坪、杂土和料场 '+str(1+ix0+4*band),902)
def galleryI(label,p,q,h,t,n,w,F,cols,basement=False,rows=2):
 # Local +X runs down the conveyor. Posts are separate pairs with crossheads,
 # bracing & corbels. The wall is built from a continuous sill and separate
 # brick piers so that every vent reveals the other wall.
 X,Y=p;D=math.dist(p,q);a=math.atan2(q[1]-Y,q[0]-X);j0=len(v)
 def ht(x):return h+(t-h)*x/D
 def slab(x0,x1,y0,y1,z0,z1,k):
  pts=[(u,d,ht(u)+z0)for u,d in ((x0,y0),(x1,y0),(x1,y1),(x0,y1))]
  up=[(u,d,z+z1-z0)for u,d,z in pts]
  face(pts,k);face(up,k)
  for i in range(4):
   m=(i+1)%4
   face([pts[i],pts[m],up[m],up[i]],k)
 half=w*.5
 slab(0,D,-half-.139,half+.139,-.019,.286,199)
 slab(-.097,D+.079,-half-.238,half+.238,F-.078,F+.096,183)
 for sign in [-1,1]:
  y=sign*half
  # Accumulated soot on the underside, red clinker up to the vent sill.
  slab(0,D,y-.168,y+.168,.146,.922,183)
  slab(0,D,y-.187,y+.187,.884,.982,191)
  slab(0,D,y-.116,y+.116,.978,F-.903,179)
  slab(0,D,y-.118,y+.118,F-.215,F,180)
  for m in range(n+1):
   u=D/n
   x=m*u
   L=.1*u if m==0 or m==n else .303*u
   # End vents have the same clear width; 16 apertures on the high span.
   x0=max(0.,x-.30*u);x1=min(D,x+.30*u)
   slab(x0,x1,y-.116,y+.116,F-.906,F-.209,179 if m%5 else 181)
   if m<n:
    slab(x1-.065,x+u*.76,y-.185,y+.161,F-.921,F-.869,191)
   if m%4==0:
    pieI(x,y,.161,.302,ht(x)+.939,ht(x)+F-.002,180)
 for x in [D*i/n for i in range(0,n+1,2)]:
  box(x,0,ht(x)+F-.183,.099,w,.213,191)
 for fraction in cols:
  x=D*fraction
  top=ht(x)
  for side in [-1,1]:
   y=side*(half-.234)
   X1,Y1=localI(x,y,p,a);Z=fI(X1,Y1)
   if Z>top-.289:continue
   pieI(x,y,.61,.59,Z-.577,top+.738,183)
   pieI(x,y,.802,.73,top-.025,top+.783,199)
   pieI(x,y,.854,.823,Z-.46,Z+.647,180)
   pieI(x,y,1.086,1.181,Z-.243,Z+.105,183)
   collI(X1,Y1,.849,.848,a)
   for J in [2.563,7.13,11.934]:
    if Z+J<top-.748:
     box(x+.294,y,Z+J,.07,.181,.226,195)
  for z in [top-.029,top-4.357,top-8.76]if rows else [top-.019]:
   if z>fI(*localI(x,0,p,a))+1.632:box(x,0,z,.411,w-.277,.523,183)
 if min(h,t)<2.6:
  f0=(3.231-min(h,t))/abs(h-t)
  l=min(D,D*f0)
  xx=D-.5*l if h>t else .5*l
  collI(*localI(xx,0,p,a),l,w+.2,a)
 switchI(j0,X,Y,a)
 doneI(label,1140)
def highI():
 start('49b · 合力｜十六窗高架输送廊',refI)
 galleryI('主廊｜十六孔砖墙、梁托与三组双柱',(rightI,0),(leftI,0),rI,lI,16,3.4,cI,[.25,.5,.75])
 x,y,z,d,Z,r0,rx,rh,K,L,P=rearI
 galleryI('左支廊｜窄口至落煤斗',(leftI+wLI*.5,-3.386),(x,y+2.98),lI+.384,.452,12,3.664,3.141,[.198,.431,.786])
 galleryI('后支廊｜两段坡度与交叉线',(x-d*.5,y-.279),(x-d*.5-32.711,y-.41),4.74,-1.45,9,3.1,2.861,[.174,.482,.781])
 galleryI('后支廊｜棚前高点与钢梯',(K,L),(x-d*.5,y-4.468),P-2.113,-.313,13,3.44,2.919,[.07,.271,.556,.864])
fieldI()
highI()
