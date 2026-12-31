"""Heli exterior. Bridge chevrons, abandoned guard room, pier courses and infill
are separate meshes. Do not transcribe contacts, faces or names from the signs."""
def entranceI():
 start('49d · 合力｜旧厂门和桥头',refI)
 X,Y,a,Z,d,w,H,L,s,l=iron11['gate']
 # Front edge of the office watch window points at a narrow road bridge.
 st=len(v)
 def mark(text,x,y,z,W,H,k):
  u,t=localI(x,y,(X,Y),a)
  lettering(text,*rawI(u,t,z),W*scaleI,H*scaleI,k,azI+a,.016,110)
 def solid(x,y,u,t):
  collI(*localI(x,y,(X,Y),a),u,t,a)
 left=w-.288
 pieI(left,-d*.482,.425,d+.063,-.42,H-.422,183)
 pieI(w*.5,-d+.28,w-.289,.32,-.287,H-.423,183)
 pieI(w*.517,.024,w-.347,.34,-.39,Z+1.827,208)
 pieI(.034,-1.902,.373,4.52,-.35,H-.43,183)
 solid(left,-d*.482,.47,d+.077)
 solid(w*.514,.06,w-.336,.347)
 solid(w*.5,-d+.283,w-.297,.321)
 solid(.054,-1.869,.364,4.445)
 box(w*.5-.133,-1.791,Z+H-.314,w+.328,d+1.217,.615,183)
 for q in [0.,w-.293]:
  pieI(q,.113,.465,.493,Z+.058,Z+H-.568,199)
  box(q,-1.061,Z+H-.741,.57,3.551,.262,183)
 box(w*.5-.135,.961,Z+H-.376,w+.443,.254,.79,192)
 box(w+.03,-1.644,Z+H-.376,.241,5.365,.793,192)
 box(w*.5,.991,Z+H-.12,w+.421,.236,.199,195)
 box(w*.5-.44,1.128,Z+H-.483,1.667,.121,.423,208)
 for j in range(2):box(w*.5+.386*j,.387,Z+H-.747,.056,1.07,.091,189)
 # Broken glazing, rear return wall and bench.
 box(w*.5-.258,-d+.431,Z+2.094,w*.49,.093,1.773,195)
 for b in np.arange(1.979,w*.811,.476):box(b,-d+.533,Z+2.081,.063,.09,1.768,191)
 for i in range(4):
  h=Z+1.46+.435*i
  box(w*.49,-d+.535,h,w*.48,.068,.044,191)
 box(w*.476,-2.792,Z+.664,3.711,.518,.134,163)
 # Narrow guard bay and battered masonry. Keep separate from the wall return.
 pieI(-s*.5,-1.456,s,2.943,Z-.952,Z+l-.448,183)
 solid(-s*.5,-1.491,s,2.931)
 box(-s*.5,.099,Z+1.19,s-.24,.137,2.653,195)
 box(-s*.515,.239,Z+1.498,.322,.329,3.427,183)
 pieI(-s+.049,.142,.236,.312,Z-.236,Z+l,199)
 box(-s*.486,.118,Z+2.616,s+.106,.229,.289,199)
 for j in range(5):
  box(-.993+j*.16,.201,Z+1.237,.05,.07,2.35,116)
  box(-.711,.205,Z+.34+j*.413,.859,.092,.053,191)
 # Radius of the corner fascias read from t222 looking obliquely.
 for z,r,m in [(Z+l-.828,.86,207),(Z+l-.056,.882,183)]:
  grid([[(u,.14+math.sin(pi*j/20)*r,z+q) for j,u in enumerate(np.linspace(-s-.057,.276,21))]for q in [0,.794 if m==207 else .09]],m)
 box(-s*.496,-1.409,Z+l-.34,s+.223,3.078,.784,207)
 # New grey-block wall on the far side of the dark kiosk. One recessed leaf.
 for x0,x1 in [(-s-L,-s-1.48),(-s-.487,-s+.062)]:
  pieI((x1+x0)*.5,-.063,x1-x0,.326,Z-1.536,Z+2.124,199)
  solid((x1+x0)*.5,-.063,x1-x0,.345)
  for j in range(10):
   y=.117+seedI.uniform(-.013,.013)
   box((x0+x1)*.5,y,Z+.119+.203*j,x1-x0,.021,.011,82)
   for t in np.arange(x0+.278+.284*(j%2),x1-.091,.561):box(t,y,Z+.218+.203*j,.012,.024,.201,82)
 for x in [-s-L,-s-.26]:
  pieI(x,0,.534,.526,Z-1.261,Z+4.146,128)
  solid(x,0,.549,.57)
  box(x,0,Z+4.189,.623,.593,.1,183)
 door=-s-1.428
 box(door,-.463,Z+1.047,.079,.971,2.123,184,.0,-.055)
 for t in [.114,.695,2.035]:box(door+.059,-.473,Z+t,.097,.985,.071,191)
 solid(door,-.461,.128,.974)
 # Small enamel panels. Phone numbers and the coordinates on the unstable
 # footage are not used as texture. Short explanatory text is newly set.
 bx=-s-L*.643
 box(bx,.173,Z+1.388,1.623,.079,.982,17)
 mark('合力焦化片区 2 号地块',bx,.233,Z+1.741,.983,.069,211)
 mark('风险管控区标识牌',bx,.238,Z+1.634,.829,.077,211)
 for i in range(8):
  box(bx+.359,.235,Z+1.492-i*.068,.646-(i%3)*.077,.027,.013,116)
 for j in range(4):box(bx-.378,.238,Z+1.461-.056*j,.519,.018,.012,211)
 box(bx-.373,.232,Z+1.075,.584,.032,.273,184)
 for j in [1,2]:
  x=w-.802-j*1.009
  box(x,.228,Z+1.294,.791,.045,.628,128)
  mark('厂区重地',x,.261,Z+1.438,.616,.117,16)
  mark('严禁进入',x,.261,Z+1.211,.642,.122,16)
 box(w-.613,.226,Z+1.259,.493,.058,.471,79)
 switchI(st,X,Y,a)
 doneI('门房、圆楣和灰砖墙',513)
entranceI()

def bridgeI():
 X,Y,a,w,d,h,Z=iron11['bridge']
 x0,y0=localI(0,d*.5,(X,Y),a);mark=len(v)
 def bottom(x,y):
  t,u=localI(x,y,(X,Y),a)
  return fI(t,u)+.039
 def B(x,y,z=0):return (x,y,bottom(x,y)+z)
 for j in range(32):
  u=-8.449+j*1.051;t=u+1.051
  for i in range(6):
   x=w*(i/6-.5);r=x+w/6
   q=[B(x,u),B(r,u),B(r,t),B(x,t)]
   face(q,199)
   for k in [1,2]:tops.append([[round(z,5)for z in rawI(*localI(*q[l][:2],(X,Y),a),q[l][2])]for l in [0,k,k+1]])
 for sign in [-1,1]:
  X0=sign*(w/2+.062)
  collI(*localI(X0,d*.5,(X,Y),a),.549,d,a)
  for j in range(15):
   u=d*j/15;t=d*(j+1)/15
   def section(y):
    return [B(X0+sign*z,y,k*h)for z,k in [(-.319,-.15),(-.319,.18),(-.174,.48),(-.174,1),(.21,1),(.21,-.22)]]
   s1=section(u);s2=section(t)
   grid([s1,s2],145,True)
   if j==0:face(s1,83)
   if j==14:face(s2,83)
   # Chevrons are geometry wrapping around the sloped base.
   def arrow(t):
    return [B(X0-sign*z,t+q,r*h)for z,q,r in [(.304,0.,.23),(.18,.266,.467),(.18,.319,.578),(.18,-.126,.981)]]
   grid([arrow(u+.144),arrow(u+.573)],205 if j%4 else 206)
   for k in range(14):
    yy=u+.12+seedI.random()*.664;zz=.55+seedI.random()*.416
    l=seedI.uniform(.017,.089);p=X0-sign*.188
    face([B(p,yy,zz*h),B(p,yy-.47*l,zz*h+l),B(p,yy+.58*l,zz*h+l*.19)],228)
   if j%3==0:face([B(X0-.181,u,h+.008),B(X0+.19,u,h+.011),B(X0+.19,u+.036,h+.01),B(X0-.181,u+.036,h+.008)],183)
  for t in [1.688,7.721,11.907]:
   X1=X0+sign*.277
   segment(B(X1,t),B(X1,t,1.026),.021,191)
  for k in [.408,.769]:line([B(X0+sign*.277,t,k)for t in np.arange(.15,d,.389)],.016,191)
 switchI(mark,X,Y,a)
 doneI('进厂桥｜磨损的黄黑导向墩',312)
 for i,(off,dy,s)in enumerate([(9.373,-5.821,8.318),(-6.418,-10.318,9.154),(3.775,12.613,8.134),(9.834,18.681,9.105),(-13.141,-5.717,9.53)]):
  x0,y0=localI(off,dy,(X,Y),a);z=fI(x0,y0);T=z+s
  segment((x0,y0,z-.484),(x0,y0,T+.069),.112 if i!=2 else .173,199,10)
  collI(x0,y0,.269,.27)
  for t in [T-.496,T-.944]:
   box(x0,y0,t,1.292,.091,.106,191,0,a)
   for j in [-1,0,1]:
    u,r=localI(j*.451,0,(x0,y0),a)
    segment((u,r,t),(u,r,t+.194),.054,195,7)
  if i>0:
   for k in [-.443,0,.447]:
    line([(x0+(lx-x0)*t+k*cos(a),y0+(ly-y0)*t+k*sin(a),T-.344+(lz-T)*t-(.414+.429*i)*sin(pi*t))for t in np.linspace(0.,1.,17)],.014,195,4)
  lx,ly,lz=x0,y0,T
 doneI('厂区分线杆与跨桥低压线',227)
bridgeI()
