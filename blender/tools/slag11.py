"""Footing plants, slag, compacted aprons, cracks, drainage and occlusion.
Distribution avoids the lane centre and overhead silhouettes of the controls."""
def scatterI():
 global marketShade11
 marketShade11=globals().get("marketShade11",[])
 start('49e · 合力｜芒草、堆料、接缝和排水',refI)
 def shade(x,y,w,d,density,a=0):
  marketShade11.append([*rawI(x,y)[:2],a+azI,w*scaleI,d*scaleI,density])
 for ring in solids:
  x,y=uvI(*np.mean(ring,axis=0));shade(x,y,1.21,1.191,.53)
 for t in [-83,-113,-145,-177]:shade(-6.436,t,18.409,24.227,.439)
 for x,y,w,d in [(rightI-wRI/2,-5.02,5.431,10.681),(leftI+wLI/2,0,5.122,5.454),(0,0,24.613,3.182),(17.7,-44.421,11.354,5.546)]:
  shade(x,y,w,d,.473)
 a=iron11['gate']
 shade(*a[:2],9.274,4.658,.563,a[2])
 pickR=seedI.uniform
 def pt(x,y,d=.018):return (x,y,fI(x,y)+d)
 def grass(x,y,h,s):
  Z=fI(x,y)
  for i in range(s):
   a=pickR(-pi,pi);l=pickR(.14,.63)*h;b=pickR(.36,1.246)*h
   X=x+.136*h*cos(a);Y=y+.136*h*sin(a)
   width=pickR(.013,.037)*min(h,1.28)
   blade=[]
   for q in [0.,.57,1.]:
    u=l*q*q;w=width*(1.-q*.974)
    blade.append([(X+u*cos(a)+t*w*sin(a),Y+u*sin(a)-t*w*cos(a),Z-.066+b*(q-.184*q**3))for t in [-1,1]])
   grid(blade,seedI.choice([94,94,166,96,166,206,201]))
   if h>1.05 and i%5==0:
    u=X+.43*l*cos(a);t=Y+.43*l*sin(a)
    segment((X,Y,Z-.023),(u,t,Z+h),.009,94,4)
    face([(u-.038,t,Z+h-.053),(u+.045,t+.018,Z+h),(u+.122,t+.056,Z+h+.246),(u+.039,t,Z+h+.148)],255)
 def bush(x,y,h):
  plant11(*rawI(x,y)[:2],h*scaleI,rawI(x,y,fI(x,y))[2])
  if h>.589:shade(x,y,.473*h,.454*h,.346)
 # Shrubs and broken thickets seen on both sides of the corridor approach.
 for i,(x,y,w,d,N,H)in enumerate([(-32.,9.,13.,11.,61,2.62),(-18.,3.,3.6,8.,25,1.83),(-32.,-17.,8.,17.,51,3.354),(29.,6.,10.,8.,57,3.433),(20.,6.,1.784,5.,28,1.264),(16.,-23.,6.,16.,46,1.813),(-7.,-19.,5.,4.,29,1.327),(-33.,41.,11.,11.,67,3.711),(-17.651,48.116,6.,4.,76,2.452),(-10.954,52.928,3.8,2.7,31,1.572),(15.884,41.657,5.5,8.,66,2.684),(-6.,86.,7.,11.,36,3.828),(34.,-25.,5.,27.,74,2.848),(-36.,-68.,7.,13.,61,4.448),(-22.,-142.,3.,52.,86,3.679),(11.,-137.,4.,51.,82,3.367),(-5.,-203.,21.,3.,46,3.111)]):
  for j in range(N):
   r=pickR(0,tau);t=math.sqrt(seedI.random())
   X=x+w*t*cos(r);Y=y+d*t*sin(r)
   h=pickR(.256,H)*(1.128-.617*t)
   if h>.526:bush(X,Y,h)
   grass(X,Y,pickR(.317,1.286),seedI.randint(7,16))
  doneI('芒草和灌丛 '+str(i+1),148)
 # Low sedges on the transverse joints and a row growing along the old hopper.
 for x,y,r,w,N in [(-10.7,19,11.21,4.37,74),(26.2,22.1,8.,13.,139),(-27.154,16.67,9.117,12.433,176),(-3.,9.19,4.117,2.833,31),(1.,22.471,3.28,.164,11),(-13.,43.,5.,1.81,53),(10.,39.,2.19,9.,37),(-1.,-64.,18.,12.,48)]:
  for j in range(N):
   X=x+pickR(-r,r);Y=y+pickR(-w,w)
   grass(X,Y,pickR(.192,.67 if r<6. else 1.216),seedI.randint(6,13))
  doneI('厂坪的高草与蒿秆',112)
 # Small heaves and brittle branching fractures. Keep them off wall surfaces.
 def split(x,y,phi,n,t,branch=True):
  for j in range(n):
   phi+=pickR(-.51,.51);L=pickR(.119,.539);X=x+L*cos(phi);Y=y+L*sin(phi)
   k=pickR(.542,1.268);u=t*sin(phi);d=t*cos(phi)
   face([pt(x+u,y-d),pt(x-u,y+d),pt(X-k*u,Y+k*d),pt(X+k*u,Y-k*d)],182 if j%6 else 202)
   if branch and j%7==3:split(X,Y,phi+1.108,5,t*.53,False)
   x=X;y=Y
 for j in range(12):
  y=41.-12.69*j
  for m in range(13):split(pickR(-17,21),y+pickR(-6.4,6.11),pickR(0,tau),seedI.randint(8,26),pickR(.011,.039))
  doneI('板缝、剥落和修补痕迹',96)
 for X,Y,w,d,N,r in [(1.04,28.69,14.767,11.,93,.153),(-11.4,5.87,8.25,12.6,251,.491),(-5.644,-8.331,6.31,5.419,96,1.004),(-28.,-32.,8.,21.,138,.515),(-8.,-109.,11.791,19.47,141,.261),(22.,16.,4.41,21.,125,.432),(11.,39.,3.591,8.422,147,.388)]:
  for j in range(N):
   x=X+pickR(-w,w);y=Y+pickR(-d,d);size=r*pickR(.063,.453)
   h=pickR(.17,.89)*size;Z=fI(x,y)+.011
   col=seedI.choice([103,182,202,228,201,179,180,183])
   hull=[(x+pickR(.39,1.22)*size*cos(u),y+pickR(.219,.88)*size*sin(u),Z-h*.42)for u in np.arange(5)*tau/5]
   pts=[(x+(a-x)*.61,y+(b-y)*.733,Z+pickR(.433,1.154)*h)for a,b,_ in hull]
   grid([hull,pts],col,True);face(pts,col)
  doneI('散落砖块和炉渣',94)
scatterI()

def coverI():
 start('49f · 合力｜门房两边的围墙及荒坡',refI)
 R0=seedI.uniform
 def clump(X,Y,w,d,n,m,factor=1):
  for i in range(n):
   a=R0(-pi,pi);r=R0(.063,1.)
   x=X+w*cos(a)*r;y=Y+d*sin(a)*r
   z=fI(x,y);h=R0(.316,m)*factor
   plant11(*rawI(x,y)[:2],scaleI*h,rawI(x,y,z)[2])
   if i%5==1:
    for _ in range(4):
     t=R0(.188,.702)
     p=[(x,y,z-.069),(x+.13*sin(a),y+.194*cos(a),z+t),(x+.413*cos(a),y+.072*sin(a),z+t*1.46)]
     line(p,.012,189,4)
     for k in range(3):
      u,t,b=p[-1]
      face([(u,t,b),(u+.113*cos(k*2),t+.088*sin(k*2),b+.117),(u+.224*cos(k*2),t+.157*sin(k*2),b+.086)],94)
 g=iron11['gate'];a=g[2]
 # An infill enclosure follows the descending bank at both sides.
 for j,(c,d)in enumerate([(g[5],g[5]+16.23),(-31.19,-g[7]-g[8])]):
  for i,x in enumerate(np.arange(c,d,.947)):
   t=seedI.uniform(-.023,.013)
   X,Y=localI(x+.47,t,g,a)
   Z=fI(X,Y);h=2.239+R0(-.07,.078)
   box(X,Y,Z+h*.435,.951,.137,h*1.161,253 if j else 228,0,a)
   x0,y0=localI(x,t,g,a)
   pieI(x0,y0,.113,.157,Z-.323,Z+h+.227,191 if j else 199)
   box(X,Y,Z+h-.091,.96,.186,.146,199,0,a)
   collI(X,Y,.952,.216,a)
   if i%3==0:
    X,Y=localI(x+.16,t+.936,g,a)
    clump(X,Y,.882,.691,9,3.472)
    X,Y=localI(x-.622,t-.858,g,a)
    clump(X,Y,.992,.579,7,3.861)
   if i%5==1:
    X,Y=localI(x+.16,t-1.529,g,a);Z=fI(X,Y)
    plant11(*rawI(X,Y)[:2],seedI.uniform(4.692,7.813),rawI(X,Y,Z)[2])
 doneI('围挡与榆树',405)
 # On approach, the curtain of low vegetation is behind, never in the deck.
 bridge=iron11['bridge'];b=bridge[2]
 for s in [-1.,1.]:
  for j in range(9):
   Y0=bridge[4]*j/8
   X,Y=localI(7.59*s,Y0,bridge,b)
   clump(X,Y,1.284,1.51,15,2.442)
   X,Y=localI(11.65*s,Y0,bridge,b)
   clump(X,Y,2.591,1.69,9,4.411)
   if j%3==0:
    X,Y=localI(s*4.948,Y0,bridge,b)
    clump(X,Y,.491,.639,12,1.696)
 # Cast iron inspection lid visible at the end of the approach.
 X,Y=localI(1.75,10.55,bridge,b);Z=fI(X,Y)
 segment((X,Y,Z+.041),(X,Y,Z+.058),.362,145,26)
 line([(X+.351*cos(m*tau/28),Y+.351*sin(m*tau/28),Z+.061)for m in range(28)],.019,191,5,True)
 for j in range(10):
  x=(j-4.5)*.061
  box(X+x,Y,Z+.066,.023,2.*math.sqrt(.106-x*x),.008,191)
 doneI('桥边芦草、检修口',156)
 # Beyond the steelwork. Retain a pocket for walking under each truss.
 for j,(X,Y,w,d,h)in enumerate([(-39.,12.,8.8,22.,5.41),(-32.3,30.,7.96,8.,2.515),(32.2,17.,6.51,11.,5.71),(24.9,20.77,3.865,6.616,2.774),(28.582,2.471,6.,6.311,3.561),(-14.12,13.548,5.,3.721,1.047),(-29.271,-8.115,4.691,12.817,2.382),(-29.491,-163.,4.,31.621,3.71),(-6.217,-201.382,13.26,1.682,6.112)]):
  clump(X,Y,w,d,54,h)
 doneI('料仓背后的次生林',312)
 # Loose piles and damp material between the conveyor feet and the arch.
 for x,y,w,d,h in [(-45.91,4.864,6.119,7.81,3.453),(-34.12,-9.41,3.13,5.11,1.656),(15.848,-10.13,5.324,6.814,1.539),(-22.34,-39.24,6.181,4.611,2.117),(-26.64,-119.448,4.822,12.54,3.801),(-18.66,-174.58,1.671,3.174,.699)]:
  rows=[]
  for j in range(6):
   t=1.-j/5.14
   row=[]
   for m in range(16):
    a=m*tau/16;u=R0(.826,1.172)*t
    X=x+w*u*cos(a);Y=y+d*u*sin(a)
    row.append((X,Y,fI(X,Y)-.177+h*(1.-t)*R0(.832,1.082)))
   rows.append(row)
  grid(rows,193,True)
  face(rows[-1],193)
  collI(x,y,w*1.171,d*1.143)
 doneI('后排遗留堆料',452)
coverI()
